# Components

Every component binds behavior to classes in `hackbuild.css` and ships no
styles of its own. Anything a component renders you can also build with the
raw classes; the class name is listed with each component.

All two way state uses `v-model`. All props are optional unless marked
required. Sizes and variants are unions, not free strings.

Import everything from the package root:

```ts
import { HbButton, HbPanel, useToast } from '@virgilvox/hackbuild-ui'
```

## Brand

### HbMark

The canonical two-path mark. `class: none, inline svg`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `number \| string` | `28` | 16 px floor on screen |
| `reversed` | `boolean` | `false` | arc in paper, for ink backgrounds |
| `label` | `string` | `hack.build mark` | accessible name |

The paths are exported from the package as `ARC_D`, `WRENCH_D`,
`MARK_VIEWBOX` and the other constants if you need to place them in your own SVG.
Never redraw or trace the mark.

### HbWordmark

`hack` in ink, dot and `build` both pink. `class: hb-wordmark`

| Prop | Type | Default |
|---|---|---|
| `size` | `number \| string` | `18` |

### HbIcon

Font Awesome 6 solid and brands, baked in as path data. `class: hb-icon`,
plus `.hb-iconbtn` for icon-only actions. Full list and usage patterns in
docs/icons.md.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `IconName` | | required, solid or brand name |
| `size` | `number \| string` | `16` | height; width follows the glyph |
| `label` | `string` | | without it the icon is decorative |

## Chrome

### HbHeader

Ink bar with the pink bottom rule. Identity and state only, no verbs.
`class: hb-header`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | | the tool name, not hack.build |
| `accent` | `string` | `''` | trailing part rendered pink |
| `suffix` | `string` | `''` | rendered after the accent in paper: `PIP` `.` `bench` |
| `tagline` | `string` | `''` | dropped below 900 px |
| `taglineKind` | `'brand' \| 'tool'` | `'brand'` | `tool` sets a tool tagline in Special Elite; the brand line stays Libre Baskerville italic |
| `mark` | `boolean` | `true` | hide when slotting a custom logo |

Slots: `logo`, default (status pill, mode switch), and the tagline renders
last. Push content right with `<span class="hb-spacer" style="margin-left:auto" />`.

### HbTabs

Destinations under the header. `class: hb-tabs, hb-tab`

| Prop | Type | Notes |
|---|---|---|
| `tabs` (required) | `Array<{label, value} \| string>` | three to eight |
| `v-model` | `string \| number` | active tab value |
| `label` | `string` | accessible name of the strip |
| `idPrefix` | `string` | tab `${idPrefix}-tab-${value}` controls panel `${idPrefix}-panel-${value}` |

Arrow keys, Home and End move between tabs; only the current tab is in the
tab order.

The strip scrolls sideways on narrow screens rather than wrapping.

### HbToolbar

Verbs and global settings. `class: hb-bar`

| Prop | Type | Default |
|---|---|---|
| `ink` | `boolean` | `false` |

### HbStatusBar

Pinned figures strip. VT323 only, never a control. Wrap key numbers in
`<b>` for pink. `class: hb-statusbar`

### HbAppShell

The full-height tool layout. Slots: `header`, `tabs`, `toolbar`, default
(work column), `rail`, `statusbar`. Pinned chrome, scrolling work and rail;
unpins and stacks below 900 px. `class: hb-app, hb-work, hb-main, hb-rail`

### HbShell

Centered content column. `class: hb-shell`

| Prop | Type | Default |
|---|---|---|
| `width` | `'wide' \| 'narrow'` | `'wide'` |

## Page sections

The recurring anatomy of a marketing page or zine. Tool chrome uses the
bars above instead.

### HbNav

Page navigation: ink bar, mark plus wordmark left, links right, one pink
call to action at most. Below 760 px the links collapse into a drawer.
`class: hb-nav, hb-nav-link, hb-nav-cta`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `links` | `Array<{label, href, active?, cta?}>` | | |
| `homeHref` | `string` | `'/'` | brand link target |

Slots: `brand`, default (custom links), `drawer` (custom drawer content).

### HbHero

Kicker on an ink plate, the big marker headline, prose, one pink action.
Put an ink plate behind one phrase with `.hb-ink-block`, tilt at most one
thing. `class: hb-hero, hb-kicker, hb-ink-block`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `kicker` | `string` | | VT323 tag above the headline |
| `kickerPink` | `boolean` | `false` | |
| `shell` | `boolean` | `true` | wraps content in HbShell |

Slots: `title`, default (sub copy), `actions`, `decor` (absolutely positioned garnish).

### HbSectionHead

