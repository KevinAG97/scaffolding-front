import React from "react";
import "./ButtonComponent.css";
import { Button as MuiButton } from "@mui/material";

const ButtonComponent = ({ onClick, label, color, className }) => {
  return (
    <MuiButton
      variant="contained"
      className={`button ${className}`}
      color={color}
      onClick={onClick}
    >
      {label}
    </MuiButton>
  );
};

export default ButtonComponent;
