import { InflationDataPoint, ModelMetric, Era } from './types';

// Data approximate based on the PDF charts and tables (Figures 4.1, 4.2, 4.3)
export const INFLATION_DATA: Record<Era, InflationDataPoint[]> = {
  [Era.PRE_COVID]: [
    { period: '2018-01', inflation: 1.8, food: 1.0, transport: 2.5, gas: 0, electricity: 3.0, clothing: 1.5 },
    { period: '2018-06', inflation: 2.0, food: 0.5, transport: 3.0, gas: 0.5, electricity: 3.5, clothing: -1.0 },
    { period: '2019-01', inflation: 1.8, food: -0.5, transport: 1.5, gas: -9.0, electricity: 4.0, clothing: -2.0 },
    { period: '2019-06', inflation: 1.7, food: 0.8, transport: 1.8, gas: -5.0, electricity: 5.5, clothing: -0.5 },
    { period: '2020-01', inflation: 1.8, food: 0.9, transport: 2.2, gas: -8.0, electricity: 6.0, clothing: 0.5 },
  ],
  [Era.DURING_COVID]: [
    { period: '2020-03', inflation: 1.5, food: 0.1, transport: -0.5, gas: -5.0, electricity: 5.0, clothing: 0.3 },
    { period: '2020-06', inflation: 0.6, food: 0.5, transport: -2.0, gas: -15.0, electricity: 1.0, clothing: -3.0 },
    { period: '2020-09', inflation: 0.5, food: -0.2, transport: -1.5, gas: -16.0, electricity: 0.5, clothing: -2.5 },
    { period: '2020-12', inflation: 0.6, food: -0.5, transport: 1.5, gas: -10.0, electricity: 0.8, clothing: -2.0 },
    { period: '2021-02', inflation: 0.4, food: 0.5, transport: 0.8, gas: -8.0, electricity: 0.0, clothing: -5.0 },
  ],
  [Era.POST_COVID]: [
    { period: '2021-03', inflation: 0.7, food: -0.8, transport: 2.0, gas: 1.0, electricity: 1.0, clothing: 1.5 },
    { period: '2021-06', inflation: 2.5, food: 0.5, transport: 5.0, gas: 5.0, electricity: 2.0, clothing: 2.0 },
    { period: '2021-09', inflation: 3.1, food: 1.2, transport: 8.0, gas: 10.0, electricity: 4.0, clothing: 1.0 },
    { period: '2021-12', inflation: 5.4, food: 4.0, transport: 10.0, gas: 20.0, electricity: 15.0, clothing: 3.5 },
    { period: '2022-02', inflation: 6.2, food: 5.1, transport: 12.0, gas: 28.0, electricity: 18.0, clothing: 5.0 },
  ]
};

// Derived from Tables 4.8, 4.9, 4.10, 4.11 etc in PDF
export const MODEL_METRICS: ModelMetric[] = [
  {
    model: 'ANN',
    description: 'Artificial Neural Network',
    rmse: 5.20,
    r2: 0.85, // Approximate high value based on description
    mae: 5.02,
  },
  {
    model: 'CNN',
    description: 'Convolutional Neural Network',
    rmse: 5.64,
    r2: 0.78,
    mae: 5.34,
  },
  {
    model: 'LSTM',
    description: 'Long Short-Term Memory',
    rmse: 9.03,
    r2: 0.65,
    mae: 8.97,
  }
];
