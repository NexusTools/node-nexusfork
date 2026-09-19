import assert = require("assert");
import path = require('path');
import http = require("http");
import fs = require("fs");

process.env['HTTP_PORT'] = "8080";

import nexusfork = require("../index");
import { NexusFork } from "../src/nexusfork";

let nf: NexusFork | undefined;

describe("nexusfork", () => {
    it("static website", async () => {
        await new Promise<void>((resolve, reject) => {
            nexusfork(path.resolve(__dirname, "static-website"), function(err, n) {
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
        const document = await new Promise<string>((resolve, reject) => {
            http.get("http://127.0.0.1:8080/", function(res) {
                let content = "";
                res.on("data", function(chunk) {
                    content += chunk.toString();
                });
                res.on("end", function() {
                    resolve(content);
                });
            }).on('error', reject);
        });

        assert.equal(document, fs.readFileSync(path.resolve(__dirname, "static-website/www", "index.html")).toString());
    });

    it("shutdown static website", async () => {
        expect(nf).toBeDefined();
        await new Promise<void>((resolve, reject) => {
            nf!.stop((err) => err ? reject(err) : resolve());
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
