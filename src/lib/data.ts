export type ProjectId = "zanzibar" | "burundi" | "desert" | "muscat";

export type Project = {
  id: ProjectId;
  year?: never;
  images: string[];
  /* size hint for the editorial grid */
  span: "wide" | "tall" | "standard";
};

export const projects: Project[] = [
  {
    id: "zanzibar",
    images: ["/images/zanzibar-main.jpg", "/images/zanzibar-detail.jpg"],
    span: "wide",
  },
  {
    id: "burundi",
    images: ["/images/burundi-main.jpg", "/images/burundi-detail.jpg"],
    span: "tall",
  },
  {
    id: "desert",
    images: ["/images/desert-house-main.jpg", "/images/desert-house-detail.jpg"],
    span: "standard",
  },
  {
    id: "muscat",
    images: ["/images/muscat-main.jpg", "/images/muscat-detail.jpg"],
    span: "standard",
  },
];

export const contact = {
  business: "Saud Alsharji Bureau",
  businessAr: "مكتب سعود الشرجي",
  phoneDisplay: "+968 9451 9451",
  phoneRaw: "+96894519451",
  tel: "tel:+96894519451",
  whatsapp: "https://wa.me/96894519451",
  instagram: "https://www.instagram.com/saudsharji_bureau/",
  instagramHandle: "saudsharji_bureau",
  addressLine: { en: "Al Kuleiah Street / Al Khuwair", ar: "شارع الكليّة / الخوّير" },
  addressCity: { en: "Muscat, Sultanate of Oman", ar: "مسقط، سلطنة عُمان" },
};

export const navLinks = [
  { id: "about", key: "about" as const },
  { id: "services", key: "services" as const },
  { id: "projects", key: "projects" as const },
  { id: "process", key: "process" as const },
  { id: "contact", key: "contact" as const },
];
