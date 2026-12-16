import { cn } from "cn";
import type { JobStatus } from "@/features/jobs/api/jobs.types.ts";

const STATUS_CHIP_CONFIG: Record<
    JobStatus,
    { label: string; bgClass: string; dotClass: string }
> = {
    new: {
        label: "New",
        bgClass: "bg-status-new",
        dotClass: "bg-status-new-dot",
    },
    applied: {
        label: "Applied",
        bgClass: "bg-status-applied",
        dotClass: "bg-status-applied-dot",
    },
    expired: {
        label: "Expired",
        bgClass: "bg-status-expired",
        dotClass: "bg-status-expired-dot",
    },
    interviewing: {
        label: "Interviewing",
        bgClass: "bg-status-interviewing",
        dotClass: "bg-status-interviewing-dot",
    },
    rejected: {
        label: "Rejected",
        bgClass: "bg-status-rejected",
        dotClass: "bg-status-rejected-dot",
    },
    closed: {
        label: "Closed",
        bgClass: "bg-status-closed",
        dotClass: "bg-status-closed-dot",
    },
};

interface JobStatusChipProps {
    status: JobStatus;
    className?: string;
}

export function JobStatusChip({ status, className }: JobStatusChipProps) {
    const config = STATUS_CHIP_CONFIG[status] ?? {
        label: status,
        bgClass: "bg-muted",
        dotClass: "bg-muted-foreground",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-foreground",
                config.bgClass,
                className,
            )}
        >
            <span
                className={cn("size-1.5 shrink-0 rounded-full", config.dotClass)}
                aria-hidden="true"
            />
            {config.label}
        </span>
    );
}
