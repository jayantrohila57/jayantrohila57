import { validatePublicRegistry } from "../src/data/registry/validate";
import { validateContentCorpus } from "../src/lib/content/validate-corpus";

try {
  validatePublicRegistry();
  validateContentCorpus();
  console.log("[validate-content] corpus OK");
} catch (error) {
  console.error(error);
  process.exit(1);
}
