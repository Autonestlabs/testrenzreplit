import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { BlogPost } from "@shared/schema";
import { Calendar, Clock, Tag, ArrowLeft, Share2 } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const [, setLocation] = useLocation();
  const slug = params?.slug;

  const { data: post, isLoading, error } = useQuery({
    queryKey: ['/api/blog/posts/slug', slug],
    queryFn: async () => {
      if (!slug) throw new Error('No slug provided');
      
      const response = await fetch(`/api/blog/posts/slug/${slug}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Blog post not found');
        }
        throw new Error('Failed to fetch blog post');
      }
      return response.json() as Promise<BlogPost>;
    },
    enabled: !!slug
  });

  const sharePost = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href
        });
      } catch (err) {
        // Fallback to copying URL
        navigator.clipboard.writeText(window.location.href);
      }
    } else if (post) {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="bg-gray-200 h-8 rounded mb-4"></div>
              <div className="bg-gray-200 h-6 rounded mb-8"></div>
              <div className="bg-gray-200 h-64 rounded mb-8"></div>
              <div className="space-y-4">
                <div className="bg-gray-200 h-4 rounded"></div>
                <div className="bg-gray-200 h-4 rounded"></div>
                <div className="bg-gray-200 h-4 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-charcoal mb-4">Post Not Found</h1>
            <p className="text-xl text-gray-700 mb-8">
              The blog post you're looking for doesn't exist or has been removed.
            </p>
            <Button 
              onClick={() => setLocation("/")}
              className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Format content with basic markdown-like rendering
  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        // Headers
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-charcoal mt-8 mb-4">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-bold text-charcoal mt-6 mb-3">{line.substring(4)}</h3>;
        }
        
        // Empty lines
        if (line.trim() === '') {
          return <br key={index} />;
        }
        
        // Lists
        if (line.startsWith('- ')) {
          return <li key={index} className="text-gray-700 leading-relaxed mb-2 ml-4">{line.substring(2)}</li>;
        }
        
        // Regular paragraphs
        return <p key={index} className="text-gray-700 leading-relaxed mb-4">{line}</p>;
      });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <article className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Button 
              variant="ghost"
              onClick={() => setLocation("/")}
              className="text-electric-blue hover:text-blue-700 mb-6 p-0 h-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>

            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span className="bg-electric-blue text-white px-3 py-1 rounded-full font-semibold mr-4">
                {post.category}
              </span>
              <Calendar className="w-4 h-4 mr-2" />
              {format(new Date(post.publishedAt || post.createdAt), 'MMMM dd, yyyy')}
              <Clock className="w-4 h-4 ml-4 mr-2" />
              {Math.ceil(post.content.split(' ').length / 200)} min read
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4 leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              {post.excerpt}
            </p>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center text-sm bg-light-grey text-gray-700 px-3 py-1 rounded">
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between border-b border-gray-200 pb-6">
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Renzo Delzo" 
                  className="w-12 h-12 rounded-full object-cover mr-4" 
                />
                <div>
                  <div className="font-semibold text-charcoal">Renzo Delzo</div>
                  <div className="text-sm text-gray-600">Professional Excellence & Innovation</div>
                </div>
              </div>
              
              <Button 
                variant="outline"
                size="sm"
                onClick={sharePost}
                className="text-electric-blue border-electric-blue hover:bg-electric-blue hover:text-white"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="mb-8">
              <img 
                src={post.featuredImage} 
                alt={post.title} 
                className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg" 
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed">
              {formatContent(post.content)}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Renzo Delzo" 
                  className="w-16 h-16 rounded-full object-cover mr-4" 
                />
                <div>
                  <div className="font-bold text-lg text-charcoal">Renzo Delzo</div>
                  <div className="text-gray-600">Professional Excellence & Innovation</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Sharing insights on leadership, strategy, and innovation
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={sharePost}
                className="bg-electric-blue hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </Button>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}