# deep-copy-keys

Copies the keys of one object into another, including nested objects.

This is a small practice package for trying out code-checking tools, written with Claude. Do not use it in a real project.

```js
const { copyKeys } = require('./index.js');

copyKeys({ db: { host: 'localhost' } }, { db: { port: 5432 } });
// { db: { host: 'localhost', port: 5432 } }
```

Run the tests with `npm test`.
