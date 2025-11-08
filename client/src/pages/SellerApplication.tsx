import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, Phone, Package, FileCheck, TrendingUp, Send, CheckCircle2 } from "lucide-react";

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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    // Business Identity
    businessName: '', legalEntityType: '', businessType: '', cinLlpin: '',
    registrationNumber: '', gstNumber: '', gstStatus: '', panNumber: '',
    tanNumber: '', iecCode: '', yearsInOperation: '', annualTurnover: '',
    employeeCount: '', brandAuthorization: '', authorizedBrands: '',
    shopEstablishmentNumber: '', udyamRegistration: '',
    
    // Contact & Operations
    contactName: '', contactRole: '', email: '', alternateEmail: '',
    phone: '', alternatePhone: '', whatsappNumber: '', addressLine1: '',
    addressLine2: '', city: '', state: '', pincode: '', operatingStates: '',
    warehouseCount: '', warehouseLocations: '', businessHours: '',
    customerSupportLanguages: '', preferredCommunication: '', websiteUrl: '',
    
    // Product & Logistics
    productCategories: '', laptopSpecialization: '', brandsFocus: '',
    averageSellingPrice: '', monthlyVolume: '', inventorySource: '',
    fulfillmentModel: '', courierPartners: '', packagingStandards: '',
    shippingRegions: '', averageDeliveryTime: '', returnPolicy: '',
    replacementPolicy: '', warrantyHandling: '', warrantyPeriod: '',
    codAvailable: '', transitInsurance: '',
    
    // Compliance & Banking
    bankAccountNumber: '', bankName: '', bankBranch: '', ifscCode: '',
    accountType: '', accountHolderName: '', upiId: '', cancelledCheque: '',
    msmeCertificate: '', sezStatus: '', importExportCode: '', fssaiLicense: '',
    iso9001: '', otherCertifications: '', taxFilingFrequency: '',
    tdsExemption: '', paymentPreference: '',
    
    // Performance & Details
    previousMarketplaceExperience: '', marketplacesUsed: '', averageMonthlyGmv: '',
    customerRating: '', returnRate: '', cancellationRate: '', disputeResolution: '',
    additionalServices: '', bulkOrderCapability: '', customizationOffered: '',
    technicalSupportOffered: '', installationServiceOffered: '',
    businessDescription: '', marketingPlan: '', competitiveAdvantage: '',
    referenceName1: '', referenceContact1: '', referenceName2: '',
    referenceContact2: '', howDidYouHear: '',
    agreeToTerms: false, agreeToDataProcessing: false,
  });

  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Seller application data:', formData);
    toast({
      title: 'Application Submitted Successfully!',
      description: 'We will review your seller application within 24-48 hours and contact you via email.',
    });
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20">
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
                  Thank you for your interest in becoming a seller on TechLaptop Store.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pb-12">
              <p className="text-base text-muted-foreground leading-relaxed">
                Our team will carefully review your application within the next 24-48 hours. 
                You'll receive an email at <span className="font-semibold text-foreground">{formData.email}</span> with 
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
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        {/* Hero Header */}
        <div className="text-center space-y-6 py-8">
          <h1 className="text-6xl font-bold text-foreground" data-testid="text-page-title">
            Become a Seller
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join TechLaptop Store and reach thousands of customers across India. 
            Fill out the application below to get started!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Business Identity */}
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
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="businessName" className="text-base font-semibold">Business/Company Name *</Label>
                  <Input
                    id="businessName"
                    required
                    value={formData.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-business-name"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="legalEntityType" className="text-base font-semibold">Legal Entity Type *</Label>
                  <Select value={formData.legalEntityType} onValueChange={(v) => updateField('legalEntityType', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-entity-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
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
                </div>
                <div className="space-y-3">
                  <Label htmlFor="businessType" className="text-base font-semibold">Business Type *</Label>
                  <Select value={formData.businessType} onValueChange={(v) => updateField('businessType', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-business-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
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
                </div>
                <div className="space-y-3">
                  <Label htmlFor="gstNumber" className="text-base font-semibold">GST Number</Label>
                  <Input
                    id="gstNumber"
                    placeholder="22AAAAA0000A1Z5"
                    value={formData.gstNumber}
                    onChange={(e) => updateField('gstNumber', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-gst"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="gstStatus" className="text-base font-semibold">GST Status *</Label>
                  <Select value={formData.gstStatus} onValueChange={(v) => updateField('gstStatus', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-gst-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="registered">GST Registered</SelectItem>
                      <SelectItem value="under_application">Under Application</SelectItem>
                      <SelectItem value="exempted">GST Exempted</SelectItem>
                      <SelectItem value="composition">Composition Scheme</SelectItem>
                      <SelectItem value="not_applicable">Not Applicable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="panNumber" className="text-base font-semibold">PAN Number</Label>
                  <Input
                    id="panNumber"
                    placeholder="ABCDE1234F"
                    value={formData.panNumber}
                    onChange={(e) => updateField('panNumber', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-pan"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="yearsInOperation" className="text-base font-semibold">Years in Operation *</Label>
                  <Select value={formData.yearsInOperation} onValueChange={(v) => updateField('yearsInOperation', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-years-operation">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="less_than_1">Less than 1 year</SelectItem>
                      <SelectItem value="1-2">1-2 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="6-10">6-10 years</SelectItem>
                      <SelectItem value="11-20">11-20 years</SelectItem>
                      <SelectItem value="20+">20+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="annualTurnover" className="text-base font-semibold">Annual Turnover *</Label>
                  <Select value={formData.annualTurnover} onValueChange={(v) => updateField('annualTurnover', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-turnover">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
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
                </div>
                <div className="space-y-3">
                  <Label htmlFor="employeeCount" className="text-base font-semibold">Employee Count *</Label>
                  <Select value={formData.employeeCount} onValueChange={(v) => updateField('employeeCount', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-employees">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 employees</SelectItem>
                      <SelectItem value="6-20">6-20 employees</SelectItem>
                      <SelectItem value="21-50">21-50 employees</SelectItem>
                      <SelectItem value="51-100">51-100 employees</SelectItem>
                      <SelectItem value="101-500">101-500 employees</SelectItem>
                      <SelectItem value="500+">500+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="brandAuthorization" className="text-base font-semibold">Brand Authorization Status *</Label>
                  <Select value={formData.brandAuthorization} onValueChange={(v) => updateField('brandAuthorization', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-brand-auth">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="authorized_reseller">Authorized Reseller</SelectItem>
                      <SelectItem value="official_distributor">Official Distributor</SelectItem>
                      <SelectItem value="brand_partner">Brand Partner</SelectItem>
                      <SelectItem value="multi_brand_retailer">Multi-brand Retailer</SelectItem>
                      <SelectItem value="no_authorization">No Authorization</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="authorizedBrands" className="text-base font-semibold">Authorized Brands (if any)</Label>
                  <Input
                    id="authorizedBrands"
                    placeholder="e.g., Dell, HP, Lenovo, ASUS"
                    value={formData.authorizedBrands}
                    onChange={(e) => updateField('authorizedBrands', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-authorized-brands"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Contact & Operations */}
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
                <div className="space-y-3">
                  <Label htmlFor="contactName" className="text-base font-semibold">Primary Contact Name *</Label>
                  <Input
                    id="contactName"
                    required
                    value={formData.contactName}
                    onChange={(e) => updateField('contactName', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-contact-name"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="contactRole" className="text-base font-semibold">Contact Role/Designation *</Label>
                  <Select value={formData.contactRole} onValueChange={(v) => updateField('contactRole', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-contact-role">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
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
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-base font-semibold">Primary Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-seller-email"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-base font-semibold">Primary Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-phone"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="addressLine1" className="text-base font-semibold">Business Address Line 1 *</Label>
                  <Input
                    id="addressLine1"
                    required
                    placeholder="Building/Street"
                    value={formData.addressLine1}
                    onChange={(e) => updateField('addressLine1', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-address1"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="addressLine2" className="text-base font-semibold">Business Address Line 2</Label>
                  <Input
                    id="addressLine2"
                    placeholder="Area/Landmark"
                    value={formData.addressLine2}
                    onChange={(e) => updateField('addressLine2', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-address2"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="city" className="text-base font-semibold">City *</Label>
                  <Input
                    id="city"
                    required
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-city"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="state" className="text-base font-semibold">State *</Label>
                  <Select value={formData.state} onValueChange={(v) => updateField('state', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-state">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="pincode" className="text-base font-semibold">PIN Code *</Label>
                  <Input
                    id="pincode"
                    placeholder="400001"
                    required
                    value={formData.pincode}
                    onChange={(e) => updateField('pincode', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-pincode"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="websiteUrl" className="text-base font-semibold">Website URL</Label>
                  <Input
                    id="websiteUrl"
                    type="url"
                    placeholder="https://www.example.com"
                    value={formData.websiteUrl}
                    onChange={(e) => updateField('websiteUrl', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-website"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Product & Logistics */}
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
                <div className="space-y-3">
                  <Label htmlFor="laptopSpecialization" className="text-base font-semibold">Laptop Specialization *</Label>
                  <Select value={formData.laptopSpecialization} onValueChange={(v) => updateField('laptopSpecialization', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-specialization">
                      <SelectValue placeholder="Select specialization" />
                    </SelectTrigger>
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
                </div>
                <div className="space-y-3">
                  <Label htmlFor="monthlyVolume" className="text-base font-semibold">Monthly Sales Volume *</Label>
                  <Select value={formData.monthlyVolume} onValueChange={(v) => updateField('monthlyVolume', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-volume">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 units</SelectItem>
                      <SelectItem value="11-50">11-50 units</SelectItem>
                      <SelectItem value="51-100">51-100 units</SelectItem>
                      <SelectItem value="101-500">101-500 units</SelectItem>
                      <SelectItem value="500+">500+ units</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="fulfillmentModel" className="text-base font-semibold">Fulfillment Model *</Label>
                  <Select value={formData.fulfillmentModel} onValueChange={(v) => updateField('fulfillmentModel', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-fulfillment">
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="self">Self Fulfillment</SelectItem>
                      <SelectItem value="marketplace">Marketplace Fulfillment</SelectItem>
                      <SelectItem value="hybrid">Hybrid Model</SelectItem>
                      <SelectItem value="dropship">Dropshipping</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="averageDeliveryTime" className="text-base font-semibold">Average Delivery Time *</Label>
                  <Select value={formData.averageDeliveryTime} onValueChange={(v) => updateField('averageDeliveryTime', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-delivery-time">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 days</SelectItem>
                      <SelectItem value="3-5">3-5 days</SelectItem>
                      <SelectItem value="5-7">5-7 days</SelectItem>
                      <SelectItem value="7-10">7-10 days</SelectItem>
                      <SelectItem value="10+">10+ days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="returnPolicy" className="text-base font-semibold">Return Policy Details *</Label>
                  <Textarea
                    id="returnPolicy"
                    required
                    placeholder="Describe your return policy..."
                    value={formData.returnPolicy}
                    onChange={(e) => updateField('returnPolicy', e.target.value)}
                    className="min-h-24 rounded-xl border-2 text-base"
                    data-testid="textarea-return-policy"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 4: Compliance & Banking */}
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
                <div className="space-y-3">
                  <Label htmlFor="bankAccountNumber" className="text-base font-semibold">Bank Account Number *</Label>
                  <Input
                    id="bankAccountNumber"
                    required
                    value={formData.bankAccountNumber}
                    onChange={(e) => updateField('bankAccountNumber', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-account-number"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="ifscCode" className="text-base font-semibold">IFSC Code *</Label>
                  <Input
                    id="ifscCode"
                    placeholder="SBIN0001234"
                    required
                    value={formData.ifscCode}
                    onChange={(e) => updateField('ifscCode', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-ifsc"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="bankName" className="text-base font-semibold">Bank Name *</Label>
                  <Input
                    id="bankName"
                    required
                    value={formData.bankName}
                    onChange={(e) => updateField('bankName', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-bank-name"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="accountHolderName" className="text-base font-semibold">Account Holder Name *</Label>
                  <Input
                    id="accountHolderName"
                    required
                    value={formData.accountHolderName}
                    onChange={(e) => updateField('accountHolderName', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-account-holder"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="accountType" className="text-base font-semibold">Account Type *</Label>
                  <Select value={formData.accountType} onValueChange={(v) => updateField('accountType', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-account-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current">Current Account</SelectItem>
                      <SelectItem value="savings">Savings Account</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="upiId" className="text-base font-semibold">UPI ID</Label>
                  <Input
                    id="upiId"
                    placeholder="merchant@upi"
                    value={formData.upiId}
                    onChange={(e) => updateField('upiId', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-upi"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 5: Performance & Details */}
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
                <div className="space-y-3">
                  <Label htmlFor="previousMarketplaceExperience" className="text-base font-semibold">Previous Marketplace Experience *</Label>
                  <Select value={formData.previousMarketplaceExperience} onValueChange={(v) => updateField('previousMarketplaceExperience', v)} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 text-base" data-testid="select-experience">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="marketplacesUsed" className="text-base font-semibold">Marketplaces Used (if any)</Label>
                  <Input
                    id="marketplacesUsed"
                    placeholder="e.g., Amazon, Flipkart"
                    value={formData.marketplacesUsed}
                    onChange={(e) => updateField('marketplacesUsed', e.target.value)}
                    className="h-12 rounded-xl border-2 text-base"
                    data-testid="input-marketplaces"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="businessDescription" className="text-base font-semibold">Business Description *</Label>
                  <Textarea
                    id="businessDescription"
                    required
                    placeholder="Tell us about your business..."
                    value={formData.businessDescription}
                    onChange={(e) => updateField('businessDescription', e.target.value)}
                    className="min-h-32 rounded-xl border-2 text-base"
                    data-testid="textarea-description"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label htmlFor="competitiveAdvantage" className="text-base font-semibold">What makes you stand out? *</Label>
                  <Textarea
                    id="competitiveAdvantage"
                    required
                    placeholder="Describe your competitive advantage..."
                    value={formData.competitiveAdvantage}
                    onChange={(e) => updateField('competitiveAdvantage', e.target.value)}
                    className="min-h-24 rounded-xl border-2 text-base"
                    data-testid="textarea-advantage"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms and Submit */}
          <Card className="border-4 border-primary rounded-2xl shadow-lg">
            <CardContent className="p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Checkbox
                    id="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => updateField('agreeToTerms', checked)}
                    required
                    className="mt-1 rounded-lg h-6 w-6 border-2"
                    data-testid="checkbox-terms"
                  />
                  <Label htmlFor="agreeToTerms" className="text-base leading-relaxed cursor-pointer">
                    I agree to the <span className="font-bold text-primary">Terms and Conditions</span> of TechLaptop Store seller program
                  </Label>
                </div>
                <div className="flex items-start gap-4">
                  <Checkbox
                    id="agreeToDataProcessing"
                    checked={formData.agreeToDataProcessing}
                    onCheckedChange={(checked) => updateField('agreeToDataProcessing', checked)}
                    required
                    className="mt-1 rounded-lg h-6 w-6 border-2"
                    data-testid="checkbox-data"
                  />
                  <Label htmlFor="agreeToDataProcessing" className="text-base leading-relaxed cursor-pointer">
                    I consent to the processing of my business data for verification and onboarding purposes
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-lg font-bold rounded-xl"
                data-testid="button-submit"
              >
                <Send className="w-5 h-5 mr-3" />
                Submit Application
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
