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
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }

    set(key, value) {
        const index = this._hash(key);
        const buckets = this.table;

        if (index < 0 || index >= this.table.length) {
            throw new Error("Trying to access index out of bounds")
        }

        if (buckets[index]) {
            while (buckets[index].next) {
                if (buckets[index].key === key) {
                    buckets[index].value = value;
                    return;
                }
                buckets[index] = buckets[index].next;
            }
            if (buckets[index].key === key) {
                buckets[index].value = value;
            } else {
                buckets[index].next = new HashNode(key,value);
                this.size++;
            }
        } else {
            this.table[index] = new HashNode(key, value);
            this.size++;
        }

        if (this.loadFactor * this.capacity < this.size) {
            this.resize();
        }
    }
    
    resize() {
        const newCapacity = this.capacity * 2;
        let newTable = new Array(newCapacity).fill(null);
        this.capacity = newCapacity;

        this.table.forEach(node => {
            while (node) {
                let newIndex = this._hash(node.key);
                let next = node.next;
                node.next = newTable[newIndex];
                newTable[newIndex] = node;
                node = next;
            }
        });

        this.table = newTable;        
    }

    get(key) {
        const index = this._hash(key);
        let buckets = this.table;

        if (index < 0 || index >= this.table.length) {
            throw new Error("Trying to access index out of bounds")
        }

        while (buckets[index]) {
            if (buckets[index].key === key) {
                return buckets[index].value;
            }
            buckets[index] = buckets[index].next;
        }
        return null;
    }

    has(key) {
        const index = this._hash(key);
        let buckets = this.table;

        if (index < 0 || index >= this.table.length) {
            throw new Error("Trying to access index out of bounds");
        }

        while (buckets[index]) {
            if (buckets[index].key === key) {
                return true;
            }
            buckets[index] = buckets[index].next;
        }
        return false;
    }

    remove(key) {
        const index = this._hash(key);
        const buckets = this.table;

        if (index < 0 || index >= this.table.length) {
            throw new Error("Trying to access index out of bounds");
        }
        
        if (!buckets[index]) {
            return false;
        }

        if (buckets[index].key === key) {
            if (!buckets[index].next) {
                //empty the index spot
                this.table[index] = this.table[index].next;
                console.log("Empty out the index")
            } else {
                this.table[index] = this.table[index].next;
            }
            this.size--;
            return true;
        }

        while (buckets[index].next) {
            if (buckets[index].next.key === key) {
                buckets[index].next = buckets[index].next.next;
                this.size--;
                return true;
            }
            buckets[index] = buckets[index].next;
        }
        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.capacity = 16;
        this.size = 0;
        this.table = new Array(this.capacity).fill(null);
    }

    keys() {
        let array = [];
        let buckets = this.table;

        for (let index of buckets) {
            while (index) {
                array.push(index.key);
                index = index.next;
            }
        }
        return array;
    }

    values() {
        let array = [];
        let buckets = this.table;

        for (let index of buckets) {
            while (index) {
                array.push(index.value);
                index = index.next
            }
        }
        return array;
    }

    entries() {
        let array = [];
        let buckets = this.table;

        for (let index of buckets) {
            while (index) {
                array.push([index.key, index.value])
                index = index.next;
            }
        }
        return array;    
    }
}