import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { BlogPost } from "@shared/schema";
import { Calendar, Clock, Tag, ArrowRight, Filter } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BlogSectionProps {
  limit?: number;
  showHeader?: boolean;
}

export default function Blog({ limit, showHeader = true }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const { data: posts, isLoading } = useQuery({
    queryKey: ['/api/blog/posts', { published: true, category: selectedCategory !== "all" ? selectedCategory : undefined }],
    queryFn: async () => {
      const params = new URLSearchParams({ published: 'true' });
      if (selectedCategory !== "all") {
        params.append('category', selectedCategory);
      }
      
      const response = await fetch(`/api/blog/posts?${params}`);
      if (!response.ok) throw new Error('Failed to fetch blog posts');
      return response.json() as Promise<BlogPost[]>;
    }
  });

  const categories = posts ? Array.from(new Set(posts.map(post => post.category))) : [];
  const displayPosts = limit ? posts?.slice(0, limit) : posts;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="blog" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="text-center mb-16">
            <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Blog</span>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
              Insights & Thoughts
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Sharing perspectives on professional excellence, leadership strategies, and innovative solutions in today's dynamic business landscape.
            </p>
          </div>
        )}

        {!limit && posts && posts.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-electric-blue" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-gray-600">
              {displayPosts?.length} {displayPosts?.length === 1 ? 'article' : 'articles'}
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(limit || 6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
                <div className="bg-gray-200 h-48 rounded-lg mb-6"></div>
                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                <div className="bg-gray-200 h-6 rounded mb-4"></div>
                <div className="bg-gray-200 h-4 rounded mb-4"></div>
                <div className="bg-gray-200 h-4 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : displayPosts && displayPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayPosts.map((post) => (
                <article key={post.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    {post.featuredImage && (
                      <img 
                        src={post.featuredImage} 
                        alt={post.title} 
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                      />
                    )}
                    <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/20 transition-colors duration-300"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-electric-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      {format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}
                      <Clock className="w-4 h-4 ml-4 mr-2" />
                      {Math.ceil(post.content.split(' ').length / 200)} min read
                    </div>

                    <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-electric-blue transition-colors duration-200">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="inline-flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <Button 
                        variant="ghost"
                        className="text-electric-blue hover:text-blue-700 font-medium p-0 h-auto"
                        onClick={() => window.location.href = `/blog/${post.slug}`}
                      >
                        Read More <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {limit && posts && posts.length > limit && (
              <div className="text-center mt-12">
                <Button 
                  onClick={() => scrollToSection("blog-full")}
                  className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  View All Articles
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              {selectedCategory === "all" ? "No blog posts found" : `No posts found in "${selectedCategory}" category`}
            </div>
            {selectedCategory !== "all" && (
              <Button 
                variant="outline" 
                onClick={() => setSelectedCategory("all")}
                className="text-electric-blue border-electric-blue hover:bg-electric-blue hover:text-white"
              >
                View All Categories
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}