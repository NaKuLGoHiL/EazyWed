/** Option lists shared by the Candidates collection and the match finder. */
export const GENDERS = [
  { label: "Female", value: "female" },
  { label: "Male", value: "male" },
];

export const MARITAL = [
  { label: "Never married", value: "unmarried" },
  { label: "Divorced", value: "divorced" },
  { label: "Widowed", value: "widowed" },
];

/** Ordered lowest → highest, so "at least" filters can compare positions. */
export const EDUCATION = [
  { label: "School", value: "school" },
  { label: "Diploma", value: "diploma" },
  { label: "Graduate", value: "graduate" },
  { label: "Post-graduate", value: "postgraduate" },
  { label: "Professional (CA, MD, LLB…)", value: "professional" },
  { label: "Doctorate", value: "doctorate" },
];

export const DIET = [
  { label: "Vegetarian", value: "veg" },
  { label: "Jain", value: "jain" },
  { label: "Eggetarian", value: "egg" },
  { label: "Non-vegetarian", value: "nonveg" },
];

export const CANDIDATE_STATUS = [
  { label: "Active", value: "active" },
  { label: "On hold", value: "on-hold" },
  { label: "Matched", value: "matched" },
  { label: "Inactive", value: "inactive" },
];

export const labelOf = (list: { label: string; value: string }[], v?: string | null) =>
  list.find((o) => o.value === v)?.label ?? v ?? "";
