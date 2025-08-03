# EFT Clicker
## An incremental game about surviving raids and extracting with awesome loot

A browser-based clicker game where players survive intense raids in Tarkov, collecting loot and progressing from Scav runs to legendary PMC status while building their hideout and stash.

## 🎮 Current Features

### Core Gameplay
- **Raid Mechanics**: Click to loot containers and eliminate enemies for valuable gear and rubles
- **Big Number Support**: Handle ridiculously large numbers using break_eternity.js
- **Smart Formatting**: K, M, B, T, Qa, Qi, Sx, Sp, Oc, No, and scientific notation
- **Visual Feedback**: Floating "+X rubles" animations on successful extractions
- **Auto-Save**: Progress automatically saved every 5 seconds to localStorage

### PMC Progression System
- **9 PMC Levels**: Scav → Rat → Rookie → Veteran → Elite → Chad → Kappa → Legend → Sherpa
- **Experience System**: Gain experience through successful raids and extractions
- **Survival Rating (SR)**: Track your raid survival percentage
- **Level Bonuses**: Progressive multipliers from Scav (1.0x) to Sherpa (4.0x)
- **Visual Progress**: XP progress bars showing next level advancement
- **Detailed Stats**: Shows XP needed for next level with survival rate indicators

### Gear System
**🔫 Starting Gear:**
- **Makarov PM**: +1.5x loot efficiency (starts at 15k₽, 1.15x scaling)
- **Scav Backpack**: +1 ruble/sec passive income (starts at 25k₽, 1.15x scaling)

**🎯 Basic Gear:**
- **AK-74**: +2x loot efficiency (starts at 100k₽, 1.15x scaling)
- **Alpha Container**: +2x experience gain (starts at 150k₽, 1.15x scaling)
- **Salewa**: +5 rubles/sec passive income (starts at 200k₽, 1.15x scaling)

**⚡ Military Gear:**
- **M4A1**: +3x loot efficiency (starts at 500k₽, 1.15x scaling)
- **Bitcoin Farm**: +15 rubles/sec passive income (starts at 750k₽, 1.15x scaling)

**💎 Elite Gear:**
- **HK416**: +5x loot efficiency (starts at 2M₽, 1.15x scaling)
- **Intelligence Center**: +50 rubles/sec passive income (starts at 3M₽, 1.15x scaling)

**🌌 Legendary Gear:**
- **ASh-12**: +10x loot efficiency (starts at 10M₽, 1.15x scaling)
- **Red Keycard**: +200 rubles/sec passive income (starts at 15M₽, 1.15x scaling)

### Prestige System - "Wipe Reset"
**🏆 Wipe Reset Mechanic:**
- **Unlock Requirement**: Earn 1,000,000 total rubles OR reach PMC Level 15
- **Skill Points**: Gained based on total rubles earned and PMC level achieved
- **Formula**: (Total Rubles ÷ 1,000,000) + (PMC Level ÷ 5) = Skill Points earned
- **Complete Reset**: All progress resets except Skill Points and hideout upgrades
- **Wipe Counter**: Track total wipes survived

**🌟 Hideout Upgrades:**
- **🏆 Survival Expertise**: +10% global multiplier per level (Max: 50 levels, 2x cost scaling)
- **💰 Stash Value**: +100k starting rubles per level (Max: 25 levels, 2x cost scaling)
- **⭐ Combat Experience**: +1 bonus XP per loot per level (Max: 20 levels, 2x cost scaling)
- **📚 Flea Market**: -5% gear costs per level (Max: 15 levels, 2x cost scaling)

### Advanced Progression
**🎯 Multiplicative Bonuses:**
- PMC level bonuses stack with hideout bonuses for compound growth
- Global multipliers affect both ruble and experience gains
- Flea market discounts make progression more efficient across wipes
- Starting ruble bonuses accelerate early game progression

**💡 Strategic Depth:**
- Choose between loot efficiency vs passive income gear
- Balance experience gear for faster PMC leveling
- Plan hideout upgrades for optimal long-term progression
- Decide when to reset for maximum skill point gains

