import type { CategoryId } from "@/lib/team-rules";

// The documents offered on the public page and in the team portal. To publish one, put the file
// in public/downloads/ and set `file`. Until then its button says the file isn't ready.

export type Download = {
  id: string;
  /** The button text */
  label: string;
  categories: CategoryId[];
  /** TODO(2027): waiting for the final files. `size` is shown to people on mobile data, e.g. "1.5 MB" */
  file: { href: string; format: "PDF" | "DOCX"; size: string } | null;
};

export const delegateBooklet: Download = {
  id: "delegate-booklet",
  label: "Download booklet",
  categories: ["school", "university", "open"],
  file: null,
};

export const proposalTemplates: Download[] = [
  { id: "proposal-school", label: "School template", categories: ["school"], file: null },
  { id: "proposal-university-open", label: "University & Open template", categories: ["university", "open"], file: null },
];

export const proposalTemplateFor = (category: CategoryId): Download =>
  proposalTemplates.find((t) => t.categories.includes(category))!;
