export interface CreateUserRequest {
  name: string;
  password: string;
  email: string;
  cpf: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  userId: number;
  role: string;
  userName: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  cellphone: string | null;
  cpf: string;
  type: string;
  birthDate: string | null;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaterialAPI {
  id: number;
  name: string;
  description: string;
  quantity: number;
  unit: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaterialPayload {
  name: string;
  description: string;
  quantity: number;
  unit: string;
}

export type MachineStatusAPI = 'FUNCTIONAL' | 'AVAILABLE' | 'MAINTENANCE' | 'UNUSABLE';

export interface MachineAPI {
  id: number;
  name: string;
  description: string;
  status: MachineStatusAPI;
  access: 'FREE' | 'RESTRICTED';
  code: string | null;
  type: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MachinePayload {
  name: string;
  description: string;
  status: MachineStatusAPI;
  code: string;
  type: string;
  image: string;
  access: 'FREE' | 'RESTRICTED';
}

export type LoanResourceType = 'MACHINE' | 'MATERIAL';
export type LoanRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface LoanRequestItemPayload {
  type: LoanResourceType;
  resourceId: number;
  quantity: number;
}

export interface CreateLoanRequestPayload {
  items: LoanRequestItemPayload[];
  pickupDate: string;
  returnDate: string;
  reason: string;
  termsAccepted: boolean;
}

export interface LoanRequestItemAPI extends LoanRequestItemPayload {
  name: string;
}

export interface LoanRequestAPI {
  id: number;
  requesterName: string;
  requesterEmail: string;
  items: LoanRequestItemAPI[];
  pickupDate: string;
  returnDate: string;
  reason: string;
  status: LoanRequestStatus;
  adminNotes: string | null;
  termsAcceptedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateLoanRequestStatusPayload {
  status: Exclude<LoanRequestStatus, 'PENDING'>;
  adminNotes?: string;
}

export type ProductionOrderType = 'LASER_CUTTING' | 'THREE_D_PRINTING' | 'CNC_MACHINING';
export type ProductionOrderStatus =
  | 'PENDING'
  | 'WAITING_FOR_UPDATE'
  | 'APPROVED'
  | 'IN_PRODUCTION'
  | 'READY_FOR_PICKUP'
  | 'REJECTED';

export interface ProductionOrderCommentAPI {
  id: number;
  authorName: string;
  authorRole: string;
  message: string;
  createdAt: string;
}

export interface ProductionOrderAPI {
  id: number;
  requesterName: string;
  requesterEmail: string;
  type: ProductionOrderType;
  machineId: number | null;
  machineName: string | null;
  fileName: string | null;
  fileSize: number;
  notes: string;
  dimensions: string;
  status: ProductionOrderStatus;
  estimatedReadyAt?: string | null;
  adminNotes: string | null;
  termsAcceptedAt?: string | null;
  comments: ProductionOrderCommentAPI[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductionOrderPayload {
  type: ProductionOrderType;
  machineId?: number;
  notes: string;
  dimensions: string;
  file?: File;
  termsAccepted?: boolean;
}

export interface UpdateProductionOrderPayload extends ProductionOrderPayload {
  id: number;
}

export interface UpdateProductionOrderStatusPayload {
  status: ProductionOrderStatus;
  estimatedReadyAt?: string | null;
  adminNotes?: string;
}

export interface ActivityReportEventAPI {
  occurredAt: string;
  category: string;
  action: string;
  subject: string;
  actor: string;
  details: string | null;
}

export interface ActivityReportAPI {
  generatedAt: string;
  fromDate: string | null;
  untilDate: string | null;
  events: ActivityReportEventAPI[];
}

export type TrainingCategoryAPI = 'COURSE' | 'WORKSHOP' | 'LECTURE' | 'TRAINING';

export interface TrainingAPI {
  id: number;
  name: string;
  description: string;
  category: TrainingCategoryAPI;
  date: string | null;
  startTime: string | null;
  endTime: string | null;
  /** Legacy field retained for existing training records and API clients. */
  time: string | null;
  location: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TrainingPayload {
  name: string;
  description: string;
  category: TrainingCategoryAPI;
  date: string;
  startTime: string;
  endTime: string;
  time?: string;
  location: string;
  image?: string;
}

export type MaintenanceSeverity = 'LOW' | 'MEDIUM' | 'HIGH';
export type MaintenanceReportStatus = 'OPEN' | 'IN_MAINTENANCE' | 'RESOLVED';

export interface MaintenanceReportAPI {
  id: number;
  machineId: number;
  machineName: string;
  machineCode: string | null;
  machineStatus: MachineStatusAPI;
  reporterName: string;
  reporterEmail: string;
  description: string;
  severity: MaintenanceSeverity;
  status: MaintenanceReportStatus;
  adminNotes: string | null;
  resolvedAt: string | null;
  resolvedByName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMaintenanceReportPayload {
  description: string;
  severity: MaintenanceSeverity;
}

export interface ResolveMaintenanceReportPayload {
  adminNotes?: string;
  nextMachineStatus?: MachineStatusAPI;
}
