import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, DefaultTheme } from "styled-components";
import MainRouters from "./routers";
import GlobalStyle from "./styles/global";
import MainLayout from "components/layout/MainLayout";
import { lightTheme } from "styles/theme";
import GlobalModal from "components/ui/modal/modalContext";
function App() {
  const [theme] = useState(lightTheme);

  console.log(`theme`,theme)
  return (
    <ThemeProvider theme={theme}>
      <GlobalModal>
        <GlobalStyle />
        <BrowserRouter>
          <MainLayout>
            <MainRouters />
          </MainLayout>
        </BrowserRouter>
      </GlobalModal>
    </ThemeProvider>
  );
}

export default App;
