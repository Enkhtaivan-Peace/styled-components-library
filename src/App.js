import { BrowserRouter } from "react-router-dom";
import MainRouters from "./routers";
import GlobalStyle from "./styles/global";
import MainLayout from "components/layout/MainLayout";
function App() {
  return (
    <>
      <GlobalStyle />
      <BrowserRouter>
        <MainLayout>
          <MainRouters />
        </MainLayout>
      </BrowserRouter>
    </>
  );
}

export default App;