Opens a page section: optional kicker, marker title, one quiet link pushed
right. `class: hb-sechead, hb-sechead-link, hb-title-underline`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | | required, or use the default slot |
| `kicker` | `string` | | |
| `linkLabel`, `linkHref` | `string` | | the quiet link, left align only |
| `align` | `'left' \| 'center'` | `'left'` | centered heads for standalone bands |
| `underline` | `boolean` | `false` | 4 px rule under the title |

### HbMediaCard

The project card: media plate on top, tag row, marker title, copy, quiet
links along the bottom. `class: hb-media-card, hb-media, hb-media-body`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | | required, or use the title slot |
| `interactive` | `boolean` | `false` | pink shadow lift on hover |
| `as` | `string` | `'div'` | `'a'` with `href` for links |

Slots: `media` (image, icon, anything), `badges` (overlay tags pinned to
the plate), `tags` (HbTag row), default (copy), `links` (`.hb-link`
anchors with a trailing arrow icon), `footer` (author avatar plus an
`.hb-stats` count row).

With no media slotted the plate carries an `HbCover` seeded by the title;
set `cover` false to drop the plate entirely.

### HbCover

Placeholder for projects with no image yet: a solid identity plate from
the palette with a big paper icon, the way the magazine and resume cards
do it. Same seed, same icon, same color. `class: hb-cover`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `seed` | `string` | | picks the icon and plate color deterministically |
| `icon` | `IconName` | | explicit, beats the seed |
| `color` | `PlateName \| string` | | ink, pink, teal, purple, blue, amber, green, or any css color |
| `ghost` | `boolean` | `false` | the quiet app style: faded icon on ink |
| `graph` | `boolean` | `false` | faint graticule |
| `size` | `number` | `64` | icon size |

### HbPlaylist

The resume video section as one component: pink framed player beside a
numbered VT323 track list, playing track flipped pink, prev and next, and
an autoplay chip. `class: hb-playlist, hb-track`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `Array<{title, youtube?, vimeo?, src?, duration?, date?}>` | | required |
| `v-model` | `number` | `0` | playing track index |
| `v-model:autoplay` | `boolean` | `false` | next wraps to the first track |
| `heading` | `string` | `'playlist'` | |

Emits `change` with the new index. Slot `empty` fills the well when a
track has no source.

### HbPlaque

Award plaque: recognition, achievements, badges earned. The pink diamond
pinned at a corner carries the accent. `class: hb-plaque`

| Prop | Type | Default |
|---|---|---|
| `title` | `string` | required |
| `meta` | `string` | VT323 line: year, place, event |
| `icon` | `IconName` | `'trophy'` |
| `pin` | `'left' \| 'right'` | `'left'` |

### HbVideoFrame

The one pink border in a video section: a 16 by 9 well on the void.
YouTube embeds through youtube-nocookie with modest branding.
`class: hb-vframe, hb-vframe-media`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `youtube` | `string` | | id or url |
| `vimeo` | `string` | | id or url |
| `src` | `string` | | file url, native video element |
| `title` | `string` | `'video'` | accessible name |

Default slot renders inside the well when no source prop is given.

### HbTimeline, HbTimelineItem

Left pink rule entries: jobs, releases, changelog.
`class: hb-timeline, hb-tl-item`

| Prop (item) | Type | Notes |
|---|---|---|
| `title` | `string` | required, marker face |
| `sub` | `string` | uppercase line under the title |
| `period` | `string` | VT323, pushed right |

Slots: default (body), `tags`.

### HbCta

The closing band: ink, centered, colorless caution stripes on the edges.
The pink stays on the single primary button, never the band.
`class: hb-cta, hb-stripes`

| Prop | Type | Default |
|---|---|---|
| `title` | `string` | required, or use the title slot |
| `stripes` | `boolean` | `true` |

Slots: default (sub copy), `actions`.

### HbFooter

Ink footer with the pink top rule: brand and tagline left, link columns
(`.hb-footer-col`), social icon squares, stamp along the dashed bottom.
`class: hb-footer` and children

| Prop | Type | Notes |
|---|---|---|
| `tagline` | `string` | |
| `stamp` | `string` | the dashed bottom line |

Slots: `brand`, default (link columns), `social` (`.hb-iconbtn` links),
`bottom`.

## Surfaces

### HbPanel

Raised paper with the 5 px block shadow. `class: hb-panel, hb-panel-hd`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `heading` | `string` | | or use the `head` slot |
| `head` | `'editorial' \| 'instrument'` | `'editorial'` | marker on a rule, or VT323 on an ink bar. One style per artifact |
| `sunk` | `boolean` | `false` | flush well, no shadow |

### HbCard

Same surface, lifts on hover when interactive. `class: hb-card`

