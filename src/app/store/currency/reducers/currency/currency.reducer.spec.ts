import { currencyReducer } from './currency.reducer';
import { CurrencyActions } from '../../actions/currency/currency.actions';
import { Currency } from '../../../../core/models/currency.models';
import {initialState} from '../../state/currency/currency.state';

describe('CurrencyReducer', () => {
  const mockCurrencies: Currency[] = [
    { id: 1, name: 'US Dollar', short_code: 'USD', symbol: 'USD' },
    { id: 2, name: 'Euro', short_code: 'EUR', symbol: 'EUR' }
  ];

  it('should return initial state', () => {
    const action = { type: 'unknown' };
    const state = currencyReducer(initialState, action);
    expect(state).toEqual(initialState);
  });

  it('should set loading to true on loadCurrencys', () => {
    const action = CurrencyActions.loadCurrencys();
    const state = currencyReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('should set currencies and loading to false on loadCurrencysSuccess', () => {
    const action = CurrencyActions.loadCurrencysSuccess({ data: mockCurrencies });
    const state = currencyReducer({ ...initialState, loading: true }, action);
    expect(state.loading).toBe(false);
    expect(state.currencies).toEqual(mockCurrencies);
  });

  it('should set error and loading to false on loadCurrencysFailure', () => {
    const error = 'Failed to load';
    const action = CurrencyActions.loadCurrencysFailure({ error });
    const state = currencyReducer({ ...initialState, loading: true }, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });
});
