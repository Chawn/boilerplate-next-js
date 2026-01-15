"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RocketIcon } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Blog, BlogFormSchema, BlogFormValues } from "../schemas";
import { useBlogStore } from "../store/use-blog-store";
import { useEffect } from "react";

interface BlogFormProps {
  initialData?: Blog;
  onSuccess?: () => void;
}

export function BlogForm({ initialData, onSuccess }: BlogFormProps) {
  const { addBlog, updateBlog } = useBlogStore();

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(BlogFormSchema),
    defaultValues: {
      title: initialData?.title || "",
      content: initialData?.content || "",
    },
  });

  // Reset form when initialData changes (for switching between edit/create in same modal)
  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        content: initialData.content,
      });
    } else {
      form.reset({
        title: "",
        content: "",
      });
    }
  }, [initialData, form]);

  const onSubmit = (data: BlogFormValues) => {
    if (initialData?.id) {
      updateBlog(initialData.id, data);
    } else {
      addBlog(data);
    }
    form.reset();
    onSuccess?.();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter blog title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter blog content"
                  className="resize-none min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {initialData ? (
            "Update Blog"
          ) : (
            <>
              <RocketIcon className="mr-2 h-4 w-4" /> Create Blog
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
