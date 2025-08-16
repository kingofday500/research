import { QueryParams } from 'modules/Shared/Hooks/useManageQueryParams';
import {
  TCategories,
  TCoGroups,
  TFilterFields,
  TPost,
  TPostDetails,
} from 'modules/Shared/Models/Posts';
import { ParsedUrlQuery } from 'querystring';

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
export type AnalysisDetailsResponse = {
  content: TPostDetails;
  related: TPost[];
  coGroups: TCoGroups[];
};
export default TAnalysisResponse;
export type TAnalysisResponse = {
  categories: TCategories[];
  popularPosts: Pick<TPost, 'title' | 'image' | 'id'>[];
};
