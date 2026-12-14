import type {
  CompanyInfo,
  ContactMessage,
  HomepageContent,
  MediaItem,
  PageContent,
  Project,
  SeoSettings,
  Service,
  User,
  WebsiteSettings,
} from '~/types';
import companyProfile from './companyProfile.json';

interface InitialDataSchema {
  company: CompanyInfo;
  services: Service[];
  projects: Project[];
  homepage: HomepageContent;
}

const profile = companyProfile as InitialDataSchema;

export function getInitialData() {
  const initialUsers: Array<User & { passwordHash: string }> = [
    {
      id: 'usr_super_admin',
      name: 'المدير العام',
      email: 'admin@me3raj.sa',
      role: 'super_admin',
      active: true,
      passwordHash: '',
      createdAt: '2026-01-01T00:00:00Z',
    },
    {
      id: 'usr_editor',
      name: 'محرر المحتوى',
      email: 'editor@me3raj.sa',
      role: 'editor',
      active: true,
      passwordHash: '',
      createdAt: '2026-01-10T00:00:00Z',
    },
  ];

  const initialPages: PageContent[] = [
    {
      id: 'pg_about',
      slug: 'about',
      title: 'عن شركة معراج التشييد',
      subtitle: profile.company.tagline,
      content: `
        <h3>من نحن</h3>
        <p>${profile.company.description}</p>
        <h3>رؤيتنا</h3>
        <p>${profile.company.vision}</p>
        <h3>رسالتنا</h3>
        <p>${profile.company.mission}</p>
        <h3>مجالات العمل</h3>
        <ul>${(profile.company.workAreas || []).map((area) => `<li>${area}</li>`).join('')}</ul>
      `,
      metaTitle: 'عن معراج التشييد | شركة مقاولات سعودية',
      metaDescription: profile.company.description,
      active: true,
      updatedAt: '2026-01-01',
    },
  ];

  const initialSeo: SeoSettings = {
    defaultTitle: `${profile.company.nameAr} | حلول متكاملة في البناء والتشييد`,
    titleTemplate: `%s | ${profile.company.nameAr}`,
    defaultDescription: profile.company.description,
    defaultKeywords: 'معراج التشييد, مقاولات, بنية تحتية, خرسانة, منشآت معدنية, MEP, تشطيبات',
    ogImage: '/logo.png',
    twitterCard: 'summary_large_image',
  };

  const initialSettings: WebsiteSettings = {
    siteName: profile.company.nameAr,
    maintenanceMode: false,
    contactEmail: profile.company.email,
    notifyOnNewMessage: true,
    sheetsConnected: false,
    driveConnected: false,
  };

  const initialMessages: ContactMessage[] = [];
  const initialMedia: MediaItem[] = [];

  return {
    users: initialUsers,
    company: profile.company,
    services: profile.services,
    projects: profile.projects,
    homepage: profile.homepage,
    pages: initialPages,
    messages: initialMessages,
    media: initialMedia,
    seo: initialSeo,
    settings: initialSettings,
  };
}
