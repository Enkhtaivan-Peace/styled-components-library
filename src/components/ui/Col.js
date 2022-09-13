import React from "react";
import { ColCss } from "styles/layout";

const Col = ({ children, span }) => {
  return <ColCss span={span}>{children}</ColCss>;
};

export default Col;
