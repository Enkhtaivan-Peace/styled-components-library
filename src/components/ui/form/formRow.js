import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Variant } from "styles/styleTypes";
import Input from "../Input";
import { ErrorMsg, Label } from "../Typography";
import { useFormContext } from "react-hook-form";
import Button from "../Button";
import SelectBox from "../SelectBox";
import SwitchBox from "../SwitchBox";
const FormRowCss = styled.div`
  display: flex;
  flex-direction: column;
  padding: 5px;
  @media (min-width: 560px) {
    flex-direction: row;
    padding: 10px;
  }
`;
const FormLabel = styled.div`
  padding: 2px;
  text-align: left;
  @media (min-width: 560px) {
    width: 30%;
    text-align: right;
    padding: 10px;
  }
`;
const FormField = styled.div`
  display: flex;
  align-items: center;
`;
const FormRow = (props) => {
  const { desc, inputName, inputType, label, options } = props;
  const { formState } = useFormContext();
  const { errors } = formState;
  const renderFormField = (field) => {
    switch (inputType) {
      case "select":
        return (
          <SelectBox
            variant={Variant.PRIMARY}
            inputName={inputName}
            inputType={inputType}
            options={options}
          />
        );
      case "checkbox":
        return <SwitchBox variant={Variant.PRIMARY} inputName={inputName} />;
      default:
        return (
          <Input
            variant={Variant.PRIMARY}
            inputName={inputName}
            inputType={inputType}
          />
        );
    }
  };
  return (
    <FormRowCss>
      <FormLabel>
        <Label text={label} />
      </FormLabel>
      <FormField>
        {renderFormField()}
        <ErrorMsg text={errors[inputName] && errors[inputName].message} />
      </FormField>
    </FormRowCss>
  );
};

export default FormRow;
