const { build } = require('esbuild');
const { readFileSync, writeFileSync } = require('fs');

let buildCheat = async () => {
    await build({
        bundle: true,
        minify: true,
        outfile: `${__dirname}/bundle.user.js`,
        platform: 'browser',
        entryPoints: ['src/index.ts'],
        loader: {
            '.html': 'text'
        },
        plugins: [
            {
                name: 'Append userscript header',
                setup: build => {
                    build.onEnd(result => {
                        let data = readFileSync(build.initialOptions.outfile);
                        let header = Buffer.from(
                        `// ==UserScript==
                        // @name         Krunkceptiv
                        // @version      1.0.0
                        // @description  A krunker cheat
                        // @author       used to be used to be z3db0y
                        // @match        *://*.krunker.io/*
                        // @icon         https://www.google.com/s2/favicons?sz=64&domain=krunker.io
                        // @grant        none
                        // @run-at       document-start
                        // ==/UserScript==\n`.split('\n').map(x => x.trim()).join('\n'));
                        writeFileSync(build.initialOptions.outfile, Buffer.concat([header, data]));
                    });
                }
            }
        ]
    });
};

module.exports = buildCheat;
if(require.main === module) buildCheat();