
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useWidgetRenderer from "../hooks/useWidgetRenderer";
import { generateEmbedCode } from "../utils/generateEmbedCode";
import styles from "./effectsOnIndexTabCustomization.module.scss";
import { IEffectsConfig } from "./model";
import widgetEffectsOnIndexTabConfig from "./widgetEffectsOnIndexTabConfig";

export default function EffectsOnIndexTabCustomization() {
  const { t } = useTranslation();
  const initialConfig: IEffectsConfig = {
    visibleTabs: ["bourse", "otc"],
    backgroundColor: "#fff",
    textColor: "#000",
    fontSize: 16,
    theme: "light",
    headerTextAlign: "right",
    contentTextAlign: "right",
    title: "تاثیر در شاخص",
    showTitle: true,
    service: "marketInstrument",
    enableMoreLink: true,
    visibleColumns: ["symbol", "lastPrice", "lastPriceChangePercent", "effect"],
    width: "100%",
    height: "500",
  };

  const [config, setConfig] = useState<IEffectsConfig>(initialConfig);
  const [copied, setCopied] = useState(false);

  const [embedCode, setEmbedCode] = useState<string | null>(
    generateEmbedCode(
      config,
      widgetEffectsOnIndexTabConfig.baseUrl || window.location.origin,
      widgetEffectsOnIndexTabConfig.scriptSrc
    )
  );

  const handleChange = (name: string, value: any) => {
    const newConfig = { ...config, [name]: value };
    setConfig(newConfig);
    setEmbedCode(
      generateEmbedCode(
        newConfig,
        widgetEffectsOnIndexTabConfig.baseUrl || window.location.origin,
        widgetEffectsOnIndexTabConfig.scriptSrc
      )
    );
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    handleChange(name, checked);
  };

  const handleMultiSelectChange = (name: string, value: string, checked: boolean) => {
    const currentValues = (config[name as keyof IEffectsConfig] as string[]) || [];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter((v) => v !== value);
    handleChange(name, newValues);
  };

  const handleReset = () => {
    setConfig(initialConfig);
    setEmbedCode(
      generateEmbedCode(
        initialConfig,
        widgetEffectsOnIndexTabConfig.baseUrl || window.location.origin,
        widgetEffectsOnIndexTabConfig.scriptSrc
      )
    );
  };

  const handleCopy = () => {
    if (embedCode) {
      navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useWidgetRenderer({
    config,
    scriptSrc: widgetEffectsOnIndexTabConfig.scriptSrc,
    containerId: "effects-container",
    containerClassName: "my-widget-container",
    widgetClassName: "my-widget-container__widget",
  });

  return (
    <div className={styles.container}>
      <h2>سفارسی سازی ویجت</h2>

      <div className={styles.settings}>
        <fieldset className={styles.section}>
          <legend>ظاهر</legend>
          <div className={styles.grid}>
            <div className={styles.gridItem}>
              <label style={{ direction: "ltr", display: "inline-block" }}>
                بک گراند
              </label>
              <input
                type="color"
                name="backgroundColor"
                value={config.backgroundColor}
                onChange={(e) => handleChange("backgroundColor", e.target.value)}
                className={styles.colorInput}
              />
            </div>
            <div className={styles.gridItem}>
              <label style={{ direction: "ltr", display: "inline-block" }}>
                رنگ متن
              </label>
              <input
                type="color"
                name="textColor"
                value={config.textColor}
                onChange={(e) => handleChange("textColor", e.target.value)}
                className={styles.colorInput}
              />
            </div>

            <div className={styles.gridItem}>
              <label>فونت ساز (px)</label>
              <input
                type="number"
                name="fontSize"
                value={config.fontSize}
                onChange={(e) => handleChange("fontSize", Number(e.target.value) || 16)}
                min={8}
                className={styles.input}
              />
            </div>

            <div className={styles.gridItem}>
              <label>عرض</label>
              <input
                type="text"
                name="width"
                value={config.width}
                onChange={(e) => handleChange("width", e.target.value || "100%")}
                placeholder="e.g., 100% or 500px"
                className={styles.input}
              />
            </div>

            <div className={styles.gridItem}>
              <label>{t("height")}</label>
              <input
                type="text"
                name="height"
                value={config.height}
                onChange={(e) => handleChange("height", e.target.value || "500px")}
                placeholder="e.g., 500px"
                className={styles.input}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className={styles.section}>
          <legend>کالمن وتب</legend>
          <div className={styles.grid}>
            <div className={styles.gridItem}>
              <label>وضعیت نمایش تب ها</label>
              <div className={styles.checkboxGroup}>
                {["bourse", "otc"].map((tab) => (
                  <label key={tab} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={config.visibleTabs.includes(tab as "bourse" | "otc")}
                      onChange={(e) =>
                        handleMultiSelectChange("visibleTabs", tab, e.target.checked)
                      }
                    />
                    {tab === "bourse" ? t("bourse") : t("otc")}
                  </label>
                ))}
              </div>
            </div>
            <div className={styles.gridItem}>
              <label>وضعیت نمایش کالمن ها</label>
              <div className={styles.checkboxGroup}>
                {["symbol", "lastPrice", "lastPriceChangePercent", "effect"].map(
                  (col) => (
                    <label key={col} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={(config.visibleColumns as string[])?.includes(col) || false}
                        onChange={(e) =>
                          handleMultiSelectChange("visibleColumns", col, e.target.checked)
                        }
                      />
                      {col === "symbol"
                        ? t("symbol")
                        : col === "lastPrice"
                          ? t("lastPrice")
                          : col === "lastPriceChangePercent"
                            ? t("changePercent")
                            : t("effect")}
                    </label>
                  )
                )}
              </div>
            </div>
            <div className={styles.gridItem}>
              <label>{t("title")}</label>
              <input
                type="text"
                name="title"
                value={config.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className={styles.input}
              />
            </div>
            <div className={styles.gridItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="showTitle"
                  checked={config.showTitle}
                  onChange={(e) => handleCheckboxChange("showTitle", e.target.checked)}
                />
                نمایش تاتیل
              </label>
            </div>
            <div className={styles.gridItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="enableMoreLink"
                  checked={config.enableMoreLink}
                  onChange={(e) => handleCheckboxChange("enableMoreLink", e.target.checked)}
                />
                غیر فعال کردن لینک بیشتر
              </label>
            </div>
          </div>
        </fieldset>

        <fieldset className={styles.section}>
          <legend>تنظیمات جدول</legend>
          <div className={styles.grid}>
            <div className={styles.gridItem}>
              <label>تراز کردن هدر</label>
              <select
                name="headerTextAlign"
                value={config.headerTextAlign}
                onChange={(e) => handleChange("headerTextAlign", e.target.value || "right")}
                className={styles.select}
              >
                <option value="right">راست چین</option>
                <option value="left">چپ چین</option>
              </select>
            </div>
            <div className={styles.gridItem}>
              <label>تراز کردن  سلول</label>
              <select
                name="contentTextAlign"
                value={config.contentTextAlign}
                onChange={(e) => handleChange("contentTextAlign", e.target.value || "right")}
                className={styles.select}
              >
                <option value="right">راست چین</option>
                <option value="left">چپ چین</option>
              </select>
            </div>
          </div>
        </fieldset>
      </div>


      <button onClick={handleReset} className={styles.resetButton}>
        تنظیم مجدد
      </button>

      {/* Embed Code */}
      {embedCode && (
        <div className={styles.embedCodeSection}>

          <pre className={styles.embedCode}>{embedCode}</pre>
          <button
            onClick={handleCopy}
            className={`${styles.copyButton} ${copied ? styles.copied : ""}`}
          >
            {copied ? t("کپی شد") : "کپی کردن"}
          </button>
        </div>
      )}

      {/* Widget Preview */}
      <div className="my-widget-container">
        <div className="my-widget-container__widget" id="effects-container" />
      </div>
    </div>
  );
}