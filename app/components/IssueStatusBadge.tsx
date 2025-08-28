import { Status } from "@prisma/client"
import { Badge } from "@radix-ui/themes"

interface Props {
    status: Status
}

const statusMap: Record<Status, { label: string, color: "red" | "green" | "violet" }> = {
    OPEN: { label: "Open", color: "red" },
    CLOSED: { label: "In Progress", color: "green" },
    IN_PROGRESS: { label: "Closed", color: "violet" }
}

const IssueStatusBadge = ({ status }: Props) => {
    return (
        <Badge color={statusMap[status].color}>
            {statusMap[status].label}
        </Badge>
    )
}

export default IssueStatusBadge