# Changelog

## 0.10.15

- `HbNav` has an `action` slot. What is in it stays in the bar at every
  width, while the links move into the drawer. `drawerTitle` gives that
  drawer a heading and a close button, and a class set on `HbNav` now
  reaches the bar.
- `HbPlaylist` items take a `note`, one line under the player, and `labels`
  sets the words on the three controls. `HbVideoFrame` loads its embed when
  it is scrolled near.
- `--hb-media-lines` sets how many lines of a media card's text show. It is
  2 where nothing is set, as before; `none` shows all of it.
- Shop mode, found while moving hack.build onto it: text on a paper card on
  the ink band keeps its ink. The timeline is ruled rows. Tags, plaques,
  media cards, the playlist and the footer read at shop sizes, and the
  track that is playing is ink on pink.

## 0.10.14

- Shop mode, found while building the shop itself: the ghost button is
  words in ink on paper and in paper on ink, where it was paper on paper. A
  hang tag's name is ink with a pink hover, also when its link has no class.
  A kicker on the ink band is pink. A toggle row's label is sentence case.

## 0.10.13

- Shop mode: `shop.css` and the `.hb-shop` class carry the look of
  shop.hack.build over the same parts. Two faces, 2 px lines, deeper
  shadows, a 16 px body and 48 px controls. Nothing in `styles.css` moved,
  so a page without the class renders as it did.
- Four parts for a store: `HbHangTag`, `HbQty`, `HbLevels` and `HbSpecs`,
  with `.hb-pegs` for the pegboard and `.hb-price` for a price on its own.
- The heading face of shop mode, Thrash Punks, is a paid font. The package
  names it and does not ship it. Without it headings use Permanent Marker.
- The docs site has a look switch, so every part can be seen both ways.

## 0.10.12

- The mask module is two files: `mask-ops` holds the algorithms as plain
  functions (wand, fills, grow, shrink, smooth, brush, outputs) and
  `mask-editor` binds them to a canvas. `mask` re-exports both, so every
  import stays as it was.

## 0.10.11

- Parts inside a rack pane sit 12 px apart, and a `.hb-panel-hd` gets
  24 px above it. A note or head no longer sits flush under the control
  above it. A mounted view's `.hb-view` host is display contents, so its
  first part takes the gap.

## 0.10.10

- `HbRack` with one tab is one panel: no tab strip, the pane a labelled
  region. A thin page gets one panel, not tabs. Every layout that takes
  rack tabs passes one through.

## 0.10.9

- Any `hb-` part with the `hidden` attribute stays hidden; the avatar
  card showed empty before a drop because its display rule won.

## 0.10.8

- `HbApiTable` wraps its doc column, and under 560 px of its own width
  stacks each row: name and type, then the default and the doc.

## 0.10.7

- Docs parts: `HbDocPage` (sticky side nav, a drawer under 900 px),
  `HbDocNav` (grouped links, the current one pink), `HbDemo` (a part
  running alone in a dashed well, dark for stages) and `HbApiTable`
  (options with type, default and what each does).
- A wide, tall stage (761 by 400 px and up) lays its foot out as one band
  along the bottom edge: insets at the sides, the caption, key hint and
  verbs in the middle column. They no longer climb onto the subject.
- The caption's echo line keeps its height; the reply line gives way
  first, so the echo is never half covered.
- A labelled wave strip draws its bars under the label band.

## 0.10.6

- A type floor: no Plex under 11 px, no VT323 under 15 px (84 rules moved
  from 9 to 10.5 px up to 11 px; 11 VT323 rules from 13 or 14 px to 15 px).
- Bench steps read again: Plex 12 px capitals with the number badge
  (0.10.0 moved tabs to VT323 and left the steps at 11 px).
- Icons inside parts at 14 px at least (30 icons were 10 to 13 px).
- Tile names in Plex 15 px; Permanent Marker stays one name per screen.

## 0.10.5

- Any `.hb` root sets the interface type and ink, so a part mounted
  outside `body.hb` no longer falls back to the browser serif.
- Buttons, inputs, selects and textareas inside `.hb` take the page type
  instead of the browser default (Arial 13.3 px). Both rules have zero
  specificity; every part's own font rule still wins.

## 0.10.4

Docs:

- README on the template, with css and vanilla sizes measured from dist.
- Each component page shows when to use the part and its props, events
  and slots; a `#/guidelines` page; GUIDELINES section 21 (screen shape,
  copy rules, gates).
- `llms.txt`, `llms-full.txt` and `llms.md` on the site; readme, catalogue
  and llms staleness checks in CI.

## 0.10.3

Gaps the suite rebuild hit:

