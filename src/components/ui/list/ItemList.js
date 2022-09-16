import React from 'react'
import styled from 'styled-components';
import { Item } from '../Box';
import Grid from '../Grid'
import Img from '../Img';
import { SmallText, Title } from '../Typography'
import data from "./dummy1.json";

const ItemList = () => {
  return (
    <>
    <Title variant={"secondary"} text="Items list:" />
    <Grid gap={10}>
        {
            data?.products.map( (item, idx) =>(
                  <ItemListPer key={'per-item-'+idx} {...item} />
            ))
        }
    </Grid>
    </>
  )
}

const ItemListPerCss = styled.div`
    display: flex;
    flex-direction: column;
    padding: 10px;
    background: #d8ebdd;
`;
export const ItemListPer = (props) =>{
    return (
        <ItemListPerCss>
            <Title text={props.title} str={15} />
            <SmallText text={props.description} str={30} />
            <Img src={props.thumbnail} />
        </ItemListPerCss>     
    );
}

export default ItemList