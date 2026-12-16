export function randomToken() {
    const bytes = new Uint8Array(12);
    if(typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for(let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return '_' + Array.from(bytes, b => b.toString(36).padStart(2, '0')).join('');
}
