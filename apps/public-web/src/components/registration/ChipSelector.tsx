import React, { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';

interface ChipSelectorProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  allowCustom?: boolean;
  customPlaceholder?: string;
  multiSelect?: boolean;
  required?: boolean;
}

export const ChipSelector: React.FC<ChipSelectorProps> = ({
  label,
  options,
  selected,
  onChange,
  allowCustom = true,
  customPlaceholder = 'Add custom option...',
  multiSelect = true,
  required = false,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleToggle = (opt: string) => {
    if (multiSelect) {
      if (selected.includes(opt)) {
        onChange(selected.filter((s) => s !== opt));
      } else {
        onChange([...selected, opt]);
      }
    } else {
      onChange([opt]);
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInput.trim();
    if (clean && !selected.includes(clean)) {
      if (multiSelect) {
        onChange([...selected, clean]);
      } else {
        onChange([clean]);
      }
      setCustomInput('');
      setShowInput(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#17231D]">
          {label} {required && <span className="text-[#DC4C4C]">*</span>}
        </label>
        {multiSelect && selected.length > 0 && (
          <span className="text-[11px] font-bold text-[#008C52]">
            {selected.length} selected
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = selected.includes(opt);
          return (
            <button
              type="button"
              key={opt}
              onClick={() => handleToggle(opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-[#008C52] text-white shadow-xs ring-1 ring-[#006B40]'
                  : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5] hover:bg-gray-100'
              }`}
            >
              <span>{opt}</span>
              {isSelected && <Check className="w-3.5 h-3.5" />}
            </button>
          );
        })}

        {/* Custom chips that are selected but not in standard options */}
        {selected
          .filter((s) => !options.includes(s))
          .map((custom) => (
            <button
              type="button"
              key={custom}
              onClick={() => handleToggle(custom)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#008C52] text-white shadow-xs flex items-center gap-1.5"
            >
              <span>{custom}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}

        {allowCustom && !showInput && (
          <button
            type="button"
            onClick={() => setShowInput(true)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#008C52] bg-[#E7F6EE] hover:bg-[#D1EFE0] transition flex items-center gap-1 border border-dashed border-[#13A66A]"
          >
            <Plus className="w-3 h-3" />
            <span>Add other</span>
          </button>
        )}
      </div>

      {showInput && (
        <form onSubmit={handleAddCustom} className="flex gap-2 mt-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder={customPlaceholder}
            className="flex-1 h-9 px-3 text-xs rounded-lg border border-[#008C52] outline-none"
            autoFocus
          />
          <button
            type="submit"
            className="px-3 h-9 bg-[#008C52] text-white text-xs font-bold rounded-lg"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => {
              setShowInput(false);
              setCustomInput('');
            }}
            className="px-2 h-9 text-xs text-[#718078] hover:text-[#17231D]"
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};
