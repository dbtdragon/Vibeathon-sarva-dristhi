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
import { ChevronRight, ChevronLeft, Check } from "lucide-react";

interface SellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const STEPS = [
  { id: 1, title: "Business Identity", description: "Tell us about your business" },
  { id: 2, title: "Contact & Operations", description: "How we can reach you" },
  { id: 3, title: "Product & Logistics", description: "Your products and shipping" },
  { id: 4, title: "Compliance & Banking", description: "Legal and financial details" },
];

export default function SellerModal({ isOpen, onClose, onSubmit }: SellerModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Business Identity
    businessName: '',
    legalEntityType: '',
    registrationNumber: '',
    gstNumber: '',
    panNumber: '',
    yearsInOperation: '',
    
    // Step 2: Contact & Operations
    contactName: '',
    contactRole: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    operatingStates: '',
    preferredCommunication: '',
    
    // Step 3: Product & Logistics
    productCategories: '',
    monthlyVolume: '',
    fulfillmentModel: '',
    courierPartners: '',
    returnPolicy: '',
    warrantyHandling: '',
    paymentPreference: '',
    
    // Step 4: Compliance & Banking
    bankAccountNumber: '',
    ifscCode: '',
    upiId: '',
    msmeCertificate: false,
    certifications: '',
    businessDescription: '',
    agreeToTerms: false,
  });

  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      businessName: '', legalEntityType: '', registrationNumber: '', gstNumber: '',
      panNumber: '', yearsInOperation: '', contactName: '', contactRole: '',
      email: '', phone: '', whatsappNumber: '', addressLine1: '', addressLine2: '',
      city: '', state: '', pincode: '', operatingStates: '', preferredCommunication: '',
      productCategories: '', monthlyVolume: '', fulfillmentModel: '', courierPartners: '',
      returnPolicy: '', warrantyHandling: '', paymentPreference: '', bankAccountNumber: '',
      ifscCode: '', upiId: '', msmeCertificate: false, certifications: '',
      businessDescription: '', agreeToTerms: false,
    });
    setCurrentStep(1);
  };

  const progress = (currentStep / 4) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-seller">
        <DialogHeader>
          <DialogTitle className="text-2xl">Become a Seller</DialogTitle>
          <DialogDescription>
            {STEPS[currentStep - 1].description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Step {currentStep} of 4</span>
              <span className="text-muted-foreground">{STEPS[currentStep - 1].title}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Business Identity */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name *</Label>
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
                  <Select value={formData.legalEntityType} onValueChange={(v) => updateField('legalEntityType', v)}>
                    <SelectTrigger data-testid="select-entity-type">
                      <SelectValue placeholder="Select entity type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sole_proprietorship">Sole Proprietorship</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="llp">Limited Liability Partnership (LLP)</SelectItem>
                      <SelectItem value="private_limited">Private Limited Company</SelectItem>
                      <SelectItem value="public_limited">Public Limited Company</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="registrationNumber">Company Registration Number</Label>
                  <Input
                    id="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={(e) => updateField('registrationNumber', e.target.value)}
                    data-testid="input-registration-number"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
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
                    <Label htmlFor="panNumber">PAN Number</Label>
                    <Input
                      id="panNumber"
                      placeholder="ABCDE1234F"
                      value={formData.panNumber}
                      onChange={(e) => updateField('panNumber', e.target.value)}
                      data-testid="input-pan"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yearsInOperation">Years in Operation *</Label>
                  <Input
                    id="yearsInOperation"
                    type="number"
                    min="0"
                    required
                    value={formData.yearsInOperation}
                    onChange={(e) => updateField('yearsInOperation', e.target.value)}
                    data-testid="input-years-operation"
                  />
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
                    <Label htmlFor="contactRole">Contact Role *</Label>
                    <Input
                      id="contactRole"
                      placeholder="e.g., Owner, Manager"
                      required
                      value={formData.contactRole}
                      onChange={(e) => updateField('contactRole', e.target.value)}
                      data-testid="input-contact-role"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Business Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    data-testid="input-seller-email"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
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
                    <Label htmlFor="whatsapp">WhatsApp Number</Label>
                    <Input
                      id="whatsapp"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.whatsappNumber}
                      onChange={(e) => updateField('whatsappNumber', e.target.value)}
                      data-testid="input-whatsapp"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="addressLine1">Address Line 1 *</Label>
                  <Input
                    id="addressLine1"
                    required
                    value={formData.addressLine1}
                    onChange={(e) => updateField('addressLine1', e.target.value)}
                    data-testid="input-address-1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="addressLine2">Address Line 2</Label>
                  <Input
                    id="addressLine2"
                    value={formData.addressLine2}
                    onChange={(e) => updateField('addressLine2', e.target.value)}
                    data-testid="input-address-2"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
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
                    <Input
                      id="state"
                      required
                      value={formData.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      data-testid="input-state"
                    />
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
                  <Label htmlFor="preferredCommunication">Preferred Communication Channel *</Label>
                  <Select value={formData.preferredCommunication} onValueChange={(v) => updateField('preferredCommunication', v)}>
                    <SelectTrigger data-testid="select-communication">
                      <SelectValue placeholder="Select channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="phone">Phone</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 3: Product & Logistics */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="productCategories">Product Categories *</Label>
                  <Input
                    id="productCategories"
                    placeholder="e.g., Gaming Laptops, Business Laptops"
                    required
                    value={formData.productCategories}
                    onChange={(e) => updateField('productCategories', e.target.value)}
                    data-testid="input-product-categories"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyVolume">Expected Monthly Volume *</Label>
                  <Select value={formData.monthlyVolume} onValueChange={(v) => updateField('monthlyVolume', v)}>
                    <SelectTrigger data-testid="select-monthly-volume">
                      <SelectValue placeholder="Select volume" />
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
                <div className="space-y-2">
                  <Label htmlFor="fulfillmentModel">Fulfillment Model *</Label>
                  <Select value={formData.fulfillmentModel} onValueChange={(v) => updateField('fulfillmentModel', v)}>
                    <SelectTrigger data-testid="select-fulfillment">
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="self_ship">Self Ship</SelectItem>
                      <SelectItem value="platform_fulfillment">Platform Fulfillment</SelectItem>
                      <SelectItem value="dropship">Dropship</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="courierPartners">Courier Partners (if any)</Label>
                  <Input
                    id="courierPartners"
                    placeholder="e.g., Delhivery, BlueDart, Ekart"
                    value={formData.courierPartners}
                    onChange={(e) => updateField('courierPartners', e.target.value)}
                    data-testid="input-courier-partners"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="returnPolicy">Return Policy (in days) *</Label>
                  <Select value={formData.returnPolicy} onValueChange={(v) => updateField('returnPolicy', v)}>
                    <SelectTrigger data-testid="select-return-policy">
                      <SelectValue placeholder="Select return window" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 Days</SelectItem>
                      <SelectItem value="10">10 Days</SelectItem>
                      <SelectItem value="15">15 Days</SelectItem>
                      <SelectItem value="30">30 Days</SelectItem>
                      <SelectItem value="no_returns">No Returns</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warrantyHandling">Warranty Handling *</Label>
                  <Select value={formData.warrantyHandling} onValueChange={(v) => updateField('warrantyHandling', v)}>
                    <SelectTrigger data-testid="select-warranty">
                      <SelectValue placeholder="Select warranty type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manufacturer">Manufacturer Warranty</SelectItem>
                      <SelectItem value="seller">Seller Warranty</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                      <SelectItem value="none">No Warranty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentPreference">Payment Settlement Preference *</Label>
                  <Select value={formData.paymentPreference} onValueChange={(v) => updateField('paymentPreference', v)}>
                    <SelectTrigger data-testid="select-payment-preference">
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="biweekly">Bi-weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="per_order">Per Order</SelectItem>
                    </SelectContent>
                  </Select>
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upiId">UPI ID (Optional)</Label>
                  <Input
                    id="upiId"
                    placeholder="yourname@paytm"
                    value={formData.upiId}
                    onChange={(e) => updateField('upiId', e.target.value)}
                    data-testid="input-upi"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="msmeCertificate"
                    checked={formData.msmeCertificate}
                    onCheckedChange={(checked) => updateField('msmeCertificate', checked)}
                    data-testid="checkbox-msme"
                  />
                  <Label htmlFor="msmeCertificate" className="font-normal">
                    I have MSME Certificate
                  </Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="certifications">Other Certifications (Optional)</Label>
                  <Input
                    id="certifications"
                    placeholder="e.g., ISO 9001, CE Mark"
                    value={formData.certifications}
                    onChange={(e) => updateField('certifications', e.target.value)}
                    data-testid="input-certifications"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessDescription">Business Description *</Label>
                  <Textarea
                    id="businessDescription"
                    placeholder="Tell us about your business, products, and what makes you unique..."
                    required
                    rows={4}
                    value={formData.businessDescription}
                    onChange={(e) => updateField('businessDescription', e.target.value)}
                    data-testid="textarea-business-description"
                  />
                </div>
                <div className="flex items-start space-x-2 border-t pt-4">
                  <Checkbox
                    id="agreeToTerms"
                    required
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => updateField('agreeToTerms', checked)}
                    data-testid="checkbox-terms"
                  />
                  <Label htmlFor="agreeToTerms" className="font-normal text-sm leading-relaxed">
                    I agree to the Terms & Conditions, Privacy Policy, and Seller Agreement. I understand that providing false information may result in account suspension.
                  </Label>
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
              
              {currentStep < 4 ? (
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
