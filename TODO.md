# TODO: Add Customer Address to Checkout

## Frontend (Priority 1)
- [x] 1. Update CartContext.jsx (add address state/methods)
- [x] 2. Update CartPage.jsx (add address form + checkout logic)
- [ ] 3. Update frontend/src/services/api.js (add createOrder API call)

## Backend (Priority 2)
- [ ] 4. Create AddressDTO.java
- [ ] 5. Update OrderRequest.java (add address)
- [ ] 6. Update OrderDTO.java
- [ ] 7. Update Order.java (add address fields)
- [ ] 8. Update bakery_schema.sql (ALTER orders table)
- [ ] 9. Update OrderService.java
- [ ] 10. Update OrderController.java

## Payment Methods Added
- [x] Add paymentMethod to CartContext
- [x] Add payment selection UI to CartPage
- [x] Include in checkout API payload

Frontend checkout complete.
More payments: Card, PhonePe, Google Pay, COD.
