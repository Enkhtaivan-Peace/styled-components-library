import { css } from "styled-components";

export const TextColor = css`
  color: ${(props) => {
    switch (props.variant) {
      case "primary":
        return "palevioletred";
      case "secondary":
        return "tomato";
      case "success":
        return "green";
      case "info":
        return "blue";
      case "warning":
        return "yellow";
      case "danger":
        return "red";
      case "disabled":
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BtnTextColor = css`
  color: ${(props) => {
    switch (props.variant) {
      case "primary":
        return "#f1f1f1";
      case "secondary":
        return "#f1f1f1";
      case "success":
        return "#f1f1f1";
      case "info":
        return "#f1f1f1";
      case "warning":
        return "green";
      case "danger":
        return "#f1f1f1";
      case "disabled":
        return "grey";
      default:
        return "#f1f1f1";
    }
  }};
`;

export const BorderColor = css`
  border-color: ${(props) => {
    switch (props.variant) {
      case "primary":
        return "palevioletred";
      case "secondary":
        return "tomato";
      case "success":
        return "green";
      case "info":
        return "blue";
      case "warning":
        return "yellow";
      case "danger":
        return "red";
      case "disabled":
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BgColor = css`
  background-color: ${(props) => {
    switch (props.variant) {
      case "primary":
        return "palevioletred";
      case "secondary":
        return "tomato";
      case "success":
        return "green";
      case "info":
        return "blue";
      case "warning":
        return "yellow";
      case "danger":
        return "red";
      case "disabled":
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BgBtnHoverColor = css`
  background-color: ${(props) => {
    switch (props.variant) {
      case "primary":
        return "#e59ab3";
      case "secondary":
        return "#ff7d66";
      case "success":
        return " #00b300";
      case "info":
        return "#4d4dff";
      case "warning":
        return "#ffff99";
      case "danger":
        return "#ff8080";
      case "disabled":
        return "none";
      default:
        return "grey";
    }
  }};
`;

export const FontSize = css`
  font-size: var(--font-size-default);
`;

export const CalcColumns540 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements / 6;
        case 10:
          return childElements / 5;
        case 8:
          return childElements / 4;
        case 6:
          return childElements / 3;
        case 4:
          return childElements / 2;
        default:
          return childElements;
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
        case 10:
          return childElements / 2;
        case 8:
          return childElements / 2;
        case 6:
          return childElements / 3;
        case 4:
          return childElements / 2;
        default:
          return childElements;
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
        case 8:
          return childElements / 2;
        case 6:
          return childElements / 2;
        case 4:
          return childElements;
        default:
          return childElements;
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
        default:
          return childElements;
      }
    }},
    1fr
  );
`;
export const CalcColumns1300 = css`
  grid-template-columns: repeat(
    ${({ childElements }) => {
      switch (childElements) {
        case 12:
          return childElements;
        default:
          return childElements;
      }
    }},
    1fr
  );
`;
