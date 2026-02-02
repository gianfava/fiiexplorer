
export interface BrapiResult {
  symbol: string;
  shortName: string;
  longName: string;
  currency: string;
  regularMarketPrice: number;
  regularMarketDayHigh: number;
  regularMarketDayLow: number;
  regularMarketChange: number;
  regularMarketChangePercent: number;
  regularMarketTime: string;
  marketCap: number;
  regularMarketVolume: number;
  logourl: string;
}

export interface BrapiResponse {
  results: BrapiResult[];
}

// Interface for Gemini AI analysis results
export interface FiiAnalysis {
  summary: string;
  sentiment: string;
  valuationPerspective: string;
}
