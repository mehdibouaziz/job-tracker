import {createFileRoute} from '@tanstack/react-router'
import {jobsQueryOptions} from "@/features/jobs/queries/jobs.queries.ts";
import {useQuery} from "@tanstack/react-query";
import {JobsTable} from "@/features/jobs/components/JobsTable.tsx";
import {columns} from "@/features/jobs/components/jobs-columns.tsx";

export const Route = createFileRoute('/dashboard')({
    component: RouteComponent,
})

function RouteComponent() {
  const {data, isPending, isError} = useQuery(jobsQueryOptions.all())

  if(isPending) {return <div>Loading...</div>}
  if(isError) {return <div>Something went wrong...</div>}

  return (
      <div className="p-4 pt-12">
        <JobsTable data={data} columns={columns} />
      </div>
  )
}