| Prop | Type | Default |
|---|---|---|
| `interactive` | `boolean` | `false` |
| `as` | `string` | `'div'` |

### HbStage

The void with the pink offset shadow. Canvases, scopes, waterfalls, 3D
views. Give a canvas inside it `class="hb-scope"`. `class: hb-stage`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `graph` | `boolean` | `false` | the 32 px pink graticule |
| `label` | `string` | | dimmed label at the top |

### HbCallout

Pink left rule on a pink wash. One or two per page. `class: hb-callout`

| Prop | Type | Default |
|---|---|---|
| `variant` | `'pink' \| 'ok' \| 'warn' \| 'err' \| 'info'` | `'pink'` |

### HbFold

Disclosure. Fiddly controls fold away rather than being deleted.
`class: hb-fold`

| Prop | Type | Notes |
|---|---|---|
| `summary` (required) | `string` | |
| `v-model` | `boolean` | open state, optional |

### HbSticker

Rotated hand-lettered tag. One per view. `class: hb-sticker`

| Prop | Type | Default |
|---|---|---|
| `variant` | `'primary' \| 'secondary'` | `'primary'` |

### HbNum

Circular section badge, one of the two allowed radii. `class: hb-num`

## Controls

### HbButton

`class: hb-btn` and variants

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | danger is the pink fill, one per view. ghost is for inside stages |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| `block` | `boolean` | `false` | full width |
| `disabled` | `boolean` | `false` | |
| `loading` | `boolean` | `false` | spinner replaces the icon slot |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | |
| `as` | `string` | `'button'` | `'a'` with `href` for links |

Slots: default, `icon`. Emits `click`.

### HbChip

Filter and multi-select toggle. `class: hb-chip`

| Prop | Type | Notes |
|---|---|---|
| `v-model` | `boolean` | on state, optional |
| `disabled` | `boolean` | |
| `toggle` | `boolean` | ink fill when on, for toggles inside a bench; pink stays for the one primary selection |

Text on the pink on-state is ink.

### HbSeg

Segmented mode switch. Two or three options only; past that use a select.
`class: hb-seg`

| Prop | Type |
|---|---|
| `options` (required) | `Array<{label, value} \| string>` |
| `v-model` | `string \| number` |
| `toggle` | `boolean`: ink when on, for a view switch beside a focal value |

### HbInput, HbTextarea

`class: hb-input, hb-textarea`

| Prop | Type | Notes |
|---|---|---|
| `v-model` | `string \| number` | |
| `invalid` | `boolean` | red border |
| `rows` | `number` | textarea only, default 4 |

Native attributes (placeholder, type, inputmode, disabled) fall through.

### HbSelect

`class: hb-select`

| Prop | Type | Notes |
|---|---|---|
| `options` | `Array<{label, value, disabled?} \| string \| number>` | or slot `<option>` elements |
| `v-model` | `string \| number` | |
| `invalid` | `boolean` | |

### HbCheckbox, HbRadio

Native controls carrying the pink accent, label as slot.
`class: hb-check`

| Prop | Type | Notes |
|---|---|---|
| `v-model` | checkbox `boolean`, radio `string \| number` | |
| `value` (required) | radio only | the value this radio selects |
| `name` | radio only | |
| `disabled` | `boolean` | |
| `title` | radio only | card form: the option name. Set it to get `.hb-rcard` |
| `desc` | radio only | card form: one line of what it means |
| `trade` | radio only | card form: what it costs, a quieter line |

The card form needs `name` and a `.hb-rcards` wrapper with
`role="radiogroup"` and a label. Vanilla `radioCards(el, { value,
onChange, name })` wires the same markup.

### HbSwitch

Rectangular toggle, knob slides, pink when on. `class: hb-switch`

| Prop | Type | Notes |
|---|---|---|
| `v-model` | `boolean` | |
| `label` | `string` | accessible name |
| `disabled` | `boolean` | |

### HbField

Label, control, hint or error. `class: hb-field`

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | |
| `for` | `string` | id of the control in the slot |
| `hint` | `string` | |
| `error` | `string` | replaces the hint when present |

### HbSlider

Label, track, live value. The default control of every panel.
`class: hb-slider`

| Prop | Type | Default |
|---|---|---|
| `label` (required) | `string` | |
| `v-model` | `number` | |
| `min`, `max`, `step` | `number` | `0`, `100`, `1` |
| `unit` | `string` | appended to the readout |
| `format` | `(value: number) => string` | custom readout |
| `disabled` | `boolean` | `false` |

### HbDropdown

Action menu under a trigger. Closes on outside click and escape.
`class: hb-menu-wrap, hb-menu, hb-menu-item`

