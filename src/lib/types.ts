export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  role: string;
  permissions: string[];
  azure?: {
    id: string;
    teams: string[];
  };
};

export type Attachment = {
  id: string;
  fileName: string;
  url: string;
  size: string;
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
};

export type TicketStatus = 
  | "Abierto"
  | "En análisis"
  | "Falta información"
  | "Cargado en backlog"
  | "En progreso"
  | "Escalado"
  | "En pruebas"
  | "Descartado"
  | "Pendiente publicación"
  | "Resuelto"
  | "Cerrado";

export type TicketPriority = 'Baja' | 'Media' | 'Alta' | 'Urgente';

export type Ticket = {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  creator: User;
  assignee: User;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  attachments: Attachment[];
  product?: string;
  azureProject?: string;
  azureWorkItemType?: 'Task' | 'PBI' | 'Defect' | 'Epic' | 'Spike';
  azureTags?: string[];
  hasAzureWI?: boolean;
};
