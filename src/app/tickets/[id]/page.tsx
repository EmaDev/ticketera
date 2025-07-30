import { tickets, users } from '@/lib/data';
import type { Ticket } from '@/lib/types';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { 
  Paperclip, 
  MessageSquare,
  User, 
  Calendar,
  Tag,
  Flag,
  ChevronsRight,
  Pencil,
  AtSign
} from 'lucide-react';
import Image from 'next/image';

const getTicket = (id: string): Ticket | undefined => {
  return tickets.find((ticket) => ticket.id === id);
};

export default function TicketDetailsPage({ params }: { params: { id:string } }) {
  const ticket = getTicket(params.id);

  if (!ticket) {
    notFound();
  }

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
    <div className="flex flex-col">
       <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold md:text-2xl truncate">{ticket.subject}</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild size="sm" className="h-8 gap-1">
            <Link href={`/tickets/${ticket.id}/edit`}>
              <Pencil className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Edit Ticket
              </span>
            </Link>
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-1">Ticket ID: {ticket.id}</p>
      
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{ticket.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              <CardTitle>Discussion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {ticket.comments.map((comment, index) => (
                <div key={comment.id} className="flex gap-4">
                   <Avatar>
                    <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} data-ai-hint="male avatar" />
                    <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{comment.author.name}</p>
                      <p className="text-xs text-muted-foreground">{new Date(comment.createdAt).toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                  </div>
                </div>
              ))}
               <Separator />
               <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={users[0].avatarUrl} alt={users[0].name} data-ai-hint="female avatar" />
                    <AvatarFallback>{users[0].name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <Textarea placeholder="Add a comment..."/>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <AtSign className="h-4 w-4" />
                                <span className="sr-only">Mention user</span>
                            </Button>
                             <Button variant="outline" size="icon" className="h-8 w-8">
                                <Paperclip className="h-4 w-4" />
                                <span className="sr-only">Attach file</span>
                            </Button>
                        </div>
                        <Button size="sm">Post Comment</Button>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Properties</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 text-sm">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Tag className="w-4 h-4"/> Status</span>
                    <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Flag className="w-4 h-4"/> Priority</span>
                    <span>{ticket.priority}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><User className="w-4 h-4"/> Creator</span>
                    <span>{ticket.creator.name}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><User className="w-4 h-4"/> Assignee</span>
                    <span>{ticket.assignee.name}</span>
                </div>
                 <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/> Created</span>
                    <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/> Updated</span>
                    <span>{new Date(ticket.updatedAt).toLocaleDateString()}</span>
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Image src="https://placehold.co/24x24.png" alt="Azure DevOps logo" width={24} height={24} data-ai-hint="azure logo"/>
                    Azure DevOps
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 text-sm">
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Project</span>
                    <span>{ticket.azureProject}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Work Item</span>
                    <span>{ticket.azureWorkItemType}</span>
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Paperclip className="w-5 h-5"/>
                <CardTitle>Attachments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {ticket.attachments.map(att => (
                 <div key={att.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted">
                   <div className="flex items-center gap-2">
                      <ChevronsRight className="w-4 h-4 text-muted-foreground"/>
                      <span className="font-medium text-sm">{att.fileName}</span>
                   </div>
                    <span className="text-xs text-muted-foreground">{att.size}</span>
                 </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
