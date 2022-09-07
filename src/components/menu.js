import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";

const MenuItem = styled(NavLink)`
  padding: 10px;
  color: #fff;
`;
const Menu = ({ href, text }) => {
  return (
    <MenuItem
      to={href}
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      {text}
    </MenuItem>
  );
};

export default Menu;
