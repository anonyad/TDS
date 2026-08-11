import { convertReducer } from './convert.reducer';
import { ConvertActions } from '../../actions/convert/convert.actions';
import {initialState} from '../../state/convert/convert.state';

describe('ConvertReducer', () => {
  it('should return initial state', () => {
    const action = { type: 'unknown' };
    const state = convertReducer(initialState, action);
    expect(state).toEqual(initialState);
  });

  it('should set loading to true on convertConverts', () => {
    const action = ConvertActions.convertConverts({ request: { from: 'USD', to: 'EUR', amount: 1 } });
    const state = convertReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('should set result, rate and loading to false on convertConvertsSuccess', () => {
    const mockData = { value: 0.85, rate: 0.85 };
    const action = ConvertActions.convertConvertsSuccess({ data: mockData });
    const state = convertReducer({ ...initialState, loading: true }, action);
    expect(state.loading).toBe(false);
    expect(state.result).toBe(mockData.value);
    expect(state.rate).toBe(mockData.rate);
  });

  it('should set error and loading to false on convertConvertsFailure', () => {
    const error = 'Failed to convert';
    const action = ConvertActions.convertConvertsFailure({ error });
    const state = convertReducer({ ...initialState, loading: true }, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });
});
