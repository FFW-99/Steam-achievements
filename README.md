# Steam Achievements — Mindustry v146

A standalone JavaScript mod for Mindustry v146. Steam is **not required**. The mod maintains its own local achievement progress and adds an Achievements button to the main menu.

## Included in this prototype

- Catalogue of all **87 Mindustry Steam achievements** (names and descriptions).
- Main-menu entry labelled **Achievements** (desktop and mobile menu).
- Achievement list with unlocked/locked state and personal completion percentage.
- Local progress saved immediately on unlock using Mindustry settings.
- Unlock toast notification.
- Initial event hooks for a subset of achievements.

## Honest implementation status

This is an early test build, not a finished 87-achievement port. The catalogue contains 87 entries, but not every condition is implemented yet. Some Steam achievements depend on Steam Workshop, Steam community services, or platform-specific behaviour; these need an in-game equivalent or must be marked unsupported.

The initial hooks use v146 event APIs. The exact behaviour still needs to be tested in the v146 Android client and in multiplayer. In particular, this prototype stores progress locally per device; it does not synchronize achievement records between devices or players.

## Install

1. Download the repository ZIP.
2. Make sure `mod.hjson` and the `scripts` folder are at the ZIP root.
3. Install the ZIP through Mindustry's Mods screen or place it in the game's mods folder.
4. Enable the mod and restart Mindustry.
5. On the main menu, open **Achievements**.

## Compatibility

- Target version: Mindustry v146
- Language: JavaScript (Mindustry Rhino scripting)
- Target platforms: Android and desktop; actual device testing is still required.

The UI is an original dark, Steam-inspired design. It does not include Valve's proprietary logos or achievement artwork.
