/**
 * Version comparison utilities
 *
 * Handles version strings with custom suffixes (e.g., "1.0.0-custom0")
 */

/**
 * Normalize version string by removing custom suffixes
 *
 * Examples:
 * - "0.14.0-0-custom0" -> "0.14.0-0"
 * - "0.14.0-0" -> "0.14.0-0"
 * - "1.2.3-beta.1-custom0" -> "1.2.3-beta.1"
 */
export function normalizeVersion(version: string): string {
  // Remove -custom0, -custom1, etc. suffixes
  return version.replace(/-custom\d+$/, '');
}

/**
 * Compare two version strings, ignoring custom suffixes
 *
 * @param version1 First version string
 * @param version2 Second version string
 * @returns true if versions match (ignoring custom suffixes), false otherwise
 */
export function compareVersionsIgnoringSuffix(version1: string, version2: string): boolean {
  return normalizeVersion(version1) === normalizeVersion(version2);
}
