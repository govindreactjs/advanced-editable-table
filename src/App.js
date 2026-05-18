import {
  Container,
  Typography,
} from "@mui/material";

import TableToolbar from "./components/Table/TableToolbar";

import VirtualizedTable from "./components/Table/VirtualizedTable";

import FilterBar from "./components/Table/FilterBar";

function App() {
  return (
    <Container
      maxWidth="xl"
      sx={{ mt: 4 }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Advanced Editable Data Table
      </Typography>

      <TableToolbar />

      <FilterBar />

      <VirtualizedTable />
    </Container>
  );
}

export default App;