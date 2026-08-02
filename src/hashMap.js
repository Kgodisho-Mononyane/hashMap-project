export class HashMap {
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.75;
        this.table = new Array(this.capacity);
        this.size = 0;
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i) 
        }
        return hashCode % this.table.length;
    }

    set(key, value) {
        const index = this.hash(key);
        const bucket = this.table[index];

        if (!bucket) {
            this.table[index] = [key, value];
            this.size++;
        } else {
            const sameKeyItem = bucket.find(item => item[0] === key)
            if (sameKeyItem) {
                sameKeyItem[1] = value;
            } else {
                this.size++;
                bucket.push([key, value])
            }
        }
    }

    get(key) {
        const index = this.hash(key);
        const bucket = this.table[index];

        if (!bucket) {
            return null;
        } else {
            return this.table[index][1]
        }
    }

    has(key) {
        const index = this.hash(key);
        const bucket = this.table[index];

        if (!bucket) {
            return false;
        } else {
            return true;
        }
    }

    remove(key) {
        const index = this.hash(key);
        const bucket = this.table[index];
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
        // const buckets = this.table.filter(n => n);
        // for (let elem of buckets) {
        //     this.size++            
        // }
        return this.size;
    }

    clear() {
        this.table = new Array()
    }

    keys() {
        let arr = [];
        const buckets = this.table.filter(n => n);
        for (let elem of buckets) {
            arr.push(elem[0])
        }
        return arr;
    }

    values() {
        let arr = [];
        const buckets = this.table.filter(n => n);
        for (let elem of buckets) {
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