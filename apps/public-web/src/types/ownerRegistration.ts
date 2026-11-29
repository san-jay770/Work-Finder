export type BusinessType =
  | 'Individual Shop'
  | 'Small Business'
  | 'Restaurant / Hotel'
  | 'Tea Shop / Cafe'
  | 'Supermarket'
  | 'Retail Store'
  | 'Delivery Business'
  | 'Warehouse'
  | 'Startup'
  | 'Registered Company'
  | 'Recruitment Agency'
  | 'Other';

export type VerificationStatus =
  | 'NOT_SUBMITTED'
  | 'PENDING'
  | 'VERIFIED'
  | 'REJECTED'
  | 'SUSPENDED';

export type OwnerDesignation =
  | 'Owner'
  | 'Founder'
  | 'Managing Director'
  | 'HR Manager'
  | 'Recruitment Manager'
  | 'Authorized Representative'
  | 'Other';

export interface OwnerPersonalDetails {
  fullName: string;
  phone: string;
  email?: string;
  profilePhoto?: string;
  designation: OwnerDesignation;
  contactPreference: 'Phone' | 'Email' | 'Both';
}

export interface BusinessBranch {
  id: string;
  branchName: string;
  contactNumber: string;
  fullAddress: string;
  city: string;
  pincode: string;
  isPrimary?: boolean;
}

export interface BusinessLocation {
  selectionType: 'CURRENT_LOCATION' | 'MANUAL' | 'MAP';
  country: string;
  state: string;
  district: string;
  city: string;
  areaLocality: string;
  fullAddress: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  branches: BusinessBranch[];
}

export interface BusinessDocument {
  documentId: string;
  documentType: string;
  documentNumber?: string;
  originalFileName: string;
  fileSize: string;
  fileType: string;
  uploadedAt: string;
  previewUrl?: string;
  submissionStatus: 'UPLOADED' | 'VERIFIED' | 'REJECTED';
}

export interface BusinessVerification {
  status: VerificationStatus;
  referenceId: string;
  submittedAt?: string;
  verifiedAt?: string;
  rejectionReason?: string;
  documents: BusinessDocument[];
  declarationAccepted: boolean;
}

export interface BusinessProfile {
  id: string;
  userId: string;
  ownerPersonalDetails: OwnerPersonalDetails;
  businessType: BusinessType;
  businessName: string;
  legalBusinessName?: string;
  businessCategory: string;
  businessDescription: string;
  businessPhone: string;
  businessEmail?: string;
  website?: string;
  socialMediaLink?: string;
  logo?: string;
  employeeCount?: string;
  establishedYear?: string;
  // Conditional type-specific metadata
  specificDetails?: {
    // Restaurant / Cafe
    foodBusinessType?: string;
    serviceType?: string;
    workingHours?: string;
    // Supermarket / Retail
    retailCategory?: string;
    numberOfBranches?: string;
    // Startup / Company
    industry?: string;
    brandName?: string;
    hrContactName?: string;
    hrContactEmail?: string;
    // Agency
    registrationDetails?: string;
    industrySpecialization?: string;
  };
  location: BusinessLocation;
  verification: BusinessVerification;
  registrationStatus: 'DRAFT' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
}

export interface OwnerRegistrationProgress {
  currentStep: number; // 1 to 6
  ownerPersonalDetails: Partial<OwnerPersonalDetails>;
  businessType?: BusinessType;
  businessDetails: {
    businessName: string;
    legalBusinessName?: string;
    businessCategory: string;
    businessDescription: string;
    businessPhone: string;
    businessEmail?: string;
    website?: string;
    socialMediaLink?: string;
    logo?: string;
    employeeCount?: string;
    establishedYear?: string;
    specificDetails?: Record<string, any>;
  };
  location: Partial<BusinessLocation>;
  verification: Partial<BusinessVerification>;
  lastSavedAt: string;
}
