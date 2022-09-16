const fonts = {
  family: {
    semiBold: `NotoSansSemiBold`,
    bold: `NotoSansBold`,
    extraBold: `NotoSansExtraBold`,
    extraLight: `NotoSansExtraLight`,
    light: `NotoSansLight`,
    medium: `NotoSansMedium`,
    regular: `NotoSansRegular`,
    thin: `NotoSansThin`,
    thinItalic: `NotoSansThinItalic`,
  },
  size: {
    text: {
      xs: "0.5rem", //8px
      sm: "0.7rem", //10px
      md: "0.85rem", // 12px
      lg: "1rem", // 14px
      xl: "1.14rem", // 16px
      xxl: "1.285rem", // 18px
    },
  },
};

const spacing = {
  spaceSm: "clamp(0.3125rem, 0.125rem + 0.625vw, 0.625rem)", //min: 5px max:10px;
  spaceMd: "clamp(0.625rem, 0.25rem + 1.25vw, 1.25rem)", // min-10px max-20px
  spaceOval: "clamp(1.875rem, 1.125rem + 2.5vw, 3.125rem)", //min30px max50px
};

const defaultTheme = {
  fontFamily: fonts.family,
  fontSize: fonts.size,
  spacing,
};
export const lightTheme = {
  ...defaultTheme,
};
