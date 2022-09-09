import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  userFormValidation,
  useFormHook,
  userFormFields,
  FormBody,
} from "./index";

const SimpleForm = () => {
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
  useFormHook(methods);

  const save = (data) => {
    console.log(`awch bnuu`, data);
  };
  return (
    <FormProvider {...methods}>
      <FormBody onSubmit={save} formFields={userFormFields} />
    </FormProvider>
  );
};

export default SimpleForm;
