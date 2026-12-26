// Compatibility for existing MDX examples. The old image styles were removed.
export const CONTENT_IMAGE_CLASS = "content-image";

export function contentImageClass(...extra: (string | undefined | false)[]) {
  return [CONTENT_IMAGE_CLASS, ...extra].filter(Boolean).join(" ");
}
