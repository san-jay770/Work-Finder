import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Briefcase, Check, ChevronDown, Plus, Search, X } from 'lucide-react';

interface SearchableDropdownProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  allowCustom?: boolean;
  required?: boolean;
  error?: string;
}

export const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search job roles...',
  allowCustom = true,
  required = false,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setSearchQuery('');
    }
  }, [isOpen]);

  const allOptions = useMemo(() => {
    const base = [...options];
    if (value && !base.includes(value)) {
      base.unshift(value);
    }
    return Array.from(new Set(base));
  }, [options, value]);

  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allOptions;
    return allOptions.filter((opt) => opt.toLowerCase().includes(q));
  }, [allOptions, searchQuery]);

  const trimmedQuery = searchQuery.trim();
  const canUseCustom =
    allowCustom &&
    trimmedQuery.length >= 2 &&
    !allOptions.some((opt) => opt.toLowerCase() === trimmedQuery.toLowerCase());

  const handleSelect = (selectedValue: string) => {
    onChange(selectedValue);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div ref={containerRef} className="space-y-1.5 relative w-full">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-[#17231D]">
          {label} {required && <span className="text-[#DC4C4C]">*</span>}
        </label>
        {value && (
          <span className="text-[11px] font-bold text-[#008C52] truncate max-w-[180px]">
            Selected
          </span>
        )}
      </div>

      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2.5 transition ${
          error
            ? 'border-[#DC4C4C] bg-[#FEF2F2]'
            : isOpen
            ? 'border-[#008C52] bg-white ring-2 ring-[#008C52]/15'
            : 'border-[#E1EAE5] bg-[#F7FAF8] hover:border-[#13A66A]/60'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Briefcase className="w-4 h-4 text-[#008C52] shrink-0" />
          <span
            className={`text-xs sm:text-sm truncate ${
              value ? 'font-semibold text-[#17231D]' : 'text-[#718078]'
            }`}
          >
            {value || placeholder}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#718078] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#008C52]' : ''
          }`}
        />
      </button>

      {error && <p className="text-xs text-[#DC4C4C] font-medium">{error}</p>}

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          role="listbox"
          className="w-full rounded-2xl border border-[#E1EAE5] bg-white shadow-xl overflow-hidden z-30 animate-slideDownFade"
        >
          {/* Search Input */}
          <div className="p-2.5 bg-[#F7FAF8] border-b border-[#E1EAE5]">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#718078] absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (filteredOptions.length > 0) {
                      handleSelect(filteredOptions[0]);
                    } else if (canUseCustom) {
                      handleSelect(trimmedQuery);
                    }
                  }
                }}
                placeholder={searchPlaceholder}
                className="w-full h-9 pl-8 pr-8 text-xs rounded-lg border border-[#E1EAE5] bg-white text-[#17231D] focus:border-[#008C52] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear role search"
                  className="absolute right-2.5 text-[#718078] hover:text-[#17231D]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-60 overflow-y-auto divide-y divide-[#F1FAF5]">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = value === opt;
                return (
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    key={opt}
                    onClick={() => handleSelect(opt)}
                    className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs sm:text-[13px] transition ${
                      isSelected
                        ? 'bg-[#E7F6EE]/70 text-[#006B40] font-bold'
                        : 'text-[#17231D] hover:bg-[#F7FAF8] font-medium'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#008C52] shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-3 text-xs text-[#718078] text-center">
                No matching roles found.
              </div>
            )}

            {canUseCustom && (
              <button
                type="button"
                onClick={() => handleSelect(trimmedQuery)}
                className="w-full px-3.5 py-2.5 text-left flex items-center gap-2 text-xs font-bold text-[#008C52] bg-[#F1FAF5] hover:bg-[#E7F6EE] transition"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>Use custom role: &ldquo;{trimmedQuery}&rdquo;</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
