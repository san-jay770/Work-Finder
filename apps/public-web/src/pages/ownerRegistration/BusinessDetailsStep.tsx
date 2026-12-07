import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Upload, Trash2 } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

const CATEGORIES_LIST = [
  'Retail',
  'Food and Beverage',
  'IT and Software',
  'Manufacturing',
  'Delivery and Logistics',
  'Education',
  'Healthcare',
  'Construction',
  'Hospitality',
  'Other',
];

export const BusinessDetailsStep: React.FC = () => {
  const navigate = useNavigate();
  const { businessType, businessDetails, updateBusinessDetails } = useOwnerRegistration();
  const { showToast } = useApp();

  // Common fields
  const [businessName, setBusinessName] = useState(businessDetails.businessName || '');
  const [legalName, setLegalName] = useState(businessDetails.legalBusinessName || '');
  const [category, setCategory] = useState(businessDetails.businessCategory || 'Food and Beverage');
  const [phone, setPhone] = useState(businessDetails.businessPhone || '9876543210');
  const [email, setEmail] = useState(businessDetails.businessEmail || '');
  const [website, setWebsite] = useState(businessDetails.website || '');
  const [social, setSocial] = useState(businessDetails.socialMediaLink || '');
  const [logo, setLogo] = useState(businessDetails.logo || '');
  const [desc, setDesc] = useState(businessDetails.businessDescription || '');
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [employees, setEmployees] = useState(businessDetails.employeeCount || '11–25 Employees');
  const [established, setEstablished] = useState(businessDetails.establishedYear || '2021');

  // Conditional fields
  const [foodType, setFoodType] = useState(businessDetails.specificDetails?.foodBusinessType || 'Restaurant & Tiffin');
  const [serviceType, setServiceType] = useState(businessDetails.specificDetails?.serviceType || 'Dine-In, Takeaway');
  const [workingHours, setWorkingHours] = useState(businessDetails.specificDetails?.workingHours || '7:00 AM – 10:30 PM');

  const [retailCategory, setRetailCategory] = useState(businessDetails.specificDetails?.retailCategory || 'Supermarket & FMCG');
  const [branchCount, setBranchCount] = useState(businessDetails.specificDetails?.numberOfBranches || '1');

  const [industry, setIndustry] = useState(businessDetails.specificDetails?.industry || 'Technology');
  const [brandName, setBrandName] = useState(businessDetails.specificDetails?.brandName || '');
  const [hrName, setHrName] = useState(businessDetails.specificDetails?.hrContactName || '');
  const [hrEmail, setHrEmail] = useState(businessDetails.specificDetails?.hrContactEmail || '');

  const [error, setError] = useState('');

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP, SVG).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Company logo must be smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogo(reader.result);
        updateBusinessDetails({ logo: reader.result });
        showToast('Company logo updated!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (!businessName.trim()) {
      setError('Business Name is required');
      return;
    }

    if (!phone.trim()) {
      setError('Business Contact Number is required');
      return;
    }

    if (!desc.trim()) {
      setError('Please provide a short business description.');
      return;
    }

    updateBusinessDetails({
      businessName: businessName.trim(),
      legalBusinessName: legalName.trim() || undefined,
      businessCategory: category,
      businessPhone: phone.trim(),
      businessEmail: email.trim() || undefined,
      website: website.trim() || undefined,
      socialMediaLink: social.trim() || undefined,
      logo: logo.trim() || undefined,
      businessDescription: desc.trim(),
      employeeCount: employees,
      establishedYear: established,
      specificDetails: {
        foodBusinessType: foodType,
        serviceType,
        workingHours,
        retailCategory,
        numberOfBranches: branchCount,
        industry,
        brandName,
        hrContactName: hrName,
        hrContactEmail: hrEmail,
      },
    });

    showToast('Business information saved! Step 3 complete.');
    navigate('/owner/register/location');
  };

  const isFoodType = businessType === 'Restaurant / Hotel' || businessType === 'Tea Shop / Cafe';
  const isRetail = businessType === 'Supermarket' || businessType === 'Retail Store';
  const isCorporate = businessType === 'Startup' || businessType === 'Registered Company';

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col">
            {/* Step 3 Header */}
            <OwnerStepHeader
              step={3}
              title="Tell Us About Your Business"
              description="Add your business information so workers can understand your company."
              backFallbackUrl="/owner/register/business-type"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-4">
              {/* Company Image / Logo Upload */}
              <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#E1EAE5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#E1EAE5] flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                    {logo ? (
                      <img
                        src={logo}
                        alt={businessName || 'Company logo'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Building2 className="w-7 h-7 text-[#718078]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#17231D]">Company Logo / Image</div>
                    <p className="text-[11px] text-[#718078] mt-0.5">
                      PNG, JPG or WebP (max 2 MB). Shown on your company profile page.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{logo ? 'Change Image' : 'Upload Logo'}</span>
                  </button>
                  {logo && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogo('');
                        updateBusinessDetails({ logo: undefined });
                      }}
                      aria-label="Remove company logo"
                      className="p-2 rounded-xl border border-[#E1EAE5] bg-white text-[#DC4C4C] hover:bg-[#FEF2F2] transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Common Field: Business Name */}
              <TextInput
                label="Business / Trade Name *"
                placeholder="e.g. GreenBite Restaurant & Cafe"
                value={businessName}
                onChange={(e) => {
                  setBusinessName(e.target.value);
                  setError('');
                }}
                required
              />

              {/* Legal Name (Optional) */}
              <TextInput
                label="Legal Entity Name (Optional)"
                placeholder="e.g. GreenBite Foods & Hospitality LLP"
                value={legalName}
                onChange={(e) => setLegalName(e.target.value)}
              />

              {/* Category & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Industry Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                  >
                    {CATEGORIES_LIST.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <TextInput
                  label="Contact Number *"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              {/* Business Description */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-[#17231D]">
                    Business Description *
                  </label>
                  <span className="text-[11px] text-[#718078]">{desc.length}/500</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe your business, what services you provide, and the team environment..."
                  className="w-full p-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none focus:bg-white focus:border-[#008C52] transition resize-none"
                  required
                />
              </div>

              {/* Conditional Section 1: Food Business Fields */}
              {isFoodType && (
                <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Food & Hospitality Specifics
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Service Format"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      placeholder="e.g. Dine-In, Quick Service"
                    />
                    <TextInput
                      label="Operating Hours"
                      value={workingHours}
                      onChange={(e) => setWorkingHours(e.target.value)}
                      placeholder="e.g. 7:00 AM – 10:00 PM"
                    />
                  </div>
                </div>
              )}

              {/* Conditional Section 2: Retail / Supermarket Fields */}
              {isRetail && (
                <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Retail & Store Setup
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Retail Category"
                      value={retailCategory}
                      onChange={(e) => setRetailCategory(e.target.value)}
                      placeholder="e.g. FMCG, Textiles"
                    />
                    <TextInput
                      label="Number of Branches"
                      type="number"
                      value={branchCount}
                      onChange={(e) => setBranchCount(e.target.value)}
                      placeholder="e.g. 1"
                    />
                  </div>
                </div>
              )}

              {/* Conditional Section 3: Corporate / Startup Fields */}
              {isCorporate && (
                <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Corporate & HR Details
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Brand / App Name"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. TechNova"
                    />
                    <TextInput
                      label="HR Contact Name"
                      value={hrName}
                      onChange={(e) => setHrName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                    />
                  </div>
                  <TextInput
                    label="HR Email"
                    type="email"
                    value={hrEmail}
                    onChange={(e) => setHrEmail(e.target.value)}
                    placeholder="e.g. careers@company.com"
                  />
                </div>
              )}

              {/* Team Size & Year Established */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Team / Employee Count
                  </label>
                  <select
                    value={employees}
                    onChange={(e) => setEmployees(e.target.value)}
                    className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                  >
                    <option value="1–5 Employees">1–5 Employees (Small)</option>
                    <option value="6–10 Employees">6–10 Employees</option>
                    <option value="11–25 Employees">11–25 Employees</option>
                    <option value="26–50 Employees">26–50 Employees</option>
                    <option value="50+ Employees">50+ Employees</option>
                  </select>
                </div>

                <TextInput
                  label="Year Established"
                  value={established}
                  onChange={(e) => setEstablished(e.target.value)}
                  placeholder="e.g. 2021"
                />
              </div>

              {/* Business Email & Online Presence */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextInput
                  label="Business Email (Optional)"
                  type="email"
                  placeholder="contact@yourcompany.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <TextInput
                  label="Company Website (Optional)"
                  placeholder="https://yourcompany.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <TextInput
                label="Instagram / Social Link (Optional)"
                placeholder="https://instagram.com/..."
                value={social}
                onChange={(e) => setSocial(e.target.value)}
              />

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Business Location
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
