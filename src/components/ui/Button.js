import React from "react";
import {
  TransparentBtn,
  OutlineBtnCss,
  BgBtnCss,
  ElegantBtnCss,
} from "styles/elements";
import { Variant } from "styles/styleTypes";

const Button = ({ submit, text, variant, outline, onClick }) => {
  if (outline)
    return (
      <OutlineBtnCss
        type={submit && "submit"}
        variant={variant}
        onClick={onClick}
        disabled={variant === Variant.DISABLED ? true : false}
      >
        {text}
      </OutlineBtnCss>
    );
  return (
    <BgBtnCss
      disabled={variant === Variant.DISABLED ? true : false}
      type={submit && "submit"}
      onClick={onClick}
      variant={variant}
    >
      {text}
    </BgBtnCss>
  );
};

export const ElegantBtn = ({ submit, text, onClick, disabled }) => {
  return (
    <ElegantBtnCss type={submit && "submit"} onClick={onClick}>
      {text}
    </ElegantBtnCss>
  );
};

export const IconBtn = ({ icon, color }) => {
  return <TransparentBtn color={color}>{icon}</TransparentBtn>;
};

export default Button;
