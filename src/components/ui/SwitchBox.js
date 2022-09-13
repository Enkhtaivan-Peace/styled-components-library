import React from "react";
import { CheckBoxCss, CheckBoxWrapper, CheckBoxLabel } from "styles/elements";
import { useFormContext } from "react-hook-form";

const SwitchBox = ({ variant, inputName }) => {
  const { register, clearErrors, formState } = useFormContext();
  return (
    <CheckBoxWrapper>
      <CheckBoxCss
        {...register(inputName)}
        variant={variant}
        type="checkbox"
        id="checkbox"
      />
      <CheckBoxLabel htmlFor="checkbox" />
    </CheckBoxWrapper>
  );
};

export default SwitchBox;
