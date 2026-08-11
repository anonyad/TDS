export interface Currency {
  id: number;
  name: string;
  short_code: string;
  symbol: string;
}

export interface CurrenciesResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: Currency[];
}

export interface ConvertResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: {
    timestamp: number;
    date: string;
    from: string;
    to: string;
    amount: number;
    value: number;
  };
}

export interface ConvertRequest {
  from: string;
  to: string;
  amount: number;
}
