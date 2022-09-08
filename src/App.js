import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, DefaultTheme } from "styled-components";
import MainRouters from "./routers";
import GlobalStyle from "./styles/global";
import MainLayout from "components/layout/MainLayout";
import { lightTheme } from "styles/theme";
function App() {
  const [theme] = useState(lightTheme);
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <BrowserRouter>
        <MainLayout>
          <MainRouters />
        </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
