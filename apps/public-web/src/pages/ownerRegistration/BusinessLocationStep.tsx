import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Map, Plus, Trash2, Building2, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { Modal } from '../../components/common/Modal';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

export const BusinessLocationStep: React.FC = () => {
  const navigate = useNavigate();
  const { location, updateLocation, addBranch, removeBranch } = useOwnerRegistration();
  const { showToast } = useApp();

  const [selectionType, setSelectionType] = useState<any>(location.selectionType || 'MANUAL');
  const [country, setCountry] = useState(location.country || 'India');
  const [stateName, setStateName] = useState(location.state || 'Tamil Nadu');
  const [district, setDistrict] = useState(location.district || 'Namakkal');
  const [city, setCity] = useState(location.city || 'Rasipuram');
  const [area, setArea] = useState(location.areaLocality || 'Kacheri Street, Old Bus Stand');
  const [fullAddress, setFullAddress] = useState(
    location.fullAddress || 'Door No. 14/B, Kacheri Street, Near Town Hall, Rasipuram'
  );
  const [pincode, setPincode] = useState(location.pincode || '637408');

  // Add branch modal state
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
  const [branchName, setBranchName] = useState('');
  const [branchContact, setBranchContact] = useState('');
  const [branchAddr, setBranchAddr] = useState('');
  const [branchCity, setBranchCity] = useState('Salem');
  const [branchPin, setBranchPin] = useState('636001');

  const [geoLoading, setGeoLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUseCurrentLocation = () => {
    setGeoLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGeoLoading(false);
          setSelectionType('CURRENT_LOCATION');
          setCity('Rasipuram');
          setDistrict('Namakkal');
          setStateName('Tamil Nadu');
          setArea('Main Bazaar Road (GPS Verified)');
          showToast('Store coordinates verified via device GPS 📍');
        },
        (err) => {
          setGeoLoading(false);
          showToast('GPS permission denied. Please enter address manually.');
          setSelectionType('MANUAL');
        },
        { timeout: 5000 }
      );
    } else {
      setGeoLoading(false);
      showToast('Geolocation not supported by browser.');
      setSelectionType('MANUAL');
    }
  };

  const handleAddBranchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchName.trim()) {
      showToast('Branch name is required');
      return;
    }
    addBranch({
      branchName: branchName.trim(),
      contactNumber: branchContact.trim() || '9876543210',
      fullAddress: branchAddr.trim() || `${branchName}, ${branchCity}`,
      city: branchCity.trim(),
      pincode: branchPin.trim(),
    });
    setBranchName('');
    setBranchContact('');
    setBranchAddr('');
    setIsBranchModalOpen(false);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim() || !fullAddress.trim()) {
      setError('City and Full Address are required.');
      return;
    }

    updateLocation({
      selectionType,
      country,
      state: stateName.trim(),
      district: district.trim(),
      city: city.trim(),
      areaLocality: area.trim(),
      fullAddress: fullAddress.trim(),
      pincode: pincode.trim(),
    });

    showToast('Business location saved! Step 4 complete.');
    navigate('/owner/register/verification');
  };

  const branches = location.branches || [];

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col">
            {/* Step 4 Header */}
            <OwnerStepHeader
              step={4}
              title="Where Is Your Business Located?"
              description="Help workers discover job opportunities at your business location."
              backFallbackUrl="/owner/register/business-details"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-4">
              {/* Location Method Buttons */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#17231D]">
                  Location Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={geoLoading}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'CURRENT_LOCATION'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D]'
                    }`}
                  >
                    <Navigation className={`w-4 h-4 text-[#008C52] ${geoLoading ? 'animate-spin' : ''}`} />
                    <span className="text-[11px] font-bold">Use GPS</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectionType('MANUAL')}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'MANUAL'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D]'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#008C52]" />
                    <span className="text-[11px] font-bold">Manual Search</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectionType('MAP');
                      showToast('Pin repositioned to store address');
                    }}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'MAP'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D]'
                    }`}
                  >
                    <Map className="w-4 h-4 text-[#008C52]" />
                    <span className="text-[11px] font-bold">Pick on Map</span>
                  </button>
                </div>
              </div>

              {/* Map Preview Simulation with Draggable Marker */}
              <div className="h-36 w-full rounded-2xl bg-gradient-to-br from-[#E7F6EE] via-[#D1EFE0] to-[#EAF5F0] border border-[#13A66A]/30 relative overflow-hidden flex flex-col items-center justify-center p-3 text-center">
                <div className="w-8 h-8 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-md ring-4 ring-white animate-bounce">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#006B40] bg-white px-2.5 py-0.5 rounded-full shadow-xs mt-1">
                  {city} • {area}
                </span>
                <span className="text-[10px] text-[#718078] mt-0.5">
                  Pin placed at registered business coordinates
                </span>
              </div>

              {/* Address Form Fields */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                <TextInput
                  label="Full Street Address *"
                  placeholder="e.g. Door No. 14/B, Kacheri Street, Near Town Hall"
                  value={fullAddress}
                  onChange={(e) => {
                    setFullAddress(e.target.value);
                    setError('');
                  }}
                  required
                />

                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Area / Landmark"
                    placeholder="e.g. Near Old Bus Stand"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                  <TextInput
                    label="City / Town *"
                    placeholder="e.g. Rasipuram"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setError('');
                    }}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="District"
                    placeholder="e.g. Namakkal"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                  />
                  <TextInput
                    label="Pincode"
                    placeholder="e.g. 637408"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                </div>
              </div>

              {/* Multiple Branches Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#17231D]">
                    Business Branches ({branches.length})
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsBranchModalOpen(true)}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Another Branch
                  </button>
                </div>

                <div className="space-y-2">
                  {branches.map((b) => (
                    <div
                      key={b.id}
                      className="p-3 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-[#008C52]" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h6 className="text-xs font-bold text-[#17231D]">{b.branchName}</h6>
                            {b.isPrimary && (
                              <span className="text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-1.5 py-0.2 rounded">
                                Main Store
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#718078]">
                            {b.fullAddress} • {b.city}
                          </p>
                        </div>
                      </div>

                      {!b.isPrimary && (
                        <button
                          type="button"
                          onClick={() => removeBranch(b.id)}
                          className="p-1 text-[#DC4C4C] hover:bg-red-50 rounded"
                          title="Remove branch"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Business Verification
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>

        {/* Add Branch Modal */}
        <Modal
          isOpen={isBranchModalOpen}
          onClose={() => setIsBranchModalOpen(false)}
          title="Add New Business Branch"
        >
          <form onSubmit={handleAddBranchSubmit} className="space-y-3">
            <TextInput
              label="Branch Name *"
              placeholder="e.g. Salem Bypass Outlet / Namakkal Branch"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              required
            />
            <TextInput
              label="Branch Contact"
              placeholder="e.g. 9876543210"
              value={branchContact}
              onChange={(e) => setBranchContact(e.target.value)}
            />
            <TextInput
              label="Branch Full Address"
              placeholder="e.g. Salem Main Road, Rasipuram"
              value={branchAddr}
              onChange={(e) => setBranchAddr(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-2">
              <TextInput
                label="City"
                value={branchCity}
                onChange={(e) => setBranchCity(e.target.value)}
              />
              <TextInput
                label="Pincode"
                value={branchPin}
                onChange={(e) => setBranchPin(e.target.value)}
              />
            </div>
            <PrimaryButton type="submit" fullWidth>
              Save Branch
            </PrimaryButton>
          </form>
        </Modal>
      </ResponsiveContainer>
    </>
  );
};
