[Русский](ROADMAP.ru.md)

# Development plan for @yumyum-player/ui

## Implemented

- **Playback recovery and Slider accessibility.** Changing the source clears the previous playback error. Slider forwards its accessible name, supports the keyboard step and stops dragging on `pointercancel`.
- **Entry points and pre-hydration styles.** The root continues to expose the public API. Use `/primitives` for shared controls, `/player` for the player view and `/primitives/styles` for server-rendered styles. Spinner supports size, color and an accessible label.
- **Player adapter support.** The quality menu uses adapter IDs and labels, keeps Auto available and supports adapters without quality control. The view releases and replaces its handle when the adapter changes. A hidden player tile does not start canvas capture for PiP.
- **Forms and contextual help.** Field connects native controls to a visible label, hint and error. Dialog and HelpTooltip support settings forms and contextual help.
- **Version 2.3.0.** Input and Button expose DOM refs, Dialog accepts a heading action, and Tooltip describes existing controls. Tabs, SegmentedControl, Popover and Combobox cover navigation, settings choices, compact panels and searchable lists. Escape closes one layer at a time and restores focus in nested panels.
- **Candidate 2.4.0.** Shared mixed selection, file inputs, removable filters, context menus and notices. Button variants and theme tokens cover shared interaction states and sizing in dense workspaces.

The [original audit and acceptance plan](https://github.com/Vokinlemxela/yumyum-ui/blob/1c1bd0d/ROADMAP.md) records the starting point for the first three items.

## Acceptance and integration

- Before publishing, verify the packed library in isolated React 18 and 19 projects. Check TypeScript, production builds, SSR and hydration, all public entry points and keyboard use in a browser.
- Verify one Escape per layer in `Dialog → Popover → Combobox`, focus restoration and navigation with Tab. Exercise long labels, changing options, a disabled input and menus with 100 options.
- In the VMS, verify the shared controls in camera settings, search, filters and layouts. Review light and dark themes and Russian and English labels in the actual screens. Confirm camera tile handle replacement and PiP for the visible player where supported.
- Track further component work against concrete needs from consuming apps. The UI library owns shared presentation and interactions. The Player SDK owns media transport and decoding. The VMS owns camera workflows, permissions, persistence and video-wall state.
