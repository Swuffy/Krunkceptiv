interface Window {
    renderers: any[];
    Krunkceptiv: {
        get: (setting: string, last?: any) => void;
        set: (setting: string, value: any, last?: any) => void;
        toggle: (setting: string, last?: any) => void;
        dragTab: (event: MouseEvent) => void;
        toggleSection: (element: HTMLElement) => void;
        toggleTab: (event: MouseEvent) => void;
    };
}

interface String {
    replaceAll: (str: string | RegExp, newStr: string) => string;
}

interface Player {
    id: number;
    height: number;
    objInstances?: THREE.Object3D;
    isYou: boolean;
    name: string;
    alias: string;
    clan: string | number;
    team?: number;
    crouchVal: number;
    active: boolean;
    health: number;
    maxHealth: number;
    canBeSeen: boolean;
    recoilAnimY: number;
    didShoot: boolean;
    didJump?: boolean;
    velocity?: THREE.Vector3;
}

interface GameManager {
    players: PlayerManager;
    map: Maps;
}

interface Maps {
    manager: MapManager;
}

interface MapManager {
    objects: any[];
}

interface PlayerManager {
    list: Player[];
}

interface OverlayRenderer {
    THREE: typeof import('three');
    camera: THREE.Camera;
    frustum: THREE.Frustum;
    scene: THREE.Scene;
}

interface Controls {
    object: THREE.Object3D;
    pchObjc: THREE.Object3D;
}

interface AimbotTarget {
    player: Player;
    distance: number;
    maxDistance: number;
    health: number;
    maxHealth: number;
    fovCount: number;
}

interface Overlay {
    canvas: HTMLCanvasElement;
}