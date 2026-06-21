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

  at(index) {
    if (this.head.next == null) {
      return undefined;
    }
    let tmp = this.head.next;
    let i = 0;
    while (i < index) {
      tmp = tmp.next;
      i++;
    }
    if (tmp) {
      return tmp.value;
    }
    return undefined;
  }

  pop() {
    if (this.head.next == null) {
      return undefined;
    }
    const val = this.head.next.value;
    this.head.next = this.head.next.next;
    return val;
  }

  contains(val) {
    let tmp = this.head;
    while (tmp.next != null) {
      if (tmp.value == val) {
        return true;
      }
      tmp = tmp.next;
    }
    return false;
  }

  findIndex(val) {
    if (this.head.next == null) {
      return -1;
    }
    let tmp = this.head;
    let i = 0;
    while (tmp != null) {
      if (tmp.value == val) {
        return i;
      }
      i++;
      tmp = tmp.next;
    }
    return -1;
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
console.log(list.pop());
process.stdout.write("index: ");
console.log(list.findIndex(15));
list.append(4);
list.append(3);
list.append(2);
list.append(1);
list.prepend(15);
list.toString();
process.stdout.write("index: ");
console.log(list.findIndex(15));
console.log(list.size());
console.log(list.pop());
list.toString();
console.log(list.size());
process.stdout.write("index: ");
console.log(list.findIndex(1));
