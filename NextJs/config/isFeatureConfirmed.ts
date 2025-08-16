export enum featuresEnum {
  stock_technical,
  news,
  socket,
  fund_details_retruns_trend,
  log,
  sso_login,
  client_side_caching,
  my_notes,
  overview_cashFlow_commodity,
  fund_operation_index,
  fund_compare_returns,
  market_time_line,
  market_map,
  cashFlow_percent_toggle_btn,
  analysis,
  stock_coGroup_symbols,
  dark_mode,
  interest_payment_schedule,
  overview_trade_value_history,
  gtag_manager,
  industry_details,
  overview_industry,
  market_info_industry,
  goftino,
  service_worker,
  abilityToInstallApp,
  widget_Research,
  option_screener,
  market_info_options,
  overview_option,
  option_market_map,
  // fund_fixed_income
}
const isFeatureConfirmed = (featureToCkeck: featuresEnum) => {
  //if (process.env.NODE_ENV === "development") return true;
  switch (featureToCkeck) {
    // case featuresEnum.stock_technical:
    //   return "true" === process.env.NEXT_PUBLIC_FEATURE_STOCK_TECHNICAL;
    case featuresEnum.news:
      return 'true' === process.env.NEXT_PUBLIC_25_NEWS;
    case featuresEnum.socket:
      return 'true' === process.env.NEXT_PUBLIC_FEATURE_SOCKET;
    case featuresEnum.fund_details_retruns_trend:
      return 'true' === process.env.NEXT_PUBLIC_5_FUND_DETAILS_RETURNS_TREND;
    case featuresEnum.log:
      return 'true' === process.env.NEXT_PUBLIC_FEATURE_LOG;
    case featuresEnum.client_side_caching:
      return 'true' === process.env.NEXT_PUBLIC_FEATURE_CLIENT_SIDE_CACHING;
    case featuresEnum.fund_operation_index:
      return 'true' === process.env.NEXT_PUBLIC_10_FUND_DETAILS_OPERATION_INDEX;
    case featuresEnum.fund_compare_returns:
      return 'true' === process.env.NEXT_PUBLIC_15_FUND_COMPARE_RETURNS;
    case featuresEnum.service_worker:
      return 'true' === process.env.NEXT_PUBLIC_SERVICE_WORKER;
    case featuresEnum.analysis:
      return 'true' === process.env.NEXT_PUBLIC_30_ANALYSIS;
    case featuresEnum.dark_mode:
      return 'true' === process.env.NEXT_PUBLIC_35_DARK_MODE;
    case featuresEnum.interest_payment_schedule:
      return (
        'true' ===
        process.env.NEXT_PUBLIC_40_STOCK_DETAILS_INTEREST_PAYMENT_SCHEDULE
      );
    case featuresEnum.overview_trade_value_history:
      return (
        'true' ===
        process.env.NEXT_PUBLIC_45_MARKET_OVERVIEW_TRADE_VALUE_HISTORY
      );

    case featuresEnum.gtag_manager:
      return 'true' === process.env.NEXT_PUBLIC_GTAG_MANAGER;

    case featuresEnum.industry_details:
      return 'true' === process.env.NEXT_PUBLIC_50_INDUSTRY_DETAILS;
    case featuresEnum.overview_industry:
      return 'true' === process.env.NEXT_PUBLIC_55_MARKET_OVERVIEW_INDUSTRY;
    case featuresEnum.market_info_industry:
      return 'true' === process.env.NEXT_PUBLIC_60_MARKET_INFO_INDUSTRY;
    case featuresEnum.goftino:
      return 'true' === process.env.NEXT_PUBLIC_GOFTINO;
    case featuresEnum.abilityToInstallApp:
      return 'true' === process.env.NEXT_PUBLIC_ABILITY_TO_INSTALL_APP;
    case featuresEnum.widget_Research:
      return 'true' === process.env.NEXT_PUBLIC_75_WIDGET_RESEARCH;
    case featuresEnum.option_screener:
      return 'true' === process.env.NEXT_PUBLIC_80_OPTION_SCREENER;
    case featuresEnum.market_info_options:
      return 'true' === process.env.NEXT_PUBLIC_85_MARKET_INFO_OPTION;
    case featuresEnum.option_market_map:
      return 'true' === process.env.NEXT_PUBLIC_90_OPTION_MARKET_MAP;
    default:
    case featuresEnum.overview_option:
      return 'true' === process.env.NEXT_PUBLIC_85_OPTION_OVERVIEW;
  }
};
export default isFeatureConfirmed;
