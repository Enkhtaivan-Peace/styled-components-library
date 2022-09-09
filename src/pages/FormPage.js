import { Title } from "components/ui/Typography";
import React from "react";
import { Variant } from "styles/styleTypes";
import { SimpleForm } from "components/ui/form";
const FormPage = () => {
  return (
    <>
      <Title text="энгийн форм" variant={Variant.INFO} />
      <SimpleForm />
    </>
  );
};

export default FormPage;
