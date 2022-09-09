import React from "react";
import { OutlineBtnCss, BgBtnCss, ElegantBtnCss } from "styles/elements";

const Button = ({ text, variant, outline, onClick }) => {
  if (outline)
    return (
      <OutlineBtnCss variant={variant} onClick={onClick}>
        {text}
      </OutlineBtnCss>
    );
  return (
    <BgBtnCss onClick={onClick} variant={variant}>
      {text}
    </BgBtnCss>
  );
};

export const ElegantBtn = ({ text, onClick }) => {
  return <ElegantBtnCss onClick={onClick}>{text}</ElegantBtnCss>;
};

export default Button;
