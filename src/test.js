import {HashMap} from "./hashMap.js";

let test = new HashMap();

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

test.clear()
test.set('kite', 'pink')
test.set('jacket', 'blue')
test.set('grape', 'purple')


//console.log(test)
console.log(test.entries())
/*
//test the length and capacity
test.length()
console.log(test.this.capacity)

// If you have implemented your hash map correctly, the load 
// levels of your expanded hash map should drop well below your 
// load factor, and the entries should be spread evenly among 
// the expanded buckets.

//overwriting previous sets
test.set('jacket', 'magenta')
test.set('kite', 'turquoise')
test.set('ice cream', 'cream')

//test length and capacity again. it should be the same
test.length()
console.log(test.this.capacity)

//Final key that overwrites load factor
test.set('moon', 'silver')

//test load levels 
console.log()

//Other tests
console.log(test.get("dog"));
console.log(test.has("jacket"));s
test.remove("kite")
console.log(test.keys())
console.log(test.values())
console.log(test.entries())
test.clear();
*/











