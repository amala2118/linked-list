
import Node from "./node.js";

export default class LinkedList {
    constructor() {
        this.headNode = null;
    }

    // Add a node to the end of the list
    append(value) {
        const newNode = new Node(value);

        if (this.headNode === null) {
            this.headNode = newNode;
            return;
        }

        let current = this.headNode;

        while (current.nextNode !== null) {
            current = current.nextNode;
        }

        current.nextNode = newNode;
    }

    // Add a node to the beginning of the list
    prepend(value) {
        const newNode = new Node(value);
        newNode.nextNode = this.headNode;
        this.headNode = newNode;
    }

    // Return the total number of nodes
    size() {
        let count = 0;
        let current = this.headNode;

        while (current !== null) {
            count++;
            current = current.nextNode;
        }

        return count;
    }

    // Return the value of the first node
    head() {
        if (this.headNode === null) {
            return undefined;
        }

        return this.headNode.value;
    }

    // Return the value of the last node
    tail() {
        if (this.headNode === null) {
            return undefined;
        }

        let current = this.headNode;

        while (current.nextNode !== null) {
            current = current.nextNode;
        }

        return current.value;
    }

    // Return the value at a given index
    at(index) {
        if (!Number.isInteger(index) || index < 0) {
            return undefined;
        }

        let current = this.headNode;
        let count = 0;

        while (current !== null) {
            if (count === index) {
                return current.value;
            }

            current = current.nextNode;
            count++;
        }

        return undefined;
    }

    // Remove the first node and return its value
    pop() {
        if (this.headNode === null) {
            return undefined;
        }

        const removedValue = this.headNode.value;
        this.headNode = this.headNode.nextNode;

        return removedValue;
    }

    // Check whether a value exists in the list
    contains(value) {
        let current = this.headNode;

        while (current !== null) {
            if (current.value === value) {
                return true;
            }

            current = current.nextNode;
        }

        return false;
    }

    // Return the index of the first matching value
    findIndex(value) {
        let current = this.headNode;
        let index = 0;

        while (current !== null) {
            if (current.value === value) {
                return index;
            }

            current = current.nextNode;
            index++;
        }

        return -1;
    }

    // Convert the linked list into a string
    toString() {
        if (this.headNode === null) {
            return "";
        }

        let current = this.headNode;
        let result = "";

        while (current !== null) {
            result += `( ${current.value} ) -> `;
            current = current.nextNode;
        }

        return result + "null";
    }

    // Extra credit: Insert one or more nodes
    insertAt(index, ...values) {
        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index > this.size()
        ) {
            throw new RangeError("Index out of bounds");
        }

        if (values.length === 0) {
            return;
        }

        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                this.prepend(values[i]);
            }

            return;
        }

        let current = this.headNode;

        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode;
        }

        const next = current.nextNode;

        for (const value of values) {
            const newNode = new Node(value);
            current.nextNode = newNode;
            current = newNode;
        }

        current.nextNode = next;
    }

    // Extra credit: Remove a node at a given index
    removeAt(index) {
        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.size()
        ) {
            throw new RangeError("Index out of bounds");
        }

        if (index === 0) {
            this.pop();
            return;
        }

        let current = this.headNode;

        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode;
        }

        current.nextNode = current.nextNode.nextNode;
    }
}
