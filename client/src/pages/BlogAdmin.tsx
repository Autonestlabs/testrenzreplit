import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BlogPost, InsertBlogPost, insertBlogPostSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Edit, Trash2, Eye, Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function BlogAdmin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const { data: posts, isLoading } = useQuery({
    queryKey: ['/api/blog/posts'],
    queryFn: async () => {
      const response = await fetch('/api/blog/posts');
      if (!response.ok) throw new Error('Failed to fetch blog posts');
      return response.json() as Promise<BlogPost[]>;
    }
  });

  const form = useForm<InsertBlogPost>({
    resolver: zodResolver(insertBlogPostSchema),
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      featuredImage: "",
      category: "",
      tags: [],
      isPublished: "draft",
    },
  });

  // Auto-generate slug from title
  const watchTitle = form.watch("title");
  React.useEffect(() => {
    if (watchTitle && !editingPost) {
      const slug = watchTitle
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();
      form.setValue("slug", slug);
    }
  }, [watchTitle, editingPost, form]);

  const createMutation = useMutation({
    mutationFn: async (data: InsertBlogPost) => {
      const response = await apiRequest("POST", "/api/blog/posts", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Blog post created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/blog/posts'] });
      setIsCreateModalOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create blog post",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertBlogPost> }) => {
      const response = await apiRequest("PUT", `/api/blog/posts/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Blog post updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/blog/posts'] });
      setEditingPost(null);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update blog post",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/blog/posts/${id}`, {});
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Blog post deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/blog/posts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete blog post",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBlogPost) => {
    // Parse tags as array if provided as comma-separated string
    const processedData = {
      ...data,
      tags: typeof data.tags === 'string' ? (data.tags as string).split(',').map(t => t.trim()).filter(Boolean) : data.tags,
    };

    if (editingPost) {
      updateMutation.mutate({ id: editingPost.id, data: processedData });
    } else {
      createMutation.mutate(processedData);
    }
  };

  const startEdit = (post: BlogPost) => {
    setEditingPost(post);
    setIsCreateModalOpen(true);
    form.reset({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      featuredImage: post.featuredImage || "",
      category: post.category,
      tags: post.tags || [],
      isPublished: post.isPublished as "draft" | "published",
    });
  };

  const cancelEdit = () => {
    setEditingPost(null);
    setIsCreateModalOpen(false);
    form.reset();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-charcoal">Blog Management</h1>
              <p className="text-gray-600 mt-2">Create and manage your blog content</p>
            </div>
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-electric-blue hover:bg-blue-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="bg-gray-200 h-4 rounded mb-2"></div>
                    <div className="bg-gray-200 h-6 rounded"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-200 h-4 rounded mb-4"></div>
                    <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        post.isPublished === 'published' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {post.isPublished}
                      </span>
                      <span className="text-electric-blue text-sm font-medium">{post.category}</span>
                    </div>
                    <CardTitle className="text-lg">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center text-xs text-gray-500 mb-4">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                      <Clock className="w-4 h-4 ml-3 mr-1" />
                      {Math.ceil(post.content.split(' ').length / 200)} min
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEdit(post)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteMutation.mutate(post.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <p className="text-gray-500 mb-4">No blog posts yet</p>
                <Button onClick={() => setIsCreateModalOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Post
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Create/Edit Modal */}
          {isCreateModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">
                      {editingPost ? 'Edit Post' : 'Create New Post'}
                    </h2>
                    <Button variant="ghost" onClick={cancelEdit}>
                      ×
                    </Button>
                  </div>

                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          {...form.register("title")}
                          placeholder="Post title"
                          className="mt-2"
                        />
                        {form.formState.errors.title && (
                          <p className="text-red-500 text-sm mt-1">{form.formState.errors.title.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="slug">Slug</Label>
                        <Input
                          id="slug"
                          {...form.register("slug")}
                          placeholder="post-slug"
                          className="mt-2"
                        />
                        {form.formState.errors.slug && (
                          <p className="text-red-500 text-sm mt-1">{form.formState.errors.slug.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="excerpt">Excerpt</Label>
                      <Textarea
                        id="excerpt"
                        {...form.register("excerpt")}
                        placeholder="Brief description of the post..."
                        rows={3}
                        className="mt-2"
                      />
                      {form.formState.errors.excerpt && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.excerpt.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          {...form.register("category")}
                          placeholder="e.g., Strategy"
                          className="mt-2"
                        />
                        {form.formState.errors.category && (
                          <p className="text-red-500 text-sm mt-1">{form.formState.errors.category.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="tags">Tags (comma separated)</Label>
                        <Input
                          id="tags"
                          {...form.register("tags")}
                          placeholder="leadership, strategy, innovation"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="isPublished">Status</Label>
                        <Select onValueChange={(value) => form.setValue("isPublished", value as "draft" | "published")}>
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="featuredImage">Featured Image URL</Label>
                      <Input
                        id="featuredImage"
                        {...form.register("featuredImage")}
                        placeholder="https://example.com/image.jpg"
                        className="mt-2"
                      />
                      {form.formState.errors.featuredImage && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.featuredImage.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="content">Content</Label>
                      <Textarea
                        id="content"
                        {...form.register("content")}
                        placeholder="Write your blog post content here..."
                        rows={12}
                        className="mt-2 font-mono text-sm"
                      />
                      {form.formState.errors.content && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.content.message}</p>
                      )}
                    </div>

                    <div className="flex justify-end space-x-4">
                      <Button type="button" variant="outline" onClick={cancelEdit}>
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={createMutation.isPending || updateMutation.isPending}
                        className="bg-electric-blue hover:bg-blue-700 text-white"
                      >
                        {createMutation.isPending || updateMutation.isPending 
                          ? "Saving..." 
                          : editingPost 
                            ? "Update Post" 
                            : "Create Post"
                        }
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}