class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}
class LinkedList {
  constructor() {
    const h = new Node();
    this.head = h;
  }

  append(value) {
    const tmp = new Node();
    tmp.value = value;
    let iterator = this.head;
    while (iterator.next != null) {
      iterator = iterator.next;
    }
    iterator.next = tmp;
  }

  prepend(value) {
    const tmp = new Node();
    tmp.value = value;
    if (this.head.next == null) {
      this.head.next = tmp;
      return;
    }
    tmp.next = this.head.next;
    this.head.next = tmp;
  }

  size() {
    let sum = 0;
    let tmp = this.head;
    while (tmp.next != null) {
      sum++;
      tmp = tmp.next;
    }
    return sum;
  }

  getHead() {
    if (this.head.next != null) {
      return this.head.next.value;
    }
    return undefined;
  }

  getTail() {
    if (this.head.next == null) {
      return undefined;
    }
    let iterator = this.head;
    while (iterator.next != null) {
      iterator = iterator.next;
    }
    return iterator.value;
  }

  toString() {
    if (this.head.next == null) {
      console.log("null");
    }
    let iterator = this.head.next;
    while (iterator != null) {
      process.stdout.write(`(${iterator.value}) -> `);
      iterator = iterator.next;
    }
    console.log("null");
  }
}

let list = new LinkedList();
console.log("head: " + list.getHead());
console.log("tail: " + list.getTail());
list.append(4);
list.append(3);
list.append(2);
list.append(1);
list.prepend(15);
list.toString();
console.log(list.size());
console.log("head: " + list.getHead());
console.log("tail: " + list.getTail());
