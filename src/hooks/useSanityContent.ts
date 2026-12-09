import { useEffect, useState } from "react";
import { EventPhoto, staticEvents } from "../data/events";
import {
  getStaticProjectsByService,
  Project,
  ServiceCategory,
} from "../data/projects";
import {
  fetchSanityProjects,
  fetchSanityRawEvents,
  isSanityConfigured,
  resolveEvents,
  resolveProjectsForService,
  SANITY_MERGE_STATIC,
} from "../Services/sanity";

export function useEvents(): { events: EventPhoto[]; isLoading: boolean } {
  const configured = isSanityConfigured();
  const [events, setEvents] = useState<EventPhoto[]>(() =>
    configured && !SANITY_MERGE_STATIC ? [] : staticEvents,
  );
  const [isLoading, setIsLoading] = useState<boolean>(configured);

  useEffect(() => {
    if (!configured) return;

    let cancelled = false;
    fetchSanityRawEvents()
      .then((cmsEvents) => {
        if (!cancelled) {
          setEvents(resolveEvents(cmsEvents));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [configured]);

  return { events, isLoading };
}

export function useProjectsByService(service: ServiceCategory): {
  projects: Project[];
  isLoading: boolean;
} {
  const configured = isSanityConfigured();
  const [projects, setProjects] = useState<Project[]>(() =>
    configured && !SANITY_MERGE_STATIC
      ? []
      : getStaticProjectsByService(service),
  );
  const [isLoading, setIsLoading] = useState<boolean>(configured);

  useEffect(() => {
    if (!configured) {
      setProjects(getStaticProjectsByService(service));
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    fetchSanityProjects()
      .then((cmsProjects) => {
        if (!cancelled) {
          setProjects(resolveProjectsForService(service, cmsProjects));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [configured, service]);

  return { projects, isLoading };
}