| Prop | Type | Default |
|---|---|---|
| `label` | `string` | trigger button text |
| `items` | `Array<{label, value, disabled?}>` | |
| `align` | `'left' \| 'right'` | `'left'` |

Emits `select` with the item value. Slots: `trigger` (receives `toggle`
and `open`), default (custom menu content, receives `close`).

## Data

### HbTag

Static VT323 tag on a plate: category, badge, year. Not a control; the
interactive cousin is HbChip. `class: hb-tag`

| Prop | Type | Default |
|---|---|---|
| `variant` | `'ink' \| 'pink' \| 'outline' \| 'lit-ok' \| 'lit-warn' \| 'lit-err'` | `'ink'` |

The lit variants are outlined status tags for ink bars and the void:
slime, lit warn, lit err.

### HbKv

Label left, readout right, dashed divider. The workhorse row of every
panel. `class: hb-kv`

| Prop | Type | Notes |
|---|---|---|
| `label` (required) | `string` | |
| `value` | `string \| number` | or use the slot |

### HbTable

Ink header, dashed rules, sunk stripes, pink wash on hover. Scrolls inside
its own wrapper. `class: hb-table, hb-scroll-x`

| Prop | Type | Notes |
|---|---|---|
| `columns` | `Array<{key, label, numeric?}>` | numeric right-aligns with tabular figures |
| `rows` | `Array<Record<string, unknown>>` | |

Scoped slot `cell-<key>` overrides a cell: receives `row` and `value`. Or
skip the props and slot your own `<thead>` and `<tbody>`.

### HbList, HbRow

Bookmarks, device lists, capture sessions. `class: hb-list, hb-row`

| Prop (HbRow) | Type | Default |
|---|---|---|
| `active` | `boolean` | `false` |
| `as` | `string` | `'button'` |

### HbPill

Status with a leading dot. Shows the connection, not the task.
`class: hb-pill`

| Prop | Type | Default |
|---|---|---|
| `status` | `'none' \| 'live' \| 'ok' \| 'warn' \| 'err'` | `'none'` |

### HbMeter

Pink fill on an ink track. `class: hb-meter`

| Prop | Type | Default |
|---|---|---|
| `value` (required) | `number` | |
| `max` | `number` | `100` |
| `label` | `string` | accessible name |

### HbSegMeter

Segmented signal meter. Slime below the threshold, the whole lit run flips
pink above it. `class: hb-segmeter`

| Prop | Type | Default |
|---|---|---|
| `value` (required) | `number` | zero to one |
| `segments` | `number` | `24` |
| `threshold` | `number` | `0.8` |
| `label` | `string` | |

### HbConsole

Void background, VT323, newest line at the top, one color per severity.
`class: hb-console`

| Prop | Type | Default |
|---|---|---|
| `lines` (required) | `Array<{text, t?, level?}>` | level: ok, warn, err, info, hit |
| `newestFirst` | `boolean` | `true` |
| `height` | `string` | `'180px'` |

### HbDial

The one giant primary readout per tool, and only one. Click the top half
of a digit to raise it, the bottom half to lower it; the wheel works too.
`class: hb-dial`

| Prop | Type | Default |
|---|---|---|
| `v-model` | `number` | |
| `digits` | `number` | `3` integer places |
| `decimals` | `number` | `3` |
| `unit` | `string` | |
| `min`, `max` | `number` | `0`, unbounded |
| `readonly` | `boolean` | `false` |

### HbTiles, HbTile

Preset tap targets, 96 px minimum. `class: hb-tiles, hb-tile`

| Prop (HbTile) | Type | Notes |
|---|---|---|
| `name` (required) | `string` | marker face |
| `sub` | `string` | Plex sub line |
| `active` | `boolean` | fills pink |

### HbAvatar

A square. This system does not crop people into circles. Pass a `seed`,
usually the username, and it renders the same DiceBear avataaars little
person hack-build seeds its users with, on a plate color picked from the
same seed. The `critter` variant is the offline alternative: a local
pixel robot, no third party, and the automatic fallback when the person
generator cannot be reached. Fallback order: image, person, critter,
marker initials. `class: hb-avatar`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | `string` | | |
| `alt` | `string` | | |
| `seed` | `string` | | generates the face and picks the plate |
| `variant` | `'person' \| 'critter'` | `'person'` | avataaars, or the offline robot |
| `initials` | `string` | | two characters at most |
| `plate` | `PlateName` | | explicit plate color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |

The generator is exported as `critterFromSeed` and `hashSeed` for drawing
critters outside the avatar.

### HbVerified

A small pink check next to a display name. `class: hb-verified`

| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `'verified'` |

### HbStat

The big VT323 figure with a label under it: about pages, profile headers,
dashboards. `class: hb-stat-block`