- The bar's tool name as the switcher: HbHeader `tools`, `current`,
  `@switch` and a `tool` slot; `.hb-toolswitch` (Permanent Marker 26 px
  and a chevron, as hackle's mark); vanilla `toolSwitch`.
- A layout under an app bar: HbBarPage (`.hb-barpage`) and
  `.hb-header + .hb-lay`. Every layout demo now sits under the bar.
- HbMemoryInspector (`.hb-meminspect`), sized for the 380 px rack;
  vanilla `memoryInspector`.
- Code on paper: HbCodeBlock `paper` (`.hb-codeblock.is-paper`) and
  `pre.hb-code`.
- HbRackLog (`.hb-racklog`): time, line, level; vanilla `rackLog`.
- HbWaveDrawer (`.hb-wavedraw`): a canvas strip with a playhead and a
  picked span; vanilla `waveDrawer`, `wavePeaks`.
- `.hb-btn[aria-pressed="true"]` is ink.
- Form and frame contains its media (`.hb-lay-media`).
- Tool groups in a rail (`.hb-railgroup`, HbRailTool `group`):
  `MASK_TOOLS` groups the four shapes, so the mask rail shows six.

## 0.10.2

- Mask editor: eraser, polygon, rectangle, ellipse, flood fill and pan
  tools with their keys (e p m o g h, space pans), and expand, shrink and
  smooth on the handle; `rectFill`, `ellipseFill`, `morphMask`,
  `smoothMask`. Icons `select-rect`, `select-ellipse`, `polygon`,
  `bucket`, `hand`.
- Vanilla `modelSheet`: the "your own" forms with `onCustom`, and the
  count of rows the filters hide.
- `.hb-lay [hidden]`, `.hb-lay-scroll`, `.hb-mask.is-fill`, `.hb-flow`,
  `.hb-heat td[aria-current]`, `.hb-frameview`, `.hb-view`.

## 0.10.1

Parts from hackle (10).html and ferrule (13).html that views built without:

- `.hb-heat.is-pink`: the association table filled pink by weight, 6 to
  96 percent from `--v` (0 to 1), paper text on `td.is-hi` past .55.
- `.hb-marker`: one behaviour or state name, Permanent Marker 28 px.
- `.hb-note`: a note under a readout, Special Elite 13 px, muted.
- `.hb-rack-stack`: rack panels stacked 16 px apart.
- `.hb-gauge.is-cur`: the current row's label is pink as well as its bar.
- `.hb-inset-who`: who an inset sees, switched in its head; HbInset
  `who` with `v-model:sees`.
- A lit stage keeps its glow as a layout subject: `.hb-lay-subject`
  painted over `.hb-stage-lit`, so ferrule's pink glow never showed.
- HbAvatarCard (`.hb-avcard`): thumbnail, name, licence and size line,
  rig check line.
- HbClipStrip (`.hb-clipstrip`): clips in a row with `.is-playing`.

## 0.10.0

The rebuild foundation: the page template of the rebuild plan, six
layouts, the model picker as a pure view, and the type and button
defaults the originals use. Untagged until the consumers re-pin.

- Type: the interface is IBM Plex Mono 14 px, line height 1.45 (13 px in
  `.hb-instrument`); Special Elite is `--hb-note`, for notes, hints and
  message prose (`--hb-body` stays as an alias). h2, h3 and panel heads
  are VT323; Permanent Marker names one thing per screen. Labels are
  12 px sentence case; `.hb-readout-label` keeps 11 px uppercase for
  small readout labels. Chips are 13 px and fill ink when on. The zine
  scope keeps the old faces.
- Buttons: light by default (raised paper, 1.5 px ink line, 3 px hard
  shadow, 13 px sentence case), lifting on hover. `.hb-btn-go` (HbButton
  `variant="go"`) is the one pink action; `.hb-btn-ink` a pressed state;
  danger is light with err text. HbButton defaults to secondary and
  `variant="primary"` renders light with a console note. Chat send and
  the wake button are go.
- Bar: light, 52 px with a 2 px ink rule, one row, the tool name in
  Permanent Marker 22 px; HbHeader `ink` and `.hb-header.is-ink` keep the
  ink bar for brand pages and the docs site, and every ink only header
  rule is scoped to it. Tabs are VT323 15 px on a light strip with the
  selected tab ink; `.hb-tabs.is-ink` keeps the old strip. The rack is a
  fixed 380 px (`--hb-rack`).
- The chat context meter is `.hb-ctxmeter`; it shared `.hb-ctx` with the
  context menu and was pinned over the logo. A test fails when two parts
  claim one root class.
- Layouts: HbStageRack, HbCanvasRail, HbDropFirst (with an add files
  verb once a result exists), HbConversationLayout (clevis: the chat list
  rail, a drawer under 901 px, the empty state, the composer under the
  thread, a rack only when given tabs), HbGate (with HbGateCheck rows)
  and HbFormFrame over HbRack, with vanilla `layout()` and named
  forms per kind. Each writes the data-ux markers bar, subject, rack,
  verbs, inset and detail. Demo routes `#/layouts/<kind>` pass the
  suite's screen gate at 1440 and 390 (measured, 11 of 12 screens; the
  conversation at 1440 fails only the rack check, which the gate still
  requires while clevis has no rack).
