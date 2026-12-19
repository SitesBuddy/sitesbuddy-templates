# Private tools (Planners and trackers)

Eight widgets for a Google Sites embed box: weekly planner, habit tracker, project board, goal tracker,
simple table with totals, KPI dashboard, class schedule and homework, meal planner.

- `node scripts/tools/build.js` (from repo root) writes `widgets/tool-*/base.html`.
- `base.js` = shared look, storage and the "..." menu (Back up my data / Restore from backup / Start over).
- Each page starts with a `DATA` block: the owner's starting content (title, habits, timetable, KPI numbers...).
  SitesBuddy AI edits that block; nothing else needs to change.
- Visitor changes save in their own browser (localStorage key `sbtool:<id>`), never sent anywhere.
  The KPI dashboard is read-only: the owner updates its numbers and republishes.
- If the browser blocks storage, the tool still works for the visit and shows a note.
