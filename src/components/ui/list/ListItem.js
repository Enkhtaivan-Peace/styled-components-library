import React from "react";
import { Flex } from "styles/layout";
import { SmallText, TinyText, Title } from "../Typography";
import { ListItemCss, Span, ItemAdd } from "./listStyle";

import ListItemAdd from "./ListItemAdd";
import ListItemThumbnail from "./ListItemThumbnail";
import { ListType } from "./type";
const ListItem = (props) => {
  const {
    id,
    brand,
    category,
    description,
    discountPercentage,
    images,
    price,
    rating,
    stock,
    thumbnail,
    title,
  } = props;
  console.log(props);

  const renderListItem = (listType) => {
    switch (listType) {
      case ListType.ADD:
        return <ListItemAdd description={description} />;
      case ListType.THUMBNAIL:
        return (
          <ListItemThumbnail
            thumbnail={thumbnail}
            title={title}
            description={description}
          />
        );
      default:
        return;
    }
  };
  return (
    <ListItemCss>
      <Flex yCenter>
        <Title text={title} /> <Span>-</Span> <TinyText text={`${price}$`} />
      </Flex>

      {renderListItem(props.listType)}
    </ListItemCss>
  );
};

export default ListItem;
