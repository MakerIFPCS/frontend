import axios from 'axios';
import type {
  CreateUserRequest,
  LoginRequest,
  LoginResponse,
  MaterialAPI,
  MaterialPayload,
  MachineAPI,
  MachinePayload,
  MaintenanceReportAPI,
  CreateMaintenanceReportPayload,
  ResolveMaintenanceReportPayload,
  TrainingAPI,    
  TrainingPayload,
  ProductionOrderAPI,
  ProductionOrderPayload,
  UpdateProductionOrderPayload,
  UpdateProductionOrderStatusPayload,
  CreateLoanRequestPayload,
  ActivityReportAPI,
  LoanRequestAPI,
  UpdateLoanRequestStatusPayload,
  User,
} from '@/app/types/api';

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8081/api').replace(/\/+$/, '');
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('authToken');
    const isPublicRequest = config.method?.toLowerCase() === 'post'
      && (config.url === '/users' || config.url === '/auth/login');
    if (token && !isPublicRequest) config.headers.Authorization = token;
  }
  return config;
});

export async function createUser(payload: CreateUserRequest): Promise<User> {
  const response = await api.post<User>('/users', payload);
  return response.data;
}

export async function loginUser(payload: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', payload);
  return response.data;
}

export async function verifyEmail(token: string): Promise<{ message: string }> {
  const response = await api.post<{ message: string }>('/auth/verify-email', { token });
  return response.data;
}

export async function resendEmailVerification(email: string): Promise<{ message: string }> {
  const response = await api.post<{ message: string }>('/auth/resend-verification', { email });
  return response.data;
}

export async function getUser(id: string): Promise<User> {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
}

export async function getUsers(): Promise<User[]> {
  const response = await api.get<User[]>('/users');
  return response.data;
}

export async function promoteUserToAdmin(id: number): Promise<User> {
  const response = await api.patch<User>(`/users/${id}/promote-to-admin`);
  return response.data;
}

export async function getMaterials(): Promise<MaterialAPI[]> {
  const response = await api.get<MaterialAPI[]>('/materials');
  return response.data;
}

export async function createMaterial(payload: MaterialPayload): Promise<MaterialAPI> {
  const response = await api.post<MaterialAPI>('/materials', payload);
  return response.data;
}

export async function updateMaterial(id: number, payload: MaterialPayload): Promise<MaterialAPI> {
  const response = await api.put<MaterialAPI>(`/materials/${id}`, payload);
  return response.data;
}

export async function deleteMaterial(id: number): Promise<void> {
  await api.delete(`/materials/${id}`);
}

export async function getMachines(): Promise<MachineAPI[]> {
  const response = await api.get<MachineAPI[]>('/machines');
  return response.data;
}

export async function createMachine(payload: MachinePayload): Promise<MachineAPI> {
  const response = await api.post<MachineAPI>('/machines', payload);
  return response.data;
}

export async function updateMachine(id: string, payload: MachinePayload): Promise<MachineAPI> {
  const response = await api.put<MachineAPI>(`/machines/${id}`, payload);
  return response.data;
}

export async function deleteMachine(id: string): Promise<void> {
  await api.delete(`/machines/${id}`);
}

export async function createLoanRequest(payload: CreateLoanRequestPayload): Promise<LoanRequestAPI> {
  const response = await api.post<LoanRequestAPI>('/loans', payload);
  return response.data;
}

export async function getMyLoanRequests(): Promise<LoanRequestAPI[]> {
  const response = await api.get<LoanRequestAPI[]>('/loans/mine');
  return response.data;
}

export async function getLoanRequests(): Promise<LoanRequestAPI[]> {
  const response = await api.get<LoanRequestAPI[]>('/loans');
  return response.data;
}

export async function updateLoanRequestStatus(
  id: number,
  payload: UpdateLoanRequestStatusPayload,
): Promise<LoanRequestAPI> {
  const response = await api.patch<LoanRequestAPI>(`/loans/${id}/status`, payload);
  return response.data;
}

