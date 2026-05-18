import { TextField } from "@mui/material";

const EditableCell = ({
  value,
  onChange,
  type = "text",
}) => {
  return (
    <TextField
      size="small"
      fullWidth
      type={type}
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
    />
  );
};

export default EditableCell;