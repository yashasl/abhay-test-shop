# Abhay test shop

**This app has security problems on purpose. Do not deploy it or copy code from it.**

It is a small Express shop used to test Abhay, a tool that finds security problems and proposes fixes. All data is made up. There are no real passwords or keys.

| File | Problem |
|---|---|
| `src/products.js` | SQL injection |
| `src/products.js` | Regular expression injection |
| `src/account.js` | Weak password hash |
| `src/account.js` | Predictable reset token |
| `src/account.js` | Cookie without protection |
| `src/account.js` | Open redirect |
| `src/orders.js` | Path traversal |
| `src/orders.js` | Command injection |
| `src/orders.js` | Code injection |
| `src/orders.js` | Cross-site scripting (XSS) |

The tests check normal behaviour. They pass with the problems in place and should still pass after a good fix.
