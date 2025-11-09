import { axiosInstance } from "./axios";

export const client = {
  get: <T = any>(url: string, config?: any): Promise<{ data: T }> => 
    axiosInstance.get<T>(url, config),
  
  post: <T = any>(url: string, data?: any, config?: any): Promise<{ data: T }> =>
    axiosInstance.post<T>(url, data, config),
    
  put: <T = any>(url: string, data?: any, config?: any): Promise<{ data: T }> =>
    axiosInstance.put<T>(url, data, config),
    
  delete: <T = void>(url: string, config?: any): Promise<{ data: T }> =>
    axiosInstance.delete<T>(url, config),
};
