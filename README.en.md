# 词纱 · Word Veil

> A display-layer word veil for DeepSeek Harness. Exam words in assistant replies are shown in English while the original Chinese stays in the session; a wordbook and spaced review live beside it.

**Status:** `v1.2.0` preview, `v1.0.0` first public release. Desktop DSH only. No telemetry. The local veil never makes network requests. Context refinement is on by default, but it stays inert until a provider and model are configured; then it uses only the configured DSH model.

**Language:** 中文 README: [`README.md`](README.md).

## What it does

- **Word veil:** with the master switch on, selected exam words in settled assistant replies get a light English gloss while the Chinese sentence stays readable. Dotted underline, hover/focus card and click-to-collect work as before; `replace` and `hover` modes are also available. Code, paths, commands and links are left alone.
- **Vocabulary profile:** a quick 12-question test, a more accurate 30-question test, or a manual estimate. Words below the estimated known threshold are not annotated, so `look` and other basic words stay out of the veil by default.
- **Context-aware choice:** a local candidate index uses verified short senses and a small reviewed collocation table (`看电影` → watch, `看书` → read, `看医生` → see); ambiguous cases are skipped rather than guessed. Context refinement is on by default but requires a provider/model; when configured, it may ask the DSH model to choose only from the supplied candidates. Until then the header shows a red configuration warning and no model is called.
- **Manual unfamiliarity and known words:** clicking a veiled word adds it to the wordbook and raises its manual unfamiliarity level (+1 per click). Repeated clicks deepen the colour from amber to orange to red. Right-click a word for a quick menu to lower/reset that level or undo the last “I know this” action. “I know this” hides the word from the veil permanently until re-enabled in the wordbook.
- **Per-conversation switch:** a temporary switch in the conversation header follows the master switch by default. It can show the veil in one conversation without turning on collection, review or the pending badge.
- **Exam packs:** Primary (PEP + Join In), KET, PET, Gaokao, CET-4, CET-6, the postgraduate entrance exam, **IELTS** (6,294 words) and **TOEFL** (5,992 words). All packs use ECDICT for phonetics, POS and Chinese meanings; membership is kept as sourced headword lists.
- **Word heat:** error rate, recent wrong streaks, lapses, retry quality and manual unfamiliarity drive seven semantic bands. Warm colours are reserved for weak words; cool colours show progress. The legend, hover card and `aria-label` also carry the state as text.
- **Wordbook sorting:** sort by due date, date added (newest/oldest), mastery (high/low), error risk (high/low), manual unfamiliarity, last reviewed, or alphabetically. The choice is remembered locally.
- **Review:** recognition and production questions, light/standard/sprint/custom daily limits, a 60-day long-term interval cap, notes, JSON/Markdown export, local backups and corruption recovery.
- **Local by design:** wordbook data lives under `~/.dsh/plugins-data/dsh-word-veil/`. Auto-capture is off by default and only runs on this machine.

## Sources and accuracy

The IELTS and TOEFL packs are sourced headword lists, not official ETS/Cambridge vocabulary lists:

| Pack | Headword sources | Words | Core |
|---|---|---:|---:|
| IELTS | 新东方《雅思词汇 7000》 companion headwords ∪ IELTS 3T | 6,294 | 1,800 |
| TOEFL | 张红岩《托福词汇 词以类记》 headwords ∪ TOEFL 3T | 5,992 | 1,800 |

