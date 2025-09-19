export type HistoryPoint = {
  timestamp: string;
  value: number;
};
export type HistoriesData = Record<string, HistoryPoint[]>;

export type CurrentDate = Record<string, string | number>;