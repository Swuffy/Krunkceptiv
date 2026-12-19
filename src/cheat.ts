// @ts-ignore
import ui from './ui.html';
import internalConfig from './config.json';
import { randomToken } from './random';

const UI_PREFIX = randomToken();
const STORAGE_KEY = randomToken();
const ENEMY_CLASS_DATA_PREFIX = UI_PREFIX.slice(1);
const ENEMY_CLASS_ROW_MARKER = `data-${ENEMY_CLASS_DATA_PREFIX}-class-revealed`;
const ENEMY_CLASS_ORIGINAL_TEXT_ATTR = `data-${ENEMY_CLASS_DATA_PREFIX}-original-text`;
const ENEMY_CLASS_ORIGINAL_SRC_ATTR = `data-${ENEMY_CLASS_DATA_PREFIX}-original-src`;
const ENEMY_CLASS_GENERATED_ATTR = `data-${ENEMY_CLASS_DATA_PREFIX}-generated`;
const ENEMY_CLASS_ORIGINAL_TEXT_KEY = `${ENEMY_CLASS_DATA_PREFIX}OriginalText`;
const ENEMY_CLASS_ORIGINAL_SRC_KEY = `${ENEMY_CLASS_DATA_PREFIX}OriginalSrc`;
const ENEMY_CLASS_GENERATED_KEY = `${ENEMY_CLASS_DATA_PREFIX}Generated`;

function parseStoredConfig(raw: string) {
    try { return JSON.parse(raw); } catch {}
    try { return JSON.parse(atob(raw)); } catch {}
    return null;
}

function isCheatConfig(value: any) {
    return value && typeof value === 'object'
        && value.esp && typeof value.esp === 'object'
        && value.silentaim && typeof value.silentaim === 'object'
        && value.smoothaim && typeof value.smoothaim === 'object'
        && value.tracers && typeof value.tracers === 'object';
}

function collectStoredConfigs() {
    const found: { key: string, config: any }[] = [];
    try {
        for(let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if(!key) continue;
            const raw = localStorage.getItem(key);
            if(!raw) continue;
            const parsed = parseStoredConfig(raw);
            if(isCheatConfig(parsed)) found.push({ key, config: parsed });
        }
    } catch {}
    return found;
}

const initialStoredConfigs = collectStoredConfigs();
const initialStoredConfig = initialStoredConfigs.length ? initialStoredConfigs[initialStoredConfigs.length - 1].config : null;
if(initialStoredConfig) {
    try { localStorage.setItem(STORAGE_KEY, btoa(JSON.stringify(initialStoredConfig))); } catch {}
}
for(const entry of initialStoredConfigs) {
    try { localStorage.removeItem(entry.key); } catch {}
}
try {
    localStorage.removeItem('Krunkceptiv');
    localStorage.removeItem('kontraceptiv');
} catch {}

const ENEMY_CLASS_NAMES = [
    'Triggerman', 'Hunter', 'Run N Gun', 'Spray N Pray', 'Vince', 'Detective',
    'Marksman', 'Rocketeer', 'Agent', 'Runner', 'Deagler', 'Bowman', 'Commando',
    'Trooper', 'Survivor', 'Infiltrator'
];
const ENEMY_CLASS_WEAPON_ICONS = [
    'icon_2', 'icon_1', 'icon_4', 'icon_7', 'icon_6', 'icon_5', 'icon_8', 'icon_9',
    'icon_10', 'icon_0', 'icon_11', 'icon_14', 'icon_15', 'icon_19', 'icon_20', 'icon_29'
];
const enemyClassRoster: Record<string, any> = {};

function decodeMessagePack(data: Uint8Array | ArrayBuffer) {
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const textDecoder = new TextDecoder();
    let offset = 0;

    const ensure = (length: number) => {
        if(offset + length > bytes.length) throw new RangeError('Incomplete MessagePack value');
    };
    const readBytes = (length: number) => {
        ensure(length);
        const value = bytes.subarray(offset, offset + length);
        offset += length;
        return value;
    };
    const readString = (length: number) => textDecoder.decode(readBytes(length));
    const readArray = (length: number): any[] => {
        const value = new Array(length);
        for(let i = 0; i < length; i++) value[i] = readValue();
        return value;
    };
    const readMap = (length: number) => {
        const value: Record<string, any> = {};
        for(let i = 0; i < length; i++) value[String(readValue())] = readValue();
        return value;
    };
    const readUint64 = () => {
        ensure(8);
        const high = view.getUint32(offset);
        const low = view.getUint32(offset + 4);
        offset += 8;
        return high * 0x100000000 + low;
    };
    const readInt64 = () => {
        ensure(8);
        const high = view.getInt32(offset);
        const low = view.getUint32(offset + 4);
        offset += 8;
        return high * 0x100000000 + low;
    };
    const readExtension = (length: number) => {
        ensure(length + 1);
        const type = view.getInt8(offset++);
        return { type, data: readBytes(length) };
    };

    function readValue(): any {
        ensure(1);
        const prefix = bytes[offset++];
        if(prefix <= 0x7f) return prefix;
        if(prefix >= 0xe0) return prefix - 0x100;
        if((prefix & 0xe0) === 0xa0) return readString(prefix & 0x1f);
        if((prefix & 0xf0) === 0x90) return readArray(prefix & 0x0f);
        if((prefix & 0xf0) === 0x80) return readMap(prefix & 0x0f);
        switch(prefix) {
            case 0xc0: return null;
            case 0xc2: return false;
            case 0xc3: return true;
            case 0xc4: ensure(1); return readBytes(bytes[offset++]);
            case 0xc5: ensure(2); { const length = view.getUint16(offset); offset += 2; return readBytes(length); }
            case 0xc6: ensure(4); { const length = view.getUint32(offset); offset += 4; return readBytes(length); }
            case 0xc7: ensure(1); return readExtension(bytes[offset++]);
            case 0xc8: ensure(2); { const length = view.getUint16(offset); offset += 2; return readExtension(length); }
            case 0xc9: ensure(4); { const length = view.getUint32(offset); offset += 4; return readExtension(length); }
            case 0xca: ensure(4); { const value = view.getFloat32(offset); offset += 4; return value; }
            case 0xcb: ensure(8); { const value = view.getFloat64(offset); offset += 8; return value; }
            case 0xcc: ensure(1); return bytes[offset++];
            case 0xcd: ensure(2); { const value = view.getUint16(offset); offset += 2; return value; }
            case 0xce: ensure(4); { const value = view.getUint32(offset); offset += 4; return value; }
            case 0xcf: return readUint64();
            case 0xd0: ensure(1); return view.getInt8(offset++);
            case 0xd1: ensure(2); { const value = view.getInt16(offset); offset += 2; return value; }
            case 0xd2: ensure(4); { const value = view.getInt32(offset); offset += 4; return value; }
            case 0xd3: return readInt64();
            case 0xd4: return readExtension(1);
            case 0xd5: return readExtension(2);
            case 0xd6: return readExtension(4);
            case 0xd7: return readExtension(8);
            case 0xd8: return readExtension(16);
            case 0xd9: ensure(1); return readString(bytes[offset++]);
            case 0xda: ensure(2); { const length = view.getUint16(offset); offset += 2; return readString(length); }
            case 0xdb: ensure(4); { const length = view.getUint32(offset); offset += 4; return readString(length); }
            case 0xdc: ensure(2); { const length = view.getUint16(offset); offset += 2; return readArray(length); }
            case 0xdd: ensure(4); { const length = view.getUint32(offset); offset += 4; return readArray(length); }
            case 0xde: ensure(2); { const length = view.getUint16(offset); offset += 2; return readMap(length); }
            case 0xdf: ensure(4); { const length = view.getUint32(offset); offset += 4; return readMap(length); }
            default: throw new TypeError(`Unsupported MessagePack prefix: ${prefix}`);
        }
    }

    return readValue();
}

