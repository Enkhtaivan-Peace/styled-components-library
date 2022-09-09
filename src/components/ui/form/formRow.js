import React from "react";
import styled from "styled-components";
import { Variant } from "styles/styleTypes";
import Input from "../Input";
import { Label } from "../Typography";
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
const FormField = styled.div``;
const FormRow = (props) => {
  const { desc, inputName, inputType, label } = props;
  return (
    <FormRowCss>
      <FormLabel>
        <Label text={label} />
      </FormLabel>
      <FormField>
        <Input
          variant={Variant.PRIMARY}
          inputName={inputName}
          inputType={inputType}
        />
      </FormField>
    </FormRowCss>
  );
};

export default FormRow;
