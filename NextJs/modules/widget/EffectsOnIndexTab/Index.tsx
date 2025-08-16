// EffectsOnIndexTab.tsx
import { apiMaskAddresses } from "config/api/addresses";
import { navigateToMarketInfo } from "config/routes";
import { TOverViewStockResult } from "modules/MarketOverview/models";
import More from "modules/Shared/Components/More";
import Title from "modules/Shared/Components/Title";
import useApi from "modules/Shared/Hooks/useApi";
import { EffectOnIndex } from "modules/Shared/Models";
import { useSearchParams } from "next/navigation";
import styles from "public/styles/app/market-overview/index.module.scss";
import { Card } from "react-kod";
import { EffectsConfigProvider } from "./EffectsConfigContext";
import EffectsOnIndex from "./EffectsOnIndex";
import { IEffectsConfig } from "./model";

const parseConfig = (configParam: string | null): IEffectsConfig => {
  if (!configParam) {
    return {
      visibleTabs: ["bourse", "otc"],
      backgroundColor: "#fff",
      textColor: "#000",
      fontSize: 16,
      theme: "light",
      rowsPerPage: 10,
      hasPagination: true,
      sortable: true,
      headerTextAlign: "right",
      contentTextAlign: "right",
      title: "effectOnIndex",
      showTitle: true,
      service: "marketInstrument",
      enableMoreLink: true,
      visibleColumns: ["symbol", "name", "lastPrice", "lastPriceChangePercent", "affect"],
    };
  }
  try {
    const parsed = JSON.parse(decodeURIComponent(configParam));
    return {
      ...parsed,
      visibleTabs: parsed.visibleTabs || ["bourse", "otc"],
      fontSize: parsed.fontSize || 16,
      rowsPerPage: parsed.rowsPerPage || 10,
      visibleColumns: parsed.visibleColumns || [
        "symbol",
        "name",
        "lastPrice",
        "lastPriceChangePercent",
        "affect",
      ],
    };
  } catch {
    console.error("Invalid effects configuration");
    return { visibleTabs: ["bourse", "otc"], visibleColumns: [] };
  }
};

const EffectsOnIndexTab = () => {
  const searchParams = useSearchParams();
  const configParam = searchParams.get("config");
  const config = parseConfig(configParam);

  const [, loading, res] = useApi<
    TOverViewStockResult | null,
    { bourseIndexAffects: EffectOnIndex[] | null | undefined; faraBourseIndexAffects: EffectOnIndex[] | null | undefined }
  >({
    autoGetUrl: apiMaskAddresses.marketInstrument,
    mapper(data) {
      return {
        bourseIndexAffects: data?.bourseIndexAffects,
        faraBourseIndexAffects: data?.faraBourseIndexAffects,
      };
    },
  });

  return (
    <div style={{ padding: "8px" }}>
      <EffectsConfigProvider config={config}>
        <Card
          className={styles.marketEffectIndex}
          style={{
            backgroundColor: config.backgroundColor,
            color: config.textColor,
            border: config.borderWidth
              ? `${config.borderWidth}px solid ${config.borderColor || config.textColor}`
              : "none",
            borderRadius: `${config.borderRadius || 10}px`,
            padding: `${config.padding || 10}px`,
          }}
          title={
            config.showTitle ? (
              <Title
                as="span"
                children={config.title || "effectOnIndex"}
                style={{ fontSize: `${config.fontSize}px` }}
              />
            ) : null
          }
          extra={
            config.enableMoreLink ? (
              <More
                href={
                  config.moreLinkUrl ||
                  navigateToMarketInfo({
                    object: "stocks",
                    category: "effectOnIndex",
                    col: "affect",
                    sort: "desc",
                  })
                }
              />
            ) : null
          }
        >
          <EffectsOnIndex
            data={{
              topIndexAffectsBourse: res && res?.bourseIndexAffects,
              topIndexAffectsFaraBourse: res && res?.faraBourseIndexAffects,
            }}
          />
        </Card>
      </EffectsConfigProvider>
    </div>
  );
};

export default EffectsOnIndexTab;