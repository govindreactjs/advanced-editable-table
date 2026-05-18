// // import {
// //   Table,
// //   TableHead,
// //   TableRow,
// //   TableCell,
// //   TableBody,
// //   Paper,
// // } from "@mui/material";

// // import { List } from "react-window";

// // import { useSelector } from "react-redux";

// // import EditableRow from "./EditableRow";

// // const ROW_HEIGHT = 72;

// // const VirtualizedTable = () => {
// //   const rows = useSelector(
// //     (state) => state.table.rows
// //   );

// //   return (
// //     <Paper sx={{ height: 700 }}>
// //       <Table stickyHeader>
// //         <TableHead>
// //           <TableRow>
// //             <TableCell>ID</TableCell>
// //             <TableCell>Name</TableCell>
// //             <TableCell>Email</TableCell>
// //             <TableCell>Department</TableCell>
// //             <TableCell>Salary</TableCell>
// //             <TableCell>Actions</TableCell>
// //           </TableRow>
// //         </TableHead>
// //       </Table>

// //       <List
// //         height={620}
// //         itemCount={Array.isArray(rows) ? rows.length : 0}
// //         itemSize={ROW_HEIGHT}
// //         width="100%"
// //       >
// //         {({ index, style }) => {
// //           const row = Array.isArray(rows) ? rows[index] : null;
// //           return row ? (
// //             <div style={style}>
// //               <Table>
// //                 <TableBody>
// //                   <EditableRow row={row} />
// //                 </TableBody>
// //               </Table>
// //             </div>
// //           ) : null;
// //         }}
// //       </List>
// //     </Paper>
// //   );
// // };

// // export default VirtualizedTable;

// import {
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Paper,
// } from "@mui/material";

// import { useSelector } from "react-redux";
// import EditableRow from "./EditableRow";

// const VirtualizedTable = () => {
//   const rows = useSelector(
//     (state) => state.table.rows
//   );

//   return (
//     <Paper>
//       <Table>
//        <TableHead>
//   <TableRow>
//     <TableCell>ID</TableCell>
//     <TableCell>Name</TableCell>
//     <TableCell>Email</TableCell>
//     <TableCell>Department</TableCell>
//     <TableCell>Salary</TableCell>
//     <TableCell>Actions</TableCell>
//   </TableRow>
// </TableHead>

//        <TableBody>
//   {rows?.slice(0, 20).map((row) => (
//     <EditableRow
//       key={row.id}
//       row={row}
//     />
//   ))}
// </TableBody>
//       </Table>
//     </Paper>
//   );
// };

// export default VirtualizedTable;

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableSortLabel,
} from "@mui/material";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  setSorting,
} from "../../features/table/tableSlice";

import { tableColumns } from "../../constants/tableColumns";

import EditableRow from "./EditableRow";

const VirtualizedTable = () => {
  const dispatch = useDispatch();

  const rows = useSelector(
    (state) => state.table.rows
  );

  const sorting = useSelector(
    (state) => state.table.sorting
  );

  const globalFilter = useSelector(
    (state) => state.table.globalFilter
  );

  const table = useReactTable({
    data: rows,

    columns: tableColumns,

    state: {
      sorting,
      globalFilter,
    },

    onSortingChange: (updater) => {
      const newSorting =
        typeof updater === "function"
          ? updater(sorting)
          : updater;

      dispatch(setSorting(newSorting));
    },

    getCoreRowModel:
      getCoreRowModel(),

    getSortedRowModel:
      getSortedRowModel(),

    getFilteredRowModel:
      getFilteredRowModel(),
  });

  return (
    <Paper>
      <Table>
        <TableHead>
          {table
            .getHeaderGroups()
            .map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
              >
                {headerGroup.headers.map(
                  (header) => (
                    <TableCell
                      key={header.id}
                    >
                      <TableSortLabel
                        active={
                          !!header.column.getIsSorted()
                        }
                        direction={
                          header.column.getIsSorted() ||
                          "asc"
                        }
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column
                            .columnDef
                            .header,
                          header.getContext()
                        )}
                      </TableSortLabel>
                    </TableCell>
                  )
                )}

                <TableCell>
                  Actions
                </TableCell>
              </TableRow>
            ))}
        </TableHead>

        <TableBody>
          {table
            .getRowModel()
            .rows
            .slice(0, 50)
            .map((tableRow) => (
              <EditableRow
                key={tableRow.id}
                row={tableRow.original}
              />
            ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default VirtualizedTable;