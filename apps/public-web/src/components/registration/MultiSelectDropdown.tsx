import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Plus, X } from 'lucide-react';

interface MultiSelectDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  allowCustom?: boolean;
  customPlaceholder?: string;
  required?: boolean;
}

export const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  label,
  options,
  selected,
  onChange,
  placeholder = 'Select options',
  allowCustom = true,
  customPlaceholder = 'Add custom option...',
  required = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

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

  const allOptions = Array.from(new Set([...options, ...selected]));

  const toggleOption = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((item) => item !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const handleAddCustom = () => {
    const clean = customInput.trim();
    if (!clean) return;
    if (!selected.includes(clean)) {
      onChange([...selected, clean]);
    }
    setCustomInput('');
  };

  return (
    <div ref={containerRef} className="space-y-2 relative w-full">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#17231D]">
          {label} {required && <span className="text-[#DC4C4C]">*</span>}
        </label>
        {selected.length > 0 && (
          <span className="text-[11px] font-bold text-[#008C52]">
            {selected.length} selected
          </span>
        )}
      </div>

      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
          isOpen
            ? 'border-[#008C52] bg-white ring-2 ring-[#008C52]/15'
            : 'border-[#E1EAE5] bg-[#F7FAF8] hover:border-[#13A66A]/60'
        }`}
      >
        <span
          className={`text-xs truncate ${
            selected.length > 0 ? 'font-semibold text-[#17231D]' : 'text-[#718078]'
          }`}
        >
          {selected.length > 0 ? selected.join(', ') : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#718078] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#008C52]' : ''
          }`}
        />
      </button>

      {/* Dropdown Checklist Panel */}
      {isOpen && (
        <div className="w-full rounded-xl border border-[#E1EAE5] bg-white shadow-lg overflow-hidden z-20">
          <div className="max-h-60 overflow-y-auto divide-y divide-[#F1FAF5]">
            {allOptions.map((opt) => {
              const isSelected = selected.includes(opt);
              return (
                <button
                  type="button"
                  key={opt}
                  onClick={() => toggleOption(opt)}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between text-xs transition ${
                    isSelected
                      ? 'bg-[#E7F6EE]/60 text-[#006B40] font-bold'
                      : 'text-[#17231D] hover:bg-[#F7FAF8] font-medium'
                  }`}
                >
                  <span>{opt}</span>
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                      isSelected
                        ? 'bg-[#008C52] border-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Add Custom Option Inside Dropdown */}
          {allowCustom && (
            <div className="p-2.5 bg-[#F7FAF8] border-t border-[#E1EAE5] flex items-center gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustom();
                  }
                }}
                placeholder={customPlaceholder}
                className="flex-1 h-9 px-3 text-xs rounded-lg border border-[#E1EAE5] bg-white focus:border-[#008C52] outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustom}
                className="px-3 h-9 rounded-lg bg-[#008C52] text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-[#006B40] transition shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          )}

          <div className="px-3 py-2 bg-white border-t border-[#E1EAE5] flex justify-end">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-xs font-bold text-[#008C52] hover:underline px-2 py-1"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Selected Tags Preview */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {selected.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => toggleOption(item)}
              className="px-2.5 py-1 rounded-lg bg-[#E7F6EE] border border-[#008C52]/25 text-[#006B40] text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-[#D1EFE0] transition"
            >
              <span>{item}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
