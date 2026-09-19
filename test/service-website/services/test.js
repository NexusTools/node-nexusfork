"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = require("../../../src/service");
class TestService extends service_1.SimpleCommService {
    constructor() {
        super(...arguments);
        this._queue = [];
    }
    handleCommEmit(onerror, event, ...args) {
        this._logger.info(event, args);
    }
    start0(cb) {
        this._queue = [];
        this._interval = setInterval(() => {
            const queue = this._queue;
            this._queue = [];
            queue.forEach(function (impl) {
                impl();
            });
        }, 2000);
        cb();
    }
    stop0(cb) {
        clearTimeout(this._interval);
        delete this._queue;
        cb();
    }
}
exports.default = TestService;
//# sourceMappingURL=test.js.map