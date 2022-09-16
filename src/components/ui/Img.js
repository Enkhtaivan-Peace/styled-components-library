import React from 'react'
import { ImageCss } from 'styles/elements'

const Img = ({src, width}) => {
  return (
   <ImageCss src={src} width={width} />
  )
}

export default Img