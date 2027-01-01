[![Package Version](https://img.shields.io/npm/v/nexusfork.svg)](https://www.npmjs.org/package/nexusfork) [![Build Status](https://travis-ci.org/NexusTools/node-nexusfork.svg)](https://travis-ci.org/NexusTools/node-nexusfork) [![Coverage Status](https://img.shields.io/coveralls/NexusTools/node-nexusfork.svg)](https://coveralls.io/r/NexusTools/node-nexusfork?branch=master) [![Apache License 2.0](http://img.shields.io/hexpm/l/plug.svg)](http://www.apache.org/licenses/LICENSE-2.0.html) [![Gratipay Tips](https://img.shields.io/gratipay/NexusTools.svg)](https://gratipay.com/NexusTools/)

node-nexusfork
--------------
Easily setup a cluster based http server using express and vhost.

Run the sample website
----------------------

Use Node.js 18 or later and npm 9 or later. From the root of a checkout,
install the runtime dependencies.

```sh
npm install --omit=dev --ignore-scripts
```

Save this as `serve.cjs` beside `index.js`. Set `WORKER_COUNT` before
loading NexusFork so the example runs in a single process. `HTTP_HOST`
keeps the server on the loopback interface, and `HTTP_PORT` selects
port 8080.

```js
process.env.WORKER_COUNT = '1';
process.env.HTTP_HOST = '127.0.0.1';
process.env.HTTP_PORT = '8080';

const path = require('node:path');
const nexusfork = require('./index.js');

nexusfork(path.join(__dirname, 'test', 'static-website'), (err, server) => {
    if (err) throw err;
    console.log('Listening at http://127.0.0.1:8080/');
    process.once('SIGINT', () => {
        server.stop(err => {
            if (err) throw err;
        });
    });
});
```

Run `node serve.cjs`, then open <http://127.0.0.1:8080/>. The page should
show **Test**. Press Ctrl+C to stop the server.

Serve your own files
--------------------

Pass the directory containing your site's `package.json` as the first
argument to `nexusfork`. In that file, set `"wwwroot": "www"` and put
your home page in `www/index.html`. NexusFork resolves the path relative
to the site's `package.json`. See the [sample configuration](test/static-website/package.json)
and [page](test/static-website/www/index.html).

legal
-----
node-nexusfork is licensed under [Apache License 2.0](LICENSE.md)
