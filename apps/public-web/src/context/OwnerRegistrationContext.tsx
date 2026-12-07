import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  BusinessType,
  VerificationStatus,
  OwnerPersonalDetails,
  BusinessLocation,
  BusinessVerification,
  BusinessProfile,
  OwnerRegistrationProgress,
  BusinessDocument,
  BusinessBranch,
} from '../types';
import { useAuth } from './AuthContext';
import { useApp } from './AppContext';
import { saveBusinessToRegistry } from '../services/companyProfileService';

interface OwnerRegistrationContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  ownerPersonalDetails: Partial<OwnerPersonalDetails>;
  updateOwnerPersonalDetails: (details: Partial<OwnerPersonalDetails>) => void;
  businessType: BusinessType;
  setBusinessType: (type: BusinessType) => void;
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
  updateBusinessDetails: (details: Partial<OwnerRegistrationContextType['businessDetails']>) => void;
  location: Partial<BusinessLocation>;
  updateLocation: (loc: Partial<BusinessLocation>) => void;
  addBranch: (branch: Omit<BusinessBranch, 'id'>) => void;
  removeBranch: (branchId: string) => void;
  verification: Partial<BusinessVerification>;
  updateVerification: (ver: Partial<BusinessVerification>) => void;
  addDocument: (doc: BusinessDocument) => void;
  removeDocument: (docId: string) => void;
  submitForVerification: () => void;
  setDemoVerificationStatus: (status: VerificationStatus, rejectionReason?: string) => void;
  createBusinessProfile: () => BusinessProfile;
  savedBusinessProfile: BusinessProfile | null;
  resetDraft: () => void;
}

const OwnerRegistrationContext = createContext<OwnerRegistrationContextType | undefined>(undefined);

