import { createFeature, createReducer, on } from '@ngrx/store';
import { CurrencyActions } from '../../actions/currency/currency.actions';
import { CurrencyState, initialState } from '../../state/currency/currency.state';

export const currencyReducer = createReducer(
  initialState,
  on(CurrencyActions.loadCurrencys, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(CurrencyActions.loadCurrencysSuccess, (state, action) => ({
    ...state,
    loading: false,
    currencies: action.data
  })),
  on(CurrencyActions.loadCurrencysFailure, (state, action) => ({
    ...state,
    loading: false,
    error: action.error as string
  })),
);

export const currencyFeature = createFeature({
  name: 'currency',
  reducer: currencyReducer,
});
