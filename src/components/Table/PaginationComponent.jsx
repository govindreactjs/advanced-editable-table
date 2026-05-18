// import React from 'react';
// import { Pagination } from '@mui/material';
// import { useSelector, useDispatch } from 'react-redux';
// import { setPage } from '../../features/tableSlice';

// const PaginationControls = () => {
//   const dispatch = useDispatch();
//   const rowsFromState = useSelector(state => state.table.rows);
//   const rows = Array.isArray(rowsFromState) ? rowsFromState : [];
//   const pagination = useSelector(state => state.table.pagination) || {};
//   const pageSize = Number(pagination.pageSize) || 50;
//   const page = Number(pagination.page) || 1;

//   const pageCount = pageSize > 0 ? Math.ceil(rows.length / pageSize) : 1;
//   const pageValue = Math.min(Math.max(page, 1), Math.max(1, pageCount));

//   return (
//     <Pagination
//       count={Math.max(1, pageCount)}
//       page={pageValue}
//       onChange={(e, value) => dispatch(setPage(value))}
//       sx={{ mt: 2 }}
//     />
//   );
// };

// export default PaginationControls;
