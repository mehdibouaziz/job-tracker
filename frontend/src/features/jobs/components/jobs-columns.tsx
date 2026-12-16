import {createColumnHelper} from "@tanstack/react-table"
import {type JobsTableFeatures} from "./jobs-table-features"
import type {Job} from "@/features/jobs/api/jobs.types.ts";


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
    }),
    columnHelper.accessor('link', {
        header: "Link",
        cell: ({getValue}) => {
            const value = getValue();
            if (!value) return "";
            return <a href={value} target="_blank">↗</a>
        }
    }),
    columnHelper.accessor('company', {
        header: "Company",
    }),
    columnHelper.accessor('position', {
        header: "Position",
    }),
    columnHelper.accessor('remote', {
        header: "Remote",
    }),
    columnHelper.accessor('language', {
        header: "Language",
    }),
    columnHelper.accessor('status', {
        header: "Status",
    }),
    columnHelper.accessor('applied', {
        header: "Applied on",
        cell: ({getValue}) => (getValue() ? "Yes" : "No"),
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
    }),
    columnHelper.accessor('comment', {
        header: "Comment",
    }),
])