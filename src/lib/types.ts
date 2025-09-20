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

export type Ticket = {
  id: string;
  subject: string;
  description: string;
  status: 'Por Hacer' | 'En Progreso' | 'Hecho' | 'Bloqueado';
  priority: 'Baja' | 'Media' | 'Alta' | 'Urgente';
  creator: User;
  assignee: User;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  attachments: Attachment[];
  product?: string;
  azureProject?: string;
  azureWorkItemType?: 'Tarea' | 'Elemento de trabajo del product backlog' | 'Spike' | 'Bug';
  azureTags?: string[];
};
