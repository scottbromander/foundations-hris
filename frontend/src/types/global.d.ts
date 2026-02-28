/* Type declarations for Creative Tim Material Dashboard JS components */

declare module "components/MDBox" {
  import { BoxProps } from "@mui/material/Box";
  import { FC } from "react";
  interface MDBoxProps extends BoxProps {
    variant?: "contained" | "gradient";
    bgColor?: string;
    color?: string;
    opacity?: number;
    borderRadius?: string;
    shadow?: string;
    coloredShadow?: string;
    [key: string]: any;
  }
  const MDBox: FC<MDBoxProps>;
  export default MDBox;
}

declare module "components/MDTypography" {
  import { TypographyProps } from "@mui/material/Typography";
  import { FC } from "react";
  interface MDTypographyProps extends TypographyProps {
    color?: string;
    fontWeight?: string | boolean;
    textTransform?: "none" | "capitalize" | "uppercase" | "lowercase";
    verticalAlign?: string;
    textGradient?: boolean;
    opacity?: number;
    [key: string]: any;
  }
  const MDTypography: FC<MDTypographyProps>;
  export default MDTypography;
}

declare module "components/MDButton" {
  import { ButtonProps } from "@mui/material/Button";
  import { FC } from "react";
  interface MDButtonProps extends ButtonProps {
    color?: string;
    variant?: "text" | "contained" | "outlined" | "gradient";
    size?: "small" | "medium" | "large";
    circular?: boolean;
    iconOnly?: boolean;
    [key: string]: any;
  }
  const MDButton: FC<MDButtonProps>;
  export default MDButton;
}

declare module "components/MDInput" {
  import { TextFieldProps } from "@mui/material/TextField";
  import { FC } from "react";
  interface MDInputProps extends Omit<TextFieldProps, "error"> {
    error?: boolean;
    success?: boolean;
    disabled?: boolean;
    [key: string]: any;
  }
  const MDInput: FC<MDInputProps>;
  export default MDInput;
}

declare module "components/MDAlert" {
  import { FC } from "react";
  const MDAlert: FC<any>;
  export default MDAlert;
}

declare module "components/MDAvatar" {
  import { FC } from "react";
  const MDAvatar: FC<any>;
  export default MDAvatar;
}

declare module "components/MDBadge" {
  import { FC } from "react";
  const MDBadge: FC<any>;
  export default MDBadge;
}

declare module "components/MDBadgeDot" {
  import { FC } from "react";
  const MDBadgeDot: FC<any>;
  export default MDBadgeDot;
}

declare module "components/MDDatePicker" {
  import { FC } from "react";
  const MDDatePicker: FC<any>;
  export default MDDatePicker;
}

declare module "components/MDDropzone" {
  import { FC } from "react";
  const MDDropzone: FC<any>;
  export default MDDropzone;
}

declare module "components/MDEditor" {
  import { FC } from "react";
  const MDEditor: FC<any>;
  export default MDEditor;
}

declare module "components/MDPagination" {
  import { FC } from "react";
  const MDPagination: FC<any>;
  export default MDPagination;
}

declare module "components/MDProgress" {
  import { FC } from "react";
  const MDProgress: FC<any>;
  export default MDProgress;
}

declare module "components/MDSnackbar" {
  import { FC } from "react";
  const MDSnackbar: FC<any>;
  export default MDSnackbar;
}

declare module "components/MDSocialButton" {
  import { FC } from "react";
  const MDSocialButton: FC<any>;
  export default MDSocialButton;
}

/* Context */
declare module "context" {
  import { ReactNode, Dispatch } from "react";
  export function MaterialUIControllerProvider(props: {
    children: ReactNode;
  }): JSX.Element;
  export function useMaterialUIController(): [any, Dispatch<any>];
  export function setMiniSidenav(dispatch: Dispatch<any>, value: boolean): void;
  export function setTransparentSidenav(
    dispatch: Dispatch<any>,
    value: boolean
  ): void;
  export function setWhiteSidenav(
    dispatch: Dispatch<any>,
    value: boolean
  ): void;
  export function setSidenavColor(
    dispatch: Dispatch<any>,
    value: string
  ): void;
  export function setTransparentNavbar(
    dispatch: Dispatch<any>,
    value: boolean
  ): void;
  export function setFixedNavbar(
    dispatch: Dispatch<any>,
    value: boolean
  ): void;
  export function setOpenConfigurator(
    dispatch: Dispatch<any>,
    value: boolean
  ): void;
  export function setDirection(dispatch: Dispatch<any>, value: string): void;
  export function setLayout(dispatch: Dispatch<any>, value: string): void;
  export function setDarkMode(dispatch: Dispatch<any>, value: boolean): void;
}

/* Routes */
declare module "routes" {
  const routes: any[];
  export default routes;
}

declare module "page.routes" {
  const pageRoutes: any[];
  export default pageRoutes;
}

/* Theme modules */
declare module "assets/theme" {
  import { Theme } from "@mui/material/styles";
  const theme: Theme;
  export default theme;
}

declare module "assets/theme/theme-rtl" {
  import { Theme } from "@mui/material/styles";
  const themeRTL: Theme;
  export default themeRTL;
}

declare module "assets/theme-dark" {
  import { Theme } from "@mui/material/styles";
  const themeDark: Theme;
  export default themeDark;
}

declare module "assets/theme-dark/theme-rtl" {
  import { Theme } from "@mui/material/styles";
  const themeDarkRTL: Theme;
  export default themeDarkRTL;
}

/* Examples */
declare module "examples/Sidenav" {
  import { FC } from "react";
  const Sidenav: FC<any>;
  export default Sidenav;
}

declare module "examples/Configurator" {
  import { FC } from "react";
  const Configurator: FC<any>;
  export default Configurator;
}

declare module "examples/Navbars/DashboardNavbar" {
  import { FC } from "react";
  const DashboardNavbar: FC<any>;
  export default DashboardNavbar;
}

declare module "examples/Footer" {
  import { FC } from "react";
  const Footer: FC<any>;
  export default Footer;
}

declare module "examples/LayoutContainers/DashboardLayout" {
  import { FC } from "react";
  const DashboardLayout: FC<any>;
  export default DashboardLayout;
}

/* Image imports */
declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}
