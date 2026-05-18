// import {
//   TableRow,
//   TableCell,
//   IconButton,
// } from "@mui/material";

// import SaveIcon from "@mui/icons-material/Save";
// import UndoIcon from "@mui/icons-material/Undo";

// import { useDispatch, useSelector } from "react-redux";

// import EditableCell from "./EditableCell";

// import {
//   updateRow,
//   saveRow,
//   undoRow,
// } from "../../features/table/tableSlice";

// const EditableRow = ({ row }) => {
//   const dispatch = useDispatch();

//   const editedRows = useSelector(
//     (state) => state.table.editedRows
//   );

//   if(!row) return null;

//   const editedData =
//     editedRows[row.id] || row;

//   const handleChange = (
//     field,
//     value
//   ) => {
//     dispatch(
//       updateRow({
//         id: row.id,
//         updatedData: {
//           ...editedData,
//           [field]:
//             field === "salary"
//               ? Number(value)
//               : value,
//         },
//       })
//     );
//   };

//   return (
//     <TableRow hover>
//       <TableCell>{row.id}</TableCell>

//       <TableCell>
//         <EditableCell
//           value={editedData.name}
//           onChange={(value) =>
//             handleChange("name", value)
//           }
//         />
//       </TableCell>

//       <TableCell>
//         <EditableCell
//           value={editedData.email}
//           onChange={(value) =>
//             handleChange("email", value)
//           }
//         />
//       </TableCell>

//       <TableCell>
//         <EditableCell
//           value={editedData.department}
//           onChange={(value) =>
//             handleChange(
//               "department",
//               value
//             )
//           }
//         />
//       </TableCell>

//       <TableCell>
//         <EditableCell
//           type="number"
//           value={editedData.salary}
//           onChange={(value) =>
//             handleChange("salary", value)
//           }
//         />
//       </TableCell>

//       <TableCell>
//         <IconButton
//           color="success"
//           onClick={() =>
//             dispatch(saveRow(row.id))
//           }
//         >
//           <SaveIcon />
//         </IconButton>

//         <IconButton
//           color="warning"
//           onClick={() =>
//             dispatch(undoRow(row.id))
//           }
//         >
//           <UndoIcon />
//         </IconButton>
//       </TableCell>
//     </TableRow>
//   );
// };

// export default EditableRow;

import {
  TableRow,
  TableCell,
  IconButton,
  TextField,
} from "@mui/material";

import SaveIcon from "@mui/icons-material/Save";
import UndoIcon from "@mui/icons-material/Undo";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  updateRow,
  saveRow,
  undoRow,
} from "../../features/table/tableSlice";

const EditableRow = ({ row }) => {
  const dispatch = useDispatch();

  const editedRows = useSelector(
    (state) => state.table.editedRows
  );

  const editedData =
    editedRows[row.id] || row;

  const handleChange = (
    field,
    value
  ) => {
    dispatch(
      updateRow({
        id: row.id,

        updatedData: {
          ...editedData,

          [field]:
            field === "salary"
              ? Number(value)
              : value,
        },
      })
    );
  };

  return (
    <TableRow hover>
      <TableCell>{row.id}</TableCell>

      <TableCell>
        <TextField
          size="small"
          value={editedData.name}
          onChange={(e) =>
            handleChange(
              "name",
              e.target.value
            )
          }
        />
      </TableCell>

      <TableCell>
        <TextField
          size="small"
          value={editedData.email}
          onChange={(e) =>
            handleChange(
              "email",
              e.target.value
            )
          }
        />
      </TableCell>

      <TableCell>
        <TextField
          size="small"
          value={
            editedData.department || ""
          }
          onChange={(e) =>
            handleChange(
              "department",
              e.target.value
            )
          }
        />
      </TableCell>

      <TableCell>
        <TextField
          type="number"
          size="small"
          value={
            editedData.salary || 0
          }
          onChange={(e) =>
            handleChange(
              "salary",
              e.target.value
            )
          }
        />
      </TableCell>

      <TableCell>
        <IconButton
          color="success"
          onClick={() =>
            dispatch(saveRow(row.id))
          }
        >
          <SaveIcon />
        </IconButton>

        <IconButton
          color="warning"
          onClick={() =>
            dispatch(undoRow(row.id))
          }
        >
          <UndoIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default EditableRow;