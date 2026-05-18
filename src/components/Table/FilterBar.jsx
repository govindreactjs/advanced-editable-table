import { TextField } from "@mui/material";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { setGlobalFilter } from "../../features/table/tableSlice";

const FilterBar = () => {
  const dispatch = useDispatch();

  const globalFilter = useSelector(
    (state) => state.table.globalFilter
  );

  return (
    <TextField
      fullWidth
      size="small"
      label="Search..."
      value={globalFilter}
      onChange={(e) =>
        dispatch(
          setGlobalFilter(e.target.value)
        )
      }
      sx={{ mb: 2 }}
    />
  );
};

export default FilterBar;