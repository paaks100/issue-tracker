import prisma from "@/prisma/client"
import IssueActions from "./IssueActions"
import { Status } from "@prisma/client"
import Pagination from "@/app/components/Pagination"
import IssueTable, { columnNames, IssueQuery } from "./IssueTable"
import { Flex } from "@radix-ui/themes"
import { Metadata } from "next"

const IssuesPage = async (props: { searchParams: Promise<IssueQuery> }) => {
  const searchParams = await props.searchParams

  const status = Object.values(Status).includes(searchParams.status) ? searchParams.status : undefined
  const orderBy = columnNames
    .includes(searchParams.orderBy)
    ? { [searchParams.orderBy]: "asc" }
    : undefined

  const page = parseInt(searchParams.page) || 1
  const pageSize = 10

  const issues = await prisma.issue.findMany({
    where: { status },
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize
  })

  const issueCount = await prisma.issue.count({ where: { status } })

  return (
    <Flex direction="column" gap="3">
      <IssueActions />
      <IssueTable issues={issues} searchParams={searchParams} />
      <Pagination itemCount={issueCount} pageSize={pageSize} currentPage={page} />
    </Flex>
  )
}

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Issue Tracker - Issue List",
  description: "View allproject issues"
}

export default IssuesPage