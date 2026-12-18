// Domain-ownership verification tags (rendered into <head> on every page via the root layout).
//
// Pinterest: claims terrapayx.com for the Halfpine business account (@halfpinehq). Pinterest
// checks the domain root. A domain can be claimed by only one Pinterest account, so this ties
// terrapayx.com to Halfpine (accepted for M-1; a future Halfpine domain would free it).
// This is a static ownership token only: no Pinterest tag, pixel or script.
export const PINTEREST_DOMAIN_VERIFY = '6a9c3403b4873a79d3ea835914b27edc';

export const siteVerification = {
  other: { 'p:domain_verify': PINTEREST_DOMAIN_VERIFY },
};
