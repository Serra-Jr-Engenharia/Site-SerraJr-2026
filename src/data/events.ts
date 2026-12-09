import CentralRio25 from "../Assets/SobreNos/centralrio.jpeg";
import RJ7426 from "../Assets/SobreNos/rj76.jpg";
import ONDE26 from "../Assets/SobreNos/onde26.jpg";

export interface RawEventItem {
  id?: string;
  src: string;
  caption: string;
}

export interface EventPhoto extends RawEventItem {
  badgeColor: string;
  rotation: string;
  tapeColor: string;
}

const EVENT_STYLE_PRESETS = [
  {
    badgeColor: "bg-secondary-container",
    rotation: "-rotate-2",
    tapeColor: "bg-primary-fixed",
  },
  {
    badgeColor: "bg-primary-fixed",
    rotation: "rotate-1",
    tapeColor: "bg-secondary-fixed-dim",
  },
  {
    badgeColor: "bg-secondary-fixed-dim",
    rotation: "-rotate-1",
    tapeColor: "bg-secondary-container",
  },
] as const;

export function applyEventStyles(items: RawEventItem[]): EventPhoto[] {
  return items.map((item, index) => {
    const preset = EVENT_STYLE_PRESETS[index % EVENT_STYLE_PRESETS.length];
    return {
      ...item,
      ...preset,
    };
  });
}

export const staticRawEvents: RawEventItem[] = [
  {
    id: "static-centralrio-2025",
    src: CentralRio25,
    caption: "CentralRio 2025",
  },
  {
    id: "static-rj74-2026",
    src: RJ7426,
    caption: "RJ74º 2026",
  },
  {
    id: "static-onde-2026",
    src: ONDE26,
    caption: "ONDE 2026",
  },
];

export const staticEvents: EventPhoto[] = applyEventStyles(staticRawEvents);
