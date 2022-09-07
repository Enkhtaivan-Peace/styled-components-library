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
      default:
        return "grey";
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
      default:
        return "tomato";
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
      default:
        return "white";
    }
  }};
`;
