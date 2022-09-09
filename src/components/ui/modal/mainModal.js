import React, { useRef } from "react";
import {
  ModalBody,
  ModalCss,
  ModalHeader,
  ModalFooter,
  OverLay,
} from "styles/elements";
import { Absolute, Center, FCenter, Column, Container } from "styles/layout";
import { useClickoutside } from "./modalHooks";
const MainModal = ({ children, variant, title, isOpen, onClose, actions }) => {
  const ref = useRef();
  useClickoutside(ref, onClose);
  return (
    <OverLay>
      <ModalCss ref={ref}>
        <ModalHeader>{title}</ModalHeader>
        <ModalBody>
          <FCenter column gap="10">
            <div>{children}</div>
          </FCenter>
        </ModalBody>
        <ModalFooter>
          <FCenter gap="10">
            {actions?.length > 0 && actions.map((button) => button)}
          </FCenter>
        </ModalFooter>
      </ModalCss>
    </OverLay>
  );
};

export default MainModal;
