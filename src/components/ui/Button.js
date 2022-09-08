import React from "react";
import { OutlineBtnCss, BgBtnCss } from "styles/common";
import { string, boolean } from "prop-types";
const Button = ({ text, variant, outline }) => {
  if (outline) return <OutlineBtnCss variant={variant}>{text}</OutlineBtnCss>;
  return <BgBtnCss variant={variant}>{text}</BgBtnCss>;
};

Button.propTypes = {
  text: string,
  variant: string,
  outline: boolean,
  disabled: boolean,
};
export default Button;
