import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/file-drop.ts?code"
import { FileDropAccept } from "./examples/FileDropAccept.ts"
import fileDropAcceptCode from "./examples/FileDropAccept.ts?code"
import { FileDropBasic } from "./examples/FileDropBasic.ts"
import fileDropBasicCode from "./examples/FileDropBasic.ts?code"
import { FileDropCompact } from "./examples/FileDropCompact.ts"
import fileDropCompactCode from "./examples/FileDropCompact.ts?code"
import { FileDropDisabled } from "./examples/FileDropDisabled.ts"
import fileDropDisabledCode from "./examples/FileDropDisabled.ts?code"
import { FileDropMultiple } from "./examples/FileDropMultiple.ts"
import fileDropMultipleCode from "./examples/FileDropMultiple.ts?code"
import { FileDropPreviews } from "./examples/FileDropPreviews.ts"
import fileDropPreviewsCode from "./examples/FileDropPreviews.ts?code"

export const entry: ComponentEntry = {
  slug: "file-drop",
  name: "FileDrop",
  description: "A drop zone and a file-picker button that share one accept and multiple filter.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Drop one file on the zone, or press browse. The Model keeps the file's name and size.",
      code: fileDropBasicCode,
      render: (h) => FileDropBasic(h, {}),
      layout: "stretch"
    },
    {
      id: "accept",
      title: "Accepted types",
      description: "accept splits a batch: matching files are picked, the rest come back as rejected.",
      code: fileDropAcceptCode,
      render: (h) => FileDropAccept(h, {}),
      layout: "stretch"
    },
    {
      id: "multiple",
      title: "Multiple files",
      description: "A list of what was added, each with a remove button.",
      code: fileDropMultipleCode,
      render: (h) => FileDropMultiple(h, {}),
      layout: "stretch"
    },
    {
      id: "compact",
      title: "Button only",
      description: "root and trigger on one button: press it to browse, or drop a file on it.",
      code: fileDropCompactCode,
      render: (h) => FileDropCompact(h, {})
    },
    {
      id: "previews",
      title: "Image previews",
      description: "A Command reads each picked image as a data URL for a thumbnail.",
      code: fileDropPreviewsCode,
      render: (h) => FileDropPreviews(h, {}),
      layout: "stretch"
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "Ignores drags, drops and picks, and disables the trigger.",
      code: fileDropDisabledCode,
      render: (h) => FileDropDisabled(h, {}),
      layout: "stretch"
    }
  ],
  parts: [
    { name: "root", description: "Any element: the drop target. It can wrap trigger or share one <button> with it." },
    { name: "trigger", description: "The <button> that opens the browser's file picker. Always draw it." },
    { name: "dragOver, disabled", description: "Values: whether files are being dragged over root, and the prop." }
  ],
  props: [
    {
      name: "accept",
      type: "string[]",
      description: "Allowed types: .ext, type/* or type/subtype. Left out, every file is allowed."
    },
    { name: "multiple", type: "boolean", description: "Allows more than one file per drop or pick." },
    { name: "disabled", type: "boolean", description: "Disables trigger and ignores drags, drops and picks." }
  ],
  events: [
    { name: "Picked", description: "{ files }: the Files that passed accept." },
    {
      name: "Rejected",
      description: "{ files, reason }: \"too-many-files\" for a whole batch, or \"invalid-type\" for the rest."
    }
  ],
  dataAttributes: [
    { name: "data-drag-over", description: "On root: files are being dragged over it." },
    { name: "data-disabled", description: "On root and trigger." }
  ]
}
