/**
 * Facts that identify PandaPath as an entity to search engines and AI
 * assistants: the profiles that are really live, and the company facts only
 * the owner can supply.
 *
 * Why this file exists: Organization `sameAs` is how Google and AI assistants
 * decide that "PandaPath" on LinkedIn, Clutch, GitHub and pandapath.in are one
 * company. It only helps when the links are real. A `sameAs` URL that 404s, or
 * that points at a profile that is not published yet, does harm. So nothing is
 * emitted unless it is marked 'live' here, and 'live' mirrors the status column
 * of docs/client-acquisition/account-tracker.csv.
 */

export type ProfileStatus = 'live' | 'not live';

export interface Profile {
    name: string;
    /** The public profile URL. Leave null until the profile exists. */
    url: string | null;
    status: ProfileStatus;
    note?: string;
}

export const PROFILES: Profile[] = [
    {
        name: 'LinkedIn company page',
        url: 'https://www.linkedin.com/company/112803281/',
        status: 'live',
        note: 'Already in the footer and in the previous sameAs. The tracker still says "not started" because the page exists but is incomplete.',
    },

    /*
     * PLACEHOLDERS, not published. To switch one on, put the real public URL in
     * `url`, set `status: 'live'`, and only after the account-tracker.csv row
     * for it says live. Do not add a profile you cannot open in a browser.
     * The order follows the tracker's priority column.
     */
    { name: 'Google Business Profile', url: null, status: 'not live', note: 'Use the Google Maps place URL once verified.' },
    { name: 'Clutch', url: null, status: 'not live' },
    { name: 'GoodFirms', url: null, status: 'not live' },
    { name: 'GitHub organisation', url: null, status: 'not live' },
    { name: 'YouTube channel', url: null, status: 'not live' },
    { name: 'Crunchbase', url: null, status: 'not live' },
    { name: 'DesignRush', url: null, status: 'not live' },
    { name: 'Techreviewer', url: null, status: 'not live' },
    { name: 'Upwork agency', url: null, status: 'not live' },
    { name: 'Contra', url: null, status: 'not live' },
];

/** Only profiles that are live and have a URL. This is what the schema emits. */
export const SAME_AS: string[] = PROFILES.filter((p) => {
    if (p.status === 'live' && !p.url) {
        // Fail the build rather than ship a half-filled profile.
        throw new Error(`lib/entity.ts: "${p.name}" is marked live but has no url`);
    }
    return p.status === 'live' && p.url;
}).map((p) => p.url as string);

/**
 * Company facts the site does not state anywhere yet. Left null on purpose:
 * the schema omits any field that is null, so nothing is invented. Fill in
 * only what the owner is happy to publish.
 */
export const ORG_FACTS: {
    /** ISO year or date, e.g. '2024' */
    foundingDate: string | null;
    /** A range is fine: { minValue: 2, maxValue: 10 } */
    numberOfEmployees: { minValue: number; maxValue: number } | null;
    /** The founder or owner, as they want to be shown publicly. */
    founder: { name: string; jobTitle: string; sameAs?: string[] } | null;
} = {
    foundingDate: null,
    numberOfEmployees: null,
    founder: null,
};