| Prop | Type |
|---|---|
| `value` | `string \| number`, required |
| `label` | `string`, required |

### HbDots

Square pips filled pink up to the level: difficulty, skill.
`class: hb-dots`

| Prop | Type | Default |
|---|---|---|
| `value` | `number` | required |
| `max` | `number` | `5` |
| `label` | `string` | `'level'` |

### HbCountdown

Ticking VT323 blocks on ink plates: contest deadlines, drop timers.
Emits `done` once at zero. `class: hb-countdown`

| Prop | Type | Notes |
|---|---|---|
| `until` | `Date \| number \| string` | required |

### HbKbd

Keyboard hint. `class: hb-kbd`

## Feedback

### HbModal

Centered panel over a scrim. Focus trapped, escape closes, body scroll
locked. `class: hb-modal`

| Prop | Type | Default |
|---|---|---|
| `v-model` | `boolean` | |
| `title` | `string` | |
| `width` | `number` | `640` |
| `closable` | `boolean` | `true` |
| `closeOnBackdrop` | `boolean` | `true` |
| `closeOnEscape` | `boolean` | `true` |

Slots: default, `footer`. Emits `close`.

### HbDrawer

Full-height panel sliding from an edge. The mobile home of the rail.
`class: hb-drawer`

| Prop | Type | Default |
|---|---|---|
| `v-model` | `boolean` | |
| `side` | `'left' \| 'right'` | `'right'` |
| `closeOnBackdrop` | `boolean` | `true` |

### HbToaster and useToast

One toast at a time, bottom center, ink plate, pink rule, gone in about a
second. Render `<HbToaster />` once near the app root. `class: hb-toast`

```ts
const { toast } = useToast()
toast('bookmark saved')          // default 1400 ms
toast('capture armed', 3000)
```

### HbSpinner

Three meter segments blinking in order. `class: hb-spinner`

### HbSkeleton

Breathing paper-edge block. `class: hb-skeleton`

| Prop | Type | Default |
|---|---|---|
| `width` | `string` | `100%` |
| `height` | `string` | `1em` |

### HbEmptyState

Dashed well that says what is missing and what to do. `class: hb-empty`

| Prop | Type |
|---|---|
| `title` (required) | `string` |

Slots: default (body text), `action`.

### HbPagination

Chips in a row, current page pink. `class: hb-pages, hb-page`

| Prop | Type | Default |
|---|---|---|
| `v-model` | `number` | current page, from 1 |
| `pages` (required) | `number` | total |
| `window` | `number` | `1` pages shown around the current |

## Bench layer

The strips, stage overlays and rail rows of a design bench (GUIDELINES
section 9). Each composes the components above and carries no styles.

### HbSteps

The steps strip on the HbTabs markup. Numbered, equal width, ok badge on
done steps. Swaps itself for an HbSelect before a tile would clip.
`class: hb-tabs hb-steps`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `steps` (required) | `Array<{label, value, done?} \| string>` | | the last is the export step |
| `label` | `string` | `'steps'` | accessible name |
| `v-model` | `string \| number` | | current step |

Emits `change(value)`. Arrow keys, Home and End move between steps.

### HbGuide

The guide strip inside HbToolbar: `STEP N NAME`, the goal, the verbs at the
right end. `class: hb-bar hb-guide`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `step` (required) | `number` | | one-based |
| `name` (required) | `string` | | step name |
| `goal` | `string` | `''` | one sentence, dropped under 640 px |
| `verbs` | `Array<{id, label, icon, disabled?, title?}>` | undo, redo, open, save, guide | icon squares under 640 px |

Emits `verb(id)`. Default slot sits between the goal and the verbs.

### HbStageOverlay

HbStage with positioned slots. `class: hb-stage hb-stage-ov`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `graph` | `boolean` | `false` | the pink graticule |
| `quiet` | `boolean` | `false` | drops the pink shadow while the welcome card holds it |

Slots: default (the canvas), `tl` (cams, `.hb-cams`), `tr` (legend),
`bl` (hud, `.hb-hud`), `br` (busy), `center` (welcome).

### HbMaterials

Slot table as the rail panel, the stage legend, or slot chips. Props only;
it never reads a profile. `class: hb-mat`, `hb-legend`, `hb-legend-chips`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `slots` (required) | `Array<{slot, color, material, parts?, role?}>` | | |
| `variant` | `'rail' \| 'legend' \| 'chips'` | `'rail'` | chips go in the status strip; they show under 640 px where the legend hides |
| `label` | `string` | `'materials'` | accessible name |

The legend variant has a default slot for mode notes in the lit set.

### HbWelcome