- 25 IELTS and 3 TOEFL headwords with no usable single-word ECDICT row were removed rather than given an improvised gloss.
- The build gate requires a Chinese meaning for every word and at least 85% phonetic / 90% POS coverage.
- High-risk common words such as `sustainable`, `biodiversity`, `sediment` and `acclimatise` have manually reviewed overrides in `packs/definitions.json`.
- Course/count references: [IELTS 6600](https://www.bilibili.com/video/av116645439735793), [IELTS 9000](https://www.bilibili.com/video/av824355832), [TOEFL 词以类记](https://www.bilibili.com/video/av427161963). These are independent references, not data sources.
- Full provenance, counts and SHA-256: [`data/verified/README.md`](data/verified/README.md) and [`docs/DATA.md`](docs/DATA.md).
- This project is not affiliated with Cambridge, ETS or any exam authority; core tiers are frequency-filled, not official exam orders.

## Install

### Install directly in DSH (GitHub)

In **Plugins → Add plugin**, paste:

```text
https://github.com/ndyzkd/dsh-word-veil
```

If this network only reaches GitHub over SSH/443, use:

```text
git+ssh://git@github.com/ndyzkd/dsh-word-veil.git
```

DSH treats it as a Git install source, reads the repository's `package.json` and `dsh.bundle`, then installs and enables the bundle. Restart DSH once so the client module is picked up.

If the installer reports `connection to github.com timed out`, use the mirrored tarball instead (it skips the Git host probe):

```text
https://ghfast.top/https://raw.githubusercontent.com/ndyzkd/dsh-word-veil/main/dist/dsh-word-veil-1.2.0.tgz
```

### From the GitHub source (manual clone)

1. Clone the repository:

   ```bash
   git clone https://github.com/ndyzkd/dsh-word-veil.git
   ```

2. In DSH open **Plugins > Add plugin** and select the cloned directory.
3. **Fully quit and reopen DSH.** Client modules are scanned at startup; a page refresh alone is not enough.
4. Open **词纱** from the sidebar and complete the first-run setup.

### From npm (once `dsh-word-veil@1.2.0` is published)

Install the package `dsh-word-veil` through DSH's plugin manager, then fully restart DSH. Until the package is actually published, use the source install above; do not treat this README as a promise that the npm version already exists.

## Requirements

- Desktop DeepSeek Harness `0.2.2-rc.3` or a compatible release.
- No runtime dependencies beyond the React supplied by DSH.
- Node.js 20+ only for building and testing the source.

## Privacy

- No telemetry, analytics or remote API calls in the default configuration.
- **Context refinement:** enabled by default, but **no model is called until both provider and model are filled in**. Once configured, only the current sentence, the Chinese term and the candidate English words are sent to the DSH model; the full conversation, wordbook, exam dates and file paths are not sent. This consumes model tokens.
- Auto-capture is opt-in; it reads local session messages and stores only words plus a short context fragment, never a full message.
- Wordbook, inbox and backups stay in the local DSH data directory.
- The Host routes listen on loopback and reject non-loopback requests.
- Do not put personal paths, API keys, exam dates or wordbook exports in issues, screenshots or pull requests.

## Data and license

- **Code:** MIT. See [`LICENSE`](LICENSE) and [`NOTICE.md`](NOTICE.md).
- **Exam packs:** ECDICT (MIT) supplies phonetics, POS and Chinese meanings. Membership lists are derived from public wordlists and companion headword lists (IELTS/TOEFL included); their redistribution terms are not established by this project. See [`docs/DATA.md`](docs/DATA.md) and [`data/verified/README.md`](data/verified/README.md) before redistributing the pack data.
- For a maximally conservative deployment, publish the code and build packs locally from sources you have the right to use.
- Core tiers are filled by ECDICT frequency; they are not official syllabus orders, and this project is not affiliated with Cambridge, any Chinese exam authority, or DeepSeek.

## Development

```powershell
node tools/fetch-wordbank.mjs   # one-time build-time ECDICT download (~66 MB)
node tools/build-packs.mjs      # packs/*.json + index + report
node tools/build-client.mjs     # lib/client.js
node tools/check.mjs            # static + generated-bundle checks
npm test                        # Node test suite
```

The repository does not contain user data, local paths, screenshots from a personal machine or build caches.

## Limitations

- The veil is word/term-level, not full-passage translation.
- Only words present in an enabled pack are annotated.
- Context selection is deliberately conservative: when local evidence is ambiguous and refinement is off, the word stays Chinese.
- Definitions that fail the structural/source gate (`blocked`) are not used by the veil, vocabulary test or review; they remain visible in the wordbook with a review warning.
- Streaming text is left alone until the reply settles.
- Copying a selection that contains veiled words copies the visible rendering; turn the veil off if you need clean source text.
- The code is a display-layer adapter over DSH Chat's assistant rows; a large Chat DOM change may require an adapter update.

## Links

- [Detailed behavior and design](docs/DETAIL.md)
- [Pack format](docs/PACKS.md)
- [Data sources and counts](docs/DATA.md)
- [Security and privacy policy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
