interface StatusBadgeProps {
    status: "Success" | "Running" | "Failed"
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
    const styles = {
        Success: "bg-green-100 text-green-700",
        Running: "bg-yellow-100 text-yellow-700",
        Failed: "bg-red-100 text-red-700",
    }

    return (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status]}`}>
            {status}
        </span>
    )
}

export default StatusBadge