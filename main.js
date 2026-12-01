
import LinkedList from "./linkedList.js";

const list = new LinkedList();

// Append values
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log("Original list:");
console.log(list.toString());

// Test size
console.log("Size:", list.size());

// Test head
console.log("Head:", list.head());

// Test tail
console.log("Tail:", list.tail());

// Test at
console.log("Value at index 2:", list.at(2));

// Test contains
console.log("Contains cat:", list.contains("cat"));
console.log("Contains lion:", list.contains("lion"));

// Test findIndex
console.log("Index of snake:", list.findIndex("snake"));
console.log("Index of lion:", list.findIndex("lion"));

// Test prepend
list.prepend("rabbit");
console.log("\nAfter prepend:");
console.log(list.toString());

// Test pop
console.log("\nRemoved node:", list.pop());
console.log(list.toString());

// Test insertAt
list.insertAt(1, "lion", "tiger");
console.log("\nAfter insertAt:");
console.log(list.toString());

// Test removeAt
list.removeAt(2);
console.log("\nAfter removeAt:");
console.log(list.toString());

// Test empty list
const emptyList = new LinkedList();

console.log("\nEmpty list tests:");
console.log("Size:", emptyList.size());
console.log("Head:", emptyList.head());
console.log("Tail:", emptyList.tail());
console.log("Pop:", emptyList.pop());
console.log("At index 0:", emptyList.at(0));
console.log("String:", emptyList.toString());
