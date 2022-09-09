import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Formcss } from "styles/elements";
import Grid from "../Grid";
import { FormRow } from "./index";
import Button from "../Button";
import { Variant } from "styles/styleTypes";
const FormBody = ({ onSubmit, formFields }) => {
  const { handleSubmit } = useFormContext();

  return (
    <Formcss onSubmit={handleSubmit(onSubmit)}>
      {formFields?.length > 0 &&
        formFields.map((field, idx) => {
          return <FormRow key={"form-row" + idx} {...field} />;
        })}
      <Button submit text="Ok" variant={Variant.SUCCESS} />
    </Formcss>
  );
};

export default FormBody;
