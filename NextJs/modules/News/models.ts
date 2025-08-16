import { QueryParams } from 'modules/Shared/Hooks/useManageQueryParams';
import {
  TCategories,
  TFilterFields,
  TPost,
  TPostDetails,
} from 'modules/Shared/Models/Posts';
import { ParsedUrlQuery } from 'querystring';
type NewsResponse = {
  hotNews: TPost[];
  categories: TCategories[];
  politicalNews: TPost[];
  popularNews: TPost[];
  // rumors: TPost[];
  usefulWebsites: TPost[];
};
export type NewsDetail = TPostDetails & {};

export type TNewsDetailsResponse = {
  content: NewsDetail;
  related: TPost[];
};
export default NewsResponse;

export type TQueryState = {
  categoryId: string;
  subCategoryId: string;
  instrument: string;
  industry: string;
  source: string;
  [key: string]: any;
};
export type TUseControlReturn = {
  loading: boolean;
  statusShowStockFilter: { id: number; showStockFilters: boolean }[];
  handleDataFilter: (
    params: QueryParams,
    removedPrev?: boolean | undefined
  ) => void;
  filterFields: TFilterFields[];
  listCategories: (Pick<TCategories, 'id' | 'name'> & {
    firstSubCategoryId: number;
  })[];
  category: TCategories;
  //   addQueryParams: (
  //     params: QueryParams,
  //     removedPrev?: boolean | undefined
  //   ) => void;
  query: ParsedUrlQuery;
  queryState: TQueryState;
};
