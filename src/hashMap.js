class HashNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}
export class HashMap {
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.75;
        this.table = new Array(this.capacity).fill(null);
        this.size = 0;
    }

    _hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (hashCode * primeNumber + key.charCodeAt(i)) % this.table.length;
        }
        return hashCode;
    }

    testing() {
        console.log(typeof(this.table[0]))
    }

    set(key, value) {
    //pushes new array into established key value pair instead of creating a new one
    // is [key1, value1, [key2, value2]]
    //should be [[key1, value 1], [key2, value2]]
        const index = this._hash(key);
        const bucket = this.table[index];

        if (index < 0 || index >= bucket.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (bucket) {
            const sameKeyItem = bucket.find(item => item[0] === key);
            if (sameKeyItem) {
                sameKeyItem[1] = value;
            } else {
                this.size++;
                this.table[index].push([key, value]);
            }
        } else {
            this.table[index] = [];
            this.table[index].push([key, value]);
            this.size++;
        }
    }
    

    get(key) {
        const index = this._hash(key);
        const bucket = this.table[index];

        if (index < 0 || index >= bucket.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!bucket) {
            return null;
        } else {
            return this.table[index][1]
        }
    }

    has(key) {
        const index = this._hash(key);
        const bucket = this.table[index];

        if (index < 0 || index >= bucket.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!bucket) {
            return false;
        } else {
            return true;
        }
    }

    remove(key) {
        const index = this._hash(key);
        const bucket = this.table[index];

        if (index < 0 || index >= bucket.length) {
            throw new Error("Trying to access index out of bounds");
        }
        
        if (bucket) {
            const sameKeyItem = bucket.find(item => item[0] === key)
            if (sameKeyItem) {
                bucket.splice(bucket.indexOf(sameKeyItem), 1);
                return true;
            }
        } else {
            return false;
        }
    }

    length() {
        // const bucket = this.table.filter(n => n);
        // for (let elem of bucket) {
        //     this.size++            
        // }
        return this.size;
    }

    clear() {
        this.table = new Array()
    }

    keys() {
        let arr = [];
        const bucket = this.table.filter(n => n);
        for (let elem of bucket) {
            arr.push(elem[0])
        }
        return arr;
    }

    values() {
        let arr = [];
        const bucket = this.table.filter(n => n);
        for (let elem of bucket) {
            arr.push(elem[1])
        }
        return arr;
    }

    entries() {
        let arr = [];

        for (let i = 0; i < this.table.length; i++) {
            if (this.table[i]) {
                arr.push(this.table[i])
            }
        }
        return arr;
    }
}

console.log("test")