### Quality of Life Features
**🛡️ Enhanced UI:**
- **Gear Shop**: Visual tier badges (Starting, Basic, Military, Elite, Legendary)
- **Progress Tracking**: Clear indicators for next PMC level targets
- **Flea Market Discounts**: Visual indicators when gear discounts are active
- **Smart Tooltips**: Detailed information about effects and scaling

**💾 Save System:**
- **Auto-Save**: Progress saved every 5 seconds with full state preservation
- **Cross-Session**: All hideout progression persists across browser sessions
- **Error Handling**: Robust save/load with validation and error recovery

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd eft-clicker

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will be available at `http://localhost:3000` (or next available port).

### Other Commands
```bash
# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type check
npx tsc --noEmit
```

## 🏗️ Technology Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library with modern hooks
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS v4** - Utility-first CSS framework
- **Turbopack** - Fast development builds
- **break_eternity.js** - Big number support for astronomical values

## 📋 Development Roadmap

### ✅ Phase 1: Core Foundation (Complete)
- [x] Basic raiding mechanics with EFT theming
- [x] Rubles and Experience currency systems
- [x] Gear shop with 11 Escape From Tarkov themed items
- [x] PMC progression system (Scav → Sherpa)
- [x] Auto-save/load functionality
- [x] Visual feedback and animations
- [x] Responsive UI design

### ✅ Phase 2.1: Gear System (Complete)
- [x] Gear shop interface with EFT-themed weapons and equipment
- [x] 5 gear tiers with visual distinction (Starting, Basic, Military, Elite, Legendary)
- [x] Loot efficiency multipliers and passive ruble generation
- [x] Experience bonuses for faster PMC leveling
- [x] Exponential cost scaling (1.15x per level)

### ✅ Phase 2.2: Enhanced PMC Progression (Complete)
- [x] Proper XP system with realistic PMC level progression
- [x] Level-specific bonuses from Scav (1.0x) to Sherpa (4.0x)
- [x] Visual XP progress tracking with next level targets
- [x] Survival rating integration with progression bonuses
- [x] PMC level bonus integration with all game systems

### ✅ Phase 3.1: Wipe & Hideout System (Complete)
- [x] "Wipe Reset" prestige mechanic mimicking game seasons
- [x] Skill Points currency system for permanent progression
- [x] 4 permanent hideout upgrade types (Survival Expertise, Stash Value, Combat Experience, Flea Market)
- [x] Exponential hideout upgrade scaling
- [x] Smart reset requirements (1M rubles OR PMC Level 15)
- [x] Wipe counter tracking and progression persistence
- [x] Hideout facility management and upgrades

### 🚧 Phase 3.2: Boss Encounters & Events (Planned)
- [ ] Boss fight simulation mini-games (Killa on Interchange, Reshala on Customs, Gluhar on Labs)
- [ ] Scav boss mechanics with unique loot rewards
- [ ] Random events (Double XP raids, Trader discounts, Bitcoin surge)
- [ ] Limited-time events (Wipe events, Seasonal trader stock, Labs keycard events)
- [ ] Achievement system with EFT-themed accomplishments ("Survived 100 raids", "Chad Status", "Rat Pack")
- [ ] Daily and weekly challenges for bonus rewards

### 🌟 Phase 4: Audio & Visual Polish (Future)
- [ ] Enhanced animations and particle effects (muzzle flashes, extraction effects)
- [ ] Sound effects and ambient Tarkov audio (gunshots, footsteps, raid ambience)
- [ ] Map-based theme system (Factory, Customs, Woods, Shoreline, Labs themes)
- [ ] Advanced statistics dashboard (K/D ratio, survival rate, favorite maps)
- [ ] Export/import save functionality with encrypted saves
- [ ] Weapon modification system with visual weapon builder
- [ ] Dynamic weather effects and day/night cycle themes

