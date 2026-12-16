import {useState} from "react"
import {useTable, type ColumnDef, type RowData} from "@tanstack/react-table"
import {Search} from "lucide-react"
import {jobsTableFeatures, type JobsTableFeatures} from "./jobs-table-features"
import {Input} from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"


interface JobsTableProps<TData extends RowData> {
    columns: ColumnDef<JobsTableFeatures, TData>[]
    data: TData[]
}


export function JobsTable<TData extends RowData>({
                                                     columns,
                                                     data,
                                                 }: JobsTableProps<TData>) {
    const [globalFilter, setGlobalFilter] = useState("")

    const table = useTable({
        features: jobsTableFeatures,
        data,
        columns,
        state: {
            globalFilter,
        },
        onGlobalFilterChange: setGlobalFilter,
    })

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <div className="relative w-full sm:w-64">
                    <Input
                        type="text"
                        aria-label="Search jobs"
                        placeholder="Search..."
                        value={globalFilter}
                        onChange={(e) => table.setGlobalFilter(e.target.value)}
                        className="h-9 rounded-lg bg-background pl-4 pr-9 shadow-xs"
                    />
                    <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
            </div>
            <div className="overflow-hidden rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow
                                key={headerGroup.id}
                                className="bg-primary hover:bg-primary"
                            >
                                {headerGroup.headers.map((header) => {
                                    const size = header.column.columnDef.size
                                    return (
                                        <TableHead
                                            key={header.id}
                                            className="text-primary-foreground"
                                            style={
                                                size !== undefined
                                                    ? { width: size, minWidth: size }
                                                    : undefined
                                            }
                                        >
                                            {header.isPlaceholder ? null : (
                                                <table.FlexRender header={header} />
                                            )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            <table.FlexRender cell={cell} />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}