import { defineCollections, defineConfig } from "fumadocs-mdx/config";
import {
  stackFrontmatterSchema,
  updatesFrontmatterSchema,
  workFrontmatterSchema,
  writingFrontmatterSchema,
} from "./src/data/registry/content/frontmatter-schemas";

import { REGISTRY_CONTENT_ROOT } from "./src/data/registry/paths";

export const writing = defineCollections({
  type: "doc",
  dir: `${REGISTRY_CONTENT_ROOT}/writing`,
  schema: writingFrontmatterSchema,
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export const updates = defineCollections({
  type: "doc",
  dir: `${REGISTRY_CONTENT_ROOT}/updates`,
  schema: updatesFrontmatterSchema,
});

export const work = defineCollections({
  type: "doc",
  dir: `${REGISTRY_CONTENT_ROOT}/work`,
  schema: workFrontmatterSchema,
});

export const stack = defineCollections({
  type: "doc",
  dir: `${REGISTRY_CONTENT_ROOT}/stack`,
  schema: stackFrontmatterSchema,
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      addLanguageClass: true,
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