- Model picker: HbModelSelect (a line, a bar chip, or one line per job
  with presets and one load all) and HbModelSheet (520 px sheet, search,
  three filters, eight groups, 44 px rows with a chevron detail and
  remove, options of the chosen row, gguf, onnx, mlc and endpoint forms).
  An unfit row leads with its reason; no download reads the row's
  `noDownload` flag. Pure views over display ready ModelRow; vanilla `modelSelect` and
  `modelSheet`.
- Deprecated with a console note, removed in 0.11.0: HbActions, HbCard,
  HbCustomModelForm, HbEngineBar, HbHash, HbLoader, HbMethodCard,
  HbModelList, HbModelRack, HbModelSlot, HbPresetChips, HbReadouts,
  HbReasons, HbSegMeter, HbStageOverlay, HbWakeGate, HbCapabilities,
  HbModelManager, HbNum, HbStatusBar, HbTierCards, and the HbAppShell
  recipes. HbPanel gains `interactive`, HbKv `focal`, HbMeter
  `segments` and `threshold` to take them over.
- Docs: the catalogue groups parts by the layout that uses them;
  GUIDELINES.md section 20 for the layouts, the picker, copy rules and
  the screen gate.

## 0.9.9

- HbMaskEditor and vanilla `maskEditor`: masks by hand over a canvas,
  no model. Wand floods the colour under a tap by tolerance (6 percent
  by default), brush adds and erases (24 px, 44 px on a coarse pointer,
  `[` `]` in 5 px steps), lasso fills the polygon it draws. Tool rail
  with key letters w b l and a hint pill, x swaps add and erase, shift
  flips it for one gesture, undo and redo of 50 steps, Esc drops a
  stroke, `touch-action: none`. Output as an alpha, matte or cutout
  ImageData or png Blob. The flood fill, polygon fill, dabs and outputs
  are plain functions with unit tests (`wandSelect`, `polygonFill`,
  `stampDisc`, `strokeSegment`, `maskRgba` and kin).
- Stroke icons `wand`, `brush`, `eraser`, `lasso`.
- HbHistoryStrip `removable` (default true) and `label` (default
  `run history`).
- HbChat `note` slot: a padded one line row between log and composer.
- HbAppShell writes `--hb-kb` and `--hb-foot-h` with a status strip and
  no dock, and an HbChat in the work column sticks its composer above
  the foot under 901 px. On the suite chat route the mic sat under the
  status strip at 1 of 5 on screen scroll steps at 320 and 1 of 6 at
  390 (measured on 0.9.8); the fixture hits it at all 20 and 14. With a
  status strip alone the strip now lifts over the on-screen keyboard,
  as a dock did already.
- Docs: HbMaskEditor demo on the drawn desk scene with three exports,
  a restore only history strip, `#/demos/suite-chat`; GUIDELINES.md
  "Parts added in 0.9.9".

## 0.9.8

- HbAppShell late dock: a `dock` slot that arrives after mount (a
  composer teleported in later) now gets its height. The shell reads the
  slot on every render and starts `dockInsets` on the foot when it
  appears, so `--hb-foot-h` stays current and a sheet over
  `.hb-rail.is-above-dock` stops at the dock instead of covering it.
- HbToolbar `overflow` folds by the bar's own width, not the window's:
  `.is-folded` when the bar is under 641 px or its row would wrap. The
  stage tool toolbar in its 583 px column at 1024 is one row of 61 px
  (measured; the suite room measured 4 rows, 193 px, on 0.9.5). Vanilla
  `barFit`, on by default in `barMore` (`fit`); classes `.is-folded`,
  `.is-probe`, `.hb-bar-more.is-none`. The `max-width:640px` media
  query is gone: a hand written `.hb-bar.is-overflow` needs `barMore`
  or `barFit` to fold.
- HbToolbar spill: items that still do not fit the folded row move from
  the end of the default slot into the more panel, where their labels
  show; the `end` slot stays in the row. Two of five verbs spill at 320
  and one at 390 in the fixture, tune in view at both (measured). The
  more wrap now renders whenever `overflow` is on; an empty panel hides
  its button.
- HbPad placement in HbViewport: the pad lies over the bottom corners
  of the frame, stick left and action right, and the foot keeps those
  corners clear and holds the pad's height, so caption, band and insets
  sit between and never under it. Under 321 px of stage height the base
  takes a 72 px step and the action 44 px. Inside the 216 px stage at
  320 by 568 and the 252 px stage at 390 by 664 (measured; it fell 105
  px below the stage at 320 before), and clear of the eye inset at 1024
  where the 328 px stage stacked them. Token `--hb-pad-act-w`.
