import React, { useEffect, useState, useCallback } from "react";
import { InputCss } from "styles/elements";
import { Size, Variant } from "styles/styleTypes";
import { useFormContext } from "react-hook-form";

const Input = ({ variant, inputName, inputType }) => {
  const { methods, register, clearErrors, formState } = useFormContext();
  const [fieldLength, setFieldLength] = useState(0);
  const { errors, isDirty, touchedFields, isSubmitted } = formState;
  const thisFieldError = errors[inputName];
  const handleChange = (e) => {
    setFieldLength(e.target.value.length);
  };
  const clearFieldErr = useCallback(
    (e) => {
      e?.preventDefault();
      thisFieldError && isDirty && clearErrors(inputName);
      // thisFieldError && isDirty && clearErrors();
      return;
    },
    [thisFieldError]
  );
  useEffect(() => {
    clearFieldErr();
    if (fieldLength === 0) {
      if (errors) {
        console.log("yum bnaa ...");
      }
    }
  }, [fieldLength]);
  useEffect(() => {
    // console.log(errors);
    // console.log(touchedFields);
  });

  return (
    <InputCss
      {...register(inputName)}
      type={inputType}
      size={Size.MD}
      variant={thisFieldError ? Variant.DANGER : variant}
      onChange={handleChange}
    />
  );
};

export default Input;
