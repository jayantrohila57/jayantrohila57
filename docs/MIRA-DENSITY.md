# COSS UI × Base Mira density pass

**Scope:** all 56 installed COSS UI components were inspected against the official Base Mira registry. 52 received density changes; Checkbox Group, Collapsible, Form and Separator did not need density changes. Collapsible only received formatting. No shadcn component implementation replaced COSS or Base UI.

## Browse the comparison

| Area | Components | Detail |
| --- | ---: | --- |
| Controls | 14 | [Exact before / after, variants, touch behavior](mira-controls.md) |
| Overlays and pickers | 13 | [Exact before / after and overlay deviations](mira-overlays.md) |
| Display and feedback | 16 | [Exact before / after, calendar, toast and feedback](mira-display.md) |
| Navigation, layout, and forms | 13 | [Exact before / after and composition](mira-layout.md) |

Measurements use a 16 px base font and Tailwind's existing 4 px spacing unit. The global stylesheet differs from the baseline only in formatting; the spacing scale, theme colors and animations were not changed. Work is in the original worktree on `rebuild/jayant-worktree`, based on `7b2df5a`.

## Highlights

| Item | Before | After |
| --- | --- | --- |
| Default button, fine pointer | 32 px high at desktop width | 28 px high, 4 px gap and 14 px icon |
| Input shell, fine pointer | 32 px default at desktop width | 24 / 28 / 32 px for sm / default / lg |
| Select trigger, fine pointer | 28 / 32 / 36 px | 24 / 28 / 32 px |
| Card sectional inset | 24 px | 16 px |
| Progress track | 6 px | 4 px |
| Dialog desktop max width | 512 px | 384 px; 16 px sectional inset |

## Deliberate differences

- Touch controls and option rows keep or gain larger coarse-pointer hit areas. Text entry keeps 16 px on touch where appropriate. Checkbox/radio indicator visuals remain compact; use their associated labels to give them a larger accessible target. Calendar cell sizing is adaptive for narrow widths.
- Retained COSS-only variants and composition: XL controls, separate OTP inputs, Drawer swipe/snap and safe areas, nested dialog behavior, mobile sheet edge treatment, anchored toast, and Composer adaptive layout. No wholesale mapping onto Mira where the primitive types differ.
- Not every Mira component is smaller. Toast padding follows the larger Mira inset, and default popovers keep the COSS size-to-content behavior rather than forcing a fixed width. Source details per component are linked above.

## Verification