- Docs: the stage tool demo carries the room's verbs, a pad and a late
  dock; toolbar, pad and shell demos for each; GUIDELINES.md "Parts
  added in 0.9.8".

## 0.9.7

- HbPromptInspector `tools`: a card for the tool list the model sees,
  one row per tool as `name(args)` and its one line, with the count in
  the head. Left out, no card; empty, it says the call answers in free
  text. Vanilla `toolSignature`, `toolList`, `NO_TOOLS`, type
  `ModelTool`; classes `.hb-pinsp-tools`, `.hb-pinsp-sig`,
  `.hb-pinsp-desc`, `.hb-pinsp-tool-none`.
- `.hb-header .hb-iconbtn`: the icon button goes ghost on a bare header
  with no `.hb-on-ink`, keeps 44 px on a coarse pointer, never shrinks,
  draws an svg with no width at 16 px and rings pink on focus.
- Docs demos for both; GUIDELINES.md "Parts added in 0.9.7".

## 0.9.6

- HbRadio card form: `title`, `desc` and `trade` make the option a card
  with its name, one line of what it means and a trade line. Native
  radios, so a shared `name` keeps the radiogroup keys; the title names
  the radio, the lines describe it; 44 px on a coarse pointer. Vanilla
  `radioCards`, classes `.hb-rcards`, `.hb-rcard`.
- Insets stay inside the stage. The viewport is a size container; an
  inset is held to `--hb-inset-hmax` of the stage height at its ratio
  (`--hb-inset-k`, written by HbInset), and the low corners shrink after
  the caption. The stage tool eye inset was cut by up to 95 px from 632
  to 1336 px wide; now inside at 282 of 282 sizes (measured).
- Docs demos for both; GUIDELINES.md "Parts added in 0.9.6".

## 0.9.5

- HbCausalLog live rows: `live` and `fraction` on an event; the row is
  replaced in place under its id, sits on top, has no pin and is not
  announced. Vanilla `replaceRow` swaps a row in an array.
- HbCausalLog tones for the line log kinds you, me, act, fail, eye,
  note, think and load, from the same defaults as HbEventLog; `tones`
  overrides them. `EVENT_KINDS` gains `eye`.
- HbBubble `clamp` and `pad`: the bubble stays inside its stage host,
  slides sideways with the tail on the anchor, then hangs under the
  point. Vanilla `clampBubble`, `measureBubble`, `placeBubble`.
- HbModelRack organ rows: `kind: 'organ'` with `source` and `size`, no
  download state, skipped by presets and the gate; slot `organ`.
- HbToolbar `overflow`: one row under 641 px, `.hb-bar-lbl` labels drop
  to icons, the `more` slot folds behind a menu button; slots `more` and
  `end`, `v-model:open`. Vanilla `barMore`.
- Compact stage hud under 561 px of stage width: the inset at 30 percent
  (`--hb-inset-w-sm`) with one cycling mode button, telemetry in one row.
- The stroke icon table drops out of a vanilla bundle that uses no icon:
  an esbuild bundle of `modelList` alone went from 2,878 to 1,013 B gzip
  (measured).
- Docs demos for each; GUIDELINES.md "Parts added in 0.9.5".

## 0.9.4

- The stroke set: app chrome and tool panels draw square cap line icons
  on a 24 grid, `currentColor`, one width from `--hb-border` (1.5 px,
  2 px in the zine scope). Sixteen drawings come from FERRULE and ARBOR,
  the rest are drawn in the same idiom; 78 names (computed). Exports
  `strokeIcons`, `strokeIcon`, `strokeIconEl`, `strokeIconDef`,
  `faClassName` and type `HbIconName`, from the main and vanilla entries.
- HbIcon `set`: `auto` (default) draws the stroke drawing when the set
  has the name and falls back to the Font Awesome solid glyph; `solid`
  keeps Font Awesome; `stroke` draws only the line set. `name` also takes
  a Font Awesome class string. No name was removed.
- Marketing parts keep Font Awesome solid: HbCover, HbPlaque, HbPlaylist,
  HbNav, HbVerified.
- HbMessage speak shows the speaker, FERRULE's speak icon; HbArtboard fit
  shows the frame corners.
- `.hb-stage-lit`: the glow is a smooth radial gradient again, FERRULE's
  own, from `--hb-stage-glow`. Gradients are for stage lighting only.
- The design law and GUIDELINES.md sections 4, 7 and 19 say so.
- Docs page `#/icons` lists every icon.

## 0.9.3