function captureEnemyClassPacket(packet: any) {
    if(!Array.isArray(packet)) return;
    if(packet[0] === 'cd' && packet[1] && typeof packet[1] === 'object') {
        for(const key of Object.keys(enemyClassRoster)) delete enemyClassRoster[key];
        Object.assign(enemyClassRoster, packet[1]);
    } else if(packet[0] === 'cda') {
        const key = packet[1];
        if(key == null) return;
        if(packet[2]) enemyClassRoster[key] = packet[2];
        else delete enemyClassRoster[key];
    }
}

function inspectEnemyClassMessage(event: MessageEvent) {
    const inspectBuffer = (buffer: ArrayBuffer) => {
        if(!(buffer instanceof ArrayBuffer) || buffer.byteLength === 0) return;
        const lengths = buffer.byteLength > 2 ? [buffer.byteLength - 2, buffer.byteLength] : [buffer.byteLength];
        for(const length of lengths) {
            try {
                const decoded = decodeMessagePack(new Uint8Array(buffer, 0, length));
                captureEnemyClassPacket(decoded);
                return;
            } catch {}
        }
    };
    if(event?.data instanceof ArrayBuffer) {
        inspectBuffer(event.data);
    } else if(typeof Blob !== 'undefined' && event?.data instanceof Blob) {
        event.data.arrayBuffer().then(inspectBuffer).catch(() => {});
    }
}

let enemyClassSocketHooked = false;

(function initEnemyClassNetworkHook() {
    if(enemyClassSocketHooked || !window.WebSocket) return;
    enemyClassSocketHooked = true;

    const NativeWS = window.WebSocket;
    const Patched = function(this: any, url: string, protocols?: any) {
        const ws = protocols !== void 0 ? new NativeWS(url, protocols) : new NativeWS(url);
        ws.addEventListener('message', inspectEnemyClassMessage);
        return ws;
    } as any;
    Patched.prototype = NativeWS.prototype;
    Patched.CONNECTING = NativeWS.CONNECTING;
    Patched.OPEN = NativeWS.OPEN;
    Patched.CLOSING = NativeWS.CLOSING;
    Patched.CLOSED = NativeWS.CLOSED;
    window.WebSocket = Patched;
})();

enum Inputs {
    Frame = 0,
    Delta = 1,
    YDir = 2,
    XDir = 3,
    MoveDir = 4,
    Shoot = 5,
    Scope = 6,
    Jump = 7,
    Reload = 8,
    Crouch = 9,
    WeaponScroll = 10,
    WeaponSwap = 11,
    MoveLock = 12
}

class Cheat {
    overlay: Overlay;
    game: GameManager | null;
    controls: Controls | null;
    renderer: OverlayRenderer | null;
    THREE: (typeof import('three')) | null;
    config: {
        esp: {
            enabled: boolean;
            boxes: boolean;
            nametags: boolean;
            color: string;
        },
        wallbangs: boolean;
        autoReload: boolean;
        yvelBhop: boolean;
        noAdsFov: boolean;
        enemyClasses: boolean;
        silentaim: {
            enabled: boolean;
            fovcheck: {
                enabled: boolean;
                draw: boolean;
                type: number;
                size: number;
                color: string;
                thickness: number;
            };
        };
        smoothaim: {
            enabled: boolean;
            mode: string;
            x: number;
            y: number;
            fovcheck: {
                enabled: boolean;
                draw: boolean;
                type: number;
                size: number;
                color: string;
                thickness: number;
            };
        };
        tracers: {
            enabled: boolean;
            color: string;
            visibleOnly: boolean;
        };
        uiVisible: boolean;
        tabPositions: {
            [key: number]: [number, number];
        };
        openTabs: number[];
        openSections: string[];
    };
    aimbotTarget: AimbotTarget | null;
    me: Player | null;
    canBeSeenKey: string | null;
    ctx: CanvasRenderingContext2D | null;
    canBeSeen = Symbol('canBeSeen');
    inputsHooked = Symbol('inputsHooked');
    adsFovHooked = Symbol('adsFovHooked');
    gameRenderHooked = Symbol('gameRenderHooked');
    tracerLine = Symbol('tracerLine');
    lastObjectLength: number;
    lastWallbangs: boolean;
    inputs: number[];

