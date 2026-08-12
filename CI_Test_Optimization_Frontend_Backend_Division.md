# CI Build-Time Optimization via Intelligent Test Selection and Caching

## Frontend & Backend Module Division

### Project Goal

The project is an intelligent CI optimization platform that reduces CI
execution time by combining:

-   Dependency-aware test selection
-   Machine-learning-based test prioritization
-   Intelligent test-result caching
-   CI/CD integration
-   Performance analytics

The project is divided into two major parts:

1.  **Frontend --- Bharath**
2.  **Backend --- Backend Team**

The frontend should not implement CI logic, ML logic, dependency
analysis, or cache execution itself. It should consume backend APIs and
present the data clearly.

------------------------------------------------------------------------

# PART 1 --- FRONTEND

## Frontend Owner

**Bharath**

## Recommended Frontend Stack

-   React
-   Vite
-   TypeScript
-   Tailwind CSS
-   React Router
-   Recharts or another React charting library
-   Axios or Fetch API
-   React Query / TanStack Query
-   Lucide React icons

------------------------------------------------------------------------

# FRONTEND ARCHITECTURE

``` text
React Application
│
├── Authentication / User Context
│
├── Dashboard
│   ├── Overview
│   ├── CI Runs
│   ├── Test Selection
│   ├── Cache Analytics
│   ├── ML Analytics
│   └── Resource Analytics
│
├── CI Run Details
│
├── Test Explorer
│
├── ML Model Analytics
│
├── Cache Analytics
│
├── Dependency Graph
│
├── Experiments / Comparison
│
└── Settings
```

------------------------------------------------------------------------

# FRONTEND MODULE 1 --- APPLICATION SHELL

## Purpose

Create the overall application layout.

## Components

-   Sidebar
-   Top navigation
-   Page container
-   Breadcrumbs
-   Notifications
-   User/profile section
-   Global loading state
-   Global error state

## Sidebar Navigation

``` text
Dashboard
CI Runs
Test Selection
Dependency Graph
Cache
ML Analytics
Experiments
Resources
Settings
```

## Requirements

-   Responsive design
-   Desktop-first dashboard
-   Clean developer-tool style UI
-   Consistent spacing and typography
-   Dark/light theme support if feasible
-   Reusable UI components

------------------------------------------------------------------------

# FRONTEND MODULE 2 --- DASHBOARD

## Purpose

Provide a high-level overview of CI optimization.

The dashboard is the main screen of the application.

## KPI Cards

Display:

-   Total CI Runs
-   Average CI Duration
-   Optimized CI Duration
-   Time Saved
-   Tests Available
-   Tests Executed
-   Tests Avoided
-   Cache Hit Rate
-   Defect Detection Rate

Example:

``` text
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ Avg CI Time    │ │ Tests Avoided  │ │ Cache Hit Rate │
│ 18m → 7m       │ │ 1,240          │ │ 68.4%          │
└────────────────┘ └────────────────┘ └────────────────┘
```

## Charts

Display:

1.  CI duration over time
2.  Tests executed vs tests available
3.  Cache hit vs cache miss
4.  Time saved over time
5.  Failure detection rate
6.  Resource consumption

## Backend APIs

Expected APIs:

``` text
GET /api/dashboard/summary
GET /api/dashboard/timeseries
GET /api/dashboard/metrics
```

------------------------------------------------------------------------

# FRONTEND MODULE 3 --- CI RUNS

## Purpose

Show all CI pipeline executions.

## Page

``` text
CI Runs
```

## Table Columns

-   Run ID
-   Commit
-   Branch
-   Author
-   Status
-   Start Time
-   Duration
-   Tests Selected
-   Tests Executed
-   Cache Hits
-   Cache Misses
-   Time Saved

Example:

``` text
Run #1042
Commit: 8f31ac2
Branch: feature/payment
Status: SUCCESS
Duration: 6m 14s
Tests: 243 / 1,200
Cache Hit: 71%
```

## Filters

-   Status
-   Branch
-   Author
-   Date
-   Duration
-   Commit

## Actions

Clicking a CI run opens the detailed CI Run page.

## Backend APIs

``` text
GET /api/ci/runs
GET /api/ci/runs/{run_id}
```

