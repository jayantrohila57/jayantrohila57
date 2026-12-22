import type { ToolGroupId } from "@/data/registry/profile-content";

function Window({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="5"
        className="fill-background"
      />
      <path d={`M${x} ${y + 15}h${width}`} />
      {[8, 13, 18].map((offset) => (
        <circle
          key={offset}
          cx={x + offset}
          cy={y + 7.5}
          r="1"
          className="fill-current stroke-none"
        />
      ))}
    </g>
  );
}

function Diagram({ kind }: { kind: ToolGroupId }) {
  switch (kind) {
    case "frontend":
      return (
        <>
          <Window x={17} y={13} width={188} height={106} />
          <path d="M56 28v91" className="opacity-50" />
          <g className="opacity-55">
            <path d="M26 43h19M26 54h15M26 65h21M26 76h12M26 87h17" />
            <rect x="26" y="101" width="20" height="8" rx="2" />
          </g>
          <path d="M66 42h48M66 49h31" />
          <g className="fill-muted">
            <rect x="66" y="59" width="40" height="22" rx="3" />
            <rect x="113" y="59" width="40" height="22" rx="3" />
            <rect x="66" y="88" width="87" height="21" rx="3" />
          </g>
          <path
            d="m72 73 7-5 7 3 13-7M119 73h25M72 96h75M72 102h60"
            className="opacity-70"
          />
          <g className="motion-safe:transition-transform motion-safe:group-hover/stack:-translate-y-1">
            <rect
              x="171"
              y="38"
              width="61"
              height="91"
              rx="7"
              className="fill-background"
            />
            <path d="M192 44h19M177 52h49M177 117h49" className="opacity-55" />
            <rect
              x="181"
              y="60"
              width="40"
              height="24"
              rx="3"
              className="fill-muted"
            />
            <path d="M182 90h28M182 96h36M182 102h22M197 123h8" />
          </g>
        </>
      );
    case "design":
      return (
        <>
          <Window x={28} y={10} width={205} height={113} />
          <path d="M83 25v98" className="opacity-60" />
          <g className="opacity-60">
            <path d="M38 38h34M38 47h26M38 66h34M38 75h19M38 94h34" />
            <circle cx="43" cy="108" r="4" className="fill-current" />
            <circle cx="57" cy="108" r="4" />
            <circle cx="71" cy="108" r="4" className="fill-muted" />
          </g>
          <rect
            x="94"
            y="37"
            width="126"
            height="18"
            rx="4"
            className="fill-muted"
          />
          <path d="M103 46h48M209 43l3 3-3 3" />
          <rect
            x="94"
            y="64"
            width="56"
            height="20"
            rx="4"
            className="fill-background"
          />
          <rect
            x="158"
            y="64"
            width="62"
            height="20"
            rx="4"
            className="fill-current stroke-none opacity-80 motion-safe:transition-opacity group-hover/stack:opacity-100"
          />
          <path d="M109 74h26" />
          <path d="M174 74h30" className="stroke-background" />
          <rect x="95" y="96" width="9" height="9" rx="2" />
          <path d="m97 100 2 2 4-5M111 100h32" />
          <rect x="158" y="95" width="30" height="12" rx="6" />
          <circle
            cx="182"
            cy="101"
            r="4"
            className="fill-current stroke-none"
          />
        </>
      );
    case "backend":
      return (
        <>
          <Window x={10} y={42} width={66} height={53} />
          <path d="m33 68-7 6 7 6m10-12 7 6-7 6m-3-16-5 20" />
          <path
            d="M76 68h35m-5-4 5 4-5 4M154 68h33m-5-4 5 4-5 4"
            className="opacity-65"
          />
          <g className="fill-background">
            <rect x="112" y="36" width="42" height="23" rx="3" />
            <rect x="112" y="59" width="42" height="23" rx="3" />
            <rect x="112" y="82" width="42" height="23" rx="3" />
          </g>
          {[47, 70, 93].map((y) => (
            <g key={y}>
              <circle
                cx="123"
                cy={y}
                r="2.5"
                className="fill-current opacity-50 motion-safe:transition-opacity group-hover/stack:opacity-100"
              />
              <path d={`M132 ${y}h12`} />
            </g>
          ))}
          <path
            d="M133 36V21h48v20"
            className="opacity-45"
            strokeDasharray="3 4"
          />
          <rect
            x="187"
            y="41"
            width="69"
            height="53"
            rx="5"
            className="fill-background"
          />
          <path
            d="M198 54h47M198 65h31M198 76h38M198 84h25"
            className="opacity-55"
          />
          <g className="motion-safe:transition-transform motion-safe:group-hover/stack:-translate-y-1">
            <path d="M215 42v-8a9 9 0 0 1 18 0v8" />
            <rect
              x="211"
              y="39"
              width="26"
              height="18"
              rx="4"
              className="fill-background"
            />
            <path d="M224 45v5" />
          </g>
        </>
      );
    case "data":
      return (
        <>
          <g>
            <ellipse
              cx="62"
              cy="23"
              rx="37"
              ry="13"
              className="fill-background"
            />
            <path d="M25 23v76c0 7 17 13 37 13s37-6 37-13V23" />
            <path d="M25 49c0 7 17 13 37 13s37-6 37-13M25 74c0 7 17 13 37 13s37-6 37-13" />
            <g className="fill-current stroke-none">
              <circle cx="87" cy="43" r="2" />
              <circle cx="87" cy="69" r="2" />
              <circle cx="87" cy="94" r="2" />
            </g>
          </g>
          <path
            d="M99 63h27v-31h19M126 63v36h19"
            strokeDasharray="4 4"
            className="opacity-65"
          />
          <g className="fill-background">
            <rect x="145" y="12" width="91" height="43" rx="4" />
            <rect x="145" y="79" width="91" height="43" rx="4" />
          </g>
          <g className="opacity-80">
            <path d="M145 25h91M176 25v30M145 35h91M145 45h91M153 18h25M184 30h37M184 40h27M184 50h40M153 85h26M145 92h91M176 92v30M145 102h91M145 112h91M184 97h37M184 107h26M184 117h42" />
            <path d="M192 55v24" strokeDasharray="3 3" />
          </g>
          <circle
            cx="126"
            cy="63"
            r="3"
            className="fill-background motion-safe:transition-colors group-hover/stack:fill-current"
          />
        </>
      );
    case "ai":
      return (
        <>
          <g className="fill-background">
            <rect x="12" y="19" width="93" height="96" rx="6" />
            <path d="M12 35h93" />
            <rect
              x="22"
              y="44"
              width="56"
              height="17"
              rx="5"
              className="fill-muted"
            />
            <rect x="41" y="68" width="54" height="24" rx="5" />
            <rect x="22" y="99" width="73" height="9" rx="4" />
          </g>
          <path
            d="M24 27h19M30 50h35M30 55h23M48 76h36M48 82h27"
            className="opacity-60"
          />
          <path
            d="M105 68h29m-4-4 4 4-4 4M164 68h20m-4-4 4 4-4 4"
            className="opacity-65"
          />
          <g className="motion-safe:transition-opacity opacity-75 group-hover/stack:opacity-100">
            <circle cx="149" cy="68" r="15" className="fill-background" />
            <path d="M149 53V42M149 83v11M138 57l-9-9M160 79l9 9M160 57l9-9M138 79l-9 9" />
            {[
              [149, 38],
              [149, 98],
              [126, 45],
              [172, 45],
              [126, 91],
              [172, 91],
            ].map(([x, y]) => (
              <circle
                key={`${x}:${y}`}
                cx={x}
                cy={y}
                r="4"
                className="fill-background"
              />
            ))}
            <path d="m144 68 4 4 6-8" />
          </g>
          <rect
            x="185"
            y="41"
            width="63"
            height="54"
            rx="5"
            className="fill-background"
          />
          <path
            d="M195 54h42M195 62h29M195 70h40M195 78h22M195 86h33"
            className="opacity-70"
          />
        </>
      );
    case "devops":
      return (
        <>
          <g className="fill-background">
            <rect x="10" y="40" width="68" height="55" rx="5" />
            <rect x="103" y="40" width="57" height="55" rx="5" />
            <rect x="185" y="40" width="68" height="55" rx="5" />
          </g>
          <path
            d="M78 67h25m-4-4 4 4-4 4M160 67h25m-4-4 4 4-4 4"
            className="opacity-65"
          />
          <g>
            <path d="M28 53v29M28 67h13c7 0 7-8 12-8" />
            <circle cx="28" cy="53" r="4" className="fill-background" />
            <circle cx="28" cy="82" r="4" className="fill-background" />
            <circle cx="53" cy="59" r="4" className="fill-background" />
          </g>
          <rect
            x="115"
            y="52"
            width="33"
            height="31"
            rx="4"
            className="fill-muted"
          />
          <path d="M115 63h33M125 52v11M138 52v11M131 63v20" />
          <g className="motion-safe:transition-transform motion-safe:group-hover/stack:-translate-y-1">
            <path
              d="M201 77a9 9 0 0 1 0-18 13 13 0 0 1 24 1 8 8 0 0 1 9 8 9 9 0 0 1-9 9z"
              className="fill-background"
            />
            <path d="M217 78V64m-5 6 5-6 5 6" />
          </g>
          <path
            d="M26 107h208M44 95v12M132 95v12M219 95v12"
            strokeDasharray="3 4"
            className="opacity-55"
          />
          <circle cx="44" cy="107" r="3" className="fill-background" />
          <circle cx="132" cy="107" r="3" className="fill-background" />
          <circle cx="219" cy="107" r="3" className="fill-background" />
        </>
      );
    case "testing":
      return (
        <>
          <Window x={21} y={13} width={156} height={106} />
          <g className="opacity-60">
            <path d="M32 42h45M32 53h30M32 71h42M32 83h26M32 99h42" />
            <path d="M88 29v89" />
          </g>
          <g className="fill-background">
            <rect x="100" y="41" width="12" height="12" rx="3" />
            <rect x="100" y="63" width="12" height="12" rx="3" />
            <rect x="100" y="85" width="12" height="12" rx="3" />
          </g>
          <path d="m102 47 3 3 5-7m-8 26 3 3 5-7m-8 26 3 3 5-7M119 47h46M119 69h39M119 91h28" />
          <g className="motion-safe:transition-transform motion-safe:group-hover/stack:-translate-y-1">
            <circle cx="202" cy="69" r="26" className="fill-background" />
            <path d="M202 50v4M183 69h4M217 69h4M189 56l3 3M215 56l-3 3M202 69l10-10" />
            <circle cx="202" cy="69" r="3" className="fill-current" />
            <path d="M191 84h22" />
          </g>
          <path d="M177 107h57" strokeDasharray="4 4" className="opacity-40" />
        </>
      );
    case "observability":
      return (
        <>
          <Window x={16} y={12} width={232} height={110} />
          <g className="fill-muted opacity-70">
            <rect x="26" y="39" width="100" height="38" rx="4" />
            <rect x="136" y="39" width="102" height="38" rx="4" />
            <rect x="26" y="86" width="212" height="25" rx="4" />
          </g>
          <path
            d="M35 66h82M35 47v19M37 61l13-4 10 3 13-9 11 5 13-12 11 5"
            className="motion-safe:transition-opacity opacity-80 group-hover/stack:opacity-100"
          />
          <path d="M145 47h7m5 0h57M145 56h7m5 0h70M145 65h7m5 0h45" />
          <path
            d="M38 94h40m12 0h45m10 0h75M51 102h25m43 0h50m13 0h25"
            strokeWidth="3"
            className="opacity-75"
          />
          <path
            d="M84 86v25M140 86v25M176 86v25"
            className="opacity-35"
            strokeDasharray="2 3"
          />
        </>
      );
  }
}

/** Flat two-dimensional line diagrams; no animation runtime or raster assets. */
export function TechnicalIllustration({ kind }: { kind: ToolGroupId }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 264 132"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block h-auto w-full max-w-66 text-foreground/75"
      data-stack-illustration={kind}
    >
      <Diagram kind={kind} />
    </svg>
  );
}
