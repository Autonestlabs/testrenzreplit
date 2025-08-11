import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBlogPostSchema, updateBlogPostSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      // In a real application, you would send an email here
      console.log("New contact submission:", contact);
      
      res.json({ 
        success: true, 
        message: "Thank you for your message. I'll get back to you soon!" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while submitting your message" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve contacts" 
      });
    }
  });

  // Blog post routes
  
  // Get all blog posts (public and admin)
  app.get("/api/blog/posts", async (req, res) => {
    try {
      const onlyPublished = req.query.published === 'true';
      const category = req.query.category as string;
      
      let posts;
      if (category) {
        posts = await storage.getBlogPostsByCategory(category, onlyPublished);
      } else {
        posts = await storage.getAllBlogPosts(onlyPublished);
      }
      
      res.json(posts);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve blog posts" 
      });
    }
  });

  // Get single blog post by slug
  app.get("/api/blog/posts/slug/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve blog post" 
      });
    }
  });

  // Get single blog post by ID
  app.get("/api/blog/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const post = await storage.getBlogPost(id);
      
      if (!post) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve blog post" 
      });
    }
  });

  // Create new blog post
  app.post("/api/blog/posts", async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      
      res.status(201).json({ 
        success: true, 
        message: "Blog post created successfully",
        data: post 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        console.error("Error creating blog post:", error);
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while creating the blog post" 
        });
      }
    }
  });

  // Update blog post
  app.put("/api/blog/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateBlogPostSchema.parse(req.body);
      const post = await storage.updateBlogPost(id, validatedData);
      
      if (!post) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      res.json({ 
        success: true, 
        message: "Blog post updated successfully",
        data: post 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        console.error("Error updating blog post:", error);
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while updating the blog post" 
        });
      }
    }
  });

  // Delete blog post
  app.delete("/api/blog/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteBlogPost(id);
      
      if (!deleted) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      res.json({ 
        success: true, 
        message: "Blog post deleted successfully" 
      });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ 
        success: false, 
        message: "An error occurred while deleting the blog post" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
