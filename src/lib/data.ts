import type { User, Ticket } from './types';

export const users: User[] = [
  { 
    id: 'user-1', 
    name: 'Alice Johnson', 
    avatarUrl: 'https://placehold.co/40x40.png', 
    email: 'alice.johnson@segurarse.com', 
    role: 'Developer',
    permissions: ['crear-ticket', 'editar-ticket', 'cambiar-estado']
  },
  { 
    id: 'user-2', 
    name: 'Bob Williams', 
    avatarUrl: 'https://placehold.co/40x40.png', 
    email: 'bob.williams@segurarse.com', 
    role: 'Developer',
    permissions: ['crear-ticket', 'editar-ticket', 'cambiar-estado']
  },
  { 
    id: 'user-3', 
    name: 'Charlie Brown', 
    avatarUrl: 'https://placehold.co/40x40.png', 
    email: 'charlie.brown@segurarse.com', 
    role: 'QA',
    permissions: ['crear-ticket', 'cambiar-estado', 'importar-azure', 'crear-azure']
  },
  { 
    id: 'user-4', 
    name: 'Diana Prince', 
    avatarUrl: 'https://placehold.co/40x40.png', 
    email: 'diana.prince@segurarse.com', 
    role: 'Project Manager',
    permissions: ['crear-ticket', 'editar-ticket', 'cambiar-estado', 'importar-azure', 'crear-azure']
  },
];

export const tickets: Ticket[] = [
  {
    id: 'TKT-001',
    subject: 'Bug de UI en la pantalla de inicio de sesión',
    description: 'El botón de inicio de sesión está desalineado en dispositivos móviles. Parece desplazado hacia la izquierda y se superpone con el campo de contraseña. Este problema se observó tanto en plataformas iOS como Android. Por favor, investigue y corrija el estilo CSS para el contenedor del formulario de inicio de sesión.',
    status: 'Por Hacer',
    priority: 'Alta',
    creator: users[0],
    assignee: users[1],
    createdAt: '2023-10-26T10:00:00Z',
    updatedAt: '2023-10-26T11:30:00Z',
    azureProject: 'Proyecto Fénix',
    azureWorkItemType: 'Bug',
    azureTags: ['UI', 'Móvil', 'Bug'],
    comments: [
      { id: 'comment-1', author: users[1], content: "Me pondré a ello de inmediato.", createdAt: '2023-10-26T10:05:00Z' },
      { id: 'comment-2', author: users[0], content: "Gracias, avísame si necesitas más detalles.", createdAt: '2023-10-26T10:07:00Z' },
    ],
    attachments: [
      { id: 'att-1', fileName: 'captura-pantalla-movil.png', url: '#', size: '1.2 MB' },
      { id: 'att-2', fileName: 'registros-de-error.txt', url: '#', size: '35 KB' },
    ],
  },
  {
    id: 'TKT-002',
    subject: 'Implementar nuevo widget de analíticas en el panel',
    description: 'Necesitamos un nuevo widget en el panel principal para mostrar métricas de participación del usuario. El widget debe incluir un gráfico de líneas para usuarios activos diarios y un gráfico de barras para nuevas inscripciones por semana. Las especificaciones de diseño están adjuntas.',
    status: 'En Progreso',
    priority: 'Media',
    creator: users[2],
    assignee: users[3],
    createdAt: '2023-10-25T14:20:00Z',
    updatedAt: '2023-10-26T09:45:00Z',
    azureProject: 'Proyecto Titán',
    azureWorkItemType: 'Elemento de trabajo del product backlog',
    azureTags: ['Dashboard', 'Feature'],
    comments: [
       { id: 'comment-3', author: users[3], content: "Empecé a trabajar en la lógica de obtención de datos.", createdAt: '2023-10-26T09:45:00Z' },
    ],
    attachments: [
      { id: 'att-3', fileName: 'especificaciones-diseño.pdf', url: '#', size: '4.5 MB' },
    ],
  },
  {
    id: 'TKT-003',
    subject: 'Migración de base de datos de MySQL a PostgreSQL',
    description: 'Planificar y ejecutar la migración de nuestra base de datos principal de la aplicación. Esta es una tarea crítica que requiere una planificación cuidadosa para minimizar el tiempo de inactividad. Primero se debe crear un plan de migración detallado.',
    status: 'Por Hacer',
    priority: 'Alta',
    creator: users[1],
    assignee: users[2],
    createdAt: '2023-10-24T18:00:00Z',
    updatedAt: '2023-10-24T18:00:00Z',
    azureProject: 'Proyecto Titán',
    azureWorkItemType: 'Tarea',
    azureTags: ['Backend', 'Base de datos'],
    comments: [],
    attachments: [],
  },
  {
    id: 'TKT-004',
    subject: 'Documentación de la API para los endpoints v2',
    description: 'Los nuevos endpoints de la API v2 deben estar completamente documentados. Por favor, utilice la especificación Swagger/OpenAPI. Cubra todos los endpoints, formatos de solicitud/respuesta y métodos de autenticación.',
    status: 'Hecho',
    priority: 'Media',
    creator: users[3],
    assignee: users[0],
    createdAt: '2023-10-22T11:00:00Z',
    updatedAt: '2023-10-25T16:00:00Z',
    azureProject: 'Proyecto Fénix',
    azureWorkItemType: 'Tarea',
    comments: [],
    attachments: [],
  },
    {
    id: 'TKT-005',
    subject: 'Investigación de la integración de la pasarela de pago',
    description: 'Investigar y comparar tres posibles proveedores de pasarelas de pago (Stripe, PayPal, Adyen) para nuestra plataforma de comercio electrónico. Preparar un informe resumido con pros, contras y precios de cada uno.',
    status: 'Bloqueado',
    priority: 'Baja',
    creator: users[0],
    assignee: users[3],
    createdAt: '2023-10-21T09:00:00Z',
    updatedAt: '2023-10-22T13:00:00Z',
    azureProject: 'Proyecto Quimera',
    azureWorkItemType: 'Spike',
    comments: [
      { id: 'comment-4', author: users[3], content: "Bloqueado a la espera de acceso a los entornos de sandbox de los proveedores.", createdAt: '2023-10-22T13:00:00Z' },
    ],
    attachments: [],
  },
];
