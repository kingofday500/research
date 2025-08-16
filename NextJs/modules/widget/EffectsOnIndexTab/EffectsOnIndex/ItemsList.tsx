// EffectsOnIndex.tsx (بخش ItemsList)
import { navigateToStockDetails } from "config/routes";
import { getInstrumentColor } from "helpers/utils/color";
import CustomImage from "modules/Shared/Components/CustomImage";
import CustomLink from "modules/Shared/Components/CustomLink";
import LiveDataValue from "modules/Shared/Components/LiveDataValue";
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Table from "modules/Shared/Components/Table";
import useManegeAltImage from "modules/Shared/Hooks/useManegeAltImage";
import { EffectOnIndex } from "modules/Shared/Models";
import { WebSocketEvents } from "modules/Shared/Models/WebSocket";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useEffectsConfig } from "../EffectsConfigContext";

const ItemsList = ({ data }: { data: EffectOnIndex[] }) => {
  const { t } = useTranslation();
  const mangeAlt = useManegeAltImage("stock");
  const config = useEffectsConfig();

  const allColumns = [
    {
      title: "symbol",
      key: "symbol",
      render: (key: string, item: any) => (
        <div className="have-icon">
          <CustomLink
            href={navigateToStockDetails({
              isin: item.instrumentIsin,
              instrumentName: item.symbol,
            })}
            target={"_self"}
          >
            <span
              style={{
                color: getInstrumentColor(item.marketPositionColor),
                fontSize: `${config.fontSize}px`,
              }}
            >
              {item.symbol}
            </span>
            <CustomImage
              avatar
              next
              src={item.icon}
              width={24}
              height={24}
              alt={mangeAlt(item.symbol)}
              avatarCharacter={item.symbol}
              target={"_self"}
            />
          </CustomLink>
        </div>
      ),
    },
    {
      title: "name",
      key: "name",
      render: (key: string, item: any) => (
        <span style={{ fontSize: `${config.fontSize}px`, color: config.textColor }}>
          {item.name}
        </span>
      ),
    },
    {
      title: "effect",
      key: "affect",
      render: (key: string, item: any) => (
        <ManageNumber
          type='number'
          value={item.affect}
          option={{ dot: "." }}
        />
      ),
    },
    {
      title: "lastPrice",
      key: "lastPrice",
      render: (key: string, item: any) => (
        <LiveDataValue
          event={WebSocketEvents.stockLastPrice}
          id={item.instrumentIsin}
          prop="lastPrice"
          value={item[key]}
          type="simple"
          style={{ fontSize: `${config.fontSize}px`, color: config.textColor }}
        />
      ),
    },
    {
      title: `% ${t("lastPrice")}`,
      key: "lastPriceChangePercent",
      render: (key: string, item: any) => (
        <LiveDataValue
          type="percent"
          event={WebSocketEvents.stockLastPrice}
          id={item.instrumentIsin}
          prop="lastPriceChangePercent"
          value={item[key]}
          style={{ fontSize: `${config.fontSize}px`, color: config.textColor }}
        />
      ),
    },
  ];

  const effectOnIndexColumns = allColumns.filter((column) =>
    config.visibleColumns?.includes(column.key as string)
  );

  const handleRowClick = (params: any) => {
    const target = "_self";
    window.open(
      navigateToStockDetails({
        isin: params.instrumentIsin,
        instrumentName: params.symbol,
      }),
      target
    );
  };

  return (
    <div className="items vertical-scroll-bar">
      <Table
        handleRowClick={handleRowClick}
        columns={effectOnIndexColumns}
        data={data}
        headerTextAlign={config.headerTextAlign}
        contentTextAlign={config.contentTextAlign}
      />
    </div>
  );
};

export default memo(ItemsList);