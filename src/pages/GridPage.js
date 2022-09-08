import React from "react";
import Grid from "components/ui/Grid";
import Box from "components/ui/Box";
import { Column } from "styles/layout";
import { Title } from "components/ui/Typography";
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
    </>
  );
};

export default GridPage;
