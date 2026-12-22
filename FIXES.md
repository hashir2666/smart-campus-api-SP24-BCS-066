# Smart Campus API fixes

## Bug 1: Missing comma
- File: src/models/ServiceRequest.js
- Why it happened: Soa comma was missing after the priority field, which ended up causing a syntax error cause javascript cannot separate the priority and status fields, and it prevented the server from starting.
- Fix: I added the missing comma after the priority field so that jacascript could correctly read the schema.

## Bug 2: Admin check
- File: src/middleware/auth.js
- Why it happened: A single equals sign (=) was used in the condition, which ended up assigning the admin role to every logged-in user instead of checking their role.
- Fix: Replacing the = with === to properly compare the user's role and allowing only administrators to access restricted features.

## Bug 3: Request privacy
- File: src/routes/requests.js
- Why it happened: The API was fetching requests using their IDs without checking who created them. So this  allowed the students to view other students' requests.
- Fix: I added an ownership check using isOwnerOrAdmin() so that only the owner or an administrator can view a request. Other students receive a 403 error.

## Bug 4: Skipped statuses
- File: src/utils/workflow.js
- Why it happened: The condition next > current allowed the requests to skip intermediate stages and move directly to any later status.
- Fix: I changed the condition to next === current + 1 so that a request can only move forward by one stage at a time.

## Bug 5: Open request totals
- File: src/routes/requests.js
- Why it happened: The query was excluding only Resolved requests while still counting Closed requests as unresolved. This resulted in incorrect statistics.
- Fix: I updated the MongoDB query using $in to count only Submitted, Assigned and In Progress requests.

## Bug 6: Password hashes in responses
- File: src/models/User.js
- Why it happened: The API was returning the complete user object, including the hashed password, which exposed sensitive information in the response
- Fix: I added a toJSON transformation to remove the password field from API responses while keeping it stored in the database for login verification.

## Bug 7: Error responses
- File: src/middleware/errorHandler.js
- Why it happened: Invalid IDs were being treated as internal server errors, and the API was displaying stack traces that revealed internal code details.
- Fix: I handled invalid IDs and validation errors using the 400 status code and removed stack traces from responses to prevent internal information from being exposed.

## Warning: Duplicate email index
- File: src/models/User.js
- Why it happened: The email field already had unique: true, but a separate unique index was also created for the same field. This caused Mongoose to display a duplicate index warning.
- Fix: I removed the extra index declaration and kept unique: true on the email field to maintain email uniqueness.
