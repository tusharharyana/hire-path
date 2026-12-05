# AI-generated topic content (Big O Notation only)

This feature adds AI-generated learning content for **one topic only: Big O Notation**
(lesson slug `big-o-notation`, under the subject `DSA & Competitive Coding`).
All other topics keep their existing static behavior.

## Architecture and request flow

1. The student opens the topic page, e.g.
   `/hackerrank-preparation/subject/dsa-hr/topic/big-o-notation`.
2. The topic page (`src/app/hackerrank-preparation/subject/[subjectId]/topic/[topicSlug]/page.tsx`)
   checks whether the topic is enabled for AI content (currently only
   `big-o-notation`). For non-enabled topics nothing changes.
3. For enabled topics, the client hook (`src/hooks/use-topic-content.ts`):
   - checks **IndexedDB** first;
   - if no valid cached content exists, calls the backend
     `GET /api/topic-content?subjectId=…&unitId=…&topicSlug=…`;
   - stores the returned content in IndexedDB (with FIFO eviction).
4. The API route (`src/app/api/topic-content/route.ts`) resolves the topic
   identity (only enabled topics are accepted) and calls
   `getOrGenerateTopicContent` in `src/lib/topic-content-store.ts`:
   - if a valid row exists in Neon, it is returned;
   - otherwise a PostgreSQL advisory transaction lock is acquired for the
     topic identity, the row is re-checked (so simultaneous requests produce
     exactly one AI generation), the content is generated via OpenRouter
     (primary model, then configured fallbacks), validated, and saved.
5. The frontend renders the seven sections using the existing lesson
   components (`Section`, `ContentBlocks`, `CodeBlock`). Raw JSON is never
   shown to students.

Only server-side code calls OpenRouter. The API key is never exposed to the
browser.

### Concurrency (simultaneous requests)

- The lock is a PostgreSQL advisory transaction lock:
  `pg_advisory_xact_lock(hashtextextended(...))` inside a transaction that
  sets `lock_timeout = '120s'` (i.e. a waiter waits up to 2 minutes for the
  lock).
- The lock is held for the whole generation, so concurrent requests for the
  same topic wait (up to the lock timeout) and then read the stored row.
- If the lock wait times out, the code rolls back, checks whether another
  request finished, and returns the stored row if available.
- The lock is transaction-scoped, so it is released automatically even if a
  serverless function crashes.

## Content schema (validated before saving)

The AI must return a JSON object with exactly these seven keys:

| Key | Shape |
| --- | --- |
| `introduction` | `{ "title": string, "paragraphs": string[] }` |
| `basicConcepts` | `{ "title": string, "paragraphs": string[] }` |
| `scopeCoreConcepts` | `{ "title": string, "paragraphs": string[] }` |
| `detailedExplanation` | `{ "title": string, "paragraphs": string[] }` |
| `codeExamples` | `{ "title": string, "items": [{ "language": "cpp"\|"java"\|"python", "title": string, "code": string }] }` |
| `outputUnderstanding` | `{ "title": string, "paragraphs": string[] }` |
| `mcqPreparation` | `{ "title": string, "paragraphs": string[] }` |

Validation lives in `src/lib/topic-content-schema.ts`
(`validateTopicContentSections`, `validateTopicLesson`). Invalid JSON or
incomplete sections cause the model attempt to fail (the next fallback model
is tried); nothing invalid is saved.

## Database table

Table: `topic_contents` (created by `db/migrations/001_create_topic_contents.sql`).

| Column | Type | Notes |
| --- | --- | --- |
| `id` | BIGSERIAL | primary key |
| `subject_slug` | TEXT | subject id, e.g. `dsa-hr` |
| `unit_slug` | TEXT | unit id, e.g. `dsa-hr-unit-1` |
| `topic_slug` | TEXT | lesson/topic slug, e.g. `big-o-notation` |
| `content` | JSONB | validated `TopicLesson` (metadata + seven sections) |
| `model` | TEXT | model used for generation |
| `prompt_version` | TEXT | prompt version (`1`) |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

Constraints and indexes:

- unique index `topic_contents_subject_unit_topic_uidx` on
  `(subject_slug, unit_slug, topic_slug)` (topic identity is unique).
- index `topic_contents_topic_slug_idx` on `topic_slug`.

No API keys or credentials are stored.

## Current local configuration (.env)

The `.env` file in the project root currently contains:

