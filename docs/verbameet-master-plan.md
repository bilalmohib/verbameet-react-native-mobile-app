# Verbameet — Master Build Plan

**Stack (locked):** React Native (mobile) · NestJS (backend, mandatory) · PostgreSQL · Clerk (auth) · raw react-native-webrtc + mediasoup (SFU) + coturn (TURN) · Redis · Whisper/Gemini (AI, phase 2)

**MVP goal:** 1:1 AND group meetings (up to ~8), with join-by-link, audio/video, chat, and screen share. AI transcription/summaries come right after.

---

## 1. Architecture at a glance

```
 ┌────────────────────┐         REST (HTTPS)          ┌─────────────────────────┐
 │  React Native App  │  ───────────────────────────▶ │   NestJS API (REST)     │
 │  (iOS + Android)   │                                │  auth, rooms, users,    │
 │                    │  ◀── WebSocket (signaling) ──▶ │  chat persistence       │
 │  react-native-     │                                └───────────┬─────────────┘
 │  webrtc            │                                            │
 └─────────┬──────────┘                                   ┌────────▼─────────┐
           │  media (RTP/DTLS-SRTP)                        │   PostgreSQL     │
           │                                               └──────────────────┘
           │                        ┌──────────────────┐   ┌──────────────────┐
           ├──────────────────────▶ │  mediasoup SFU   │   │   Redis          │
           │  (group calls)         │  (Node worker)   │   │  room/presence   │
           │                        └──────────────────┘   │  state, pub/sub  │
           │                        ┌──────────────────┐   └──────────────────┘
           └──────────────────────▶ │  coturn (TURN)   │   ┌──────────────────┐
              (NAT traversal)       └──────────────────┘   │  Clerk (auth)    │
                                                           └──────────────────┘
```

**Two media paths, one signaling server:**
- **1:1 call →** direct peer-to-peer WebRTC. NestJS only relays signaling (SDP/ICE). coturn used only when P2P fails behind strict NATs. Cheap.
- **Group call (3+) →** every participant sends one stream up to the **mediasoup SFU**, which forwards it to others. Avoids the mesh explosion of P2P group calls. This is the hard, must-get-right piece.

---

## 2. Backend — NestJS module layout

```
src/
  auth/            # Clerk JWT verification guard, current-user decorator
  users/           # profile sync from Clerk webhook, user CRUD
  rooms/           # create/join/end meetings, invite links, participants
  signaling/       # WebSocket gateway (Socket.IO) — SDP, ICE, room events
  sfu/             # mediasoup worker mgmt, routers, transports, producers/consumers
  chat/            # in-meeting messages (persist to Postgres, broadcast via WS)
  recordings/      # (phase 2) trigger/store recordings
  transcription/   # (phase 2) Whisper/Gemini pipeline + summaries
  billing/         # (phase 2) Stripe subscriptions, plan gating
  common/          # guards, interceptors, config, Redis provider
```

Key choices:
- **Signaling = NestJS WebSocket Gateway (Socket.IO adapter).** One gateway handles join/leave, chat, and WebRTC negotiation messages.
- **mediasoup runs inside the NestJS process (or a sidecar Node worker).** Use `@nestjs/websockets` for signaling and the `mediasoup` npm package for the SFU. Scale later by pinning mediasoup workers to CPU cores.
- **Redis** holds live room/presence state and is the Socket.IO adapter for multi-instance scaling.
- **Clerk** issues JWTs; NestJS verifies them with a guard. A Clerk webhook syncs users into Postgres on sign-up.

---

## 3. Data model (PostgreSQL)

```
users            id, clerk_user_id, email, name, avatar_url, plan, created_at
rooms            id, host_id → users, title, invite_code (unique), status
                 (scheduled|live|ended), scheduled_for, started_at, ended_at
participants     id, room_id → rooms, user_id → users (nullable for guests),
                 display_name, role (host|guest), joined_at, left_at
messages         id, room_id → rooms, sender_id, body, created_at
recordings       id, room_id, storage_url, duration_s, created_at   (phase 2)
transcripts      id, room_id, text, summary, created_at             (phase 2)
subscriptions    id, user_id, stripe_customer_id, plan, status,
                 current_period_end                                 (phase 2)
```

