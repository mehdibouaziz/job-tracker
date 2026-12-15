import {createFileRoute} from '@tanstack/react-router'
import {jobsQueryOptions} from "@/features/jobs/queries/jobs.queries.ts";
import {useQuery} from "@tanstack/react-query";

export const Route = createFileRoute('/dashboard')({
    component: RouteComponent,
})

function RouteComponent() {
  const {data, isPending, isError} = useQuery(jobsQueryOptions.all())

  if(isPending) {return <div>Loading...</div>}
  if(isError) {return <div>Something went wrong...</div>}

  return (
      <div>
        <h1>Home Page</h1>
        <ul>
          {data.map(job => (
              <li key={job._id}>{`${job.position} at ${job.company}`}</li>
          ))}
        </ul>
      </div>
  )
}
