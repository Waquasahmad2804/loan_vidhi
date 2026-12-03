/** Insurance lines offered on loanvidhi.com — kept in sync for nav + section. */
export const INSURANCE_PRODUCTS = [
  {
    id: "life",
    name: "Life Insurance",
    tagline: "Financial security for your loved ones",
    highlight: "Term & traditional plans from leading insurers",
    iconKey: "shield",
  },
  {
    id: "health",
    name: "Health Insurance",
    tagline: "Hospital bills covered, worry aside",
    highlight: "Individual, family floater & senior citizen plans",
    iconKey: "check",
  },
  {
    id: "motor",
    name: "Motor Insurance",
    tagline: "Comprehensive cover for your vehicle",
    highlight: "Car & two-wheeler — third-party and comprehensive",
    iconKey: "truck",
  },
  {
    id: "travel",
    name: "Travel Insurance",
    tagline: "Travel with confidence, domestic or abroad",
    highlight: "Trip cancellation, medical & baggage protection",
    iconKey: "sparkles",
  },
  {
    id: "home",
    name: "Home Insurance",
    tagline: "Protect your home and belongings",
    highlight: "Structure, contents & natural calamity cover",
    iconKey: "home",
  },
];

export const INSURANCE_TYPE_NAMES = INSURANCE_PRODUCTS.map((p) => p.name);

export function isInsuranceProduct(name) {
  return INSURANCE_TYPE_NAMES.includes(name);
}

/** Simple step-1 options per insurance line (label + values). */
export const INSURANCE_DETAIL_OPTIONS = {
  "Life Insurance": {
    label: "Plan type",
    default: "Term plan",
    options: ["Term plan", "Traditional plan", "Not sure — need advice"],
  },
  "Health Insurance": {
    label: "Who to cover",
    default: "Individual",
    options: ["Individual", "Family floater", "Parents / senior citizen"],
  },
  "Motor Insurance": {
    label: "Vehicle type",
    default: "Car",
    options: ["Car", "Two-wheeler", "Commercial vehicle"],
  },
  "Travel Insurance": {
    label: "Trip type",
    default: "Domestic",
    options: ["Domestic", "International"],
  },
  "Home Insurance": {
    label: "What to cover",
    default: "Owned home",
    options: ["Owned home", "Rented home", "Contents only"],
  },
};