Use Prisma or TypeORM with NestJS — Prisma recommended for clean migrations.

---

## 4. Mobile app — React Native structure

```
src/
  navigation/      # stack + tab navigators (React Navigation)
  screens/
    Auth/          # Clerk sign-in/up (expo/clerk-react-native or @clerk/clerk-expo)
    Home/          # start instant meeting, join by code, meeting history
    Lobby/         # camera/mic preview + permissions before joining
    Meeting/       # the call screen — video grid, controls, chat drawer
  webrtc/          # RTCPeerConnection setup, mediasoup-client device/transport
  signaling/       # Socket.IO client, event handlers
  state/           # Zustand store (participants, streams, mute/camera state)
  components/       # VideoTile, ControlBar, ChatPanel, ParticipantList
  api/             # REST client (rooms, history) with Clerk token
```

Key libraries:
- `react-native-webrtc` — the WebRTC engine.
- `mediasoup-client` — client side of the SFU for group calls.
- `socket.io-client` — signaling.
- `@clerk/clerk-expo` — auth (works if you go Expo dev-client; bare RN also fine).
- `zustand` — call state. `react-navigation` — routing.

> **Expo note:** `react-native-webrtc` needs native code, so use an **Expo dev client / prebuild** (not Expo Go) or a bare React Native app. Bare RN gives you the least friction with WebRTC + mediasoup.

---

## 5. WebRTC signaling flow (the core loop)

**1:1 (P2P):**
1. Both clients join the room over Socket.IO.
2. Caller creates `RTCPeerConnection`, adds local tracks, creates an **offer**, sends SDP via signaling.
3. Callee sets remote desc, creates **answer**, sends back.
4. Both exchange **ICE candidates** as they gather. coturn provides relay candidates if direct fails.
5. Media flows peer-to-peer.

**Group (mediasoup SFU):**
1. Client joins room → server creates/reuses a mediasoup **Router** for that room.
2. Server sends **RTP capabilities**; client loads a mediasoup `Device`.
3. Client creates a **send Transport**, produces its audio+video (uploads once).
4. For each other participant, client creates a **recv Transport** and **consumes** their producers.
5. New joiner → server tells everyone to consume the new producers; leaver → close their producers.

This produce/consume dance is where most of the build time goes. Get 1:1 working first, then reuse the same signaling gateway for the SFU path.

---

## 6. Phased roadmap

**Phase 0 — Foundations (week 1)**
- NestJS scaffold, Postgres + Prisma, Clerk auth guard + webhook, users/rooms modules, REST for create/join room + invite codes.
- RN app scaffold (bare), Clerk sign-in, Home screen, join-by-code calling the API.

**Phase 1 — 1:1 calls (weeks 2–3)**
- Socket.IO signaling gateway. coturn deployed.
- P2P `RTCPeerConnection`, Lobby (permissions + preview), Meeting screen with 2 video tiles, mute/camera/hang-up controls.
- ✅ Milestone: two phones have a real call.

**Phase 2 — Group calls (weeks 4–6) — the hard part**
- mediasoup workers/routers in NestJS. Send/recv transports, produce/consume.
- Dynamic video grid, participant list, join/leave handling, in-meeting chat (persisted).
- Screen share.
- ✅ Milestone: 4–6 people in one stable call.
- 🚧 **Checkpoint:** if group calls are eating too long or unstable, swap the SFU for **LiveKit self-hosted** (keeps your NestJS backend and RN front end; only the media layer changes). Decide by end of week 5.

**Phase 3 — Polish + AI (weeks 7–9)**
- Meeting history dashboard, reconnection handling, network-quality indicators.
- Transcription: pipe audio to **Whisper** (self-host to save cost) → store transcript → **Gemini** for summaries. Gate behind a paid plan.

**Phase 4 — Monetize + launch (weeks 10–12)**
- Stripe subscriptions in NestJS, plan gating (free 1:1 + basic group; paid = recordings, transcripts, AI summaries).
- Recordings to S3/Mega for paid users.
- ProductHunt / IndieHackers launch, referral extension, YouTube demo.

---

## 7. Cost model (early stage)

