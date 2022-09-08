import { createGlobalStyle } from "styled-components";
import "../assets/fonts/font-face.css";
const GlobalStyle = createGlobalStyle`
    :root{
         // 480px - 1280px -ийн хооронд fluid 
        --font-size:clamp(0.5rem, 0.2rem + 1vw, 1rem); // min: 8px max:16px
        --space-sm: clamp(0.3125rem, 0.125rem + 0.625vw, 0.625rem); //min: 5px max:10px;
        --space-md: clamp(0.625rem, 0.25rem + 1.25vw, 1.25rem); // min-10px max-20px
        --transition: .3s;  
    }
    *{
        margin:0;
        padding: 0;
        box-sizing: border-box;
    }
    body{
       font-family: "NotoSansRegular";
       font-size: var(--font-size);
    }
    a{
        text-decoration: none;
    }
  
    .active{
        background-color: #baa05f;
    }
`;
export default GlobalStyle;
