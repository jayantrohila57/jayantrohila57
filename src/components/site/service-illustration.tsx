import type { freelanceServices } from "@/data/registry/freelance";

type ServiceId = (typeof freelanceServices)[number]["id"];

function BrowserWindow() {
  return (
    <>
      <rect
        x="24"
        y="26"
        width="304"
        height="190"
        rx="8"
        className="fill-background"
      />
      <path d="M24 47h304" />
      <circle cx="36" cy="37" r="2" />
      <circle cx="44" cy="37" r="2" />
      <circle cx="52" cy="37" r="2" />
      <rect
        x="129"
        y="32"
        width="94"
        height="10"
        rx="3"
        className="fill-muted"
      />
    </>
  );
}

function Product() {
  return (
    <>
      <BrowserWindow />
      <path d="M94 47v169" className="opacity-45" />
      <rect
        x="35"
        y="59"
        width="45"
        height="13"
        rx="3"
        className="fill-muted"
      />
      <path
        d="M39 86h37M39 102h24M39 118h31M39 134h20M39 150h28"
        className="opacity-65"
      />
      <rect
        x="109"
        y="61"
        width="203"
        height="74"
        rx="5"
        className="fill-muted"
      />
      <path d="M122 77h66m-66 12h48m-48 11h58" />
      <rect
        x="122"
        y="112"
        width="48"
        height="13"
        rx="3"
        className="fill-background"
      />
      <path
        d="M228 120v-43m-22 43 22-19 18 6 28-22 21 12"
        className="opacity-65"
      />
      <rect x="109" y="147" width="95" height="52" rx="5" />
      <path d="M121 160h55M121 172h38M121 185h66" className="opacity-65" />
      <rect x="218" y="147" width="94" height="52" rx="5" />
      <path d="M230 160h50M230 172h61M230 185h31" className="opacity-65" />
      <path d="M171 216v17h-37m37 0h45" strokeDasharray="4 5" />
      <rect
        x="109"
        y="228"
        width="25"
        height="20"
        rx="4"
        className="fill-background"
      />
      <path d="M116 237l4 4 7-8" className="service-accent" />
      <rect
        x="216"
        y="228"
        width="25"
        height="20"
        rx="4"
        className="fill-background"
      />
      <path d="M224 234h9m-9 5h9m-9 5h9" />
    </>
  );
}

function Dashboard() {
  return (
    <>
      <BrowserWindow />
      <path d="M81 47v169" className="opacity-45" />
      <path
        d="M36 63h33M36 76h23M36 99h31M36 112h20M36 135h30M36 148h26"
        className="opacity-65"
      />
      {[94, 171, 248].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="59"
            width="67"
            height="40"
            rx="4"
            className="fill-muted"
          />
          <path d={`M${x + 8} 69h28m-28 11h21m10 9 7-5 8 3 7-8`} />
        </g>
      ))}
      <rect x="94" y="111" width="137" height="48" rx="4" />
      <path
        d="M105 147h116M105 122v25m4-6 15-7 16 4 16-13 20 6 15-9 25 1"
        className="service-accent"
      />
      <rect x="241" y="111" width="74" height="48" rx="4" />
      <path d="M252 146v-17m9 17v-10m9 10v-22m9 22v-14m9 14v-24m9 24v-19m9 19v-28" />
      <rect x="94" y="171" width="221" height="34" rx="4" />
      <path
        d="M94 182h221m-221 11h221m-164-22v34m77-34v34m-122-28h24m31 0h38m31 0h50m-164 10h32m23 0h40m29 0h34m-158 11h20m35 0h44m30 0h30"
        className="opacity-65"
      />
      <rect
        x="64"
        y="229"
        width="69"
        height="19"
        rx="4"
        className="fill-background"
      />
      <path d="M75 238h32m13-2 3 3-3 3" />
      <rect
        x="142"
        y="229"
        width="69"
        height="19"
        rx="4"
        className="fill-background"
      />
      <path d="M154 238h39" />
      <rect
        x="220"
        y="229"
        width="69"
        height="19"
        rx="4"
        className="fill-muted"
      />
      <path d="M232 238h45" />
    </>
  );
}

