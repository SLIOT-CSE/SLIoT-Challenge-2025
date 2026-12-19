import type { Metadata } from "next";
import { AppHeader } from "@/components/app/app-header";
import { AuroraSignalBackdrop } from "@/components/site/aurora-signal-backdrop";
import { TeamPortal } from "@/components/team/team-portal";

export const metadata: Metadata = {
  title: "Team portal",
  description: "Log in with your team code to submit your SLIoT Challenge 2027 proposal and prototype.",
  robots: { index: false, follow: true },
};

export default function TeamPage() {
  return (
    // isolate: keeps the backdrop above the page background and behind the content
    <div className="relative isolate min-h-svh">
      {/* The hero's aurora and particles, held still behind the portal while it scrolls */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <AuroraSignalBackdrop />
      </div>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 pt-4 pb-24 sm:px-8 sm:pt-8">
        <TeamPortal />
      </main>
    </div>
  );
}
