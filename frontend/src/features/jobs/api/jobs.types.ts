export type JobRemote = 'hybrid' | 'remote' | 'onSite' | 'n/a';

export type JobStatus =
    | 'new'
    | 'applied'
    | 'expired'
    | 'interviewing'
    | 'rejected'
    | 'closed';

export type JobSalary = {
    amount?: number;
    currency: string;
};

export type Job = {
    _id: string;
    position: string;
    company: string;
    dateAdded: string;
    link: string;
    remote: JobRemote;
    language: string;
    status: JobStatus;
    applied: boolean;
    salary: JobSalary;
    comment: string;
    createdAt: string;
    updatedAt: string;
};

export type CreateJobInput = Omit<Job, '_id' | 'createdAt' | 'updatedAt'>;

export type UpdateJobInput = Partial<CreateJobInput>;
