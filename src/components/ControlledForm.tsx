import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { useToast } from "@/hooks/use-toast";
import { formSchema as schema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, TrashIcon } from "lucide-react";
import { type SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import type { z } from "zod";
import { useState } from 'react';

// Todo Uncomment me after adding the input component
import { Input } from "@/components/ui/input";

type Inputs = z.infer<typeof schema>;

export default function ControlledForm() {
    const { toast } = useToast();

    const form = useForm<Inputs>({
        resolver: zodResolver(schema),
    });
    const onSubmit: SubmitHandler<Inputs> = (data) => {
        toast({
            title: "Form Submitted Successfully",
            description: (
                <div className="w-80">
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                </div>
            ),
            variant: "success",
        });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Select implemented for you */}
                <FormField 
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem>
                            {/* Title */}
                            <FormLabel>First Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="John" {...field} />
                                </FormControl>
                                <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem>
                            {/* Title */}
                            <FormLabel>Last Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="Smith" {...field} />
                                </FormControl>
                                <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            {/* Title */}
                            <FormLabel>Email Address *</FormLabel>
                                <FormControl>
                                    <Input placeholder="example@email.com" {...field} />
                                </FormControl>
                                <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            {/* Title */}
                            <FormLabel>Password *</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="Password123" {...field} />
                                </FormControl>
                                <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            {/* Title */}
                            <FormLabel>Confirm Password *</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="Password123" {...field} />
                                </FormControl>
                                <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="role" // Todo Add name
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Role</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="student">
                                        Student
                                    </SelectItem>
                                    <SelectItem value="educator">
                                        Educator
                                    </SelectItem>
                                    <SelectItem value="parent/guardian">
                                        Parent or Guardian
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Checkbox implemented for you */}
                <FormField
                    control={form.control}
                    name="subscribe" // Todo Add name
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>
                                    Subscribe?
                                </FormLabel>
                            </div>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="birthDate"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Birth Date</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button variant={"outline"} data-empty={!field.value} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">
                                {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}</Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    defaultMonth={field.value}
                                />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                        </FormItem>
                )}
                 />


                <Button type="submit">Submit</Button>
            </form>
        </Form>
    );
}
