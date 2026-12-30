+++
title = "Making Games with AI"
linkTitle = "Games with AI"
description = "An RTS in Godot, a turn-based creature collector and a Python bullet hell roguelike, from design notes to playable builds."
date = 2026-09-18
weight = 30
[params]
  status = 'active'
  stack = ['Godot 4.6', 'GDScript', 'Python', 'HTML5']
  repo = 'https://github.com/0127yy-cloud/ai-games'
  demo = ''
+++

All three games keep **design documents, test records and code in the same repository**. Each project’s `docs/` folder lists the tests I ran after each change and what happened.

## Three Poles — Center of the World

My largest game is a real-time strategy game in Godot. It spans 24 GDScript files and over 7,600 lines. The current version is 0.4.1, “Towns and Villagers.”

The 6400 × 3840 map has 672 harvestable trees in 28 forests, eight hills, four impassable ridges, a winding river valley and three broad bridges. Units navigate around ridges and rivers. Gentle slopes slow movement by up to 22%. Building and farm placement checks the elevation across the entire footprint.

A few easy-to-miss rules matter a lot.

- **Buildings change with upgrades.** Headquarters, barracks, markets, watchtowers, warehouses and rental properties have 18 looks in total. Production buildings follow their headquarters’ level.
- **Villagers have 15 poses**, including walking, logging, mining, farming, building and carrying timber or sacks of grain. Travel, work and delivery drive the animations. Pausing freezes them.
- **Old saves keep their terrain.** Each save stores its map type so an update won’t relocate buildings or fields.

{{< callout type="tip" title="Test records tell me more than a feature list" >}}
The repository documents each change with 38 RTS test suites, 100 conquest and deployment checks and 51 visual checks. Six months later, I can trust a note like “couldn’t reproduce troops appearing out of nowhere” if it says I tracked them for ten minutes and specifies which difficulties I tested.
{{< /callout >}}

## Escape from Tuck Village

A turn-based creature collector built in Godot 4.6.2, with about 2,000 lines across eight GDScript files. You head out to gather supplies, encounter and capture creatures, extract and return to the village for rewards.

The **tutorial safeguards** flag unregistered targets, leave them at 1 HP, offer one assist and explicitly mark a throw with a 100% success rate. Patrols and extraction guards stay away. Normal odds return immediately after the tutorial.

I document choices like these so I won’t keep undoing them. They let players learn from failure once they’re ready.

## Bullet Rogue

This vertical Python shooter has a 63 KB `bullet_rogue.py` file, content definitions, 21 screenshots, 19 static assets and tests. It combines bullet hell with deck building. Every five distinct card types upgrade the outer wings up to MK 04. The three evolution recipes are Frost 3 + Pierce 2, Wingman 2 + Wing Shield 2, and Burn 3 + Burst 2.

Three civilizations rotate through different bullet walls, pursuit patterns and radial attacks. Bosses switch moves over time and at 70% and 35% health. Dangerous shots give advance warning. Code draws the default deep-space background in real time.

## Status

- [x] Three Poles 0.4.1 with a standalone executable
- [x] First complete loop for Escape from Tuck Village v0.2-dev
- [x] Bullet Rogue v2 with screenshots and tests
- [ ] Final art and story for Three Poles
- [ ] Review the playable Tuck Village demo
- [ ] Shared CI for all three games. Local scripts handle testing today.
