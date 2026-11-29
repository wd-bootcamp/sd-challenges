# Flashcards: Example Solution

The finished Recap Project 8 (tickets 1 to 7, no bonus tickets): a flashcard app with GitHub login and CRUD. An Express 5 + mongoose + Better Auth backend and a React 19 + SWR frontend, as two separate projects in one repository. For coaches, not for students. The task is in the challenge file of the curriculum (`sessions/recap-project-8/challenges-recap-project-8.md` in `sd-curriculum`). Students build their own version from nothing.

## Run it

You need Node.js 22.22 or newer, a MongoDB (a local `mongod` or an Atlas cluster) and a GitHub OAuth App with the callback URL `http://localhost:5173/api/auth/callback/github` (the address of the page: the same OAuth App as in Backend OAuth Basic).

```bash
# Terminal 1: the API on http://localhost:3001
cd backend
cp .env.example .env   # then fill in MONGODB_URI, the GitHub client id and secret, and BETTER_AUTH_SECRET
npm i
npm run dev

# Terminal 2: the app on http://localhost:5173
cd frontend
npm i
npm run dev
```

Run the tests with `npm test` in `backend/` and in `frontend/`. Both end on their own (no watch mode).

## API

All errors have the shape `{ "error": "message" }`. A card is `{ id, question, answer, topic, known }`.

| Route                   | Success                     | Errors              |
| ----------------------- | --------------------------- | ------------------- |
| `GET /api/health`       | `200` `{ "status": "ok" }`  |                     |
| `GET /api/me`           | `200` `{ id, name }`        | `401`               |
| `GET /api/cards`        | `200` the cards of the user | `401`               |
| `POST /api/cards`       | `201` the new card          | `400`, `401`        |
| `PUT /api/cards/:id`    | `200` the updated card      | `400`, `401`, `404` |
| `DELETE /api/cards/:id` | `204`                       | `401`, `404`        |

The login routes are the ones of Better Auth under `/api/auth`.

## What to look at

- `backend/src/auth.ts` and `middleware/auth.ts`: Better Auth with the GitHub provider and the MongoDB adapter. `requireAuth` answers `401` without a session and keeps the user in `response.locals.user`.
- `backend/src/routes/cards.ts`: all card routes are behind `requireAuth`. The owner (`owner`, set from `response.locals.userId`) always comes from the session. Every query has the owner in its filter, so a card of another user is a `404`. `POST` takes `question`, `answer` and `topic` by name, so an `owner` or `known` in the body does not get through.
- `PUT` loads the card, sets all four fields and calls `save()`. That way the schema rules run on the whole card: a missing `question` is a `400` and not "keep the old value". With `findOneAndUpdate` and `runValidators` a missing field is silently skipped.
- `backend/src/middleware/errors.ts`: invalid JSON gives `400`, a card that breaks the schema gives `400`, an id like `abc` (a `CastError` on `_id`) gives `404`, a value of the wrong type (`known: "abc"`) gives `400`.
- `backend/vitest.config.ts`: `app.ts` imports `auth.ts`, which reads environment variables when it loads. The tests set dummy values, so they never need a `.env`, MongoDB or GitHub.
- `backend/src/cards.test.ts`: the three Supertest tests. The session lookup (`auth.api.getSession`) and the model are stubbed with `vi.spyOn`.
- `frontend/vite.config.ts` and `src/api.ts`: Vite forwards `/api` to the backend, and the page calls `/api` on its own address. For the browser, page and API are one address, so the session cookie travels by itself: no CORS and no `credentials`, as taught in Backend OAuth Basic. The port 5173 is fixed (`strictPort`) because the GitHub callback URL uses it. `BETTER_AUTH_URL` is the address of the page for the same reason.
- `frontend/src/App.tsx`: `useSession` for the login state (also the message when the backend cannot be reached), `useSWR` for the list, and `mutate` after every change.
- `frontend/src/components/CardForm.test.tsx`: the form test. `fetch` is stubbed with a `400` answer.

## How it was checked

- `npm run typecheck`, `npm test` and `npm run build` are green in both projects.
- Each of the four tests of tickets 2 to 7 was shown to fail when the code it protects is broken on purpose (owner removed from the filter, `requireAuth` letting everyone pass, `question` not required, the form ignoring the error).
- Run against a local `mongod` (not Atlas): all routes and the error cases with `curl` for two users, also through the Vite proxy on port 5173, and the page in the browser (Playwright): login state, add, error message from the API, edit, "known", delete, loading and empty state, the message when the backend is stopped, a second user who sees none of the cards of the first, and logout.
- **Not checked: the real GitHub login.** The redirect to GitHub (with the right callback URL) was checked, but the round trip with a real OAuth App was not. The session cookies of the test users were created directly with Better Auth. Run the login once with a real OAuth App before you teach.
