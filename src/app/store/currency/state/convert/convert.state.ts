export interface ConvertState {
  result: number | null;
  rate: number | null;
  loading: boolean;
  error: string | null;
}

export const initialState: ConvertState = {
  result: null,
  rate: null,
  loading: false,
  error: null
};
