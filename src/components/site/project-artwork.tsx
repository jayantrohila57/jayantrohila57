import { BrandMark } from "@/components/site/brand-mark";
import type { PortfolioProject } from "@/data/registry/portfolio-types";
import { getRepositoryRecord } from "@/data/registry/repository-data";

function ProjectMotif({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-full"
    >
      {slug === "loftlancer" ? (
        <g>
          <rect x="11" y="17" width="106" height="66" rx="4" />
          <path
            d="M11 29h106M44 29v54M19 23h3m3 0h3m3 0h3M19 39h17m-17 9h12m-12 9h16m-16 9h10"
            opacity=".55"
          />
          <rect x="53" y="38" width="55" height="12" rx="2" />
          <rect x="53" y="55" width="55" height="20" rx="2" />
          <path d="M60 44h19m-19 18h29m-29 6h18m19 0 3 3 5-6" />
        </g>
      ) : slug === "cube" ? (
        <g>
          <rect x="15" y="9" width="98" height="82" rx="4" />
          <path
            d="M27 21h74v58H27zM27 40h74M27 60h74M45 21v58m19-58v58m19-58v58"
            opacity=".35"
          />
          <rect
            x="46"
            y="41"
            width="17"
            height="18"
            rx="1"
            className="fill-foreground/12"
          />
          <path d="M49 44h11v12H49zM83 65h13m-6.5-6v12" />
        </g>
      ) : slug === "portcn" ? (
        <g>
          <rect x="10" y="16" width="108" height="68" rx="4" />
          <path d="M10 29h108M18 23h3m4 0h3m4 0h3" />
          <path
            d="m20 40 5 4-5 4m10 0h18M20 58h23m7 0h22m7 0h29M20 67h23m7 0h22m7 0h29M20 76h23m7 0h22m7 0h29"
            opacity=".65"
          />
        </g>
      ) : slug === "tideview" ? (
        <g>
          <rect x="9" y="12" width="110" height="76" rx="4" />
          <path
            d="M9 25h110M36 25v63M16 18h3m4 0h3m4 0h3M17 35h12m-12 9h12m-12 9h12"
            opacity=".6"
          />
          <rect x="44" y="34" width="31" height="21" rx="2" />
          <rect x="81" y="34" width="30" height="21" rx="2" />
          <rect x="44" y="61" width="31" height="19" rx="2" />
          <rect x="81" y="61" width="30" height="19" rx="2" />
          <path
            d="M53 40h14m-14 6h10m37-4h4m-51 25h14m-14 6h10m37-5h4"
            opacity=".65"
          />
        </g>
      ) : ["infra-lab", "dns-lab", "floci"].includes(slug) ? (
        <g>
          <rect x="42" y="10" width="44" height="21" rx="3" />
          <path d="M48 18h30m-30 6h20" />
          <path d="M64 31v14M26 45h76M26 45v13m38-13v13m38-13v13" />
          <rect x="10" y="58" width="32" height="27" rx="3" />
          <rect x="48" y="58" width="32" height="27" rx="3" />
          <rect x="86" y="58" width="32" height="27" rx="3" />
          <path
            d="M17 65h18m-18 7h18m20-7h18m-18 7h18m20-7h18m-18 7h18"
            opacity=".55"
          />
        </g>
      ) : slug === "codethread-black" ? (
        <g>
          <rect x="10" y="13" width="108" height="74" rx="4" />
          <path
            d="M10 26h108M34 26v61M18 19h3m4 0h3m4 0h3M17 35h10m-10 10h10m-10 10h10"
            opacity=".55"
          />
          <path
            d="m43 38 4 3-4 3m10-3h43m-43 10h22m-17 9h37m-37 9h24m-29 9h31"
            strokeWidth="1.5"
          />
        </g>
      ) : (
        <g>
          <rect x="12" y="12" width="104" height="76" rx="4" />
          <path d="M12 25h104M20 18h3m4 0h3m4 0h3" />
          <rect x="23" y="35" width="82" height="19" rx="2" />
          <path d="M30 42h47m-47 6h31" />
          <rect x="23" y="61" width="38" height="17" rx="2" />
          <rect x="67" y="61" width="38" height="17" rx="2" />
          <path d="M30 68h22m-22 5h14m44-5h10m-10 5h6" opacity=".55" />
        </g>
      )}
    </svg>
  );
}

export function RepositoryArtwork({
  project,
  compact,
}: {
  project: PortfolioProject;
  compact: boolean;
}) {
  const repository = getRepositoryRecord(project.slug);
  return (
    <div
      role="img"
      aria-label={`${project.title} project illustration`}
      className={`absolute inset-0 grid grid-cols-[minmax(0,1fr)_42%] items-center gap-1.5 bg-muted/40 text-foreground ${compact ? "p-3.5 sm:p-4" : "p-6 sm:p-14"}`}
    >
      <div className="min-w-0">
        <BrandMark
          brand="github"
          className={compact ? "mb-2 size-4" : "mb-5 size-7"}
        />
        <p
          className={`mb-1 font-mono text-muted-foreground ${compact ? "text-[9px]" : "text-sm"}`}
        >
          {" "}
          {repository?.name ?? project.slug}{" "}
        </p>
        <p
          className={`font-semibold leading-tight tracking-tight text-balance ${compact ? "text-sm" : "text-3xl sm:text-5xl"}`}
        >
          {project.title}
        </p>
        {!compact && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        )}
      </div>
      <div className="aspect-[128/100] w-full text-muted-foreground">
        <ProjectMotif slug={project.slug} />
      </div>
    </div>
  );
}
