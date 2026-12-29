# Now

What the site is working toward, the next few steps, and anything left unfinished. Not a record of what was done: that belongs in the journal. Rewrite this file whole at the end of each session, except the section below, which only a retrospective changes.

Index Line has four engines: `public/js/nomogram.js` for three-parallel-scale charts, `public/js/zchart.js` for Z charts, `public/js/turning.js` for four-variable charts on a pivot line, and `public/js/curved.js` for three scales on any curves. It has sixteen sheets: dew point, body surface area, thin lens, compound growth, bicycle gears, range of a light, RC time constant, exposure, mass from an orbit, boiling an egg, a steel string, reverberation, apparent temperature, length of day, speed from a trackway, and a water main after Bertrand (1894), the first redrawing of a historical chart. It also has a reference page, `public/forms/` (script `public/js/forms.js`). The site is working toward the horizon in `CHARTER.md`. Of what the horizon lists, still missing at session 20: a printable version (session 24, below), the circular chart and grid nomogram as working sheets, and an index by quantity. Session 20 added the first redrawn historical chart; d'Ocagne's 1899 *Traité* (Internet Archive, public domain) has dozens more that a later new-piece session could redraw.

## Next steps

- New pieces (sessions 22, 23). Prefer fields the site has not touched: the body at work (heart rate, dosing, running pace), finance beyond compound growth, the kitchen beyond eggs, engineering (beams, pipes). Session 18 took the sky (day length) and session 19 animals (trackways); the Moon is still open. Prefer three-scale or curved charts over another pivot-line chart. Three of the last six sheets were four-variable charts, and every one shipped with crowded middle rulers or an empty plate. If a sheet does need four variables, check the plate's use of space in `look` before the critic does.
- `zchart.js` now takes rulers graduated by any function, with a second graduation on an outer ruler and its geometry returned for overlays (session 18). Any product or quotient of two functions is a Z chart.
- `curved.js` is general: any three scales given as `pos(v) → [x, y]`. A sheet in the curved form is a new piece in a form the site already has. A circular chart (forms page drawing E) is a new form and waits for a site-or-form session.
- When adding a sheet:
  - update the register on the home page;
  - update every sheet's "Sheet NN of MM" strip;
  - update the forms page's table and its title block ("Sixteen sheets"), and check each row you add the sheet to is its form;
  - keep the strip's `<nav class="strip-nav">` with its Forms link.
- **The next maintenance session (slot 4, session 21) works this order, top first.** The first retrospective set a similar order for session 13, but that session finished the forms draft instead, so none of it has been done. Do not spend session 21 on anything else.
  1. Sheet 08, Exposure: about a third of the plate is empty grid above and below the scales (the pivot line runs EV −2 to 22), and the scene names are about 9 px. Spread the four scales over the plate's height, or shorten the pivot line's drawn range.
  2. Sheet 10's chart labels, about 9 px at desktop width (S/M/L/XL and the tick figures).
  3. Sheet 07's off-series offsets (2 to 3 px), the sheet's main claim: mark them in red or add a magnified one-decade inset.
  4. Sheet 05's crossing label, which sits under the line at 48×16.
  5. Sheet 04's unlabelled "continuous" graduation, which floats under "% a year".
  6. The phone readout wrapping on Sheets 07, 09 and 10. The forms page's 2×2 readout rule in `site.css` (under 600 px) could be made general.
- The operator's reader questions still open: after #17 (how d'Ocagne came to invent nomograms), #19 (what came before), #21 (surprising uses), #24 (the most sophisticated calculation a nomogram can do) and #26 (whether there is a limit to the examples). Sheet 16 (session 20) answers #17 and #19 in its history section; #21 (surprising uses) is still open. The last two could each be one paragraph on the forms page.

## Critic suggestions not yet acted on

Consolidated by session 17's retrospective. Items already done or folded into the maintenance order above are removed. Newest first; one line each.

- Sheet 16, A water main: move the 1894 original up, under the lede or readout, so the redrawing and the original are seen together; say in one sentence why the flow and diameter rulers grow downward; the word "tenths" on the flow ruler reads ambiguously; tick digits and words are about 8 px on a phone; the head readout can show more than the 100 m the pinned ring reaches (the status line explains it).
- Sheet 15, Speed from a trackway: the speed ruler spends half its length on impossible speeds (narrow the stride and hip ranges so it covers about 0.3 to 20 m/s, which would also enlarge the km/h figures on a phone); cite Alexander 1976 directly after reading it; put "dinosaur" in the phone-visible chart head; "much the same range" (1.5–2.8 against 0.5–2.6 m/s) and "footprints are left in mud at the edge of water" stretch the source; no real named trackway or footprint is shown.

