const imageUrl = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1400&q=85`;

const demoImages = {
  construction: imageUrl("photo-1504307651254-35680f356dfd"),
  infrastructure: imageUrl("photo-1504307651254-35680f356dfd"),
  concrete: imageUrl("photo-1503387762-592deb58ef4e"),
  steel: imageUrl("photo-1486406146926-c627a92ad1ab"),
  mep: imageUrl("photo-1621905251918-48416bd8575a"),
  finishing: imageUrl("photo-1600607687939-ce8a6c25118c"),
};

const serviceImages: Record<string, string> = {
  "infrastructure-works": demoImages.infrastructure,
  "concrete-works": demoImages.concrete,
  "steel-structure-works": demoImages.steel,
  "mep-works": demoImages.mep,
  "finishing-works": demoImages.finishing,
};

export const demoServiceImage = (slug: string) =>
  serviceImages[slug] || demoImages.construction;

export const demoProjectImage = (slug: string, category = "") => {
  const projectSlug = String(slug || "").toLowerCase();

  if (projectSlug.includes("finishing")) return demoImages.finishing;
  if (/mep|substation/.test(projectSlug)) return demoImages.mep;
  if (/network|road|earthwork|hardscape/.test(projectSlug)) {
    return demoImages.infrastructure;
  }
  if (/concrete|tank/.test(projectSlug)) return demoImages.concrete;
  if (/steel|tower|residential|villa|school/.test(projectSlug)) {
    return demoImages.steel;
  }
  if (/infrastructure|mep|concrete|steel|finish/i.test(category)) {
    return demoImages.construction;
  }

  return demoImages.construction;
};
