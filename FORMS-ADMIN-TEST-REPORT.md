# Forms and admin panel: end-to-end test report

**Date:** 2 December 2026 · **Scope:** the Contact form and Book Appointment form, the two other forms that feed the admin (report request and newsletter), and the Admin Panel (login, dashboard, appointments, enquiries).

**Method:** an automated browser suite ran against a production build (`next build` + `node server.js`) on the local SQLite database. After every action, the suite read the database directly. All test records were deleted afterwards, and the database was left as it was found (1 admin, 1 appointment, 0 enquiries).

**Result:** 85 of 85 checks pass after the fixes. The earlier full-site regression suite also still passes.

---

## 1. Data flow (verified)

```
Contact form ─────► submitEnquiry ─────────► Enquiry (type CONTACT)        ─┐
Report request ───► submitReportRequest ───► Enquiry (type REPORT_REQUEST) ─┼─► /admin/enquiries
Newsletter ───────► subscribeNewsletter ───► Enquiry (type NEWSLETTER)     ─┘   (search, filters, status, delete)
Booking form ─────► submitAppointment ─────► Appointment                   ───► /admin/appointments (list)
  (react-hook-form + zod)                    (date, timeSlot, notes)            /admin/appointments/[id] (manage)
                                                                                /admin (dashboard counts)
```

- **Server actions:** all four public forms use Next.js server actions (`app/actions.ts`). Each one validates input with the same zod schema the browser uses (`lib/validation.ts`), then writes through Prisma.
- **Admin actions:** these live in `app/actions/admin.ts`. Every one re-checks the admin session on the server.
- **Admin pages:** these are server-rendered with `force-dynamic`, so they always read the current database state.

---

## 2. Issues found and fixed

| # | Issue | Root cause | Fix |
|---|---|---|---|
| 1 | **The booking's time slot and patient notes were not stored with the appointment.** Notes became a separate row in Enquiries, disconnected from the booking and missing from the appointment view. | The `Appointment` table had no columns for them. | Added `timeSlot`, `notes`, `adminNotes` and `updatedAt` columns. Notes and slot are now saved on the appointment and shown in the list and detail views. |
| 2 | **Duplicate bookings and messages were stored.** A refresh, a retry, a second tab or a replayed request created another row. | There were no duplicate checks on the server; only the submit button was disabled. | **Appointments:** the same phone (in any format: +91, 0 or plain), service, date and slot, while still Pending or Confirmed, is refused with a clear "we already have your request" notice. **Contact and report requests:** an identical submission within 10 minutes is acknowledged but not stored again. **Newsletter:** an email that is already subscribed gets "already subscribed". |
| 3 | **Past slots could be booked**, for example today's morning slot at 4 PM. | Validation only compared dates, not times. | Today's slots are refused once they have ended. The same rule runs in the browser and on the server, using IST. |
| 4 | **Contact, Report and Newsletter forms crashed the page on a network failure.** | The server action call had no error handling, so the error escaped to React. | Added a wrapper that shows "We could not reach the server, so nothing was sent", keeps what the user typed, and stores nothing. |
| 5 | **Enquiries mixed contact messages, report requests and sign-ups** with no way to tell them apart. | They share one table with no type field. | Added an Enquiry `type` column. Existing rows were filled in from their message prefix. Type is shown as a label and can be filtered. |
| 6 | **The admin had no search, filters or pagination.** All rows loaded on one page. | Not built. | Both lists now have search (name, phone, email, and message text for enquiries), status tabs with counts, date tabs for appointments (Today, Upcoming, Past), type tabs for enquiries, 25 rows per page, and an empty state with "Clear filters". The settings live in the URL, so a filtered view can be bookmarked. |
| 7 | **There was no way to reschedule, confirm in one click, add notes, or view a booking in full.** | Not built. | A new appointment detail page (`/admin/appointments/[id]`) has full details, the patient's note, and one-click Confirm, Mark completed, Cancel and Reopen. It also has a reschedule form with validation, staff notes, and an automatic history of who changed what and when, plus delete. Rescheduling a cancelled or completed visit makes it Confirmed again. |
| 8 | **Enquiries could not be deleted.** | No action existed. | Added delete with a confirmation step. |
| 9 | **The admin login could be guessed indefinitely**, and it answered faster for unknown emails, revealing which accounts exist. | No rate limit; the password check was skipped for unknown users. | After 5 failed attempts, that email is locked for 15 minutes, with a clear message. Unknown emails now go through the same password check, so the response time is the same. |
| 10 | **A deleted admin account kept working** until its session expired, which takes up to 30 days. | Sessions are signed cookies, and pages and actions only checked that the cookie was valid. | Each admin page and action now also checks that the account still exists in the database (`lib/admin-auth.ts`). |
| 11 | **The dashboard counts were not actionable.** | The cards linked to the unfiltered lists. | Cards now show today's visits, pending versus total, and new versus total enquiries, and each links to the matching filtered list. Recent appointments link to their detail pages. |
| 12 | **Admin lists scrolled sideways on phones.** | Screen-reader-only labels inside the scrolling tables were positioned against the page instead of the table. | The table container is now `relative`, so they stay inside it. |
| 13 | **Emails were case-sensitive**, so `Name@Mail.com` and `name@mail.com` didn't match for duplicates. | No normalisation. | Emails are lower-cased when saved. |

