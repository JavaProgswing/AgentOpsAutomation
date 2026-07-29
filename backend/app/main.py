import json

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from . import config, database, n8n, router
from .workflows import WORKFLOWS

app = FastAPI(title="AgentOps Hub API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[config.FRONTEND_ORIGIN],
    allow_methods=["*"],
    allow_headers=["*"],
)


class CommandRequest(BaseModel):
    command: str


database.init_db()


@app.get("/workflows")
def get_workflows():
    return [{"id": key, **meta} for key, meta in WORKFLOWS.items()]


@app.get("/runs")
def get_runs():
    return database.list_runs()


@app.get("/runs/{run_id}")
def get_run(run_id: int):
    run = database.get_run(run_id)
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    return run


@app.get("/stats")
def get_stats():
    return database.stats()


@app.post("/commands")
async def run_command(request: CommandRequest):
    workflow = router.route(request.command)
    if not workflow:
        run_id = database.create_run(request.command, None)
        database.finish_run(run_id, "Failed", error="No matching workflow for command")
        return database.get_run(run_id)

    run_id = database.create_run(request.command, workflow)
    payload = {"command": request.command, "run_id": run_id}
    try:
        result = await n8n.trigger(WORKFLOWS[workflow]["webhook"], payload)
        database.finish_run(run_id, "Success", output=json.dumps(result))
    except httpx.HTTPError as exc:
        database.finish_run(run_id, "Failed", error=str(exc))
    return database.get_run(run_id)
