import { api } from '@/lib/fetch';
import type { CreateJobInput, Job, UpdateJobInput } from './jobs.types.ts';

const JOBS_PATH = '/jobs';

export async function getJobs(): Promise<Job[]> {
    const { data } = await api.get<Job[]>(JOBS_PATH);
    return data;
}

export async function getJobById(id: string): Promise<Job | null> {
    const { data } = await api.get<Job | null>(`${JOBS_PATH}/${encodeURIComponent(id)}`);
    return data;
}

export async function createJob(job: CreateJobInput): Promise<Job> {
    const { data } = await api.post<Job>(JOBS_PATH, job);
    return data;
}

export async function updateJob(id: string, job: UpdateJobInput): Promise<Job | null> {
    const { data } = await api.put<Job | null>(`${JOBS_PATH}/${encodeURIComponent(id)}`, job);
    return data;
}

export async function deleteJob(id: string): Promise<Job | null> {
    const { data } = await api.delete<Job | null>(`${JOBS_PATH}/${encodeURIComponent(id)}`);
    return data;
}



