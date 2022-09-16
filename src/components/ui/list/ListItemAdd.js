import React from "react";
import { FiPlus } from "react-icons/fi";
import { IconBtn } from "../Button";
import { ItemAdd } from "./listStyle";
import { Flex } from "styles/layout";
import { SmallText, TinyText, Title } from "../Typography";
import { Variant } from "styles/styleTypes";

const ListItemAdd = ({ description }) => {
  return (
    <ItemAdd>
      <SmallText text={description} />
      <div style={{ background: "white" }}>
        <Flex xCenter>
          <IconBtn icon={<FiPlus />} variant={Variant.PRIMARY} />
        </Flex>
      </div>
    </ItemAdd>
  );
};

export default ListItemAdd;
