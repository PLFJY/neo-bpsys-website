import { webDarkTheme, webLightTheme, type Theme } from '@fluentui/react-components';

const fontFamilyBase = '"Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, "Noto Sans", "Microsoft YaHei", "PingFang SC", "Hiragino Sans", "Yu Gothic UI", sans-serif';
export type ThemeMode = 'light' | 'dark' | 'system';
export const lightTheme: Theme = { ...webLightTheme, fontFamilyBase };
export const darkTheme: Theme = { ...webDarkTheme, fontFamilyBase };
