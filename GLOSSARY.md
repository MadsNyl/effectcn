# effectcn glossary

**Registry**
The public, machine-readable index of everything a project can install from
effectcn, read by people's tools and by coding agents alike.
_Avoid_: catalog, manifest (for this meaning).

**Registry item**
One installable unit in the Registry: a named set of files, the packages they
need, and the other Registry items they build on.

**Component file**
The one styled file per kit component that a user installs and then owns
(`select.ts`). Installing never adds a runtime dependency on effectcn.

**Showcase**
A component's page on the site: its live examples, the code they run, and its
parts, props, events and data attributes. A Showcase is documentation; a
Registry item is what gets installed.
_Avoid_: registry, registry entry (for this meaning).

**Style**
A complete look shared by every Component file: corner radius, text size,
spacing. A project picks one Style; each Component file it installs is written
in that Style alone. Distinct from a theme, which only sets colours.

**Kit snapshot**
The exact build of `@effect/ui` and `@effect/ui-kit` that the Registry's items
were checked against. A project should use the same one.

**Installation guide**
The manual steps that make a project ready to receive Registry items. Setup is
documented, not automated; the Registry only adds things.
