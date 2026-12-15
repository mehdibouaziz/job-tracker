import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {jobKeys, jobsQueryOptions} from "@/features/jobs/queries/jobs.queries.ts";
import {createJob, deleteJob, updateJob} from "@/features/jobs/api/jobs.api.ts";
import type {UpdateJobInput} from "@/features/jobs/api/jobs.types.ts";

export function useJobs() {
    return useQuery(jobsQueryOptions.all());
}

export function useJob(id: string) {
    return useQuery(jobsQueryOptions.detail(id));
}

export function useCreateJob() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createJob,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: jobKeys.all });
        },
    });
}

export function useUpdateJob() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, job }: { id: string; job: UpdateJobInput }) =>
            updateJob(id, job),
        onSuccess: (_data, { id }) => {
            void queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
            void queryClient.invalidateQueries({ queryKey: jobKeys.detail(id) });
        },
    });
}

export function useDeleteJob() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteJob,
        onSuccess: (_data, id) => {
            queryClient.removeQueries({ queryKey: jobKeys.detail(id) });
            void queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
        },
    });
}