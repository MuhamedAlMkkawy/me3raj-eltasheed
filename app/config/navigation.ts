export interface PublicNavLink {
  to: string;
  labelAr: string;
  labelEn: string;
  icon?: string;
}

export const PUBLIC_NAV_LINKS: PublicNavLink[] = [
  { to: '/', labelAr: 'الرئيسية', labelEn: 'Home' },
  { to: '/about', labelAr: 'عن معراج التشييد', labelEn: 'About Us' },
  { to: '/services', labelAr: 'خدماتنا', labelEn: 'Services' },
  { to: '/projects', labelAr: 'أعمالنا ومشاريعنا', labelEn: 'Projects' },
  { to: '/contact', labelAr: 'اتصل بنا', labelEn: 'Contact Us' },
];
