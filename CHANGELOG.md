# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.7.1] - 2026-02-03
### Added
- [Marek Kurańda](https://github.com/mjkuranda): `ModelName` enum for Mongoose model names; property model uses it.

## [0.7.0] - 2026-02-03
### Added
- [Marek Kurańda](https://github.com/mjkuranda): GraphQL `getProperties` optional `filters` and `sortOrder` (schema aligned with resolvers).
- [Marek Kurańda](https://github.com/mjkuranda): Health check route `GET /health`.
- [Marek Kurańda](https://github.com/mjkuranda): README expanded with description, prerequisites, env table, and example GraphQL/curl usage.
- [Marek Kurańda](https://github.com/mjkuranda): Server tests: HTTP health and GraphQL getProperties (supertest).
### Changed
- [Marek Kurańda](https://github.com/mjkuranda): Config: PORT/MONGO_PORT parsed as number; WEATHERSTACK_API_ACCESS_KEY required in production.
- [Marek Kurańda](https://github.com/mjkuranda): ApiError and all custom error subclasses: proper Error subclassing (name, prototype) for instanceof and stack.
- [Marek Kurańda](https://github.com/mjkuranda): PropertyService delete test: repository.delete mocked as boolean; assert service return shape.
### Fixed
- [Marek Kurańda](https://github.com/mjkuranda): GraphQL schema/resolver mismatch for getProperties (filters, sortOrder).

## [0.6.0] - 2026-02-03
### Added
- [Marek Kurańda](https://github.com/mjkuranda): DI Container management using `tsyringe`.

## [0.5.0] - 2025-03-10
### Added
- [Marek Kurańda](https://github.com/mjkuranda): Different custom errors to throw different status codes.
- [Marek Kurańda](https://github.com/mjkuranda): `constants` file.

### Fixed
- [Marek Kurańda](https://github.com/mjkuranda): Validation for state and country.
- [Marek Kurańda](https://github.com/mjkuranda): Schema for properties - `zipCode` length equals 5 digits.

## [0.4.0] - 2025-03-08
### Added
- [Marek Kurańda](https://github.com/mjkuranda): GraphQL management and `resolver` and `schema`.
- [Marek Kurańda](https://github.com/mjkuranda): `PropertyService` and all instances of services and repositories.
- [Marek Kurańda](https://github.com/mjkuranda): Connection to the database.
- [Marek Kurańda](https://github.com/mjkuranda): Unit tests for services.

## [0.3.0] - 2025-03-07
### Added
- [Marek Kurańda](https://github.com/mjkuranda): MongoDB integration.
- [Marek Kurańda](https://github.com/mjkuranda): Document-Model-Repository-Schema pattern.

## [0.2.0] - 2025-03-01
### Added
- [Marek Kurańda](https://github.com/mjkuranda): WeatherStack API integration.

## [0.1.0] - 2025-03-01
### Added
- [Marek Kurańda](https://github.com/mjkuranda): `winston` logger.

## [0.0.0] - 2025-03-01
### Added
- [Marek Kurańda](https://github.com/mjkuranda): Basic API version.