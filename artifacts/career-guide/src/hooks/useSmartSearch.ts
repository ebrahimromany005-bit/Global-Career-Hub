import { useEffect, useRef, useState, useCallback } from "react";
import Fuse, { type IFuseOptions, type FuseResult } from "fuse.js";

export type SearchItemType = "job" | "scholarship" | "immigration";

export interface SearchIndexItem {
  id: number;
  title: string;
  type: SearchItemType;
  country: string;
  subtitle: string;
  description: string;
  keywords: string;
  href: string;
  badge?: string;
}

export interface SearchIntent {
  type: SearchItemType | null;
  country: string | null;
  cleanQuery: string;
}

export interface SmartSearchResult {
  results: SearchIndexItem[];
  suggestions: SearchIndexItem[];
  intent: SearchIntent;
  hasResults: boolean;
  isIndexLoading: boolean;
}

const TYPE_KEYWORDS: Record<SearchItemType, string[]> = {
  job: ["job", "work", "career", "hire", "hiring", "position", "employment", "salary", "remote"],
  scholarship: ["scholarship", "study", "funded", "grant", "fellowship", "tuition", "academic", "university", "degree", "phd", "master"],
  immigration: ["visa", "immigration", "migrate", "residency", "permit", "green card", "travel", "relocate", "citizenship", "passport"],
};

const KNOWN_COUNTRIES = [
  "usa", "united states", "america", "us",
  "uk", "united kingdom", "britain", "england",
  "canada", "germany", "deutschland", "france", "netherlands", "holland",
  "australia", "sweden", "norway", "denmark", "finland", "switzerland",
  "ireland", "spain", "italy", "portugal", "belgium", "austria",
  "singapore", "japan", "south korea", "korea", "uae", "dubai",
  "new zealand", "brazil", "india", "china", "mexico",
];

const COUNTRY_DISPLAY: Record<string, string> = {
  "usa": "USA", "united states": "USA", "america": "USA", "us": "USA",
  "uk": "UK", "united kingdom": "UK", "britain": "UK", "england": "UK",
  "canada": "Canada", "germany": "Germany", "deutschland": "Germany",
  "france": "France", "netherlands": "Netherlands", "holland": "Netherlands",
  "australia": "Australia", "sweden": "Sweden", "norway": "Norway",
  "denmark": "Denmark", "finland": "Finland", "switzerland": "Switzerland",
  "ireland": "Ireland", "spain": "Spain", "italy": "Italy",
  "portugal": "Portugal", "belgium": "Belgium", "austria": "Austria",
  "singapore": "Singapore", "japan": "Japan",
  "south korea": "South Korea", "korea": "South Korea",
  "uae": "UAE", "dubai": "UAE", "new zealand": "New Zealand",
  "brazil": "Brazil", "india": "India", "china": "China", "mexico": "Mexico",
};

let cachedIndex: SearchIndexItem[] | null = null;
let cachedFuse: Fuse<SearchIndexItem> | null = null;
let fetchPromise: Promise<SearchIndexItem[]> | null = null;

const FUSE_OPTIONS: IFuseOptions<SearchIndexItem> = {
  keys: [
    { name: "title", weight: 3 },
    { name: "country", weight: 2 },
    { name: "subtitle", weight: 1.5 },
    { name: "keywords", weight: 1 },
    { name: "description", weight: 0.5 },
  ],
  threshold: 0.4,
  distance: 100,
  includeScore: true,
  minMatchCharLength: 2,
  ignoreLocation: true,
};

async function buildSearchIndex(): Promise<SearchIndexItem[]> {
  const BASE = import.meta.env.BASE_URL || "/";

  const [jobsRes, scholRes, immigRes] = await Promise.all([
    fetch(`${BASE}api/jobs?limit=600&page=1`),
    fetch(`${BASE}api/scholarships?limit=400&page=1`),
    fetch(`${BASE}api/immigration?limit=200&page=1`),
  ]);

  const [jobsData, scholData, immigData] = await Promise.all([
    jobsRes.ok ? jobsRes.json() : { jobs: [] },
    scholRes.ok ? scholRes.json() : { scholarships: [] },
    immigRes.ok ? immigRes.json() : { programs: [] },
  ]);

  const index: SearchIndexItem[] = [];

  for (const j of jobsData.jobs ?? []) {
    index.push({
      id: j.id,
      title: j.title,
      type: "job",
      country: j.country ?? "",
      subtitle: j.company ?? "",
      description: j.description ?? "",
      keywords: [j.category, j.location, j.jobType, j.company, j.country].filter(Boolean).join(" "),
      href: `/jobs/${j.id}`,
      badge: j.visaSponsorship ? "Visa Sponsored" : undefined,
    });
  }

  for (const s of scholData.scholarships ?? []) {
    index.push({
      id: s.id,
      title: s.title,
      type: "scholarship",
      country: s.country ?? "",
      subtitle: s.university ?? "",
      description: s.description ?? "",
      keywords: [s.field, s.level, s.fundingType, s.university, s.country].filter(Boolean).join(" "),
      href: `/scholarships/${s.id}`,
      badge: s.fundingType?.includes("Full") ? "Fully Funded" : undefined,
    });
  }

  for (const p of immigData.programs ?? []) {
    index.push({
      id: p.id,
      title: p.title,
      type: "immigration",
      country: p.country ?? "",
      subtitle: p.type ?? "",
      description: p.description ?? "",
      keywords: [p.type, p.country, "visa", "permit", "residency"].filter(Boolean).join(" "),
      href: `/immigration/${p.id}`,
    });
  }

  return index;
}

