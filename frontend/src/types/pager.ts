export interface Pager<T> {
  page: number;
  limit: number;
  totalPages :  number;
  data: T[];
}
