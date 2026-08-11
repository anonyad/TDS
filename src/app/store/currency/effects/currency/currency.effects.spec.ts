import { Actions } from '@ngrx/effects';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of } from 'rxjs';
import { CurrencyEffects } from './currency.effects';
import { CurrencyActions } from '../../actions/currency/currency.actions';
import { CurrencyService } from '../../../../core/services/currency.service';
import { Currency } from '../../../../core/models/currency.models';

describe('CurrencyEffects', () => {
  let actions$: Observable<any>;
  let effects: CurrencyEffects;
  let currencyService: jasmine.SpyObj<CurrencyService>;

  const mockCurrencies: Currency[] = [
    { id: 1, name: 'US Dollar', short_code: 'USD', symbol: 'USD' },
    { id: 2, name: 'Euro', short_code: 'EUR', symbol: 'EUR' }
  ];

  beforeEach(() => {
    currencyService = jasmine.createSpyObj('CurrencyService', ['getCurrencies']);

    TestBed.configureTestingModule({
      providers: [
        CurrencyEffects,
        provideMockActions(() => actions$),
        { provide: CurrencyService, useValue: currencyService }
      ]
    });

    effects = TestBed.inject(CurrencyEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  it('should dispatch loadCurrencysSuccess on successful getCurrencies', (done) => {
    const mockResponse = { meta: { code: 200, disclaimer: 'Test' }, response: mockCurrencies };
    currencyService.getCurrencies.and.returnValue(of(mockResponse));

    actions$ = of(CurrencyActions.loadCurrencys());

    effects.loadCurrencys$.subscribe((action) => {
      expect(action).toEqual(CurrencyActions.loadCurrencysSuccess({
        data: mockCurrencies.map(c => ({ ...c, symbol: c.short_code })).sort((a, b) => a.name.localeCompare(b.name))
      }));
      done();
    });
  });

  it('should dispatch loadCurrencysFailure on getCurrencies error', (done) => {
    const error = new Error('Network error');
    currencyService.getCurrencies.and.returnValue(of(error).pipe(
      () => { throw error; }
    ));

    actions$ = of(CurrencyActions.loadCurrencys());

    effects.loadCurrencys$.subscribe((action) => {
      expect(action).toEqual(CurrencyActions.loadCurrencysFailure({ error: error.message }));
      done();
    });
  });
});
