import { filtered } from "../shared/lib/helpers";
import type { CurrentDate, HistoriesData } from "../types";
import api from "./client";

export const fetchCurrents = async (edgeId: string): Promise<CurrentDate> => {
  try {
    const res = await api.get(`/current?edge=${edgeId}`);
    return filtered(res.data);
  } catch (error) {
    console.error("Ошибка при загрузке currents:", error);
    throw error;
  }
};

export const fetchHistory = async (edgeId: string): Promise<HistoriesData> => {
  try {
    const res = await api.get(`/history?edge=${edgeId}`);
    return res.data;
  } catch (error) {
    console.error("Ошибка при загрузке history:", error);
    throw error;
  }
};

export async function fetchEdges(): Promise<string[]> {
  try {
    const res = await api.get("/edges");
    return res.data;
  } catch (error) {
    console.error("Ошибка при загрузке edges:", error);
    throw error;
  }
}