export async function createProductionOrder(payload: ProductionOrderPayload): Promise<ProductionOrderAPI> {
  const formData = new FormData();
  formData.append('type', payload.type);
  if (payload.machineId !== undefined) formData.append('machineId', String(payload.machineId));
  formData.append('notes', payload.notes);
  formData.append('dimensions', payload.dimensions);
  if (payload.termsAccepted !== undefined) formData.append('termsAccepted', String(payload.termsAccepted));
  if (payload.file) formData.append('file', payload.file);
  const response = await api.post<ProductionOrderAPI>('/orders', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function updateMyProductionOrder(payload: UpdateProductionOrderPayload): Promise<ProductionOrderAPI> {
  const formData = new FormData();
  formData.append('type', payload.type);
  if (payload.machineId !== undefined) formData.append('machineId', String(payload.machineId));
  formData.append('notes', payload.notes);
  formData.append('dimensions', payload.dimensions);
  if (payload.termsAccepted !== undefined) formData.append('termsAccepted', String(payload.termsAccepted));
  if (payload.file) formData.append('file', payload.file);
  const response = await api.put<ProductionOrderAPI>(`/orders/${payload.id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function addProductionOrderComment(id: number, message: string): Promise<ProductionOrderAPI> {
  const response = await api.post<ProductionOrderAPI>(`/orders/${id}/comments`, { message });
  return response.data;
}

export async function getMyProductionOrders(): Promise<ProductionOrderAPI[]> {
  const response = await api.get<ProductionOrderAPI[]>('/orders/mine');
  return response.data;
}

export async function getProductionOrders(): Promise<ProductionOrderAPI[]> {
  const response = await api.get<ProductionOrderAPI[]>('/orders');
  return response.data;
}

export async function updateProductionOrderStatus(
  id: number,
  payload: UpdateProductionOrderStatusPayload,
): Promise<ProductionOrderAPI> {
  const response = await api.patch<ProductionOrderAPI>(`/orders/${id}/status`, payload);
  return response.data;
}

export async function downloadProductionOrderFile(id: number): Promise<Blob> {
  const response = await api.get<Blob>(`/orders/${id}/file`, { responseType: 'blob' });
  return response.data;
}

export async function getActivityReport(from?: string, to?: string): Promise<ActivityReportAPI> {
  const response = await api.get<ActivityReportAPI>('/reports/activity', {
    params: {
      ...(from ? { from } : {}),
      ...(to ? { to } : {}),
    },
  });
  return response.data;
}
/////
export async function getTrainings(): Promise<TrainingAPI[]> {
  const response = await api.get<TrainingAPI[]>('/trainings');
  return response.data;
}

export async function createTraining(payload: TrainingPayload): Promise<TrainingAPI> {
  const response = await api.post<TrainingAPI>('/trainings', payload);
  return response.data;
}

export async function updateTraining(id: string | number, payload: TrainingPayload): Promise<TrainingAPI> {
  const response = await api.put<TrainingAPI>(`/trainings/${id}`, payload);
  return response.data;
}

export async function deleteTraining(id: string | number): Promise<void> {
  await api.delete(`/trainings/${id}`);
}

export async function createMachineReport(
  machineId: number,
  payload: CreateMaintenanceReportPayload,
): Promise<MaintenanceReportAPI> {
  const response = await api.post<MaintenanceReportAPI>(`/machines/${machineId}/reports`, payload);
  return response.data;
}

export async function getMaintenanceReports(): Promise<MaintenanceReportAPI[]> {
  const response = await api.get<MaintenanceReportAPI[]>('/machines/reports');
  return response.data;
}

export async function putMachineInMaintenance(reportId: number): Promise<MaintenanceReportAPI> {
  const response = await api.patch<MaintenanceReportAPI>(`/machines/reports/${reportId}/maintenance`);
  return response.data;
}

export async function resolveMaintenanceReport(
  reportId: number,
  payload?: ResolveMaintenanceReportPayload,
): Promise<MaintenanceReportAPI> {
  const response = await api.patch<MaintenanceReportAPI>(`/machines/reports/${reportId}/resolve`, payload ?? {});
  return response.data;
}
