# Sustainable Aviation Fuel Office

## One-sentence benefit

Helps airports and fuel suppliers check sustainable aviation fuel deliveries in one shared workspace.

## Live demo

[Watch the product demo](docs/demo.webm)

## Screenshots

![Sustainable aviation fuel workspace](docs/screenshot.png)

## Main features

- See fuel compliance cases and responsible teams.
- Search by airport, supplier, team or stage.
- Add a new fuel delivery review.
- Move evidence from draft to review and approval.
- Find urgent cases quickly.

## Technology used

React runs the screens and Spring Boot runs the shared service. The project uses TypeScript and Java.

## Installation instructions

Install Java 21, Maven and Node.js. Run `cd backend && mvn spring-boot:run` in one terminal. Run `npm ci && npm run dev` in another.

## Commercial licensing/contact

For commercial use or collaboration, contact Amitesh2022 through the GitHub profile.

## Business problem and users

Airports and fuel suppliers must track sustainable aviation fuel shares and supporting evidence. This product helps airport sustainability teams, fuel suppliers and reviewers coordinate each delivery.

## Key workflows

Review fuel deliveries, search for an airport or supplier, add a case, assign an owner and follow the evidence to approval.

## React highlights

React provides separate pages, forms, fast search and live updates. Automated checks protect the main user journey.

## Java backend highlights

The Java service lists, searches, creates and updates fuel cases. It checks incoming information, returns clear errors and provides a health check.

## Architecture and state flow

The browser sends fuel information to the Java service. The service checks and saves it, then returns the latest list to the screen.

## Accessibility and responsive behaviour

The product uses readable labels, keyboard-friendly controls, clear status text and layouts that adapt to smaller screens.

## Verification commands

`npm test`, `npm run lint`, `npm run build`, and `cd backend && mvn test package`.

## Project structure

`src` contains the React product, `backend` contains the Java service, and `docs` contains the screenshot and demo.

## Tradeoffs

Example records are kept in memory. A live product would connect to airport, supplier and Union reporting systems.

## Roadmap

Add supplier evidence, airport targets, fuel certificates, reminders, secure sign-in and multilingual reports.