------------------------------------------------------------------------

# FRONTEND MODULE 4 --- CI RUN DETAILS

## Purpose

Show exactly what happened during a CI run.

## Sections

### Run Summary

-   Run ID
-   Commit SHA
-   Branch
-   Author
-   Status
-   Total duration
-   Baseline estimated duration
-   Time saved

### Pipeline Timeline

Display:

``` text
Change Detection
      ↓
Dependency Analysis
      ↓
Test Selection
      ↓
ML Prioritization
      ↓
Cache Lookup
      ↓
Test Execution
      ↓
Result Storage
```

Show duration for each stage.

### Test Summary

Display:

-   Total tests
-   Selected tests
-   Executed tests
-   Cached tests
-   Passed
-   Failed
-   Skipped

### Cache Summary

-   Cache hits
-   Cache misses
-   Cache time saved

### ML Summary

-   Tests predicted high risk
-   Tests predicted medium risk
-   Tests predicted low risk
-   Prediction confidence

------------------------------------------------------------------------

# FRONTEND MODULE 5 --- TEST SELECTION

## Purpose

Allow developers to understand why tests were selected.

## Test Table

Columns:

-   Test Name
-   Module
-   Failure Probability
-   Priority
-   Dependency Relevance
-   Execution Time
-   Historical Failure Rate
-   Selected / Not Selected

Example:

``` text
Test                     Probability   Priority
-------------------------------------------------
payment.test.ts          94%           HIGH
auth.test.ts             82%           HIGH
order.test.ts            61%           MEDIUM
profile.test.ts          12%           LOW
home.test.ts              3%           LOW
```

## Filters

-   High priority
-   Medium priority
-   Low priority
-   Selected
-   Skipped
-   Failed
-   Module

## Visualization

Use:

-   Probability bar chart
-   Test priority distribution
-   Test selection percentage

## Backend APIs

``` text
GET /api/tests
GET /api/tests/selection
GET /api/ci/runs/{run_id}/tests
```

------------------------------------------------------------------------

# FRONTEND MODULE 6 --- DEPENDENCY GRAPH

## Purpose

Visually display relationships between:

-   Source files
-   Modules
-   Services
-   Tests

Example:

``` text
payment_service.ts
        │
        ▼
payment_controller.ts
        │
        ▼
payment_api.ts
        │
        ▼
payment.test.ts
```

## UI Requirements

The graph should support:

-   Zoom
-   Pan
-   Search
-   Node selection
-   Highlight dependencies
-   Highlight affected tests

When a user clicks a changed file:

``` text
Changed File
     ↓
Affected Modules
     ↓
Affected Tests
```

should be visually highlighted.

## Backend API

``` text
GET /api/dependencies/graph
GET /api/dependencies/affected
```

------------------------------------------------------------------------

# FRONTEND MODULE 7 --- CACHE ANALYTICS

## Purpose

Show how caching reduces redundant test execution.

## KPI Cards

-   Cache Hit Rate
-   Cache Miss Rate
-   Cached Tests
-   Cache Time Saved
-   Total Cache Entries

## Charts

Display:

-   Cache hit/miss over time
-   Cache hit rate
-   Cache storage usage
-   Time saved through caching

## Cache Table

Columns:

-   Cache Key
-   Test
-   Created At
-   Last Used
-   Status
-   Execution Time Saved

## Backend APIs

``` text
GET /api/cache/summary
GET /api/cache/analytics
GET /api/cache/entries
```

------------------------------------------------------------------------

# FRONTEND MODULE 8 --- ML ANALYTICS

## Purpose

Display the performance of the test-failure prediction model.

## KPI Cards

-   Model Accuracy
-   Precision
-   Recall
-   F1 Score
-   ROC-AUC
-   Prediction Count

## Charts

Display:

-   Precision/Recall
-   Model accuracy over time
-   Failure probability distribution
-   Feature importance
-   Predicted vs actual failures

## Feature Importance

Example:

``` text
Historical Failure Rate      ████████████████
Dependency Distance          ███████████
Changed Lines                ████████
Execution Frequency          ██████
Test Execution Time          ████
```

## Backend APIs

