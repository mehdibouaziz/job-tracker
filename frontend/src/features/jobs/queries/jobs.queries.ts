import {queryOptions} from "@tanstack/react-query";
import {getJobById, getJobs} from "@/features/jobs/api/jobs.api.ts";

export const jobKeys = {
    all: ['jobs'] as const,
    lists: () => [...jobKeys.all, 'list'] as const,
    detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
};

export const jobsQueryOptions = {
    all: () => queryOptions({
        queryKey: jobKeys.lists(),
        queryFn: getJobs,
    }),
    detail: (id: string) => queryOptions({
        queryKey: jobKeys.detail(id),
        queryFn: () => getJobById(id),
        enabled: Boolean(id),
    }),
}