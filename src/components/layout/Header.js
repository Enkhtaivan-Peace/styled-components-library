import React from "react";
import { Row, Fixed, YellowBg } from "styles/layout";
import styled from "styled-components";

const Head = styled(Fixed)`
  width: inherit;
  background: #e8d297;
`;

const Header = () => {
  return (
    <Head>
      <header>
        <Row padding="10px" justify="space-evenly">
          <div>Компонэнтийн сан</div>
          <div>Phill Anderson</div>
        </Row>
      </header>
    </Head>
  );
};

export default Header;