``` text
GET /api/ml/metrics
GET /api/ml/feature-importance
GET /api/ml/predictions
GET /api/ml/model-status
```

------------------------------------------------------------------------

# FRONTEND MODULE 9 --- EXPERIMENT COMPARISON

## Purpose

This is one of the most important pages for the academic/project
demonstration.

Compare:

``` text
Traditional CI
vs
Dependency-Based CI
vs
ML + Cache Optimized CI
```

## Comparison Metrics

-   Total CI time
-   Tests executed
-   Tests skipped
-   Cache hit rate
-   CPU usage
-   Memory usage
-   Failure detection rate
-   False-negative rate

## Example Chart

``` text
CI Duration

Traditional       ████████████████████
Dependency        ████████████
ML + Cache        ███████
```

## Comparison Table

  Metric             Traditional   Dependency   ML + Cache
  ---------------- ------------- ------------ ------------
  CI Duration                 \-           \-           \-
  Tests Executed              \-           \-           \-
  Cache Hit Rate              \-           \-           \-
  CPU Usage                   \-           \-           \-
  Detection Rate              \-           \-           \-

Do not hardcode results. All values must come from the backend.

## Backend APIs

``` text
GET /api/experiments
GET /api/experiments/{experiment_id}
GET /api/experiments/compare
```

------------------------------------------------------------------------

# FRONTEND MODULE 10 --- RESOURCE ANALYTICS

## Purpose

Show infrastructure/resource savings.

## Metrics

-   CPU usage
-   Memory usage
-   CI execution minutes
-   Number of jobs
-   Container execution time
-   Estimated compute savings

## Charts

-   CPU over time
-   Memory over time
-   Resource usage by CI mode
-   Resource savings

## Backend APIs

``` text
GET /api/resources/summary
GET /api/resources/timeseries
```

------------------------------------------------------------------------

# FRONTEND MODULE 11 --- SETTINGS

## Purpose

Allow users to configure optimization behavior.

## Settings

### Test Selection Mode

``` text
Full Suite
Dependency-Based
Intelligent
```

### Optimization Mode

``` text
Safe
Balanced
Fast
```

### ML Threshold

Allow configurable prediction threshold.

Example:

``` text
Failure Probability Threshold
[ 0.75 ]
```

### Cache

-   Enable/disable cache
-   Cache retention
-   Clear cache

### Notifications

-   CI failure notification
-   Model performance warning
-   Cache issues

## Backend APIs

``` text
GET /api/settings
PUT /api/settings
POST /api/cache/clear
```

------------------------------------------------------------------------

# FRONTEND MODULE 12 --- API CLIENT LAYER

Do not place API calls directly inside every component.

Create a centralized API layer.

Suggested structure:

``` text
src/
├── api/
│   ├── client.ts
│   ├── dashboard.ts
│   ├── ciRuns.ts
│   ├── tests.ts
│   ├── dependencies.ts
│   ├── cache.ts
│   ├── ml.ts
│   ├── experiments.ts
│   ├── resources.ts
│   └── settings.ts
```

Use:

-   Axios or Fetch
-   TanStack Query for server state
-   Centralized error handling
-   Loading states
-   Retry handling

------------------------------------------------------------------------

# FRONTEND MODULE 13 --- REUSABLE COMPONENT SYSTEM

Create reusable components:

``` text
Button
Card
Badge
StatusBadge
MetricCard
DataTable
ChartCard
FilterBar
SearchBar
Modal
Drawer
Tabs
Dropdown
Pagination
LoadingSkeleton
EmptyState
ErrorState
```

Do not duplicate UI code between pages.

------------------------------------------------------------------------

# FRONTEND MODULE 14 --- RESPONSIVE DESIGN

The main target is desktop because this is a developer/CI analytics
dashboard.

However, the interface should remain usable on:

-   Laptop
-   Tablet
-   Smaller screens

Prioritize dashboard usability rather than mobile-first design.

------------------------------------------------------------------------

# FRONTEND MODULE 15 --- FRONTEND ERROR & LOADING STATES

Every API-driven page must handle:

``` text
Loading
Success
Empty
Error
```

Example:

``` text
Loading:
Skeleton UI

Empty:
"No CI runs available."

Error:
"Unable to load CI data. Retry."
```

