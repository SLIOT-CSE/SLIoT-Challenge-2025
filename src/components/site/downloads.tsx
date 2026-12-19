import type { ReactNode } from "react";
import { delegateBooklet, proposalTemplates } from "@/content/downloads";
import { DownloadButton } from "@/components/site/download-button";

/** Under the live callout: the booklet (to read) and the proposal templates (to fill in), kept apart */
export function Downloads() {
  return (
    <section id="downloads" aria-labelledby="downloads-title" className="scroll-mt-24 px-4 pb-10 sm:px-8 lg:pb-14">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-panel text-center bg-night p-6 ring-1 ring-ocean sm:p-8">
        <h2 id="downloads-title" className="text-title font-semibold text-foam">
          Get your documents
        </h2>
        <div className="flex flex-col gap-6">
          <Group title="Delegate booklet" body="For every team. Read this first.">
            <DownloadButton item={delegateBooklet} />
          </Group>
          <div className="border-t border-ocean pt-6">
            <Group title="Proposal templates" body="Write your proposal in the one for your category.">
              {proposalTemplates.map((item) => (
                <DownloadButton key={item.id} item={item} />
              ))}
            </Group>
          </div>
        </div>
      </div>
    </section>
  );
}

function Group({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-body-lg font-semibold text-foam">{title}</h3>
        <p className="text-small text-haze">{body}</p>
      </div>
      <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-center">{children}</div>
    </div>
  );
}
