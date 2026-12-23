"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { MemberCard } from "@/components/register/member-card";
import { SchoolField, UniversityField } from "@/components/register/institution-fields";
import { addMember, canAddMember, removeMember, type ErrorMap, type FormValues, type MemberValues } from "@/components/register/form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { makeLeader } from "./team-edit";

/**
 * What an organizer may change in a team: name, institution, and who is in it. Members can be
 * added, removed (not the leader: pick another first) and made leader. The category is fixed.
 * Errors show once a field has been left or a save was tried, as on the registration form.
 */
export function TeamEditForm({
  id,
  values,
  errors,
  submitted,
  onChange,
  onSubmit,
}: {
  id: string;
  values: FormValues;
  /** Local and server errors by path, e.g. `members.1.email` */
  errors: ErrorMap;
  /** A save was tried: show every error */
  submitted: boolean;
  onChange: (next: FormValues) => void;
  onSubmit: () => void;
}) {
  const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());
  const touch = (path: string) => setTouched((prev) => new Set(prev).add(path));
  const shown = (path: string) => (submitted || touched.has(path) ? errors[path] : undefined);

  const category = values.category;
  const sharedInstitution = category === "school" || category === "university";

  const patchMember = (index: number, patch: Partial<MemberValues>) =>
    onChange({ ...values, members: values.members.map((m, i) => (i === index ? { ...m, ...patch } : m)) });

  // Field paths are by position, so once members move, forget which ones had been left
  const rearrange = (next: FormValues) => {
    setTouched(new Set());
    onChange(next);
  };

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form id={id} noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Field label="Team name" error={shown("name")} required>
        {(control) => (
          <Input
            {...control}
            value={values.name}
            maxLength={60}
            onChange={(e) => onChange({ ...values, name: e.target.value })}
            onBlur={() => touch("name")}
          />
        )}
      </Field>

      {category === "school" && (
        <SchoolField
          value={values.institutionName}
          error={shown("institutionName")}
          onChange={(name) => onChange({ ...values, institutionName: name, institutionIsOther: false })}
          onBlur={() => touch("institutionName")}
        />
      )}
      {category === "university" && (
        <UniversityField
          name={values.institutionName}
          isOther={values.institutionIsOther}
          error={shown("institutionName")}
          onChange={({ name, isOther }) => onChange({ ...values, institutionName: name, institutionIsOther: isOther })}
          onBlur={() => touch("institutionName")}
        />
      )}
      {sharedInstitution && (
        <p className="-mt-3 text-caption text-haze">Every member&apos;s institution follows the team&apos;s.</p>
      )}

      {values.members.map((member, index) => (
        <MemberCard
          key={member.id ?? `new-${index}`}
          index={index}
          member={member}
          category={category}
          error={(field) => shown(`members.${index}.${field}`)}
          touch={(field) => touch(`members.${index}.${field}`)}
          onChange={(patch) => patchMember(index, patch)}
          onRemove={index === 0 ? undefined : () => rearrange(removeMember(values, index))}
          onMakeLeader={index === 0 ? undefined : () => rearrange(makeLeader(values, index))}
        />
      ))}

      {canAddMember(values) && (
        <Button type="button" variant="secondary" className="self-start max-sm:self-stretch" onClick={() => onChange(addMember(values))}>
          <Plus aria-hidden="true" className="size-4" />
          Add member
        </Button>
      )}
    </form>
  );
}