export const OwnerRegistrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loginAsOwner } = useAuth();
  const { showToast } = useApp();

  const userId = user?.id || 'owner-demo';
  const DRAFT_KEY = `jobnest_owner_draft_${userId}`;
  const PROFILE_KEY = `jobnest_owner_profile_${userId}`;

  // 1. Current Step
  const [currentStep, setCurrentStep] = useState<number>(1);

  // 2. Personal Details
  const [ownerPersonalDetails, setOwnerPersonalDetails] = useState<Partial<OwnerPersonalDetails>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: OwnerRegistrationProgress = JSON.parse(saved);
        if (parsed.ownerPersonalDetails) {
          return {
            ...parsed.ownerPersonalDetails,
            phone: user?.phone || parsed.ownerPersonalDetails.phone || '9876543210',
          };
        }
      }
    } catch {}
    return {
      fullName: user?.name && user.name !== 'Owner (Arun)' ? user.name : 'Arunachalam K',
      phone: user?.phone || '9876543210',
      email: 'arun.owner@greenbite.com',
      designation: 'Owner',
      contactPreference: 'Both',
    };
  });

  // 3. Business Type
  const [businessType, setBusinessType] = useState<BusinessType>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: OwnerRegistrationProgress = JSON.parse(saved);
        if (parsed.businessType) return parsed.businessType;
      }
    } catch {}
    return 'Restaurant / Hotel';
  });

  // 4. Business Information
  const [businessDetails, setBusinessDetails] = useState<OwnerRegistrationContextType['businessDetails']>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: OwnerRegistrationProgress = JSON.parse(saved);
        if (parsed.businessDetails) return parsed.businessDetails;
      }
    } catch {}
    return {
      businessName: 'GreenBite Restaurant & Cafe',
      legalBusinessName: 'GreenBite Foods & Hospitality LLP',
      businessCategory: 'Food and Beverage',
      businessDescription:
        'Popular vegetarian and multi-cuisine restaurant serving traditional breakfast, lunch thali, and evening tiffin in Rasipuram.',
      businessPhone: '9876543210',
      businessEmail: 'contact@greenbite.com',
      website: 'https://greenbitedining.com',
      socialMediaLink: 'https://instagram.com/greenbiterasipuram',
      employeeCount: '11–25 Employees',
      establishedYear: '2021',
      specificDetails: {
        foodBusinessType: 'Restaurant & Evening Tiffin',
        serviceType: 'Dine-In, Takeaway & Catering',
        workingHours: '7:00 AM – 10:30 PM',
      },
    };
  });

  // 5. Location & Branches
  const [location, setLocation] = useState<Partial<BusinessLocation>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: OwnerRegistrationProgress = JSON.parse(saved);
        if (parsed.location) return parsed.location;
      }
    } catch {}
    return {
      selectionType: 'MANUAL',
      country: 'India',
      state: 'Tamil Nadu',
      district: 'Namakkal',
      city: 'Rasipuram',
      areaLocality: 'Kacheri Street, Old Bus Stand',
      fullAddress: 'Door No. 14/B, Kacheri Street, Near Town Hall, Rasipuram',
      pincode: '637408',
      latitude: 11.4589,
      longitude: 78.1784,
      branches: [
        {
          id: 'branch-1',
          branchName: 'Main Branch - Town Center',
          contactNumber: '9876543210',
          fullAddress: '14/B, Kacheri Street, Rasipuram',
          city: 'Rasipuram',
          pincode: '637408',
          isPrimary: true,
        },
      ],
    };
  });

  // 6. Verification
  const [verification, setVerification] = useState<Partial<BusinessVerification>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: OwnerRegistrationProgress = JSON.parse(saved);
        if (parsed.verification) return parsed.verification;
      }
    } catch {}
    return {
      status: 'PENDING',
      referenceId: 'JN-VER-94821',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      documents: [
        {
          documentId: 'doc-1',
          documentType: 'FSSAI Food Safety License',
          documentNumber: '12421008000412',
          originalFileName: 'greenbite_fssai_license.pdf',
          fileSize: '1.2 MB',
          fileType: 'PDF',
          uploadedAt: 'Today',
          submissionStatus: 'UPLOADED',
        },
        {
          documentId: 'doc-2',
          documentType: 'Trade License / Shop Establishment',
          documentNumber: 'TN-RAS-2021-884',
          originalFileName: 'trade_license_rasipuram.jpg',
          fileSize: '850 KB',
          fileType: 'JPG',
          uploadedAt: 'Today',
          submissionStatus: 'UPLOADED',
        },
      ],
      declarationAccepted: true,
    };
  });

  // Saved Profile
  const [savedBusinessProfile, setSavedBusinessProfile] = useState<BusinessProfile | null>(() => {
    try {
      const profile = localStorage.getItem(PROFILE_KEY);
      if (profile) return JSON.parse(profile);
    } catch {}
    return null;
  });

  // Auto-Save Draft to LocalStorage
  useEffect(() => {
    const draft: OwnerRegistrationProgress = {
      currentStep,
      ownerPersonalDetails,
      businessType,
      businessDetails,
      location,
      verification,
      lastSavedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {
      console.error('Failed to save owner registration draft', e);
    }
  }, [
    currentStep,
    ownerPersonalDetails,
    businessType,
    businessDetails,
    location,
    verification,
    DRAFT_KEY,
  ]);

  // Ensure savedBusinessProfile is indexed in the shared registry on mount/change
  useEffect(() => {
    if (savedBusinessProfile) {
      saveBusinessToRegistry(savedBusinessProfile);
    }
  }, [savedBusinessProfile]);

  const syncSavedProfilePatch = (patch: Partial<BusinessProfile>) => {
    setSavedBusinessProfile((prev) => {
      if (!prev) return prev;
      const next: BusinessProfile = {
        ...prev,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
        saveBusinessToRegistry(next);
      } catch (e) {
        console.error('Failed to sync saved business profile', e);
      }
      return next;
    });
  };

  const updateOwnerPersonalDetails = (details: Partial<OwnerPersonalDetails>) => {
    setOwnerPersonalDetails((prev) => {
      const merged = { ...prev, ...details } as OwnerPersonalDetails;
      syncSavedProfilePatch({ ownerPersonalDetails: merged });
      return merged;
    });
  };

  const updateBusinessDetails = (details: Partial<OwnerRegistrationContextType['businessDetails']>) => {
    setBusinessDetails((prev) => {
      const merged = {
        ...prev,
        ...details,
        specificDetails: {
          ...prev.specificDetails,
          ...details.specificDetails,
        },
      };
      syncSavedProfilePatch({
        businessName: merged.businessName,
        legalBusinessName: merged.legalBusinessName,
        businessCategory: merged.businessCategory,
        businessDescription: merged.businessDescription,
        businessPhone: merged.businessPhone,
        businessEmail: merged.businessEmail,
        website: merged.website,
        socialMediaLink: merged.socialMediaLink,
        logo: merged.logo,
        employeeCount: merged.employeeCount,
        establishedYear: merged.establishedYear,
        specificDetails: merged.specificDetails,
      });
      return merged;
    });
  };

  const updateLocation = (loc: Partial<BusinessLocation>) => {
    setLocation((prev) => {
      const merged = { ...prev, ...loc } as BusinessLocation;
      syncSavedProfilePatch({ location: merged });
      return merged;
    });
  };

  const addBranch = (branch: Omit<BusinessBranch, 'id'>) => {
    const newBranch: BusinessBranch = {
      ...branch,
      id: `branch-${Date.now()}`,
    };
    setLocation((prev) => ({
      ...prev,
      branches: [...(prev.branches || []), newBranch],
    }));
    showToast(`Branch "${branch.branchName}" added! 🏢`);
  };

  const removeBranch = (branchId: string) => {
    setLocation((prev) => ({
      ...prev,
      branches: (prev.branches || []).filter((b) => b.id !== branchId),
    }));
    showToast('Branch removed.');
  };

  const updateVerification = (ver: Partial<BusinessVerification>) => {
    setVerification((prev) => ({ ...prev, ...ver }));
  };

  const addDocument = (doc: BusinessDocument) => {
    setVerification((prev) => ({
      ...prev,
      documents: [...(prev.documents || []), doc],
    }));
    showToast(`Document "${doc.originalFileName}" added! 📄`);
  };

  const removeDocument = (docId: string) => {
    setVerification((prev) => ({
      ...prev,
      documents: (prev.documents || []).filter((d) => d.documentId !== docId),
    }));
    showToast('Document removed.');
  };

  const submitForVerification = () => {
    const refId = `JN-VER-${Math.floor(10000 + Math.random() * 90000)}`;
    const updatedVer: BusinessVerification = {
      status: 'PENDING',
      referenceId: refId,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      documents: verification.documents || [],
      declarationAccepted: true,
    };
    setVerification(updatedVer);
    showToast('Business submitted for verification! Status: PENDING ⏳');
  };

  // Demo simulator for testing verified/rejected/suspended behavior
  const setDemoVerificationStatus = (status: VerificationStatus, rejectionReason?: string) => {
    setVerification((prev) => ({
      ...prev,
      status,
      rejectionReason: rejectionReason || (status === 'REJECTED' ? 'Trade license blurred; expiry date illegible.' : undefined),
    }));
    // Sync into saved profile and auth context
    if (savedBusinessProfile) {
      const updatedProfile: BusinessProfile = {
        ...savedBusinessProfile,
        verification: {
          ...savedBusinessProfile.verification,
          status,
          rejectionReason: rejectionReason || (status === 'REJECTED' ? 'Trade license blurred; expiry date illegible.' : undefined),
        },
      };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));
      setSavedBusinessProfile(updatedProfile);
    }
    showToast(`[Demo] Verification Status set to ${status}!`);
  };

  const resetDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
  };

  const createBusinessProfile = (): BusinessProfile => {
    const newProfile: BusinessProfile = {
      id: savedBusinessProfile?.id || `biz-${Date.now()}`,
      userId,
      ownerPersonalDetails: ownerPersonalDetails as OwnerPersonalDetails,
      businessType,
      businessName: businessDetails.businessName,
      legalBusinessName: businessDetails.legalBusinessName,
      businessCategory: businessDetails.businessCategory,
      businessDescription: businessDetails.businessDescription,
      businessPhone: businessDetails.businessPhone,
      businessEmail: businessDetails.businessEmail,
      website: businessDetails.website,
      socialMediaLink: businessDetails.socialMediaLink,
      logo: businessDetails.logo,
      employeeCount: businessDetails.employeeCount,
      establishedYear: businessDetails.establishedYear,
      specificDetails: businessDetails.specificDetails,
      location: location as BusinessLocation,
      verification: verification as BusinessVerification,
      registrationStatus: 'COMPLETED',
      createdAt: savedBusinessProfile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
      saveBusinessToRegistry(newProfile);
      setSavedBusinessProfile(newProfile);
      // Sync into AuthContext so owner home immediately displays business name and verification badge
      loginAsOwner(newProfile.ownerPersonalDetails.phone, newProfile.businessName);
    } catch (e) {
      console.error('Failed to commit business profile', e);
    }

    return newProfile;
  };

  return (
    <OwnerRegistrationContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        ownerPersonalDetails,
        updateOwnerPersonalDetails,
        businessType,
        setBusinessType,
        businessDetails,
        updateBusinessDetails,
        location,
        updateLocation,
        addBranch,
        removeBranch,
        verification,
        updateVerification,
        addDocument,
        removeDocument,
        submitForVerification,
        setDemoVerificationStatus,
        createBusinessProfile,
        savedBusinessProfile,
        resetDraft,
      }}
    >
      {children}
    </OwnerRegistrationContext.Provider>
  );
};

export const useOwnerRegistration = () => {
  const context = useContext(OwnerRegistrationContext);
  if (!context) {
    throw new Error('useOwnerRegistration must be used within an OwnerRegistrationProvider');
  }
  return context;
};