    constructor(overlay: any) {
        let readConfig: any = initialStoredConfig || {};

        this.config = this.deepMerge({
            esp: {
                enabled: false,
                boxes: false,
                nametags: false,
                color: '#ffffff'
            },
            wallbangs: false,
            autoReload: false,
            yvelBhop: false,
            noAdsFov: false,
            enemyClasses: false,
            silentaim: {
                enabled: false,
                fovcheck: {
                    enabled: false,
                    draw: false,
                    type: 0,
                    size: 0.5,
                    color: '#ffffff',
                    thickness: 2
                }
            },
            smoothaim: {
                enabled: false,
                mode: 'always',
                x: 0.5,
                y: 0.5,
                fovcheck: {
                    enabled: false,
                    draw: false,
                    type: 0,
                    size: 0.5,
                    color: '#ffffff',
                    thickness: 2
                }
            },
            tracers: {
                enabled: false,
                color: '#ffffff',
                visibleOnly: false
            },
            uiVisible: true,
            tabPositions: {},
            openTabs: [],
            openSections: []
        }, readConfig);
        this.saveConfig();
        
        this.overlay = overlay;
        this.ctx = this.overlay.canvas.getContext('2d');
        overlay.render = new Proxy(overlay.render, {
            apply: (target, that, args) => {
                this.game = args[1];
                this.controls = args[2];
                this.renderer = args[3];
                this.THREE = args[3].THREE;
                this.me = args[4];

                if(!args[3][this.adsFovHooked]) {
                    args[3][this.adsFovHooked] = true;
                    args[3].adsFov = new Proxy(args[3].adsFov, {
                        get: (target, prop) => {
                            let num = parseInt(prop.toString());
                            if(isNaN(num)) return target[prop];
                            if(num >= 0 && num < target.length) return this.config.noAdsFov ? 0 : target[prop];
                            return target[prop];
                        }
                    });
                }

                if(!args[3][this.gameRenderHooked]) {
                    args[3][this.gameRenderHooked] = true;
                    args[3].renderer.render = new Proxy(args[3].renderer.render, {
                        apply: (target, that, args) => {
                            this.gameFrame();
                            return target.apply(that, args);
                        }
                    });
                }

                if(!this.canBeSeenKey && this.me) {
                    let meKeys = Object.keys(this.me);
                    this.canBeSeenKey = meKeys[meKeys.indexOf('propID') + 1];
                }

                if(this.me && !this.me[this.inputsHooked]) {
                    this.me[this.inputsHooked] = true;
                    let meKeys = Object.keys(this.me);
                    let procInputs = meKeys[meKeys.indexOf('resetMeleeAnim') + 1];
                    this.me[procInputs] = new Proxy(this.me[procInputs], {
                        apply: (target, that, args) => {
                            this.inputs = args[0];
                            this.inputTick();
                            return target.apply(that, args);
                        },
                    });
                }

                let _r = target.apply(that, args);
                this.overlayFrame();
                return _r;
            }
        });

        const api: any = {
            get: (setting, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) return last[setting];
                else return api.get(split.slice(1).join('.'), last[split[0]]);
            },
            set: (setting, value, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) {
                    last[setting] = value;
                    this.saveConfig();
                }
                else return api.set(split.slice(1).join('.'), value, last[split[0]]);
            },
            toggle: (setting, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) {
                    last[setting] = !last[setting];
                    this.saveConfig();
                }
                else return api.toggle(split.slice(1).join('.'), last[split[0]]);
            },
            dragTab: (event) => {
                if((event.target as HTMLElement).classList.contains('minimize')) return;
                let tab = (event.target as HTMLElement).parentElement;
                if(tab && tab?.classList.contains('header')) tab = tab?.parentElement;
                let container = tab?.parentElement;
                let bounds = tab?.getBoundingClientRect();
                if(!tab || !bounds || !container) return;

                let offset = {
                    x: event.clientX - bounds.left - bounds.width / 2,
                    y: event.clientY - bounds.top
                };

                let mousemove = (event: MouseEvent) => {
                    if(!tab || !container) return;
                    let newX = event.clientX - offset.x;
                    let newY = event.clientY - offset.y;

                    this.config.tabPositions[Array.from(container.children).findIndex(x => x.isSameNode(tab))] = [newX, newY];
                    this.saveConfig();

                    tab.style.left = newX + 'px';
                    tab.style.top = newY + 'px';
                };

                let mouseup = (event: Event) => {
                    document.removeEventListener('mousemove', mousemove);
                    document.removeEventListener('mouseup', mouseup);
                };

                document.addEventListener('mousemove', mousemove);
                document.addEventListener('mouseup', mouseup);
            },
            toggleSection: (element) => {
                element.parentElement?.classList.toggle('open');
                let sectionId = element.id.startsWith(UI_PREFIX) ? element.id.slice(UI_PREFIX.length) : element.id;
                if(this.config.openSections.includes(sectionId)) this.config.openSections.splice(this.config.openSections.indexOf(sectionId), 1);
                else this.config.openSections.push(sectionId);
                this.saveConfig();
            },
            toggleTab: (event) => {
                let target = (event.target as HTMLElement).parentElement;
                if(!target) return;
                let cont = target.parentElement;
                if(!cont) return;

                let index = Array.from(cont.children).findIndex(x => x.isSameNode(target));
                let modules = document.getElementById(UI_PREFIX + '-module-container');
                if(!modules) return;

                if(!this.config.openTabs.includes(index)) {
                    this.config.openTabs.push(index);
                    this.saveConfig();
                    (modules.children[index] as HTMLElement).classList.remove('hidden');
                    target.classList.add('open');
                } else {
                    this.config.openTabs.splice(this.config.openTabs.indexOf(index), 1);
                    this.saveConfig();
                    (modules.children[index] as HTMLElement).classList.add('hidden');
                    target.classList.remove('open');
                }
            }
        };
        (window as any)[UI_PREFIX] = api;

        let container = document.createElement('div');
        container.innerHTML = ui.replaceAll('Krunkceptiv', UI_PREFIX);
        document.body.insertAdjacentElement('afterbegin', container);

        let uiElem = document.getElementById(UI_PREFIX + '');

        if(uiElem) {
            let visible = this.config.uiVisible !== false;
            uiElem.style.transition = '.5s';
            uiElem.style.opacity = visible ? '1' : '0';
            uiElem.style.pointerEvents = visible ? 'all' : 'none';
            uiElem.style.display = visible ? '' : 'none';
        }

        document.addEventListener('keydown', event => {
            if(event.repeat) return;
            if((event.key === internalConfig.menuBind || event.code === internalConfig.menuBind) && uiElem) {
                let visible = uiElem.style.display === 'none';
                if(visible) {
                    uiElem.style.display = '';
                    uiElem.style.opacity = '1';
                    uiElem.style.pointerEvents = 'all';
                } else {
                    uiElem.style.opacity = '0';
                    uiElem.style.pointerEvents = 'none';
                    uiElem.style.display = 'none';
                }
                this.config.uiVisible = visible;
                this.saveConfig();
            }
        });

        let modules = document.getElementById(UI_PREFIX + '-module-container');
        if(modules) {
            for(let i = 0; i < modules.children.length; i++) {
                let tab = (modules.children[i] as HTMLElement);

                if(this.config.tabPositions[i]) {
                    tab.style.left = this.config.tabPositions[i][0] + 'px';
                    tab.style.top = this.config.tabPositions[i][1] + 'px';
                }

                if(this.config.openTabs.includes(i)) tab.classList.remove('hidden');
            }
        }

        let nav = document.getElementById(UI_PREFIX + '-nav');
        if(nav) {
            for(let i = 0; i < nav.children.length; i++) {
                let element = (nav.children[i] as HTMLElement);
                if(this.config.openTabs.includes(i)) element.classList.add('open');
            }
        }

        for(let i = 0; i < this.config.openSections.length; i++) {
            let id = this.config.openSections[i];
            document.getElementById(UI_PREFIX + id)?.parentElement?.classList.add('open');
        }

        if(this.config.esp.enabled) document.getElementById(UI_PREFIX + '.esp.enabled')?.classList.add('on');
        if(this.config.esp.boxes) {
            let boxes = document.getElementById(UI_PREFIX + '.esp.boxes');
            if(boxes) (boxes as HTMLInputElement).checked = true;
        }

        if(this.config.esp.nametags) {
            let nametags = document.getElementById(UI_PREFIX + '.esp.nametags');
            if(nametags) (nametags as HTMLInputElement).checked = true;
        }

        let espColor = document.getElementById(UI_PREFIX + '.esp.color') as HTMLInputElement;
        if(espColor) espColor.value = this.config.esp.color;

        if(this.config.noAdsFov) document.getElementById(UI_PREFIX + '.noAdsFov')?.classList.add('on');
        
        if(this.config.tracers.enabled) document.getElementById(UI_PREFIX + '.tracers.enabled')?.classList.add('on');
        let tracerColor = document.getElementById(UI_PREFIX + '.tracers.color') as HTMLInputElement;
        if(tracerColor) tracerColor.value = this.config.tracers.color;
        let tracerVisibleOnly = document.getElementById(UI_PREFIX + '.tracers.visibleOnly') as HTMLInputElement;
        if(tracerVisibleOnly && this.config.tracers.visibleOnly) tracerVisibleOnly.checked = true;

        if(this.config.silentaim.enabled) document.getElementById(UI_PREFIX + '.silentaim.enabled')?.classList.add('on');
        let silentFovCheck = document.getElementById(UI_PREFIX + '.silentaim.fovcheck.enabled') as HTMLInputElement;
        if(silentFovCheck && this.config.silentaim.fovcheck.enabled) silentFovCheck.checked = true;
        document.getElementById(UI_PREFIX + '.silentaim.fovcheck.type')?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event('click', { bubbles: true }));
        let silentFovDraw = document.getElementById(UI_PREFIX + '.silentaim.fovcheck.draw') as HTMLInputElement;
        if(silentFovDraw && this.config.silentaim.fovcheck.draw) silentFovDraw.checked = true;
        let silentFovColor = document.getElementById(UI_PREFIX + '.silentaim.fovcheck.color') as HTMLInputElement;
        if(silentFovColor) silentFovColor.value = this.config.silentaim.fovcheck.color;
        let silentFovSize = document.getElementById(UI_PREFIX + '.silentaim.fovcheck.size') as HTMLInputElement;
        if(silentFovSize) {
            silentFovSize.value = this.config.silentaim.fovcheck.size.toString();
            silentFovSize.dispatchEvent(new Event('input'));
        }
        let silentFovThickness = document.getElementById(UI_PREFIX + '.silentaim.fovcheck.thickness') as HTMLInputElement;
        if(silentFovThickness) {
            silentFovThickness.value = this.config.silentaim.fovcheck.thickness.toString();
            silentFovThickness.dispatchEvent(new Event('input'));
        }
        
        if(this.config.smoothaim.enabled) document.getElementById(UI_PREFIX + '.smoothaim.enabled')?.classList.add('on');
        let smoothX = document.getElementById(UI_PREFIX + '.smoothaim.x') as HTMLInputElement;
        if(smoothX) {
            smoothX.value = this.config.smoothaim.x.toString();
            smoothX.dispatchEvent(new Event('input'));
        }
        let smoothY = document.getElementById(UI_PREFIX + '.smoothaim.y') as HTMLInputElement;
        if(smoothY) {
            smoothY.value = this.config.smoothaim.y.toString();
            smoothY.dispatchEvent(new Event('input'));
        }
        let smoothMode = document.getElementById(UI_PREFIX + '.smoothaim.mode');
        if(smoothMode) {
            let mode = this.config.smoothaim.mode || 'always';
            let options = Array.from(smoothMode.children) as HTMLElement[];
            let selected = options.find(x => x.dataset.value === mode) || options[0];
            options.forEach(x => x.classList.toggle('selected', x === selected));
            if(selected) {
                let title = smoothMode.parentElement?.children[0]?.children[0];
                if(title) title.textContent = selected.textContent || '';
            }
        }
        let smoothFovCheck = document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.enabled') as HTMLInputElement;
        if(smoothFovCheck && this.config.smoothaim.fovcheck.enabled) smoothFovCheck.checked = true;
        document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.type')?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event('click', { bubbles: true }));
        let smoothFovDraw = document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.draw') as HTMLInputElement;
        if(smoothFovDraw && this.config.smoothaim.fovcheck.draw) smoothFovDraw.checked = true;
        let smoothFovColor = document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.color') as HTMLInputElement;
        if(smoothFovColor) smoothFovColor.value = this.config.smoothaim.fovcheck.color;
        let smoothFovSize = document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.size') as HTMLInputElement;
        if(smoothFovSize) {
            smoothFovSize.value = this.config.smoothaim.fovcheck.size.toString();
            smoothFovSize.dispatchEvent(new Event('input'));
        }
        let smoothFovThickness = document.getElementById(UI_PREFIX + '.smoothaim.fovcheck.thickness') as HTMLInputElement;
        if(smoothFovThickness) {
            smoothFovThickness.value = this.config.smoothaim.fovcheck.thickness.toString();
            smoothFovThickness.dispatchEvent(new Event('input'));
        }

        if(this.config.wallbangs) document.getElementById(UI_PREFIX + '.wallbangs')?.classList.add('on');
        if(this.config.autoReload) document.getElementById(UI_PREFIX + '.autoReload')?.classList.add('on');
        if(this.config.yvelBhop) document.getElementById(UI_PREFIX + '.yvelBhop')?.classList.add('on');
        if(this.config.enemyClasses) document.getElementById(UI_PREFIX + '.enemyClasses')?.classList.add('on');
        this.initEnemyClassReveal();
    }

    saveConfig() {
        try {
            localStorage.setItem(STORAGE_KEY, btoa(JSON.stringify(this.config)));
        } catch {}
    }

    deepMerge(obj1: any, obj2: any) {
        if(!obj1 || !obj2) return obj2 || obj1;
        for (let key in obj2) {
            if(typeof obj2[key] === 'object' && obj2[key]) {
                if(!obj1[key]) obj1[key] = Array.isArray(obj2[key]) ? [] : {};
                this.deepMerge(obj1[key], obj2[key]);
            } else {
                obj1[key] = obj2[key];
            }
        }

        return obj1;
    }

    inFrustum(vector: THREE.Vector3) {
        if(!this.renderer) return false;
        let planes = this.renderer.frustum.planes;
        for(let i = 0; i < 6; i++) if(planes[i].distanceToPoint(vector) < 0) return false;
        return true;
    }

    screenPos(vector: THREE.Vector3, addY: number = 0) {
        if(!this.renderer) return vector.clone();
        vector = vector.clone();
        vector.y += addY;
        vector.project(this.renderer.camera);

        vector.x = (vector.x + 1) * 0.5 * this.overlay.canvas.width;
        vector.y = -(vector.y - 1) * 0.5 * this.overlay.canvas.height;
        return vector;
    }

    normalize(angle: number) {
        return (angle + Math.PI) % (Math.PI * 2) - Math.PI;
    }

    smoothnessMultiplier(smoothFactor: number) {
        if(smoothFactor <= 0) return 1;
        if(smoothFactor > 1) return 0.01 / smoothFactor;
        return 1 - Math.log10(smoothFactor * 9 + 1) * 0.99;
    }

    smoothAimActive() {
        let mode = this.config.smoothaim.mode;
        if(mode === 'scope') return !!this.inputs?.[Inputs.Scope];
        if(mode === 'shoot') return !!this.inputs?.[Inputs.Shoot];
        return true;
    }

    esp(player: Player) {
        if(!this.ctx || !this.config.esp.enabled || player.isYou || !player.active || !player.objInstances || !this.inFrustum(player.objInstances?.position) || (this.me?.team && this.me.team === player.team)) return;

        let bottomPos = this.screenPos(player.objInstances.position);
        let topPos = this.screenPos(player.objInstances.position, player.height);
        let crouchTop = this.screenPos(player.objInstances.position, player.height - player.crouchVal * 3);

        let twoDHeight = ~~(bottomPos.y - crouchTop.y);
        let twoDWidth = ~~(bottomPos.y - topPos.y) * 0.6;

        this.ctx.save();
        if(this.config.esp.boxes) {
            this.ctx.lineWidth = 3;
            this.ctx.strokeStyle = '#000000';
            this.ctx.strokeRect(crouchTop.x - twoDWidth / 2, crouchTop.y, twoDWidth, twoDHeight);

            this.ctx.lineWidth = 2;
            this.ctx.strokeStyle = this.config.esp.color;
            this.ctx.strokeRect(crouchTop.x - twoDWidth / 2, crouchTop.y, twoDWidth, twoDHeight);
        }
        this.ctx.restore();
    }

    anglesTo(from: THREE.Vector3, to: THREE.Vector3, recoil?: number) {
        return [
            Math.atan2(from.x - to.x, from.z - to.z),
            Math.atan2(to.y - from.y, Math.hypot(from.x - to.x, from.z - to.z)) - (recoil || 0)
        ];
    }

    aimbot(target: AimbotTarget) {
        let meVector = this.me?.objInstances?.position.clone();
        let targetVector = target.player.objInstances?.position.clone();

        if(!this.me || !meVector || !targetVector || !this.controls) return;

        meVector.y += this.me.height;
        targetVector.y += target.player.height - target.player.crouchVal * 3 + 0.5;

        let angles = this.anglesTo(meVector, targetVector, this.me.recoilAnimY * 0.3);

        if(this.me.didShoot) this.inputs[Inputs.Shoot] = 0;

        if(this.config.silentaim.enabled && (!this.config.silentaim.fovcheck.enabled || this.inFOV(target.player, this.config.silentaim.fovcheck.type, this.config.silentaim.fovcheck.size)) && this.inputs[Inputs.Shoot] && !this.me.didShoot) {
            this.inputs[Inputs.XDir] = angles[0] * 1e3;
            this.inputs[Inputs.YDir] = angles[1] * 1e3;
        }

        if(this.config.smoothaim.enabled && this.smoothAimActive() && (!this.config.smoothaim.fovcheck.enabled || this.inFOV(target.player, this.config.smoothaim.fovcheck.type, this.config.smoothaim.fovcheck.size))) {
            let curYaw = this.controls.object.rotation.y;
            let curPitch = this.controls.pchObjc.rotation.x;
            let smoothX = this.smoothnessMultiplier(this.config.smoothaim.x);
            let smoothY = this.smoothnessMultiplier(this.config.smoothaim.y);

            let dYaw = Math.atan2(Math.sin(angles[0] - curYaw), Math.cos(angles[0] - curYaw));
            let dPitch = Math.atan2(Math.sin(angles[1] - curPitch), Math.cos(angles[1] - curPitch));

            this.controls.object.rotation.y = curYaw + dYaw * smoothX;
            this.controls.pchObjc.rotation.x = curPitch + dPitch * smoothY;
        }
    }

    aimbotCalc(player: Player, prevTarget: AimbotTarget | null): AimbotTarget | null {
        if(!this.me?.objInstances || !player.active || !player.objInstances || !player.canBeSeen || (this.me.team && this.me.team === player.team)) return prevTarget;

        let distance = this.me?.objInstances?.position.distanceTo(player.objInstances?.position);
        let maxDistance = prevTarget ? distance > prevTarget.maxDistance ? distance : prevTarget.maxDistance : distance;

        let health = this.me.health;
        let maxHealth = prevTarget ? health > prevTarget.maxHealth ? health : prevTarget.maxHealth : health;

        let fovCount = 0;
        if(this.config.silentaim.enabled && (!this.config.silentaim.fovcheck.enabled || this.inFOV(player, this.config.silentaim.fovcheck.type, this.config.silentaim.fovcheck.size))) fovCount++;
        if(this.config.smoothaim.enabled && (!this.config.smoothaim.fovcheck.enabled || this.inFOV(player, this.config.smoothaim.fovcheck.type, this.config.smoothaim.fovcheck.size))) fovCount++;

        let prevFovCount = prevTarget ? prevTarget.fovCount : 0;

        if(fovCount > prevFovCount && fovCount > 0) {
            return {
                player,
                distance,
                fovCount,
                health,
                maxDistance,
                maxHealth
            };
        } else if(fovCount == prevFovCount && fovCount > 0) {
            let prevDistanceF = prevTarget ? (1 - prevTarget.distance / maxDistance) : -1;
            let distanceF = 1 - distance / maxDistance;

            if(distanceF > prevDistanceF) return {
                player,
                distance,
                maxDistance,
                health,
                maxHealth,
                fovCount
            }
            else if(distanceF == prevDistanceF) {
                let prevHealthF = prevTarget ? (1 - prevTarget.health / maxHealth) : -1;
                let healthF = 1 - health / maxHealth;

                if(healthF > prevHealthF) return {
                    player,
                    distance,
                    health,
                    maxDistance,
                    maxHealth,
                    fovCount
                }
            }
        }
        
        return prevTarget;
    }

    inFOV(player: Player, type: number, size: number) {
        if(type == 0 && player.objInstances) return this.inFrustum(player.objInstances.position) && (() => {
            let bottomPos = this.screenPos(player.objInstances.position);
            let topPos = this.screenPos(player.objInstances.position, player.height);
            let crouchTop = this.screenPos(player.objInstances.position, player.height - player.crouchVal * 3);

            let twoDWidth = ~~(bottomPos.y - topPos.y) * 0.6;

            let playerBox = {
                min: {
                    x: bottomPos.x - twoDWidth / 2,
                    y: crouchTop.y
                },
                max: {
                    x: bottomPos.x + twoDWidth / 2,
                    y: bottomPos.y
                }
            };

            let center = {
                x: this.overlay.canvas.width / 2,
                y: this.overlay.canvas.height / 2
            };

            let radius = Math.min(window.innerHeight, window.innerWidth) * size * 0.5;
            let closestX = playerBox.min.x > center.x ? playerBox.min.x : center.x > playerBox.max.x ? playerBox.max.x : center.x;
            let closestY = playerBox.min.y > center.y ? playerBox.min.y : center.y > playerBox.max.y ? playerBox.max.y : center.y;

            return radius ** 2 >= (center.x - closestX) ** 2 + (center.y - closestY) ** 2
        })();
        else if(type == 1 && player.objInstances) return this.inFrustum(player.objInstances.position);

        return false;
    }

    drawFOV(fovcheck: {
        enabled?: boolean,
        draw?: boolean,
        type: number,
        size: number,
        color: string,
        thickness: number
    }) {
        if(!this.ctx) return;

        if(fovcheck.type == 0) {
            let radius = Math.min(window.innerHeight, window.innerWidth) * fovcheck.size * 0.5;
            this.ctx.save();
            this.ctx.strokeStyle = fovcheck.color;
            this.ctx.lineWidth = fovcheck.thickness;
            
            this.ctx.beginPath();
            this.ctx.arc(this.overlay.canvas.width / 2, this.overlay.canvas.height / 2, radius, 0, 2 * Math.PI);
            this.ctx.stroke();
            this.ctx.closePath();
            this.ctx.restore();
        }
    }

    tracerLines: any[] = [];
    tracers(player: Player, crosshairVec: THREE.Vector3) {
        if(!this.renderer) return;
        let tracerLine: any = this.tracerLines.find((x: any) => x.playerId == player.id);
        if((!player.active || (this.me?.team && this.me.team === player.team)) && tracerLine) {
            this.renderer.scene.remove(tracerLine.object);
            this.tracerLines.splice(this.tracerLines.indexOf(tracerLine), 1);
            tracerLine = null;
        }
        if(!this.controls || !this.THREE || !player.active || player.isYou || (this.me?.team && this.me.team === player.team) || !player.objInstances) return;

        let target = player.objInstances.position.clone();
        let camera = this.renderer.camera;
        let viewPos = target.clone().applyMatrix4(camera.matrixWorldInverse);
        if(viewPos.z >= 0) {
            let dirLen = Math.hypot(viewPos.x, viewPos.y) || 1;
            let dirX = viewPos.x / dirLen;
            let dirY = viewPos.y / dirLen;
            if(viewPos.x === 0 && viewPos.y === 0) dirX = 1;
            target.set(dirX * 1000, dirY * 1000, -1).applyMatrix4(camera.matrixWorld);
        }

        let points = [
            crosshairVec,
            target
        ]

        if(!tracerLine) {
            tracerLine = {
                playerId: player.id,
                object: new this.THREE.Line()
            };
            tracerLine.object.frustumCulled = false;
            tracerLine.object.renderOrder = 9999;
            tracerLine.object.material.transparent = true;
            tracerLine.object.material.depthTest = false;
            tracerLine.object.material.depthWrite = false;
            tracerLine.object.material.fog = false;

            this.renderer.scene.add(tracerLine.object);
            this.tracerLines.push(tracerLine);
        }

        tracerLine.object.visible = this.config.tracers.visibleOnly ? player.canBeSeen : true;
        tracerLine.object.geometry.setFromPoints(points);
        tracerLine.object.material.color.set(this.config.tracers.color);
        tracerLine.object.material.needsUpdate = true;
    }

    gameFrame() {
        if(!this.game || !this.renderer || !this.controls || !this.THREE) return;
        let players = this.game?.players.list;
        let remove: any[] = [...this.tracerLines];

        let crosshairVec = new this.THREE.Vector3();
        let worldDir = new this.THREE.Vector3(0, 0, 0);
        this.renderer.camera.getWorldPosition(crosshairVec);
        this.renderer.camera.getWorldDirection(worldDir);
        crosshairVec.add(worldDir);

        if(this.config.tracers.enabled) for(let i = 0; i < players.length; i++) {
            this.tracers(players[i], crosshairVec);
            let removeIndex = remove.findIndex(x => x.playerId == players[i].id);
            if(removeIndex >= 0) remove.splice(removeIndex, 1);
        }

        for(let i = 0; i < remove.length; i++) {
            this.tracerLines.splice(this.tracerLines.indexOf(remove[i]), 1);
            this.renderer?.scene.remove(remove[i].object);
        }
    }

    overlayFrame() {
        if(!this.game) return;
        if(!this.me) this.lastWallbangs = !this.lastWallbangs;
        let players = this.game.players.list;
        let target: AimbotTarget | null = null;

        let mapObjects = this.game.map.manager.objects;
        if(this.lastObjectLength != mapObjects.length || this.lastWallbangs !== this.config.wallbangs) for(let i = 0; i < mapObjects.length; i++) {
            if(mapObjects[i].penetrable) mapObjects[i].transparent = this.config.wallbangs;
        }
        this.lastObjectLength = mapObjects.length;
        this.lastWallbangs = this.config.wallbangs;

        for(let i = 0; i < players.length; i++) {
            let player = players[i];

            try {
                Object.defineProperty(player, 'canBeSeen', {
                    get: () => player[this.canBeSeen],
                    set: v => player[this.canBeSeen] = v
                });

                if(this.canBeSeenKey) Object.defineProperty(player, this.canBeSeenKey, {
                    get: () => this.config.esp.enabled && this.config.esp.nametags ? true : player[this.canBeSeen],
                    set: v => player[this.canBeSeen] = v
                });
            } catch {}

            this.esp(player);
            target = this.aimbotCalc(player, target);
        }

        this.aimbotTarget = target;
        if(this.config.silentaim.enabled && this.config.silentaim.fovcheck.enabled && this.config.silentaim.fovcheck.draw) this.drawFOV(this.config.silentaim.fovcheck);
        if(this.config.smoothaim.enabled && this.config.smoothaim.fovcheck.enabled && this.config.smoothaim.fovcheck.draw) this.drawFOV(this.config.smoothaim.fovcheck);
    }

    enemyClassTimer: number | null = null;

    getEnemyClassInfo(game: any, player: any) {
        const classIndex = Number(player?.c ?? player?.classIndex ?? player?.classId ?? player?.classID);
        if(!Number.isInteger(classIndex) || classIndex < 0) return null;

        const classes = game?.classConfig || game?.classes || (window as any).__ui?.classConfig || [];
        const classInfo = classes[classIndex];
        const weaponIndex = player.loadout?.[0] ?? classInfo?.loadout?.[0];
        const weapon = game?.weaponConfig?.[weaponIndex] || player.weapon;
        return {
            classIndex,
            className: classInfo?.name || ENEMY_CLASS_NAMES[classIndex] || `Class ${classIndex}`,
            weaponIcon: typeof weapon?.icon === 'string' ? weapon.icon : ENEMY_CLASS_WEAPON_ICONS[classIndex] || ''
        };
    }

    getEnemyClassSyncedEnemies(enemyTeam: number) {
        return Object.values(enemyClassRoster)
            .filter((record: any) => record && record.a && Number(record.t) === enemyTeam && this.getEnemyClassInfo(null, record));
    }

    getEnemyClassAssetUrl(root: ParentNode, folder: string, fileName: string) {
        const marker = `/textures/${folder}/`;
        const reference = root.querySelector(`img[src*="${marker}"]`) as HTMLImageElement | null;
        try {
            const url = new URL(reference?.src || marker + fileName, location.href);
            const markerIndex = url.pathname.indexOf(marker);
            url.pathname = (markerIndex >= 0 ? url.pathname.slice(0, markerIndex) : '') + marker + fileName;
            return url.href;
        } catch {
            return marker + fileName;
        }
    }

    rememberEnemyClassValue(element: HTMLElement, key: string, value: string) {
        if(!(key in element.dataset)) element.dataset[key] = value || '__empty__';
    }

    restoreEnemyClassRow(row: Element) {
        const classElement = row.querySelector(`.compPLstCl[${ENEMY_CLASS_ORIGINAL_TEXT_ATTR}]`) as HTMLElement | null;
        if(classElement) {
            classElement.textContent = classElement.dataset[ENEMY_CLASS_ORIGINAL_TEXT_KEY] === '__empty__' ? '' : classElement.dataset[ENEMY_CLASS_ORIGINAL_TEXT_KEY] || '';
            delete classElement.dataset[ENEMY_CLASS_ORIGINAL_TEXT_KEY];
        }

        const portrait = row.querySelector(`.compPLstIcn[${ENEMY_CLASS_ORIGINAL_SRC_ATTR}]`) as HTMLImageElement | null;
        if(portrait) {
            portrait.src = portrait.dataset[ENEMY_CLASS_ORIGINAL_SRC_KEY] === '__empty__' ? '' : portrait.dataset[ENEMY_CLASS_ORIGINAL_SRC_KEY] || '';
            delete portrait.dataset[ENEMY_CLASS_ORIGINAL_SRC_KEY];
        }

        row.querySelectorAll(`.compPlWpIcn[${ENEMY_CLASS_GENERATED_ATTR}]`).forEach(image => image.remove());
        row.removeAttribute(ENEMY_CLASS_ROW_MARKER);
    }

    revealEnemyClassRow(root: ParentNode, row: Element, player: any, game: any) {
        const info = this.getEnemyClassInfo(game, player);
        if(!info) return false;

        const classElement = row.querySelector('.compPLstCl') as HTMLElement | null;
        if(classElement) {
            this.rememberEnemyClassValue(classElement, ENEMY_CLASS_ORIGINAL_TEXT_KEY, classElement.textContent || '');
            classElement.textContent = info.className;
        }

        const portrait = row.querySelector('.compPLstIcn') as HTMLImageElement | null;
        if(portrait) {
            this.rememberEnemyClassValue(portrait, ENEMY_CLASS_ORIGINAL_SRC_KEY, portrait.getAttribute('src') || '');
            portrait.src = this.getEnemyClassAssetUrl(root, 'classes', `icon_${info.classIndex}.png`);
        }

        const weaponHolder = row.querySelector('.compPlWepsL, .compPlWepsR');
        if(weaponHolder && info.weaponIcon) {
            let image = weaponHolder.querySelector('.compPlWpIcn') as HTMLImageElement | null;
            if(!image) {
                image = document.createElement('img');
                image.className = 'compPlWpIcn';
                image.dataset[ENEMY_CLASS_GENERATED_KEY] = '1';
                weaponHolder.appendChild(image);
            }
            const fileName = info.weaponIcon.endsWith('.png') ? info.weaponIcon : `${info.weaponIcon}.png`;
            image.src = this.getEnemyClassAssetUrl(root, 'weapons', fileName);
        }

        row.setAttribute(ENEMY_CLASS_ROW_MARKER, String(player.id ?? player.sid ?? info.classIndex));
        return true;
    }

    getEnemyClassLocalTeam(leftList: HTMLElement, rightList: HTMLElement, players: any[]) {
        const local = players.find((player: any) => player?.isYou);
        const localTeam = Number(local?.team);
        if(localTeam === 1 || localTeam === 2) return localTeam;
        if(leftList.querySelector('.compSwpTmB')?.textContent?.includes('Leave Team')) return 1;
        if(rightList.querySelector('.compSwpTmB')?.textContent?.includes('Leave Team')) return 2;
        return 0;
    }

    updateEnemyClasses() {
        if(!this.config.enemyClasses) {
            document.querySelectorAll(`[${ENEMY_CLASS_ROW_MARKER}]`).forEach(row => this.restoreEnemyClassRow(row));
            return;
        }

        const leftList = document.getElementById('compPlListL');
        const rightList = document.getElementById('compPlListR');
        if(!leftList || !rightList || (!leftList.querySelector('.compPlLitL') && !rightList.querySelector('.compPlLitR'))) {
            document.querySelectorAll(`[${ENEMY_CLASS_ROW_MARKER}]`).forEach(row => this.restoreEnemyClassRow(row));
            return;
        }

        const game = (window as any).__ui?.Game || this.game;
        const players = game?.players?.list || [];
        const localTeam = this.getEnemyClassLocalTeam(leftList, rightList, players);
        if(!localTeam) return;

        const enemyTeam = localTeam === 1 ? 2 : 1;
        const syncedPlayers = this.getEnemyClassSyncedEnemies(enemyTeam);
        const enemyPlayers = syncedPlayers.length
            ? syncedPlayers
            : players.filter((player: any) => player && !player.isYou && Number(player.team) === enemyTeam && this.getEnemyClassInfo(game, player));
        const enemyRows = Array.from(
            (enemyTeam === 1 ? leftList : rightList).querySelectorAll(enemyTeam === 1 ? '.compPlLitL' : '.compPlLitR')
        );

        enemyRows.forEach((row, index) => {
            const player = enemyPlayers[index];
            if(player) this.revealEnemyClassRow(document, row, player, game);
            else if(row.hasAttribute(ENEMY_CLASS_ROW_MARKER)) this.restoreEnemyClassRow(row);
        });
    }

    initEnemyClassReveal() {
        if(this.enemyClassTimer !== null) return;
        this.enemyClassTimer = window.setInterval(() => {
            try {
                this.updateEnemyClasses();
            } catch {}
        }, 100);
    }

    autoReloadUntil = 0;

    inputTick() {
        if(this.config.yvelBhop && this.me && this.inputs && this.inputs[Inputs.Jump]) {
            let yVelocity = (this.me as any).velocity?.y ?? 0;
            if(yVelocity < 0) {
                this.inputs[Inputs.Crouch] = 1;
                this.inputs[Inputs.Jump] = 0;
            } else {
                this.inputs[Inputs.Crouch] = 0;
                this.inputs[Inputs.Jump] = this.me.didJump ? 0 : 1;
            }
        }
        if(this.config.autoReload && this.me && this.inputs) {
            let ammos = (this.me as any).ammos;
            let loadoutIndex = (this.me as any).loadoutIndex ?? 0;
            if(Array.isArray(ammos) && !ammos[loadoutIndex]) {
                let frame = this.inputs[Inputs.Frame] || 0;
                if(this.autoReloadUntil === 0 || frame < this.autoReloadUntil) {
                    this.inputs[Inputs.Reload] = 1;
                    if(this.autoReloadUntil === 0) this.autoReloadUntil = frame + 5;
                }
            } else {
                this.autoReloadUntil = 0;
            }
        }
        if(this.aimbotTarget) this.aimbot(this.aimbotTarget);
    }
}

export default Cheat;