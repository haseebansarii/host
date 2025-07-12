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
  facilitatorCount?: number;
  isSharedCost?: boolean; // true = shared across all guests, false = per facilitator
  notes?: string;
}

export interface FacilitatorPhase {
  phase: string;
  costs: FacilitatorCost[];
  facilitatorCount: number;
}

export const BUDGET_CATEGORIES = [
  { name: "Accommodation", icon: "bed" },
  { name: "Tours & Experiences", icon: "ticket" },
  { name: "Meals", icon: "utensils" },
  { name: "Transport", icon: "car" },
  { name: "Miscellaneous", icon: "file-text" },
  { name: "Custom", icon: "settings" }
];

export const PHASE_OPTIONS = [
  "Pre-Event Planning",
  "Before Trip", 
  "During Trip",
  "After Trip"
];