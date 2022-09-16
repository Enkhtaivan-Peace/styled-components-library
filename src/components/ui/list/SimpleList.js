import React, { useEffect, useState } from "react";
import Grid from "../Grid";
import List from "./List";
import data from "./dummy1.json";
import { ListType } from "./type";
import { Flex } from "styles/layout";
const SimpleList = () => {
  const [listItems, setListItems] = useState([]);
  console.log(`listItems: `, listItems);
  useEffect(() => {
    setListItems(data.products);
  }, []);
  return (
    <Flex gap={10}>
      <List listItems={listItems} listType={ListType.ADD} />
      <List listItems={listItems} listType={ListType.THUMBNAIL} />
    </Flex>
  );
};

export default SimpleList;
