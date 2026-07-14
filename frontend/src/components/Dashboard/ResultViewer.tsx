import { CheckCircle2} from "lucide-react"

const ResultViewer = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 mt-10">
            <h2 className="text-2xl font-semibold mb-6">
                Latest Workflow Result
            </h2>

            <div className="space-y-6">

                <div>
                    <p className="text-sm text-slate-500">
                        Workflow
                    </p>

                    <h3 className="text-lg font-semibold">
                        Email Summarizer
                    </h3>
                </div>

                <div>
                    <p className="text-sm text-slate-500 mb-2">
                        Satus
                    </p>

                    <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        <CheckCircle2 size={18} />
                        Success
                    </span>
                </div>

                <div>
                    <p className="text-sm text-slate-500 mb-2">
                        Output
                    </p>

                    <div className="bg-slate-50 rounded-lg p-4 border">
                        <ul className="list-disc list-inside space-y-1">
                            <li>5 unread emails found</li>
                            <li>2 emails marked urgent</li>
                            <li>Assignment submission due tomorrow</li>
                        </ul>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Finished
                    </p>

                    <p className="font-medium">
                        Today, 10:24 AM
                    </p>
                </div>

            </div>
        </div>
    )
}

export default ResultViewer