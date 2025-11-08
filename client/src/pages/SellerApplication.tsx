import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import CartSheet from "@/components/CartSheet";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Building2, Phone, Package, FileCheck, TrendingUp, Send, CheckCircle2 } from "lucide-react";
import { sellerApplicationFormSchema, type SellerApplicationForm } from "@shared/schema";
import { useCart } from "@/contexts/CartContext";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry",
  "Chandigarh", "Dadra and Nagar Haveli", "Daman and Diu", "Lakshadweep", "Andaman and Nicobar Islands"
];

export default function SellerApplication() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { items, updateQuantity, removeItem } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [cartSheetOpen, setCartSheetOpen] = useState(false);

  const form = useForm<SellerApplicationForm>({
    resolver: zodResolver(sellerApplicationFormSchema),
    defaultValues: {
      businessName: '',
      legalEntityType: '',
      businessType: '',
      gstNumber: '',
      gstStatus: '',
      panNumber: '',
      yearsInOperation: '',
      annualTurnover: '',
      employeeCount: '',
      brandAuthorization: '',
      authorizedBrands: '',
      contactName: '',
      contactRole: '',
      email: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      websiteUrl: '',
      laptopSpecialization: '',
      monthlyVolume: '',
      fulfillmentModel: '',
      averageDeliveryTime: '',
      returnPolicy: '',
      bankAccountNumber: '',
      bankName: '',
      ifscCode: '',
      accountHolderName: '',
      accountType: '',
      upiId: '',
      previousMarketplaceExperience: '',
      marketplacesUsed: '',
      businessDescription: '',
      competitiveAdvantage: '',
      agreeToTerms: false,
      agreeToDataProcessing: false,
    },
  });

  const onSubmit = (data: SellerApplicationForm) => {
    console.log('Seller application data:', data);
    setSubmittedEmail(data.email);
    toast({
      title: 'Application Submitted Successfully!',
      description: 'We will review your seller application within 24-48 hours and contact you via email.',
    });
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <>
        <Header
          onLoginClick={() => {
            setAuthMode("login");
            setAuthModalOpen(true);
          }}
          onRegisterClick={() => {
            setAuthMode("register");
            setAuthModalOpen(true);
          }}
          onProfileClick={() => setLocation("/profile")}
          onSellerClick={() => setLocation("/seller-application")}
          onCartClick={() => setCartSheetOpen(true)}
          onSearch={() => {}}
          cartItemCount={items.length}
          searchSuggestions={[]}
        />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20 pt-32">
        <div className="max-w-2xl mx-auto px-6">
          <Card className="text-center border-4 border-primary rounded-2xl shadow-lg">
            <CardHeader className="space-y-6 py-12">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-16 h-16 text-primary" />
                </div>
              </div>
              <div className="space-y-3">
                <CardTitle className="text-4xl font-bold">Application Submitted!</CardTitle>
                <CardDescription className="text-lg">
                  Thank you for your interest in becoming a seller on Vibeazon.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pb-12">
              <p className="text-base text-muted-foreground leading-relaxed">
                Our team will carefully review your application within the next 24-48 hours. 
                You'll receive an email at <span className="font-semibold text-foreground">{submittedEmail}</span> with 
                the next steps.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => window.location.href = '/'}
                  className="rounded-xl px-8"
                  data-testid="button-go-home"
                >
                  Go to Home
                </Button>
                <Button 
                  size="lg"
                  onClick={() => window.close()}
                  className="rounded-xl px-8"
                  data-testid="button-close-tab"
                >
                  Close Tab
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        </div>

        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode={authMode}
        />

        <CartSheet
          isOpen={cartSheetOpen}
          onClose={() => setCartSheetOpen(false)}
          items={items}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onCheckout={() => setLocation("/checkout")}
        />
      </>
    );
  }

  return (
    <>
      <Header
        onLoginClick={() => {
          setAuthMode("login");
          setAuthModalOpen(true);
        }}
        onRegisterClick={() => {
          setAuthMode("register");
          setAuthModalOpen(true);
        }}
        onProfileClick={() => setLocation("/profile")}
        onSellerClick={() => setLocation("/seller-application")}
        onCartClick={() => setCartSheetOpen(true)}
        onSearch={() => {}}
        cartItemCount={items.length}
        searchSuggestions={[]}
      />
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 pt-32">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-6 py-8">
          <h1 className="text-6xl font-bold text-foreground" data-testid="text-page-title">
            Become a Seller
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join Vibeazon and reach thousands of customers across India. 
            Fill out the application below to get started!
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Business Identity */}
            <Card className="border-4 border-primary/20 rounded-2xl shadow-md hover:shadow-lg transition-shadow" data-testid="card-business">
              <CardHeader className="border-b-4 border-primary/10 bg-primary/5 rounded-t-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl font-bold">Business Identity</CardTitle>
                    <CardDescription className="text-base">Legal and registration details</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="businessName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Business/Company Name *</FormLabel>
                          <FormControl>
                            <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-business-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="legalEntityType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Legal Entity Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-entity-type">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="sole_proprietorship">Sole Proprietorship</SelectItem>
                            <SelectItem value="partnership">Partnership Firm</SelectItem>
                            <SelectItem value="llp">Limited Liability Partnership (LLP)</SelectItem>
                            <SelectItem value="private_limited">Private Limited Company</SelectItem>
                            <SelectItem value="public_limited">Public Limited Company</SelectItem>
                            <SelectItem value="one_person_company">One Person Company (OPC)</SelectItem>
                            <SelectItem value="trust">Trust</SelectItem>
                            <SelectItem value="society">Society</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="businessType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Business Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-business-type">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="manufacturer">Manufacturer</SelectItem>
                            <SelectItem value="wholesaler">Wholesaler</SelectItem>
                            <SelectItem value="distributor">Distributor</SelectItem>
                            <SelectItem value="retailer">Retailer</SelectItem>
                            <SelectItem value="importer">Importer</SelectItem>
                            <SelectItem value="trader">Trader</SelectItem>
                            <SelectItem value="reseller">Authorized Reseller</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="gstNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">GST Number</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="22AAAAA0000A1Z5" className="h-12 rounded-xl border-2 text-base" data-testid="input-gst" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="gstStatus"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">GST Status *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-gst-status">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="registered">GST Registered</SelectItem>
                            <SelectItem value="under_application">Under Application</SelectItem>
                            <SelectItem value="exempted">GST Exempted</SelectItem>
                            <SelectItem value="composition">Composition Scheme</SelectItem>
                            <SelectItem value="not_applicable">Not Applicable</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="panNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">PAN Number</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="ABCDE1234F" className="h-12 rounded-xl border-2 text-base" data-testid="input-pan" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="yearsInOperation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Years in Operation *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-years-operation">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="less_than_1">Less than 1 year</SelectItem>
                            <SelectItem value="1-2">1-2 years</SelectItem>
                            <SelectItem value="3-5">3-5 years</SelectItem>
                            <SelectItem value="6-10">6-10 years</SelectItem>
                            <SelectItem value="11-20">11-20 years</SelectItem>
                            <SelectItem value="20+">20+ years</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="annualTurnover"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Annual Turnover *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-turnover">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="less_than_5L">Less than ₹5 Lakhs</SelectItem>
                            <SelectItem value="5L-20L">₹5-20 Lakhs</SelectItem>
                            <SelectItem value="20L-1Cr">₹20 Lakhs - ₹1 Crore</SelectItem>
                            <SelectItem value="1Cr-5Cr">₹1-5 Crores</SelectItem>
                            <SelectItem value="5Cr-10Cr">₹5-10 Crores</SelectItem>
                            <SelectItem value="10Cr-50Cr">₹10-50 Crores</SelectItem>
                            <SelectItem value="50Cr+">₹50 Crores+</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="employeeCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Employee Count *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-employees">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1-5">1-5 employees</SelectItem>
                            <SelectItem value="6-20">6-20 employees</SelectItem>
                            <SelectItem value="21-50">21-50 employees</SelectItem>
                            <SelectItem value="51-100">51-100 employees</SelectItem>
                            <SelectItem value="101-500">101-500 employees</SelectItem>
                            <SelectItem value="500+">500+ employees</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="brandAuthorization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Brand Authorization Status *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-brand-auth">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="authorized_reseller">Authorized Reseller</SelectItem>
                            <SelectItem value="official_distributor">Official Distributor</SelectItem>
                            <SelectItem value="brand_partner">Brand Partner</SelectItem>
                            <SelectItem value="multi_brand_retailer">Multi-brand Retailer</SelectItem>
                            <SelectItem value="no_authorization">No Authorization</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="authorizedBrands"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Authorized Brands (if any)</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Dell, HP, Lenovo, ASUS" className="h-12 rounded-xl border-2 text-base" data-testid="input-authorized-brands" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact & Operations */}
            <Card className="border-4 border-accent/20 rounded-2xl shadow-md hover:shadow-lg transition-shadow" data-testid="card-contact">
              <CardHeader className="border-b-4 border-accent/10 bg-accent/5 rounded-t-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center">
                    <Phone className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl font-bold">Contact & Operations</CardTitle>
                    <CardDescription className="text-base">Communication and infrastructure</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Primary Contact Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-contact-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactRole"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Contact Role/Designation *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-contact-role">
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="owner">Owner</SelectItem>
                            <SelectItem value="director">Director</SelectItem>
                            <SelectItem value="partner">Partner</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="ceo">CEO</SelectItem>
                            <SelectItem value="sales_head">Sales Head</SelectItem>
                            <SelectItem value="operations_head">Operations Head</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Primary Email *</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" className="h-12 rounded-xl border-2 text-base" data-testid="input-seller-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Primary Phone *</FormLabel>
                        <FormControl>
                          <Input {...field} type="tel" placeholder="+91 98765 43210" className="h-12 rounded-xl border-2 text-base" data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="addressLine1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Business Address Line 1 *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Building/Street" className="h-12 rounded-xl border-2 text-base" data-testid="input-address1" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="addressLine2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Business Address Line 2</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Area/Landmark" className="h-12 rounded-xl border-2 text-base" data-testid="input-address2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">City *</FormLabel>
                        <FormControl>
                          <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-city" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">State *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-state">
                              <SelectValue placeholder="Select state" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {INDIAN_STATES.map(state => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pincode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">PIN Code *</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="400001" className="h-12 rounded-xl border-2 text-base" data-testid="input-pincode" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="websiteUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Website URL</FormLabel>
                        <FormControl>
                          <Input {...field} type="url" placeholder="https://www.example.com" className="h-12 rounded-xl border-2 text-base" data-testid="input-website" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Product & Logistics */}
            <Card className="border-4 border-primary/20 rounded-2xl shadow-md hover:shadow-lg transition-shadow" data-testid="card-product">
              <CardHeader className="border-b-4 border-primary/10 bg-primary/5 rounded-t-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                    <Package className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl font-bold">Product & Logistics</CardTitle>
                    <CardDescription className="text-base">Inventory and fulfillment</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="laptopSpecialization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Laptop Specialization *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-specialization">
                              <SelectValue placeholder="Select specialization" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="gaming">Gaming Laptops</SelectItem>
                            <SelectItem value="business">Business Laptops</SelectItem>
                            <SelectItem value="student">Student Laptops</SelectItem>
                            <SelectItem value="creative">Creative/Design Laptops</SelectItem>
                            <SelectItem value="ultrabook">Ultrabooks</SelectItem>
                            <SelectItem value="workstation">Workstations</SelectItem>
                            <SelectItem value="all">All Categories</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="monthlyVolume"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Monthly Sales Volume *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-volume">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1-10">1-10 units</SelectItem>
                            <SelectItem value="11-50">11-50 units</SelectItem>
                            <SelectItem value="51-100">51-100 units</SelectItem>
                            <SelectItem value="101-500">101-500 units</SelectItem>
                            <SelectItem value="500+">500+ units</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fulfillmentModel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Fulfillment Model *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-fulfillment">
                              <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="self">Self Fulfillment</SelectItem>
                            <SelectItem value="marketplace">Marketplace Fulfillment</SelectItem>
                            <SelectItem value="hybrid">Hybrid Model</SelectItem>
                            <SelectItem value="dropship">Dropshipping</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="averageDeliveryTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Average Delivery Time *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-delivery-time">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1-2">1-2 days</SelectItem>
                            <SelectItem value="3-5">3-5 days</SelectItem>
                            <SelectItem value="5-7">5-7 days</SelectItem>
                            <SelectItem value="7-10">7-10 days</SelectItem>
                            <SelectItem value="10+">10+ days</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="returnPolicy"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Return Policy Details *</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Describe your return policy..." className="min-h-24 rounded-xl border-2 text-base" data-testid="textarea-return-policy" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compliance & Banking */}
            <Card className="border-4 border-accent/20 rounded-2xl shadow-md hover:shadow-lg transition-shadow" data-testid="card-banking">
              <CardHeader className="border-b-4 border-accent/10 bg-accent/5 rounded-t-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center">
                    <FileCheck className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl font-bold">Compliance & Banking</CardTitle>
                    <CardDescription className="text-base">Financial and legal compliance</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="bankAccountNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Bank Account Number *</FormLabel>
                        <FormControl>
                          <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-account-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="ifscCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">IFSC Code *</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="SBIN0001234" className="h-12 rounded-xl border-2 text-base" data-testid="input-ifsc" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="bankName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Bank Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-bank-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="accountHolderName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Account Holder Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="h-12 rounded-xl border-2 text-base" data-testid="input-account-holder" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="accountType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Account Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-account-type">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="current">Current Account</SelectItem>
                            <SelectItem value="savings">Savings Account</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="upiId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">UPI ID</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="merchant@upi" className="h-12 rounded-xl border-2 text-base" data-testid="input-upi" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Performance & Details */}
            <Card className="border-4 border-primary/20 rounded-2xl shadow-md hover:shadow-lg transition-shadow" data-testid="card-performance">
              <CardHeader className="border-b-4 border-primary/10 bg-primary/5 rounded-t-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl font-bold">Performance & Details</CardTitle>
                    <CardDescription className="text-base">Experience and capabilities</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="previousMarketplaceExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Previous Marketplace Experience *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-experience">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="yes">Yes</SelectItem>
                            <SelectItem value="no">No</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="marketplacesUsed"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Marketplaces Used (if any)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="e.g., Amazon, Flipkart" className="h-12 rounded-xl border-2 text-base" data-testid="input-marketplaces" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="businessDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Business Description *</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Tell us about your business..." className="min-h-32 rounded-xl border-2 text-base" data-testid="textarea-description" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="competitiveAdvantage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">What makes you stand out? *</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Describe your competitive advantage..." className="min-h-24 rounded-xl border-2 text-base" data-testid="textarea-advantage" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Terms and Submit */}
            <Card className="border-4 border-primary rounded-2xl shadow-lg">
              <CardContent className="p-8 space-y-8">
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="agreeToTerms"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-4 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1 rounded-lg h-6 w-6 border-2"
                            data-testid="checkbox-terms"
                          />
                        </FormControl>
                        <div className="space-y-1 flex-1">
                          <FormLabel className="text-base leading-relaxed cursor-pointer">
                            I agree to the <span className="font-bold text-primary">Terms and Conditions</span> of TechLaptop Store seller program
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="agreeToDataProcessing"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-4 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1 rounded-lg h-6 w-6 border-2"
                            data-testid="checkbox-data"
                          />
                        </FormControl>
                        <div className="space-y-1 flex-1">
                          <FormLabel className="text-base leading-relaxed cursor-pointer">
                            I consent to the processing of my business data for verification and onboarding purposes
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg font-bold rounded-xl"
                  data-testid="button-submit"
                  disabled={form.formState.isSubmitting}
                >
                  <Send className="w-5 h-5 mr-3" />
                  {form.formState.isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              </CardContent>
            </Card>
          </form>
        </Form>
      </div>
    </div>

    <AuthModal
      isOpen={authModalOpen}
      onClose={() => setAuthModalOpen(false)}
      initialMode={authMode}
    />

    <CartSheet
      isOpen={cartSheetOpen}
      onClose={() => setCartSheetOpen(false)}
      items={items}
      onUpdateQuantity={updateQuantity}
      onRemoveItem={removeItem}
      onCheckout={() => setLocation("/checkout")}
    />
    </>
  );
}
