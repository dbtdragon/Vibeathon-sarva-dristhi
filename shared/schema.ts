import { sql } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  text,
  varchar,
  integer,
  decimal,
  timestamp
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table - required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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
  
  // Step 1: Business Identity (Enhanced)
  businessName: text("business_name").notNull(),
  legalEntityType: text("legal_entity_type").notNull(),
  businessType: text("business_type").notNull(),
  cinLlpin: text("cin_llpin"),
  registrationNumber: text("registration_number"),
  gstNumber: text("gst_number"),
  gstStatus: text("gst_status").notNull(),
  panNumber: text("pan_number"),
  tanNumber: text("tan_number"),
  iecCode: text("iec_code"),
  yearsInOperation: text("years_in_operation").notNull(),
  annualTurnover: text("annual_turnover").notNull(),
  employeeCount: text("employee_count").notNull(),
  brandAuthorization: text("brand_authorization").notNull(),
  authorizedBrands: text("authorized_brands"),
  shopEstablishmentNumber: text("shop_establishment_number"),
  udyamRegistration: text("udyam_registration"),
  
  // Step 2: Contact & Operations (Enhanced)
  contactName: text("contact_name").notNull(),
  contactRole: text("contact_role").notNull(),
  email: text("email").notNull(),
  alternateEmail: text("alternate_email"),
  phone: text("phone").notNull(),
  alternatePhone: text("alternate_phone"),
  whatsappNumber: text("whatsapp_number"),
  addressLine1: text("address_line1").notNull(),
  addressLine2: text("address_line2"),
  city: text("city").notNull(),
  state: text("state").notNull(),
  pincode: text("pincode").notNull(),
  operatingStates: text("operating_states").notNull(),
  warehouseCount: text("warehouse_count").notNull(),
  warehouseLocations: text("warehouse_locations"),
  businessHours: text("business_hours").notNull(),
  customerSupportLanguages: text("customer_support_languages").notNull(),
  preferredCommunication: text("preferred_communication").notNull(),
  websiteUrl: text("website_url"),
  
  // Step 3: Product & Logistics (Enhanced)
  productCategories: text("product_categories").notNull(),
  laptopSpecialization: text("laptop_specialization").notNull(),
  brandsFocus: text("brands_focus").notNull(),
  averageSellingPrice: text("average_selling_price").notNull(),
  monthlyVolume: text("monthly_volume").notNull(),
  inventorySource: text("inventory_source").notNull(),
  fulfillmentModel: text("fulfillment_model").notNull(),
  courierPartners: text("courier_partners"),
  packagingStandards: text("packaging_standards").notNull(),
  shippingRegions: text("shipping_regions").notNull(),
  averageDeliveryTime: text("average_delivery_time").notNull(),
  returnPolicy: text("return_policy").notNull(),
  replacementPolicy: text("replacement_policy").notNull(),
  warrantyHandling: text("warranty_handling").notNull(),
  warrantyPeriod: text("warranty_period").notNull(),
  codAvailable: text("cod_available").notNull(),
  transitInsurance: text("transit_insurance").notNull(),
  
  // Step 4: Compliance & Banking (Enhanced)
  bankAccountNumber: text("bank_account_number").notNull(),
  bankName: text("bank_name").notNull(),
  bankBranch: text("bank_branch").notNull(),
  ifscCode: text("ifsc_code").notNull(),
  accountType: text("account_type").notNull(),
  accountHolderName: text("account_holder_name").notNull(),
  upiId: text("upi_id"),
  cancelledCheque: text("cancelled_cheque").notNull(),
  msmeCertificate: text("msme_certificate").notNull(),
  sezStatus: text("sez_status").notNull(),
  importExportCode: text("import_export_code"),
  fssaiLicense: text("fssai_license"),
  iso9001: text("iso9001").notNull(),
  otherCertifications: text("other_certifications"),
  taxFilingFrequency: text("tax_filing_frequency").notNull(),
  tdsExemption: text("tds_exemption").notNull(),
  paymentPreference: text("payment_preference").notNull(),
  
  // Step 5: Business Performance & Additional Info
  previousMarketplaceExperience: text("previous_marketplace_experience").notNull(),
  marketplacesUsed: text("marketplaces_used"),
  averageMonthlyGmv: text("average_monthly_gmv"),
  customerRating: text("customer_rating"),
  returnRate: text("return_rate").notNull(),
  cancellationRate: text("cancellation_rate").notNull(),
  disputeResolution: text("dispute_resolution").notNull(),
  additionalServices: text("additional_services").notNull(),
  bulkOrderCapability: text("bulk_order_capability").notNull(),
  customizationOffered: text("customization_offered").notNull(),
  technicalSupportOffered: text("technical_support_offered").notNull(),
  installationServiceOffered: text("installation_service_offered").notNull(),
  businessDescription: text("business_description").notNull(),
  marketingPlan: text("marketing_plan"),
  competitiveAdvantage: text("competitive_advantage"),
  referenceName1: text("reference_name_1"),
  referenceContact1: text("reference_contact_1"),
  referenceName2: text("reference_name_2"),
  referenceContact2: text("reference_contact_2"),
  howDidYouHear: text("how_did_you_hear").notNull(),
  agreeToTerms: integer("agree_to_terms").notNull(),
  agreeToDataProcessing: integer("agree_to_data_processing").notNull(),
});

