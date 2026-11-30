/** Stable renderer IDs: removing a choice must not change the remaining portraits. */
export const AVATARS = [
  { id: 0, name: "Sara" },
  { id: 2, name: "Sasha" },
] as const;

export const DEFAULT_AVATAR = 0;

/** A supported renderer ID, or the default for unset, removed or invalid IDs. */
export function avatarIndex(value: unknown): number {
  return AVATARS.some((avatar) => avatar.id === value)
    ? (value as number)
    : DEFAULT_AVATAR;
}
