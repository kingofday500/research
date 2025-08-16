const rooms = {
  home: 'home',
  marketOverview: 'market-overview',
  // stockScreener: 'stock-screener',
  // fundScreener: 'fund-screener',
  // marketMap: 'market-map',
  // marketInfo: 'market-info',
  closeAndLastPrice: 'close-last-price',
  stock: (isin) => `stock-${isin}`,
};
module.exports = rooms;
