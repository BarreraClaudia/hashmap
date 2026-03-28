# HashMap

A custom HashMap implementation in JavaScript built from scratch, using separate chaining for collision handling and dynamic resizing.

## Features

- Custom `hash()` function with modulo inside the loop to prevent integer overflow
- Separate chaining for collision handling (each bucket holds an array of `[key, value]` pairs)
- Automatic resizing when the load factor is exceeded (capacity doubles)
- Full suite of HashMap methods

## Files

- `hashmap.js` — HashMap class implementation
- `hashmapTest.js` — Test script demonstrating all methods

## Usage

```javascript
import { HashMap } from './hashmap.js';

const map = new HashMap(); // default: loadFactor = 0.75, capacity = 16

map.set('name', 'Alice');
map.get('name'); // 'Alice'
map.has('name'); // true
map.remove('name'); // true
map.length(); // 0
```

## Methods

| Method            | Description                                                                          |
| ----------------- | ------------------------------------------------------------------------------------ |
| `hash(key)`       | Takes a string key and returns a bucket index                                        |
| `set(key, value)` | Inserts or updates a key-value pair. Triggers resize if load factor is exceeded      |
| `get(key)`        | Returns the value for the given key, or `null` if not found                          |
| `has(key)`        | Returns `true` if the key exists, `false` otherwise                                  |
| `remove(key)`     | Removes the entry for the given key. Returns `true` on success, `false` if not found |
| `length()`        | Returns the number of stored key-value pairs                                         |
| `clear()`         | Removes all entries. Capacity is preserved                                           |
| `keys()`          | Returns an array of all keys                                                         |
| `values()`        | Returns an array of all values                                                       |
| `entries()`       | Returns an array of all `[key, value]` pairs                                         |

## How It Works

### Hashing

Keys are hashed using a prime multiplier of `31`. The modulo operator is applied on each iteration to keep the hash within bucket range and prevent integer overflow for long keys:

```javascript
hashCode = (31 * hashCode + key.charCodeAt(i)) % this.capacity;
```

### Collision Handling

Collisions are resolved using **separate chaining**. Each bucket stores an array of `[key, value]` pairs. When two keys hash to the same index, they share that bucket and are distinguished by their key during lookup.

### Resizing

When the number of stored entries exceeds `capacity * loadFactor`, the capacity doubles and all existing entries are re-hashed into the new bucket array. This keeps the load balanced and lookups efficient.

```
Initial:  capacity = 16,  loadFactor = 0.75  →  resizes at 13 entries
After:    capacity = 32,  loadFactor = 0.75  →  resizes at 25 entries
```

## Running the Tests

```bash
node hashmapTest.js
```