Never leave blank screens when an API fails.

------------------------------------------------------------------------

# FRONTEND MODULE 16 --- FRONTEND ROUTES

Suggested routes:

``` text
/
              → Dashboard

/ci-runs
              → CI Runs

/ci-runs/:id
              → CI Run Details

/tests
              → Test Selection

/dependencies
              → Dependency Graph

/cache
              → Cache Analytics

/ml
              → ML Analytics

/experiments
              → Experiment Comparison

/resources
              → Resource Analytics

/settings
              → Settings
```

------------------------------------------------------------------------

# FRONTEND MODULE 17 --- FRONTEND FOLDER STRUCTURE

Recommended:

``` text
frontend/
│
├── src/
│   │
│   ├── api/
│   │   ├── client.ts
│   │   ├── dashboard.ts
│   │   ├── ciRuns.ts
│   │   ├── tests.ts
│   │   ├── dependencies.ts
│   │   ├── cache.ts
│   │   ├── ml.ts
│   │   ├── experiments.ts
│   │   ├── resources.ts
│   │   └── settings.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── charts/
│   │   ├── tables/
│   │   ├── navigation/
│   │   └── dashboard/
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── CIRuns/
│   │   ├── CIRunDetails/
│   │   ├── Tests/
│   │   ├── Dependencies/
│   │   ├── Cache/
│   │   ├── ML/
│   │   ├── Experiments/
│   │   ├── Resources/
│   │   └── Settings/
│   │
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── layouts/
│   ├── router/
│   ├── App.tsx
│   └── main.tsx
│
├── public/
├── package.json
├── vite.config.ts
└── README.md
```

------------------------------------------------------------------------

# PART 2 --- BACKEND

## Backend Responsibilities

The backend owns all actual project intelligence and computation.

The frontend should NOT directly:

-   Analyze Git dependencies
-   Train ML models
-   Select tests
-   Execute CI tests
-   Manage Redis
-   Calculate cache validity
-   Process raw CI logs
-   Store historical CI data

All of these should be handled by backend services.

------------------------------------------------------------------------

# BACKEND MODULE 1 --- API SERVER

## Technology

-   Python
-   FastAPI

## Responsibilities

-   Expose REST APIs.
-   Validate requests.
-   Authenticate users if required.
-   Communicate with database.
-   Communicate with ML service.
-   Communicate with cache service.
-   Return frontend-ready data.

Suggested structure:

``` text
backend/
├── app/
│   ├── main.py
│   ├── api/
│   ├── services/
│   ├── models/
│   ├── schemas/
│   ├── repositories/
│   └── core/
```

------------------------------------------------------------------------

# BACKEND MODULE 2 --- CODE CHANGE ANALYZER

Responsibilities:

-   Receive Git commit/PR information.
-   Detect changed files.
-   Detect added/modified/deleted files.
-   Extract changed lines.
-   Extract changed functions where possible.
-   Generate change metadata.

Output:

``` json
{
  "commit_id": "abc123",
  "changed_files": [
    "src/payment/service.ts",
    "src/payment/controller.ts"
  ],
  "changed_lines": 42
}
```

------------------------------------------------------------------------

# BACKEND MODULE 3 --- DEPENDENCY ANALYZER

Responsibilities:

-   Build dependency graph.
-   Map files to modules.
-   Map tests to source files.
-   Identify affected tests.
-   Calculate dependency relationships.

Output:

``` text
Changed File
      ↓
Affected Module
      ↓
Affected Service
      ↓
Affected Tests
```

------------------------------------------------------------------------

# BACKEND MODULE 4 --- TEST DATA COLLECTOR

Collect historical data from CI.

Store:

-   Commit ID
-   Test ID
-   Test result
-   Execution time
-   Failure information
-   Changed files
-   Timestamp
-   Branch
-   Module
-   Dependencies

This data becomes the training dataset for the ML model.

------------------------------------------------------------------------

# BACKEND MODULE 5 --- MACHINE LEARNING ENGINE

Responsibilities:

-   Prepare training data.
-   Feature engineering.
-   Train model.
-   Validate model.
-   Save model.
-   Load model.
-   Generate test failure probabilities.
-   Track model metrics.

Primary model:

