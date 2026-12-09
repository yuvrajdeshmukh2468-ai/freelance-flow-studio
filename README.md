# FreelanceFlow Studio — Anna AI OS Edition

Migrated from `freelance-flow` into a `schema: 4` **Anna App** (`static-spa` UI bundle + Anna Host API integration).

## What Was Migrated & Upgraded
- **Anna Manifest (`manifest.json`)**: `schema: 4` with a `studio` view (`single_instance: true`), `system_prompt_addendum` for `@FreelanceFlow` chat orchestration (`open_app_view` / `update_app_view`), and strict CSP compliance (external Google Fonts & inline `<style>` moved to local `bundle/style.css`).
- **Store Listing (`app.json`)**: Name, tagline, description, and `productivity` category.
- **Anna SDK Bridge (`bundle/anna-bridge.js`)**:
  - Connects to `/static/anna-apps/_sdk/latest/index.js` (`AnnaAppRuntime.connect()`), with automatic fallback to standalone browser mode.
  - **Server-Persisted State (`anna.storage.set`)**: Syncs proposal state, currency, deliverables, and form fields across tabs/devices.
  - **Theme Sync (`anna.onThemeChange`)**: Matches the user's Anna Dark/Light theme.
  - **AI Scope & Deliverables Drafter (`anna.llm.complete`)**: Generates tailored project deliverables, pricing, and executive summaries from a brief.
  - **AI Email Pitch Personalizer (`anna.llm.complete`)**: Drafts a customized client outreach email from the active proposal.

## Local Development & Validation

```powershell
# Validate manifest + bundle + Host API calls
anna-app validate --strict

# Start the local Anna App harness (http://localhost:5180/)
anna-app dev
```

## Publish to Anna App Store

```powershell
anna-app login
anna-app apps push
anna-app apps cut 1.0.0
anna-app apps submit-review
```
