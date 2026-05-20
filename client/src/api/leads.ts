import api from './axios';
import { Lead, LeadsResponse, LeadFilters } from '../types';

export const getLeads = async (filters: LeadFilters): Promise<LeadsResponse> => {
  const response = await api.get<LeadsResponse>('/leads', { params: filters });
  return response.data;
};

export const getLead = async (id: string): Promise<Lead> => {
  const response = await api.get<Lead>(`/leads/${id}`);
  return response.data;
};

export const createLead = async (
  data: Omit<Lead, '_id' | 'createdAt' | 'createdBy'>
): Promise<Lead> => {
  const response = await api.post<Lead>('/leads', data);
  return response.data;
};

export const updateLead = async (
  id: string,
  data: Partial<Lead>
): Promise<Lead> => {
  const response = await api.put<Lead>(`/leads/${id}`, data);
  return response.data;
};

export const deleteLead = async (id: string): Promise<void> => {
  await api.delete(`/leads/${id}`);
};

export const exportLeadsCSV = async (): Promise<void> => {
  const response = await api.get('/leads/export', {
    responseType: 'blob',
  });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'leads.csv');
  document.body.appendChild(link);
  link.click();
  link.remove();
};