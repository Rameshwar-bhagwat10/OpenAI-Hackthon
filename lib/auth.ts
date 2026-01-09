// Role helpers
export function isAuthority(role: string) {
  return role === 'authority';
}

export function isCitizen(role: string) {
  return role === 'citizen';
}