async function ensureIndex(): Promise<SearchIndexItem[]> {
  if (cachedIndex) return cachedIndex;
  if (fetchPromise) return fetchPromise;
  fetchPromise = buildSearchIndex().then((idx) => {
    cachedIndex = idx;
    cachedFuse = new Fuse(idx, FUSE_OPTIONS);
    return idx;
  });
  return fetchPromise;
}

export function detectIntent(query: string): SearchIntent {
  const q = query.toLowerCase().trim();

  let detectedType: SearchItemType | null = null;
  for (const [type, words] of Object.entries(TYPE_KEYWORDS)) {
    if (words.some((w) => q.includes(w))) {
      detectedType = type as SearchItemType;
      break;
    }
  }

  let detectedCountry: string | null = null;
  for (const country of KNOWN_COUNTRIES) {
    if (q.includes(country)) {
      detectedCountry = COUNTRY_DISPLAY[country] ?? null;
      break;
    }
  }

  const cleanQuery = q
    .replace(new RegExp(KNOWN_COUNTRIES.join("|"), "gi"), "")
    .replace(
      new RegExp([...Object.values(TYPE_KEYWORDS)].flat().join("|"), "gi"),
      ""
    )
    .replace(/\s+/g, " ")
    .trim() || query.trim();

  return { type: detectedType, country: detectedCountry, cleanQuery };
}

function rankResults(
  fuseResults: FuseResult<SearchIndexItem>[],
  intent: SearchIntent
): SearchIndexItem[] {
  const scored = fuseResults.map((r) => {
    let bonus = 0;
    if (intent.type && r.item.type === intent.type) bonus += 10;
    if (intent.country && r.item.country.toLowerCase() === intent.country.toLowerCase()) bonus += 5;
    const fuseScore = 1 - (r.score ?? 0.5);
    return { item: r.item, rank: fuseScore + bonus };
  });

  scored.sort((a, b) => b.rank - a.rank);

  const seen = new Set<string>();
  const unique: SearchIndexItem[] = [];
  for (const { item } of scored) {
    const key = `${item.type}-${item.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}

function getSuggestions(
  index: SearchIndexItem[],
  intent: SearchIntent
): SearchIndexItem[] {
  const seen = new Set<string>();
  const result: SearchIndexItem[] = [];

  const add = (items: SearchIndexItem[]) => {
    for (const item of items) {
      const key = `${item.type}-${item.id}`;
      if (!seen.has(key) && result.length < 10) {
        seen.add(key);
        result.push(item);
      }
    }
  };

  if (intent.type) {
    add(index.filter((i) => i.type === intent.type).slice(0, 5));
  }
  if (intent.country) {
    add(
      index
        .filter((i) => i.country.toLowerCase() === intent.country!.toLowerCase())
        .slice(0, 4)
    );
  }
  add(index.slice(0, 3));

  return result.slice(0, 10);
}

export function searchData(query: string, index: SearchIndexItem[], fuse: Fuse<SearchIndexItem>): {
  results: SearchIndexItem[];
  suggestions: SearchIndexItem[];
  intent: SearchIntent;
  hasResults: boolean;
} {
  const intent = detectIntent(query);
  const raw = fuse.search(intent.cleanQuery.length >= 2 ? intent.cleanQuery : query);
  const results = rankResults(raw, intent).slice(0, 10);
  const hasResults = results.length > 0;
  const suggestions = hasResults ? [] : getSuggestions(index, intent);
  return { results, suggestions, intent, hasResults };
}

function debounce<T extends (...args: Parameters<T>) => void>(fn: T, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function useSmartSearch(query: string): SmartSearchResult {
  const [isIndexLoading, setIsIndexLoading] = useState(false);
  const indexRef = useRef<SearchIndexItem[] | null>(cachedIndex);
  const fuseRef = useRef<Fuse<SearchIndexItem> | null>(cachedFuse);
  const [result, setResult] = useState<Omit<SmartSearchResult, "isIndexLoading">>({
    results: [],
    suggestions: [],
    intent: { type: null, country: null, cleanQuery: "" },
    hasResults: false,
  });

  const runSearch = useCallback(
    debounce((q: string, idx: SearchIndexItem[], fuse: Fuse<SearchIndexItem>) => {
      if (!q.trim()) {
        setResult({ results: [], suggestions: [], intent: { type: null, country: null, cleanQuery: "" }, hasResults: false });
        return;
      }
      const res = searchData(q, idx, fuse);
      setResult(res);
    }, 300),
    []
  );

  useEffect(() => {
    if (!query.trim()) {
      setResult({ results: [], suggestions: [], intent: { type: null, country: null, cleanQuery: "" }, hasResults: false });
      return;
    }

    if (indexRef.current && fuseRef.current) {
      runSearch(query, indexRef.current, fuseRef.current);
      return;
    }

    setIsIndexLoading(true);
    ensureIndex().then((idx) => {
      indexRef.current = idx;
      fuseRef.current = cachedFuse!;
      setIsIndexLoading(false);
      runSearch(query, idx, cachedFuse!);
    });
  }, [query, runSearch]);

  return { ...result, isIndexLoading };
}
