export type Proyek = {
  id: number;
  judul: string;
  teknologi: string;
  selesai: boolean;
};

export const daftarProyek: Proyek[] = [
  {
    id: 1,
    judul: "BottingKu",
    teknologi: "Laravel, MySQL, Bootstrap",
    selesai: true,
  },
  {
    id: 2,
    judul: "Landing Page Portfolio",
    teknologi: "Next.js, Tailwind CSS",
    selesai: true,
  },
  {
    id: 3,
    judul: "Beautiful Scenery",
    teknologi: "React, Tailwind CSS",
    selesai: true,
  },
  {
    id: 4,
    judul: "Scenica",
    teknologi: "React, Laravel, MySQL",
    selesai: false,
  },
];
