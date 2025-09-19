export type Sort = {
  title: string;
  sortProperty: "rating" | "price" | "title" | "-rating" | "-price" | "-title";
};

export interface filterSliceState {
  searchValue: string;
  activeCategoryId: number;
  currentPage: number;
  sort: Sort;
}
