export class HashMap {
    constructor() {

    }

    hash(key) {
        // hash(key) takes a key and produces a 
        // hash code with it.
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i)
        }
        return hashCode;
    }

    set(key, value) {

    }

    get(key) {
        // get(key) takes one argument as a key and 
        // returns the value that is assigned to 
        // this key. If a key is not found, return null.
    }

    has(key) {
        // has(key) takes a key as an argument and returns 
        // true or false based on whether or not the key is 
        // in the hash map.
    }

    remove(key) {
        // remove(key) takes a key as an argument. If the 
        // given key is in the hash map, it should remove 
        // the entry with that key and return true. If the 
        // key isn’t in the hash map, it should return false.
    }

    length() {
        // length() returns the number of stored keys in the 
        // hash map.
    }

    clear() {
        // clear() removes all entries in the hash map.
    }

    keys() {
        // keys() returns an array containing all the 
        // keys inside the hash map.
    }

    values() {
        // values() returns an array containing all the values.
    }

    entries() {
        // entries() returns an array that contains each key, 
        // value pair. Example: [[firstKey, firstValue], 
        // [secondKey, secondValue]]
    }
}