# **App Name**: Azure Ticket Flow

## Core Features:

- Ticket List Dashboard: Display a table with a list of tickets (ID, date, status, subject, creator, and assignee).
- Ticket Details View: Show all the details of a ticket, including a discussion section for user comments and a section for attached files.
- Ticket Creation/Editing Form: Enable ticket creation and editing with a form. Include a "Create in Azure" button.
- Azure DevOps Integration Form: The create-ticket form should indicate the azure devops project and also the azure devops work item type (task, pbi, spike, etc).
- API Integration Layer: Handles communication between the Nextjs frontend and your custom-made backend to fetch data about Tickets, to save user's activity regarding tickets.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) to convey trust and integration with Azure's branding, providing a professional look.
- Background color: Light gray (#F5F5F5), creating a clean, modern backdrop for the ticket information.
- Accent color: Soft orange (#FFAB40) for interactive elements like buttons and highlights, drawing attention without overwhelming the interface.
- Body and headline font: 'Inter' (sans-serif) for a modern, machined, neutral look which ensures readability and aligns well with enterprise software.
- Use clear, consistent icons from a library like FontAwesome or Material Icons to represent ticket status, types, and actions.
- Employ a clean, grid-based layout using Tailwind CSS to ensure consistent spacing and alignment. Prioritize a responsive design that adapts to different screen sizes.
- Use subtle transitions and animations to provide feedback on user interactions (e.g., form submission, ticket updates). Keep animations minimal to maintain a professional and efficient user experience.