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

    set(key, value) {
        const index = this.hash(key);
        const bucket = this.table[index];

        if (!bucket) {
            this.table[index] = [key, value]; //orig [[key,value]]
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
        const buckets = this.table.filter(n => n);
        for (let elem of buckets) {
            this.size++
            
        }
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