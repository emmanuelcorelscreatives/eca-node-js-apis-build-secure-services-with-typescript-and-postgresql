Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 11: Error contracts
Resource: docs/error-contract.md
Purpose: A copyable example contract for the four client-visible error categories.

# Order API error contract

These are example responses that specify the contract; they are not captured server output. Replace api.example.com with a domain you control, and document each stable problem type there.

## Shared conventions

- Send the HTTP error status and `Content-Type: application/problem+json`.
- Each JSON body has `type` (stable problem identifier), `title` (stable summary), `status` (the same number as the HTTP status), and `detail` (safe explanation for this occurrence).
- Clients branch on the HTTP status and, when needed, `type`. They may display `detail` but must not parse `title` or `detail` as control codes.
- The `errors` array is this API's extension for identifiable invalid fields. Each entry has `location`, `field`, and `message`. Omit it when no reliable field can be identified.
- Do not put credentials, submitted secrets, stack traces, or private resource details in an error body. Do not return `200` for one of these errors.

## Invalid request

A body field that fails the request contract:

```http
HTTP/1.1 400 Bad Request
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/invalid-request",
  "title": "Invalid request",
  "status": 400,
  "detail": "Check the highlighted request fields.",
  "errors": [
    {
      "location": "body",
      "field": "items[0].quantity",
      "message": "Must be a positive integer."
    }
  ]
}
```

An unsupported query parameter uses the same status and type. Its `errors` entry can be `{"location":"query","field":"unknownFilter","message":"Unsupported filter."}`. Malformed JSON also receives `400`; use a general safe detail and omit `errors` if a field cannot be identified.

## Authentication required

For this example, the protected route accepts Bearer credentials. A `401` response includes its applicable challenge:

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/authentication-required",
  "title": "Authentication required",
  "status": 401,
  "detail": "Provide valid credentials and try again."
}
```

`401` means valid credentials are missing. Refusing a request made with valid but insufficient credentials is a distinct `403 Forbidden` case. The response must not disclose a token or details about the protected order.

## Not found

Example request: `GET /orders/ord_404`.

```http
HTTP/1.1 404 Not Found
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/not-found",
  "title": "Not found",
  "status": 404,
  "detail": "The requested resource was not found."
}
```

Use the same category for other unavailable resources. Do not list private records or suggest other identifiers in the response.

## Conflict

If `customerCode` must be unique and a create request supplies a code already in use:

```http
HTTP/1.1 409 Conflict
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/conflict",
  "title": "Conflict",
  "status": 409,
  "detail": "Choose a different customer code."
}
```

A client should revise this request rather than automatically repeat it unchanged. This response describes a conflict with existing state; it does not specify a duplicate-request or competing-update mechanism.

Verified course plan date: 2026-11-03