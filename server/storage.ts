import { type User, type InsertUser, type Contact, type InsertContact, type BlogPost, type InsertBlogPost, type UpdateBlogPost } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, blogPost: UpdateBlogPost): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getAllBlogPosts(onlyPublished?: boolean): Promise<BlogPost[]>;
  getBlogPostsByCategory(category: string, onlyPublished?: boolean): Promise<BlogPost[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.blogPosts = new Map();
    this.seedBlogData();
  }

  private seedBlogData() {
    const samplePosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "The Future of Professional Excellence",
        slug: "future-of-professional-excellence",
        excerpt: "Exploring how modern professionals can adapt and thrive in an ever-changing business landscape through strategic thinking and continuous innovation.",
        content: `In today's rapidly evolving business environment, professional excellence isn't just about technical skills—it's about adaptability, strategic thinking, and the ability to drive meaningful change.

## The Changing Landscape

The modern professional landscape is characterized by unprecedented change. Technology advances at breakneck speed, market dynamics shift constantly, and client expectations continue to evolve. In this environment, the professionals who thrive are those who can navigate uncertainty while maintaining high standards of excellence.

## Key Pillars of Modern Excellence

### Strategic Adaptability
The ability to pivot strategies based on new information while maintaining core objectives is crucial. This requires both analytical thinking and creative problem-solving skills.

### Continuous Learning
In a world where knowledge becomes obsolete quickly, continuous learning isn't optional—it's essential. This means staying current with industry trends, emerging technologies, and evolving best practices.

### Relationship Building
Despite technological advances, business remains fundamentally about relationships. Building trust, communicating effectively, and collaborating across diverse teams are skills that will always be valuable.

## Looking Forward

The professionals who will lead tomorrow's organizations are those who embrace change while maintaining unwavering commitment to excellence. They understand that success isn't just about individual achievement—it's about creating value for clients, colleagues, and communities.

As we move forward, the question isn't whether change will continue—it's how we'll choose to respond to it. Will we resist it, or will we harness it as a catalyst for growth and innovation?`,
        featuredImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        category: "Strategy",
        tags: ["professional development", "strategy", "innovation", "leadership"],
        isPublished: "published",
        publishedAt: new Date("2024-01-15"),
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
      },
      {
        id: randomUUID(),
        title: "Building High-Performance Teams",
        slug: "building-high-performance-teams",
        excerpt: "A comprehensive guide to creating and leading teams that consistently deliver exceptional results while fostering innovation and growth.",
        content: `Creating high-performance teams is both an art and a science. It requires understanding human psychology, organizational dynamics, and the delicate balance between structure and creativity.

## The Foundation of Excellence

High-performance teams don't happen by accident. They're built on a foundation of clear vision, shared values, and mutual respect. Every team member must understand not just what they're doing, but why it matters.

## Essential Elements

### Clear Communication
Open, honest communication is the lifeblood of any successful team. This means creating psychological safety where team members feel comfortable sharing ideas, concerns, and feedback.

### Defined Roles and Responsibilities
While flexibility is important, everyone needs to understand their role and how it contributes to the team's success. Clear boundaries prevent confusion and overlap.

### Continuous Improvement
High-performance teams are always looking for ways to improve. They celebrate successes but also learn from failures, constantly refining their processes and approaches.

## The Leader's Role

As a leader, your job isn't to have all the answers—it's to create an environment where the team can find them together. This means:

- Setting clear expectations
- Providing necessary resources
- Removing obstacles
- Celebrating achievements
- Learning from setbacks

## Measuring Success

True success isn't just about meeting targets—it's about sustainable performance, team satisfaction, and continuous growth. The best teams deliver exceptional results while building capacity for even greater future achievements.`,
        featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        category: "Leadership",
        tags: ["team building", "leadership", "management", "performance"],
        isPublished: "published",
        publishedAt: new Date("2024-01-10"),
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-10"),
      },
      {
        id: randomUUID(),
        title: "Innovation in Problem-Solving",
        slug: "innovation-in-problem-solving",
        excerpt: "Discover creative approaches to tackle complex challenges and turn obstacles into opportunities for breakthrough solutions.",
        content: `Innovation isn't just about creating something entirely new—it's often about finding better ways to solve existing problems. The most impactful innovations frequently come from looking at familiar challenges through fresh perspectives.

## The Innovation Mindset

Innovation begins with mindset. It requires curiosity, courage to challenge assumptions, and willingness to experiment. Most importantly, it demands that we view problems not as roadblocks, but as opportunities for creative solutions.

## Structured Creativity

While innovation may seem spontaneous, it often follows structured processes:

### Problem Definition
Before jumping to solutions, successful innovators spend time clearly defining the problem. What are we really trying to solve? Who does it affect? What constraints do we need to work within?

### Divergent Thinking
Generate as many potential solutions as possible without judgment. The goal is quantity and variety—evaluation comes later.

### Convergent Analysis
Systematically evaluate potential solutions against criteria like feasibility, impact, and resource requirements.

### Rapid Prototyping
Test ideas quickly and cheaply. Fail fast and learn faster.

## Case Study: Organizational Transformation

Recently, I worked with an organization facing declining efficiency and employee engagement. Traditional approaches weren't working, so we took an innovative approach:

Instead of top-down directives, we created cross-functional innovation teams. Each team was given autonomy to identify problems in their area and propose solutions. The results were remarkable—not just in terms of efficiency improvements, but in employee engagement and ownership.

## The Human Element

Technology enables innovation, but people drive it. The most innovative solutions often come from diverse teams that bring different perspectives, experiences, and ways of thinking to challenges.

## Moving Forward

Innovation isn't a destination—it's a journey. Organizations and individuals who embrace this mindset, who see every challenge as an opportunity to innovate, will be the ones who thrive in an uncertain future.`,
        featuredImage: "https://images.unsplash.com/photo-1553028826-f4804151e0d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        category: "Innovation",
        tags: ["innovation", "problem solving", "creativity", "strategy"],
        isPublished: "published",
        publishedAt: new Date("2024-01-05"),
        createdAt: new Date("2024-01-05"),
        updatedAt: new Date("2024-01-05"),
      }
    ];

    samplePosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id,
      createdAt: new Date()
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const now = new Date();
    const blogPost: BlogPost = { 
      ...insertBlogPost, 
      id,
      featuredImage: insertBlogPost.featuredImage || null,
      tags: insertBlogPost.tags || null,
      publishedAt: insertBlogPost.isPublished === "published" ? now : null,
      createdAt: now,
      updatedAt: now
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async updateBlogPost(id: string, updateBlogPost: UpdateBlogPost): Promise<BlogPost | undefined> {
    const existingPost = this.blogPosts.get(id);
    if (!existingPost) return undefined;

    const updatedPost: BlogPost = {
      ...existingPost,
      ...updateBlogPost,
      publishedAt: updateBlogPost.isPublished === "published" && !existingPost.publishedAt ? new Date() : existingPost.publishedAt,
      updatedAt: new Date()
    };
    
    this.blogPosts.set(id, updatedPost);
    return updatedPost;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    return this.blogPosts.delete(id);
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async getAllBlogPosts(onlyPublished = false): Promise<BlogPost[]> {
    const posts = Array.from(this.blogPosts.values());
    const filteredPosts = onlyPublished 
      ? posts.filter(post => post.isPublished === "published")
      : posts;
    
    return filteredPosts.sort((a, b) => {
      const aDate = a.publishedAt || a.createdAt;
      const bDate = b.publishedAt || b.createdAt;
      return bDate.getTime() - aDate.getTime();
    });
  }

  async getBlogPostsByCategory(category: string, onlyPublished = false): Promise<BlogPost[]> {
    const allPosts = await this.getAllBlogPosts(onlyPublished);
    return allPosts.filter(post => post.category.toLowerCase() === category.toLowerCase());
  }
}

export const storage = new MemStorage();
