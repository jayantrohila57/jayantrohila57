import type { FreelanceProcessId } from "@/data/registry/freelance";

function Flow({ d }: { d: string }) {
  return (
    <>
      <path d={d} strokeDasharray="3 5" className="opacity-55" />
      <path
        d={d}
        strokeDasharray="6 22"
        data-process-flow=""
        className="process-accent-stroke opacity-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out group-hover/process:opacity-80"
      />
    </>
  );
}

function ProcessDiagram({ kind }: { kind: FreelanceProcessId }) {
  switch (kind) {
    case "discovery":
      return (
        <>
          <rect
            x="16"
            y="27"
            width="102"
            height="66"
            rx="7"
            className="fill-background"
          />
          <path d="M16 43h102M24 35h2m5 0h2m5 0h2" className="opacity-60" />
          <circle cx="38" cy="60" r="7" />
          <path d="M27 81v-3a11 11 0 0 1 22 0v3M58 56h44M58 64h34M58 77h40M58 83h22" />
          <path d="m53 93-8 11v-11" className="fill-background" />
          <Flow d="M118 60h23v-27h22M141 60v39h22" />
          <circle cx="141" cy="60" r="3" className="fill-background" />
          <rect
            x="163"
            y="14"
            width="83"
            height="39"
            rx="5"
            className="fill-background"
          />
          <circle cx="177" cy="33" r="8" className="process-accent-stroke" />
          <circle cx="177" cy="33" r="4" className="process-accent-stroke" />
          <path
            d="m177 33 7-8m8 5h43m-43 7h28"
            className="process-accent-stroke"
          />
          <rect
            x="163"
            y="80"
            width="83"
            height="39"
            rx="5"
            className="fill-background"
          />
          <path d="M172 91h9v9h-9zM172 105h9m11-15h42m-42 7h30m-30 7h38" />
        </>
      );
    case "planning":
      return (
        <>
          <rect
            x="16"
            y="14"
            width="228"
            height="109"
            rx="6"
            className="fill-background"
          />
          <path
            d="M16 34h228M24 24h2m6 0h2m6 0h2M91 34v89M166 34v89"
            className="opacity-55"
          />
          <path d="M26 46h36M101 46h37M176 46h34" />
          {[26, 101, 176].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="56"
                width="58"
                height="23"
                rx="3"
                className="fill-muted"
              />
              <path
                d={`M${x + 7} 64h34M${x + 7} 71h23`}
                className="opacity-70"
              />
            </g>
          ))}
          <rect
            x="26"
            y="87"
            width="58"
            height="23"
            rx="3"
            className="fill-background"
          />
          <path d="M33 95h34m-34 7h23" className="opacity-55" />
          <rect
            x="101"
            y="87"
            width="58"
            height="23"
            rx="3"
            className="fill-background"
          />
          <path d="M108 95h34m-34 7h23" className="opacity-55" />
          <rect
            x="176"
            y="87"
            width="58"
            height="23"
            rx="3"
            className="fill-muted"
          />
          <path d="m184 98 3 3 6-7m5 4h26" className="process-accent-stroke" />
          <Flow d="M54 9h76m0 0h76" />
          <path
            d="m124 6 6 3-6 3m76-6 6 3-6 3"
            className="process-accent-stroke"
          />
        </>
      );
    case "delivery":
      return (
        <>
          <rect
            x="12"
            y="21"
            width="81"
            height="83"
            rx="6"
            className="fill-background"
          />
          <path d="M12 37h81M20 29h2m6 0h2m6 0h2M31 48v40M31 61c0 13 20 16 24 0v-8" />
          <circle cx="31" cy="48" r="4" className="fill-background" />
          <circle cx="31" cy="68" r="4" className="fill-background" />
          <circle cx="31" cy="88" r="4" className="fill-background" />
          <circle
            cx="55"
            cy="53"
            r="4"
            className="fill-background process-accent-stroke"
          />
          <path d="M67 48h14M67 56h8M67 80h14M67 88h10" />
          <Flow d="M93 63h36" />
          <path d="m123 59 6 4-6 4" />
          <rect
            x="129"
            y="14"
            width="119"
            height="100"
            rx="6"
            className="fill-background"
          />
          <path d="M129 31h119M137 22h2m6 0h2m6 0h2M140 43h41M140 50h27" />
          <rect
            x="140"
            y="60"
            width="46"
            height="41"
            rx="3"
            className="fill-muted"
          />
          <path d="m146 86 8-10 9 6 17-15" className="process-accent-stroke" />
          <path d="M196 62h38M196 71h28M196 81h38M196 90h22" />
          <g className="process-accent-stroke">
            <rect
              x="185"
              y="101"
              width="69"
              height="29"
              rx="5"
              className="fill-background"
            />
            <path d="m200 130-5 6v-6M194 111h42m-42 7h33" />
          </g>
          <Flow d="M185 116H53v-12" />
        </>
      );
    case "handover":
      return (
        <>
          <rect
            x="13"
            y="16"
            width="102"
            height="108"
            rx="6"
            className="fill-background"
          />
          <rect
            x="43"
            y="11"
            width="42"
            height="13"
            rx="4"
            className="fill-muted"
          />
          {[37, 57, 77, 97].map((y) => (
            <g key={y}>
              <rect
                x="25"
                y={y}
                width="12"
                height="12"
                rx="2"
                className="fill-muted"
              />
              <path
                d={`m27 ${y + 6} 3 3 5-6`}
                className="process-accent-stroke"
              />
              <path d={`M46 ${y + 4}h55M46 ${y + 10}h37`} />
            </g>
          ))}
          <Flow d="M115 69h39" />
          <path d="m148 65 6 4-6 4" />
          <rect
            x="154"
            y="30"
            width="95"
            height="88"
            rx="6"
            className="fill-background"
          />
          <path d="M154 48h95M187 30v18m29-18v18M164 103h75" />
          <path
            d="M176 62h51v30h-51zM184 70h35M184 77h35M184 84h22"
            className="fill-muted"
          />
          <circle
            cx="201.5"
            cy="16"
            r="12"
            className="fill-background process-accent-stroke"
          />
          <path d="m196 16 4 4 7-8" className="process-accent-stroke" />
        </>
      );
  }
}

export function ProcessIllustration({ kind }: { kind: FreelanceProcessId }) {
  return (
    <div
      aria-hidden="true"
      className="relative isolate my-3 flex min-w-0 items-center justify-center py-2"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 [--process-dot:color-mix(in_srgb,var(--foreground)_12%,transparent)] [background-image:radial-gradient(circle,var(--process-dot)_0.75px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse,black_28%,transparent_76%)]" />
      {/* Diagram is decorative; the adjacent copy provides the same information. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 264 140"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="h-auto w-full max-w-[20rem] text-foreground/65 motion-safe:transition-colors motion-safe:duration-500 motion-safe:ease-in-out group-hover/process:text-foreground/75"
      >
        <ProcessDiagram kind={kind} />
      </svg>
    </div>
  );
}
