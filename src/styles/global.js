import styled, { createGlobalStyle } from "styled-components";
import "../assets/fonts/font-face.css";
const GlobalStyle = createGlobalStyle`
    *{
        margin:0;
        padding: 0;
        box-sizing: border-box;
    }
    body{
        font-family: "NotoSansRegular"
    }
    a{
        text-decoration: none;
    }
  
    .active{
        background-color: #baa05f;
    }
`;
export default GlobalStyle;
