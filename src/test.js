import { HashMap } from "./hashMap.js";

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

test.practice()

/*
Now with a full hash map, try overwriting a few 
nodes using set(key, value). This should only overwrite 
the existing values of your nodes and not add new ones, 
so length() should still return the same value and capacity 
should remain the same.
*/

//test.set('moon', 'silver')

/*
If you have implemented your hash map correctly, the load 
levels of your expanded hash map should drop well below your 
load factor, and the entries should be spread evenly among 
the expanded buckets.
*/

/*
With your new hash map, try overwriting a few nodes using 
set(key, value). Again, this should only overwrite existing 
values of your nodes.
*/

/*
Test the other methods of your hash map, such as get(key), 
has(key), remove(key), length(), clear(), keys(), values(), 
and entries(), to check if they are still working as expected 
after expanding your hash map.
*/