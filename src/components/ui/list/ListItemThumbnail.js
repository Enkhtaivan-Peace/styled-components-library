import React from "react";
import { ImageCss, OvalCss } from "styles/elements";
import { Flex } from "styles/layout";
import { SmallText } from "../Typography";
import { FcCheckmark } from "react-icons/fc";
import { Variant } from "styles/styleTypes";
import Img from "../Img";
import Oval from "components/ui/Oval";
const ListItemThumbnail = ({ thumbnail, title, description }) => {
  return (
    <Flex yCenter>
      <Oval bg="grey" icon={<FcCheckmark />} />
      <Img src={thumbnail} alt={`${title}-picture`} width={50} />
      <SmallText text={description} />
    </Flex>
  );
};

export default ListItemThumbnail;