First-run card over the stage centre, on HbTiles for the starts. A
non-modal dialog: it covers the stage, not the page. `class: hb-welcome`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` (required) | `string` | | the tool name |
| `accent` | `string` | `'.'` | pink |
| `suffix` | `string` | `''` | ink, usually `bench` |
| `note` | `string` | `''` | two lines in Special Elite |
| `steps` | `Array<{name, text}>` | `[]` | |
| `starts` (required) | `Array<{id, name, sub?, primary?}>` | | one primary, the focal pink |
| `v-model:open` | `boolean` | `true` | |

Emits `start(id)` (and closes) and `close`. Escape closes.

### HbParamRow

One parameter. HbSlider with a paired number, or HbSelect, HbSwitch or
HbSeg by `type`. `class: hb-prow`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` (required) | `string` | | the 96 px column |
| `type` | `'range' \| 'select' \| 'switch' \| 'seg'` | `'range'` | |
| `min`, `max`, `step` | `number` | `0`, `100`, `1` | the number clamps to these |
| `unit` | `string` | `''` | |
| `options` | `Array` | `[]` | select and seg |
| `defaultValue` | `number \| string \| boolean` | | shows the reset mark once the value differs |
| `disabled`, `reason` | `boolean`, `string` | `false`, `''` | the reason shows under the row |
| `v-model` (required) | `number \| string \| boolean` | | |

Emits `touch(value)` on each range input (preview only), `commit(value)`
when the value settles, and `reset(value)`.

## AI and 3D layer

GUIDELINES.md section 10. Every component binds to a class that also works
alone in a vanilla page; `playground/ai-static.html` shows the markup.

### HbViewport

The stage for a scene. Slots `default` (the canvas), `tl`, `tr`, `bl`,
`br`, `b` (the bottom band of verbs), `center` and `cover`.
`class: hb-viewport`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `aspect` | `string` | `'16/9'` | any CSS ratio, or `'fill'` for the parent's height; square under 640 px |
| `quiet` | `boolean` | `false` | drops the pink shadow while another element holds it |
| `label` | `string` | `''` | accessible name of the scene |
| `coverTitle`, `coverNote` | `string` | `''` | shows the cover while the scene cannot show |
| `coverError` | `boolean` | `false` | the note takes the lit error color and the cover becomes an alert |

### HbHudStat

`label`, `value` (number or string), `unit`, `state` (`'none' \| 'warn' \| 'err'`),
`digits` (default 1). Wrap several in `.hb-hudstats`. `class: hb-hudstat`

### HbInset

`title`, `aux`, `ratio` (default `'4/3'`); the default slot is the media,
the `head` slot replaces `aux`. `class: hb-inset`

### HbBubble

`x`, `y` in px from the viewport's corner, `text` or the default slot,
`ink`, `show`. `class: hb-bubble`

### HbDropzone

`hint`, `accept`, `multiple`, `disabled`, `label` (the pick button), and
`cover`, which hides the zone until a file hovers its parent. Emits
`files(File[])`. `class: hb-dropzone`

### HbProgress

| Prop | Type | Default | Notes |
|---|---|---|---|
| `loaded` | `number` | `0` | bytes |
| `total` | `number \| null` | `null` | null shows the indeterminate bar and `MB, total unknown` |
| `state` | `'idle' \| 'running' \| 'paused' \| 'done' \| 'failed'` | `'running'` | |
| `error` | `string` | `''` | named after `download failed.` |
| `text` | `string` | `''` | replaces the built words |
| `quiet` | `boolean` | `false` | a second download at once: paper fill |
| `actions` | `boolean` | `true` | cancel while running, resume when paused or failed |
| `live` | `boolean` | `true` | speak the words as they change; off inside a panel that announces at its own pace |

Emits `cancel` and `resume`. `class: hb-progress`

### HbHash, HbLicence, HbVerdict

HbHash: `hex`, `expected`, `checking`; picks the verdict itself.
HbLicence: `licence`, `commercial` (`true`, `false`, `null`), `what`
(default `'weights'`), `href`, a slot for the rest of the notice.
HbVerdict: `status` (`'pass' \| 'fail' \| 'not run' \| 'running' \| 'warn'`),
`text`. `class: hb-hash, hb-licence, hb-verdict`

### HbLoader