``` text
XGBoost
```

Possible comparison models:

``` text
Logistic Regression
Random Forest
LightGBM
```

Do not use unnecessarily complex deep learning unless experiments
demonstrate that it provides meaningful benefit.

------------------------------------------------------------------------

# BACKEND MODULE 6 --- TEST PRIORITIZATION ENGINE

Input:

``` text
Affected Tests
+
ML Predictions
+
Historical Failure Rate
+
Dependency Relevance
+
Execution Time
```

Output:

``` text
Ranked Test List
```

Example:

``` text
1. payment.test.ts       0.94
2. auth.test.ts          0.82
3. order.test.ts         0.61
4. profile.test.ts       0.18
5. home.test.ts          0.03
```

------------------------------------------------------------------------

# BACKEND MODULE 7 --- CACHE MANAGER

Technology:

-   Redis

Responsibilities:

-   Generate cache keys.
-   Validate cache entries.
-   Store results.
-   Retrieve results.
-   Detect cache hits.
-   Detect cache misses.
-   Track cache statistics.

------------------------------------------------------------------------

# BACKEND MODULE 8 --- TEST EXECUTION ENGINE

Responsibilities:

-   Receive selected tests.
-   Execute tests.
-   Capture output.
-   Capture execution duration.
-   Capture pass/fail status.
-   Store results.
-   Send results back to CI pipeline.

------------------------------------------------------------------------

# BACKEND MODULE 9 --- CI/CD INTEGRATION

Integrate with:

-   GitHub
-   GitHub Actions

Pipeline:

``` text
Git Push
   ↓
GitHub Actions
   ↓
Backend Optimization Engine
   ↓
Dependency Analysis
   ↓
ML Selection
   ↓
Cache Lookup
   ↓
Test Execution
   ↓
Results
   ↓
Database
```

------------------------------------------------------------------------

# BACKEND MODULE 10 --- DATABASE

Technology:

-   PostgreSQL

Main tables:

``` text
users
ci_runs
commits
changed_files
tests
test_executions
test_predictions
cache_entries
experiments
resource_metrics
model_versions
```

The schema should be normalized where appropriate.

------------------------------------------------------------------------

# BACKEND MODULE 11 --- METRICS ENGINE

Calculate:

-   CI duration
-   Test duration
-   Tests selected
-   Tests skipped
-   Cache hit rate
-   Cache miss rate
-   Time saved
-   CPU usage
-   Memory usage
-   Failure detection rate
-   False-negative rate
-   ML metrics

------------------------------------------------------------------------

# BACKEND MODULE 12 --- EXPERIMENT ENGINE

Support controlled comparisons:

``` text
Mode A:
Full Test Suite

Mode B:
Dependency-Based

Mode C:
ML + Cache
```

Store all results so that the frontend can compare them.

------------------------------------------------------------------------

# BACKEND MODULE 13 --- RESOURCE MONITORING

Collect:

-   CPU usage
-   Memory usage
-   Container execution time
-   CI execution time

Expose metrics to:

``` text
Prometheus
```

Grafana can visualize the metrics.

------------------------------------------------------------------------

# BACKEND MODULE 14 --- SETTINGS & CONFIGURATION

Support:

-   Test selection mode
-   ML threshold
-   Cache enable/disable
-   Optimization mode
-   Cache retention
-   Safety mode

Example:

``` text
SAFE
BALANCED
FAST
```

------------------------------------------------------------------------

# BACKEND MODULE 15 --- BACKEND API CONTRACT

The backend should expose APIs approximately like:

``` text
GET    /api/dashboard/summary
GET    /api/dashboard/timeseries

GET    /api/ci/runs
GET    /api/ci/runs/{id}

GET    /api/tests
GET    /api/tests/selection
GET    /api/ci/runs/{id}/tests

GET    /api/dependencies/graph
GET    /api/dependencies/affected

GET    /api/cache/summary
GET    /api/cache/analytics
GET    /api/cache/entries

GET    /api/ml/metrics
GET    /api/ml/feature-importance
GET    /api/ml/predictions
GET    /api/ml/model-status

GET    /api/experiments
GET    /api/experiments/{id}
GET    /api/experiments/compare

GET    /api/resources/summary
GET    /api/resources/timeseries

GET    /api/settings
PUT    /api/settings

POST   /api/cache/clear
```

