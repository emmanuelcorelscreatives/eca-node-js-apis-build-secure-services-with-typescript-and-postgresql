Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 8: Resource design
Resource: resource-map.md
Purpose: A copyable resource map for the order-management example.

Customer: a person or organization placing orders
Order: one customer's purchase request
Item: one product and quantity within one order
Order.customerId -> Customer.id
Item.orderId -> Order.id

GET /customers -> browse customer records
GET /customers/{customerId} -> read one customer's details
POST /customers -> create a customer
PATCH /customers/{customerId} -> change selected customer details
DELETE /customers/{customerId} -> remove a customer with no orders

GET /orders -> browse compact order records
GET /orders/{orderId} -> read one order, including its items
POST /orders -> create a draft order for customerId with initial items (productId, quantity)
PATCH /orders/{orderId} -> change selected order details, such as deliveryNote
DELETE /orders/{orderId} -> remove a draft order and its items, not its customer

GET /orders/{orderId}/items -> read the order's items
GET /orders/{orderId}/items/{itemId} -> read one item in that order
POST /orders/{orderId}/items -> add an item to an existing draft order
PATCH /orders/{orderId}/items/{itemId} -> change selected item details, such as quantity
DELETE /orders/{orderId}/items/{itemId} -> remove that item, not the order

Example identifiers: cust_12, ord_41, item_7
GET /customers/cust_12
GET /orders/ord_41
POST /orders/ord_41/items
PATCH /orders/ord_41/items/item_7
DELETE /orders/ord_41/items/item_7

Verified course plan date: 2026-11-03