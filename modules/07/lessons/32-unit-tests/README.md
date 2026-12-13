# 32. Unit tests

[Course index](../../../../README.md)

## Learning objective

Test an order business rule independently of HTTP.

## Materials

- [Price function from scene 4](examples/calculate-order-price.ts)
- [Vitest boundary cases from scenes 6 and 8](examples/calculate-order-price.test.ts)

In your existing TypeScript/Vitest project, place both files in `src/orders/`.
Use `vitest run src/orders/calculate-order-price.test.ts` in the existing
unit-test script to avoid discovering database tests. Run typechecking separately.
The source lesson originally had no attached download; these are companion files.

## Test target and evidence


See the [lessons 32–37 testing guide](../../TESTING-GUIDE.md) for setup,
expected results and evidence boundaries.

## Check your understanding

A business rule can be checked quickly without involving transport or storage.

## Next lesson

Next, test migrations and transactions against isolated PostgreSQL data.