### Database change (needed in production)
Adding the new columns requires a one-time migration on the production (Turso) database:

- **Command:** `npm run db:migrate` (`scripts/migrate-db.mjs`).
- **Safety:** it only adds columns and indexes, never deletes anything, and can be run any number of times. It also labels existing enquiries and fills in the time slot for older appointments.
- **On Netlify:** it is now part of the build command in `netlify.toml`, so the next deploy runs it automatically, provided `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` are available to the build.
- **Other hosts:** run `npm run db:migrate` with those variables set **before** starting the new version. The new code reads the new columns and will error against an un-migrated database.

---

## 3. Test cases and results

All results were checked in the database, not only on screen.

### Contact form (15 checks)
| ID | Test | Result |
|---|---|---|
| C1 | Empty submit: 4 field errors; nothing stored | Pass |
| C2 | Invalid email, 5-digit phone and too-short message are each rejected; typed values kept; fields marked invalid for screen readers | Pass |
| C3 | Network failure: error shown, no crash, typed values kept, nothing stored | Pass |
| C4 | Valid submit: one row; email lower-cased, phone stored without spaces, type CONTACT, status NEW | Pass |
| C5 | Identical resubmission: success shown, still one row | Pass |
| C6 | Hidden spam-trap field filled: silently discarded | Pass |
| C7 | HTML and `<script>` input stored as plain text | Pass |

### Booking form (22 checks)
| ID | Test | Result |
|---|---|---|
| A1 | `?service=echo` pre-selects ECHO; date picker limited to today through +90 days | Pass |
| A2 | Empty submit flags all 6 required fields | Pass |
| A3 | Rejects a 1-character name, invalid phone, invalid email, a past date, and a date beyond 90 days | Pass |
| A4 | Rejects today's morning slot after it has ended (run at 4 PM IST) | Pass |
| A5 | Network failure: error shown, nothing stored | Pass |
| A6 | Success screen shows service, date and slot | Pass |
| A7 | Database row: exact name, phone, lower-cased email and service, PENDING status, date = 17:00 IST for the evening slot, `timeSlot` = evening, notes saved; no stray enquiry row | Pass |
| A8 | Same booking again with the phone written as `0900…`: duplicate notice shown, not stored | Pass |
| A9 | Same patient, different slot: allowed | Pass |
| A10 | Request sent directly to the server with tampered phone, service and slot: all rejected by the server, nothing stored | Pass |
| A11 | Exact replay of a real request: caught as a duplicate | Pass |

