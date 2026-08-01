//we will only handle keys of type string.
/*
EXPORT CLASS HashMap
    SET constructor(size)
        SET this.table to new Array(size)
        SET this.size to 0
        SET this.loadFactor to 0.75
        SET this.capacity to 16;

    FUNCTION hash(key)
    ENDFUNCTION

    FUNCTION set(key, value)
    ENDFUNCTION

    FUNCTION get(key)
    ENDFUNCTION

    FUNCTION has(key)
    ENDFUNCTION

    FUNCTION remove(key)
    ENDFUNCTION

    FUNCTION length()
        return this.size;
    ENDFUNCTION

    FUNCTION keys()
    ENDFUNCTION

    FUNCTION values()
    ENDFUNCTION

    FUNCTION entries()
    ENDFUNCTION
ENDCLASS
*/


/*
export class HashMap {
    constructor(size) {
        this.table = new Array(size);
        this.size = 0; //should it be 0 or size?
        this.loadFactor = 0.75;
        this.capacity = 16;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i) % this.capacity;
        }
        return hashCode;
        
        One way to avoid this issue is to apply the modulo % 
        operator on each iteration instead of outside the 
        loop at the end.

        for this project, we will only handle keys of type 
        string.
        
    

    set(key, value) {
        /*
        If a key already exists, then the old value is 
        overwritten, and we can say that we update the 
        key’s value (e.g. Carlos is our key but it is called 
        twice: once with value I am the old value., and once 
        with value I am the new value.. Following this logic, 
        Carlos should contain only the latter value).
        
        const index = this.hash(key);
        const bucket = this.table[index];
        if (!bucket) {
            this.table[index] = [[key, value]];
        } else {
            const sameKeyItem = bucket.find(item => item[0] === key)
            if (sameKeyItem) {
                sameKeyItem[1] = value;
            } else {
                bucket.push([key, value])
            }
        }
    }

    get(key) {
        // get(key) takes one argument as a key and 
        // returns the value that is assigned to 
        // this key. If a key is not found, return null.
        const index = this.hash(key);
        const bucket = this.table[index];
        if (bucket) {
            const sameKeyItem = bucket.find(item => item[0] === key)
            if (sameKeyItem) {
                return sameKeyItem[1];
            }
        }
        return undefined;
        if (!key) {
            return null;
        }
        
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
        const index = this.hash(key);
        const bucket = this.table[index];
        if (bucket) {
            const sameKeyItem = bucket.find(item => item[0] === key)
            if (sameKeyItem) {
                bucket.splice(bucket.indexOf(sameKeyItem), 1);
            }
        }
        //return false;
    }

    length() {
        return this.size;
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
        let arr = [];
        for (let i = 0; i < this.table.length; i++) {
            if (this.table[i]) {
                arr.push(this.table[i])
            }
        }
        return arr;
    }

    
    Remember that a hash map does not preserve insertion 
    order when you are retrieving your hash map’s data. 
    It is normal and expected for keys and values to 
    appear out of the order you inserted them in.
}


Use the following snippet whenever you access a bucket through 
an index. We want to throw an error if we try to access an 
out-of-bounds index:

if (index < 0 || index >= buckets.length) {
  throw new Error("Trying to access index out of bounds");
}

*/