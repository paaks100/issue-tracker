import prisma from "@/prisma/client"
import { notFound } from "next/navigation"
import EditIssuePageClient from "./EditIssuePageClient"

interface Props {
    params: { id: string }
}

const EditIssuePage = async ({ params: { id } }: Props) => {
    const issue = await prisma.issue.findUnique({
        where: { id: parseInt(id) }
    })

    if (!issue) notFound()

    return (
        <EditIssuePageClient issue={issue} />
    )
}

export default EditIssuePage