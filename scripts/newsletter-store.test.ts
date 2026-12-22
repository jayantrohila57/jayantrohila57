import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  collectNewsletterEmail,
  getManagedSubscription,
  newsletterStorageAvailable,
  unsubscribeNewsletter,
} from "../src/lib/newsletter/store";

test("newsletter storage fails closed and isolates subscription management", async () => {
  const previousDirectory = process.env.NEWSLETTER_STORAGE_DIR;
  const previousVercel = process.env.VERCEL;
  const directory = await mkdtemp(join(tmpdir(), "portfolio-newsletter-test-"));
  try {
    process.env.NEWSLETTER_STORAGE_DIR = directory;
    process.env.VERCEL = "1";
    assert.equal(newsletterStorageAvailable(), false);
    assert.equal(await collectNewsletterEmail("test@example.invalid"), null);
    delete process.env.VERCEL;
    assert.equal(newsletterStorageAvailable(), true);
    const original = await collectNewsletterEmail("test@example.invalid");
    assert.ok(original);
    const other = await collectNewsletterEmail("test@example.invalid");
    assert.ok(other && other !== original);
    assert.equal(await getManagedSubscription(other), null);
    assert.equal(await unsubscribeNewsletter(other), false);
    assert.deepEqual(await getManagedSubscription(original), {
      email: "test@example.invalid",
      unsubscribed: false,
    });
    assert.equal(await unsubscribeNewsletter(original), true);
    assert.equal((await getManagedSubscription(original))?.unsubscribed, true);
  } finally {
    if (previousDirectory === undefined)
      delete process.env.NEWSLETTER_STORAGE_DIR;
    else process.env.NEWSLETTER_STORAGE_DIR = previousDirectory;
    if (previousVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previousVercel;
    await rm(directory, { recursive: true, force: true });
  }
});
