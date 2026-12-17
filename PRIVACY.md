# Privacy Policy — FreelanceFlow Studio

FreelanceFlow Studio is designed to keep your financial inputs, rate calculations, and client proposals private.

## Data Storage
- **Anna AI OS Mode:** Your rate settings, proposal fields, and saved drafts are stored in your personal **Anna App storage** (`anna.runtimeState` / `anna.storage`).
- **Standalone Browser Mode:** When opened outside Anna AI OS, data is stored locally in your browser's `localStorage`.
- **No External Servers:** FreelanceFlow Studio declares `external_origins: []` and makes zero network requests to third-party servers. Currency conversions use built-in static reference rates (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`).

## Tracking & Cookies
- Zero advertising or analytics cookies.
- Zero third-party tracking SDKs or telemetry.

## AI Features
- Optional AI features (Scope Drafting, Executive Summary Polishing, Email Pitch Personalization, and Negotiation Coach) run exclusively through Anna AI OS (`anna.llm.complete`) when you click an AI action inside Anna.

## Deleting Your Data
- You can permanently delete all saved proposals, drafts, and uploaded logos at any time using **Delete All Saved Data** in the Legal & Privacy dialog or footer.
