import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  userFormValidation,
  useFormHook,
  userFormFields,
  FormBody,
} from "./index";

const SimpleForm = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const methods = useForm({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {},
    resolver: yupResolver(userFormValidation),
    context: undefined,
    criteriaMode: "firstError",
    shouldFocusError: true,
    shouldUnregister: false,
    shouldUseNativeValidation: false,
    delayError: undefined,
  });
  useFormHook(userFormFields, methods);

  const save = (data) => {
    console.log(`awch bnuu`, data);
  };
  return (
    <FormProvider {...methods}>
      <FormBody
        onSubmit={save}
        formFields={userFormFields}
        isEnabled={isEnabled}
        setIsEnabled={setIsEnabled}
      />
    </FormProvider>
  );
};

export default SimpleForm;
