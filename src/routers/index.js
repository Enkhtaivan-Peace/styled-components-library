import React from "react";
import { useRoutes } from "react-router-dom";
import { ButtonPage, TypographyPage, GridPage, ModalPage } from "../pages";
const MainRouters = () => {
  const routes = [
    {
      path: "/",
      element: <ButtonPage />,
    },
    {
      path: "/typography",
      element: <TypographyPage />,
    },
    {
      path: "/grid",
      element: <GridPage />,
    },
    {
      path: "/modal",
      element: <ModalPage />,
    },
  ];

  const mainRouters = useRoutes(routes);
  return <>{mainRouters}</>;
};

export default MainRouters;
