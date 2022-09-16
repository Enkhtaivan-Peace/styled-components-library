import React from "react";
import styled from "styled-components";
const BoxCss = styled.div`
  height: fit-content;
  background-color: ${({bg}) => bg ? bg : "transparent"};

`;
const Box = ({bg}) => {
  return <BoxCss bg={bg}>Box</BoxCss>;
};


export const Item = ({children}) =>{
  return <BoxCss>{children}</BoxCss>
}

export default Box;
