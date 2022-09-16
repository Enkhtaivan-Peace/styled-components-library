import styled, { css } from "styled-components";
import {
  CalcColumns540,
  CalcColumns768,
  CalcColumns960,
  CalcColumns1180,
  CalcColumns1300,
} from "./styledFunctions";
export const Container = styled.div`
  width: 100%;
  position: relative;
  margin-right: auto;
  margin-left: auto;
  /* @media screen and (max-width: 960px) {
    padding: 0 30px;
  } */
`;

export const ColCss = styled.div`
  position: relative;
  flex-wrap: wrap;
  flex-basis: 0.5;
`;

export const Row = styled.div`
  display: flex;
  justify-content: ${({ justify }) => (justify ? justify : "")};
  align-items: ${({ align }) => (align ? align : "")};
  gap: ${({ gap }) => (gap ? gap : "")};
  padding: ${({ padding }) => (padding ? padding : "")};
  margin: ${({ margin }) => (margin ? margin : "")};
  position: ${({ position }) => (position ? position : "")};
  width: ${({ width }) => (width ? width : "auto")};
  min-width: ${({ minWidth }) => (minWidth ? minWidth : "auto")};
  max-width: ${({ maxWidth }) => (maxWidth ? maxWidth : "auto")};
  height: ${({ height }) => (height ? height : "auto")};
  max-height: ${({ maxHeight }) => (maxHeight ? maxHeight : "auto")};
  min-height: ${({ minHeight }) => (minHeight ? minHeight : "auto")};
  flex-wrap: ${({ wrap }) => (wrap ? "wrap" : "no-wrap")};
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: ${({ justify }) => (justify ? justify : "")};
  align-items: ${({ align }) => (align ? align : "")};
  gap: ${({ gap }) => (gap ? gap : "")};
  padding: ${({ padding }) => (padding ? padding : "")};
  margin: ${({ margin }) => (margin ? margin : "")};
  position: ${({ position }) => (position ? position : "")};
  width: ${({ width }) => (width ? width : "auto")};
  min-width: ${({ minWidth }) => (minWidth ? minWidth : "auto")};
  max-width: ${({ maxWidth }) => (maxWidth ? maxWidth : "auto")};
  height: ${({ height }) => (height ? height : "auto")};
  max-height: ${({ maxHeight }) => (maxHeight ? maxHeight : "auto")};
  min-height: ${({ minHeight }) => (minHeight ? minHeight : "auto")};
`;

export const Fixed = styled.div`
  position: fixed;
`;

export const MainPages = styled.main`
  top: 42px;
  left: 200px;
  padding-top: 50px;
  padding-left: 210px;
  padding-right: 10px;
  padding-bottom: 32px;
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
`;
export const Flex = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ gap }) => (gap ? gap : "0")}px;

  ${({ between }) => {
    return (
      between &&
      css`
        justify-content: space-between;
      `
    );
  }};
  ${({ yCenter }) => {
    return (
      yCenter &&
      css`
        align-items: center;
      `
    );
  }};
  ${({ xCenter }) => {
    return (
      xCenter &&
      css`
        justify-content: center;
      `
    );
  }};
  @media(min-width: 580px){
    flex-direction: row;
  }
`;

export const GridCss = styled.div`
  display: grid;
  gap: ${({ gap }) => (gap ? gap : "0")}px;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
`;
export const Parent = styled.div`
  width: 600px;
  background: teal;
`;
// parent нь width - тэй байх ёстой
export const Center = styled.div`
  width: ${({ width }) => (width ? width : "100")}px;
  margin: 0 auto;
`;

export const FCenter = styled.div`
  display: flex;
  flex-direction: ${({ column }) => (column ? "column" : "row")};
  align-items: center;
  justify-content: center;
  gap: ${({ gap }) => (gap ? gap : "0")}px;
`;

export const Absolute = styled.div`
  position: absolute;
  ${({ pos }) => {
    return (
      pos &&
      css`
        top: ${pos && pos.t}px;
        left: ${pos && pos.l}px;
      `
    );
  }};
  ${({ center, pos }) => {
    return (
      center &&
      css`
        inset: 0;
        margin: auto;
        width: 100px;
        height: 100px;
        top: ${pos && pos.t}px;
        left: ${pos && pos.l}px;
      `
    );
  }};
`;
