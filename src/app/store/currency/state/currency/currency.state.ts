import { Currency } from '../../../../core/models/currency.models';

export interface CurrencyState {
  currencies: Currency[];
  loading: boolean;
  error: string | null;
}

export const initialState: CurrencyState = {
  currencies: [],
  loading: false,
  error: null
};
