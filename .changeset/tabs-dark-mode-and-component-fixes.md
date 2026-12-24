---
'@const-ui/react': minor
---

Tabs: the `curved` variant is now visible in dark mode, and there is a new `folder` variant.

- `curved`: in dark mode the active tab and panel used the same colour as `--muted` and `--secondary`, so on those containers they disappeared. They now sit one step lighter. Layout and colours moved from `!important` CSS into utilities, so `className` overrides (padding, colours) work. Icons in triggers are sized automatically.
- `folder`: overlapping file-folder tabs with S-curved edges, an outline, a top sheen and a soft shadow onto the tab behind. The active tab comes to the front and runs into a coloured panel; a middle tab rises out of it with a curve on both sides. AA contrast in both themes. Themeable through `--tab-folder-*` variables, including the outline (`--tab-folder-edge`, `--tab-folder-active-edge`) and sheen strength (`--tab-folder-sheen`).
- `underline`: the active indicator now sits on the list's border line instead of above it.

Other fixes:

- Button: `asChild` threw `React.Children.only` on every use. It now renders the child element with icons inside it. Icons and the spinner use `gap-2`, so icon-only buttons stay centred. Loading buttons set `aria-busy`.
- Dialog, Popover, Select, ContextMenu: open and close animations were never compiled (the `tailwindcss-animate` plugin was missing). They now animate.
- Progress: `value` and `max` now reach the Radix root, so screen readers announce progress; out-of-range values are clamped and a caller's `style` is kept.
- Switch: the unchecked thumb is light in dark mode (it was about 1.5:1 against its track).
- Combobox: the list matches the trigger's width, search matches labels as well as values, and new `searchPlaceholder` and `disabled` props.
- ImageZoom: the zoom button is no longer `display: none`, which had removed the only keyboard path to zooming. The ref now reaches the wrapper element.
- Accordion: visible keyboard focus ring. ButtonGroup: `role="group"` and focused buttons are no longer hidden under their neighbour. CardTitle ref is typed as a heading. CommandEmpty accepts `className`.
