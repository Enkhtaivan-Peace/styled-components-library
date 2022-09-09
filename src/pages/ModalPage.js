import Button from "components/ui/Button";
import React, { useState } from "react";
import { Variant } from "styles/styleTypes";
import {
  MODAL_TYPES,
  useGlobalModalContext,
} from "components/ui/modal/modalContext";
import { FCenter } from "styles/layout";
const ModalPage = () => {
  const { showModal } = useGlobalModalContext();

  const createModal = () => {
    showModal(MODAL_TYPES.CREATE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  const updateModal = () => {
    showModal(MODAL_TYPES.UPDATE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  const deleteModal = () => {
    showModal(MODAL_TYPES.DELETE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  return (
    <FCenter gap="10">
      <Button
        text="open create modal"
        variant={Variant.PRIMARY}
        outline
        onClick={createModal}
      />
      <Button
        text="open update modal"
        variant={Variant.SUCCESS}
        outline
        onClick={updateModal}
      />
      <Button
        text="open delete modal"
        variant={Variant.INFO}
        outline
        onClick={deleteModal}
      />
    </FCenter>
  );
};

export default ModalPage;
