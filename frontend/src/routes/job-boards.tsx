import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/job-boards')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Job Boards</div>
}
