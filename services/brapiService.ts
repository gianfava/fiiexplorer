
import { BrapiResponse } from '../types';

const BRAPI_TOKEN = 'qmBe6pfX39gvr1nH9CsqqN';
const BASE_URL = 'https://brapi.dev/api/quote';

export const fetchFiiData = async (ticker: string): Promise<BrapiResponse> => {
  const response = await fetch(`${BASE_URL}/${ticker.toUpperCase()}?token=${BRAPI_TOKEN}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Ticker não encontrado.');
    }
    throw new Error('Erro ao buscar dados do fundo.');
  }
  
  return response.json();
};
