import React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import MuiSelect from "@mui/material/Select";
import OutlinedInput from "@mui/material/OutlinedInput";

const CustomSelect = ({ name, label, value, onChange, dataList }) => {
  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel
        id="custom-select-label"
        sx={{
          color: "#a4785c",
          fontWeight: "bold",
          "&.Mui-focused": {
            color: "#a4785c",
            fontWeight: "bold",
          },
        }}
      >
        {label}
      </InputLabel>
      <MuiSelect
        name={name}
        labelId="custom-select-label"
        id="custom-select"
        value={value}
        label={label}
        onChange={onChange}
        input={<OutlinedInput label={label} />}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "#a4785c",
              borderWidth: "2px",
            },
            "&:hover fieldset": {
              borderColor: "#a4785c",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#a4785c",
              borderWidth: "3px",
            },
            color: "#a4785c",
            fontFamily: "Arial",
            fontWeight: "bold",
          },
        }}
      >
        {Array.isArray(dataList) &&
          dataList.map((item, index) => (
            <MenuItem key={index} value={item.value}>
              {item.name}
            </MenuItem>
          ))}
      </MuiSelect>
    </FormControl>
  );
};

export default CustomSelect;
