# Support Log

## Purpose

This file records project fixes made during the current repair pass so future debugging has a clear trail.

## Change Log

### 2026-04-26

- Fixed the email template by moving it from `emails/verificationEmail.ts` to `emails/verificationEmail.tsx`, which is required for JSX parsing.
- Replaced the broken `ApiResponse` file contents with a valid interface declaration.
- Rebuilt the verification email helper in `src/helpers/sendVerificationEmail.ts` and removed the misspelled legacy helper file.
- Corrected the signup API flow in `src/app/api/signup/route.ts`:
  - fixed verification code generation by calling `.toString()`
  - fixed expiry to one hour instead of six minutes
  - fixed the success response path so it actually returns after email delivery
  - updated the helper import to the corrected file name
- Removed network-dependent Google font loading from `src/app/layout.tsx` so local builds do not fail in restricted environments.
- Replaced the global font tokens in `src/app/globals.css` with local font stacks.
- Added missing direct runtime dependencies to `package.json`: `@react-email/components`, `mongoose`, and `zod`.
- Set `turbopack.root` in `next.config.ts` to stop incorrect workspace root inference caused by multiple lockfiles.

## Verification

- Initial checks before fixes showed ESLint parse failures, TypeScript parse failures, and a Next build failure.
- Post-fix verification is being run after dependency alignment.