// Zod schemas
export const upsertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertSellerApplicationSchema = createInsertSchema(sellerApplications).omit({
  id: true,
});

export const sellerApplicationFormSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  legalEntityType: z.string().min(1, "Please select legal entity type"),
  businessType: z.string().min(1, "Please select business type"),
  gstNumber: z.string().optional(),
  gstStatus: z.string().min(1, "Please select GST status"),
  panNumber: z.string().optional(),
  yearsInOperation: z.string().min(1, "Please select years in operation"),
  annualTurnover: z.string().min(1, "Please select annual turnover"),
  employeeCount: z.string().min(1, "Please select employee count"),
  brandAuthorization: z.string().min(1, "Please select brand authorization status"),
  authorizedBrands: z.string().optional(),
  
  contactName: z.string().min(2, "Contact name is required"),
  contactRole: z.string().min(1, "Please select contact role"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  addressLine1: z.string().min(5, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(1, "Please select state"),
  pincode: z.string().regex(/^\d{6}$/, "Please enter a valid 6-digit PIN code"),
  websiteUrl: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  
  laptopSpecialization: z.string().min(1, "Please select laptop specialization"),
  monthlyVolume: z.string().min(1, "Please select monthly volume"),
  fulfillmentModel: z.string().min(1, "Please select fulfillment model"),
  averageDeliveryTime: z.string().min(1, "Please select average delivery time"),
  returnPolicy: z.string().min(10, "Please describe your return policy"),
  
  bankAccountNumber: z.string().min(8, "Please enter bank account number"),
  bankName: z.string().min(2, "Bank name is required"),
  ifscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Please enter a valid IFSC code"),
  accountHolderName: z.string().min(2, "Account holder name is required"),
  accountType: z.string().min(1, "Please select account type"),
  upiId: z.string().optional(),
  
  previousMarketplaceExperience: z.string().min(1, "Please select your experience"),
  marketplacesUsed: z.string().optional(),
  businessDescription: z.string().min(20, "Please provide a detailed business description"),
  competitiveAdvantage: z.string().min(10, "Please describe your competitive advantage"),
  
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms"),
  agreeToDataProcessing: z.boolean().refine(val => val === true, "You must agree to data processing"),
});

// Type exports
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type InsertSellerApplication = z.infer<typeof insertSellerApplicationSchema>;
export type SellerApplication = typeof sellerApplications.$inferSelect;
export type SellerApplicationForm = z.infer<typeof sellerApplicationFormSchema>;
