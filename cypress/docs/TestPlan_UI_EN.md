# Test Plan – UI E2E (SauceDemo)

**Scope**: Validate core flows: login, cart add/remove, error messaging.
**Out of scope**: Payments, performance, cross-device.
**Risks**: Third-party flakiness, UI selector changes.
**Test Types**: Functional E2E, Basic API health check.
**Environments**: Public demo site https://www.saucedemo.com
**Entry Criteria**: Target site available.
**Exit Criteria**: 0 critical open issues; core flows pass.

## Test Scenarios
- LOGIN-001: Valid login redirects to inventory
- LOGIN-002: Invalid password shows error
- CART-001: Add product shows badge count
- CART-002: Remove product clears cart

## Evidence
- Cypress videos: `cypress/videos/`
- Screenshots on failure: `cypress/screenshots/`
