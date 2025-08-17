| ID         | Title                         | Steps                                                                 | Expected Result                                 |
|------------|-------------------------------|-----------------------------------------------------------------------|-------------------------------------------------|
| LOGIN-001  | Login with valid credentials  | Go /; fill user+pass; click Login                                     | URL includes /inventory; "Products" visible     |
| LOGIN-002  | Login with invalid password   | Go /; user ok + wrong pass; click Login                               | Error banner visible with "Epic sadface"        |
| CART-001   | Add product to cart           | Login; click "Add to cart" backpack                                   | Cart badge shows 1                              |
| CART-002   | Remove product from cart      | Login; add bike light; go to cart; remove                             | No .cart_item in cart                           |
| API-001    | Health check JSONPlaceholder  | GET /posts/1                                                          | Status 200; body has id=1, userId, title        |
