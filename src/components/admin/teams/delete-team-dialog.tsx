"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { NetworkError, deleteTeam, type TeamDetail } from "@/lib/data";
import { normaliseTeamCode } from "@/lib/team-code";

/** Says what goes, and asks for the team code before deleting */
export function DeleteTeamDialog({
  team,
  open,
  onOpenChange,
  onDeleted,
}: {
  team: TeamDetail;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}) {
  const toast = useToast();
  const [typed, setTyped] = useState("");
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const matches = normaliseTeamCode(typed) === team.code;
  const files = team.submissions.filter((s) => s.driveUrl);

  function change(next: boolean) {
    if (busy) return;
    setTyped("");
    setError(undefined);
    onOpenChange(next);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!matches || busy) return;
    setBusy(true);
    setError(undefined);
    try {
      const result = await deleteTeam(team.id, typed);
      if (!result.ok) return setError(result.error.message);
      toast({
        tone: "success",
        title: "Team deleted",
        description: files.length > 0 ? "Remove its proposal files from Drive by hand." : `${team.name} is gone.`,
      });
      setTyped("");
      onDeleted();
    } catch (e) {
      if (!(e instanceof NetworkError)) console.error(e);
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={change}
      title={`Delete ${team.name}?`}
      footer={
        <>
          <Button variant="ghost" onClick={() => change(false)} disabled={busy}>
            Cancel
          </Button>
          <Button type="submit" form="delete-team" variant="danger" loading={busy} disabled={!matches}>
            Delete team
          </Button>
        </>
      }
    >
      <form id="delete-team" onSubmit={submit} className="flex flex-col gap-4">
        <p className="text-small text-haze">
          This removes the team, its {team.members.length === 1 ? "member" : `${team.members.length} members`}, submissions and waiting
          emails. It can&apos;t be undone.
        </p>
        {files.length > 0 && (
          <div className="text-small text-haze">
            <p>Proposal files stay in Drive. Open them now if you need to remove them:</p>
            <ul className="mt-1">
              {files.map((s) => (
                <li key={s.id}>
                  <a href={s.driveUrl!} target="_blank" rel="noreferrer" className="break-all text-mint underline">
                    {s.fileName ?? `Version ${s.version}`}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-small text-haze">If you export to Google Sheets, export again afterwards.</p>
        <Field label={`Type ${team.code} to confirm`} error={error}>
          {(control) => <Input {...control} value={typed} autoComplete="off" spellCheck={false} onChange={(e) => setTyped(e.target.value)} />}
        </Field>
      </form>
    </Dialog>
  );
}
