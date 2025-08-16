export interface IEffectsConfig {
  visibleTabs: ("bourse" | "otc")[];
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  headerTextAlign?: "right" | "center" | "left";
  contentTextAlign?: "right" | "center" | "left";
  title?: string;
  showTitle?: boolean;
  service?: string;
  enableMoreLink?: boolean;
  visibleColumns: string[];
  width?: string;
  height?: string;
  [key: string]: unknown;
}