The exact API design can be modified during implementation, but frontend
and backend teams must agree on the API contract before integration.

------------------------------------------------------------------------

# RESPONSIBILITY SPLIT

## BHARATH --- FRONTEND

Bharath owns:

``` text
1. React application
2. UI/UX
3. Dashboard
4. CI Run pages
5. Test Selection page
6. Dependency Graph visualization
7. Cache Analytics
8. ML Analytics
9. Experiment Comparison
10. Resource Analytics
11. Settings
12. API integration
13. Charts
14. Tables
15. Responsive design
16. Loading/error/empty states
17. Frontend testing
```

Bharath does NOT own:

``` text
- ML model training
- Test selection algorithm
- Dependency analysis
- Redis implementation
- PostgreSQL implementation
- CI execution
- GitHub Actions logic
- Backend business logic
```

------------------------------------------------------------------------

# BACKEND TEAM

Backend owns:

``` text
1. FastAPI
2. Code Change Analyzer
3. Dependency Analyzer
4. Historical Test Data
5. ML Engine
6. Test Prioritization
7. Cache Manager
8. Test Execution Engine
9. GitHub Actions Integration
10. PostgreSQL
11. Redis
12. Metrics Engine
13. Experiment Engine
14. Prometheus metrics
15. Authentication/API security if required
```

------------------------------------------------------------------------

# INTEGRATION CONTRACT BETWEEN FRONTEND AND BACKEND

The frontend and backend teams should agree on:

1.  API endpoint names.
2.  HTTP methods.
3.  Request format.
4.  Response JSON format.
5.  Error format.
6.  Pagination format.
7.  Date/time format.
8.  Status values.
9.  Authentication mechanism.
10. WebSocket/SSE requirements if real-time updates are needed.

Example response:

``` json
{
  "run_id": "1042",
  "status": "success",
  "duration_seconds": 374,
  "total_tests": 1200,
  "selected_tests": 243,
  "executed_tests": 180,
  "cache_hits": 63,
  "cache_misses": 117,
  "time_saved_seconds": 692
}
```

------------------------------------------------------------------------

# FRONTEND-BACKEND DEVELOPMENT ORDER

## STEP 1

Backend defines API contracts.

## STEP 2

Frontend creates TypeScript types based on those contracts.

## STEP 3

Frontend initially uses mock JSON data.

## STEP 4

Backend implements real endpoints.

## STEP 5

Frontend replaces mock data with real APIs.

## STEP 6

Both teams perform integration testing.

------------------------------------------------------------------------

# IMPORTANT PROJECT RULES

1.  Do not build the frontend around hardcoded data.
2.  Do not fabricate performance metrics.
3.  Do not put ML logic inside React.
4.  Do not put database credentials in frontend code.
5.  Do not expose Redis or PostgreSQL directly to the browser.
6.  Keep API communication centralized.
7.  Use environment variables for API URLs.
8.  Keep frontend and backend independently runnable.
9.  Use Docker for reproducibility.
10. Maintain clear Git commits.
11. Write tests for important modules.
12. Document every major architectural decision.

------------------------------------------------------------------------

# FINAL SYSTEM

The finished project should work as:

``` text
                    DEVELOPER
                        │
                        ▼
                    GITHUB
                        │
                        ▼
                GITHUB ACTIONS
                        │
                        ▼
              ┌─────────────────┐
              │ BACKEND ENGINE  │
              └────────┬────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
 Dependency        ML Engine      Cache Manager
 Analyzer        Test Ranking       Redis
        │              │              │
        └──────────────┼──────────────┘
                       ▼
                 Test Execution
                       │
                       ▼
                  PostgreSQL
                       │
                       ▼
                  Metrics Engine
                       │
                       ▼
              ┌─────────────────┐
              │ React Dashboard │
              │    BHARATH      │
              └─────────────────┘
```

The frontend should make the intelligence of the backend visible and
understandable. A user should be able to open the dashboard, select a CI
run, see which files changed, understand which tests were selected and
why, see which tests came from cache, inspect ML predictions, and
compare the optimized pipeline against the traditional pipeline.
