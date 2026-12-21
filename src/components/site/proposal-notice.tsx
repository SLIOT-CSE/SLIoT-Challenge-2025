import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { routes } from "@/content/navigation";
import { proposalTemplates } from "@/content/downloads";
import type { Deadlines } from "@/content/deadlines";
import { formatDayMonth, formatTime, teamPortalOpen } from "@/lib/competition";
import { Button } from "@/components/ui/button";
import { AuroraSignalBackdrop } from "@/components/site/aurora-signal-backdrop";
import { DownloadButton } from "@/components/site/download-button";
import { LiveDot } from "@/components/site/live-dot";

/**
 * Under the hero until the proposal deadline: the templates, and the way into the team portal
 * once it is open. It never says submissions are open before they are.
 */
export function ProposalNotice({ now, deadlines }: { now: Date; deadlines: Deadlines }) {
  if (now.getTime() > Date.parse(deadlines.proposalDue)) return null;
  const open = teamPortalOpen(now, deadlines);

  return (
    <section id="proposals" aria-labelledby="proposals-title" className="relative isolate scroll-mt-24 px-4 py-16 sm:px-8 lg:py-24">
      <AuroraSignalBackdrop particles={false} />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-panel bg-night/85 p-6 text-center ring-1 ring-mint/50 sm:p-8">
        <div className="flex flex-col items-center gap-2">
          <h2 id="proposals-title" className="text-balance text-title font-semibold text-foam sm:text-[1.625rem] sm:leading-tight">
            {open && <LiveDot />}{" "}
            {open
              ? "Proposal submissions are open"
              : `Proposal submissions open ${formatDayMonth(deadlines.proposalOpens)}, ${formatTime(deadlines.proposalOpens)}`}
          </h2>
          <p className="max-w-[52ch] text-pretty text-body text-haze">
            {open
              ? "Use the template for your category and upload your proposal as a PDF."
              : "Get a head start: write your proposal in the template for your category."}
          </p>
        </div>
        {open && (
          <Button asChild trailingIcon={<ArrowUpRight className="size-4" strokeWidth={1.75} />}>
            <Link href={routes.teamPortal}>Submit your proposal</Link>
          </Button>
        )}
        <ul className="flex w-full flex-col items-center gap-3 sm:flex-row sm:items-start sm:justify-center">
          {proposalTemplates.map((item) => (
            <li key={item.id}>
              <DownloadButton item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