- HbHow `what` and `how`: the package prose over the install and code, in
  the shape of a library's `how.ts`, so `<HbHow v-bind="doc" />` binds it
  whole. Backtick spans render as code. A `prose` slot replaces both.
  Type `HbHowDoc`; vanilla `codeSpans`.
- HbTierCards tier `error`: a failed tier keeps an err border, the err
  light and a reason line, and stays pickable.
- `.hb-tunables`: the class layer for the panel `@hackbuild/tunables`
  draws (its `tn-` classes), moved out of a page stylesheet.
- HbTree and vanilla `tree`: a rig or scene tree with open and close,
  arrow keys, a pick, and a height cap (`--hb-tree-h`, 320 px) it scrolls
  inside.
- HbViewport puts its overlay slots in one frame, `.hb-ov-frame`: the top
  grid then the foot, so camera chips, telemetry, caption and band no
  longer overlap at 320 to 390 px. `bl` and `br` sit in the foot row
  `.hb-ov-low`. Hand written markup without the frame is unchanged.
- `.hb-stage-void`: the rule is BAIL's 14 percent pink with a major rule
  every 128 px. Tokens `--hb-void-rule`, `--hb-void-rule-major`,
  `--hb-void-line` and `--hb-void-prop` for a scene drawn on the void.
- Demo `#/demos/stage-tool` carries camera chips, a caption and a band.

## 0.9.2

- `.hb-toolpage.is-split` no longer shrinks in a flex column shell. A
  shrunk grid capped its auto rows at the shell height, so a strip or the
  transport under the stage sat over the stage from 1024 px.
- `.hb-toolpage.is-split.is-stage`: the side column is at most 40 percent
  of the width, so at 1024 px the stage stays the wider part.
- `.hb-kbd` sets its own ink color: keys read on a dark hud plate.
- Demo `#/demos/stage-tool`: toolbar, stage, strip and transport beside a
  rack.

## 0.9.1

- `.hb-toolpage.is-split.is-stage`: stage wide on the left, a side column
  of 340 to 520 px on the right holding chat, from 1024 px (FERRULE).
  Under 1024 px the stage comes first and the side column follows.
- `--hb-stage-h-sm` (default `38dvh`): the stage height of an
  `.is-stage` tool page under 1024 px. A viewport with `aspect="fill"`
  ignores it.
- HbViewport with a `pad` slot puts its top corners in one grid,
  `.hb-ov-top`; on a touch phone held sideways the telemetry group moves
  under the top right content, clear of the stick.
- HbSendTo: a dropdown of target tools with icons and disabled reasons.
- Demo `#/demos/stage-chat`.

## 0.9.0

- The refined look is the default for app chrome and tool panels:
  `--hb-border` is 1.5px, `--hb-border-em` 2px for the primary button,
  modal, stage and viewport, shadows 2, 3, 4 and 6 px. Marketing blocks,
  `.hb-prose` and `.hb-zine` keep the 2 px zine values.
- VT323 readout sizes `--hb-readout-sm`, `-md`, `-lg`; pills, slot
  states, log tags and memory kind chips set in VT323.
- One four state vocabulary, `--hb-state-off`, `-load`, `-ok`, `-err`,
  lit on ink: every load indicator blinks amber in two steps, a hollow
  square under reduced motion. `.hb-led`. HbPill `off` and `load`,
  HbStatusBar cell `state`, event log `load` kind amber.
- Readability: `--hb-ok-ink` and `--hb-warn-ink` for signal text on paper
  (5.07:1 and 5.28:1, computed); muted lines that used ink 4 use ink 3;
  an off pill dims by colour, not opacity.
- Stages: `.hb-stage-lit` (HbStage and HbViewport `look="lit"`),
  `.hb-stage-void` (HbViewport `look="graph"`), `.hb-stage-tag`,
  `.hb-viewport-host` for a 3D canvas.
- `.hb-dotgrid` paper; the app shell carries it and drops the grain.
- `.hb-instrument`: opt in rack density with 44 px touch targets kept.
- HbMessage `boxed`: reply boxes with a hard shadow.
- `.hb-toolpage.is-split` puts the stage first under 1024 px;
  `.is-source-order` keeps the markup order.
- `.hb-fixture` banner on every demo and component page; demos no longer
  show a real model name in a fake loading state.
- `.hb-stroke` for inline stroke icons. Docs page `#/look`.

## 0.8.1

- Phone layout for stage plus rack, a fixture demo at `#/demos/phone-rack`.
- HbAppShell `fit`: the shell is the dynamic viewport at every width and
  a viewport with aspect `fill` takes the height left over the foot.
- HbAppShell writes `--hb-kb` (on-screen keyboard inset from
  visualViewport) and `--hb-foot-h` on the root: the foot lifts over the
  keyboard, a pinned shell shrinks by it. Vanilla `keyboardInset`,
  `dockInsets`.
