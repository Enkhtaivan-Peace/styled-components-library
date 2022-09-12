import React, { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
export const useFormHook = (
  formFields,
  methods,
  edit = false,
  defaultValue = null
) => {
  const {
    reset,
    watch,
    getValues,
    isValid,
    formState: { errors },
  } = methods;

  const [usernameLength, setUserNameLength] = React.useState(0);
  const userNameInputVal = getValues("user_name");
  console.log(`values: `, userNameInputVal?.split("")?.length);

  useEffect(() => {
    const userNameLength = userNameInputVal?.split("")?.length;
    setUserNameLength(userNameLength);
  }, [errors]);

  useEffect(() => {
    edit && defaultValue && reset(defaultValue);
  }, [defaultValue]);

  return { getValues, isValid, watch };
};

export default useFormHook;
