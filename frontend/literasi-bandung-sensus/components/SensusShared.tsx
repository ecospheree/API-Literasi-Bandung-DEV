"use client";

import React from "react";

// ─── Shared types ──────────────────────────────────────────────────────────────────
type ChoiceType = "radio" | "checkbox";

interface ChoiceGroupProps {
  name: string;
  type: ChoiceType;
  options: string[];
  checked: string | string[];
  onChange: (name: string, value: string | string[]) => void;
  teal?: boolean;
  grid?: boolean;
  square?: boolean;
}

// ─── ChoiceGroup: renders styled radio / checkbox list ──────────────────────────
export function ChoiceGroup({
  name,
  type,
  options,
  checked,
  onChange,
  teal = false,
  grid = false,
  square = false,
}: ChoiceGroupProps) {
  const containerClass = [
    grid ? "s-choice-grid" : "s-choice-group",
    teal  ? "teal-choices" : "",
  ].join(" ");

  function handleClick(opt: string) {
    if (type === "radio") {
      onChange(name, opt);
    } else {
      const arr = Array.isArray(checked) ? checked : [];
      const next = arr.includes(opt)
        ? arr.filter((v) => v !== opt)
        : [...arr, opt];
      onChange(name, next);
    }
  }

  function isSelected(opt: string) {
    if (type === "radio") return checked === opt;
    return Array.isArray(checked) && checked.includes(opt);
  }

  return (
    <div className={containerClass}>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`s-choice-item${isSelected(opt) ? " selected" : ""}`}
          onClick={() => handleClick(opt)}
        >
          <div className={`s-choice-indicator${square ? " sq" : ""}`} />
          <span className="s-choice-text">{opt}</span>
        </button>
      ))}
    </div>
  );
}

// ─── MonthGrid ──────────────────────────────────────────────────────────────────
const MONTHS = [
  { label: "Mei",      name: "eventMei"       },
  { label: "Juni",     name: "eventJuni"      },
  { label: "Juli",     name: "eventJuli"      },
  { label: "Agustus",  name: "eventAgustus"   },
  { label: "September",name: "eventSeptember" },
  { label: "Oktober",  name: "eventOktober"   },
  { label: "November", name: "eventNovember"  },
  { label: "Desember", name: "eventDesember"  },
];

interface MonthGridProps {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}

export function MonthGrid({ values, onChange }: MonthGridProps) {
  return (
    <div className="s-month-grid">
      {MONTHS.map((m) => (
        <div key={m.name} className="s-month-cell">
          <div className="s-month-label">{m.label}</div>
          <input
            type="text"
            className="s-input"
            placeholder="—"
            value={values[m.name] ?? ""}
            onChange={(e) => onChange(m.name, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
