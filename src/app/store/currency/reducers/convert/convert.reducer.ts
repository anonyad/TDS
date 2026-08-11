import { createFeature, createReducer, on } from '@ngrx/store';
import { ConvertActions } from '../../actions/convert/convert.actions';
import { ConvertState, initialState } from '../../state/convert/convert.state';

export const convertReducer = createReducer(
  initialState,
  on(ConvertActions.convertConverts, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ConvertActions.convertConvertsSuccess, (state, action) => ({
    ...state,
    loading: false,
    result: action.data.value,
    rate: action.data.rate
  })),
  on(ConvertActions.convertConvertsFailure, (state, action) => ({
    ...state,
    loading: false,
    error: action.error as string
  })),
);

export const convertFeature = createFeature({
  name: 'convert',
  reducer: convertReducer,
});
