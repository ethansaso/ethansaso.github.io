import rawImages from "../data/images.json";

export interface Photo {
  filename: string;
  src: string;
  title: string;
  type: string;
  date: string;
  location: string;
  width: number;
  height: number;
}

interface PhotoMeta {
  type: string;
  title: string;
  date: string;
  location: string;
  width: number;
  height: number;
}

const modules = import.meta.glob<{ default: string }>(
  "../assets/img/photography/*.{png,jpg,jpeg,gif,svg}",
  { eager: true },
);

export const photoMap: Record<string, string> = Object.fromEntries(
  Object.entries(modules).map(([fullPath, mod]) => [
    fullPath.split("/").pop()!,
    mod.default,
  ]),
);

/** Every photo in `images.json`, in file order, with its URL. */
export const PHOTOS: Photo[] = Object.entries(
  rawImages as Record<string, PhotoMeta>,
).map(([filename, meta]) => ({
  ...meta,
  filename,
  src: photoMap[filename] ?? "",
}));
