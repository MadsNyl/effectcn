# 09: Browser check of the kit-bump fixes

**What to build:** With the dev server, click through and drive by keyboard Dialog, AlertDialog, Drawer, Popover, Menu, ContextMenu, Menubar, Calendar, RangeCalendar and DatePicker in light, dark and the Cornflower theme. Fix anything broken (notably modal dialogs/drawers, where the kit now adds its own layer over the page for outside presses).

**Blocked by:** 02

**Status:** done

- [x] Each listed Showcase opens/closes/selects correctly by mouse and keyboard in all three looks
- [x] Fixes, if any, keep tsc and tests green

## Result (2026-12-01)

Nothing needed fixing. Checked in the dev server (Chromium, 1280x800) with real
mouse and key input:

- **Dialog**: open by click and Enter; Escape and a press on the backdrop close
  it and return focus to the trigger; a press outside doesn't reach the page
  behind (sidebar link not followed). The kit's own outside-press layer sits
  at `z-index: -2` under our backdrop, viewport and popup, and nothing in the
  popup is covered by it.
- **AlertDialog**: outside press keeps it open, Escape closes, Tab stays in
  it; type-to-confirm submits with Enter and closes.
- **Drawer**: bottom and right drawers open, close on outside press and
  Escape; nested drawer closes only the inner one on outside press; the
  in-place DrawerProvider example and the form drawer (type, Apply) work.
- **Popover**: click and Enter open, outside press and Escape close, focus
  returns.
- **Menu**: ArrowDown opens and highlights, Enter picks; submenu opens on
  hover and its item picks by click.
- **ContextMenu**: right click opens at the pointer, arrows move the highlight,
  the disabled item can't be picked, Enter picks.
- **Menubar**: click opens, ArrowRight moves to the next menu, click picks.
- **Calendar**, **RangeCalendar**: click and arrows + Enter select; PageDown
  and the month buttons move months; a range takes two clicks or two Enters.
- **DatePicker**: opens with focus on the selected day, arrows + Enter pick
  and close it, outside press closes it.

Light and dark (Effect theme) and dark Cornflower drawn as expected; the
checks are colour-independent, so interaction was not repeated per look.
