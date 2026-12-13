import {
  applyEventStyles,
  EventPhoto,
  RawEventItem,
  staticEvents,
  staticRawEvents,
} from "../data/events";
import { Member } from "../data/members";
import {
  getStaticProjectsByService,
  Project,
  ServiceCategory,
} from "../data/projects";

const SANITY_PROJECT_ID =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined)?.trim() ||
  "b4np1uii";
const SANITY_DATASET =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined)?.trim() ||
  "production";
const SANITY_API_VERSION = "2024-05-01";
const SANITY_USE_CDN =
  (import.meta.env.VITE_SANITY_USE_CDN as string | undefined)?.trim() !==
  "false";

/**
 * Quando `true` (padrão), mantém os cards estáticos originais do código
 * junto com os novos cards publicados no Sanity (sem duplicar títulos iguais).
 * Defina `VITE_SANITY_MERGE_STATIC=false` caso queira exibir APENAS o que estiver no Sanity.
 */
export const SANITY_MERGE_STATIC =
  (import.meta.env.VITE_SANITY_MERGE_STATIC as string | undefined)?.trim() !==
  "false";

const VALID_SERVICES = new Set<ServiceCategory>([
  "computacao",
  "websites",
  "sistemas-web",
  "app-mobile",
  "mecanica",
  "automacao",
  "prototipagem",
  "desenho-tecnico",
  "manutencao-equipamentos",
]);

export function isSanityConfigured(): boolean {
  if (!SANITY_PROJECT_ID) return false;
  if (SANITY_PROJECT_ID === "seu_project_id_aqui") return false;
  return /^[a-z0-9-]+$/.test(SANITY_PROJECT_ID);
}

function optimizeSanityImage(
  url: string | undefined | null,
  maxWidth: number,
): string | undefined {
  if (!url) return undefined;
  if (!url.includes("cdn.sanity.io") || /\.svg(\?|$)/i.test(url)) {
    return url;
  }
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}auto=format&fit=max&w=${maxWidth}&q=85`;
}

async function sanityFetch<T>(groqQuery: string): Promise<T | null> {
  if (!isSanityConfigured()) return null;

  const host = SANITY_USE_CDN ? "apicdn.sanity.io" : "api.sanity.io";
  const endpoint = `https://${SANITY_PROJECT_ID}.${host}/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(
    groqQuery,
  )}`;

  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      console.warn(
        `[Sanity CMS] Falha ao buscar dados (${response.status}): verifique VITE_SANITY_PROJECT_ID, VITE_SANITY_DATASET e CORS Origins no painel do Sanity.`,
      );
      return null;
    }

    const payload = (await response.json()) as { result?: T };
    return payload.result ?? null;
  } catch (error) {
    console.warn("[Sanity CMS] Erro de conexão, usando dados locais:", error);
    return null;
  }
}

interface SanityEventDTO {
  _id: string;
  caption?: string;
  src?: string;
}

interface SanityMemberDTO {
  name?: string;
  link?: string;
}

interface SanityProjectDTO {
  _id: string;
  title?: string;
  description?: string;
  info?: string;
  link?: string;
  services?: string[];
  img?: string;
  siteImage?: string;
  members?: Array<SanityMemberDTO | null>;
}

const EVENTS_QUERY = `*[_type == "evento" && defined(image.asset)] | order(coalesce(order, 9999) asc, _createdAt desc) {
  _id,
  caption,
  "src": image.asset->url
}`;

const PROJECTS_QUERY = `*[_type == "projeto" && defined(logo.asset)] | order(coalesce(order, 9999) asc, _createdAt desc) {
  _id,
  title,
  description,
  info,
  "link": coalesce(link, ""),
  services,
  "img": logo.asset->url,
  "siteImage": siteImage.asset->url,
  "members": coalesce(members[]->{ name, "link": coalesce(linkedin, "") }, [])
}`;

let cachedEventsPromise: Promise<RawEventItem[] | null> | null = null;
let cachedProjectsPromise: Promise<Project[] | null> | null = null;

function normalizeKey(value: string): string {
  return value.trim().toLowerCase();
}

export async function fetchSanityRawEvents(): Promise<RawEventItem[] | null> {
  if (!isSanityConfigured()) return null;

  if (!cachedEventsPromise) {
    cachedEventsPromise = sanityFetch<SanityEventDTO[]>(EVENTS_QUERY).then(
      (rows) => {
        if (!rows) return null;
        return rows
          .filter((row) => Boolean(row.caption && row.src))
          .map((row) => ({
            id: row._id,
            caption: row.caption!.trim(),
            src: optimizeSanityImage(row.src, 1200)!,
          }));
      },
    );
  }

  return cachedEventsPromise;
}

export async function fetchSanityProjects(): Promise<Project[] | null> {
  if (!isSanityConfigured()) return null;

  if (!cachedProjectsPromise) {
    cachedProjectsPromise = sanityFetch<SanityProjectDTO[]>(
      PROJECTS_QUERY,
    ).then((rows) => {
      if (!rows) return null;

      return rows
        .filter((row) => Boolean(row.title && row.img && row.info))
        .map((row): Project => {
          const validServices = (row.services ?? []).filter(
            (service): service is ServiceCategory =>
              VALID_SERVICES.has(service as ServiceCategory),
          );

          const validMembers: Member[] = (row.members ?? [])
            .filter((m): m is SanityMemberDTO => Boolean(m && m.name))
            .map((m) => ({
              name: m.name!.trim(),
              link: m.link?.trim() ?? "",
            }));

          return {
            id: row._id,
            title: row.title!.trim(),
            description: row.description?.trim() || undefined,
            img: optimizeSanityImage(row.img, 600)!,
            info: row.info!.trim(),
            link: row.link?.trim() ?? "",
            siteImage: optimizeSanityImage(row.siteImage, 1600),
            members: validMembers,
            services: validServices,
          };
        });
    });
  }

  return cachedProjectsPromise;
}

export function resolveEvents(cmsEvents: RawEventItem[] | null): EventPhoto[] {
  if (cmsEvents === null) {
    return staticEvents;
  }

  if (!SANITY_MERGE_STATIC) {
    return applyEventStyles(cmsEvents);
  }

  const cmsCaptions = new Set(cmsEvents.map((e) => normalizeKey(e.caption)));
  const remainingStatic = staticRawEvents.filter(
    (item) => !cmsCaptions.has(normalizeKey(item.caption)),
  );

  return applyEventStyles([...cmsEvents, ...remainingStatic]);
}

export function resolveProjectsForService(
  service: ServiceCategory,
  cmsProjects: Project[] | null,
): Project[] {
  const staticForService = getStaticProjectsByService(service);

  if (cmsProjects === null) {
    return staticForService;
  }

  const cmsForService = cmsProjects.filter((project) =>
    project.services.includes(service),
  );

  if (!SANITY_MERGE_STATIC) {
    return cmsForService;
  }

  const cmsTitles = new Set(cmsForService.map((p) => normalizeKey(p.title)));
  const remainingStatic = staticForService.filter(
    (project) => !cmsTitles.has(normalizeKey(project.title)),
  );

  return [...cmsForService, ...remainingStatic];
}
