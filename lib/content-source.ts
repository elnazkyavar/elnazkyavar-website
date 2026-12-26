import { contentPages, publications as localPublications, researchUpdates as localUpdates, type ContentPage, type Publication, type ResearchUpdate } from "./site-content-v2";
import { researchNote03 } from "./research-note-03";
import { researchNote04 } from "./research-note-04";
import { researchNote05 } from "./research-note-05";
import { researchNote06 } from "./research-note-06";
import { researchNote07 } from "./research-note-07";
import { querySanity, sanityConfigured } from "./sanity";

type PortableBlock = { _type?: string; children?: { text?: string }[] };
type SanityResearchNote = {
  title?: string; slug?: string; author?: string; date?: string; updatedAt?: string;
  excerpt?: string; body?: PortableBlock[]; tags?: string[]; featuredOnHome?: boolean;
};
type SanityUpdate = {
  category?: ResearchUpdate["category"]; title?: string; slug?: string; date?: string; dateLabel?: string;
  summary?: string; externalLink?: string; featuredOnHome?: boolean; tags?: string[];
};
type SanityTalk = { title?: string; role?: string; eventName?: string; date?: string; dateLabel?: string; location?: string; status?: string; externalOfficialUrl?: string; summary?: string };
type SanityProject = { title?: string; projectType?: string; status?: string; summary?: string; venueOrPublisher?: string; relatedThemes?: string[] };

const localResearchUpdates: ResearchUpdate[] = [...localUpdates.filter((item) => item.slug !== researchNote03.slug && item.slug !== researchNote04.slug && item.slug !== researchNote05.slug && item.slug !== researchNote06.slug && item.slug !== researchNote07.slug), researchNote03, researchNote04, researchNote05, researchNote06, researchNote07];

