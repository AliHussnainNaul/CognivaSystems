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

export const storage = new DatabaseStorage();
