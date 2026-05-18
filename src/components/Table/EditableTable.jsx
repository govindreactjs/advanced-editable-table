import React from 'react';
import { List } from 'react-window';
import { useSelector } from 'react-redux';
import TableRowEditable from './EditableRow';
import TableToolbar from './TableToolbar';
import PaginationControls from './PaginationComponent';

const EditableTable = () => {
  const rowsFromState = useSelector(state => state.table.rows);
  const rows = Array.isArray(rowsFromState) ? rowsFromState : [];
  const pagination = useSelector(state => state.table.pagination) || {};
  const page = Number(pagination.page) || 1;
  const pageSize = Number(pagination.pageSize) || 50;

  const startIndex = Math.max(0, (page - 1) * pageSize);
  const paginatedRows = rows.slice(startIndex, startIndex + pageSize);

  return (
    <>
      <TableToolbar />
      <List
        height={600}
        itemCount={paginatedRows.length}
        itemSize={60}
        width={'100%'}
      >
        {({ index, style }) => {
          const row = paginatedRows[index];
          if (!row) return null;
          return (
            <div key={row.id ?? index} style={style}>
              <TableRowEditable row={row} />
            </div>
          );
        }}
      </List>
      <PaginationControls />
    </>
  );
};

export default EditableTable;
