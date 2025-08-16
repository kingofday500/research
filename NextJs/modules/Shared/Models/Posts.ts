export interface ITagPost { pageUrl: string, label: string }
export type TPost = {
  id: string;
  title: string;
  image: string;
  publishDateTime: string;
  source: string;
  sourceUrl: string;
  tags?: ITagPost[];
  lead: string;
};
export interface IKeyValueINputSelect {
  key: string;
  value: string
}
export type TPostByCategory = {
  categoryId: number;
  subCategoryId: number;
  data: TPost[];
};
export type TSubCategories = {
  name: string;
  id: number;
  posts: TPost[];
};

export type TCategories = {
  id: number;
  name: string;
  showStockFilters: boolean;
  subCategories: TSubCategories[];
};

export type TFilterFields = {
  key: string;
  label: string;
  options: IKeyValueINputSelect[];
};

export type TArchiveBaseInfo = {
  categories: TCategories[];
  filterFields: TFilterFields[];
  sources: IKeyValueINputSelect[];
  instruments: IKeyValueINputSelect[];
  industries: IKeyValueINputSelect[];
};

export type TSubCategoriesResponse = {
  data: TPost[];
};

export type TPostDetails = TPost & {
  body: string;
  category: string;
  categoryId: number;
  subCategoryId: number;
  tags: ITagPost[];
};
export type TCoGroups = {
  title: string;
  image: string;
  categoryId: string;
  subCategoryId: string;
};
