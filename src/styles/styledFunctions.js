import { css } from "styled-components";
import { Variant, Size } from "./styleTypes";
export const TextColor = css`
  color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.DANGER:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BtnTextColor = css`
  color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "#f1f1f1";
      case Variant.SECONDARY:
        return "#f1f1f1";
      case Variant.SUCCESS:
        return "#f1f1f1";
      case Variant.INFO:
        return "#f1f1f1";
      case Variant.WARNING:
        return "green";
      case Variant.DANGER:
        return "#f1f1f1";
      case Variant.DISABLED:
        return "grey";
      default:
        return "#f1f1f1";
    }
  }};
`;
export const Border = css`
  border: ${({ variant }) => {
    switch (variant) {
      case "icon":
        return "none";
      default:
        return "1px solid";
    }
  }};
`;
export const BorderColor = css`
  border-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.DANGER:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      case "icon":
        return "none";
      default:
        return "grey";
    }
  }};
`;

export const BgColor = css`
  background-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.WARNING:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BgBtnHoverColor = css`
  background-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "#e59ab3";
      case Variant.SECONDARY:
        return "#ff7d66";
      case Variant.SUCCESS:
        return " #00b300";
      case Variant.INFO:
        return "#4d4dff";
      case Variant.WARNING:
        return "#ffff99";
      case Variant.DANGER:
        return "#ff8080";
      case Variant.DISABLED:
        return "none";
      default:
        return "grey";
    }
  }};
`;

export const FontSize = css`
  font-size: var(--font-size-default);
`;

export const Padding = css`
  padding: ${({ size, theme }) => {
    switch (size) {
      case Size.XS:
        return "2px 6px";
      case Size.SM:
        return "5px 10px";
      case Size.MD:
        return `${theme.spacing.spaceSm} ${theme.spacing.spaceMd}`;
      case Size.LG:
        return "#4d4dff";
      case Size.XL:
        return "#ffff99";
      case Size.XXL:
        return "#ff8080";
      case Size.XXXL:
        return "none";
      default:
        return "grey";
    }
  }};
`;

export const CalcColumns540 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements / 6;
        case 11:
          return childElements / 6;  
        case 10:
          return childElements / 5;
        case 9:
          return childElements / 5;  
        case 8:
          return childElements / 4;
        case 7:
          return childElements / 4;
        case 6:
          return childElements / 3;
        case 5:
          return childElements / 3;
        case 4:
          return childElements / 2;
        case 3:
          return childElements / 2;  
        case 2:
          return childElements;  
        case 1:
          return childElements;
        default:
          return 2;
      }
    }},
    1fr
  );
`;
export const CalcColumns768 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements / 3;
        case 11:
          return childElements / 3;  
        case 10:
          return childElements / 2;
        case 9:
          return childElements / 2;
        case 8:
          return childElements / 2;
        case 7:
          return childElements / 2;
        case 6:
          return childElements / 3;
        case 5:
          return childElements / 3;  
        case 4:
          return childElements / 2;
        case 3:
          return childElements;  
        case 2:
          return childElements;  
        case 1:
          return childElements;  
          default:
          return 4;
      }
    }},
    1fr
  );
`;

export const CalcColumns960 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements / 2;
        case 10:
          return childElements / 2;
        case 9:
          return childElements /2;
        case 8:
          return childElements / 2;
        case 7:
          return childElements / 2;  
        case 6:
          return childElements / 2;
        case 5:
          return childElements /2;  
        case 4:
          return childElements;
        case 3:
          return childElements;  
        case 2:
          return childElements; 
        case 1:
          return childElements;         
        default:
          return 6;
      }
    }},
    1fr
  );
`;
export const CalcColumns1180 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements / 1.5;
        case 10:
          return childElements / 1.5;
        case 8:
          return childElements / 1;
        case 6:
          return childElements / 2;
        case 4:
          return childElements;
        case 3:
          return childElements;
        case 2: 
          return childElements;  
        case 1: 
          return childElements;  
        default:
          return 4;
      }
    }},
    1fr
  );
`;
export const CalcColumns1300 = css`
  grid-template-columns: repeat(
    auto-fill
    ,
     minmax(150px, 1fr)
  );
`;
