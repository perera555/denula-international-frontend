import { getList } from "./api";
import { DIVISIONS } from "./company";

export type GalleryPhoto = {
  id: string;
  division: string;
  album: "TRIPS" | "STAFF_TRIP" | "COMPANY_VISIT";
  title: string;
  caption: string | null;
  place: string | null;
  country: string | null;
  takenAt: string | null;
  takenYearOnly: boolean;
  videoUrl: string | null;
  sortOrder: number;
  src: string;
};

// The two public galleries, by the album the admin picks for each photo
export const GALLERY_ALBUMS = {
  customers: "TRIPS,COMPANY_VISIT", // customer trips and company visits
  staff: "STAFF_TRIP", // staff trips and events
} as const;

// Published photos of one gallery from every service (the API lists one division at a time)
export async function getGalleryPhotos(albums: string, perDivision = 60): Promise<GalleryPhoto[]> {
  const lists = await Promise.all(DIVISIONS.map((d) => getList<GalleryPhoto>(`/api/gallery?division=${d.division}&album=${albums}&pageSize=${perDivision}`)));
  return lists.flatMap((l) => l.data).sort((a, b) => a.sortOrder - b.sortOrder);
}
