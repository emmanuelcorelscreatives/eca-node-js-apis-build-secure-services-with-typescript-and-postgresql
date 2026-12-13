Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 10: Pagination and filtering
Resource: orders-collection.md
Purpose: A reusable collection contract and worked fixture for the order endpoint.

# GET /orders — collection contract

This contract describes collection requests; the worked orders below are illustrative records, not a live API response.

## Query parameters

- `limit`: optional whole number from 1 through 100, inclusive. Default: 20. It caps the number of orders in each response. Reject values outside the range, fractions, and non-numeric values; do not clamp.
- `status`: optional; exactly one of `pending`, `paid`, or `cancelled`, using the written lowercase spelling. Match orders with that status.
- `createdFrom`: optional date and time with a time-zone offset, for example `2026-04-07T10:00:00Z`. Match orders created at or after that instant.
- `cursor`: optional opaque continuation value returned by a previous collection response. Continue with the same `status`, `createdFrom`, and `limit` choices. Start without a cursor when changing those choices.

Each named parameter may occur once. Supported filters are `status` and `createdFrom`. When both are supplied, an order must satisfy both. Unknown query parameters, including `customerId` and `sort`, are not silently ignored.

## Result and order

Return an `items` array containing at most `limit` orders. Return `nextCursor` as an opaque string when another slice is available, or `null` at the end. When no orders match, return `items: []` and `nextCursor: null`.

Filter first; then order by `createdAt DESC, id DESC`; then take the limited slice. The unique `id` breaks ties in `createdAt`. Use a defined, consistent comparison for ids. An order's `createdAt` does not change after creation. The cursor identifies the position after the last returned order under this order and must be checked against the filter and limit choices used to obtain it. Clients return the cursor without editing or interpreting it. This pagination contract does not promise a snapshot of records across requests.

## Illustrative fixture

| id | createdAt | status |
| --- | --- | --- |
| `ord_105` | `2026-04-07T11:00:00Z` | `paid` |
| `ord_104` | `2026-04-07T10:00:00Z` | `pending` |
| `ord_103` | `2026-04-07T10:00:00Z` | `paid` |
| `ord_102` | `2026-04-07T09:00:00Z` | `pending` |
| `ord_101` | `2026-04-07T08:00:00Z` | `paid` |

Under the fixed order, `GET /orders?limit=2` has illustrative slices `[ord_105, ord_104]`, `[ord_103, ord_102]`, and `[ord_101]`. Continuation is available after the first two slices; the final slice has `nextCursor: null`. No token value is shown because the fixture does not generate one.

For `GET /orders?status=paid&limit=2`, the eligible sequence is `[ord_105, ord_103, ord_101]`: the first slice contains `[ord_105, ord_103]`, with `ord_101` remaining. For `GET /orders?status=paid&createdFrom=2026-04-07T10:00:00Z&limit=2`, the eligible sequence is `[ord_105, ord_103]`; that slice ends with `nextCursor: null`.

## Request boundaries

Reject rather than silently reinterpret an unknown parameter, a repeated parameter, an invalid `limit`, an invalid `createdFrom`, or a cursor used with different filter or limit choices. A valid request with no matching orders still has an empty `items` array and `nextCursor: null`. The `limit` cap applies on every slice.

Verified course plan date: 2026-11-03