### 🎯 Phase 5: Advanced Content & Social (Future)
- [ ] Comprehensive weapon collection and modification system
- [ ] Map specialization system (Woods sniping, Shoreline resort, Labs high-tech, Reserve underground, Interchange mall)
- [ ] Map-specific loot tables and unique rewards
- [ ] Trader reputation system with Prapor, Therapist, Skier, Peacekeeper, Mechanic, Ragman, Jaeger
- [ ] Storyline and Tarkov lore elements with quest chains
- [ ] Social features: leaderboards, friend comparison, raid groups
- [ ] Seasonal events tied to real EFT updates and patches
- [ ] Advanced hideout modules (Bitcoin farm, Intelligence center, Lavatory, Workbench)
- [ ] Flea market simulation with dynamic pricing

### 🏆 Phase 6: Elite Endgame Content (Aspirational)
- [ ] Arena mode with PvP simulation mechanics
- [ ] Lighthouse and Streets of Tarkov map expansions
- [ ] Karma system affecting Scav and PMC interactions
- [ ] Advanced quest chains with branching storylines (The Guide, Collector, etc.)
- [ ] Container upgrade progression (Alpha → Beta → Epsilon → Gamma → Kappa)
- [ ] Skill system implementation (Strength, Endurance, Recoil Control, Search, etc.)
- [ ] Medical system with different healing items and effects
- [ ] Ammo penetration and armor system simulation
- [ ] Advanced trader tasks and reputation locks
- [ ] Prestige hideout areas (Shooting range, Air filtering unit, Solar power)

### 🌟 Phase 7: Ultimate Tarkov Experience (Long-term Vision)
- [ ] Real-time economy simulation tied to community actions
- [ ] Clan/Group system with shared hideout progression
- [ ] Tournament mode with seasonal leaderboards
- [ ] Advanced crafting system with found-in-raid components
- [ ] Dynamic raid conditions (Player Scav encounters, AI difficulty scaling)
- [ ] Comprehensive insurance system with Prapor/Therapist options
- [ ] Advanced barter economy with item-for-item trades
- [ ] Realistic weapon durability and repair mechanics
- [ ] Map rotation events (Limited-time access to Labs, Reserve events)
- [ ] Integration with real EFT patch notes and update cycles
- [ ] Advanced analytics and heat maps of player progression
- [ ] Modding support for community-created content

## 🎯 Game Balance

**Progression Design:**
- **Early Game** (0-100k₽): Learn raiding mechanics, purchase starting gear
- **Mid Game** (100k-1M₽): Build gear collection, progress through Rookie/Veteran
- **Late Game** (1M-10M₽): Focus on military gear, reach Elite/Chad status
- **End Game** (10M+ rubles): Legendary gear, Kappa+ levels, wipe preparation
- **Hideout Game** (Post-Wipe): Multi-wipe optimization, hideout upgrades

**Cost Scaling:**
- **Consistent Scaling**: 1.15x cost increase per gear level
- **PMC Level Bonuses**: Multiplicative bonuses encourage level progression
- **Hideout Benefits**: Permanent upgrades provide long-term goals
- **Strategic Depth**: Multiple viable upgrade paths and timing decisions

**Idle-Friendly Design:**
- Passive ruble generation available from early game
- Multiple tiers of passive income sources
- Experience bonuses reduce active clicking requirement
- Hideout system rewards long-term planning over rapid clicking

## 🤝 Contributing

This project follows the roadmap outlined in `ROADMAP.md`. See `CLAUDE.md` for technical guidance when working with Claude Code.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎮 Gameplay Tips

**For New Players:**
1. Start with Makarov PM for immediate loot efficiency boost
2. Add Scav Backpack for passive income once you can afford it
3. Focus on reaching PMC level 5 to start earning better bonuses
4. Balance loot gear vs passive income based on playstyle

**For Advanced Players:**
1. Plan hideout upgrades based on intended playstyle
2. Consider resetting early for quick skill points
3. Flea Market upgrade becomes very powerful with many purchases
4. Survival Expertise provides the highest long-term scaling

**Optimization Strategies:**
- Reset when skill point gains exceed current progress rate
- Prioritize Survival Expertise for multiplicative scaling
- Use Flea Market to reduce costs across all gear
- Balance Stash Value and Combat Experience based on preferred strategy