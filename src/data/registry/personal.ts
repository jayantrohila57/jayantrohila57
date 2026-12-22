import type { NavItem } from "./navigation";
import { publicLinks } from "./public-links";

export const personalNav = {
  label: "Personal",
  href: "/personal",
  description: "Interests, hobbies, and my everyday technology setup",
  parent: "/about",
  kind: "page",
  keywords: [
    "interests",
    "hobbies",
    "setup",
    "gaming",
    "music",
    "photography",
    "devices",
  ],
} as const satisfies NavItem;

export type PersonalItem = {
  title: string;
  description: string;
  icon:
    | "music"
    | "guitar"
    | "game"
    | "cube"
    | "image"
    | "video"
    | "plant"
    | "walk"
    | "desktop"
    | "terminal"
    | "tablet"
    | "phone"
    | "controller";
  profiles?: readonly string[];
  href?: string;
};

export const personalPage = {
  nav: personalNav,
  eyebrow: "Profile / Beyond work",
  description:
    "A little about what I enjoy outside product engineering, what I experiment with, and the tools I use every day.",
  sections: [
    {
      id: "music",
      title: "Music",
      items: [
        {
          title: "Listening",
          description:
            "Discovering music, including Japanese music, and exploring my listening history through Spotify.",
          icon: "music",
          profiles: ["Spotify"],
          href: "/work/stats-on-spotify",
        },
        {
          title: "Guitar & chords",
          description: "Exploring chord progressions and music theory.",
          icon: "guitar",
        },
      ],
    },
    {
      id: "gaming",
      title: "Gaming & interactive worlds",
      items: [
        {
          title: "Gaming",
          description:
            "PC and cloud gaming, with a controller for games that feel better away from a keyboard.",
          icon: "game",
          profiles: ["Twitch"],
        },
        {
          title: "Game development",
          description:
            "Experimenting with minimalist voxel worlds, geometric movement, 3D graphics and game mechanics.",
          icon: "cube",
          href: "/work/cube",
        },
      ],
    },
    {
      id: "creative",
      title: "Photography & visual inspiration",
      items: [
        {
          title: "Visual inspiration",
          description:
            "Photography is one of my interests, alongside visual design and creative references.",
          icon: "image",
          profiles: ["Pinterest", "Instagram"],
        },
        {
          title: "Video & media",
          description: "Public media profiles and visual stories.",
          icon: "video",
          profiles: ["YouTube", "Instagram Reels"],
        },
      ],
    },
    {
      id: "hobbies",
      title: "Other interests",
      items: [
        {
          title: "Anime",
          description:
            "I enjoy anime and discussing Japanese music and media with other fans.",
          icon: "video",
          profiles: ["Reddit"],
        },
        {
          title: "Walking & the outdoors",
          description: "I enjoy long walks and exploring places on foot.",
          icon: "walk",
        },
        {
          title: "Gardening",
          description:
            "Exploring seasonal flowers, container gardening and simple planting setups.",
          icon: "plant",
        },
      ],
    },
    {
      id: "setup",
      title: "Everyday setup",
      items: [
        {
          title: "Mac mini",
          description:
            "A compact desktop for development and everyday computing.",
          icon: "desktop",
        },
        {
          title: "Linux workstation",
          description:
            "Ubuntu for development, command-line experiments, infrastructure labs and open-source work.",
          icon: "terminal",
          href: "/work/infra-lab",
        },
        {
          title: "Samsung Galaxy Tab A9",
          description:
            "Android tablet for media, reading and experimentation with secondary displays.",
          icon: "tablet",
        },
        {
          title: "iPhone",
          description: "Mobile device for everyday use.",
          icon: "phone",
        },
        {
          title: "DualSense controller",
          description:
            "PlayStation controller used for gaming and experimenting with gamepad controls.",
          icon: "controller",
        },
      ],
    },
  ],
} as const satisfies {
  nav: NavItem;
  eyebrow: string;
  description: string;
  sections: readonly {
    id: string;
    title: string;
    items: readonly PersonalItem[];
  }[];
};

export function personalProfileLinks(titles: readonly string[]) {
  return titles.flatMap((title) =>
    publicLinks
      .filter((link) => link.title === title)
      .map((link) => ({
        title: link.title,
        href: link.href,
        description: link.detail,
      })),
  );
}
