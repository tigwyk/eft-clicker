# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "EFT-Clicker" - an incremental game about Escape From Tarkov progression built with Next.js 15 and TypeScript. Players survive raids, collect loot, and build their PMC character while experiencing the core mechanics of Escape From Tarkov in an incremental format.

## Development Commands

- `npm run dev` - Start development server with Turbopack for fast refresh
- `npm run build` - Build production version
- `npm start` - Start production server
- `npm run lint` - Run Next.js linter

## Architecture & Structure

**Framework Stack:**
- Next.js 15.4.4 with App Router (src/app directory structure)
- React 19.1.0 
- TypeScript with strict mode enabled
- Tailwind CSS v4 for styling
- Turbopack for development builds

**Key Files:**
- `src/app/layout.tsx` - Root layout with Geist fonts configured
- `src/app/page.tsx` - Main homepage (currently default Next.js template)
- `tsconfig.json` - TypeScript config with path aliasing (@/* -> ./src/*)
- Path aliasing available: Use `@/` to reference files in the src directory

**Current State:**
Rebranded to Escape From Tarkov theme. The game features a comprehensive incremental system with EFT mechanics:

**Core Systems (EFT Themed):**
- Advanced raiding mechanics (clicking to loot and eliminate enemies)
- Big number support using break_eternity.js (K, M, B, T, Qa, Qi, Sx, Sp, Oc, No)
- Seven upgrade types (adapted for EFT gear and PMC progression)
- PMC progression system (Scav → Rat → Rookie → Veteran → Elite → Chad → Kappa → Legend → Sherpa)
- Level-based bonuses (adapted for survival rating and experience bonuses)
- Auto-save/load functionality using localStorage

**Advanced Features (EFT Themed):**
- Prestige system (adapted as "Wipe Reset" mechanic) with Skill Points
- Hideout upgrades (adapted for survival expertise and flea market progression)
- Achievement system with real-time unlocking and notifications
- Mini-games (adapted for boss fights and extraction scenarios)
- Random events system (adapted for EFT events like Trader sales and Double XP raids)
- Equipment system (adapted for weapon slots, gear, and containers)
- 5 rarity tiers (adapted for gear quality and weapon mod tiers)

**Polish & Experience (EFT Themed):**
- Sound system with Web Audio API synthesis (adapted for EFT raid sounds)
- Theme system (Dark/Light/Auto) with custom color picker (adapted for map themes like Factory/Customs)
- Statistics dashboard (adapted for raid statistics and survival tracking)
- Save import/export functionality with cross-platform compatibility
- Mobile responsive design with touch optimization
- Hideout system (adapted for stash and facility management)
- Enhanced animations with particle effects (adapted for EFT extraction and combat effects)

**Technical Stack:**
- break_eternity.js for big number calculations
- Web Audio API for professional sound synthesis
- CSS Custom Properties for dynamic theming
- localStorage for persistent data with validation