| Item | Approach | Rough cost |
|---|---|---|
| API + SFU + TURN servers | 1–2 VPS (Hetzner/DigitalOcean, CPU-optimized for mediasoup) | $20–60/mo |
| PostgreSQL | Managed (Supabase/Neon free tier → paid) | $0–25/mo |
| Redis | Managed free tier or on the VPS | $0–10/mo |
| Clerk | Free tier (up to ~10k MAU) | $0 early |
| TURN bandwidth | coturn on your VPS | included until heavy |
| AI transcription | Self-hosted Whisper on a GPU box only when needed | pay-as-you-go |
| Storage (recordings) | S3/Mega, paid-users only, auto-delete old files | usage-based |

Keep TURN + SFU on CPU-optimized instances — media relaying is CPU-bound, not RAM-bound.

---

## 8. Honest risks

1. **Group WebRTC is genuinely hard solo.** mediasoup has a steep learning curve. The Phase 2 checkpoint (fall back to LiveKit self-hosted) is your insurance — take it without ego if you're stuck.
2. **Mobile NAT traversal.** Cellular networks often force TURN relay; budget coturn bandwidth and test on real 4G, not just wifi.
3. **Battery/thermal on mobile video.** Limit resolution/framerate on group calls; consume only visible tiles.
4. **Recording is expensive.** Server-side recording of an SFU needs an extra pipeline (or a headless client). Defer to paid-only, phase 4.
5. **App Store review.** Camera/mic permission strings and a working demo account are required — prep these before submission.
```
```
```

---

## 9. BUILD PROMPT — paste this into Claude Code / Cursor to scaffold

> Build the **Verbameet** backend, a video-meeting app. Use **NestJS + TypeScript** with **PostgreSQL via Prisma**, **Clerk** for authentication, **Socket.IO** for signaling, **Redis** for room/presence state, and **mediasoup** as the SFU for group calls.
>
> Scaffold these modules: `auth` (Clerk JWT verification guard + `@CurrentUser` decorator + a Clerk webhook controller that upserts users into Postgres), `users`, `rooms` (create/join/end meetings, unique invite codes, list a user's meeting history), `signaling` (a WebSocket gateway handling `join-room`, `leave-room`, `offer`, `answer`, `ice-candidate`, and chat `message` events, using the Redis Socket.IO adapter), `sfu` (mediasoup worker/router lifecycle, create WebRTC transports, produce/consume audio+video), and `chat` (persist messages to Postgres and broadcast over the gateway).
>
> Implement the Prisma schema for: users, rooms, participants, messages (add empty stubs for recordings, transcripts, subscriptions). Provide a `docker-compose.yml` with Postgres, Redis, and coturn. Include a `.env.example`. Write REST endpoints for room create/join/history and health. Add clear TODOs where mediasoup produce/consume logic connects to the signaling events.
>
> Start with the module scaffolding, Prisma schema, Clerk auth guard, and the rooms REST API. Then implement the signaling gateway for **1:1 peer-to-peer** calls (relay SDP/ICE only). Only after that, add the mediasoup SFU path for **group** calls. Keep 1:1 (P2P) and group (SFU) as clearly separated code paths. Write it production-minded: DTO validation, error handling, and typed events.

For the **mobile app**, a second prompt:

> Build the **Verbameet** mobile client in **bare React Native + TypeScript**. Use `react-native-webrtc`, `mediasoup-client`, `socket.io-client`, `@clerk/clerk-expo`, `zustand`, and `react-navigation`. Screens: Auth (Clerk sign-in), Home (start instant meeting / join by code / meeting history), Lobby (camera + mic permission and preview), and Meeting (video grid, mute/camera/screen-share/hang-up controls, and a chat drawer). Wire the signaling client to the NestJS gateway. Implement the **1:1 P2P** RTCPeerConnection flow first (offer/answer/ICE), then the **mediasoup group** produce/consume flow reusing the same socket. Manage participant streams and mute/camera state in a zustand store. Handle iOS/Android camera + mic permissions and reconnection.

---

*Recommendation: build and verify Phase 1 (1:1) end-to-end on two real phones before writing a line of group-call code. It de-risks everything downstream.*
