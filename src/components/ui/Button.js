import React from "react";
import { OutlineBtnCss } from "styles/common";

const Button = ({ text, variant }) => {
  return <OutlineBtnCss variant={variant}>{text}</OutlineBtnCss>;
};

export default Button;
