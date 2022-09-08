import React from "react";
import { GridCss } from "styles/layout";

const Grid = ({ children, gap }) => {
  const elementCount = children?.length;
  return (
    <GridCss childElements={elementCount} gap={gap}>
      {children}
    </GridCss>
  );
};

export default Grid;
