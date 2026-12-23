import { toInput, validate, type ErrorMap, type FormValues, type MemberValues } from "@/components/register/form";
import type { TeamDetail, TeamEditInput } from "@/lib/data";

// The team edit form reuses the registration form's values and rules, so a fix is held to the
// same standard as the original. Category can't change, so it stays fixed throughout.

export function toFormValues(team: TeamDetail): FormValues {
  const members: MemberValues[] = team.members.map((m) => ({
    id: m.id,
    fullName: m.fullName,
    whatsapp: m.whatsapp,
    email: m.email,
    nic: m.nic ?? "",
    institutionType: team.category === "open" ? m.institutionType : "",
    institutionName: team.category === "open" ? (m.institutionName ?? "") : "",
    institutionIsOther: team.category === "open" ? m.institutionIsOther : false,
  }));
  return {
    name: team.name,
    category: team.category,
    institutionName: team.institutionName ?? "",
    institutionIsOther: team.institutionIsOther,
    members,
  };
}

/** What `updateTeam` takes: the same as registration without the category */
export function toEditInput(values: FormValues): TeamEditInput {
  const input = toInput(values);
  return {
    name: input.name,
    institutionName: input.institutionName,
    institutionIsOther: input.institutionIsOther,
    // The schema's input has no ids, so put them back, position by position
    members: input.members.map((m, i) => ({ ...m, id: values.members[i].id })),
  };
}

/** Moves a member to the front, which makes them the team leader */
export function makeLeader(values: FormValues, index: number): FormValues {
  const chosen = values.members[index];
  if (!chosen || index === 0) return values;
  return { ...values, members: [chosen, ...values.members.filter((_, i) => i !== index)] };
}

/** Who joins, who leaves and who takes over, to confirm before saving */
export function membershipChanges(before: FormValues, after: FormValues) {
  const name = (m: MemberValues) => m.fullName.trim() || m.email.trim();
  return {
    added: after.members.filter((m) => m.id === undefined).map(name),
    removed: before.members.filter((m) => !after.members.some((n) => n.id === m.id)).map(name),
    newLeader: after.members[0].id === before.members[0].id && after.members[0].id !== undefined ? null : name(after.members[0]),
  };
}

/** Whether anything differs from what the team has now */
export function isDirty(initial: FormValues, current: FormValues): boolean {
  return JSON.stringify(initial) !== JSON.stringify(current);
}

export function editErrors(values: FormValues): ErrorMap {
  return validate(values);
}
