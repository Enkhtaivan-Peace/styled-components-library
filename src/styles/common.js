import styled from "styled-components";
import { TextColor, BorderColor, BgColor } from "./styledFucntions";

export const ButtonCss = styled.button`
  max-width: 600px;
  padding: 10px 20px;
  border: 2px solid;
  border-radius: 3px;
  cursor: pointer;
`;

export const OutlineBtnCss = styled(ButtonCss)`
  ${TextColor}
  ${BorderColor}
  background: transparent;
`;

export const BgBtnCss = styled(ButtonCss)`
  ${BgColor}
`;
