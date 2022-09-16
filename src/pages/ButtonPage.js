import React from "react";
import Button, { ElegantBtn, IconBtn } from "components/ui/Button";
import { Row } from "styles/layout";
import { Variant } from "styles/styleTypes";
import { FiPlus } from "react-icons/fi";

export const ButtonPage = () => {
  return (
    <>
      <div>Outlined Buttons:</div>
      <Row gap="10px" wrap>
        <Button text="primary" variant={Variant.PRIMARY} outline />
        <Button text="secondary" variant={Variant.SECONDARY} outline />
        <Button text="success" variant={Variant.SUCCESS} outline />
        <Button text="info" variant={Variant.INFO} outline />
        <Button text="warning" variant={Variant.WARNING} outline />
        <Button text="danger" variant={Variant.DANGER} outline />
        <Button text="disabled" variant={Variant.DISABLED} outline />
        <Button text="default" outline />
      </Row>
      <div>Backgrounded Buttons:</div>
      <Row gap="10px" wrap>
        <Button text="primary" variant={Variant.PRIMARY} />
        <Button text="secondary" variant={Variant.SECONDARY} />
        <Button text="success" variant={Variant.SUCCESS} />
        <Button text="info" variant={Variant.INFO} />
        <Button text="warning" variant={Variant.WARNING} />
        <Button text="danger" variant={Variant.DANGER} />
        <Button text="disabled" variant={Variant.DISABLED} />
        <Button text="default" />
      </Row>
      <div>Elegant Buttons:</div>
      <Row>
        <ElegantBtn text="elegant button" />
      </Row>
      <div>Icon Button:</div>
      <Row>
        <IconBtn icon={<FiPlus />} />
      </Row>
    </>
  );
};

export default ButtonPage;