function displayDate(iso?: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

function bodyToParagraphs(body?: PortableBlock[]) {
  return (body ?? []).filter((block) => block._type === "block").map((block) => (block.children ?? []).map((child) => child.text ?? "").join("").trim()).filter(Boolean);
}

export async function getPublications(): Promise<Publication[]> {
  const records = await querySanity<Publication[]>(`*[_type == "publication"] | order(displayOrder asc, coalesce(publicationDate, string(year) + "-01-01") desc){title,"slug":slug.current,authors,journal,year,"status":publicationStatus,articleType,doi,externalUrl,"summary":coalesce(summary,abstract),"themes":researchThemes,featured,publicationDate}`, localPublications);
  return records.length ? records : localPublications;
}

export async function getResearchUpdates(): Promise<ResearchUpdate[]> {
  if (!sanityConfigured) return localResearchUpdates;
  const [notes, updates] = await Promise.all([
    querySanity<SanityResearchNote[]>(`*[_type == "researchNote"] | order(displayOrder asc, date desc){title,"slug":slug.current,author,date,"updatedAt":_updatedAt,excerpt,body,tags,featuredOnHome}`, []),
    querySanity<SanityUpdate[]>(`*[_type == "professionalUpdate"] | order(displayOrder asc, coalesce(date, dateLabel) desc){category,title,"slug":coalesce(slug.current,relatedPublication->slug.current,relatedProject->slug.current,relatedTalk->slug.current),date,dateLabel,"summary":summary,"externalLink":coalesce(externalLink,relatedPublication->externalUrl,relatedTalk->externalOfficialUrl),featuredOnHome,"tags":coalesce(tags,relatedPublication->researchThemes,relatedProject->relatedThemes,[])}`, []),
  ]);
  const mappedNotes: ResearchUpdate[] = notes.filter((note) => note.title && note.slug && note.date && note.excerpt).map((note) => ({
    title: note.title!, slug: note.slug!, date: displayDate(note.date), dateIso: note.date!, modifiedDateIso: note.updatedAt?.slice(0, 10),
    contentType: "researchNote", category: "Research Note", author: note.author ?? "Dr. Elnaz Kyavar", shortSummary: note.excerpt!,
    fullBody: bodyToParagraphs(note.body), tags: note.tags ?? [], featuredOnHome: Boolean(note.featuredOnHome),
    video: localResearchUpdates.find((local) => local.slug === note.slug)?.video,
  }));
  const typeByCategory: Record<string, ResearchUpdate["contentType"]> = { "New Paper": "newPaper", "Accepted Paper": "acceptedPaper", "Conference Update": "conferenceUpdate", "Professional Update": "professionalUpdate" };
  const mappedUpdates: ResearchUpdate[] = updates.filter((update) => update.title && update.category && (update.date || update.dateLabel) && update.summary).map((update) => ({
    title: update.title!, slug: update.slug ?? update.title!.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    date: update.dateLabel ?? displayDate(update.date), dateIso: update.date, contentType: typeByCategory[update.category!] ?? "professionalUpdate", category: update.category!,
    shortSummary: update.summary!, externalLink: update.externalLink, tags: update.tags ?? [], featuredOnHome: Boolean(update.featuredOnHome),
  }));
  // Keep local Research Notes authoritative for the series so a partial Sanity
  // result cannot hide RN03/RN04/RN05/RN06/RN07. Sanity notes with matching slugs are replaced
  // by the complete local versions (including their video metadata).
  const localNotes = localResearchUpdates.filter((item) => item.contentType === "researchNote");
  const localNoteSlugs = new Set(localNotes.map((item) => item.slug));
  const combined = [
    ...mappedNotes.filter((item) => !localNoteSlugs.has(item.slug)),
    ...localNotes,
    ...mappedUpdates,
  ];
  return combined.length ? combined : localResearchUpdates;
}

export async function getContentPage(slug: string): Promise<ContentPage | undefined> {
  const page = contentPages.find((item) => item.slug === slug);
  if (!page || !sanityConfigured) return page;
  if (slug === "publications") {
    const publications = await getPublications();
    return { ...page, sections: publications.map((publication) => ({ number: publication.status === "Accepted" ? "ACCEPTED" : String(publication.year), title: publication.title, body: publication.summary, meta: [`Authors: ${publication.authors.join(", ")}`, `Journal: ${publication.journal}`, `Type: ${publication.articleType}`, `Themes: ${publication.themes.join(" · ")}`], link: { label: "View publication", href: `/publications/${publication.slug}` } })) };
  }
  if (slug === "talks-conferences") {
    const talks = await querySanity<SanityTalk[]>(`*[_type == "talk"] | order(displayOrder asc, coalesce(date, dateLabel) desc){title,role,eventName,date,dateLabel,location,status,externalOfficialUrl,summary}`, []);
    if (!talks.length) return page;
    return { ...page, sections: talks.filter((talk) => talk.title).map((talk) => ({ number: (talk.date ?? talk.dateLabel)?.match(/\d{4}/)?.[0] ?? "—", title: talk.title!, body: talk.summary ?? "", meta: [`Role: ${talk.role ?? ""}`, `Event: ${talk.eventName ?? ""}`, `Location: ${talk.location ?? ""}`, `Dates: ${talk.dateLabel ?? displayDate(talk.date)}`, `Status: ${talk.status ?? ""}`], ...(talk.externalOfficialUrl ? { link: { label: "Official speaker listing", href: talk.externalOfficialUrl } } : {}) })) };
  }
  if (slug === "projects") {
    const projects = await querySanity<SanityProject[]>(`*[_type == "project"] | order(displayOrder asc, _updatedAt desc){title,projectType,status,summary,venueOrPublisher,relatedThemes}`, []);
    if (!projects.length) return page;
    return { ...page, sections: projects.filter((project) => project.title).map((project, index) => ({ number: String(index + 1).padStart(2, "0"), title: project.title!, body: project.summary ?? "", points: project.relatedThemes })) };
  }
  return page;
}
