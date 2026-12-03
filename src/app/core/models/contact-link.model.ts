export interface ContactLink {
  readonly labelKey: string;
  readonly href: string;
  readonly icon?: string;
  readonly external: boolean;
  readonly download?: boolean;
}
