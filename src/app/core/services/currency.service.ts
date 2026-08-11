import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CurrenciesResponse, ConvertResponse, ConvertRequest } from '../models/currency.models';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  constructor(private http: HttpClient) { }

  getCurrencies(): Observable<CurrenciesResponse> {
    return this.http.get<CurrenciesResponse>(
      `${environment.currencyBeaconBaseUrl}/currencies`,
      {
        params: {
          api_key: environment.currencyBeaconApiKey
        }
      }
    );
  }

  convert(request: ConvertRequest): Observable<ConvertResponse> {
    return this.http.get<ConvertResponse>(
      `${environment.currencyBeaconBaseUrl}/convert`,
      {
        params: {
          api_key: environment.currencyBeaconApiKey,
          from: request.from,
          to: request.to,
          amount: request.amount.toString()
        }
      }
    );
  }
}
