# VerbaMeet

Secure, private communication for people who'd rather not broadcast their lives to a network. VerbaMeet is a messaging and video-meeting app built around a simple rule: you connect with someone because you both chose to — through a verified email, an invitation, a QR code, or an approved request. There is no discovery feed, no "people nearby," no suggested strangers. Nothing to swipe.

The design goal is unfashionable and deliberate: get out of the way. Calm surfaces, one accent color, generous spacing, and native-feeling motion. Think of it as what you'd get if Apple built Google Meet.

> **Status:** the mobile client is a working, navigable front end running on mock data. The backend (NestJS + WebRTC) is the next milestone — see [Roadmap](#roadmap). Nothing here talks to a real server yet; sign-in and "Continue" drop you straight into the app.

---

## Table of contents

- [Screens](#screens)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Architecture notes](#architecture-notes)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## Screens

Fourteen screens, wired end to end so you can walk the whole product without a backend.

| Area | Screens |
| --- | --- |
| **Onboarding** | Splash, Sign In (email + Google), Add Contact (invite by email) |
| **Chats** | Conversation list (Pinned / Recent), Chat thread with E2EE banner, read receipts, and reactions |
| **Contacts** | Apple-Contacts-style list with Favorites, A–Z sections and a jump rail, Contact Request (Accept / Decline / Block) |
| **Calls & Activity** | Call history, Activity feed (requests, meetings, security events, missed calls) |
| **Meetings** | Incoming call, Lobby (device checks + self-preview), In-meeting (grid ↔ screen share), Participants panel, Meeting details |
| **Settings** | Grouped list — Account, Preferences, Support |

Navigation is deliberately narrow. Five tabs, all about communication: **Chats · Calls · Contacts · Activity · Settings**. No home feed, no explore.

---

## Tech stack

| Concern | Choice | Notes |
| --- | --- | --- |
| Runtime | [Expo](https://docs.expo.dev/versions/v57.0.0/) SDK 57 | React Native 0.86, React 19.2, React Compiler on |
| Language | TypeScript (strict) | `@/*` path alias to `src` |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction) | File-based routing, typed routes |
| Styling | [NativeWind](https://www.nativewind.dev/) v4 + Tailwind 3 | Design tokens live in `tailwind.config.js` |
| Motion | [Reanimated](https://docs.swmansion.com/react-native-reanimated/) 4 + Gesture Handler | UI-thread animations, no jank |
| Icons | `@expo/vector-icons` (Ionicons) | |
| Images | `expo-image` | Disk + memory caching |

**Requirements:** Node 20+ and the Expo tooling. iOS Simulator (Xcode) or Android Emulator for native builds; the web target runs in any browser.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npx expo start
```

From the Expo CLI, press `i` for the iOS Simulator, `a` for Android, or `w` for web. On a device, install **Expo Go** and scan the QR code.

Useful scripts:

```bash
npm run ios       # build & run on iOS
npm run android   # build & run on Android
npm run web       # run in the browser
npm run lint      # eslint
npx tsc --noEmit  # type-check the whole project
```

> The animation and gesture libraries need native modules, so a **development build** (or Expo Go) is required — the web bundle covers layout and styling, but camera, haptics, and some transitions only light up on device.

---

## Project structure

```
src/
├── app/                      # Routes (Expo Router, file = screen)
│   ├── _layout.tsx           # Root stack, font loading, global CSS + interop
│   ├── index.tsx             # Splash → redirects to sign-in
│   ├── sign-in.tsx
│   ├── add-contact.tsx
│   ├── contact-request.tsx
│   ├── (tabs)/               # The five-tab shell
│   │   ├── _layout.tsx
│   │   ├── index.tsx         # Chats
│   │   ├── calls.tsx
│   │   ├── contacts.tsx
│   │   ├── activity.tsx
│   │   └── settings.tsx
│   ├── chat/[id].tsx         # Conversation
│   ├── call/incoming.tsx
│   └── meeting/              # Lobby, room, participants, details
├── components/
│   ├── Typography/           # Heading1–6, Paragraph
│   ├── TabBar/               # Custom bottom tab bar
│   ├── meeting/              # Meeting-specific pieces (SharedScreen…)
│   └── common/               # Avatar, Button, Container, List, Logo,
│                             #   SearchField, TextField
├── data/mock.ts              # Contacts, threads, messages, call history…
├── lib/
│   ├── utils.ts              # cn() — clsx + tailwind-merge
│   └── interop.ts            # NativeWind registrations (see Architecture)
└── global.css                # Tailwind entry
```

**Conventions**

- Every shared component is a folder with an `index.tsx` (`components/common/Button/index.tsx`), imported as `@/components/common/Button`.
- `Container` owns each screen's horizontal padding, so gutters stay consistent everywhere.
- Text goes through `Typography` (`Heading1`–`Heading6`, `Paragraph`) rather than raw `<Text>` with ad-hoc sizes.

---

## Design system

One source of truth in `tailwind.config.js`. The palette is Apple's system set, used sparingly — color signals *interaction*, not decoration.

| Token | Value | Use |
| --- | --- | --- |
| `accent` | `#007AFF` | Interactive elements only |
| `label` | `#1D1D1F` | Primary text |
| `label-secondary` | `#6E6E73` | Secondary text |
| `surface` | `#FFFFFF` | Background |
| `surface-grouped` | `#F5F5F7` | Grouped background |
| `separator` | `#D2D2D7` | Hairlines |
| `success` | `#34C759` | Presence, confirmations |
| `error` | `#FF3B30` | Destructive, decline |

Rules of the house: no gradients, no heavy shadows, no decorative illustration. An 8pt spacing grid, 44pt minimum touch targets, and light mode only (`userInterfaceStyle: "light"`) — the design doesn't define a dark theme yet, so we don't ship a half-finished one.

---

## Architecture notes

A few decisions worth knowing before you dig in.

**Custom tab bar.** The five tabs are rendered by `components/TabBar` rather than the stock navigator UI, so the icons, labels, and press animations match the rest of the app exactly. `BottomTabBarProps` comes from `expo-router/tabs` — Expo Router 57 vendors React Navigation internally, so there's no separate `@react-navigation/bottom-tabs` dependency.

**NativeWind interop registration** (`src/lib/interop.ts`). This one bit us, so it's documented. NativeWind v4 only turns `className` into styles for components registered in its interop map. `View`, `Text`, `Pressable`, `ScrollView`, and `FlatList` are covered out of the box — but `SectionList` and every Reanimated `Animated.*` are **not**. On those, `className` is silently dropped: no error, no style. We register them once in `lib/interop.ts`, imported at the top of the root layout before any screen renders. If you add a styled `Animated.*` or `SectionList` and its classes seem to do nothing, that file is where it belongs. Note that `tsc` will *not* catch this — verify with a real bundle (`npx expo export`).

**Mock-data boundary.** Everything the UI shows comes from `src/data/mock.ts`, typed the way the API will eventually return it. Avatars are `pravatar` placeholders. When the backend lands, this file is the seam to cut — swap the mock arrays for API calls and the screens shouldn't need to change.

**Identity model.** There are no ages, distances, interests, or public profiles anywhere in the data model — by design. A person is an email address you've mutually agreed to talk to. Keep it that way.

---

## Roadmap

The mobile client is the front half of the product. The plan (see `docs/verbameet-master-plan.md` for the long version) is to grow it into a real, encrypted communication platform.

### Next: NestJS backend

A **NestJS + TypeScript** API is the immediate next milestone — same language as the client, clean module boundaries, and a straightforward path to real-time.

- **Auth & identity** — email + password sign-in handled directly by the API: users stored in Postgres, JWTs issued by the backend and verified by a Nest guard. Invitations and contact requests on top. Social logins (Google, etc.) come later.
- **Data** — PostgreSQL with raw SQL (no ORM): schema managed as numbered SQL migration files. Tables for users, contacts, conversations, messages, meetings, participants, calls, and activity.
- **Real-time signaling** — a WebSocket gateway (Socket.IO) for presence, chat delivery, typing indicators, and WebRTC negotiation, with Redis backing presence state and enabling multi-instance scale.
- **Chat persistence** — messages stored server-side and broadcast over the gateway, so history survives across devices.

### Then: real calls (WebRTC)

- **1:1 calls** over peer-to-peer WebRTC — the gateway relays SDP/ICE only, with coturn for NAT traversal. Ship this first; it de-risks everything after it.
- **Group calls** via a **mediasoup** SFU (each participant publishes once, the server fans out) — the genuinely hard part, tackled only once 1:1 is solid on two real phones. LiveKit self-hosted is the fallback if mediasoup proves too costly to maintain.
- **In-meeting features** — screen share, participant management, background blur, and live captions.

### Later

- **End-to-end encryption** for real — the UI already promises it; the backend has to earn it.
- **AI, once it's useful** — transcription (Whisper) and meeting summaries (Gemini), gated behind a paid plan.
- **Push, recordings, and billing** — notifications, cloud recordings for paid users, and Stripe subscriptions.
- **Dark mode**, when the design defines it.

---

## Contributing

This is an early-stage project; the codebase moves fast. Before opening a PR:

1. `npx tsc --noEmit` passes.
2. `npm run lint` is clean.
3. The app bundles — `npx expo export --platform ios` exits 0. (Reminder: type-checking alone won't catch a dropped `className`.)

Match the existing patterns — component-per-folder, `Container` for gutters, `Typography` for text, tokens over raw hex. Keep changes surgical: touch what the change needs and nothing else.

---

## License

See [LICENSE](./LICENSE).
