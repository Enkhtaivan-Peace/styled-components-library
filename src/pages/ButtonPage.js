import React from "react";
import Button, { ElegantBtn } from "components/ui/Button";
import { Row } from "styles/layout";

export const ButtonPage = () => {
  return (
    <>
      <div>Outlined Buttons:</div>
      <Row gap="10px" wrap>
        <Button text="primary" variant="primary" outline />
        <Button text="secondary" variant="secondary" outline />
        <Button text="success" variant="success" outline />
        <Button text="info" variant="info" outline />
        <Button text="warning" variant="warning" outline />
        <Button text="danger" variant="danger" outline />
        <Button text="disabled" variant="disabled" outline />
        <Button text="default" outline />
      </Row>
      <div>Backgrounded Buttons:</div>
      <Row gap="10px" wrap>
        <Button text="primary" variant="primary" />
        <Button text="secondary" variant="secondary" />
        <Button text="success" variant="success" />
        <Button text="info" variant="info" />
        <Button text="warning" variant="warning" />
        <Button text="danger" variant="danger" />
        <Button text="disabled" variant="disabled" />
        <Button text="default" />
      </Row>
      <div>Elegant Buttons:</div>
      <Row>
        <ElegantBtn text="elegant" />
      </Row>
    </>
  );
};

export default ButtonPage;
