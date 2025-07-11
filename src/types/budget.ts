export interface GuestCategory {
  id: string;
  label: string;
  guestCount: number;
  retailPrice: number;
  isCustom?: boolean;
}

export interface BudgetItem {
  id: string;
  category: string;
  subcategory: string;
  nights: number;
  estimatedCost: number;
  actualCost: number;
  isCustom?: boolean;
  isEditing?: boolean;
}

export interface FacilitatorCost {
  id: string;
  phase: string;
  description: string;
  cost: number;
}

export const BUDGET_CATEGORIES = [
  { name: "Accommodation", icon: "🛏️" },
  { name: "Tours & Experiences", icon: "🎟️" },
  { name: "Meals", icon: "🍽️" },
  { name: "Transport", icon: "🚐" },
  { name: "Miscellaneous", icon: "🧾" },
  { name: "Custom", icon: "⚙️" }
];

export const PHASE_OPTIONS = [
  "Pre-Event Planning",
  "Before Trip", 
  "During Trip",
  "After Trip",
  "Custom"
];