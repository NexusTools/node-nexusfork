"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
function default_1(req, res) {
    res.writeHead(200, {
        contentType: "text/plain"
    });
    req.services.emitWithErrorHandler("test", "test", function (err) {
        res.end("" + err);
    }, 23, function (result) {
        res.end("" + result);
    });
}
//# sourceMappingURL=test.js.map