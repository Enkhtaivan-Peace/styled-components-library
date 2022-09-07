import React from "react";
import { Fixed } from "styles/layout";
import styled from "styled-components";

const Foot = styled(Fixed)`
  bottom: 0;
  left: 200px;
  width: calc(100% - 216px);
  padding: 5px 20px;
  background: #e8d297;
`;
const Footer = () => {
  return <Foot>Phill Anderson 2022. / Styled Components ашиглав /</Foot>;
};

export default Footer;
