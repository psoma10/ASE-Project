# InvoiceGuard AI

Real-Time Invoice Verification, Duplicate Detection and Fraud Risk Intelligence Platform

## Team

| Name | ID Number |
|---|---|
| Pujith Krishna Soma | 2420090069 |
| Ch Bharath Varma | 2420090068 |
| D. Ikshwak | 2420030036 |
| G. Harsha Vardhan | 2420030407 |

**Supervisor:** Rajkumar Patil

## Abstract

Finance teams receive thousands of invoices a month from different vendors, and
checking each one by hand for duplicates, inflated amounts, inconsistent vendor
details, altered documents, or suspicious bank-account changes is slow and easy
to get wrong. Rule-based checks tend to miss anything that's been reformatted
or only slightly modified.

InvoiceGuard AI is an AI-powered invoice verification and fraud-risk platform
that automates this review before an invoice is approved for payment. It pulls
structured data out of invoice PDFs/images with OCR, checks for exact and
near-duplicate submissions, flags abnormal amounts and invoice frequency
against a vendor's history, watches for unexpected bank-account changes,
cross-checks purchase orders, and rolls all of that into a single 0-100 risk
score. Rather than just labeling an invoice "suspicious," the system explains
*why* — surfacing the specific evidence — and routes anything high-risk to a
human reviewer instead of auto-approving or auto-rejecting it. Every decision,
automated or human, is written to an audit trail.

The target stack is a React/TypeScript frontend, a FastAPI (or Node.js)
backend, PostgreSQL for storage, and a Python/Scikit-learn/XGBoost stack for
the anomaly-detection and fraud-classification models, with an LLM layer used
for investigation summaries rather than for the core risk decisions.

## Project Structure

```
/src        application source code
/docs       design docs, diagrams, write-ups
/data       synthetic invoice dataset + generation scripts (see data/README.md)
/results    experiment outputs, model metrics, evaluation runs
/reports    phase reports, presentations, submissions
```

## Setup and Execution

The project is in early planning — there is no runnable code yet. Once
implementation starts (Phase 1: Foundation), this section will cover:

1. Cloning the repo and installing frontend (`npm install`) and backend
   (`pip install -r requirements.txt` or equivalent) dependencies.
2. Environment variables for the database, object storage, and any LLM/OCR
   API keys (via `.env`, never committed).
3. Running the database migrations.
4. Starting the backend API and frontend dev server.
5. Running the test suite and evaluation scripts against the synthetic
   dataset in `/data`.

This section will be filled in with exact commands as each piece lands.

## Current Phase Status

**Phase 1 — Foundation (Planning)**

Project scope, architecture, and folder structure defined. Next up: project
scaffolding, authentication, database schema, and invoice upload/storage.

See the full phase breakdown (Phases 1-8, Foundation through Production) in
[`docs/`](docs/) as it's written up.
