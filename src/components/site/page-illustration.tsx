export type PageIllustrationKind =
  | "about"
  | "contact"
  | "education"
  | "experience"
  | "personal"
  | "projects"
  | "resume"
  | "writing";

export function PageIllustration({ kind }: { kind: PageIllustrationKind }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 256 144"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block h-auto w-full text-foreground/75"
      data-page-illustration={kind}
    >
      {kind === "personal" && (
        <g>
          <path d="M62 82v-7a42 42 0 0 1 84 0v7" className="fill-none" />
          <rect
            x="55"
            y="73"
            width="20"
            height="32"
            rx="5"
            className="fill-background"
          />
          <rect
            x="133"
            y="73"
            width="20"
            height="32"
            rx="5"
            className="fill-background"
          />
          <path
            d="M75 105h58M89 86v-9m8 17V69m8 29V65m8 29V69m8 17v-9"
            className="opacity-55"
          />
          <path
            d="M174 61h20m-10-10v20m19 27 8-8m-8 0 8 8"
            className="opacity-65"
          />
        </g>
      )}
      {kind === "education" && (
        <g data-illustration="education">
          <path
            d="M79 63v24c0 13 22 23 49 23s49-10 49-23V63"
            className="fill-background"
          />
          <path d="m44 55 84-31 84 31-84 31Z" className="fill-background" />
          <path
            d="M128 55h84v37m0 0-3 12h6l-3-12Z"
            className="page-art-accent"
          />
          <path
            d="M97 119h62m-58-3v6m54-6v6"
            strokeWidth="1.15"
            className="opacity-45"
          />
        </g>
      )}
      {kind === "experience" && (
        <>
          <path d="M103 49V35a6 6 0 0 1 6-6h38a6 6 0 0 1 6 6v14" />
          <rect
            x="53"
            y="48"
            width="150"
            height="67"
            rx="7"
            className="fill-background"
          />
          <path d="M53 67a19 19 0 0 0 19 19h48m16 0h48a19 19 0 0 0 19-19" />
          <rect
            x="120"
            y="80"
            width="16"
            height="13"
            rx="2"
            className="page-art-accent"
          />
        </>
      )}
      {kind === "projects" && (
        <>
          <rect
            x="48"
            y="31"
            width="160"
            height="82"
            rx="6"
            className="fill-background"
          />
          <path d="M48 48h160m-148-8h3m6 0h3m6 0h3" />
          <path d="m95 66-15 12 15 12m35-24 15 12-15 12m-13-25-9 26m56-20h27m-27 14h19" />
        </>
      )}
      {kind === "writing" && (
        <>
          <rect
            x="77"
            y="27"
            width="100"
            height="90"
            rx="5"
            className="fill-background"
          />
          <path d="M97 27v90m14-67h46m-46 14h36m-36 14h22m-22 14h16" />
          <path
            d="m197 47 8 8-47 47-12 4 4-12Zm-52 48 6 6"
            className="fill-background"
          />
        </>
      )}
      {kind === "about" && (
        <>
          <rect
            x="53"
            y="34"
            width="150"
            height="76"
            rx="7"
            className="fill-background"
          />
          <circle cx="94" cy="61" r="11" className="page-art-accent" />
          <path d="M73 91c0-11 10-18 21-18s21 7 21 18m20-35h43m-43 15h33m-33 15h27" />
        </>
      )}
      {kind === "resume" && (
        <>
          <path d="M86 26h63l21 21v71H86Z" className="fill-background" />
          <path d="M149 26v21h21m-67 9h27m-27 13h49m-49 13h49m-49 13h29" />
          <path d="M184 67v31m-8-8 8 8 8-8" className="page-art-accent" />
        </>
      )}
      {kind === "contact" && (
        <>
          <rect
            x="52"
            y="37"
            width="152"
            height="70"
            rx="6"
            className="fill-background"
          />
          <path d="m54 40 69 44a9 9 0 0 0 10 0l69-44M55 103l46-32m100 32-46-32" />
        </>
      )}
    </svg>
  );
}
