import React from "react";
import { Column, Fixed } from "styles/layout";
import styled from "styled-components";
import Menu from "../menu";
const Sidebar = styled(Fixed)`
  width: 200px;
  top: 40px;
  height: calc(100vh - 40px);
  background: #e8d297;
`;
const SideBar = () => {
  return (
    <Sidebar>
      <Column>
        <Menu href="/" text="Товч" />
        <Menu href="/typography" text="Бичиг үсэг" />
        <Menu href="/grid" text="Грид" />
        <Menu href="/modal" text="модаль" />
        <Menu href="/form" text="Form" />
        <Menu href="/list" text="List" />
        <Menu href="/image" text="Image" />
      </Column>
    </Sidebar>
  );
};

export default SideBar;
