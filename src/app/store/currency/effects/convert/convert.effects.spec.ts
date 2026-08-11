import { Actions } from '@ngrx/effects';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of } from 'rxjs';
import { ConvertEffects } from './convert.effects';
import { ConvertActions } from '../../actions/convert/convert.actions';
import { CurrencyService } from '../../../../core/services/currency.service';

describe('ConvertEffects', () => {
  let actions$: Observable<any>;
  let effects: ConvertEffects;
  let currencyService: jasmine.SpyObj<CurrencyService>;

  beforeEach(() => {
    currencyService = jasmine.createSpyObj('CurrencyService', ['convert']);

    TestBed.configureTestingModule({
      providers: [
        ConvertEffects,
        provideMockActions(() => actions$),
        { provide: CurrencyService, useValue: currencyService }
      ]
    });

    effects = TestBed.inject(ConvertEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  it('should dispatch convertConvertsSuccess on successful convert', (done) => {
    const mockResponse = {
      meta: { code: 200, disclaimer: 'Test' },
      response: { timestamp: 1234567890, date: '2024-01-01', from: 'USD', to: 'EUR', amount: 1, value: 0.85 }
    };
    const request = { from: 'USD', to: 'EUR', amount: 1 };
    currencyService.convert.and.returnValue(of(mockResponse));

    actions$ = of(ConvertActions.convertConverts({ request }));

    effects.convertConverts$.subscribe((action) => {
      expect(action).toEqual(ConvertActions.convertConvertsSuccess({
        data: { value: 0.85, rate: 0.85 }
      }));
      done();
    });
  });

  it('should dispatch convertConvertsFailure on convert error', (done) => {
    const error = new Error('Network error');
    const request = { from: 'USD', to: 'EUR', amount: 1 };
    currencyService.convert.and.returnValue(of(error).pipe(
      () => { throw error; }
    ));

    actions$ = of(ConvertActions.convertConverts({ request }));

    effects.convertConverts$.subscribe((action) => {
      expect(action).toEqual(ConvertActions.convertConvertsFailure({ error: error.message }));
      done();
    });
  });

  it('should calculate rate correctly', (done) => {
    const mockResponse = {
      meta: { code: 200, disclaimer: 'Test' },
      response: { timestamp: 1234567890, date: '2024-01-01', from: 'USD', to: 'EUR', amount: 2, value: 1.7 }
    };
    const request = { from: 'USD', to: 'EUR', amount: 2 };
    currencyService.convert.and.returnValue(of(mockResponse));

    actions$ = of(ConvertActions.convertConverts({ request }));

    effects.convertConverts$.subscribe((action) => {
      expect(action).toEqual(ConvertActions.convertConvertsSuccess({
        data: { value: 1.7, rate: 0.85 }
      }));
      done();
    });
  });
});
