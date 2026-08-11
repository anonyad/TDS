import { ApplicationConfig, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { provideStore, provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { currencyFeature } from './store/currency/reducers/currency/currency.reducer';
import { CurrencyEffects } from './store/currency/effects/currency/currency.effects';
import { convertFeature } from './store/currency/reducers/convert/convert.reducer'
import { ConvertEffects } from './store/currency/effects/convert/convert.effects';
import { CurrencyConverterComponent } from './features/currency-converter/currency-converter.component';

const routes: Routes = [
  { path: '', component: CurrencyConverterComponent, pathMatch: 'full' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideRouter(routes),
    provideStore(),
    provideState(currencyFeature),
    provideState(convertFeature),
    provideEffects(CurrencyEffects, ConvertEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};
