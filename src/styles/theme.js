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

const defaultTheme = {
  fontFamily: fonts.family,
  fontSize: fonts.size,
};
export const lightTheme = {
  ...defaultTheme,
};
