import React from "react";
import Grid from "components/ui/Grid";
import Col from "components/ui/Col";
import Box from "components/ui/Box";
import { Title } from "components/ui/Typography";
import { Absolute, Center, Container, Parent, Flex } from "styles/layout";
const GridPage = () => {
  return (
    <>
      <Title text="12 columns" />
      <Grid gap="5">
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
      </Grid>
      <Title text="10 columns" />
      <Grid gap="5">
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
      </Grid>
      <Title text="8 columns" />
      <Grid gap="5">
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
      </Grid>
      <Title text="6 columns" />
      <Grid gap="5">
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
      </Grid>
      <Title text="4 columns" />
      <Grid gap="5">
        <Box />
        <Box />
        <Box />
        <Box />
      </Grid>
      <Title text="2 columns" />
      <Grid gap="5">
        <Box />
        <Box />
      </Grid>

      <Container>
        <Title text="Centering Items using margin" />
        <Center>
          <Box />
        </Center>
      </Container>

      <Container>
        <Title text="Centering Items using absolute" />
        <Absolute center pos={{ t: 60, l: 0 }}>
          <Box />
        </Absolute>
      </Container>

      <Container>
        <Title text="Absolute element" />
        <Absolute pos={{ t: 60, l: 20 }}>
          <Box />
        </Absolute>
      </Container>
    </>
  );
};

export default GridPage;
