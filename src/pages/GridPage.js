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
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>
      <Title text="10 columns" />
      <Grid gap="5">
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>
      <Title text="8 columns" />
      <Grid gap="5">
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>
      <Title text="6 columns" />
      <Grid gap="5">
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>
      <Title text="4 columns" />
      <Grid gap="5">
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>
      <Title text="2 columns" />
      <Grid gap="5">
        <Box bg="#e3c540" />
        <Box bg="#e3c540" />
      </Grid>

      <Container>
        <Title text="Centering Items using margin" />
        <Center>
          <Box bg="#e3c540"/>
        </Center>
      </Container>

      <Container>
        <Title text="Centering Items using absolute" />
        <Absolute center pos={{ t: 60, l: 0 }}>
          <Box  bg="#e3c540"/>
        </Absolute>
      </Container>

      <Container>
        <Title text="Absolute element" />
        <Absolute pos={{ t: 100, l: 100 }}>
          <Box bg="#e3c540" />
        </Absolute>
      </Container>
    </>
  );
};

export default GridPage;
