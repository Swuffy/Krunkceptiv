// @ts-ignore
import ui from './ui.html';
import internalConfig from './config.json';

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
        noAdsFov: boolean;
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
        let readConfig: any = {};
        try { readConfig = JSON.parse(localStorage.Krunkceptiv) }
        catch {}

        this.config = this.deepMerge({
            esp: {
                enabled: false,
                boxes: false,
                nametags: false,
                color: '#ffffff'
            },
            wallbangs: false,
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
            tabPositions: {},
            openTabs: [],
            openSections: []
        }, readConfig);
        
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
                            let _r = target.apply(that, args);
                            this.gameFrame();
                            return _r;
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

        window.Krunkceptiv = {
            get: (setting, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) return last[setting];
                else return window.Krunkceptiv.get(split.slice(1).join('.'), last[split[0]]);
            },
            set: (setting, value, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) {
                    last[setting] = value;
                    this.saveConfig();
                }
                else return window.Krunkceptiv.set(split.slice(1).join('.'), value, last[split[0]]);
            },
            toggle: (setting, last?: any) => {
                if(!last) last = this.config;
                let split = setting.split('.');
                if(split.length == 1) {
                    last[setting] = !last[setting];
                    this.saveConfig();
                }
                else return window.Krunkceptiv.toggle(split.slice(1).join('.'), last[split[0]]);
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
                if(this.config.openSections.includes(element.id)) this.config.openSections.splice(this.config.openSections.indexOf(element.id), 1);
                else this.config.openSections.push(element.id);
                this.saveConfig();
            },
            toggleTab: (event) => {
                let target = (event.target as HTMLElement).parentElement;
                if(!target) return;
                let cont = target.parentElement;
                if(!cont) return;

                let index = Array.from(cont.children).findIndex(x => x.isSameNode(target));
                let modules = document.getElementById('Krunkceptiv-module-container');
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

        let container = document.createElement('div');
        container.innerHTML = ui;
        document.body.insertAdjacentElement('afterbegin', container);

        let uiElem = document.getElementById('Krunkceptiv');

        if(uiElem) {
            uiElem.style.transition = '.5s';
            uiElem.style.opacity = '0';
            uiElem.style.pointerEvents = 'none';
        }

        document.addEventListener('keydown', event => {
            if(event.key === internalConfig.menuBind && uiElem) {
                if(uiElem.style.opacity === '0') {
                    uiElem.style.opacity = '1';
                    uiElem.style.pointerEvents = 'all';
                } else {
                    uiElem.style.opacity = '0';
                    uiElem.style.pointerEvents = 'none';
                }
            }
        });

        let modules = document.getElementById('Krunkceptiv-module-container');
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

        let nav = document.getElementById('Krunkceptiv-nav');
        if(nav) {
            for(let i = 0; i < nav.children.length; i++) {
                let element = (nav.children[i] as HTMLElement);
                if(this.config.openTabs.includes(i)) element.classList.add('open');
            }
        }

        for(let i = 0; i < this.config.openSections.length; i++) {
            let id = this.config.openSections[i];
            document.getElementById(id)?.parentElement?.classList.add('open');
        }

        if(this.config.esp.enabled) document.getElementById('Krunkceptiv.esp.enabled')?.classList.add('on');
        if(this.config.esp.boxes) {
            let boxes = document.getElementById('Krunkceptiv.esp.boxes');
            if(boxes) (boxes as HTMLInputElement).checked = true;
        }

        if(this.config.esp.nametags) {
            let nametags = document.getElementById('Krunkceptiv.esp.nametags');
            if(nametags) (nametags as HTMLInputElement).checked = true;
        }

        let espColor = document.getElementById('Krunkceptiv.esp.color') as HTMLInputElement;
        if(espColor) espColor.value = this.config.esp.color;

        if(this.config.noAdsFov) document.getElementById('Krunkceptiv.noAdsFov')?.classList.add('on');
        
        if(this.config.tracers.enabled) document.getElementById('Krunkceptiv.tracers.enabled')?.classList.add('on');
        let tracerColor = document.getElementById('Krunkceptiv.tracers.color') as HTMLInputElement;
        if(tracerColor) tracerColor.value = this.config.tracers.color;
        let tracerVisibleOnly = document.getElementById('Krunkceptiv.tracers.visibleOnly') as HTMLInputElement;
        if(tracerVisibleOnly && this.config.tracers.visibleOnly) tracerVisibleOnly.checked = true;

        if(this.config.silentaim.enabled) document.getElementById('Krunkceptiv.silentaim.enabled')?.classList.add('on');
        let silentFovCheck = document.getElementById('Krunkceptiv.silentaim.fovcheck.enabled') as HTMLInputElement;
        if(silentFovCheck && this.config.silentaim.fovcheck.enabled) silentFovCheck.checked = true;
        document.getElementById('Krunkceptiv.silentaim.fovcheck.type')?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event('click', { bubbles: true }));
        let silentFovDraw = document.getElementById('Krunkceptiv.silentaim.fovcheck.draw') as HTMLInputElement;
        if(silentFovDraw && this.config.silentaim.fovcheck.draw) silentFovDraw.checked = true;
        let silentFovColor = document.getElementById('Krunkceptiv.silentaim.fovcheck.color') as HTMLInputElement;
        if(silentFovColor) silentFovColor.value = this.config.silentaim.fovcheck.color;
        let silentFovSize = document.getElementById('Krunkceptiv.silentaim.fovcheck.size') as HTMLInputElement;
        if(silentFovSize) {
            silentFovSize.value = this.config.silentaim.fovcheck.size.toString();
            silentFovSize.dispatchEvent(new Event('input'));
        }
        let silentFovThickness = document.getElementById('Krunkceptiv.silentaim.fovcheck.thickness') as HTMLInputElement;
        if(silentFovThickness) {
            silentFovThickness.value = this.config.silentaim.fovcheck.thickness.toString();
            silentFovThickness.dispatchEvent(new Event('input'));
        }
        
        if(this.config.smoothaim.enabled) document.getElementById('Krunkceptiv.smoothaim.enabled')?.classList.add('on');
        let smoothX = document.getElementById('Krunkceptiv.smoothaim.x') as HTMLInputElement;
        if(smoothX) {
            smoothX.value = this.config.smoothaim.x.toString();
            smoothX.dispatchEvent(new Event('input'));
        }
        let smoothY = document.getElementById('Krunkceptiv.smoothaim.y') as HTMLInputElement;
        if(smoothY) {
            smoothY.value = this.config.smoothaim.y.toString();
            smoothY.dispatchEvent(new Event('input'));
        }
        let smoothFovCheck = document.getElementById('Krunkceptiv.smoothaim.fovcheck.enabled') as HTMLInputElement;
        if(smoothFovCheck && this.config.smoothaim.fovcheck.enabled) smoothFovCheck.checked = true;
        document.getElementById('Krunkceptiv.smoothaim.fovcheck.type')?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event('click', { bubbles: true }));
        let smoothFovDraw = document.getElementById('Krunkceptiv.smoothaim.fovcheck.draw') as HTMLInputElement;
        if(smoothFovDraw && this.config.smoothaim.fovcheck.draw) smoothFovDraw.checked = true;
        let smoothFovColor = document.getElementById('Krunkceptiv.smoothaim.fovcheck.color') as HTMLInputElement;
        if(smoothFovColor) smoothFovColor.value = this.config.smoothaim.fovcheck.color;
        let smoothFovSize = document.getElementById('Krunkceptiv.smoothaim.fovcheck.size') as HTMLInputElement;
        if(smoothFovSize) {
            smoothFovSize.value = this.config.smoothaim.fovcheck.size.toString();
            smoothFovSize.dispatchEvent(new Event('input'));
        }
        let smoothFovThickness = document.getElementById('Krunkceptiv.smoothaim.fovcheck.thickness') as HTMLInputElement;
        if(smoothFovThickness) {
            smoothFovThickness.value = this.config.smoothaim.fovcheck.thickness.toString();
            smoothFovThickness.dispatchEvent(new Event('input'));
        }

        if(this.config.wallbangs) document.getElementById('Krunkceptiv.wallbangs')?.classList.add('on');
    }

    saveConfig() {
        localStorage.Krunkceptiv = JSON.stringify(this.config);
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

        if(this.config.smoothaim.enabled && (!this.config.smoothaim.fovcheck.enabled || this.inFOV(target.player, this.config.smoothaim.fovcheck.type, this.config.smoothaim.fovcheck.size))) {
            let dx = this.normalize(angles[0] - this.normalize(this.controls.object.rotation.y));
            let dy = this.normalize(angles[1] - this.normalize(this.controls.pchObjc.rotation.x));

            let moveX = Math.min(0.1 - (this.config.smoothaim.x / 10), Math.abs(dx));
            let moveY = Math.min(0.1 - (this.config.smoothaim.y / 10), Math.abs(dy));

            if(dx < 0) moveX *= -1;
            if(dy < 0) moveY *= -1;

            this.controls.object.rotation.y += moveX;
            this.controls.pchObjc.rotation.x += moveY;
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

        let points = [
            crosshairVec,
            player.objInstances.position.clone()
        ]

        if(!tracerLine) {
            tracerLine = {
                playerId: player.id,
                object: new this.THREE.Line()
            };
            tracerLine.object.frustumCulled = false;
            tracerLine.object.depthTest = false;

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

        let crosshairVec = this.controls.object.position.clone();
        let worldDir = new this.THREE.Vector3(0, 0, 0);
        this.renderer.camera.getWorldDirection(worldDir);
        crosshairVec.add(worldDir);

        if(this.config.tracers.enabled) for(let i = 0; i < players.length; i++) {
            this.tracers(players[i], crosshairVec);
            remove.splice(remove.findIndex(x => x.playerId == players[i].id), 1);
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

    inputTick() {
        if(this.aimbotTarget) this.aimbot(this.aimbotTarget);
    }
}

export default Cheat;