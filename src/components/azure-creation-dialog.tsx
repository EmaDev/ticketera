'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Check, ChevronsUpDown, Plus, Tag, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { users } from '@/lib/data';
import type { Ticket } from '@/lib/types';


const azureFormSchema = z.object({
  azureProject: z.string().min(1, 'Se requiere un proyecto de Azure.'),
  azureWorkItemType: z.enum(['Tarea', 'Elemento de trabajo del product backlog', 'Spike', 'Bug']),
  azureAssigneeId: z.string().optional(),
  azureTags: z.array(z.string()).optional(),
});

type AzureCreationDialogProps = {
  ticket: Ticket;
};

const azureProjects = ['Proyecto Fénix', 'Proyecto Titán', 'Proyecto Quimera'];

export function AzureCreationDialog({ ticket }: AzureCreationDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(ticket.azureTags || []);

  const form = useForm<z.infer<typeof azureFormSchema>>({
    resolver: zodResolver(azureFormSchema),
    defaultValues: {
      azureProject: ticket.azureProject ?? '',
      azureWorkItemType: ticket.azureWorkItemType ?? 'Tarea',
      azureAssigneeId: ticket.assignee.azure?.id ?? '',
      azureTags: ticket.azureTags ?? [],
    },
  });
  
  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      const newTags = [...tags, tagInput];
      setTags(newTags);
      form.setValue('azureTags', newTags);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const newTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(newTags);
    form.setValue('azureTags', newTags);
  };


  function onSubmit(values: z.infer<typeof azureFormSchema>) {
    console.log('Creando item en Azure:', values);
    toast({
      title: 'Item de Azure Creado',
      description: `El ticket ${ticket.id} ha sido vinculado a Azure DevOps.`,
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1">
            <Image src="https://placehold.co/14x14.png" alt="Azure DevOps logo" width={14} height={14} data-ai-hint="azure logo"/>
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Crear en Azure</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Crear Elemento de Trabajo en Azure</DialogTitle>
              <DialogDescription>
                Configure las opciones para crear y vincular un elemento de trabajo en Azure DevOps para el ticket {ticket.id}.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
               <FormField
                  control={form.control}
                  name="azureProject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Proyecto de Azure</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione un proyecto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {azureProjects.map(project => (
                             <SelectItem key={project} value={project}>{project}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="azureWorkItemType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Elemento de Trabajo</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione un tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Tarea">Tarea</SelectItem>
                          <SelectItem value="Elemento de trabajo del product backlog">Elemento de trabajo del product backlog</SelectItem>
                          <SelectItem value="Spike">Spike</SelectItem>
                          <SelectItem value="Bug">Bug</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                 <FormField
                  control={form.control}
                  name="azureAssigneeId"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Asignado de Azure</FormLabel>
                       <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                "w-full justify-between",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value
                                ? users.find(
                                    (user) => user.azure?.id === field.value
                                  )?.name
                                : "Seleccione un asignado de Azure"}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                          <Command>
                            <CommandInput placeholder="Buscar asignado..." />
                            <CommandList>
                              <CommandEmpty>No se encontraron usuarios.</CommandEmpty>
                              <CommandGroup>
                                {users.filter(u => u.azure).map((user) => (
                                  <CommandItem
                                    value={user.name}
                                    key={user.id}
                                    onSelect={() => {
                                      form.setValue("azureAssigneeId", user.azure!.id)
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        user.azure?.id === field.value
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {user.name}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="azureTags"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Etiquetas de Azure</FormLabel>
                        <div className="flex gap-2">
                           <Input 
                            placeholder="Ej: UI, Frontend"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddTag();
                                }
                            }}
                           />
                           <Button type="button" variant="outline" onClick={handleAddTag}><Plus className="h-4 w-4 mr-2" /> Añadir</Button>
                        </div>
                         <div className="flex flex-wrap gap-2 mt-2">
                            {tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="gap-1">
                                    <Tag className="h-3 w-3" />
                                    {tag}
                                    <button onClick={() => handleRemoveTag(tag)} className="ml-1 rounded-full hover:bg-background/50">
                                        <X className="h-3 w-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button type="submit">Crear en Azure</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
