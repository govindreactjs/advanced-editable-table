// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;
// import React from 'react';
// import { Container, Typography } from '@mui/material';
// import EditableTable from './components/Table/EditableTable';

// const App = () => (
//   <Container maxWidth="lg">
//     <Typography variant="h4" gutterBottom>
//       Advanced Editable Data Table
//     </Typography>
//     <EditableTable />
//   </Container>
// );

// export default App;
// import {
//   Container,
//   Typography,
// } from "@mui/material";
// import TableToolbar from "./components/Table/TableToolbar";
// import VirtualizedTable from "./components/Table/VirtualizedTable";

// function App() {
//   return (
//     <Container
//       maxWidth="xl"
//       sx={{ mt: 4 }}
//     >
//       <Typography
//         variant="h4"
//         fontWeight={700}
//         mb={3}
//       >
//         Advanced Editable Data Table
//       </Typography>

//       <TableToolbar />

//       <VirtualizedTable />
//     </Container>
//   );
// }

// export default App;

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