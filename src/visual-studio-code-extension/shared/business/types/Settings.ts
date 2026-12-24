// Must match the settings declared in package.json (contributes.configuration), without the "moodle-helper." prefix.
export interface Settings {
  openSubDirectories: boolean
  saveModifiedFiles: boolean
}
