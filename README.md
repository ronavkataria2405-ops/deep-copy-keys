# deep-copy-keys

Copies the keys of one object into another, including nested objects.

**Deliberately unsafe.** This practice package contains a security mistake on purpose, for trying out code-checking tools. It was written with Claude. Do not use it in a real project. It is not published to npm.

```js
const { copyKeys } = require('./index.js');

copyKeys({ db: { host: 'localhost' } }, { db: { port: 5432 } });
// { db: { host: 'localhost', port: 5432 } }
```

Run the tests with `npm test`.
