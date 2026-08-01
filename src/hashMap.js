export class HashMap {
    constructor(size) {
        this.table = new Array(size);
        this.size = 0;
        this.loadFactor = 0.75;
        this.capacity = 16;
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity
        }
        return hashCode;
    }
}

/*
    FUNCTION hash(key)
        SET hashCode to 0;
        SET primeNumber to 31;

        FOR let i = 0; i < key.length; i++
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity 
        
        RETURN hashCode;
    ENDFUNCTION

    FUNCTION set(key, value)
        // If a key already exists, then the old value is 
        // overwritten, and we can say that we update the 
        // key’s value (e.g. Carlos is our key but it is called 
        // twice: once with value I am the old value., and once 
        // with value I am the new value.. Following this logic, 
        // Carlos should contain only the latter value).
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
    ENDFUNCTION

    FUNCTION get(key)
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
    ENDFUNCTION

    FUNCTION has(key)
        // has(key) takes a key as an argument and returns 
        // true or false based on whether or not the key is 
        // in the hash map.
    ENDFUNCTION

    FUNCTION remove(key)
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
    ENDFUNCTION

    FUNCTION length()
        RETURN this.size;
    ENDFUNCTION

    FUNCTION clear()
        Set bucket to this.table
        bucket.splice(0,bucket.length)
    ENDFUNCTION
    
    FUNCTION keys()
        // keys() returns an array containing all the 
        // keys inside the hash map.
        SET arr to []
        SET buckets to table[]

        FOR i = 0; i < buckets.length; i++
            GET all the keys
            PUSH keys into arr
        ENDFOR
        RETURN arr
    ENDFUNCTION

    FUNCTION values()
        // values() returns an array containing all the values.
        Set arr to []
        FOR
    ENDFUNCTION

    FUNCTION entries()
        SET arr to [];
        FOR let i = 0; i < this.table.length; i++
            IF this.table[i] THEN
                arr.push(this.table[i])
            ENDIF    
        ENDFOR
        RETURN arr
    ENDFUNCTION
ENDCLASS
*/