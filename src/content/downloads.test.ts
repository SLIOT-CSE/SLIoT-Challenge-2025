import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { delegateBooklet, proposalTemplateFor, proposalTemplates } from "./downloads";

describe("downloads", () => {
  it("gives each category its own proposal template", () => {
    expect(proposalTemplateFor("school").id).toBe("proposal-school");
    expect(proposalTemplateFor("university").id).toBe("proposal-university-open");
    expect(proposalTemplateFor("open").id).toBe("proposal-university-open");
  });

  it("only links files that are in public/", () => {
    for (const { file } of [delegateBooklet, ...proposalTemplates]) {
      if (file) expect(existsSync(`public${decodeURIComponent(file.href)}`), file.href).toBe(true);
    }
  });
});
