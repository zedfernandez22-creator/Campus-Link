# Approval notifications

When OSA changes a pending request to **Approved**, Campus Link sends email and SMS notifications through Brevo's transactional APIs. The API key stays on the PHP server; it is never sent to the browser.

## Configure the server

1. Create a Brevo account and enable transactional email and SMS. Verify the email address that will send notifications and configure an SMS sender.
2. Set these environment variables for the PHP web-server process:
   - `BREVO_API_KEY`: Brevo API key.
   - `BREVO_EMAIL_SENDER`: verified sender email address.
   - `BREVO_EMAIL_SENDER_NAME`: optional sender name; defaults to `Campus Link`.
   - `BREVO_SMS_SENDER`: approved SMS sender name.
3. Enable PHP's cURL extension and restart the web server so PHP receives the variables.
4. Run `php api\setup.php` once from the project directory to add the staff phone column to an existing database.
5. In Super Admin, enter contact phone numbers for staff/officers and review student contacts. Phone numbers can be entered in Philippine local format (`09...`) or international format (`+639...`).

Do not put provider keys in `script.js`, commit them to source control, or expose them through a public endpoint.
SMS delivery may incur provider charges.

## Recipients

The submitting officer's active account is included. Program announcements and program-specific events notify active students in that program and faculty assigned to that department. University-wide events notify all active students, faculty, ORG, and USG accounts. Email is sent to student profile emails or staff account emails; SMS uses each recipient's saved phone number.

Accounts without a valid email or phone are skipped for that channel. If provider configuration or delivery fails, OSA still completes the approval; the approval response reports sent, failed, and skipped counts. Configure the provider before approving requests to avoid missed notifications.
