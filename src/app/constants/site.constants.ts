export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly icon: string;
}

export const SITE_ORIGIN = 'https://jensbaumann.com';

export const CONTACT_EMAIL = 'info@jensbaumann.com';

export const LINKEDIN_LINK: SocialLink = {
  label: 'LinkedIn',
  url: 'https://www.linkedin.com/in/jens-baumann-7a6866315/',
  icon: 'faBrandLinkedin',
};

export const GITHUB_LINK: SocialLink = {
  label: 'GitHub',
  url: 'https://github.com/JensBaumannDev',
  icon: 'faBrandGithub',
};

export const JOBTRAIL_REPO_URL = 'https://github.com/JensBaumannDev/Jobtrail';

export const YOUTUBE_MUSIC_URL = 'https://www.youtube.com/@jensbaumann_music';

export const SOCIAL_LINKS: readonly SocialLink[] = [
  LINKEDIN_LINK,
  GITHUB_LINK,
  { label: 'Malt', url: 'https://www.malt.de/profile/jensbaumann', icon: 'maltIcon' },
];
