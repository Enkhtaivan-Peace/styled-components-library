import React from "react";
import { TitleCss, TextCss, LabelCss } from "styles/elements";
import { Variant } from "styles/styleTypes";
export const Title = ({
  variant,
  italic,
  color,
  text,
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
  xxxl,
}) => {
  return (
    <TitleCss
      variant={variant}
      italic={italic}
      color={color}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      xxxl={xxxl}
    >
      {text}
    </TitleCss>
  );
};

export const Text = ({ italic, text, fontSize, variant }) => {
  return (
    <TextCss italic={italic} variant={variant} fontSize={fontSize}>
      {text}
    </TextCss>
  );
};
export const TinyText = ({ italic, text, variant }) => {
  return (
    <TextCss italic={italic} variant={variant} xs>
      {text}
    </TextCss>
  );
};
export const SmallText = ({ italic, text, variant }) => {
  return (
    <TextCss italic={italic} variant={variant} sm>
      {text}
    </TextCss>
  );
};
export const MediumText = ({ italic, text, variant }) => {
  return (
    <TextCss italic={italic} variant={variant} md>
      {text}
    </TextCss>
  );
};
export const LargeText = ({ italic, text, variant }) => {
  return (
    <TextCss italic={italic} variant={variant} lg>
      {text}
    </TextCss>
  );
};

export const Label = ({ text, variant }) => {
  return <LabelCss variant={variant}>{text}</LabelCss>;
};

export const ErrorMsg = ({ text, italic }) => {
  return (
    <TextCss italic={italic} variant={Variant.DANGER}>
      {text}
    </TextCss>
  );
};
