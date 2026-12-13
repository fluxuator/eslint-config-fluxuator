declare module '@semantic-release/release-notes-generator' {
  export function generateNotes(
    pluginConfig: { preset: string },
    context: {
      cwd: string
      options: { repositoryUrl: string }
      commits: { hash: string; message: string }[]
      lastRelease: { gitTag: string }
      nextRelease: { gitTag: string; version: string }
      logger: { log: (message: string) => void }
    }
  ): Promise<string>
}
