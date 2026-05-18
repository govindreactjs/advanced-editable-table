// import { createSlice } from "@reduxjs/toolkit";
// import { generateData } from "../../utils/generateData";

// const initialState = {
//   rows: generateData(10000),
//   editedRows: {},
//   filters: {},
//   sorting: [],
// };

// const tableSlice = createSlice({
//   name: "table",
//   initialState,

//   reducers: {
//     updateRow: (state, action) => {
//       const { id, updatedData } = action.payload;

//       state.editedRows[id] = updatedData;
//     },

//     saveRow: (state, action) => {
//       const id = action.payload;

//       state.rows = state.rows.map((row) =>
//         row.id === id
//           ? state.editedRows[id]
//           : row
//       );

//       delete state.editedRows[id];
//     },

//     undoRow: (state, action) => {
//       delete state.editedRows[action.payload];
//     },

//     setFilters: (state, action) => {
//       state.filters = action.payload;
//     },

//     setSorting: (state, action) => {
//       state.sorting = action.payload;
//     },
//   },
// });

// export const {
//   updateRow,
//   saveRow,
//   undoRow,
//   setFilters,
//   setSorting,
// } = tableSlice.actions;

// export default tableSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

import { generateData } from "../../utils/generateData";

const initialState = {
  rows: generateData(10000),

  editedRows: {},

  sorting: [],

  globalFilter: "",
};

const tableSlice = createSlice({
  name: "table",

  initialState,

  reducers: {
    updateRow: (state, action) => {
      const { id, updatedData } =
        action.payload;

      state.editedRows[id] = updatedData;
    },

    saveRow: (state, action) => {
      const id = action.payload;

      state.rows = state.rows.map((row) =>
        row.id === id
          ? state.editedRows[id]
          : row
      );

      delete state.editedRows[id];
    },

    undoRow: (state, action) => {
      delete state.editedRows[action.payload];
    },

    setSorting: (state, action) => {
      state.sorting = action.payload;
    },

    setGlobalFilter: (
      state,
      action
    ) => {
      state.globalFilter =
        action.payload;
    },
  },
});

export const {
  updateRow,
  saveRow,
  undoRow,
  setSorting,
  setGlobalFilter,
} = tableSlice.actions;

export default tableSlice.reducer;