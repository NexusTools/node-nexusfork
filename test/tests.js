"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("assert");
const path = require("path");
const http = require("http");
const fs = require("fs");
process.env['HTTP_PORT'] = "8080";
const nexusfork = require("../index");
let nf;
describe("nexusfork", () => {
    it("static website", async () => {
        await new Promise((resolve, reject) => {
            nexusfork(path.resolve(__dirname, "static-website"), function (err, n) {
                if (err) {
                    reject(err);
                    return;
                }
                nf = n;
                resolve();
            });
        });
    });
    it("test static website", async () => {
        const document = await new Promise((resolve, reject) => {
            http.get("http://127.0.0.1:8080/", function (res) {
                let content = "";
                res.on("data", function (chunk) {
                    content += chunk.toString();
                });
                res.on("end", function () {
                    resolve(content);
                });
            }).on('error', reject);
        });
        assert.equal(document, fs.readFileSync(path.resolve(__dirname, "static-website/www", "index.html")).toString());
    });
    it("shutdown static website", async () => {
        expect(nf).toBeDefined();
        await new Promise((resolve, reject) => {
            nf.stop((err) => err ? reject(err) : resolve());
        });
    });
});
/*it("service website", function(done){
    nexusfork(path.resolve(__dirname, "service-website"), done);
});
it("test service website", function(done){
    http.get("http://127.0.0.1:8080/", function(res) {
        var document = "";
        res.on("data", function(chunk) {
            document += chunk;
        });
        res.on("end", function() {
            try {
                assert.equal(document, JSON.stringify({mode:23}));
                done();
            } catch(e) {
                done(e);
            }
        });
    }).on('error', done);
});*/
//# sourceMappingURL=tests.js.map