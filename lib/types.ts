export type Social = { label: string; url: string };

export type IntroItem = { label: string; href: string; image: string };

export type MediaItem = { src: string; poster?: string | null };

export type Work = {
  slug: string;
  type: "photo" | "video";
  topName: string;
  bottomName: string;
  cover: string;
  videoSrc?: string | null;
  items: MediaItem[];
};

export type SiteContent = {
  site: {
    brandLine1: string;
    brandLine2: string;
    metaTitle: string;
    metaDescription: string;
    footerLeft: string;
    footerCreditLabel: string;
    footerCreditUrl: string;
  };
  socials: Social[];
  intro: IntroItem[];
  works: Work[];
  about: {
    heading: string;
    mission: string;
    portrait: string;
    paragraphs: string[];
  };
};