The model loader panel: URL, drop zone, size, hash, licence, progress,
actions, error. `v-model:url`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` (required) | `string` | | |
| `instrument` | `boolean` | `false` | instrument head; match the page |
| `urlLabel`, `dropHint`, `accept`, `multiple` | | | `dropHint` empty hides the zone |
| `sizeMB`, `sizeSource` | `number \| null`, `'measured' \| 'vendor' \| 'inferred' \| 'unknown'` | `null`, `'unknown'` | |
| `licence`, `commercial`, `licenceHref` | | | the `licence` slot adds to the line |
| `sha256`, `expectedSha256`, `hashing` | | | |
| `loaded`, `total`, `state`, `error` | | | as HbProgress; `idle` hides the progress |
| `loadLabel` | `string` | `'load'` | the size and licence are added: `load (18 MB, CC-BY-NC-4.0)` |

Emits `load(url)`, `files(File[])`, `cancel`, `resume`. Slot `actions`.
`class: hb-loader`

### HbModelList

`models` (`HbModelRow[]`, the same shape as ai-elements `modelRows`),
`v-model` the chosen id, `label`, `empty`. Emits `pick(id)`. A row with a
`disabled` reason cannot be picked and says why. `class: hb-models`

### HbPermission

`name`, `icon`, `state` (`'checking' \| 'ask' \| 'ok' \| 'denied' \| 'missing'`),
`reason` or the default slot, `stateText`, `action`. Emits `act`.
`class: hb-perm`

### HbChat

| Prop | Type | Default | Notes |
|---|---|---|---|
| `lines` (required) | `HbChatLine[]` | | `role`, `text`, `think`, `done` (false while streaming), `note`, `error` |
| `streaming` | `boolean` | `false` | shows stop, holds send |
| `disabled` | `boolean` | `false` | no model loaded |
| `keyField` | `boolean` | `false` | api key field; `v-model:api-key`, shown masked |
| `userName`, `assistantName` | `string` | `'you'`, `'model'` | |
| `v-model:draft` | `string` | | |

Emits `send(text)` and `stop`. Enter sends, Shift Enter adds a line. The
log follows the newest line unless the reader scrolled up. `class: hb-chat`

### HbTranscript

`segments` (`start`, `end`, `text`, `partial`), `now` in seconds,
`seekable` (segments become buttons that emit `seek(start)`), `label`,
`empty`. `class: hb-transcript`

### HbWave

`label`, `value`, `at` (playhead 0 to 1), `samples` (-1 to 1, drawn in the
pink trace), `bars` (level history from the floor), `off`. Leave
`samples` empty and put your own canvas in the default slot to draw it
yourself. Exposes `draw()`. `class: hb-wave`

### HbChecks

`rows` (`id`, `status`, `reason`, `value`), `caption`. Counts pass, fail,
not run and running above the table. `class: hb-checks`

### HbStatusLine, HbReadouts, HbGauges

HbStatusLine: `text` or slot, `kind` (`'none' \| 'ok' \| 'warn' \| 'err' \| 'info' \| 'busy'`).
HbReadouts: `rows` as `HbReadoutRow[]` or a label to value record, `digits`.
HbGauges: `rows` (`label`, `value`, `display`, `current`), `max`, `label`.
`class: hb-status, hb-readouts, hb-gauges`

HbPill also takes `status="busy"`: an ink dot that blinks.

## Minds and capabilities

GUIDELINES.md section 11. Each component speaks through its own polite
live region, rate limited by `useLiveAnnounce`; `announce` turns it off.

### HbSparkRows

| Prop | Type | Default | Notes |
|---|---|---|---|
| `rows` (required) | `HbSparkRow[]` | | `label`, `values` (oldest first), `value`, `display`, `threshold`, `ticks` (sample indexes of switches), `current` (pink trace), `state` (chip words) |
| `label` | `string` | `'drives'` | list name |
| `min`, `max` | `number` | `0`, `1` | |
| `window` | `number` | `120` | seconds the history covers, for the words |
| `trendSamples` | `number` | `60` | |
| `expandable` | `boolean` | `true` | rows are buttons that open the larger chart |
| `announce`, `announceGap` | `boolean`, `number` | `true`, `4000` | threshold crossings |
| `digits` | `number` | `2` | |

Emits `open(id or null)`. `class: hb-sparks, hb-spark`

### HbChoiceBars

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` (required) | `HbChoiceOption[]` | | `id`, `label`, `score`, `bonus` (commitment), `penalty`, `prob` (0 to 1), `chosen`, `top` |
| `limit` | `number` | `0` | show the top n; the chosen one always shows |
| `sort` | `'score' \| 'none'` | `'score'` | score plus bonus, highest first |
| `why`, `meta` | `string` | `''` | the reason above, the dials below |
| `max` | `number` | largest bar | bar scale |
| `quiet` | `boolean` | `false` | chosen bar in ink |
| `legend` | `boolean` | `true` | |
| `announce`, `announceGap` | `boolean`, `number` | `true`, `4000` | a new choice and its why |

`@hackbuild/drives` Chooser output maps onto `options` as is. `class: hb-choice, hb-opt`

