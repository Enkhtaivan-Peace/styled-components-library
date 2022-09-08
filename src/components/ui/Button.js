import React from "react";
import { OutlineBtnCss, BgBtnCss, ElegantBtnCss } from "styles/common";

const Button = ({ text, variant, outline }) => {
  if (outline) return <OutlineBtnCss variant={variant}>{text}</OutlineBtnCss>;
  return <BgBtnCss variant={variant}>{text}</BgBtnCss>;
};

export const ElegantBtn = ({ text }) => {
  return <ElegantBtnCss>{text}</ElegantBtnCss>;
};

export default Button;
