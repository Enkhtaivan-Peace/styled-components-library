import {
  Label,
  LargeText,
  MediumText,
  SmallText,
  Text,
  TinyText,
  Title,
} from "components/ui/Typography";
import React from "react";
import { Column, Row } from "styles/layout";

const TypographyPage = () => {
  return (
    <>
      <div>Гарчиг:</div>
      <Column>
        <Title xs text="Энэ бол xs italic гарчиг" variant="primary" italic />
        <Title xs text="Энэ бол xs гарчиг" variant="secondary" />
        <Title sm text="Энэ бол small гарчиг" variant="success" />
        <Title text="Энэ бол md гарчиг" variant="info" />
        <Title lg text="Энэ бол lg гарчиг" variant="danger" />
        <Title xl text="Энэ бол xl гарчиг" variant="warning" />
        <Title xxl text="Энэ бол xxl гарчиг" />
        <Title xxxl text="Энэ бол xxxl гарчиг" />
      </Column>

      <Row gap="20px">
        <div>Label: </div>
        <Label text="энэ бол лэбел" variant="primary" />
        <Label text="энэ бол лэбел" variant="secondary" />
        <Label text="энэ бол лэбел" variant="success" />
        <Label text="энэ бол лэбел" variant="info" />
        <Label text="энэ бол лэбел" variant="warning" />
        <Label text="энэ бол лэбел" variant="danger" />
        <Label text="default энэ бол лэбел" />
      </Row>
      <Column gap="20px">
        <h3>Paragraph:</h3>
        <div>TinyText:</div>
        <TinyText
          italic
          variant="success"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <TinyText
          variant="info"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>SmallText:</div>
        <SmallText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>MediumText:</div>
        <MediumText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>LargeText:</div>
        <LargeText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>Custom fontSize text / no-responsive-fluid /:</div>
        <Text
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
          fontSize="20"
        />
        <Text
          color="green"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
          fontSize="30"
        />
      </Column>
    </>
  );
};

export default TypographyPage;
