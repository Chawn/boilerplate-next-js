import { z } from 'zod';

export const BlogSchema = z.object({
	id: z.string().optional(), // Optional for creation, required for existing
	title: z.string().min(1, 'Title is required'),
	content: z.string().min(1, 'Content is required'),
	createdAt: z.date().optional(),
});

export type Blog = z.infer<typeof BlogSchema>;

export const BlogFormSchema = BlogSchema.omit({ id: true, createdAt: true });
export type BlogFormValues = z.infer<typeof BlogFormSchema>;
