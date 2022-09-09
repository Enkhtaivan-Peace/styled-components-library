import React, { useRef } from "react";
import { FcUndo } from "react-icons/fc";
import {
  ModalBody,
  ModalCss,
  ModalHeader,
  ModalFooter,
  OverLay,
  CleanButton,
} from "styles/elements";
import {
  Absolute,
  Center,
  FCenter,
  Column,
  Container,
  Flex,
} from "styles/layout";
import { useClickoutside } from "./modalHooks";

const MainModal = ({
  children,
  variant,
  title,
  icon,
  onClose,
  actions,
  isCloseBtn,
}) => {
  const ref = useRef();
  useClickoutside(ref, onClose);
  return (
    <OverLay>
      <ModalCss ref={ref}>
        <ModalHeader>
          <Flex between>
            {title}{" "}
            {isCloseBtn && (
              <CleanButton onClick={onClose}>
                <FcUndo />
              </CleanButton>
            )}
          </Flex>
        </ModalHeader>
        <ModalBody>
          <FCenter column gap="10">
            <div>{icon && icon}</div>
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
