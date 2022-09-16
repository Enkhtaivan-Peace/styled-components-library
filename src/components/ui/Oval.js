import React from 'react'
import { ImageCss, OvalCss } from "styles/elements";
import { IconBtn } from "./Button";

const Oval = ({icon, bg, color }) => {
  return (
    <OvalCss bg={bg}>
         <IconBtn icon= {icon} color={color} />
     </OvalCss>
  )
}

export default Oval