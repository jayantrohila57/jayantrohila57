import { createHomeSocialImage } from "@/lib/seo/social-image";

export const alt = "Jayant Rohila — Product Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createHomeSocialImage();
}