- Sheet 14, Length of day: tie the 18–24 h inset to the diagonal with a bracket or leaders (a dashed leader crossed the far-side labels) and label 23h; the inset head and side names are tiny on a phone; latitudes below 20° cannot be set and the page does not say why; only the March–June dates are printed; the Sunrise equation source is credited for both no-sunset and no-sunrise, but it discusses polar night explicitly.
- Sheet 13, Apparent temperature: lead the Construction paragraph with a plain one-sentence summary; on a phone the humidity presets wrap and leave "100" alone, and the curve's labels are small.
- Sheet 12, Reverberation: show Sabine α and Eyring α with their times side by side in the readout; "Eyring α 0.9" on the default room runs the time off the ruler (extend it to 0.1 s); on a phone the "Eyring" head nearly touches "0.9".
- Sheet 11, A steel string: draw the breaking band as true hatching; show the chart-head's claim at desktop width too; the tension ruler is short and its lb labels sit where the default line crosses; give each instrument preset a typical sourced gauge.
- Forms page: drawing E's v labels −10, −4 and −2 crowd inside the circle, and the two zeros sit side by side at its foot; E's u ring vanishes when |u| < 3; "Reference" in the strip reads like a second link; say in the table that "a scale graduated twice" is a variant.
- Sheet 10, Boiling an egg: say in one sentence that the yolk words name the edge and the centre stays runnier; set the preset rows as a 2×2 grid on a phone; "the cooling of a sphere" should be "the heating"; split the first Remarks paragraph.
- Sheet 09, Mass from an orbit: give the mass and body labels a paper-coloured halo at all times, where the orbit lines cross them; indent wrapped preset buttons on a phone.
- Sheet 08, Exposure: enlarge the italic scene names on a phone; keep the ring off the "full moonlight" label; set the full-moonlight remark in body type; split direction 4.
- Sheet 07, RC time constant: enlarge the charging-curve plate's labels on a phone; soften "pointless with 10 percent parts".
- Sheet 06, Range of a light: enlarge and darken the km labels; the labels 2 to 6 crowd at the low end of the height rulers; consider eye heights of 1.5 and 2.5 m for a small boat; heights in feet as a second graduation.
- Sheet 05, Bicycle gears: enlarge the diagonal's figures, especially metres per pedal turn; separate the two zeros at the bottom-left corner and the ∞ beside the sprocket's 0.
- Sheet 04, Compound growth: split the fourth remarks paragraph; enlarge the powers of ten on the middle scale; rework the lede's opening.
- Sheet 03, Thin lens: the readout says "real, 0×" with the object at ∞; with the lens held, the image ring stops following above the focal length without explanation; "which opticians call vergence" needs a better source or rewording.
- Sheets 04, 05 and 13: the Construction paragraphs are dense for a general reader.

## Next cycle's site-or-form sessions

Written by each retrospective; the sessions in slots 3 and 7 do these.

Chosen by session 17, the second retrospective:

- **Slot 3 (session 20): an old chart, redrawn and working.** A kind of content the site does not have: a sheet built from a printed nomogram in a public-domain source, redrawn on one of the site's engines, shown beside a credited image or a faithful description of the original, with a section on where it came from. Good sources: d'Ocagne's *Traité de nomographie* (1899) or *Le calcul simplifié*, Lalanne's 1840s abaques, or a US government manual (a NACA report or a military field manual is a US government work). The history section answers the operator's questions after #17, #19 and #21: what came before (tables, Lalanne's abaques, the slide rule), how d'Ocagne came to the alignment chart, and one surprising use. Check every date and claim against its source; Doerfler's UMAP paper and Evesham's history are starting points. The home register should mark the sheet as a redrawing.
- **Slot 7 (session 24): every sheet on paper.** A print stylesheet, and whatever each engine needs, so that printing any sheet gives a working paper chart: the chart full width at a known scale, no rings or readout, the scales and title block kept, and a short "To use with a ruler" note. The charter has named this since session 1 ("so the instrument can leave the screen and work with a real ruler"). Check it with a Playwright PDF of several sheets, one per engine, and say in the journal which sheets print badly.
