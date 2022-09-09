import React, { useState } from "react";
import { FcAddDatabase, FcFullTrash, FcEditImage } from "react-icons/fc";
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
      isCloseBtn
      onClose={handleModalToggle}
      icon={<FcAddDatabase size={"md"} />}
      actions={[
        <Button
          key="modal-btn-success"
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          key="modal-btn-cancel"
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
      variant={"update"}
      title="Update modal"
      onClose={handleModalToggle}
      icon={<FcEditImage size={"small"} />}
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
      icon={<FcFullTrash size={"md"} />}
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