- HbAppShell rack sheet: HbDrawer side auto at 641 px; with a dock the
  sheet stops at the foot, the foot stays above the scrim, and the stage
  keeps one caption line at its top edge while the sheet is open.
- HbChat `log` and `composer` props, so the composer docks alone while
  the lines show in a rack tab.
- The work area pads past the side safe area insets in landscape.
- Sizes use decimal lowercase units everywhere, as `sizeWord`: `mbText`,
  HbMethodCard, HbProgress, HbModelManager, load and storage lines divide
  by 1000 and 1e6, not 1024 (a 2.6 gb download no longer reads 2.5 GB).
- Disabled ghost buttons: paper edge fill, ink 3 text, dashed border.

## 0.8.0

- HbPersonaEditor, HbStepCard, HbPromptInspector, HbContextMenu.
  Vanilla `persona` (`PERSONA_TEMPLATE`, `parsePersona`, `personaJson`,
  `tokenEstimate`), `trace` (`stepLabel`, `clipText`, `costRows`),
  `ctxmenu` (`contextTrigger`, `ctxPanel`, `clampMenu`, `isMenuKey`).
- HbContextMenu opens by right click, long press on touch, the menu key
  or Shift+F10; 44 px rows on a coarse pointer.
- HbImageSlot `ratio` (`1/1`, `4/3`, `16/9`, `w/h`, `auto`).
- HbArtboard and HbPromptCanvas ship type declarations.
- HbAppShell with no rail: the main column fills the width from 901 px.

## 0.7.1

- HbStageCaption, HbNameHud, HbTransport, HbPad. Vanilla `stage`, `pad`,
  `transport` (`transportKeys`, `idleChrome`).
- HbViewport and HbStageOverlay: `telemetry`, `hint`, `caption` and
  `pad` slots; HbStageOverlay gains the `b` band.
- HbMemoryPanel passes `pinned` to each row and emits `pin(id, next)`.
- HbHistoryStrip: `thumb` takes svg markup or a short label, `thumb`
  slot; vanilla `thumbKind`, `thumbSrc`.
- HbMethodCard: the size and time line wraps under 380 px.

## 0.7.0

- HbArtboard: a board that pans and zooms by mouse, wheel, pinch and
  keys, fits to view, shows an image or slot content, places layers by
  centre, scale and rotation, and paints an erase and restore mask in
  layer pixels; overlay slot and truth label. Vanilla `artboard`.
- HbPromptCanvas `bare`: no tool row, well or help, for use on a board.
- GUIDELINES section 18 lists every part added from 0.6.0 to 0.7.0.

The 0.6 line in short: the vanilla entry and composables; the suite
shell, keys and choices, logs and export, settings; models, chat, memory
and voice; transcription; speech and image; masks and views.

## 0.6.8

- HbPromptCanvas, HbInstanceList, HbRange2, HbMonitorDock, HbSplit;
  vanilla `vision`: image space prompt mapping, hover throttle, instance
  colours, dual range clamp, split keys.

## 0.6.7

- HbSpokenText, HbMethodCard, HbImageSlot, HbCameraTile, HbHistoryStrip,
  HbSeed; vanilla `media`: spoken word timing, method figures, camera
  faults, run history, seeds.
- HbMemoryItem: `pinned` and a pin action (`pin`). HbMessage: `remember`
  action and `remembered`, forwarded by HbChat. HbSelect: `label`.
- `.hb-hint`: a muted line anywhere. `.hb-toolpage` parts hold their
  height, so a `.hb-bar` no longer shrinks into the next part.

## 0.6.6

- `.hb-toolpage.is-split`: side column beside the main part from 1024 px;
  `.is-side`, `.is-full`.
- `sizeWord()`: kb under 1 MB; the queue strip no longer reads "0 mb".

## 0.6.5

- `.hb-toolpage`: stacks the parts of one tool with one gap; `.is-grow`
  fills the rest.

## 0.6.4

- HbDrawer: `size` sm, md, lg sets the side drawer to 340, 440 or 560 px
  from `--hb-drawer-*` tokens; `drawer(el, {size})` in vanilla.
- HbConversationList: row actions lift on focus within the row; F2
  renames, Delete arms delete. `listRowKey()` in the vanilla entry.
- HbModelRack: a pick with no catalogue record shows as a row that names
  it, with remove; emits `remove(slot)`. HbModelSlot takes `missing`.
  `slotMissing()` in the vanilla entry.

## 0.6.3

- toastStore: calls setTimeout and clearTimeout unbound; Chrome threw
  illegal invocation on the first toast.
- HbConversationList: `noun` and `nouns` set every label, items take
  `kind` and an optional `count`, and `creatable`, `duplicable`,
  `importable` hide their buttons. `listMeta()` in the vanilla entry.
