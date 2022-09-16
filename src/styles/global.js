import { createGlobalStyle } from "styled-components";
import "../assets/fonts/font-face.css";
const GlobalStyle = createGlobalStyle`
    :root{
         // 480px - 1280px -ийн хооронд fluid 
        //font-family
        --font-bold: "NotoSansBold";
        --font-semi-bold: "NotoSansSemiBold";
        --font-extra-bold: "NotoSansExtraBold";
        --font-light: "NotoSansLight";
        --font-extra-light: "NotoSansExtraLight";
        --font-medium: "NotoSansMedium";
        --font-regular: "NotoSansRegular";
        --font-thin: "NotoSansThin";
        --font-thin-italic: "NotoSansThinItalic";

        
         //font-size
        --font-size-xs:clamp(0.5rem, 0.35rem + 0.5vw, 0.75rem); // min:8px max: 12px;
        --font-size-sm:clamp(0.5625rem, 0.375rem + 0.625vw, 0.875rem); // min:9px max: 14px;  
        --font-size-default:clamp(0.625rem, 0.4rem + 0.75vw, 1rem); // min: 10px max:16px
        --font-size-lg:clamp(0.75rem, 0.525rem + 0.75vw, 1.125rem); // min: 12px max:18px
        --font-size-xl:clamp(0.875rem, 0.65rem + 0.75vw, 1.25rem); // min: 14px max:20px
        --font-size-xxl:clamp(1rem, 0.775rem + 0.75vw, 1.375rem); // min: 16px max:22px
        --font-size-xxxl:clamp(1.125rem, 0.9rem + 0.75vw, 1.5rem); // min: 18px max:24px

        --space-sm: ${props => props.theme.spacing.spaceSm}; //min: 5px max:10px;
        --space-md: ${props => props.theme.spacing.spaceMd}; // min-10px max-20px
        --space-oval: ${props => props.theme.spacing.spaceOval};
        --transition: .3s;  
    }
    *{
        margin:0;
        padding: 0;
        box-sizing: border-box;
    }
    body{
       font-family: var(--font-regular);
       font-size: var(--font-size-default);
    }
    a{
        text-decoration: none;
    }
  
    .active{
        background-color: #baa05f;
    }
    input, select{
        min-width: 250px;
    }
`;
export default GlobalStyle;
