import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { CurrencyActions } from '../../actions/currency/currency.actions';
import { CurrencyService } from '../../../../core/services/currency.service';
import { Currency } from '../../../../core/models/currency.models';

export class CurrencyEffects {
  private actions$ = inject(Actions);
  private currencyService = inject(CurrencyService);

  loadCurrencys$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CurrencyActions.loadCurrencys),
      concatMap(() =>
        this.currencyService.getCurrencies().pipe(
          map(response => {
            const currencies: Currency[] = response.response
              .map(currency => ({
                ...currency,
                symbol: currency.short_code
              }))
              .sort((a, b) => a.name.localeCompare(b.name));
            return CurrencyActions.loadCurrencysSuccess({ data: currencies });
          }),
          catchError(error => of(CurrencyActions.loadCurrencysFailure({ error: error.message })))
        )
      )
    );
  });
}
