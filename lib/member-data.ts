export type MemberData = {
  favourites: string[];
  recent: string[];
  searches: { label: string; href: string; createdAt: number }[];
};
const KEY = "mesothing-member-data";
const EMPTY: MemberData = { favourites: [], recent: [], searches: [] };

export function readMemberData(): MemberData {
  if (typeof window === "undefined") return EMPTY;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
      searches: Array.isArray(parsed.searches) ? parsed.searches : [],
    };
  } catch { return EMPTY; }
}

export function writeMemberData(data: MemberData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("mesothing-member-data"));
}

export function recordRecent(id: string) {
  const data = readMemberData();
  writeMemberData({ ...data, recent: [id, ...data.recent.filter(x => x !== id)].slice(0, 12) });
}

export function toggleFavourite(id: string) {
  const data = readMemberData();
  const favourites = data.favourites.includes(id)
    ? data.favourites.filter(x => x !== id)
    : [id, ...data.favourites];
  writeMemberData({ ...data, favourites });
  return favourites.includes(id);
}

export function saveMemberSearch(label: string, href: string) {
  const data = readMemberData();
  const searches = [{ label, href, createdAt: Date.now() }, ...data.searches.filter(x => x.href !== href)].slice(0, 10);
  writeMemberData({ ...data, searches });
}
