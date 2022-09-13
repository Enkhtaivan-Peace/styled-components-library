import React, { useState } from "react";
import { OptionCss, SelectCss } from "styles/elements";
import { useFormContext } from "react-hook-form";
import { Size, Variant } from "styles/styleTypes";
import Chevron from "./Chevron";
import { SelectBoxContainer } from "styles/elements";
import styled from "styled-components";

const TextLayer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  z-index: 3;
  width: fit-content;
  height: fit-content;
  background-color: teal;
`;
const SelectBox = ({ variant, inputName, options }) => {
  const { methods, register, clearErrors, formState, setValue } =
    useFormContext();
  const [isExpand, setIsExpand] = useState(false);
  const [chosenVal, setChosenVal] = useState(null);
  console.log("select", inputName);
  return (
    <SelectBoxContainer onClick={() => setIsExpand((prev) => !prev)}>
      <Chevron isExpand={isExpand} />
      {/* <TextLayer>choose</TextLayer> */}
      <SelectCss
        {...register(inputName)}
        size={Size.MD}
        variant={Variant.PRIMARY}
        onChange={(e) =>
          setValue(inputName, e.target.value, { shouldValidate: true })
        }
        defaultValue="default"
      >
        <OptionCss
          key={"default-select"}
          disabled
          value="no"
          // selected={chosenVal === null ? true : false}
        >
          сонго
        </OptionCss>
        {options?.map((value, idx) => (
          <OptionCss key={"option-" + idx} value={value}>
            {value}
          </OptionCss>
        ))}
      </SelectCss>
    </SelectBoxContainer>
  );
};

export default SelectBox;
