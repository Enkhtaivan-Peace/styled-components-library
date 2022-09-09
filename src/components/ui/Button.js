import React from "react";
import { OutlineBtnCss, BgBtnCss, ElegantBtnCss } from "styles/elements";

const Button = ({ submit, text, variant, outline, onClick }) => {
  if (outline)
    return (
      <OutlineBtnCss
        type={submit && "submit"}
        variant={variant}
        onClick={onClick}
      >
        {text}
      </OutlineBtnCss>
    );
  return (
    <BgBtnCss type={submit && "submit"} onClick={onClick} variant={variant}>
      {text}
    </BgBtnCss>
  );
};

export const ElegantBtn = ({ submit, text, onClick }) => {
  return (
    <ElegantBtnCss type={submit && "submit"} onClick={onClick}>
      {text}
    </ElegantBtnCss>
  );
};

export default Button;
