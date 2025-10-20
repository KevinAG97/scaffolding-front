import React from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import "./InputTextField.css";
import { FaSearch } from "react-icons/fa";
import moment from "moment";

const InputTextField = ({
  name,
  label,
  value,
  onChange,
  textAdorn,
  type,
  rows,
  ...props
}) => {
  // Define a default value if the type is 'date' and no value is provided
  const defaultValue =
    type === "date" && !value
      ? moment("2000-01-01").format("YYYY-MM-DD")
      : value;

  // Create InputProps object conditionally based on 'textAdorn'
  const inputProps = { ...props.InputProps };

  if (textAdorn === "search") {
    inputProps.startAdornment = (
      <InputAdornment position="start">
        <FaSearch style={{ color: "#a4785c" }} />
      </InputAdornment>
    );
  }

  if (textAdorn === "weight") {
    inputProps.endAdornment = (
      <InputAdornment position="end">kg</InputAdornment>
    );
  }

  if (textAdorn === "height") {
    inputProps.endAdornment = (
      <InputAdornment position="end">cm</InputAdornment>
    );
  }

  return (
    <TextField
      id="outlined-basic"
      type={type}
      className="button"
      sx={{
        "& .MuiOutlinedInput-root": {
          color: "#a4785c",
          fontFamily: "Arial",
          fontWeight: "bold",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#a4785c",
            borderWidth: "2px",
          },
          "&.Mui-focused": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#a4785c",
              borderWidth: "3px",
            },
          },
          "&:hover:not(.Mui-focused)": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#a4785c",
            },
          },
        },
        "& .MuiInputLabel-outlined": {
          color: "#a4785c",
          fontWeight: "bold",
          "&.Mui-focused": {
            color: "#a4785c",
            fontWeight: "bold",
          },
        },
      }}
      name={name}
      label={label}
      variant="outlined"
      value={defaultValue}
      onChange={onChange}
      InputProps={inputProps}
      rows={rows}
      {...props}
    />
  );
};

export default InputTextField;
