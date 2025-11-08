import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, ChevronLeft, Check, Building2, Phone, Package, FileCheck, TrendingUp } from "lucide-react";

interface SellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const STEPS = [
  { id: 1, title: "Business Identity", description: "Legal and registration details", icon: Building2 },
  { id: 2, title: "Contact & Operations", description: "Communication and infrastructure", icon: Phone },
  { id: 3, title: "Product & Logistics", description: "Inventory and fulfillment", icon: Package },
  { id: 4, title: "Compliance & Banking", description: "Financial and legal compliance", icon: FileCheck },
  { id: 5, title: "Performance & Details", description: "Experience and capabilities", icon: TrendingUp },
];

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry",
  "Chandigarh", "Dadra and Nagar Haveli", "Daman and Diu", "Lakshadweep", "Andaman and Nicobar Islands"
];

export default function SellerModal({ isOpen, onClose, onSubmit }: SellerModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Business Identity
    businessName: '', legalEntityType: '', businessType: '', cinLlpin: '',
    registrationNumber: '', gstNumber: '', gstStatus: '', panNumber: '',
    tanNumber: '', iecCode: '', yearsInOperation: '', annualTurnover: '',
    employeeCount: '', brandAuthorization: '', authorizedBrands: '',
    shopEstablishmentNumber: '', udyamRegistration: '',
    
    // Step 2: Contact & Operations
    contactName: '', contactRole: '', email: '', alternateEmail: '',
    phone: '', alternatePhone: '', whatsappNumber: '', addressLine1: '',
    addressLine2: '', city: '', state: '', pincode: '', operatingStates: '',
    warehouseCount: '', warehouseLocations: '', businessHours: '',
    customerSupportLanguages: '', preferredCommunication: '', websiteUrl: '',
    
    // Step 3: Product & Logistics
    productCategories: '', laptopSpecialization: '', brandsFocus: '',
    averageSellingPrice: '', monthlyVolume: '', inventorySource: '',
    fulfillmentModel: '', courierPartners: '', packagingStandards: '',
    shippingRegions: '', averageDeliveryTime: '', returnPolicy: '',
    replacementPolicy: '', warrantyHandling: '', warrantyPeriod: '',
    codAvailable: '', transitInsurance: '',
    
    // Step 4: Compliance & Banking
    bankAccountNumber: '', bankName: '', bankBranch: '', ifscCode: '',
    accountType: '', accountHolderName: '', upiId: '', cancelledCheque: '',
    msmeCertificate: '', sezStatus: '', importExportCode: '', fssaiLicense: '',
    iso9001: '', otherCertifications: '', taxFilingFrequency: '',
    tdsExemption: '', paymentPreference: '',
    
    // Step 5: Performance & Details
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

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      businessName: '', legalEntityType: '', businessType: '', cinLlpin: '',
      registrationNumber: '', gstNumber: '', gstStatus: '', panNumber: '',
      tanNumber: '', iecCode: '', yearsInOperation: '', annualTurnover: '',
      employeeCount: '', brandAuthorization: '', authorizedBrands: '',
      shopEstablishmentNumber: '', udyamRegistration: '', contactName: '',
      contactRole: '', email: '', alternateEmail: '', phone: '', alternatePhone: '',
      whatsappNumber: '', addressLine1: '', addressLine2: '', city: '',
      state: '', pincode: '', operatingStates: '', warehouseCount: '',
      warehouseLocations: '', businessHours: '', customerSupportLanguages: '',
      preferredCommunication: '', websiteUrl: '', productCategories: '',
      laptopSpecialization: '', brandsFocus: '', averageSellingPrice: '',
      monthlyVolume: '', inventorySource: '', fulfillmentModel: '',
      courierPartners: '', packagingStandards: '', shippingRegions: '',
      averageDeliveryTime: '', returnPolicy: '', replacementPolicy: '',
      warrantyHandling: '', warrantyPeriod: '', codAvailable: '',
      transitInsurance: '', bankAccountNumber: '', bankName: '',
      bankBranch: '', ifscCode: '', accountType: '', accountHolderName: '',
      upiId: '', cancelledCheque: '', msmeCertificate: '', sezStatus: '',
      importExportCode: '', fssaiLicense: '', iso9001: '',
      otherCertifications: '', taxFilingFrequency: '', tdsExemption: '',
      paymentPreference: '', previousMarketplaceExperience: '',
      marketplacesUsed: '', averageMonthlyGmv: '', customerRating: '',
      returnRate: '', cancellationRate: '', disputeResolution: '',
      additionalServices: '', bulkOrderCapability: '', customizationOffered: '',
      technicalSupportOffered: '', installationServiceOffered: '',
      businessDescription: '', marketingPlan: '', competitiveAdvantage: '',
      referenceName1: '', referenceContact1: '', referenceName2: '',
      referenceContact2: '', howDidYouHear: '',
      agreeToTerms: false, agreeToDataProcessing: false,
    });
    setCurrentStep(1);
  };

  const progress = (currentStep / 5) * 100;
  const StepIcon = STEPS[currentStep - 1].icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="modal-seller">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <StepIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-2xl">Become a Seller</DialogTitle>
              <DialogDescription>
                {STEPS[currentStep - 1].description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Step {currentStep} of 5</span>
              <span className="text-muted-foreground">{STEPS[currentStep - 1].title}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Business Identity */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="businessName">Business/Company Name *</Label>
                    <Input
                      id="businessName"
                      required
                      value={formData.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      data-testid="input-business-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="legalEntityType">Legal Entity Type *</Label>
                    <Select value={formData.legalEntityType} onValueChange={(v) => updateField('legalEntityType', v)} required>
                      <SelectTrigger data-testid="select-entity-type">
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
                  <div className="space-y-2">
                    <Label htmlFor="businessType">Business Type *</Label>
                    <Select value={formData.businessType} onValueChange={(v) => updateField('businessType', v)} required>
                      <SelectTrigger data-testid="select-business-type">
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
                  <div className="space-y-2">
                    <Label htmlFor="cinLlpin">CIN/LLPIN Number</Label>
                    <Input
                      id="cinLlpin"
                      placeholder="U12345MH2020PTC123456"
                      value={formData.cinLlpin}
                      onChange={(e) => updateField('cinLlpin', e.target.value)}
                      data-testid="input-cin"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="registrationNumber">Company Registration No.</Label>
                    <Input
                      id="registrationNumber"
                      value={formData.registrationNumber}
                      onChange={(e) => updateField('registrationNumber', e.target.value)}
                      data-testid="input-registration-number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gstNumber">GST Number</Label>
                    <Input
                      id="gstNumber"
                      placeholder="22AAAAA0000A1Z5"
                      value={formData.gstNumber}
                      onChange={(e) => updateField('gstNumber', e.target.value)}
                      data-testid="input-gst"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gstStatus">GST Status *</Label>
                    <Select value={formData.gstStatus} onValueChange={(v) => updateField('gstStatus', v)} required>
                      <SelectTrigger data-testid="select-gst-status">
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
                  <div className="space-y-2">
                    <Label htmlFor="panNumber">PAN Number</Label>
                    <Input
                      id="panNumber"
                      placeholder="ABCDE1234F"
                      value={formData.panNumber}
                      onChange={(e) => updateField('panNumber', e.target.value)}
                      data-testid="input-pan"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tanNumber">TAN Number</Label>
                    <Input
                      id="tanNumber"
                      placeholder="ABCD12345E"
                      value={formData.tanNumber}
                      onChange={(e) => updateField('tanNumber', e.target.value)}
                      data-testid="input-tan"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="iecCode">IEC Code (Import/Export)</Label>
                    <Input
                      id="iecCode"
                      placeholder="0123456789"
                      value={formData.iecCode}
                      onChange={(e) => updateField('iecCode', e.target.value)}
                      data-testid="input-iec"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearsInOperation">Years in Operation *</Label>
                    <Select value={formData.yearsInOperation} onValueChange={(v) => updateField('yearsInOperation', v)} required>
                      <SelectTrigger data-testid="select-years-operation">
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
                  <div className="space-y-2">
                    <Label htmlFor="annualTurnover">Annual Turnover *</Label>
                    <Select value={formData.annualTurnover} onValueChange={(v) => updateField('annualTurnover', v)} required>
                      <SelectTrigger data-testid="select-turnover">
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
                  <div className="space-y-2">
                    <Label htmlFor="employeeCount">Employee Count *</Label>
                    <Select value={formData.employeeCount} onValueChange={(v) => updateField('employeeCount', v)} required>
                      <SelectTrigger data-testid="select-employees">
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
                  <div className="space-y-2">
                    <Label htmlFor="brandAuthorization">Brand Authorization Status *</Label>
                    <Select value={formData.brandAuthorization} onValueChange={(v) => updateField('brandAuthorization', v)} required>
                      <SelectTrigger data-testid="select-brand-auth">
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
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="authorizedBrands">Authorized Brands (if any)</Label>
                    <Input
                      id="authorizedBrands"
                      placeholder="e.g., Dell, HP, Lenovo, ASUS"
                      value={formData.authorizedBrands}
                      onChange={(e) => updateField('authorizedBrands', e.target.value)}
                      data-testid="input-authorized-brands"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shopEstablishmentNumber">Shop & Establishment No.</Label>
                    <Input
                      id="shopEstablishmentNumber"
                      value={formData.shopEstablishmentNumber}
                      onChange={(e) => updateField('shopEstablishmentNumber', e.target.value)}
                      data-testid="input-shop-est"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="udyamRegistration">Udyam Registration No.</Label>
                    <Input
                      id="udyamRegistration"
                      placeholder="UDYAM-XX-00-0000000"
                      value={formData.udyamRegistration}
                      onChange={(e) => updateField('udyamRegistration', e.target.value)}
                      data-testid="input-udyam"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Contact & Operations */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Primary Contact Name *</Label>
                    <Input
                      id="contactName"
                      required
                      value={formData.contactName}
                      onChange={(e) => updateField('contactName', e.target.value)}
                      data-testid="input-contact-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactRole">Contact Role/Designation *</Label>
                    <Select value={formData.contactRole} onValueChange={(v) => updateField('contactRole', v)} required>
                      <SelectTrigger data-testid="select-contact-role">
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
                  <div className="space-y-2">
                    <Label htmlFor="email">Primary Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      data-testid="input-seller-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alternateEmail">Alternate Email</Label>
                    <Input
                      id="alternateEmail"
                      type="email"
                      value={formData.alternateEmail}
                      onChange={(e) => updateField('alternateEmail', e.target.value)}
                      data-testid="input-alternate-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Primary Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alternatePhone">Alternate Phone</Label>
                    <Input
                      id="alternatePhone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.alternatePhone}
                      onChange={(e) => updateField('alternatePhone', e.target.value)}
                      data-testid="input-alternate-phone"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="whatsappNumber">WhatsApp Business Number</Label>
                    <Input
                      id="whatsappNumber"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.whatsappNumber}
                      onChange={(e) => updateField('whatsappNumber', e.target.value)}
                      data-testid="input-whatsapp"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="addressLine1">Registered Address Line 1 *</Label>
                    <Input
                      id="addressLine1"
                      required
                      value={formData.addressLine1}
                      onChange={(e) => updateField('addressLine1', e.target.value)}
                      data-testid="input-address-1"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="addressLine2">Address Line 2</Label>
                    <Input
                      id="addressLine2"
                      value={formData.addressLine2}
                      onChange={(e) => updateField('addressLine2', e.target.value)}
                      data-testid="input-address-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      data-testid="input-city"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Select value={formData.state} onValueChange={(v) => updateField('state', v)} required>
                      <SelectTrigger data-testid="select-state">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDIAN_STATES.map(state => (
                          <SelectItem key={state} value={state.toLowerCase().replace(/ /g, '_')}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input
                      id="pincode"
                      placeholder="400001"
                      required
                      value={formData.pincode}
                      onChange={(e) => updateField('pincode', e.target.value)}
                      data-testid="input-pincode"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="operatingStates">Operating States *</Label>
                    <Input
                      id="operatingStates"
                      placeholder="e.g., Maharashtra, Delhi, Karnataka"
                      required
                      value={formData.operatingStates}
                      onChange={(e) => updateField('operatingStates', e.target.value)}
                      data-testid="input-operating-states"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="warehouseCount">Warehouse/Store Count *</Label>
                    <Select value={formData.warehouseCount} onValueChange={(v) => updateField('warehouseCount', v)} required>
                      <SelectTrigger data-testid="select-warehouse-count">
                        <SelectValue placeholder="Select count" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Location</SelectItem>
                        <SelectItem value="2-3">2-3 Locations</SelectItem>
                        <SelectItem value="4-5">4-5 Locations</SelectItem>
                        <SelectItem value="6-10">6-10 Locations</SelectItem>
                        <SelectItem value="10+">10+ Locations</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="warehouseLocations">Warehouse Locations (Cities)</Label>
                    <Input
                      id="warehouseLocations"
                      placeholder="e.g., Mumbai, Delhi, Bangalore"
                      value={formData.warehouseLocations}
                      onChange={(e) => updateField('warehouseLocations', e.target.value)}
                      data-testid="input-warehouse-locations"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="businessHours">Business Hours *</Label>
                    <Select value={formData.businessHours} onValueChange={(v) => updateField('businessHours', v)} required>
                      <SelectTrigger data-testid="select-business-hours">
                        <SelectValue placeholder="Select hours" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9am-6pm">9 AM - 6 PM (Mon-Fri)</SelectItem>
                        <SelectItem value="9am-6pm_6days">9 AM - 6 PM (Mon-Sat)</SelectItem>
                        <SelectItem value="10am-7pm">10 AM - 7 PM (Mon-Sat)</SelectItem>
                        <SelectItem value="24x7">24x7 Support</SelectItem>
                        <SelectItem value="custom">Custom Hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerSupportLanguages">Support Languages *</Label>
                    <Input
                      id="customerSupportLanguages"
                      placeholder="e.g., English, Hindi, Tamil"
                      required
                      value={formData.customerSupportLanguages}
                      onChange={(e) => updateField('customerSupportLanguages', e.target.value)}
                      data-testid="input-support-languages"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredCommunication">Preferred Communication *</Label>
                    <Select value={formData.preferredCommunication} onValueChange={(v) => updateField('preferredCommunication', v)} required>
                      <SelectTrigger data-testid="select-communication">
                        <SelectValue placeholder="Select channel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="any">Any Channel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="websiteUrl">Website URL (if any)</Label>
                    <Input
                      id="websiteUrl"
                      type="url"
                      placeholder="https://example.com"
                      value={formData.websiteUrl}
                      onChange={(e) => updateField('websiteUrl', e.target.value)}
                      data-testid="input-website"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Product & Logistics */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="productCategories">Product Categories *</Label>
                    <Input
                      id="productCategories"
                      placeholder="e.g., Gaming Laptops, Business Laptops, Ultrabooks"
                      required
                      value={formData.productCategories}
                      onChange={(e) => updateField('productCategories', e.target.value)}
                      data-testid="input-product-categories"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="laptopSpecialization">Laptop Specialization *</Label>
                    <Select value={formData.laptopSpecialization} onValueChange={(v) => updateField('laptopSpecialization', v)} required>
                      <SelectTrigger data-testid="select-specialization">
                        <SelectValue placeholder="Select focus" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gaming">Gaming Laptops</SelectItem>
                        <SelectItem value="business">Business/Corporate</SelectItem>
                        <SelectItem value="ultrabook">Ultrabooks/Premium</SelectItem>
                        <SelectItem value="budget">Budget/Entry-Level</SelectItem>
                        <SelectItem value="workstation">Workstations</SelectItem>
                        <SelectItem value="2in1">2-in-1/Convertibles</SelectItem>
                        <SelectItem value="all">All Categories</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brandsFocus">Brand Focus *</Label>
                    <Select value={formData.brandsFocus} onValueChange={(v) => updateField('brandsFocus', v)} required>
                      <SelectTrigger data-testid="select-brands-focus">
                        <SelectValue placeholder="Select focus" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single_brand">Single Brand</SelectItem>
                        <SelectItem value="2-3_brands">2-3 Premium Brands</SelectItem>
                        <SelectItem value="multi_brand">Multi-Brand (4-10)</SelectItem>
                        <SelectItem value="all_brands">All Major Brands (10+)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="averageSellingPrice">Average Selling Price Range *</Label>
                    <Select value={formData.averageSellingPrice} onValueChange={(v) => updateField('averageSellingPrice', v)} required>
                      <SelectTrigger data-testid="select-avg-price">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below_30k">Below ₹30,000</SelectItem>
                        <SelectItem value="30k-50k">₹30,000 - ₹50,000</SelectItem>
                        <SelectItem value="50k-80k">₹50,000 - ₹80,000</SelectItem>
                        <SelectItem value="80k-120k">₹80,000 - ₹1,20,000</SelectItem>
                        <SelectItem value="120k-200k">₹1,20,000 - ₹2,00,000</SelectItem>
                        <SelectItem value="above_200k">Above ₹2,00,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monthlyVolume">Expected Monthly Volume *</Label>
                    <Select value={formData.monthlyVolume} onValueChange={(v) => updateField('monthlyVolume', v)} required>
                      <SelectTrigger data-testid="select-monthly-volume">
                        <SelectValue placeholder="Select volume" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-5">1-5 units</SelectItem>
                        <SelectItem value="6-15">6-15 units</SelectItem>
                        <SelectItem value="16-30">16-30 units</SelectItem>
                        <SelectItem value="31-50">31-50 units</SelectItem>
                        <SelectItem value="51-100">51-100 units</SelectItem>
                        <SelectItem value="101-250">101-250 units</SelectItem>
                        <SelectItem value="251-500">251-500 units</SelectItem>
                        <SelectItem value="500+">500+ units</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inventorySource">Inventory Source *</Label>
                    <Select value={formData.inventorySource} onValueChange={(v) => updateField('inventorySource', v)} required>
                      <SelectTrigger data-testid="select-inventory-source">
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="own_stock">Own Stock</SelectItem>
                        <SelectItem value="distributor">From Distributor</SelectItem>
                        <SelectItem value="brand_direct">Direct from Brand</SelectItem>
                        <SelectItem value="importer">Import</SelectItem>
                        <SelectItem value="mixed">Mixed Sources</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fulfillmentModel">Fulfillment Model *</Label>
                    <Select value={formData.fulfillmentModel} onValueChange={(v) => updateField('fulfillmentModel', v)} required>
                      <SelectTrigger data-testid="select-fulfillment">
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="self_ship">Self Ship</SelectItem>
                        <SelectItem value="platform_fulfillment">Platform Fulfillment</SelectItem>
                        <SelectItem value="dropship">Dropship</SelectItem>
                        <SelectItem value="hybrid">Hybrid (Self + Platform)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="courierPartners">Preferred Courier Partners</Label>
                    <Input
                      id="courierPartners"
                      placeholder="e.g., Delhivery, BlueDart, Ekart, DTDC"
                      value={formData.courierPartners}
                      onChange={(e) => updateField('courierPartners', e.target.value)}
                      data-testid="input-courier-partners"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="packagingStandards">Packaging Standards *</Label>
                    <Select value={formData.packagingStandards} onValueChange={(v) => updateField('packagingStandards', v)} required>
                      <SelectTrigger data-testid="select-packaging">
                        <SelectValue placeholder="Select standard" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="brand_sealed">Brand Sealed Box</SelectItem>
                        <SelectItem value="bubble_wrap">Bubble Wrap + Box</SelectItem>
                        <SelectItem value="premium">Premium Packaging</SelectItem>
                        <SelectItem value="eco_friendly">Eco-Friendly Packaging</SelectItem>
                        <SelectItem value="standard">Standard Packaging</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shippingRegions">Shipping Regions *</Label>
                    <Select value={formData.shippingRegions} onValueChange={(v) => updateField('shippingRegions', v)} required>
                      <SelectTrigger data-testid="select-shipping-regions">
                        <SelectValue placeholder="Select regions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="metro_only">Metro Cities Only</SelectItem>
                        <SelectItem value="tier1_tier2">Tier 1 & 2 Cities</SelectItem>
                        <SelectItem value="all_india">All India</SelectItem>
                        <SelectItem value="selected_states">Selected States</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="averageDeliveryTime">Avg Delivery Time *</Label>
                    <Select value={formData.averageDeliveryTime} onValueChange={(v) => updateField('averageDeliveryTime', v)} required>
                      <SelectTrigger data-testid="select-delivery-time">
                        <SelectValue placeholder="Select timeframe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24hrs">Within 24 Hours</SelectItem>
                        <SelectItem value="2-3days">2-3 Days</SelectItem>
                        <SelectItem value="4-7days">4-7 Days</SelectItem>
                        <SelectItem value="7-10days">7-10 Days</SelectItem>
                        <SelectItem value="10+days">10+ Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="returnPolicy">Return Policy Window *</Label>
                    <Select value={formData.returnPolicy} onValueChange={(v) => updateField('returnPolicy', v)} required>
                      <SelectTrigger data-testid="select-return-policy">
                        <SelectValue placeholder="Select policy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7days">7 Days Return</SelectItem>
                        <SelectItem value="10days">10 Days Return</SelectItem>
                        <SelectItem value="15days">15 Days Return</SelectItem>
                        <SelectItem value="30days">30 Days Return</SelectItem>
                        <SelectItem value="no_returns">No Returns</SelectItem>
                        <SelectItem value="defective_only">Defective Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="replacementPolicy">Replacement Policy *</Label>
                    <Select value={formData.replacementPolicy} onValueChange={(v) => updateField('replacementPolicy', v)} required>
                      <SelectTrigger data-testid="select-replacement-policy">
                        <SelectValue placeholder="Select policy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7days">7 Days Replacement</SelectItem>
                        <SelectItem value="10days">10 Days Replacement</SelectItem>
                        <SelectItem value="15days">15 Days Replacement</SelectItem>
                        <SelectItem value="30days">30 Days Replacement</SelectItem>
                        <SelectItem value="no_replacement">No Replacement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="warrantyHandling">Warranty Support *</Label>
                    <Select value={formData.warrantyHandling} onValueChange={(v) => updateField('warrantyHandling', v)} required>
                      <SelectTrigger data-testid="select-warranty">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manufacturer">Manufacturer Warranty</SelectItem>
                        <SelectItem value="seller">Seller Warranty</SelectItem>
                        <SelectItem value="both">Both (Seller + Manufacturer)</SelectItem>
                        <SelectItem value="extended">Extended Warranty Available</SelectItem>
                        <SelectItem value="none">No Warranty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="warrantyPeriod">Standard Warranty Period *</Label>
                    <Select value={formData.warrantyPeriod} onValueChange={(v) => updateField('warrantyPeriod', v)} required>
                      <SelectTrigger data-testid="select-warranty-period">
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6months">6 Months</SelectItem>
                        <SelectItem value="1year">1 Year</SelectItem>
                        <SelectItem value="2years">2 Years</SelectItem>
                        <SelectItem value="3years">3 Years</SelectItem>
                        <SelectItem value="varies">Varies by Product</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="codAvailable">Cash on Delivery (COD) *</Label>
                    <Select value={formData.codAvailable} onValueChange={(v) => updateField('codAvailable', v)} required>
                      <SelectTrigger data-testid="select-cod">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - COD Available</SelectItem>
                        <SelectItem value="selected_pincodes">Selected Pincodes</SelectItem>
                        <SelectItem value="no">No COD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transitInsurance">Transit Insurance *</Label>
                    <Select value={formData.transitInsurance} onValueChange={(v) => updateField('transitInsurance', v)} required>
                      <SelectTrigger data-testid="select-insurance">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes_full">Yes - Full Coverage</SelectItem>
                        <SelectItem value="yes_partial">Yes - Partial Coverage</SelectItem>
                        <SelectItem value="no">No Insurance</SelectItem>
                        <SelectItem value="on_request">On Customer Request</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Compliance & Banking */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankAccountNumber">Bank Account Number *</Label>
                    <Input
                      id="bankAccountNumber"
                      required
                      value={formData.bankAccountNumber}
                      onChange={(e) => updateField('bankAccountNumber', e.target.value)}
                      data-testid="input-bank-account"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bankName">Bank Name *</Label>
                    <Input
                      id="bankName"
                      placeholder="e.g., State Bank of India"
                      required
                      value={formData.bankName}
                      onChange={(e) => updateField('bankName', e.target.value)}
                      data-testid="input-bank-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bankBranch">Bank Branch *</Label>
                    <Input
                      id="bankBranch"
                      placeholder="e.g., Andheri West, Mumbai"
                      required
                      value={formData.bankBranch}
                      onChange={(e) => updateField('bankBranch', e.target.value)}
                      data-testid="input-bank-branch"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ifscCode">IFSC Code *</Label>
                    <Input
                      id="ifscCode"
                      placeholder="SBIN0001234"
                      required
                      value={formData.ifscCode}
                      onChange={(e) => updateField('ifscCode', e.target.value)}
                      data-testid="input-ifsc"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountType">Account Type *</Label>
                    <Select value={formData.accountType} onValueChange={(v) => updateField('accountType', v)} required>
                      <SelectTrigger data-testid="select-account-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current">Current Account</SelectItem>
                        <SelectItem value="savings">Savings Account</SelectItem>
                        <SelectItem value="business">Business Account</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountHolderName">Account Holder Name *</Label>
                    <Input
                      id="accountHolderName"
                      required
                      value={formData.accountHolderName}
                      onChange={(e) => updateField('accountHolderName', e.target.value)}
                      data-testid="input-account-holder"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="upiId">UPI ID (Optional)</Label>
                    <Input
                      id="upiId"
                      placeholder="yourname@paytm / 9876543210@ybl"
                      value={formData.upiId}
                      onChange={(e) => updateField('upiId', e.target.value)}
                      data-testid="input-upi"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cancelledCheque">Cancelled Cheque *</Label>
                    <Select value={formData.cancelledCheque} onValueChange={(v) => updateField('cancelledCheque', v)} required>
                      <SelectTrigger data-testid="select-cancelled-cheque">
                        <SelectValue placeholder="Availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Available</SelectItem>
                        <SelectItem value="will_provide">Will Provide Later</SelectItem>
                        <SelectItem value="no">Not Available</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="msmeCertificate">MSME Certificate *</Label>
                    <Select value={formData.msmeCertificate} onValueChange={(v) => updateField('msmeCertificate', v)} required>
                      <SelectTrigger data-testid="select-msme">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Registered</SelectItem>
                        <SelectItem value="under_application">Under Application</SelectItem>
                        <SelectItem value="no">No Certificate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sezStatus">SEZ Status *</Label>
                    <Select value={formData.sezStatus} onValueChange={(v) => updateField('sezStatus', v)} required>
                      <SelectTrigger data-testid="select-sez">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">SEZ Registered</SelectItem>
                        <SelectItem value="no">Not in SEZ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="importExportCode">Import/Export Code</Label>
                    <Input
                      id="importExportCode"
                      placeholder="IEC Code"
                      value={formData.importExportCode}
                      onChange={(e) => updateField('importExportCode', e.target.value)}
                      data-testid="input-iec-code"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fssaiLicense">FSSAI License (if applicable)</Label>
                    <Input
                      id="fssaiLicense"
                      placeholder="FSSAI No."
                      value={formData.fssaiLicense}
                      onChange={(e) => updateField('fssaiLicense', e.target.value)}
                      data-testid="input-fssai"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="iso9001">ISO 9001 Certification *</Label>
                    <Select value={formData.iso9001} onValueChange={(v) => updateField('iso9001', v)} required>
                      <SelectTrigger data-testid="select-iso">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">ISO 9001 Certified</SelectItem>
                        <SelectItem value="under_process">Under Process</SelectItem>
                        <SelectItem value="no">Not Certified</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="otherCertifications">Other Certifications</Label>
                    <Input
                      id="otherCertifications"
                      placeholder="e.g., CE Mark, RoHS, BIS"
                      value={formData.otherCertifications}
                      onChange={(e) => updateField('otherCertifications', e.target.value)}
                      data-testid="input-certifications"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxFilingFrequency">Tax Filing Frequency *</Label>
                    <Select value={formData.taxFilingFrequency} onValueChange={(v) => updateField('taxFilingFrequency', v)} required>
                      <SelectTrigger data-testid="select-tax-filing">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tdsExemption">TDS Exemption *</Label>
                    <Select value={formData.tdsExemption} onValueChange={(v) => updateField('tdsExemption', v)} required>
                      <SelectTrigger data-testid="select-tds">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Exempted</SelectItem>
                        <SelectItem value="no">No Exemption</SelectItem>
                        <SelectItem value="partial">Partial Exemption</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="paymentPreference">Payment Settlement Preference *</Label>
                    <Select value={formData.paymentPreference} onValueChange={(v) => updateField('paymentPreference', v)} required>
                      <SelectTrigger data-testid="select-payment-preference">
                        <SelectValue placeholder="Select preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly Settlement</SelectItem>
                        <SelectItem value="biweekly">Bi-weekly Settlement</SelectItem>
                        <SelectItem value="monthly">Monthly Settlement</SelectItem>
                        <SelectItem value="per_order">Per Order (T+2 days)</SelectItem>
                        <SelectItem value="per_order_fast">Per Order (T+1 day)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Performance & Details */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="previousMarketplaceExperience">Previous Marketplace Experience *</Label>
                    <Select value={formData.previousMarketplaceExperience} onValueChange={(v) => updateField('previousMarketplaceExperience', v)} required>
                      <SelectTrigger data-testid="select-marketplace-exp">
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="first_time">First Time Seller</SelectItem>
                        <SelectItem value="less_than_1year">Less than 1 Year</SelectItem>
                        <SelectItem value="1-2years">1-2 Years</SelectItem>
                        <SelectItem value="3-5years">3-5 Years</SelectItem>
                        <SelectItem value="5+years">5+ Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="marketplacesUsed">Marketplaces Previously Used</Label>
                    <Input
                      id="marketplacesUsed"
                      placeholder="e.g., Amazon, Flipkart, Snapdeal"
                      value={formData.marketplacesUsed}
                      onChange={(e) => updateField('marketplacesUsed', e.target.value)}
                      data-testid="input-marketplaces"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="averageMonthlyGmv">Average Monthly GMV</Label>
                    <Select value={formData.averageMonthlyGmv} onValueChange={(v) => updateField('averageMonthlyGmv', v)}>
                      <SelectTrigger data-testid="select-gmv">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below_1L">Below ₹1 Lakh</SelectItem>
                        <SelectItem value="1L-5L">₹1-5 Lakhs</SelectItem>
                        <SelectItem value="5L-10L">₹5-10 Lakhs</SelectItem>
                        <SelectItem value="10L-25L">₹10-25 Lakhs</SelectItem>
                        <SelectItem value="25L-50L">₹25-50 Lakhs</SelectItem>
                        <SelectItem value="50L-1Cr">₹50L - ₹1 Crore</SelectItem>
                        <SelectItem value="1Cr+">₹1 Crore+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerRating">Previous Customer Rating</Label>
                    <Select value={formData.customerRating} onValueChange={(v) => updateField('customerRating', v)}>
                      <SelectTrigger data-testid="select-rating">
                        <SelectValue placeholder="Select rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="4.5+">4.5+ Stars</SelectItem>
                        <SelectItem value="4.0-4.5">4.0-4.5 Stars</SelectItem>
                        <SelectItem value="3.5-4.0">3.5-4.0 Stars</SelectItem>
                        <SelectItem value="below_3.5">Below 3.5 Stars</SelectItem>
                        <SelectItem value="na">Not Applicable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="returnRate">Product Return Rate *</Label>
                    <Select value={formData.returnRate} onValueChange={(v) => updateField('returnRate', v)} required>
                      <SelectTrigger data-testid="select-return-rate">
                        <SelectValue placeholder="Select rate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below_2">Below 2%</SelectItem>
                        <SelectItem value="2-5">2-5%</SelectItem>
                        <SelectItem value="5-10">5-10%</SelectItem>
                        <SelectItem value="10-20">10-20%</SelectItem>
                        <SelectItem value="above_20">Above 20%</SelectItem>
                        <SelectItem value="na">Not Applicable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cancellationRate">Order Cancellation Rate *</Label>
                    <Select value={formData.cancellationRate} onValueChange={(v) => updateField('cancellationRate', v)} required>
                      <SelectTrigger data-testid="select-cancellation-rate">
                        <SelectValue placeholder="Select rate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below_2">Below 2%</SelectItem>
                        <SelectItem value="2-5">2-5%</SelectItem>
                        <SelectItem value="5-10">5-10%</SelectItem>
                        <SelectItem value="above_10">Above 10%</SelectItem>
                        <SelectItem value="na">Not Applicable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="disputeResolution">Dispute Resolution Time *</Label>
                    <Select value={formData.disputeResolution} onValueChange={(v) => updateField('disputeResolution', v)} required>
                      <SelectTrigger data-testid="select-dispute">
                        <SelectValue placeholder="Select timeframe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24hrs">Within 24 Hours</SelectItem>
                        <SelectItem value="48hrs">Within 48 Hours</SelectItem>
                        <SelectItem value="3-5days">3-5 Days</SelectItem>
                        <SelectItem value="above_5days">More than 5 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="additionalServices">Additional Services *</Label>
                    <Input
                      id="additionalServices"
                      placeholder="e.g., Setup, Data Transfer, Training"
                      required
                      value={formData.additionalServices}
                      onChange={(e) => updateField('additionalServices', e.target.value)}
                      data-testid="input-additional-services"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bulkOrderCapability">Bulk Order Capability *</Label>
                    <Select value={formData.bulkOrderCapability} onValueChange={(v) => updateField('bulkOrderCapability', v)} required>
                      <SelectTrigger data-testid="select-bulk-order">
                        <SelectValue placeholder="Select capability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes_10+">Yes - 10+ Units</SelectItem>
                        <SelectItem value="yes_50+">Yes - 50+ Units</SelectItem>
                        <SelectItem value="yes_100+">Yes - 100+ Units</SelectItem>
                        <SelectItem value="no">No Bulk Orders</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customizationOffered">Customization Services *</Label>
                    <Select value={formData.customizationOffered} onValueChange={(v) => updateField('customizationOffered', v)} required>
                      <SelectTrigger data-testid="select-customization">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Available</SelectItem>
                        <SelectItem value="limited">Limited Customization</SelectItem>
                        <SelectItem value="no">No Customization</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="technicalSupportOffered">Technical Support *</Label>
                    <Select value={formData.technicalSupportOffered} onValueChange={(v) => updateField('technicalSupportOffered', v)} required>
                      <SelectTrigger data-testid="select-tech-support">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes_247">Yes - 24x7</SelectItem>
                        <SelectItem value="yes_business">Yes - Business Hours</SelectItem>
                        <SelectItem value="limited">Limited Support</SelectItem>
                        <SelectItem value="no">No Technical Support</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="installationServiceOffered">Installation Service *</Label>
                    <Select value={formData.installationServiceOffered} onValueChange={(v) => updateField('installationServiceOffered', v)} required>
                      <SelectTrigger data-testid="select-installation">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes_free">Yes - Free</SelectItem>
                        <SelectItem value="yes_paid">Yes - Paid</SelectItem>
                        <SelectItem value="selected_products">Selected Products Only</SelectItem>
                        <SelectItem value="no">No Installation Service</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="businessDescription">Business Description *</Label>
                    <Textarea
                      id="businessDescription"
                      placeholder="Tell us about your business, products, and what makes you unique..."
                      required
                      rows={3}
                      value={formData.businessDescription}
                      onChange={(e) => updateField('businessDescription', e.target.value)}
                      data-testid="textarea-business-description"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="marketingPlan">Marketing Plan (Optional)</Label>
                    <Textarea
                      id="marketingPlan"
                      placeholder="How do you plan to market and grow your business on our platform?"
                      rows={2}
                      value={formData.marketingPlan}
                      onChange={(e) => updateField('marketingPlan', e.target.value)}
                      data-testid="textarea-marketing-plan"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="competitiveAdvantage">Competitive Advantage (Optional)</Label>
                    <Textarea
                      id="competitiveAdvantage"
                      placeholder="What makes your offerings better than competitors?"
                      rows={2}
                      value={formData.competitiveAdvantage}
                      onChange={(e) => updateField('competitiveAdvantage', e.target.value)}
                      data-testid="textarea-competitive-advantage"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="referenceName1">Business Reference 1 Name</Label>
                    <Input
                      id="referenceName1"
                      placeholder="Reference name"
                      value={formData.referenceName1}
                      onChange={(e) => updateField('referenceName1', e.target.value)}
                      data-testid="input-ref-name-1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="referenceContact1">Reference 1 Contact</Label>
                    <Input
                      id="referenceContact1"
                      placeholder="Phone/Email"
                      value={formData.referenceContact1}
                      onChange={(e) => updateField('referenceContact1', e.target.value)}
                      data-testid="input-ref-contact-1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="referenceName2">Business Reference 2 Name</Label>
                    <Input
                      id="referenceName2"
                      placeholder="Reference name"
                      value={formData.referenceName2}
                      onChange={(e) => updateField('referenceName2', e.target.value)}
                      data-testid="input-ref-name-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="referenceContact2">Reference 2 Contact</Label>
                    <Input
                      id="referenceContact2"
                      placeholder="Phone/Email"
                      value={formData.referenceContact2}
                      onChange={(e) => updateField('referenceContact2', e.target.value)}
                      data-testid="input-ref-contact-2"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="howDidYouHear">How Did You Hear About Us? *</Label>
                    <Select value={formData.howDidYouHear} onValueChange={(v) => updateField('howDidYouHear', v)} required>
                      <SelectTrigger data-testid="select-how-hear">
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="search_engine">Search Engine (Google/Bing)</SelectItem>
                        <SelectItem value="social_media">Social Media</SelectItem>
                        <SelectItem value="referral">Referral from Friend/Business</SelectItem>
                        <SelectItem value="advertisement">Advertisement</SelectItem>
                        <SelectItem value="marketplace">Other Marketplace</SelectItem>
                        <SelectItem value="event">Trade Show/Event</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 flex items-start space-x-2 border-t pt-4">
                    <Checkbox
                      id="agreeToTerms"
                      required
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => updateField('agreeToTerms', checked)}
                      data-testid="checkbox-terms"
                    />
                    <Label htmlFor="agreeToTerms" className="font-normal text-sm leading-relaxed">
                      I agree to the Terms & Conditions, Privacy Policy, and Seller Agreement. I understand that providing false information may result in account suspension or legal action.
                    </Label>
                  </div>
                  <div className="col-span-2 flex items-start space-x-2">
                    <Checkbox
                      id="agreeToDataProcessing"
                      required
                      checked={formData.agreeToDataProcessing}
                      onCheckedChange={(checked) => updateField('agreeToDataProcessing', checked)}
                      data-testid="checkbox-data-processing"
                    />
                    <Label htmlFor="agreeToDataProcessing" className="font-normal text-sm leading-relaxed">
                      I consent to the processing of my personal and business data for verification, compliance, and platform operations purposes.
                    </Label>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4 border-t">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  data-testid="button-back"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              
              {currentStep < 5 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto"
                  data-testid="button-next"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="ml-auto"
                  data-testid="button-seller-submit"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Submit Application
                </Button>
              )}
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
