import React from "react";
import { Row, Fixed, YellowBg } from "styles/layout";
import styled from "styled-components";
import { Title } from "components/ui/Typography";

const Head = styled(Fixed)`
  width: inherit;
  background: #e8d297;
  header {
    height: 40px;
  }
`;

const Header = () => {
  return (
    <Head>
      <header>
        <Row
          padding="10px"
          justify="space-between"
          align="center"
          height="100%"
        >
          <Title sm text="Компонэнтийн сан" />
          <Title sm text="Phill Anderson" />
        </Row>
      </header>
    </Head>
  );
};

export default Header;