### Report request and newsletter (4 checks)
| ID | Test | Result |
|---|---|---|
| R1 | Report request stored once as REPORT_REQUEST; identical second request deduplicated | Pass |
| N1 | Newsletter: first sign-up says "Thanks for subscribing", second says "already subscribed"; stored once as NEWSLETTER | Pass |

### Admin authentication (10 checks)
| ID | Test | Result |
|---|---|---|
| U1 | `/admin`, appointments list and detail, enquiries and blog all redirect anonymous visitors to the login page | Pass |
| U2 | Admin pages are marked `noindex` | Pass |
| U3 | Wrong password: "Incorrect email or password" | Pass |
| U4 | 6th failed attempt in a row: locked out for 15 minutes | Pass |
| U5 | Deleting an admin account ends its existing session immediately | Pass |

### Admin workflows (33 checks)
| ID | Test | Result |
|---|---|---|
| D1–D2 | Login reaches the dashboard; counts equal database counts; recent lists show new items | Pass |
| D3 | Appointment list shows patient, phone, service, slot and the patient's note | Pass |
| D4 | Search by phone (typed with a space) finds both test bookings; no-match search shows an empty state | Pass |
| D5 | Upcoming, Pending, Past and Cancelled filters include or exclude correctly | Pass |
| D6 | Detail page shows every field and the note | Pass |
| D7 | Confirm sets CONFIRMED in the database and logs the change with admin and time | Pass |
| D8–D9 | Reschedule to a past date is rejected; a valid reschedule updates the date (12:00 IST), `timeSlot` and history | Pass |
| D10 | Staff note saved with author and time; empty note rejected | Pass |
| D11 | Cancel sets CANCELLED; rescheduling a cancelled visit sets it back to CONFIRMED | Pass |
| D12 | Status dropdown in the list saves to the database | Pass |
| D13 | Enquiries show all three types with labels; HTML in messages is displayed as text, not run | Pass |
| D14 | Type filter and message-text search work | Pass |
| D15 | Enquiry status change saves, and the item appears under the Contacted filter | Pass |
| D16 | Deleting an enquiry removes the database row | Pass |
| D17 | Replaying an admin action without a session is refused and changes nothing | Pass |
| D18 | Delete from the detail page removes the row and returns to the list; the old URL returns 404 | Pass |
| D19 | No sideways scrolling on the dashboard, lists or detail page at phone width (390 px) | Pass |
| — | No JavaScript errors in the browser during the whole run | Pass |

---

## 4. Remaining issues and recommendations

1. **Production migration.** Deploy only after `npm run db:migrate` has run against Turso. It is automatic on Netlify if the Turso variables are available at build time; see §2.
2. **No roles.** Every account in the `User` table is a full administrator; there are no separate roles such as front desk versus manager. If staff need different permissions, add a `role` column and checks per action.
3. **Default admin password.** `scripts/create-admin.js` contains the default admin password in plain text. If production uses it, change it, and remove the password from the script.
4. **The login lockout is kept in memory.** It works on a single Node server. On serverless hosting (Netlify Functions), each instance has its own count, so it is weaker there. A shared store, such as a database table or Redis, would make it reliable.
5. **No staff notifications.** New bookings and enquiries only appear in the admin. Consider an email or WhatsApp alert to the front desk, and a confirmation email to the patient.
6. **No slot capacity.** Any number of patients can request the same slot. Bookings are requests that staff confirm by phone, which matches the current workflow, but there is no limit per slot.
7. **Sunday bookings are allowed.** The form accepts Sundays while the clinic's Sunday hours are still unconfirmed (see the SEO audit). Once the hours are decided, Sundays can be blocked if needed.
8. **Refused admin actions return HTTP 500.** That is how Next.js reports an action that throws; nothing is changed or revealed. A cleaner 401/403 would need the actions to return errors instead of throwing.
9. **Legacy notes.** Appointment notes saved before this change exist as `[Appointment note]` enquiries (none on the local database). They remain in Enquiries and are not moved.
