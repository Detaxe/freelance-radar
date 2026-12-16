# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Drizzle ORM, PostgreSQL through DATABASE_URL (Neon Free), Vercel Hobby. Chosen by the project brief.

## Users

One developer using the app as a personal desk to find website, store, and web-application orders. A later SaaS is allowed by the schema, but version one is single-user. Inferred from the brief: the interface language is Russian.

## Product Purpose

Freelance Radar collects potential client orders for web development and ranks them against one profile. Success for this phase is a working desk that shows orders, sources, profile, and rules, and tells the truth about whether PostgreSQL is connected.

## Positioning

The mechanism is a personal relevance desk: each order keeps a score and a written reason tied to the user's specialization, stack, and preferred order types. Collection is not part of this phase.

## Operating Context

The person reviews a feed, opens an order, sets a status, and edits a profile and a search rule. Monitoring settings are stored for a later collector. The collector, Playwright, and RSS parsing are not implemented.

## Capabilities and Constraints

Confirmed: dashboard, opportunities, sources, profile, settings, domain types, Drizzle schema, demo data when DATABASE_URL is absent, failed writes when the database is absent, no silent fallback to demo data when a configured database fails.

Constraints from the brief: no paid services, no external AI APIs, no paid search APIs, no required SaaS, no local neural nets, no paid proxies. Own server functions are allowed.

Undecided: the real Neon connection string. It is not invented.

## Brand Commitments

Name: Freelance Radar. Dark-first, graphite surfaces, hairline borders, restrained accents, compact type, no neon, no decorative gradients, no empty marketing hero.

## Evidence on Hand

No live orders, sources, or profile. The screens use clearly labeled synthetic records. No testimonials, prices of the product, or client names.

## Product Principles

- Show whether the data is real before asking for a decision.
- A save that did not reach PostgreSQL is an error.
- The order and its score reason are the subject, not a row of metrics.
- Version one stays a single-user desk.
- Do not start collection until the desk and schema are in place.

## Accessibility & Inclusion

No separate standard was named. The interface keeps text contrast, visible focus, labels, and a 44px control height because the desk is used with keyboard and touch.
