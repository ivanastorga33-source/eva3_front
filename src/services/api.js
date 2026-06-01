import axios from 'axios';
import localData from '../data/localData.json';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function getData(endpoint) {
  try {
    const response = await axios.get(`${API_URL}/${endpoint}`);
    return response.data;
  } catch (error) {
    console.warn(`Usando datos locales para ${endpoint}`, error.message);
    return localData[endpoint] || [];
  }
}