```
DATABASE_URL="..."
OPENROUTER_API_KEY="..."
OPENROUTER_MODEL="baidu/ernie-5.5-flash-preview:free"
OPENROUTER_FALLBACK_MODELS="~recursive/flint-latest:free,liquid/lfm-3-1.7b:free"
OPENROUTER_MAX_TOKENS="32000"
```

- `OPENROUTER_MODEL` is the primary model (must be a chat model).
- `OPENROUTER_FALLBACK_MODELS` is a comma-separated list of fallback models.
- `OPENROUTER_MAX_TOKENS` sets the max tokens for a model response.

## Migrations

Migration files live in `db/migrations/`. The runner is `db/migrate.mjs`:

```bash
node --env-file=.env db/migrate.mjs
```

(Or apply the SQL manually with `psql "$DATABASE_URL" -f db/migrations/001_create_topic_contents.sql`.)

## Environment variables

Required:

- `DATABASE_URL` — Neon PostgreSQL connection string.
- `OPENROUTER_API_KEY` — OpenRouter API key (server-side only).
- `OPENROUTER_MODEL` — primary model identifier, e.g. `openai/gpt-4o-mini`.

Optional:

- `OPENROUTER_FALLBACK_MODELS` — comma-separated list of fallback model
  identifiers, tried in order after the primary model. Example:
  `OPENROUTER_FALLBACK_MODELS="model-a,model-b"`.
- `OPENROUTER_TIMEOUT_MS` — request timeout in milliseconds for a single
  model call (default `180000`).
- `OPENROUTER_MAX_TOKENS` — maximum tokens for a model response
  (default `8192`).

The model chain is resolved on every request; no model is hardcoded in the
application code.

## IndexedDB caching and FIFO

- The browser cache is an IndexedDB database (`hirepath-ai-content`) with a
  single object store `topicContents`.
- Each cached topic is stored under the key
  `<subjectId>:<unitId>:<topicSlug>` with `{ key, content, savedAt }`.
- Capacity is configured by the constant
  `AI_CONTENT_CACHE_CAPACITY` in `src/lib/topic-content-idb.ts` (default 50).
- FIFO eviction: when the cache holds more than the capacity, the oldest
  entries (by `savedAt`) are removed, **except** the currently opened topic.
- Removing browser cache entries does not delete Neon content; the next visit
  fetches the centrally stored content again (no new AI generation).

## Files

New:

- `src/lib/topic-content-errors.ts`
- `src/lib/topic-content-schema.ts`
- `src/lib/topic-content-config.ts`
- `src/lib/openrouter-config.ts`
- `src/lib/openrouter-client.ts`
- `src/lib/topic-content-prompt.ts`
- `src/lib/db.ts`
- `src/lib/topic-content-store.ts`
- `src/lib/topic-content-idb.ts`
- `src/hooks/use-topic-content.ts`
- `src/app/api/topic-content/route.ts`
- `db/migrate.mjs`
- `db/migrations/001_create_topic_contents.sql`
- `docs/ai-topic-content.md`

Modified:

- `src/app/hackerrank-preparation/subject/[subjectId]/topic/[topicSlug]/page.tsx`
  (renders AI content for enabled topics; loading/error/retry states; all
  other topic pages unchanged)
- `package.json` / `package-lock.json` (added `pg` and `@types/pg`)

## How to test locally

1. Apply migrations: `node --env-file=.env db/migrate.mjs`.
2. Start the app: `npm run dev`.
3. Open `/hackerrank-preparation/subject/dsa-hr/topic/big-o-notation`:
   - first visit: content is generated via OpenRouter and saved in Neon;
   - the page shows the seven sections.
4. Second visit: content comes from IndexedDB (no AI request).
5. Clear IndexedDB (DevTools → Application → IndexedDB) and reload: content
   comes from Neon (no AI request).
6. Open another topic (e.g. `variable-declarations-and-scopes`): it still
   shows its static content; Big O content never appears there.
7. Concurrent requests: multiple tabs opening the Big O topic at the same
   time should produce only one generation (check Neon for one row).

## Deploying on Vercel

- Set the environment variables in the Vercel project (see above).
- `DATABASE_URL` must point to Neon (the Neon serverless driver/`pg` works).
- No Redis/Upstash is used; deduplication relies on Neon advisory locks.
- Serverless function duration: generation may take a while; the default
  function timeout on Vercel (300s) is the practical limit for a single
  generation.
