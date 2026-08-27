# ADR 001: Static Data Source

## Status

Accepted

## Context

car.data is a lightweight vehicle marketplace prototype. We need to decide how to source vehicle listing data during initial development.

## Decision

Use a static TypeScript module (`data/cars.ts`) as the single source of truth for vehicle data.

## Rationale

- **Simplicity**: No API, no database, no auth — just import and go
- **Speed**: Zero network latency, instant filtering/sorting
- **Type safety**: TypeScript interface enforced at compile time
- **Focus**: Lets us nail UX/UI before worrying about backend concerns

## Consequences

- ✅ Fast iteration on frontend features
- ✅ Easy to seed test data
- ✅ No infrastructure costs
- ❌ Data can't be updated without a code change
- ❌ Not suitable for multi-user or real-time scenarios

## Future Migration

When ready for dynamic inventory:
1. Add `server/api/` routes backed by a database
2. Replace static imports with `useFetch()` calls
3. Keep the `Car` interface as the shared contract
