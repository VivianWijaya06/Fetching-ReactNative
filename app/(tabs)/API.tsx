import { ApiResponse } from './dataStructure';

export const fetchEmployeesApi = async (): Promise<ApiResponse> => {
  const response = await fetch(
    'https://dummy.restapiexample.com/api/v1/employees'
  );

  const json: ApiResponse = await response.json();
  return json;
};