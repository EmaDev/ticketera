import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { tickets, users } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  // For demonstration, we'll use the first user as the logged-in user.
  const currentUser = users[0];

  const assignedTickets = tickets.filter(
    (ticket) => ticket.assignee.id === currentUser.id
  );
  
  // Mock notifications for demonstration
  const notifications = [
    { id: 1, ticketId: 'TKT-001', ticketSubject: 'UI Bug on Login Screen', text: `${users[1].name} mentioned you in a comment.`, createdAt: '2023-10-26T10:05:00Z' },
    { id: 2, ticketId: 'TKT-004', ticketSubject: 'API documentation for v2 endpoints', text: 'You have been assigned a new ticket.', createdAt: '2023-10-22T11:00:00Z' },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Done':
        return 'default';
      case 'In Progress':
        return 'secondary';
      case 'Blocked':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-6">
          <Avatar className="h-20 w-20">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint="female avatar" />
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-3xl">{currentUser.name}</CardTitle>
            <CardDescription>
              Software Engineer at Azure Ticket Flow
            </CardDescription>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="tickets" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tickets">Assigned Tickets</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="tickets">
          <Card>
            <CardHeader>
              <CardTitle>My Assigned Tickets</CardTitle>
              <CardDescription>
                A list of tickets assigned to you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Subject</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignedTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/tickets/${ticket.id}`}
                          className="hover:underline text-primary"
                        >
                          {ticket.id}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(ticket.status)}>
                          {ticket.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{ticket.priority}</Badge>
                      </TableCell>
                      <TableCell>{ticket.subject}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>My Notifications</CardTitle>
              <CardDescription>
                Updates from tickets and comments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {notifications.map((notification, index) => (
                    <React.Fragment key={notification.id}>
                        <div className="flex items-start gap-4">
                            <div className="flex-1">
                                <p className="text-sm font-medium">
                                    <Link href={`/tickets/${notification.ticketId}`} className="hover:underline text-primary">
                                        {notification.ticketSubject}
                                    </Link>
                                </p>
                                <p className="text-sm text-muted-foreground">{notification.text}</p>
                                <p className="text-xs text-muted-foreground mt-1">{new Date(notification.createdAt).toLocaleString()}</p>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/tickets/${notification.ticketId}`}>View</Link>
                            </Button>
                        </div>
                        {index < notifications.length - 1 && <Separator />}
                    </React.Fragment>
                ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Add a simple React Fragment import
import * as React from 'react';
