"use client";

import { useState } from "react";
import { format } from "date-fns";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useBlogStore } from "../store/use-blog-store";
import { BlogForm } from "./blog-form";
import { Blog } from "../schemas";

export function BlogList() {
  const { blogs, deleteBlog } = useBlogStore();
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setIsDialogOpen(true);
  };

  const handleClose = () => {
    setEditingBlog(null);
    setIsDialogOpen(false);
  };

  if (blogs.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No blogs found. Create one to get started!
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <Card key={blog.id} className="group relative overflow-hidden transition-all hover:shadow-md">
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <CardTitle className="line-clamp-1">{blog.title}</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(blog)}>
                      <Pencil className="mr-2 h-4 w-4" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => deleteBlog(blog.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription>
                {blog.createdAt ? format(new Date(blog.createdAt), "PPP") : "Just now"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {blog.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Blog</DialogTitle>
          </DialogHeader>
          <BlogForm
            initialData={editingBlog || undefined}
            onSuccess={handleClose}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
