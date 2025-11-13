export interface IApi<T> {
  messages: string;
  errors: string[];
  data: T;
}
