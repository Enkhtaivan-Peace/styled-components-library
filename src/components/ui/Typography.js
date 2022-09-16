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
  str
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
      { str ? text.substring(0, str) +' ...'  : text}
    </TitleCss>
  );
};

export const Text = ({ italic, text, fontSize, variant, str }) => {
  return (
    <TextCss italic={italic} variant={variant} fontSize={fontSize}>
     { str ? text.substring(0, str) +' ...'  : text}
    </TextCss>
  );
};
export const TinyText = ({ italic, text, variant,str }) => {
  return (
    <TextCss italic={italic} variant={variant} xs>
      { str ? text.substring(0, str) +' ...'  : text}
    </TextCss>
  );
};
export const SmallText = ({ italic, text, variant, str }) => {
  return (
    <TextCss italic={italic} variant={variant} sm>
        { str ? text.substring(0, str) +' ...'  : text}
    </TextCss>
  );
};
export const MediumText = ({ italic, text, variant,str }) => {
  return (
    <TextCss italic={italic} variant={variant} md>
     { str ? text.substring(0, str) +' ...'  : text}
    </TextCss>
  );
};
export const LargeText = ({ italic, text, variant,str }) => {
  return (
    <TextCss italic={italic} variant={variant} lg>
     { str ? text.substring(0, str) +' ...'  : text}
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
