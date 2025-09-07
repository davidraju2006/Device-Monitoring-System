import { ClientData } from '../types/monitoring';

export async function fetchRealData(): Promise<ClientData[]> {
  try {
    const response = await fetch("http://your ipaddress/api/clients");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const realData: ClientData[] = await response.json();
    return realData;
  } catch (error) {
    console.error('Failed to fetch real data:', error);
   
    return [];
  }
}


export function generateMockData(): ClientData[] {
  return [];
}
