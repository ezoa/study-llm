export class Pager<T> {
  page: number;
  limit: number;
  totalPages :  number;
  data: T[];
}


export class PaginatedQuery {
  page: number;
  limit: number;
  pagination :  boolean;
}


