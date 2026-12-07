# Custom branding

- Product name: change only `APP_NAME` in `src/lib/site-config.ts`, then rebuild. Existing `NEXT_PUBLIC_APP_NAME` overrides are no longer used.
- Login and signup logo: `APP_LOGO` in the same file points to `public/b-ingenious-icon.jpg`.
- Light is the default theme. An explicitly saved light/dark preference is retained; the existing theme toggle still works.
- Upstream marketing links were removed from authentication, legal, settings, and workspace screens. Legacy marketing paths redirect to the local login page.
- Visible product copy, page metadata, receipts, reminders, and AI labels use the central name. Stored records are not rewritten.
- Stable API identifiers, cookie names, environment keys, and MCP configuration keys retain their upstream names for compatibility.
- Original attribution remains in LICENSE and NOTICE. Legal operator/contact details and outbound sender addresses require separate owner configuration.

Validation: typecheck, focused branding browser tests, and production build. Database migrations are not required for branding.
