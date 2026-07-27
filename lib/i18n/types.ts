export type Locale = "en" | "es";

export type LogEntry = {
  id: string;
  bearing: string;
  role: string;
  org: string;
  period: string;
  points: string[];
  stack?: string[];
};

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export type ProjectStatusKey = "shipped" | "in-progress" | "confidential";

export type Project = {
  id: string;
  name: string;
  role: string;
  statusKey: ProjectStatusKey;
  summary: string;
  points: string[];
  stack: string[];
  crew?: string;
  honors?: string[];
  links?: { label: string; href: string }[];
  locked?: boolean;
  epithet: string;
};

export type EducationEntry = {
  degree: string;
  school: string;
  period: string;
  honors: string[];
};

export type WaypointCopy = { bearing: string; title: string; subtitle: string };

export type Content = {
  profile: {
    name: string;
    shortName: string;
    role: string;
    location: string;
    tagline: string;
    summary: string;
    email: string;
    linkedin: string;
    github: string;
    linkedinLabel: string;
    githubLabel: string;
  };
  nav: {
    logBook: string;
    arsenal: string;
    treasures: string;
    honors: string;
    contact: string;
  };
  hero: {
    kicker: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1: string;
    stat2: string;
    stat3: string;
  };
  waypoints: {
    logBook: WaypointCopy;
    arsenal: WaypointCopy;
    treasures: WaypointCopy;
    honors: WaypointCopy;
    contact: WaypointCopy;
  };
  logBook: LogEntry[];
  arsenal: SkillGroup[];
  treasures: Project[];
  education: EducationEntry;
  ui: {
    wantedLabel: string;
    tapShip: string;
    voyageShipLabel: string;
    lineIsOpen: string;
    tapToAnswer: string;
    ringTone: string;
    contactIntro: string;
    sealedNote: string;
    tapFruit: string;
    sealedTapAnyway: string;
    statusShipped: string;
    statusInProgress: string;
    statusConfidential: string;
    footerTagline: string;
    themeToLight: string;
    themeToDark: string;
    copy: string;
    copied: string;
    closeModal: string;
    openMenu: string;
    closeMenu: string;
    notFoundTitle: string;
    notFoundMessage: string;
    notFoundCta: string;
    githubLive: string;
    githubRepos: string;
    githubFollowers: string;
    githubUnavailable: string;
    contactFormOr: string;
    contactFormName: string;
    contactFormEmail: string;
    contactFormMessage: string;
    contactFormSubmit: string;
    contactFormSending: string;
    contactFormSuccess: string;
    contactFormError: string;
  };
};
