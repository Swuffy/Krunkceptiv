import Cheat from './cheat';
import { randomToken } from './random';

let initialized = false;
const RENDERERS_KEY = randomToken();

function initHook() {
    if(initialized) return;
    initialized = true;

    if(!String.prototype.replaceAll) {
        String.prototype.replaceAll = function(pattern: string | RegExp, replacement: string) {
            return Object.prototype.toString.call(pattern).toLowerCase() === '[object regexp]'
                ? this.replace(pattern, replacement)
                : this.replace(new RegExp(pattern as string, 'g'), replacement);
        };
    }

    (window as any)[RENDERERS_KEY] = [];

    const originalDecode = window.TextDecoder.prototype.decode;
    const originalTextDecoder = window.TextDecoder;
    let decodeCounter = 0;

    Object.defineProperty(window, 'TextDecoder', {
        configurable: true,
        get() {
            decodeCounter++;
            if(decodeCounter > 10) return originalTextDecoder;

            return class extends originalTextDecoder {
                decode(input?: any, options?: any) {
                    let text = originalDecode.apply(this, arguments as any);
                    if(typeof text === 'string' && text.length > 600000) {
                        text = text.replaceAll(/([ïíìiî]+)\[['`"](HELPER|addDeathMarker|shoSpdLines)['`"]\]/gi, `((window.${RENDERERS_KEY}.includes($1) ? null : window.${RENDERERS_KEY}.push($1)), $1).$2`);
                    }
                    return text;
                }
            };
        }
    });

    const interval = window.setInterval(() => {
        const renderers = (window as any)[RENDERERS_KEY] as any[];
        if(renderers && renderers.length) {
            new Cheat(renderers[0]);
            window.clearInterval(interval);
        }
    }, 0);
}

if(window.location.protocol.startsWith('http')) {
    Promise.resolve().then(() => initHook());
}