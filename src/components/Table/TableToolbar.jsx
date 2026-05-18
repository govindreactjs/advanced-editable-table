import {
  Stack,
  Button,
} from "@mui/material";

import { useSelector } from "react-redux";

import { exportCSV } from "../../utils/csvExport";

const TableToolbar = () => {
  const rows = useSelector(
    (state) => state.table.rows
  );

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      mb={2}
    >
      <Button
        variant="contained"
        onClick={() =>
          exportCSV(rows)
        }
      >
        Export CSV
      </Button>
    </Stack>
  );
};

export default TableToolbar;