function Ai() {
  return (
    <>
      <BrowserWindow />
      <path d="M98 47v169" className="opacity-45" />
      <rect
        x="36"
        y="59"
        width="50"
        height="13"
        rx="4"
        className="fill-muted"
      />
      <path
        d="M40 84h40M40 100h30M40 116h36M40 132h24"
        className="opacity-65"
      />
      <rect
        x="180"
        y="63"
        width="135"
        height="33"
        rx="5"
        className="fill-muted"
      />
      <path d="M192 75h109m-109 10h71" />
      <circle cx="117" cy="114" r="8" className="fill-background" />
      <path
        d="m117 109 2 3 4 2-4 2-2 3-2-3-4-2 4-2Z"
        className="service-accent"
      />
      <rect x="132" y="104" width="182" height="62" rx="5" />
      <path
        d="M143 117h153M143 128h138M143 139h147M143 150h83"
        className="opacity-75"
      />
      <rect
        x="132"
        y="175"
        width="83"
        height="14"
        rx="3"
        className="fill-muted"
      />
      <path d="M141 182h46m7-2 2 2-2 2" className="opacity-70" />
      <rect x="109" y="195" width="205" height="13" rx="3" />
      <path d="M118 201h66m112 0h9m-3-3 3 3-3 3" />
      <path d="M174 216v17h-35m35 0h39" strokeDasharray="4 5" />
      <rect
        x="109"
        y="226"
        width="30"
        height="23"
        rx="4"
        className="fill-background"
      />
      <path d="M115 232h18m-18 5h18m-18 6h13" />
      <rect
        x="213"
        y="226"
        width="30"
        height="23"
        rx="4"
        className="fill-background"
      />
      <path d="M224 232v11m-5-5h10m8-5 2 5-2 5" />
    </>
  );
}

function Backend() {
  return (
    <>
      <rect
        x="16"
        y="88"
        width="98"
        height="80"
        rx="6"
        className="fill-background"
      />
      <path d="M16 104h98M29 96h3m7 0h3m7 0h3M45 122l-10 9 10 9m40-18 10 9-10 9M70 116l-10 30" />
      <path d="M114 128h30m-5-5 5 5-5 5" strokeDasharray="4 4" />
      {[63, 113, 163].map((y) => (
        <g key={y}>
          <rect
            x="144"
            y={y}
            width="86"
            height="40"
            rx="6"
            className="fill-background"
          />
          <circle cx="157" cy={y + 20} r="3" className="service-accent-fill" />
          <path d={`M169 ${y + 20}h48`} />
        </g>
      ))}
      <path
        d="M187 103v10m0 40v10M230 83h25V57h17M230 133h42M230 183h25v26h17"
        strokeDasharray="4 4"
      />
      <ellipse cx="300" cy="47" rx="28" ry="10" className="fill-background" />
      <path d="M272 47v38c0 13 56 13 56 0V47M272 65c0 13 56 13 56 0" />
      <rect
        x="272"
        y="115"
        width="56"
        height="38"
        rx="6"
        className="fill-background"
      />
      <path
        d="M289 115v-9a11 11 0 0 1 22 0v9m-11 13v10"
        className="service-accent"
      />
      <rect
        x="272"
        y="190"
        width="56"
        height="38"
        rx="6"
        className="fill-background"
      />
      <path d="M282 203h36m-36 8h22m-22 8h29" />
      <path d="M114 230h116m-58-8v-11" className="opacity-45" />
    </>
  );
}

function Reliability() {
  return (
    <>
      <rect
        x="16"
        y="47"
        width="90"
        height="94"
        rx="6"
        className="fill-background"
      />
      <circle cx="37" cy="69" r="4" />
      <circle cx="37" cy="116" r="4" />
      <circle cx="82" cy="79" r="4" />
      <path d="M37 73v39m0-18c18 0 45-1 45-11" />
      <path d="M106 94h20m-5-5 5 5-5 5" strokeDasharray="4 4" />
      <rect
        x="126"
        y="47"
        width="90"
        height="94"
        rx="6"
        className="fill-background"
      />
      <rect x="143" y="64" width="56" height="56" rx="4" />
      <path d="M143 82h56M162 64v56M181 64v56" />
      <path d="M216 94h20m-5-5 5 5-5 5" strokeDasharray="4 4" />
      <rect
        x="236"
        y="47"
        width="100"
        height="94"
        rx="6"
        className="fill-background"
      />
      <path d="M255 105h65c16-24-9-41-24-31-9-20-38-10-39 7-16 0-20 24-2 24Z" />
      <path d="M285 106V86m-8 8 8-8 8 8" className="service-accent" />
      <path d="M61 141v19h225v-19M171 141v29" strokeDasharray="4 4" />
      <rect
        x="57"
        y="170"
        width="230"
        height="75"
        rx="6"
        className="fill-background"
      />
      <path d="M57 185h230M70 178h3m6 0h3m6 0h3m-21 51h97m-97-32v32m5-6 15-9 12 4 16-13 15 7 15-13 15 4" />
      <path
        d="M75 223l15-9 12 4 16-13 15 7 15-13 15 4"
        className="service-accent"
      />
      <path d="M186 201h76M186 212h60M186 223h68" className="opacity-65" />
      <circle cx="269" cy="178" r="2.5" className="service-accent-fill" />
    </>
  );
}

export function ServiceIllustration({ kind }: { kind: ServiceId }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 352 274"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="service-illustration"
    >
      {kind === "product" ? (
        <Product />
      ) : kind === "dashboard" ? (
        <Dashboard />
      ) : kind === "ai" ? (
        <Ai />
      ) : kind === "backend" ? (
        <Backend />
      ) : (
        <Reliability />
      )}
    </svg>
  );
}
