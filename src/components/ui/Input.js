import React from "react";
import { InputCss } from "styles/elements";
import { Size } from "styles/styleTypes";
import { useFormContext } from "react-hook-form";

const Input = ({ variant, inputName, inputType }) => {
  const { register } = useFormContext();
  console.log(inputName);
  return (
    <InputCss
      {...register(inputName)}
      type={inputType}
      variant={variant}
      size={Size.MD}
    />
  );
};

export default Input;
