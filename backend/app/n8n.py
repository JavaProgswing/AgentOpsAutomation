import httpx

from . import config


async def trigger(webhook, payload):
    url = f"{config.N8N_WEBHOOK_BASE}/{webhook}"
    async with httpx.AsyncClient(timeout=config.N8N_TIMEOUT) as client:
        resp = await client.post(url, json=payload)
    resp.raise_for_status()
    try:
        return resp.json()
    except ValueError:
        return {"message": resp.text}