- `.hb-row` is 44 px tall on a coarse pointer.
- `.hb-acts` and HbActions: a button row that wraps, `is-end`, `is-fill`.

## 0.6.2

- HbHeader: the title keeps its words whole and ends in an ellipsis past
  the row.
- An empty toolbar takes no room; HbSuiteNav's toolbar row collapses on a
  phone unless its `toolbar` slot fills it.
- HbStatusBar: `cells` with `priority` (2 from 481 px, 3 from 761 px of
  strip width, or `data-priority` on slotted cells), and `action` with
  `@press`, the strip as one button, 44 px on a coarse pointer.
- HbDrawer and `drawer()`: `side="auto"` with `breakpoint` (761), the sheet
  below and the right drawer above, live.

## 0.6.1

- Transcription: HbLevelRail (speech kept and cut, floor and gate in dB,
  segments, seek in seconds), HbQueueStrip (one strip per file with
  status, wave, measured line, remove).
- HbTranscript: dropped lines with their reason, speaker, edit in place,
  search, follow, time format, 44 px rows. Segment fields match the
  transcribe package.
- Vanilla: `railBars`, `transcriptRows`, `stripStatus`, `stripMeta` and
  their helpers.

## 0.6.0

- The vanilla entry (`@virgilvox/hackbuild-ui/vanilla`) with tests, seven
  composables over it, and six parts moved onto it, plus the sheet.
- Suite shell: shell modes, the dock and three shell recipes; HbSuiteNav,
  HbWorkspaceMenu, HbPills, HbActivity, HbPalette, HbKeyMap, HbToolRail,
  HbChipGroup, HbToggleRow.
- Data and settings: HbEventLog, HbCodeBlock, HbHow, HbExportPanel,
  HbSettingsForm, HbPresetChips, 44 px param rows.
- Models: HbModelList, load phases and reasons, HbModelManager,
  HbModelRack, HbModelSlot, HbEngineBar, HbWakeGate, HbTierCards,
  HbApiKey, HbCustomModelForm.
- Chat: message anatomy, HbThink, HbToolCall, HbContextMeter,
  HbConversationList.
- Memory and voice: HbMemoryPanel, HbMemoryItem, HbRecallTrace,
  HbMicButton.
- Collapse, rail base, ttl and copy marks; HbInset, HbWave, HbBubble,
  HbWelcome, HbHash.
- HbModal `size` (sm, md, lg) as classes over tokens `--hb-modal-sm`,
  `--hb-modal-md`, `--hb-modal-lg`; `width` maps to the nearest size.
- HbChip rebinds its hotkey when `hotkey` changes.
- `.hb-mat-name` wraps instead of pushing the row sideways at 320 px.
- Every component has a docs site demo. `tools/pin-ui` pins consumers.

## 0.5.0

- The minds and capabilities layer, GUIDELINES.md 1.5 section 11, with
  its classes in section 20 of `hackbuild.css`: drive sparkline rows with
  a threshold rule, switch ticks, a state chip and a larger chart; choice
  bars with hatched commitment, a struck repeat penalty, chance and the
  chosen row; the cause timeline with chains, agent and kind filters,
  pins and agent groups; the capability panel with off, loading, on,
  failed and unavailable rows, needs, size, licence, reason and one
  button.
- Vue components over those classes: HbSparkRows, HbChoiceBars,
  HbCausalLog and HbCapabilities, and `useLiveAnnounce`, a polite live
  region that speaks at most once per gap.
- Hover styles apply only with `(hover:hover) and (pointer:fine)`: a
  tapped button no longer stays pink on a touch screen. `:active` and
  `:focus-visible` are unchanged.
- HbTabs takes arrow keys, Home and End with one tab in the tab order,
  and `label` and `idPrefix` for `aria-controls`.
- `.hb-seg.is-toggle` and HbSeg `toggle`: ink when on. Segment buttons
  and fold summaries are 44 px on phones and touch screens.
- HbProgress `live` turns its words out of the live region.
- Tokens `--hb-spark-h`, `--hb-spark-big-h`, `--hb-log-h`. Icons `paw`,
  `brain`, `code-branch`, `thumbtack`, `wind`.
- `playground/ai.html` gains minds and turn on tabs driven by a seeded
  generator (`?seed=`); `playground/minds-static.html` is the layer as
  plain classes.

## 0.4.4

- `.hb-check` rows are 44 px tall with a 20 px box on phones and touch
  screens, and the `.hb-dropzone` file picker button is 44 px tall; both
  compact at 641 px and up with a fine pointer.

## 0.4.3

- `.hb-ctl` shrinks to its row: a select with a long option no longer
  pushes a phone page sideways.
- The `.hb-header` title is 20 px on phones and wraps beside the mark;
  24 px from 641 px as before.

