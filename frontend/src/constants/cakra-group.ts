export interface GroupCompany {
  name: string;
  logo: string;
  /** Warna aksen kartu, diambil dari warna logo */
  accent: string;
  /** Skala logo di dalam frame — kompensasi whitespace bawaan file PNG */
  logoScale: number;
  /** Tandai perusahaan yang sedang dilihat (website ini) */
  current?: boolean;
}

/**
 * Daftar perusahaan dalam Cakra Group.
 * Logo disimpan di public/images/cakra-group.
 */
export const cakraGroupCompanies: GroupCompany[] = [
  {
    name: "PT Cakra Lima",
    logo: "/images/cakra-group/Logo-CAKRA.png",
    accent: "#00a2d9",
    logoScale: 1.25,
  },
  {
    name: "PT Sinar Surabayasakti",
    logo: "/images/cakra-group/LOGO-3S-SBY.png",
    accent: "#e00d30",
    logoScale: 1.05,
    current: true,
  },
  {
    name: "PT Semarang Sumber Sejahtera",
    logo: "/images/cakra-group/LOGO-SEMARANG.png",
    accent: "#29c4ec",
    logoScale: 1.55,
  },
];
