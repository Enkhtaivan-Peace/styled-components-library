import React, { useEffect, useState } from "react";
import { ListCss } from "./listStyle";
import ListItem from "./ListItem";
const List = ({ listItems, listType }) => {
  return (
    <ListCss>
      {listItems?.length > 0 &&
        listItems.map((item, idx) => (
          <ListItem key={"list-item-" + idx} {...item} listType={listType} />
        ))}
    </ListCss>
  );
};

export default List;
