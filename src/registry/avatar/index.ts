import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/avatar.ts?code"
import { AvatarBasic } from "./examples/AvatarBasic.ts"
import avatarBasicCode from "./examples/AvatarBasic.ts?code"
import { AvatarFallbacks } from "./examples/AvatarFallbacks.ts"
import avatarFallbacksCode from "./examples/AvatarFallbacks.ts?code"
import { AvatarList } from "./examples/AvatarList.ts"
import avatarListCode from "./examples/AvatarList.ts?code"
import { AvatarPresence } from "./examples/AvatarPresence.ts"
import avatarPresenceCode from "./examples/AvatarPresence.ts?code"
import { AvatarShapes } from "./examples/AvatarShapes.ts"
import avatarShapesCode from "./examples/AvatarShapes.ts?code"
import { AvatarSizes } from "./examples/AvatarSizes.ts"
import avatarSizesCode from "./examples/AvatarSizes.ts?code"
import { AvatarStack } from "./examples/AvatarStack.ts"
import avatarStackCode from "./examples/AvatarStack.ts?code"

export const entry: ComponentEntry = {
  slug: "avatar",
  name: "Avatar",
  description: "A user's picture with a fallback, such as initials or an icon, while it loads or if it fails.",
  kind: "component",
  source,
  examples: [
    {
      id: "image",
      title: "Image",
      description: "A picture that loads, one that fails and no picture at all: the fallback covers the last two.",
      code: avatarBasicCode,
      render: (h) => AvatarBasic(h, {})
    },
    {
      id: "fallback",
      title: "Fallback",
      description: "Initials, a brand fill, an icon, and a fallback that waits out fallbackDelay.",
      code: avatarFallbacksCode,
      render: (h) => AvatarFallbacks(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Five sizes from the root's size option.",
      code: avatarSizesCode,
      render: (h) => AvatarSizes(h, {})
    },
    {
      id: "shapes",
      title: "Shapes",
      description: "The image and the fallback inherit the root's radius, set by the shape option.",
      code: avatarShapesCode,
      render: (h) => AvatarShapes(h, {})
    },
    {
      id: "group",
      title: "Group",
      description: "A stack that shows four members and counts the rest.",
      code: avatarStackCode,
      render: (h) => AvatarStack(h, {})
    },
    {
      id: "status",
      title: "With a status dot",
      description: "AvatarStatus is an extra element in the root, coloured by its status.",
      code: avatarPresenceCode,
      render: (h) => AvatarPresence(h, {})
    },
    {
      id: "list",
      title: "In a list",
      description: "An avatar beside a name and an email, as in a list of members.",
      code: avatarListCode,
      render: (h) => AvatarList(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <span> that holds the image and the fallback." },
    { name: "image", description: "The <img>, returned once the current source has loaded and undefined before." },
    { name: "fallback", description: "The <span> returned after the delay while the image isn't loaded, undefined otherwise." },
    { name: "imageLoadingStatus", description: "\"loading\", \"loaded\" or \"error\", for markup that depends on it." }
  ],
  props: [
    { name: "src", type: "string", description: "The picture. Without a src or a srcSet the status is \"error\" at once." },
    { name: "srcSet, sizes", type: "string", description: "As the <img> attributes of the same names." },
    { name: "crossOrigin", type: "\"anonymous\" | \"use-credentials\"", description: "The request's CORS mode." },
    { name: "referrerPolicy", type: "string", description: "The request's referrer policy." },
    { name: "fallbackDelay", type: "number", description: "Milliseconds the fallback waits before it shows, so a fast image doesn't flash it. 0 by default." }
  ],
  dataAttributes: [
    { name: "(none)", description: "The avatar sets no data attributes: a part is either in the page or not." }
  ]
}
