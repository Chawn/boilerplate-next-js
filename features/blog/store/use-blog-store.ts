import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Blog } from '../schemas';

// StoredBlog ensures ID is always present
export type StoredBlog = Blog & { id: string };

interface BlogStore {
	blogs: StoredBlog[];
	addBlog: (blog: Omit<Blog, 'id' | 'createdAt'>) => void;
	updateBlog: (id: string, blog: Partial<Blog>) => void;
	deleteBlog: (id: string) => void;
}

export const useBlogStore = create<BlogStore>()(
	persist(
		set => ({
			blogs: [],
			addBlog: blog =>
				set(state => ({
					blogs: [
						...state.blogs,
						{
							...blog,
							id: crypto.randomUUID(),
							createdAt: new Date(),
						},
					],
				})),
			updateBlog: (id, updatedBlog) =>
				set(state => ({
					blogs: state.blogs.map(b =>
						b.id === id ? { ...b, ...updatedBlog, id: b.id } : b
					),
				})),
			deleteBlog: id =>
				set(state => ({
					blogs: state.blogs.filter(b => b.id !== id),
				})),
		}),
		{
			name: 'blog-storage',
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);
