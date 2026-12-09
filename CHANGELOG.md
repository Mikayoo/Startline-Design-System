# Changelog

## Unreleased

- Figma ↔ code parity pass (Dec 9): all 187 variables and text styles match the token export exactly. Figma gained Focus states on
  Switch, Chip, Choice card, Priority tile, Ask Startline Action and Settings row (the code already had them), an optional
  Description on Toggle row, and Avatar Size XL. Icon tile now has an `Icon` property; Card header, Quick action, Review row,
  Choice card, Priority tile and Document card expose their tile, replacing `Icon` properties that no longer reached any layer.
  Code Connect for those components now reads the icon from the exposed tile
- Netlify config (`netlify.toml`) for the Storybook mirror
- New `Note` (Figma `Startline / Note`): icon + optional title + body in Neutral, Brand, Warning or Error tone. 30 one-off note
  frames on the app and onboarding screens now use it
- New `GlassChip` (Figma `Startline / Glass chip`): label on photos and brand surfaces, Dark or Light. 19 one-off frames now use it
- New `IconTile` (Figma `Startline / Icon tile`): 3 sizes × 2 shapes × 5 tones. All 220 icon tiles in the Figma screens are instances
- New `SegmentedControl` (Figma `Startline / Segmented control`): a tab list with arrow-key, Home/End and RTL-aware navigation
- `Badge`: new `brand` and `surface` tones and an optional leading `icon`; the dot hides when an icon is set. 34 tag-style
  chips in Figma now use Badge instead of one-off frames
- `SourceIndicator`: new `outdated` and `not-verified` kinds (already in Figma); the AI summary icon is now the sparkle, as in Figma
- **Breaking:** `AIAssistantPanel` rebuilt from the v3.1 Ask screens. `entry` is the deep brand card, `answer` is a chat bubble
  whose header always shows provenance (`source`, AI summary by default), `escalation` points to a person. `subtitle` is removed.
  Figma: the panel's variants were replaced (they had no uses) and the Ask screens 14, 15, 16 and 51 now use it; screen 15
  gained the AI summary label it was missing
- Body text is now 16/24 (was 14/20), matching Figma `Startline / Body`, so second-language readers can read comfortably
- Font sizes and line heights are emitted in rem, so text follows the reader's own browser or OS text-size setting
- Contrast fixes synced from Figma (Dec 8): `Text/Error` → Red/700, `Text/Success` → Green/800, `Text/Warning` → Amber/900 (was 3.1:1),
  `Border/Default` → new Neutral/600 (3.5:1, was 1.6:1), `Neutral/Slate` darkened (secondary text 5.0:1 on sand)
- Increased-contrast themes now reach 7:1 for every text role: IC Light primary action, brand surface, brand and info text,
  and danger fill darkened; IC Dark success badge sits on the raised surface. New primitives Neutral/600 and Red/900
- New `scripts/contrast.test.ts`: every text role must reach 4.5:1 in Light and Dark and 7:1 in the IC modes, and field
  borders 3:1. axe cannot check contrast in jsdom, which is how the warning colour slipped through
- New `DocumentCard` (Figma `Startline / Document card`): one document a step may need, with a Required, Recommended or Helpful label
- `BottomNavigation`: Ask uses the sparkle icon and tab icons are 24 px, matching Figma

## 0.1.1 — 2026-11-13

- TextField and SearchField share one focus treatment (`Focus/Ring`) and radius (`Radius/MD`), matching Figma
- TextField disabled state uses `Border/Disabled`
- Figma: 218 deprecated `Primary Button` / `Secondary Button` instances migrated to `Pill button`; old components
  marked deprecated with 0 uses
- Storybook published to GitHub Pages; CONTRIBUTING.md added
- New token `Elevation/Shadow Subtle`; `shadow-100` / `shadow-200` now adapt to dark modes
- Figma: Back button pressed shadow removed; Chip and Switch descriptions state the 44 px touch target

## 0.1.0 — 2026-11-10

First version, generated from the Startline Figma design system.

- Tokens: colour (4 modes), spacing, radius, control sizes, typography, elevation — from Figma variables
- shadcn/ui theme mapped to Startline tokens
- Components: Button, Icon, LogoMark, LogoLockup, AppIcon, Avatar, SearchField, TextField, Switch,
  ChoiceCard, Badge, Chip, SourceIndicator, TaskCard, ResourceListItem, GuidanceCard, SettingsRow,
  BackButton, BottomNavigation, AskStartlineAction, AIAssistantPanel (+ AIAssistantQuestion, AIAssistantSuggestions)
- Figma Code Connect templates for every Figma component
- Multilingual fonts and right-to-left support
