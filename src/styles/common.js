import styled from "styled-components";
import {
  TextColor,
  BorderColor,
  BgColor,
  BtnTextColor,
  BgBtnHoverColor,
  FontSize,
} from "./styledFunctions";

export const ButtonCss = styled.button`
  max-width: 600px;
  padding: var(--space-sm) var(--space-md);
  border: 2px solid;
  border-radius: 3px;
  cursor: pointer;
`;

export const OutlineBtnCss = styled(ButtonCss)`
  ${TextColor}
  ${BorderColor}
  ${FontSize}
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: transparent;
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
