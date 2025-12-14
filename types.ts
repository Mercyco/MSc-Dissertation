export interface InflationDataPoint {
  period: string;
  inflation: number;
  food: number;
  transport: number;
  gas: number;
  electricity: number;
  clothing: number;
}

export interface ModelMetric {
  model: string;
  rmse: number;
  r2: number;
  mae: number;
  description: string;
}

export enum Era {
  PRE_COVID = 'Pre-COVID',
  DURING_COVID = 'During COVID',
  POST_COVID = 'Post-COVID'
}
