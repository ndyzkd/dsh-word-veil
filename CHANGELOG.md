# Changelog

## 1.2.0 (2026-11-28)

- Right-click a veiled word for a quick menu: lower or reset its manual unfamiliarity level, and undo the most recent “I know this” action.
- Display mode buttons now apply immediately (gloss/replace/hover), instead of waiting for the separate save button.
- Wordbook sorting: due date, added time (newest/oldest), mastery (high/low), error risk (high/low), manual unfamiliarity, last reviewed, and alphabetical; the choice is remembered locally.
- Word matching now respects Chinese word boundaries (Intl.Segmenter), so phrases such as `现在先` no longer match the inner `在先` and produce `previously`.
- Gloss annotation is larger, bolder and higher contrast.
- Unified the panel visual system: one token-based surface/rhythm/control language, a branded header, pill tab bar, consistent cards, inputs, buttons, tags, stat tiles, empty states and responsive layout across onboarding, today, wordbook, review and settings.
- Context refinement now defaults on for new settings; if enabled with no provider/model, the panel header and Settings show a red dot + red warning, and no model call is made.
- Sidebar red dot is now a **once-per-natural-day** reminder: it appears on the first DSH use of the day, stays until the Word Veil panel is opened, then stays off for the rest of that day. Pending counts no longer re-light it on the same day.
- Context refinement switch now saves immediately, and provider/model save on blur; explicitly disabling it persists across DSH restarts instead of reverting to the default-on state.
- Added **IELTS (6,294 words)** and **TOEFL (5,992 words)** packs from published headword lists, with ECDICT definitions/phonetics, source attribution and a stricter definition gate. README is now Chinese by default; English moved to `README.en.md`.
- 71 tests.

## 1.1.0 (2026-11-28)

- Vocabulary profile: quick 12-question and accurate 30-question tests, plus manual number/level input; default known threshold 1000.
- Context-aware veil: candidate index, short source senses, reviewed collocation table (`看电影→watch`, `看书→read`, `看医生→see`, `看起来→look`), ambiguity skip instead of guessing.
- Default `gloss` display keeps the Chinese sentence and adds a small English annotation; `replace` and `hover` remain selectable; per-block density cap.
- Manual unfamiliarity: each click on a veiled word adds it to the wordbook and raises `manualUnknown` (cap 5); heat colour deepens to amber/orange/red, and `-1`/reset are available in the wordbook.
- Known-word whitelist: “I know this” sets the existing `excludedFromChat` flag and hides the word from the veil; re-enable from the wordbook.
- Definition quality gate: direct-source/override-only Chinese definitions, `reviewed`/`verified`/`blocked` status, blocked words excluded from veil, vocabulary tests and review; source overrides for core high-risk words.
- Optional context refinement via DSH `ctx.llm`: off by default, candidate-whitelist validation, short sentence only, timeout and local fallback.
- New Host commands `markUnfamiliar` / `setKnown`; persisted `manualUnknown` and `veil` settings; route tests and client tests.
- 67 tests; updated privacy/security/readme/docs for opt-in model use.

## 1.0.0 (2026-11-19)

- Plugin scaffold, MIT license, zh/en metadata, icon, local bundle patch.
- ECDICT pack pipeline: CET-4, CET-6, postgraduate entrance exam; core layers by frequency; audited counts/license.
- Host wordbook as the single source of truth: atomic writes, daily backups, corruption recovery, command queue, idempotency, SRS, mastery, strength/stubbornness, notes, exams.
- Optional local auto-capture from desktop user messages: lookup/short/long routing, code/URL/path cleanup, enabled-pack filtering, daily caps, candidate pool, 3-day park, dismissal.
- Left sidebar entry and main panel: onboarding, today, wordbook (search/detail/note/speech/delete), review (en→cn and cn→en with hints, one in-round retry), re-check scopes, settings, diagnostics, badge.
- Pending dot state machine: due/new, acted today, opened today, disabled.
- Import of existing progress, JSON/Markdown export, free-form notes.
- Master on/off switch: onboarding uses a switch instead of “开始使用”; off keeps data and disables auto-capture/reminders/badge; header exposes the same switch.
- Conversation veil: while enabled, exam words in settled assistant replies are displayed in English with a hover/focus card for Chinese, POS, phonetic and mastery state; code, links, commands and paths are skipped, and turning the switch off restores the original text. The session log keeps the original Chinese.
- Conversation header adds a per-conversation veil switch at the end of the native header-actions row (`order: 100`, after background jobs), live today/due/next-exam text, and error-heat colors driven by error rate, attempts and lapses.
- Word heat now uses a researched semantic palette: warm red/orange reserved for errors, amber for needs-work, teal for newly collected, blue for stable, green for mastered, gray for not collected. Light/dark variants are chosen separately via `light-dark()` and word-color text pairs meet ≥ 4.5:1 contrast; bold weight plus tooltip/aria text keep the signal readable for color-vision deficiency.
- Switch contrast: the track now has explicit gray/blue fills, and the white thumb gets a dark rim plus layered shadow (following Ant Design's handle-shadow recipe); verified in dark and light fixtures. DSH's dark theme maps `--dsw-alias-brand-primary` to white, so the switch no longer uses that token for its checked fill.
- Veil scanning is cached per pack set and scheduled before paint; switching conversations no longer shows a Chinese-to-English flash.
- Direct exam switch in the header (Primary/KET/PET/Gaokao/CET-4/CET-6/postgraduate); advanced multi-pack selection remains in Settings.
- Verified pack membership from sourced syllabus headwords: Primary 1,230; KET 1,698; PET 2,223; Gaokao 3,404; CET-4 4,535; CET-6 5,684; postgraduate 5,385; ECDICT supplies phonetics/POS/Chinese meanings; missing 0.
- Full JSON backup restore, inbox backup recovery, review daily cap enforcement, dismiss-vs-candidate fix, command inbox rollback, strict loopback/Host checks, malformed pack-id 400.
- Stubbornness now uses recent wrong-streak/ratio and only treats lifetime lapses as a signal while the last grade is still wrong, so long-term mastery is reachable.
- Static checks, 54 tests, real local Host route integration test, conversation-veil pure-index/heat/meta test, fixture checks for switch/off/onboarding.
- Initial public source release.
