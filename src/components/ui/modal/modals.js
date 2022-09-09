import React, { useState } from "react";
import { OverLay } from "styles/elements";
import Button from "../Button";
import MainModal from "./mainModal";
import { useGlobalModalContext } from "./modalContext";
export const CreateModal = () => {
  const { hideModal, store } = useGlobalModalContext();
  const { modalProps } = store || {};

  const handleModalToggle = () => {
    hideModal();
  };
  return (
    <MainModal
      variant={"create"}
      title="Create modal"
      isOpen={true}
      onClose={handleModalToggle}
      actions={[
        <Button
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      CREATE THIS THING
    </MainModal>
  );
};
export const UpdateModal = () => {
  const { hideModal, store } = useGlobalModalContext();
  const { modalProps } = store || {};

  const handleModalToggle = () => {
    hideModal();
  };
  return (
    <MainModal
      variant={"create"}
      title="Update modal"
      isOpen={true}
      onClose={handleModalToggle}
      actions={[
        <Button
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      UPDATE THIS THING
    </MainModal>
  );
};

export const DeleteModal = () => {
  const { hideModal, store } = useGlobalModalContext();
  const { modalProps } = store || {};

  const handleModalToggle = () => {
    hideModal();
  };
  return (
    <MainModal
      variant={"create"}
      title="Delete modal"
      isOpen={true}
      onClose={handleModalToggle}
      actions={[
        <Button
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      DELETE THIS THING?
    </MainModal>
  );
};
