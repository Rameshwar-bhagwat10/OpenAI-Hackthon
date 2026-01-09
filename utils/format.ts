export function formatCoordinates(lat: number, lng: number) {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

export function formatSeverity(severity: string) {
  return severity.charAt(0).toUpperCase() + severity.slice(1);
}
