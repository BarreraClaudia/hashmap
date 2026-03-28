import { HashMap } from './hashmap.js';

const test = new HashMap(0.75, 16);

// --- Step 1: Populate with 12 entries (0.75 load = 12/16) ---
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log('--- After initial population ---');
console.log('Length:', test.length()); // 12
console.log('Capacity:', test.capacity); // 16
console.log('Load:', test.length() / test.capacity); // 0.75

// --- Step 2: Overwrite existing nodes (no new entries) ---
test.set('apple', 'green');
test.set('banana', 'brown');
test.set('carrot', 'yellow');

console.log('--- After overwriting apple, banana, carrot ---');
console.log('Length:', test.length()); // still 12
console.log('Capacity:', test.capacity); // still 16
console.log('apple:', test.get('apple')); // green
console.log('banana:', test.get('banana')); // brown
console.log('carrot:', test.get('carrot')); // yellow

// --- Step 3: Trigger resize by exceeding load factor ---
test.set('moon', 'silver');

console.log('--- After adding moon (triggers resize) ---');
console.log('Length:', test.length()); // 13
console.log('Capacity:', test.capacity); // 32
console.log('Load:', test.length() / test.capacity); // ~0.40

// --- Step 4: Overwrite a few nodes after resize ---
test.set('moon', 'white');
test.set('lion', 'orange');

console.log('--- After overwriting moon, lion ---');
console.log('Length:', test.length()); // still 13
console.log('Capacity:', test.capacity); // still 32
console.log('moon:', test.get('moon')); // white
console.log('lion:', test.get('lion')); // orange

// --- Step 5: Test all other methods ---
console.log('--- get() ---');
console.log('get apple:', test.get('apple')); // green
console.log('get unknown:', test.get('unknown')); // null

console.log('--- has() ---');
console.log('has grape:', test.has('grape')); // true
console.log('has unknown:', test.has('unknown')); // false

console.log('--- remove() ---');
console.log('remove hat:', test.remove('hat')); // true
console.log('remove unknown:', test.remove('unknown')); // false
console.log('Length after remove:', test.length()); // 12

console.log('--- keys() ---');
console.log(test.keys());

console.log('--- values() ---');
console.log(test.values());

console.log('--- entries() ---');
console.log(test.entries());

console.log('--- clear() ---');
test.clear();
console.log('Length after clear:', test.length()); // 0
console.log('Capacity after clear:', test.capacity); // 32 (unchanged)