## 0.4.2

- `.hb-input` and `.hb-select` are 44 px tall on phones and touch
  screens; 0.4.1 left them at 41 and 43 px. They compact at 641 px and up
  with a fine pointer, like the buttons.

## 0.4.1

- Mobile first. Every `max-width` media and container query in
  `hackbuild.css` is now a base state for a 360 px phone with the wider
  layout added at `min-width` (641, 761, 801, 821 and 901 px, and 561 px
  for viewport container queries). Layouts at each width are unchanged.
- Touch: `.hb-btn`, `.hb-chip`, `.hb-tab` and `.hb-cams` buttons are
  44 px tall on phones and touch screens and compact only at 641 px and
  up with a fine pointer. Icon buttons, the param row reset and ranges
  follow the same rule.
- Fields are 16 px on phones and touch screens, so iOS does not zoom the
  page on focus.
- Header, nav, toolbar, status strip and `.hb-shell` respect the safe
  area insets.
- GUIDELINES.md 4c gains a mobile first table and section 8 a checklist
  line.

## 0.4.0

- The ai and 3d layer, GUIDELINES.md 1.4 section 10, with its classes in
  section 19 of `hackbuild.css`: viewport with hud slots, bottom band,
  cover, inset and speech bubble; hud stats and notes; drop zone;
  progress with indeterminate, paused, done and failed states; verdict
  tags, hash line and licence line; model loader and model list;
  permission and capability states; chat and composer; timed transcript
  and heard line; audio strip; check table; readout grid; gauge rows;
  status line; inline toolbar control; feeds; heat table; table row marks.
- Vue components over those classes: HbViewport, HbHudStat, HbInset,
  HbBubble, HbDropzone, HbProgress, HbHash, HbLicence, HbVerdict,
  HbLoader, HbModelList, HbPermission, HbChat, HbTranscript, HbWave,
  HbChecks, HbStatusLine, HbReadouts and HbGauges. HbPill `busy`.
- Self-hosted fonts: the five faces as woff2 (latin subset, Fontsource
  5.3.0) with their licence texts, `fonts-local.css`, and
  `fonts-inline.css` for pages opened from `file://`. Exports
  `./fonts-local.css`, `./fonts-inline.css` and `./fonts/*`.
- Tokens `--hb-inset-w`, `--hb-wave-h`, `--hb-chat-h`.
- Icons `microphone`, `microphone-slash`, `camera`, `video-slash`,
  `file-arrow-up`, `paper-plane`, `shield-halved`, `fingerprint`.
- An instrument head on an `h2` or `h3` keeps VT323 and its full-bleed
  margins; `.hb-hd-aux` puts a quieter value at its right end.
- `docs/consumers-ai-3d.md`, the element map for the ai and 3d consumers.
- `playground/ai.html` drives the layer; `playground/ai-static.html` is
  the same layer as plain classes, opened from disk after a build.

## 0.3.0

- The bench layer, GUIDELINES.md 1.3 section 9: HbSteps, HbGuide,
  HbStageOverlay, HbMaterials, HbParamRow and HbWelcome, with their
  classes in section 14 of `hackbuild.css`.
- Tokens: on-ink lines (`--hb-ink-line`, `--hb-ink-inset`,
  `--hb-ink-border`), `--hb-lit-label`, the stage part palette
  (`--hb-part-a` to `--hb-part-f`), board render colours (`--hb-gold`,
  `--hb-mask`, `--hb-silk`), and the rail and tray widths.
- Ink text on every pink fill. Toggle chips fill with ink when on
  (`HbChip` `toggle`, `.hb-chip.is-toggle.is-on`). Lit status tags
  (`HbTag` `lit-ok`, `lit-warn`, `lit-err`). `HbHeader` `suffix` and
  `taglineKind`. `HbSlider` `disabled`.
- 44 px touch targets: icon buttons under 640 px and on touch screens,
  guide verbs under 640 px, ranges under 820 px and on touch screens.
- Icons `undo`, `redo` and `folder-open` for the bench verbs.
- `playground/bench.html`, the bench layer driven end to end.
- LICENSE file and the package.json author.
- `.githooks/commit-msg` and `npm test` for the house rules on commit
  messages and package metadata.

## 0.2.0

- 44 solid and 4 brand icons for hardware, radio and bench instruments,
  among them `wifi`, `satellite-dish`, `sd-card`, `floppy-disk`,
  `bluetooth`, `usb` and `raspberry-pi`. 124 solid and 14 brand in all
  (counted from the published tarball).

## 0.1.0

- First publish as `@virgilvox/hackbuild-ui`: tokens, the class layer,
  Vue 3 components, the Tailwind v4 bridge, brand assets, and 80 solid
  and 10 brand icons (counted from the published tarball).
