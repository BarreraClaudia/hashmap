export class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0; // tracks number of stored key-value pairs
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error('Trying to access index out of bounds');
    }

    // Each bucket holds a linked list (array of [key, value] pairs) to handle collisions
    if (this.buckets[index] === null) {
      this.buckets[index] = [[key, value]];
      this.size++;
    } else {
      // Check if key already exists in this bucket → update it
      const bucket = this.buckets[index];
      const existingEntry = bucket.find(([k]) => k === key);

      if (existingEntry) {
        existingEntry[1] = value; // overwrite old value
      } else {
        bucket.push([key, value]); // collision → add to chain
        this.size++;
      }
    }

    // Grow if load factor is exceeded
    if (this.size / this.capacity > this.loadFactor) {
      this._resize();
    }
  }

  _resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;

    // Re-hash all existing entries into the new bucket array
    for (const bucket of oldBuckets) {
      if (bucket !== null) {
        for (const [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }

  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error('Trying to access index out of bounds');
    }

    const bucket = this.buckets[index];

    if (bucket === null) return null;

    const entry = bucket.find(([k]) => k === key);
    return entry ? entry[1] : null;
  }

  has(key) {
    return this.get(key) !== null;
  }

  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error('Trying to access index out of bounds');
    }

    const bucket = this.buckets[index];
    if (bucket === null) return false;

    const entryIndex = bucket.findIndex(([k]) => k === key);
    if (entryIndex === -1) return false;

    bucket.splice(entryIndex, 1);
    this.size--;

    // Clean up the bucket if it's now empty
    if (bucket.length === 0) this.buckets[index] = null;

    return true;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }

  keys() {
    const keys = [];

    for (const bucket of this.buckets) {
      if (bucket !== null) {
        for (const [k] of bucket) {
          keys.push(k);
        }
      }
    }

    return keys;
  }

  values() {
    const values = [];

    for (const bucket of this.buckets) {
      if (bucket !== null) {
        for (const [, v] of bucket) {
          values.push(v);
        }
      }
    }

    return values;
  }

  entries() {
    const entries = [];

    for (const bucket of this.buckets) {
      if (bucket !== null) {
        for (const [k, v] of bucket) {
          entries.push([k, v]);
        }
      }
    }

    return entries;
  }
}
