export enum Status {
  IDLE = "idle",
  LOADING = "loading",
  SUCCESS = "success",
  ERROR = "error",
}

export type pizzaItem = {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  types: number[];
  sizes: number[];
  price: number;
  category: number;
  rating: number;
};

export interface pizzaSliceState {
  items: pizzaItem[];
  status: Status;
}
