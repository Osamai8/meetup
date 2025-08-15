export function getStorage<T>(key: string): T | null {
    try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) as T : null;
    } catch (error) {
        console.log(`There was an error getting the store ${key}`, error)
        return null
    }
}
export function setStorage<T>(key: string, value: T) {
    try {
        localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
        console.log(`There was an error setting the store ${key}`, error)
    }
}