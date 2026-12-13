export const API_ENDPOINTS = {
  // Public data
  PUBLIC: {
    HOMEPAGE: '/api/public/homepage',
    COMPANY_INFO: '/api/public/company',
    SERVICES: '/api/public/services',
    SERVICE_BY_SLUG: (slug: string) => `/api/public/services/${slug}`,
    PROJECTS: '/api/public/projects',
    PROJECT_BY_ID: (id: string) => `/api/public/projects/${id}`,
    PAGES: '/api/public/pages',
    PAGE_BY_SLUG: (slug: string) => `/api/public/pages/${slug}`,
    CONTACT_SUBMIT: '/api/public/contact',
  },
} as const;
