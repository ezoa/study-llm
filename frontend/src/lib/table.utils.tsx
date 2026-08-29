import { Button } from "@/components/ui/shadcn/button";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { Input } from "@/components/ui/shadcn/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/shadcn/table";
import { ColumnDef, flexRender, Table as TableType } from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";


export const renderTable = <T,>(table: TableType<T>, columns: ColumnDef<T, any>[]) => (
	<div className="rounded-md border">
		<Table>
			<TableHeader>
				{table.getHeaderGroups().map((headerGroup) => (
					<TableRow key={headerGroup.id}>
						{headerGroup.headers.map((header) => {
							return <TableHead key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>;
						})}
					</TableRow>
				))}
			</TableHeader>
			<TableBody>
				{table.getRowModel().rows?.length ? (
					table.getRowModel().rows.map((row) => (
						<TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
							{row.getVisibleCells().map((cell) => (
								<TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
);


export const renderTableHeader = <T,>(table: TableType<T>, buttonText: string, buttonFunction: Function,  columName: string, searchPlaceholder?: string ) => (
	<div className="flex items-center py-4">
		<Input
			placeholder={searchPlaceholder ?? "Filtrer par nom"}
			value={(table.getColumn(columName)?.getFilterValue() as string) ?? ""}
			onChange={(event) => table.getColumn(columName)?.setFilterValue(event.target.value)}
			className="max-w-sm"
		/>
		<div className="ml-auto flex items-center gap-3">
			{/**
			 * <DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="outline">
						Colonnes <ChevronDown />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					{table
						.getAllColumns()
						.filter((column) => column.getCanHide())
						.map((column) => {
							return (
								<DropdownMenuCheckboxItem key={column.id} className="capitalize" checked={column.getIsVisible()} onCheckedChange={(value) => column.toggleVisibility(!!value)}>
									{column.id}
								</DropdownMenuCheckboxItem>
							);
						})}
				</DropdownMenuContent>
			</DropdownMenu>
			 */}
			<Button onClick={() => buttonFunction()}>{buttonText}</Button>
		</div>
	</div>
);



export const renderTableHeaderSimple = <T,>(table: TableType<T>,  columName: string, searchPlaceholder?: string ) => (
	<div className="flex items-center py-4">
		<Input
			placeholder={searchPlaceholder ?? "Filtrer par nom"}
			value={(table.getColumn(columName)?.getFilterValue() as string) ?? ""}
			onChange={(event) => table.getColumn(columName)?.setFilterValue(event.target.value)}
			className="max-w-sm"
		/>
		<div className="ml-auto flex items-center gap-3">
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="outline">
						Colonnes <ChevronDown />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					{table
						.getAllColumns()
						.filter((column) => column.getCanHide())
						.map((column) => {
							return (
								<DropdownMenuCheckboxItem key={column.id} className="capitalize" checked={column.getIsVisible()} onCheckedChange={(value) => column.toggleVisibility(!!value)}>
									{column.id}
								</DropdownMenuCheckboxItem>
							);
						})}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	</div>
);





export const rendertableFooter = <T,>(table: TableType<T>) => (
	<div className="flex items-center justify-end space-x-2 py-4">
		<div className="flex-1 text-sm text-muted-foreground">
			{table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected.
		</div>
		<div className="space-x-2">
			<Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
				Previous
			</Button>
			<Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
				Next
			</Button>
		</div>
	</div>
);



export const renderDynamicTableFooter = <T,>(table: TableType<T>, functPrev:any , functNext:any , currentPage :  number, totalPage : number) => (
	<div className="flex items-center justify-end space-x-2 py-4">
		<div className="flex-1 text-sm text-muted-foreground">
			{table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected.
		</div>
		<div className="space-x-2 flex flex-row items-center">
			<Button variant="outline" size="sm" onClick={functPrev} >
				Previous
			</Button>
			<div className="border rounded-lg px-2 py-1.5">
				{currentPage} / {totalPage}
			</div>
			<Button variant="outline" size="sm" onClick={functNext} >
				Next
			</Button>
		</div>
	</div>
);
