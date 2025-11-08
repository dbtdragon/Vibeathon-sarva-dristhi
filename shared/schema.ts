import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  isSeller: integer("is_seller").notNull().default(0),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  brand: text("brand").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  processor: text("processor").notNull(),
  ram: text("ram").notNull(),
  storage: text("storage").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(), // Stored in USD, displayed in INR
  image: text("image").notNull(),
});

export const sellerApplications = pgTable("seller_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Business Identity
  businessName: text("business_name").notNull(),
  legalEntityType: text("legal_entity_type").notNull(),
  registrationNumber: text("registration_number"),
  gstNumber: text("gst_number"),
  panNumber: text("pan_number"),
  yearsInOperation: integer("years_in_operation").notNull(),
  
  // Contact & Operations
  contactName: text("contact_name").notNull(),
  contactRole: text("contact_role").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  whatsappNumber: text("whatsapp_number"),
  addressLine1: text("address_line1").notNull(),
  addressLine2: text("address_line2"),
  city: text("city").notNull(),
  state: text("state").notNull(),
  pincode: text("pincode").notNull(),
  operatingStates: text("operating_states").notNull(),
  preferredCommunication: text("preferred_communication").notNull(),
  
  // Product & Logistics
  productCategories: text("product_categories").notNull(),
  monthlyVolume: text("monthly_volume").notNull(),
  fulfillmentModel: text("fulfillment_model").notNull(),
  courierPartners: text("courier_partners"),
  returnPolicy: text("return_policy").notNull(),
  warrantyHandling: text("warranty_handling").notNull(),
  paymentPreference: text("payment_preference").notNull(),
  
  // Compliance & Docs
  bankAccountNumber: text("bank_account_number").notNull(),
  ifscCode: text("ifsc_code").notNull(),
  upiId: text("upi_id"),
  msmeCertificate: integer("msme_certificate").notNull(),
  certifications: text("certifications"),
  businessDescription: text("business_description").notNull(),
  agreeToTerms: integer("agree_to_terms").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertSellerApplicationSchema = createInsertSchema(sellerApplications).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type InsertSellerApplication = z.infer<typeof insertSellerApplicationSchema>;
export type SellerApplication = typeof sellerApplications.$inferSelect;
