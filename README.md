# 3D Printing & Digital Manufacturing

**A digital manufacturing initiative by [ALT IN ONE](https://github.com/ALT-IN-ONE).**

Building a bridge between digital designs and physical products through 3D printing, product prototyping, and intelligent manufacturing technologies.

---

## Overview

**3D Printing & Digital Manufacturing** is a project by ALT IN ONE focused on making custom manufacturing and rapid prototyping more accessible through modern 3D printing technologies and software solutions.

The initiative aims to provide individuals, students, engineers, startups, and businesses with services that transform digital designs and ideas into physical products.

Beyond traditional 3D printing, the long-term vision is to develop an integrated digital manufacturing platform that connects customers, design workflows, manufacturing operations, and intelligent technologies.

## Vision

To establish a technology-driven digital manufacturing service that simplifies the journey from an idea or digital design to a finished physical product.

## Planned Services

The initial service offering is expected to focus on the following areas:

### 1. Custom 3D Printing
- Printing customer-provided 3D models.
- Custom-designed products and components.
- Functional and replacement parts.
- Customized accessories, gifts, and merchandise.

### 2. 3D Design & Product Development
- 3D modeling and CAD design.
- Converting sketches and concepts into 3D models.
- Product design and prototyping.
- Design modifications and printability improvements.

### 3. Rapid Prototyping
- Functional prototypes for engineering projects.
- Product concept validation.
- Enclosures and components for electronics and IoT devices.
- Prototypes for academic and research projects.

### 4. Small-Batch Manufacturing
- Low-volume production of customized products.
- Repeated production of customer-specific components.
- Small-scale manufacturing for businesses and startups.

## Platform Development

A dedicated digital platform is planned to support customers and internal manufacturing operations.

The platform will progressively introduce the following capabilities:

| Capability | Description |
|---|---|
| Online Service Portal | Explore services and submit manufacturing requests. |
| 3D Model Uploads | Upload 3D models, drawings, and design references. |
| Quotation Management | Review project requirements and provide pricing estimates. |
| Order Management | Track requests, quotations, approvals, and orders. |
| Production Management | Manage print jobs, printers, materials, and production progress. |
| Customer Dashboard | Access order history, quotations, and order updates. |
| AI-Assisted 3D Design | Explore converting sketches and design references into 3D models. |
| Printer Integration | Progressively integrate supported 3D printers with the platform. |

*These are planned capabilities, not a representation of currently implemented features.*

## Manufacturing Workflow

The intended manufacturing process follows these general stages:

1. **Request Submission** – Customers submit a design, sketch, or manufacturing requirement.
2. **Design Evaluation** – Review the model, dimensions, materials, and manufacturing feasibility.
3. **Quotation** – Estimate production costs and provide a quotation.
4. **Customer Approval** – Confirm the design, quotation, and order requirements.
5. **Preparation** – Prepare the 3D model and configure slicing parameters.
6. **Production** – Generate printer instructions and manufacture the physical product.
7. **Quality Inspection** – Inspect dimensions, appearance, and print quality.
8. **Finishing & Delivery** – Complete any required finishing, packaging, and delivery.

## Technology Direction

The project will combine technologies from several areas:

- **3D Printing:** FDM and other suitable additive manufacturing technologies.
- **3D Modeling:** CAD tools and 3D modeling software.
- **Software Engineering:** Web applications, APIs, and database systems.
- **Automation:** Printer monitoring and production workflow integration.
- **Artificial Intelligence:** AI-assisted 3D generation, design support, and manufacturing workflows.
- **Cloud Technologies:** File management, application hosting, and digital infrastructure.

Specific technologies and integrations will be selected as the project requirements evolve.

## Development Roadmap

### Phase 1 – Business & Platform Foundation
- Research the 3D printing market and customer requirements.
- Identify suitable printers, materials, and manufacturing capabilities.
- Establish initial services and pricing strategies.
- Develop the customer-facing website.
- Implement file uploads and manufacturing request management.
- Establish manual quotation and production workflows.

### Phase 2 – Digital Manufacturing Management
- Develop an internal administration dashboard.
- Implement quotation, order, and production management.
- Introduce printer and material inventory management.
- Improve production tracking and quality control.
- Integrate supported 3D printers where practical.

### Phase 3 – AI-Assisted Design & Manufacturing
- Explore sketch-to-3D model generation.
- Integrate AI-assisted 3D modeling capabilities.
- Introduce automated model validation and printability checks.
- Explore intelligent quotation and manufacturing assistance.

### Phase 4 – Expansion & Automation
- Expand product and manufacturing capabilities.
- Improve production scheduling and automation.
- Introduce additional manufacturing technologies where viable.
- Explore opportunities for broader digital manufacturing services.

## Project Status

<sub>Early-stage project — business validation, planning, and platform development.</sub>

The project is being developed incrementally, with an initial focus on establishing practical manufacturing services and a reliable digital platform before introducing advanced automation and AI capabilities.

## Contributing

Before starting development, read the [Developer Contribution Guidelines](CONTRIBUTING.md) for the required branch and pull request workflow.

## Local development

Use Node.js 24, Corepack, Docker with Compose, and the pinned pnpm version in `package.json`. From a fresh clone:

```bash
corepack enable
cp .env.example .env
# Set new local-only passwords in .env and update DATABASE_URL to match.
pnpm install --frozen-lockfile
pnpm dev
```

On PowerShell, copy the environment template with `Copy-Item .env.example .env`. You can run installation and startup as `corepack pnpm install --frozen-lockfile` and `corepack pnpm dev` without a global pnpm shim. The development launcher creates an ignored `.corepack-bin` directory and adds its pnpm shim to the child processes' `PATH`, so Turbo can launch workspace scripts. For other Turbo commands in a shell without pnpm on `PATH`, run `$env:PATH="$(Resolve-Path .corepack-bin);$env:PATH"` after the first startup.

`pnpm dev` starts local PostgreSQL, an S3 test service and a mail catcher, then builds shared packages before starting the web and API development servers. The public area is at `http://127.0.0.1:3000`, with customer and staff layout shells at `/customer` and `/staff`. The API health endpoint is `http://127.0.0.1:4000/health`. The S3 endpoint is `http://127.0.0.1:9090` with a `local-designs` bucket; the mail catcher is at `http://127.0.0.1:8025`. Run `docker compose down` when finished; omit `-v` to keep local data.

Before a pull request, run `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm audit --audit-level=high`. CI repeats these checks for pull requests to `dev` and `main`. Both branches require one approving review and the passing `verify` check; `main` also requires `check-source-branch`. See the [Phase 02 acceptance record](<docs/planning/ALT IN ONE – 3D Printing Platform - Implementation Plan.md#phase-02--monorepo-local-environment-and-ci>) for evidence and closeout status.

The shared UI and API contracts packages rebuild automatically while `pnpm dev` runs. Tailwind scans the shared UI source so its utility classes are included. Text files use LF line endings through `.gitattributes`; Windows batch files use CRLF. Run the formatter if your editor saves code with different line endings.

Phase 02 tests use Node's built-in test runner and `fetch` to check API configuration and the running health endpoint. No business workflows are implemented yet. Requirement status and implementation/test evidence are maintained in [Appendix A of the implementation plan](<docs/planning/ALT IN ONE – 3D Printing Platform - Implementation Plan.md#appendix-a--requirement-coverage>).

The Phase 02 API health check confirms the process is running; database-backed readiness and staging deployment are Phase 03 work. The customer and staff routes have no authentication or business features yet. The local S3 service implements a subset of S3 and does not validate presigned URL signatures or expiry. Use a separate R2 test bucket for the Phase 04 signed-upload proof.

---

**Developed under [ALT IN ONE](https://github.com/ALT-IN-ONE)**

*Engineering intelligent software, connected systems, and smart hardware for the future.*
