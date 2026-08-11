import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { ConvertRequest } from '../../../../core/models/currency.models';

export const ConvertActions = createActionGroup({
  source: 'Convert',
  events: {
    'Convert Converts': props<{ request: ConvertRequest }>(),
    'Convert Converts Success': props<{ data: { value: number; rate: number } }>(),
    'Convert Converts Failure': props<{ error: string }>(),
  }
});
