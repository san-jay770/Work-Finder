import React, { useState } from 'react';
import { Check, Plus, Sparkles, X } from 'lucide-react';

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

  const handleAddCustom = () => {
    const clean = customInput.trim();
    if (!clean) return;
    if (!selected.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      if (multiSelect) {
        onChange([...selected, clean]);
      } else {
        onChange([clean]);
      }
    }
    setCustomInput('');
    setShowInput(false);
  };

  const cleanLabel = label.replace(/\s*\*$/, '');

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FBF9] border border-[#E1EAE5] space-y-4 w-full min-w-0">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs sm:text-sm font-bold text-[#17231D] flex items-center gap-1.5 min-w-0">
          <Sparkles className="w-4 h-4 text-[#008C52] shrink-0" />
          <span className="truncate">
            {cleanLabel} {required && <span className="text-[#DC4C4C]">*</span>}
          </span>
        </label>
        {multiSelect && (
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${
              selected.length > 0
                ? 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/25'
                : 'bg-white text-[#718078] border-[#E1EAE5]'
            }`}
          >
            {selected.length} selected
          </span>
        )}
      </div>

      {/* Selected Chips Preview */}
      {multiSelect && selected.length > 0 && (
        <div className="p-3 rounded-xl bg-white border border-[#E1EAE5] space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078] block">
            Selected Skills
          </span>
          <div className="flex flex-wrap gap-2">
            {selected.map((skill) => (
              <button
                type="button"
                key={skill}
                onClick={() => handleToggle(skill)}
                aria-label={`Remove ${skill}`}
                className="max-w-full px-3 py-1.5 rounded-full text-xs font-bold bg-[#E7F6EE] text-[#006B40] border border-[#008C52]/30 hover:bg-[#D1EFE0] transition inline-flex items-center gap-1.5"
              >
                <span className="truncate">{skill}</span>
                <X className="w-3.5 h-3.5 shrink-0 text-[#008C52]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Available Skill Options */}
      <div className="space-y-2">
        <span className="text-[11px] font-semibold text-[#718078] block">
          Tap to select or remove
        </span>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const isSelected = selected.includes(opt);
            return (
              <button
                type="button"
                key={opt}
                onClick={() => handleToggle(opt)}
                className={`max-w-full px-3 py-1.5 rounded-xl text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#008C52] text-white shadow-xs ring-1 ring-[#006B40]'
                    : 'bg-white text-[#17231D] border border-[#E1EAE5] hover:border-[#13A66A]/60 hover:bg-[#F1FAF5]'
                }`}
              >
                <span className="truncate">{opt}</span>
                {isSelected ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Plus className="w-3 h-3 shrink-0 text-[#718078]" />
                )}
              </button>
            );
          })}

          {allowCustom && !showInput && (
            <button
              type="button"
              onClick={() => setShowInput(true)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-[#008C52] bg-white hover:bg-[#E7F6EE] transition inline-flex items-center gap-1.5 border border-dashed border-[#13A66A]"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>Add Custom Skill</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Add Custom Skill */}
      {showInput && (
        <div className="flex flex-col xs:flex-row gap-2 pt-1">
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
            className="flex-1 min-w-0 h-10 px-3 text-xs rounded-xl border border-[#008C52] bg-white text-[#17231D] outline-none"
            autoFocus
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleAddCustom}
              className="px-4 h-10 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => {
                setShowInput(false);
                setCustomInput('');
              }}
              className="px-3 h-10 text-xs font-semibold text-[#718078] hover:text-[#17231D] rounded-xl border border-[#E1EAE5] bg-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
