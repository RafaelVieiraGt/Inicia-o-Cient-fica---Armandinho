import axios, { type AxiosResponse } from "axios";

const apiClient = axios.create({
  baseURL: 'http://10.0.0.104:8080/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default async function get<T>(url: string): Promise<T> {
    try {
    const response: AxiosResponse<T> = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error(`Erro na requisição GET para ${url}:`, error);
    throw error; // Re-lança o erro para ser tratado pelo chamador (componente)
  }
}