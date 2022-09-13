import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Formcss } from "styles/elements";
import { FormRow } from "./index";
import Button from "../Button";
import { Variant } from "styles/styleTypes";
import { Center } from "styles/layout";
const FormBody = ({ onSubmit, formFields, isEnabled, setIsEnabled }) => {
  const { handleSubmit, formState } = useFormContext();
  console.log(`form valid uu====> ${formState.isValid}`);

  return (
    <Formcss onSubmit={handleSubmit(onSubmit)}>
      {formFields?.length > 0 &&
        formFields.map((field, idx) => {
          return <FormRow key={"form-row" + idx} {...field} />;
        })}
      <Center>
        <Button
          submit
          text="Ok"
          variant={formState.isValid ? Variant.SUCCESS : Variant.DISABLED}
        />
      </Center>
    </Formcss>
  );
};

export default FormBody;
