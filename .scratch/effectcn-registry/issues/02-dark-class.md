# 02: Dark mode via the `.dark` class

**What to build:** Dark mode is switched by a `dark` class on the root element (and on theme preview cards) instead of `data-mode="dark"`, matching what the shadcn CLI writes (ADR 0001). The Tailwind `dark` variant in tailwind.css becomes exactly `@custom-variant dark (&:is(.dark *));`. `data-theme` stays. The header switcher, prerendered first paint (no flash), Theming docs page and the theme snippet use the class.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] No `data-mode` left in styles, app, docs or snippets
- [ ] All 16 themes look the same as before in light and dark (theme cards included)
- [ ] tsc, tests, build pass
