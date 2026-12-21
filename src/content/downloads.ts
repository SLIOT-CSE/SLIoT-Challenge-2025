import type { CategoryId } from "@/lib/team-rules";

// The documents offered on the public page and in the team portal. To publish one, put the file
// in public/downloads/ and set `file`. Until then its button says the file isn't ready.

export type Download = {
  id: string;
  /** The button text */
  label: string;
  categories: CategoryId[];
  /** null while there is no file yet. */
  file: { href: string } | null;
};

export const delegateBooklet: Download = {
  id: "delegate-booklet",
  label: "Download booklet",
  categories: ["school", "university", "open"],
  file: { href: "/downloads/SLIoT-2027-Delegate-Booklet.pdf" },
};

export const proposalTemplates: Download[] = [
  {
    id: "proposal-school",
    label: "School template",
    categories: ["school"],
    file: { href: "/downloads/SLIoT-2027-Proposal-Template-School.docx" },
  },
  {
    id: "proposal-university-open",
    label: "University & Open template",
    categories: ["university", "open"],
    file: { href: "/downloads/SLIoT-2027-Proposal-Template-University-Open.docx" },
  },
];

export const proposalTemplateFor = (category: CategoryId): Download =>
  proposalTemplates.find((t) => t.categories.includes(category))!;