### HbCausalLog

| Prop | Type | Default | Notes |
|---|---|---|---|
| `events` (required) | `HbCausalEvent[]` | | `id`, `t` (s), `agent`, `kind` (`sense`, `choice`, `act`, `model`, `reward`, `cue` or your own), `text`, `cause` (an id), `icon` |
| `agents`, `kinds` | `string[]` | from the events | filter chips in this order |
| `group` | `boolean` | `false` | one section per agent |
| `depth` | `number` | `3` | cause links shown |
| `limit` | `number` | `60` | events after the pins |
| `formatTime` | `(t) => string` | `m:ss.s` | |
| `v-model:pinned` | `Array<string \| number>` | `[]` | pinned ids, shown first |
| `announce`, `announceGap` | `boolean`, `number` | `true`, `8000` | the newest shown event |

`class: hb-causal, hb-cev`

### HbCapabilities

| Prop | Type | Default | Notes |
|---|---|---|---|
| `caps` (required) | `HbCap[]` | | `id`, `name`, `icon`, `state` (`off`, `loading`, `on`, `failed`, `unavailable`), `needs` (`webgpu`, `microphone`, `camera`, `model`, `other`, or `{kind, label, missing}`), `size`, `sizeSource`, `licence`, `commercial`, `licenceWhat`, `dependsOn`, `reason`, `ask`, `action`, `offAction`, `loaded`, `total` |
| `label` | `string` | `'what you can turn on'` | |
| `summary` | `boolean` | `true` | `2 of 9 on` |
| `quiet` | `boolean` | `false` | every download in paper |
| `announce`, `announceGap` | `boolean`, `number` | `true`, `3000` | on, failed, cancelled |

Emits `act(id, verb)` with verb `enable`, `cancel`, `disable` or `retry`.
The page runs the work and passes the new state back. `class: hb-caps, hb-cap`

### useLiveAnnounce

`useLiveAnnounce(gapMs = 4000)` returns `{ text, say, clear }`. Bind
`text` to a `.hb-sr` element with `aria-live="polite"`; `say()` sends at
most one message per gap, the newest waiting one wins.

## Class-only pieces

Some things are positioning-specific decor or one-liners and ship as CSS
classes without a component:

| Class | What it is |
|---|---|
| `hb-tilt-l`, `hb-tilt-l2`, `hb-tilt-r`, `hb-tilt-r2` | sparing rotation. One or two tilted things per view |
| `hb-spacer` | `margin-left:auto` inside bars and rows |
| `hb-label`, `hb-readout`, `hb-tagline` | the type roles |
| `hb-rule`, `hb-rule-hd` | dashed and heavy horizontal rules |
| `hb-scope` | canvas inside a stage, block and full width |
| `hb-ctl`, `hb-ctl is-wide` | inline toolbar control: a utility label, then the field |
| `hb-hudnote` | a hint on a viewport corner, dropped under 640 px |
| `hb-heard` | the last line a microphone caught; `data-empty` holds the empty text |
| `hb-feeds`, `hb-feed` | small multiples of a sense or a camera; `is-pixel`, `is-mirror` |
| `hb-heat` | a strength matrix; each cell sets `--v` from 0 to 1, `is-hi` flips the figure |
| `hb-hd-aux` | the quieter value at the right end of an instrument head |
| `hb-table tr.is-mark` | an ink rule on the rows a step used |
| `hb-halftone`, `hb-graph` | textures. One per artifact, graph only on the void |
| `hb-scroll-x` | horizontal scroll wrapper for wide content |
| `hb-stagebar` | ink strip across the top of a paper stage |
| `hb-cams`, `hb-hud` | stage overlay content: the cam strip and the bottom-left hud |

## Growing the system

If a new tool needs something this set does not have, the system is
missing a component. Grow `hackbuild.css` and this document rather than
letting the tool invent a one-off. That rule is what has kept the language
coherent across the bench tools so far.

## Shop

These need `shop.css` and `.hb-shop` on the root.

### HbHangTag

Name, one line, price, one button, with the top corners cut. `name`, `line`,
`note`, `price`, `word` (the price is words), `href`, `size` (`'sm' \| 'lg'`),
`level` (heading level). Slots: default, `name`, `action`.

### HbQty

`v-model` number, `min`, `max`, `label`. Two 44 px squares and the count.

### HbLevels

`levels` (two to five, low to high), `label`.

### HbSpecs

`specs`: `Array<{ term: string; detail: string }>`.

### Classes

`.hb-pegs` is the pegboard, `.hb-price` a price, `.hb-band` an ink section,
`.hb-title` and `.hb-heading` the two large heading sizes, `.hb-soft` and
`.hb-small` the second level of text.
