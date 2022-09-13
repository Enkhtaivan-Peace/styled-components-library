import React from "react";
import styled from "styled-components";
import { FcExpand, FcCollapse } from "react-icons/fc";
const ChevronCss = styled.span`
  position: absolute;
  top: 50%;
  left: 95%;
  transform: translate(-95%, -50%);
  width: 20px;
  height: 20px;
  z-index: 1;
`;
const Chevron = ({ isExpand }) => {
  return <ChevronCss>{isExpand ? <FcCollapse /> : <FcExpand />}</ChevronCss>;
};

export default Chevron;
