/**
 * Version utility
 *
 * Provides version information from package.json combined with the current environment.
 */

import packageJson from '../package.json';

interface VersionInfo {
  version: string;
  environment: string;
  fullVersion: string;
}

/**
 * Get version information for the application
 */
export function getVersionInfo(): VersionInfo {
  const version = packageJson.version;
  const environment = process.env.NODE_ENV || 'development';
  const fullVersion = `v${version}+${environment}`;

  return {
    version,
    environment,
    fullVersion,
  };
}
