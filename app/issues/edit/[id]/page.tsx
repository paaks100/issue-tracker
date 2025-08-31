import prisma from "@/prisma/client"
import { notFound } from "next/navigation"
import EditIssuePageClient from "./EditIssuePageClient"

const EditIssuePage = async (props: { params: Promise<{ id: string }> }) => {
    const params = await props.params
    const issue = await prisma.issue.findUnique({
        where: { id: parseInt(params.id) }
    })

    if (!issue) notFound()

    return (
        <EditIssuePageClient issue={issue} />
    )
}

export default EditIssuePage