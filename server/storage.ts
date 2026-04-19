import { users, contacts, testimonials, blogPosts, caseStudies, type User, type InsertUser, type Contact, type ContactFormData, type Testimonial, type TestimonialFormData, type BlogPost, type BlogPostFormData, type CaseStudy, type CaseStudyFormData } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: ContactFormData): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  createTestimonial(testimonial: TestimonialFormData): Promise<Testimonial>;
  getTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  createBlogPost(blogPost: BlogPostFormData): Promise<BlogPost>;
  getBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createCaseStudy(caseStudy: CaseStudyFormData): Promise<CaseStudy>;
  getCaseStudies(): Promise<CaseStudy[]>;
  getPublishedCaseStudies(): Promise<CaseStudy[]>;
  getFeaturedCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContact(contactData: ContactFormData): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values({
        name: contactData.name,
        email: contactData.email,
        firmName: contactData.firmName,
        countryCity: contactData.countryCity,
        role: contactData.role,
        firmSize: contactData.firmSize,
        practiceArea: contactData.practiceArea,
        helpNeeded: contactData.helpNeeded,
        urgency: contactData.urgency,
        currentTools: contactData.currentTools || [],
        workflowDescription: contactData.workflowDescription
      })
      .returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db
      .select()
      .from(contacts)
      .orderBy(desc(contacts.createdAt));
  }

  async createTestimonial(testimonialData: TestimonialFormData): Promise<Testimonial> {
    const [testimonial] = await db
      .insert(testimonials)
      .values(testimonialData)
      .returning();
    return testimonial;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return await db
      .select()
      .from(testimonials)
      .orderBy(desc(testimonials.createdAt));
  }

  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.featured, true))
      .orderBy(desc(testimonials.createdAt))
      .limit(6);
  }

  async createBlogPost(blogPostData: BlogPostFormData): Promise<BlogPost> {
    const [blogPost] = await db
      .insert(blogPosts)
      .values({
        ...blogPostData,
        updatedAt: new Date()
      })
      .returning();
    return blogPost;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return await db
      .select()
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt));
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt));
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.featured, true))
      .orderBy(desc(blogPosts.createdAt))
      .limit(3);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [blogPost] = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.slug, slug));
    return blogPost || undefined;
  }

  async createCaseStudy(caseStudyData: CaseStudyFormData): Promise<CaseStudy> {
    const [caseStudy] = await db
      .insert(caseStudies)
      .values({
        ...caseStudyData,
        updatedAt: new Date()
      })
      .returning();
    return caseStudy;
  }

  async getCaseStudies(): Promise<CaseStudy[]> {
    return await db
      .select()
      .from(caseStudies)
      .orderBy(desc(caseStudies.createdAt));
  }

  async getPublishedCaseStudies(): Promise<CaseStudy[]> {
    return await db
      .select()
      .from(caseStudies)
      .where(eq(caseStudies.published, true))
      .orderBy(desc(caseStudies.createdAt));
  }

  async getFeaturedCaseStudies(): Promise<CaseStudy[]> {
    return await db
      .select()
      .from(caseStudies)
      .where(eq(caseStudies.featured, true))
      .orderBy(desc(caseStudies.createdAt))
      .limit(3);
  }

  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
    const [caseStudy] = await db
      .select()
      .from(caseStudies)
      .where(eq(caseStudies.slug, slug));
    return caseStudy || undefined;
  }
}

class MemStorage implements IStorage {
  private users: User[] = [];
  private contacts: Contact[] = [];
  private testimonials: Testimonial[] = [];
  private blogPosts: BlogPost[] = [];
  private caseStudies: CaseStudy[] = [];
  private nextId = 1;

  async getUser(id: string) { return this.users.find(u => u.id === id); }
  async getUserByUsername(username: string) { return this.users.find(u => u.username === username); }
  async createUser(user: InsertUser): Promise<User> {
    const u = { ...user, id: String(this.nextId++) } as User;
    this.users.push(u);
    return u;
  }
  async createContact(data: ContactFormData): Promise<Contact> {
    const c = { ...data, id: this.nextId++, currentTools: data.currentTools || [], createdAt: new Date() } as Contact;
    this.contacts.push(c);
    return c;
  }
  async getContacts() { return this.contacts; }
  async createTestimonial(data: TestimonialFormData): Promise<Testimonial> {
    const t = { ...data, id: this.nextId++, createdAt: new Date() } as Testimonial;
    this.testimonials.push(t);
    return t;
  }
  async getTestimonials() { return this.testimonials; }
  async getFeaturedTestimonials() { return this.testimonials.filter(t => t.featured).slice(0, 6); }
  async createBlogPost(data: BlogPostFormData): Promise<BlogPost> {
    const b = { ...data, id: this.nextId++, createdAt: new Date(), updatedAt: new Date() } as BlogPost;
    this.blogPosts.push(b);
    return b;
  }
  async getBlogPosts() { return this.blogPosts; }
  async getPublishedBlogPosts() { return this.blogPosts.filter(b => b.published); }
  async getFeaturedBlogPosts() { return this.blogPosts.filter(b => b.featured).slice(0, 3); }
  async getBlogPostBySlug(slug: string) { return this.blogPosts.find(b => b.slug === slug); }
  async createCaseStudy(data: CaseStudyFormData): Promise<CaseStudy> {
    const c = { ...data, id: this.nextId++, createdAt: new Date(), updatedAt: new Date() } as CaseStudy;
    this.caseStudies.push(c);
    return c;
  }
  async getCaseStudies() { return this.caseStudies; }
  async getPublishedCaseStudies() { return this.caseStudies.filter(c => c.published); }
  async getFeaturedCaseStudies() { return this.caseStudies.filter(c => c.featured).slice(0, 3); }
  async getCaseStudyBySlug(slug: string) { return this.caseStudies.find(c => c.slug === slug); }
}

export const storage: IStorage = process.env.DATABASE_URL
  ? new DatabaseStorage()
  : new MemStorage();
