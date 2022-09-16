import SimpleList from "components/ui/list/SimpleList";
import ItemList from "components/ui/list/ItemList";
import { Title } from "components/ui/Typography";
import React from "react";
import { Variant } from "styles/styleTypes";
const ListPage = () => {
  return (
    <>
      <Title text="ListPage" variant={Variant.PRIMARY} />
      <SimpleList />
      <ItemList />
    </>
  );
};

export default ListPage;
