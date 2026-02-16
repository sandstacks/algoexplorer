export const GITHUB_TOKEN = (() => {
  if (typeof process !== "undefined" && process.env?.VITE_GITHUB_TOKEN) {
    return process.env.VITE_GITHUB_TOKEN;
  }
  return (import.meta as unknown as { env?: { VITE_GITHUB_TOKEN?: string } }).env
    ?.VITE_GITHUB_TOKEN;
})();


export const GH_HEADERS = { 'X-GitHub-Api-Version': '2022-11-28' } as const;