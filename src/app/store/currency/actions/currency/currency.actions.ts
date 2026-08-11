import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Currency } from '../../../../core/models/currency.models';

export const CurrencyActions = createActionGroup({
  source: 'Currency',
  events: {
    'Load Currencys': emptyProps(),
    'Load Currencys Success': props<{ data: Currency[] }>(),
    'Load Currencys Failure': props<{ error: string }>(),
  }
});
