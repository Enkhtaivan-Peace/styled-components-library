import styled, { css } from "styled-components";
import {
  Padding,
  TextColor,
  Border,
  BorderColor,
  BgColor,
  BtnTextColor,
  BgBtnHoverColor,
  FontSize,
} from "./styledFunctions";

export const ButtonCss = styled.button`
  position: relative;
  max-width: 600px;
  padding: var(--space-sm) var(--space-md);
  border: 2px solid;
  border-radius: 3px;
  cursor: pointer;
`;

export const OutlineBtnCss = styled(ButtonCss)`
  ${TextColor}
  ${Border}
  ${BorderColor}
  ${FontSize}
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: transparent;
  &:focus {
    outline: none;
  }
`;

export const BgBtnCss = styled(ButtonCss)`
  ${BgColor}
  ${BtnTextColor}
  ${FontSize}
  border: none;
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  transition: background var(--transition) ease;
  &:hover {
    ${BgBtnHoverColor}
  }
`;

export const ElegantBtnCss = styled(ButtonCss)`
  ${FontSize}
  ${TextColor}
  ${BorderColor}
  background: none;
  overflow: hidden;
  /* ${BorderColor} */
  &:before {
    background: grey;
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: -1;
    transition: all 0.6s ease;
    width: 100%;
    height: 0%;
    transform: translate(-50%, -50%) rotate(45deg);
  }
  &:hover:before {
    height: 500%;
  }
  &:hover {
    color: #fff;
  }
`;

export const TransparentBtn = styled(ButtonCss)`
  color: ${({ color }) => (color ? color : "initial")};
  ${FontSize}
  border: none;
  border-radius: 200px;
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: none;
  &:focus {
    outline: none;
  }
`;

export const CleanButton = styled.button`
  border: none;
  background: none;
  outline: none;
  cursor: pointer;
`;

export const TitleCss = styled.h4`
  ${(props) =>
    props.xs &&
    css`
      font-size: var(--font-size-xs);
    `}
  ${(props) =>
    props.sm &&
    css`
      font-size: var(--font-size-sm);
    `}
  ${(props) =>
    props.md &&
    css`
      font-size: var(--font-size-default);
    `}
  ${(props) =>
    props.lg &&
    css`
      font-size: var(--font-size-lg);
    `}
  ${(props) =>
    props.xl &&
    css`
      font-size: var(--font-size-xl);
    `}
  ${(props) =>
    props.xxl &&
    css`
      font-size: var(--font-size-xxl);
    `}
  ${(props) =>
    props.xxxl &&
    css`
      font-size: var(--font-size-xxxl);
    `}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
  /* color: ${({ color }) => (color ? color : "initial")}; */
  ${TextColor}
`;

export const TextCss = styled.p`
  ${(props) =>
    props.xs &&
    css`
      font-size: var(--font-size-xs);
    `}
  ${(props) =>
    props.sm &&
    css`
      font-size: var(--font-size-sm);
    `}
  ${(props) =>
    props.md &&
    css`
      font-size: var(--font-size-default);
    `}
  ${(props) =>
    props.lg &&
    css`
      font-size: var(--font-size-lg);
    `}
   ${(props) =>
    props.fontSize &&
    css`
      font-size: ${props.fontSize}px;
    `}
    /* color: ${({ color }) => (color ? color : "initial")}; */
     ${TextColor}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const LabelCss = styled.label`
  ${TextColor}
`;

export const OverLay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: rgba(90, 90, 90, 0.8);
  z-index: 999;
`;
export const ModalCss = styled.div`
  width: 600px;
  padding: 10px;
  margin: 0 10px;
  background: #fff;
`;
export const ModalHeader = styled.div`
  padding: 10px;
`;
export const ModalBody = styled.div`
  padding: 10px;
  border-top: 1px solid grey;
`;
export const ModalFooter = styled.div`
  padding: 10px;
`;

/**form**/
export const Formcss = styled.form`
  /* width: ${({ width }) => (width ? width : "30")}%; */
  background: #edece8;
`;
export const InputCss = styled.input`
  ${FontSize}
  ${Padding}
  border: 1px solid;
  ${BorderColor}
  &:focus {
    outline: 0;
  }
`;
export const SelectBoxContainer = styled.div`
  width: fit-content;
  position: relative;
  background: white;
  @media (min-width: 560px) {
    width: auto;
  }
`;
export const SelectCss = styled.select`
  position: relative;
  ${FontSize}
  ${Padding}
  border: 1px solid;
  ${BorderColor}
  background-color:transparent;
  outline: none;
  z-index: 2;
  appearance: none;
  cursor: pointer;
`;
export const OptionCss = styled.option``;

export const CheckBoxWrapper = styled.div`
  position: relative;
`;
export const CheckBoxLabel = styled.label`
  position: absolute;
  top: 0;
  left: 0;
  width: 42px;
  height: 26px;
  border-radius: 15px;
  background: #bebebe;
  cursor: pointer;
  &::after {
    content: "";
    display: block;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    margin: 3px;
    background: #ffffff;
    box-shadow: 1px 3px 3px 1px rgba(0, 0, 0, 0.2);
    transition: 0.2s;
  }
`;
export const CheckBoxCss = styled.input`
  opacity: 0;
  z-index: 1;
  border-radius: 15px;
  width: 42px;
  height: 26px;
  &:checked + ${CheckBoxLabel} {
    background: #4fbe79;
    &::after {
      content: "";
      display: block;
      border-radius: 50%;
      width: 18px;
      height: 18px;
      margin-left: 21px;
      transition: 0.2s;
    }
  }
`;

export const ImageCss = styled.img`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  aspect-ratio: 16/9;
  object-fit: cover;
`;

export const OvalCss = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-oval);
  height: var(--space-oval);
  border-radius: 100px;
  background: ${({ bg }) => (bg ? bg : "none")};
`;
