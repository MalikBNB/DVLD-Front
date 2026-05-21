import { theme, type ConfigProviderProps, type ThemeConfig } from "antd";
import {
  BORDER_RADIUS,
  FONT_FAMILY,
  FONT_SIZE,
  PRIMARY_COLOR,
} from "./constants";
import en_US from "antd/locale/en_US";

const appTheme: ThemeConfig = {
  algorithm: theme.compactAlgorithm,

  token: {
    colorPrimary: PRIMARY_COLOR,
    borderRadius: BORDER_RADIUS,
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZE,
  },

  components: {
    Layout: {
      siderBg: "#f8fafc",
      headerBg: "#ffffff",
    },

    Menu: {
      itemBg: "#ffffff",
      subMenuItemBg: "#ffffff",
      itemSelectedBg: PRIMARY_COLOR,
      itemHoverBg: PRIMARY_COLOR,
      itemSelectedColor: "#FFFFFF",
    },
  },
};

const defaultAppConfig: ConfigProviderProps = {
  theme: appTheme,
  direction: "ltr",
  locale: en_US,
};

export default defaultAppConfig;
