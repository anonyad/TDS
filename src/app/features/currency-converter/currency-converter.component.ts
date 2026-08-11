import {Component, OnInit, inject, DestroyRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { CurrencyActions } from '../../store/currency/actions/currency/currency.actions';
import { currencyFeature } from '../../store/currency/reducers/currency/currency.reducer';
import { ConvertActions } from '../../store/currency/actions/convert/convert.actions';
import { convertFeature } from '../../store/currency/reducers/convert/convert.reducer';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-currency-converter',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './currency-converter.component.html',
  styleUrl: './currency-converter.component.css',
  standalone: true,
})
export class CurrencyConverterComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly destroyRef = inject(DestroyRef);
  private fb: FormBuilder = new FormBuilder();
  form: FormGroup;
  currencies = this.store.selectSignal(currencyFeature.selectCurrencies);
  currencyLoading = this.store.selectSignal(currencyFeature.selectLoading);
  currencyError = this.store.selectSignal(currencyFeature.selectError);
  convertRate = this.store.selectSignal(convertFeature.selectRate);
  convertError = this.store.selectSignal(convertFeature.selectError);

  constructor() {
    this.form = this.fb.group({
      fromAmount: [1, [Validators.required, Validators.min(0.01)]],
      fromCurrency: ['USD', Validators.required],
      toAmount: [0, [Validators.required, Validators.min(0.01)]],
      toCurrency: ['EUR', Validators.required]
    });
  }

  ngOnInit(): void {
    this.store.dispatch(CurrencyActions.loadCurrencys());

    this.form.get('fromCurrency')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.fetchExchangeRate());
    this.form.get('toCurrency')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.fetchExchangeRate());

    this.form.get('fromAmount')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.convertFromTo());

    this.form.get('toAmount')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.convertToFrom());

    this.store.select(convertFeature.selectRate).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((rate) => {
      if (rate) {
        this.convertFromTo();
      }
    });

    this.fetchExchangeRate();
  }

  fetchExchangeRate(): void {
    const fromCurrency = this.form.get('fromCurrency')?.value;
    const toCurrency = this.form.get('toCurrency')?.value;

    if (fromCurrency && toCurrency) {
      this.store.dispatch(ConvertActions.convertConverts({
        request: {
          from: fromCurrency,
          to: toCurrency,
          amount: 1
        }
      }));
    }
  }

  convertFromTo(): void {
    const fromAmount = this.form.get('fromAmount')?.value;
    const rate = this.convertRate();

    if (fromAmount !== null && fromAmount !== undefined && rate) {
      const toAmount = parseFloat(fromAmount) * rate;
      this.form.get('toAmount')?.setValue(parseFloat(toAmount.toFixed(3)), { emitEvent: false });
    }
  }

  convertToFrom(): void {
    const toAmount = this.form.get('toAmount')?.value;
    const rate = this.convertRate();

    if (toAmount !== null && toAmount !== undefined && rate) {
      const fromAmount = parseFloat(toAmount) / rate;
      this.form.get('fromAmount')?.setValue(parseFloat(fromAmount.toFixed(3)), { emitEvent: false });
    }
  }

  onSwap(): void {
    const fromCurrency = this.form.get('fromCurrency')?.value;
    const toCurrency = this.form.get('toCurrency')?.value;
    const fromAmount = this.form.get('fromAmount')?.value;
    const toAmount = this.form.get('toAmount')?.value;

    this.form.patchValue({
      fromCurrency: toCurrency,
      toCurrency: fromCurrency,
      fromAmount: toAmount,
      toAmount: fromAmount
    });

    this.fetchExchangeRate();
  }
}
