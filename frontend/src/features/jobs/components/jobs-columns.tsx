import {createColumnHelper} from "@tanstack/react-table"
import {type JobsTableFeatures} from "./jobs-table-features"
import type {Job} from "@/features/jobs/api/jobs.types.ts";
import {JobStatusChip} from "./JobStatusChip";


const columnHelper = createColumnHelper<JobsTableFeatures, Job>();

export const columns = columnHelper.columns([
    columnHelper.accessor('dateAdded', {
        header: "Date added",
        cell: ({getValue}) => {
            const value = getValue();
            if (!value) return "";
            const date = new Date(value);
            if (Number.isNaN(date.getTime())) return value;
            return `${date.toLocaleDateString()}`;
        },
        size: 80,
    }),
    columnHelper.accessor('link', {
        header: "Link",
        cell: ({getValue}) => {
            const value = getValue();
            if (!value) return "";
            return <a href={value} target="_blank">↗</a>
        },
        size: 40,
    }),
    columnHelper.accessor('company', {
        header: "Company",
        size: 150,
    }),
    columnHelper.accessor('position', {
        header: "Position",
        size: 250,
    }),
    columnHelper.accessor('remote', {
        header: "Remote",
        size: 60,
    }),
    columnHelper.accessor('language', {
        header: "Language",
        size: 60,
    }),
    columnHelper.accessor('status', {
        header: "Status",
        cell: ({getValue}) => <JobStatusChip status={getValue()} />,
        size: 60,
    }),
    columnHelper.accessor('applied', {
        header: "Applied on",
        cell: ({getValue}) => (getValue() ? "Yes" : "No"),
        size: 80,
    }),
    columnHelper.accessor('salary', {
        header: "Salary",
        cell: ({getValue}) => {
            const salary = getValue();
            if (!salary) return "";
            return salary.amount != null
                ? `${salary.amount} ${salary.currency}`
                : salary.currency;
        },
        size: 80,
    }),
    columnHelper.accessor('comment', {
        header: "Comment",
        size: 200,
    }),
])