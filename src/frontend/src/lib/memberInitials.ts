export function memberInitials(displayName: string) {
  return displayName.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join('') || '?'
}
