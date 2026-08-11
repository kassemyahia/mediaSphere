# MediaSphere

test by kassem
wassaup niggas
adskolifhv;kuadshguk;h'
MediaSphere is a dark, responsive social entertainment tracker for movies, TV series, and games. It combines one canonical media catalog with personal libraries, ratings, reviews, progress, lists, follows, activity, search, and moderated submissions.

## Architecture

The backend uses ASP.NET Core 8 MVC API controllers—there are no Minimal API feature routes. HTTP concerns live in `MediaSphere.WebApi`, contracts and ports in `MediaSphere.Application`, EF Core/security/provider implementations in `MediaSphere.Infrastructure`, and entities/rules in `MediaSphere.Domain`. Controllers accept DTOs, enforce HTTP authorization, and delegate persistence/security concerns. React is the browser view layer.

The database centers on `MediaItem`, with one-to-one subtype records (`Movie`, `Series`, `Game`). Genres and provider identifiers are normalized. Ratings and reviews are independent. Library entries, activities, lists, follows, refresh tokens, submissions, and watched episodes reference the central user/media records. Composite unique indexes enforce the important one-per-user/media and duplicate-prevention rules. Canonical media is deactivated through `IsActive`; moderated reviews use `IsHidden`.

## Included features

- JWT access tokens, rotating hashed refresh tokens, revocation, role claims, password hashing, and rate-limited auth
- Local paginated media search with type, genre, year, rating, and sort filters
- Unified library statuses plus game progress/hours and episode progress entities
- Independent half-star ratings and owned reviews
- Public/private Instagram-style follow model and backend profile privacy checks
- Lists, activities, submissions, normalized external IDs, admin role foundation
- PostgreSQL EF Core model, explicit constraints, initial migration, startup seed
- Swagger with Bearer authentication, ProblemDetails exception handling, CORS, and Serilog
- Typed React/Vite client with responsive dashboard, library, discovery, detail, profile, activity, lists, login/register, mobile navigation, loading-ready TanStack Query API layer
- Multi-stage backend/frontend Docker images and Compose stack

TMDB and RAWG configuration ports are represented by `IMediaProvider` and environment settings. Network provider implementations are intentionally inert when keys are absent; seeded/local catalog behavior does not depend on either service.

## Repository

```text
src/
  MediaSphere.Domain/
  MediaSphere.Application/
  MediaSphere.Infrastructure/
    Persistence/Migrations/
  MediaSphere.WebApi/
    Controllers/
frontend/mediasphere-client/
docker-compose.yml
.env.example
MediaSphere.sln
```

## Requirements

- Docker Desktop / Docker Engine with Compose (recommended), or
- .NET 8 SDK, PostgreSQL 16+, Node.js 20+

## Docker quick start

```bash
cp .env.example .env
# Replace all passwords/secrets in .env
docker compose up --build
```

Open the application at `http://localhost:5173` and Swagger at `http://localhost:5080/swagger`. Stop with `docker compose down`. To also remove local database data, explicitly run `docker compose down -v`.

## Local backend

Start PostgreSQL, then:

```bash
export ConnectionStrings__DefaultConnection='Host=localhost;Port=5432;Database=mediasphere;Username=mediasphere;Password=your-password'
export Jwt__Secret='replace-with-at-least-32-random-characters'
dotnet restore
dotnet ef database update --project src/MediaSphere.Infrastructure --startup-project src/MediaSphere.WebApi
dotnet run --project src/MediaSphere.WebApi
```

The development API defaults to `http://localhost:5080` when launched through Compose. Swagger is enabled only in Development.

## Local frontend

```bash
cd frontend/mediasphere-client
npm install
npm run dev
```

Production verification:

```bash
npm run build
```

Set `VITE_API_URL` only when the API is not available through `/api`; the Vite dev server already proxies `/api` to `http://localhost:5080`.

## Configuration

See `.env.example`. Required production values are PostgreSQL credentials, `ConnectionStrings__DefaultConnection`, `JWT_SECRET`/`Jwt__Secret`, issuer, audience, and administrator credentials. `TMDB_API_KEY` and `RAWG_API_KEY` are optional. Never use the development JWT secret or passwords in a deployed environment.

## Migrations and seed

The checked-in `InitialCreate` migration creates the full schema and indexes. The Web API applies pending migrations at startup, then adds development users, genres, representative media/subtypes, library entries, ratings, and a review if the users table is empty.

Create a later migration with:

```bash
dotnet ef migrations add MeaningfulName --project src/MediaSphere.Infrastructure --startup-project src/MediaSphere.WebApi --output-dir Persistence/Migrations
dotnet ef database update --project src/MediaSphere.Infrastructure --startup-project src/MediaSphere.WebApi
```

## Development accounts

Compose reads `ADMIN_EMAIL`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`. The sample fallback is `admin@mediasphere.local` / `ChangeMe123!` and is development-only. Seeded regular-user credentials are `omar@mediasphere.local` / `MediaSphere123!`. Change or disable these before any public deployment.

## Tests and troubleshooting

Run backend tests with `dotnet test` after adding the solution's test projects, and frontend checks with `npm run build`. If PostgreSQL is not ready, inspect `docker compose logs postgres`; if migrations changed incompatibly during development, recreate only the local Compose volume. A 401 usually means the access token expired; the Axios interceptor rotates it using the refresh token.

## Branding

The working name is isolated in the sidebar/auth brand components, Swagger metadata, configuration, and this documentation, making later replacement straightforward.
