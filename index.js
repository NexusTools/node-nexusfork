"use strict";
/// <reference types="node" />
const nexusfork_1 = require("./src/nexusfork");
const _ = require("lodash");
const _export = function (config, cb = _.noop) {
    if (_.isFunction(config)) {
        cb = config;
        config = undefined;
    }
    var nexusfork = new nexusfork_1.NexusFork(config);
    nexusfork.start(function (err) {
        cb(err, nexusfork);
    });
};
const props = {};
const loadables = [
    [
        "service",
        ["Service", "SimpleCommService", "ServiceGroup"]
    ]
];
loadables.forEach(function (loadable) {
    loadable[1].forEach(function (key) {
        props[key] = {
            get: function () {
                const mod = require(loadable[0]);
                const clazz = mod[key];
                Object.defineProperty(_export, key, {
                    enumerable: true,
                    value: clazz
                });
                return clazz;
            },
            enumerable: true,
            configurable: true
        };
    });
});
Object.defineProperties(_export, props);
Object.defineProperty(_export, "NexusFork", {
    enumerable: true,
    value: nexusfork_1.NexusFork
});
module.exports = _export;
//# sourceMappingURL=index.js.map