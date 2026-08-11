import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ConvertActions } from '../../actions/convert/convert.actions';
import { CurrencyService } from '../../../../core/services/currency.service';

export class ConvertEffects {
  private actions$ = inject(Actions);
  private currencyService = inject(CurrencyService);

  convertConverts$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ConvertActions.convertConverts),
      concatMap((action) =>
        this.currencyService.convert(action.request).pipe(
          map(response => {
            const rate = response.response.value / action.request.amount;
            return ConvertActions.convertConvertsSuccess({
              data: { value: response.response.value, rate }
            });
          }),
          catchError(error => of(ConvertActions.convertConvertsFailure({ error: error.message })))
        )
      )
    );
  });
}
