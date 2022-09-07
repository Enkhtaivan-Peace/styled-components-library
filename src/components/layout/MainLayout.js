import React from "react";
import Header from "./Header";
import SideBar from "./SideBar";
import Footer from "./Footer";
import { Container, MainPages } from "../../styles/layout";
const MainLayout = ({ children }) => {
  return (
    <Container>
      <Header />
      <SideBar />
      <MainPages>{children}</MainPages>
      <Footer />
    </Container>
  );
};

export default MainLayout;
