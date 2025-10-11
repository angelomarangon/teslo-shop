export const sleep = (ms:number = 1000) => {
    return new Promise((resolver) => setTimeout(resolver, ms));
}