- Development-only gallery: [localhost:3017/mira-lab](http://127.0.0.1:3017/mira-lab). All 56 components have a named example; size and variant examples include Button, Input, Number Field, OTP, Toggle, Segmented Control, Tabs, Select, Table and horizontal/vertical sliders.
- Chrome gallery checked at **1440 × 960** and **390 × 844**, each in light and dark. All 56 sections rendered in each view with no horizontal page or pane overflow detected; spinner presence checked as an SVG. Measured fine-pointer buttons 20 / 24 / 28 / 32 / 36 px and input wrappers/select 24 / 28 / 32 px.
- Exercised alert dialog, dialog, drawer, sheet, popover and menu opening/dismissal; selected a select option, switched tabs, and displayed a toast. Settled sheet measured 384 px on desktop and 292.5 px at 390 px viewport, with no edge overflow. Width emulation did not emulate a physical coarse-pointer device; mobile hit areas were inspected in source, not tested on hardware.
- Default and size samples are rendered, but not every possible variant/state/theme/device combination or independent fullscreen interaction was exercised. No visual pixel-diff baseline or touch-device pass has been claimed.
- `pnpm lint`, `pnpm run validate:content`, `pnpm run types:check`, `pnpm build`, `git diff --check`: passed. Scoped lint normalization kept the intentional COSS div-group and delegated focus semantics. Vendored skill examples are excluded from app lint, and Biome now parses Tailwind CSS v4 directives.
- No production deploy or push, and no portfolio homepage redesign.

## Registry evidence

Retrieved 52 official registry sources (including neighboring primitives); 42 correspond by exact local filename. Missing exact matches are mapped in the family reports. These URLs and hashes pin what was inspected; upstream may change.

| Registry item | Source | Registry response SHA-256 |
| --- | --- | --- |
| accordion | [registry/base-mira/ui/accordion.tsx](https://ui.shadcn.com/r/styles/base-mira/accordion.json) | `d379a7510b67b551c91a7d1c627b4aa6f51e6e334acfcab15503242884e7a6a2` |
| alert | [registry/base-mira/ui/alert.tsx](https://ui.shadcn.com/r/styles/base-mira/alert.json) | `0f26164239bd616dd20eb0ec803e8d316b3d111e23ce6173a9b47a34d1a2b08f` |
| alert-dialog | [registry/base-mira/ui/alert-dialog.tsx](https://ui.shadcn.com/r/styles/base-mira/alert-dialog.json) | `9986e34d15580ec2bad93a7257552620d7c19efadf76f5ed71dea8f0cee54f23` |
| avatar | [registry/base-mira/ui/avatar.tsx](https://ui.shadcn.com/r/styles/base-mira/avatar.json) | `e79848599d661ecaf420652bf43984d7d9f278e4b5135d3b01e85c3231a5b77e` |
| badge | [registry/base-mira/ui/badge.tsx](https://ui.shadcn.com/r/styles/base-mira/badge.json) | `f6905a8ba4a403b4d791ee0676d42e7a193176b8f326d28d5986f9d3363121fd` |
| breadcrumb | [registry/base-mira/ui/breadcrumb.tsx](https://ui.shadcn.com/r/styles/base-mira/breadcrumb.json) | `082174acd1425fa4b57b9b407a666d3741f2ef4329dc96bbcf986b07202bdffb` |
| bubble | [registry/base-mira/ui/bubble.tsx](https://ui.shadcn.com/r/styles/base-mira/bubble.json) | `5d16b6dcdafe7e530f0dad5a4914e0e18c6c0187cf460cedd514f9a363f21ca8` |
| button | [registry/base-mira/ui/button.tsx](https://ui.shadcn.com/r/styles/base-mira/button.json) | `d52220e168417a5e4732b913a31756d54c81d0243f2cd3102ef9eb96cb0472e3` |
| button-group | [registry/base-mira/ui/button-group.tsx](https://ui.shadcn.com/r/styles/base-mira/button-group.json) | `552e981bf06801cec3f03e9ac145a8cab986a0f0c7201e0070f4bd344b2b220f` |
| calendar | [registry/base-mira/ui/calendar.tsx](https://ui.shadcn.com/r/styles/base-mira/calendar.json) | `c633ad69e61d36f362baf4ba0372400f89904191c8f76b124fcc27939547c980` |
| card | [registry/base-mira/ui/card.tsx](https://ui.shadcn.com/r/styles/base-mira/card.json) | `e9b1bab1760735e479f8c1937d822a02c59359a32dba505a7ad53e2631f293cd` |
| checkbox | [registry/base-mira/ui/checkbox.tsx](https://ui.shadcn.com/r/styles/base-mira/checkbox.json) | `e0bfd1a67d0a4d76da9b531f205b8f3b786bd8c29bf2fd6c3477265f6085e41f` |
| collapsible | [registry/base-mira/ui/collapsible.tsx](https://ui.shadcn.com/r/styles/base-mira/collapsible.json) | `4a9cd7545821c63367787b852fcc3094a2b1716b0bca17643eaed600af730dda` |
| combobox | [registry/base-mira/ui/combobox.tsx](https://ui.shadcn.com/r/styles/base-mira/combobox.json) | `959e8f2b1b616f6a723714f71409c1eafac233baf6cd93f14fb87a73ed0b95d6` |
| command | [registry/base-mira/ui/command.tsx](https://ui.shadcn.com/r/styles/base-mira/command.json) | `e974546341a518f3285d44ffbf9fe1e1da14b7b50e771f9a055cf5d3b9eaca66` |
| context-menu | [registry/base-mira/ui/context-menu.tsx](https://ui.shadcn.com/r/styles/base-mira/context-menu.json) | `28148ab54e62e6ad2add922ae3cb873cd5160028a1f899a2f41b1b1808bbd73f` |
| dialog | [registry/base-mira/ui/dialog.tsx](https://ui.shadcn.com/r/styles/base-mira/dialog.json) | `89f22f84b914b2d0b92af9595c1c2ee30cc443faccf5ee332bec57a7ee7171f4` |
| drawer | [registry/base-mira/ui/drawer.tsx](https://ui.shadcn.com/r/styles/base-mira/drawer.json) | `934a361507f981f687a1a00b706749fd931be66b7bca810d825cb3de170cb537` |
| dropdown-menu | [registry/base-mira/ui/dropdown-menu.tsx](https://ui.shadcn.com/r/styles/base-mira/dropdown-menu.json) | `5328f23d516a41000c87c735a575da4413849496535fdb8b2b6133356b607b1d` |
| empty | [registry/base-mira/ui/empty.tsx](https://ui.shadcn.com/r/styles/base-mira/empty.json) | `b1828b516fa070e1431adb383b8f544aa6b330e5265280e2b92c81119e136723` |
| field | [registry/base-mira/ui/field.tsx](https://ui.shadcn.com/r/styles/base-mira/field.json) | `ce624ac56c41fb4dd773e986f8190d2127cc93cdea9b836f89ece8a072f68d47` |
| hover-card | [registry/base-mira/ui/hover-card.tsx](https://ui.shadcn.com/r/styles/base-mira/hover-card.json) | `dcb56878157ac1e2b22b77e36455dacad5fb2bffa0513bc8496ea0ecb114aba9` |
| input | [registry/base-mira/ui/input.tsx](https://ui.shadcn.com/r/styles/base-mira/input.json) | `af7a8d7f71d8ad00ffe6e455febfcbfb8cce7792da521ae2b718af47add5bb55` |
| input-group | [registry/base-mira/ui/input-group.tsx](https://ui.shadcn.com/r/styles/base-mira/input-group.json) | `f72777ae3e23ef80ac2b6a1c36315b21a85a53ba40bd5f937c2b197ff54ca0b8` |
| input-otp | [registry/base-mira/ui/input-otp.tsx](https://ui.shadcn.com/r/styles/base-mira/input-otp.json) | `b9a7de03247601cf6e04a7515089a7668c16d33a1eb2fc5bc8a7ed2fcdea20af` |
| item | [registry/base-mira/ui/item.tsx](https://ui.shadcn.com/r/styles/base-mira/item.json) | `3beb7be0d50598f9379fde59aa350842f7503d7a377b93fc36e6465672c3e078` |
| kbd | [registry/base-mira/ui/kbd.tsx](https://ui.shadcn.com/r/styles/base-mira/kbd.json) | `a6f1999ceb4cd837570801c9496be2d0962c322b03cb236d472f3b923e53767e` |
| label | [registry/base-mira/ui/label.tsx](https://ui.shadcn.com/r/styles/base-mira/label.json) | `c1a112b593258f3bf441a614350f0610d1c646249ffb9db74f324086c9862919` |
| menubar | [registry/base-mira/ui/menubar.tsx](https://ui.shadcn.com/r/styles/base-mira/menubar.json) | `259f5b477bff33a3b26599a437eb0d8523299313d09e7e40c6246a5d3c8bdb5f` |
| native-select | [registry/base-mira/ui/native-select.tsx](https://ui.shadcn.com/r/styles/base-mira/native-select.json) | `9f2c1795a80791dbfd28fdabb146ffa45005a4305937a260427154ef470a42c4` |
| navigation-menu | [registry/base-mira/ui/navigation-menu.tsx](https://ui.shadcn.com/r/styles/base-mira/navigation-menu.json) | `4e0efaaade4084fc0b8e955bb2946302eae7db2988385cee2e7b563989396b96` |
| pagination | [registry/base-mira/ui/pagination.tsx](https://ui.shadcn.com/r/styles/base-mira/pagination.json) | `d5c3b00f6feca8955021e0c67f9fbab85f4242f39e3590b9e8e05c6ecbec4c39` |
| popover | [registry/base-mira/ui/popover.tsx](https://ui.shadcn.com/r/styles/base-mira/popover.json) | `a3cfb6ce195529aa3bc7084564fcf920b5b455a180b65c5a087a3096c716687b` |
| progress | [registry/base-mira/ui/progress.tsx](https://ui.shadcn.com/r/styles/base-mira/progress.json) | `7536b1af8ed4c745d410d01b4dea86c0d5f5d3f9e8ebc7f8da1a7200207a7799` |
| radio-group | [registry/base-mira/ui/radio-group.tsx](https://ui.shadcn.com/r/styles/base-mira/radio-group.json) | `7774d3be456a019cf4807573b8f12df9c87b57d90763b35fe337e546dda91b53` |
| scroll-area | [registry/base-mira/ui/scroll-area.tsx](https://ui.shadcn.com/r/styles/base-mira/scroll-area.json) | `ee0d2e1b7aa0ca1515402c6490f8de1fa00c2672e953cdf46e5a8153296cf768` |
| select | [registry/base-mira/ui/select.tsx](https://ui.shadcn.com/r/styles/base-mira/select.json) | `04b6469ef0bfac3061ad081f8c2e32c7f431401f0f67a4a5f3d37d7164e3cc99` |
| separator | [registry/base-mira/ui/separator.tsx](https://ui.shadcn.com/r/styles/base-mira/separator.json) | `0cc3f6ccaf1546ea3384e4913e751e72cf28f004b6ac2eb077b9557abe5683a5` |
| sheet | [registry/base-mira/ui/sheet.tsx](https://ui.shadcn.com/r/styles/base-mira/sheet.json) | `1572bdf01e32de0b86a2ec5a47bbb7d5e5774291e633caefcac9137ebeec23a2` |
| sidebar | [registry/base-mira/ui/sidebar.tsx](https://ui.shadcn.com/r/styles/base-mira/sidebar.json) | `3ccf1a1aaa139a3dd0eff200f99cca92a24426b7f31ef7892726f2f07d582a1f` |
| skeleton | [registry/base-mira/ui/skeleton.tsx](https://ui.shadcn.com/r/styles/base-mira/skeleton.json) | `32d89a7d0074d41a511390679578a3af78cd4c9c8beba8666ee67070d7d23ed8` |
| slider | [registry/base-mira/ui/slider.tsx](https://ui.shadcn.com/r/styles/base-mira/slider.json) | `fcaadc7477982239415d99861f3882c0ebb86338181b5748cbd5f63e4242d4ec` |
| sonner | [registry/base-mira/ui/sonner.tsx](https://ui.shadcn.com/r/styles/base-mira/sonner.json) | `cf728e7f49c57777aed0f62609d5c77eeb52ee63b022a402df8e9870529ca20b` |
| spinner | [registry/base-mira/ui/spinner.tsx](https://ui.shadcn.com/r/styles/base-mira/spinner.json) | `042e34f0be8496a4f8e20a2ca50c7050b5a93e2bcb25bd9546f70e661575a66b` |
| switch | [registry/base-mira/ui/switch.tsx](https://ui.shadcn.com/r/styles/base-mira/switch.json) | `e268ed66895ddbaaf2529722c289c4a2f6b668f423305afa94022f7e4df24c08` |
| table | [registry/base-mira/ui/table.tsx](https://ui.shadcn.com/r/styles/base-mira/table.json) | `10cf7cb50f32a0d53c09f1adfce2678fff30798cd1827c9856f51e26b748b997` |
| tabs | [registry/base-mira/ui/tabs.tsx](https://ui.shadcn.com/r/styles/base-mira/tabs.json) | `bf375d7e60467884226bc73adad312bfcc714bb7e858822b704044445bc0e55b` |
| textarea | [registry/base-mira/ui/textarea.tsx](https://ui.shadcn.com/r/styles/base-mira/textarea.json) | `d94a627d74a1fb8d3e61f3ca4a9c2db1d09a0d43d9e789cb986b9a3192215052` |
| toast | [registry/base-mira/ui/toast.tsx](https://ui.shadcn.com/r/styles/base-mira/toast.json) | `d07c0cad780840eabf4ceec4f8357b2e9c0c3fa7e557cba3c97309e0ca8c451d` |
| toggle | [registry/base-mira/ui/toggle.tsx](https://ui.shadcn.com/r/styles/base-mira/toggle.json) | `60001206149007f705d8b6c3e011301f392062ee5767f4aafe438b39895ab047` |
| toggle-group | [registry/base-mira/ui/toggle-group.tsx](https://ui.shadcn.com/r/styles/base-mira/toggle-group.json) | `01072d61a6de5654a51ce4b9b05c38756f6008d2b558a378277c93c3e6843b04` |
| tooltip | [registry/base-mira/ui/tooltip.tsx](https://ui.shadcn.com/r/styles/base-mira/tooltip.json) | `e54ea56d1524bb1f23f6a85394c431fd625955693585b241d395ca48705cc634` |
