export interface SkillLine {
  readonly labelKey: string;
  readonly items: readonly string[];
}

export interface SkillGroup {
  readonly titleKey: string;
  readonly lines?: readonly SkillLine[];
  readonly chips?: readonly string[];
}
