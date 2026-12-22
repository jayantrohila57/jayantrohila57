import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { certificationAnchor } from "@/data/registry/anchors";
import {
  type CertificationRecord,
  credentialIssuers,
} from "@/data/registry/education-data";
import { publicIdentity } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";

export function CredentialRow({ record }: { record: CertificationRecord }) {
  const { credential, institution, period, href } = record;
  const brand = credentialIssuers[record.issuer];
  const copy = pageRegistry.education;

  return (
    <li
      id={certificationAnchor(credential)}
      data-section-anchor=""
      tabIndex={-1}
      className="min-w-0 scroll-mt-24 target:bg-muted/50"
    >
      <article
        data-credential-row=""
        className="group/credential grid min-w-0 items-center gap-4 py-5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-6 lg:gap-8"
      >
        <div
          aria-hidden="true"
          className="relative flex min-h-36 w-full max-w-68 flex-col gap-2 overflow-hidden rounded-lg px-4 py-4 text-neutral-50 motion-safe:transition-shadow motion-safe:duration-500 group-hover/credential:shadow-sm"
          style={{ backgroundColor: brand.surface }}
          data-credential-art=""
        >
          <div className="flex items-center gap-2">
            <BrandMark brand={brand.brand} appearance="dark" />
            <p className="text-[10px] font-semibold tracking-wider uppercase">
              {copy.credentialArtworkLabel}
            </p>
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <p className="max-w-48 text-lg leading-tight font-semibold text-pretty">
              {record.artworkTitle ?? credential}
            </p>
            <p className="mt-2 text-xs font-medium">{publicIdentity.name}</p>
          </div>
          <BadgeCheck
            aria-hidden="true"
            strokeWidth={1.25}
            className="pointer-events-none absolute end-3 bottom-3 size-9 text-white/25"
          />
        </div>
        <div className="min-w-0 max-w-xl" data-credential-details="">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BrandMark brand={brand.brand} className="size-3.5" />
              {institution}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.credentialTypeLabels[record.credentialType]}</span>
          </div>
          <h3 className="mt-1 text-base leading-snug font-semibold text-pretty">
            {record.artworkTitle ?? credential}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {record.summary}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4">
            <p className="text-xs text-muted-foreground">
              {copy.issuedLabel}{" "}
              <time dateTime={record.issuedOn}>{period}</time>
            </p>
            <LinkHoverCard
              href={href}
              previewTitle={credential}
              description={institution}
              aria-label={`${copy.certificateAction}: ${credential}`}
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-md text-xs font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {copy.certificateAction}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 text-muted-foreground"
              />
            </LinkHoverCard>
          </div>
        </div>
      </article>
    </li>
  );
}
