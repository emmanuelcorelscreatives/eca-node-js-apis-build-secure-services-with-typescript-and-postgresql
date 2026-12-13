# 31. Challenge and review: Reliable request handling

[Course index](../../../../README.md)

## Learning objective

Verify and correct duplicate protection under repeated logical order requests.

## Materials

- [Order replay evidence commands](resources/01-Order-replay-evidence-commands.txt) — Run sequential and near-simultaneous replays while retaining responses and owner-scoped database counts.
- [Duplicate-protection correction guide](resources/02-Duplicate-protection-correction-guide.txt) — Apply a database-backed correction to the existing order create path without creating duplicate order items.

## Check your understanding

Repeated logical requests do not create unintended extra orders.

## Next lesson

Next, test business rules independently of HTTP.
