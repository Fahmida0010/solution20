
class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val: number = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

function addTwoNumbers(
    l1: ListNode | null,
    l2: ListNode | null
): ListNode | null {

    const dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null || carry > 0) {

        const val1 = l1 !== null ? l1.val : 0;
        const val2 = l2 !== null ? l2.val : 0;

        const sum = val1 + val2 + carry;

        const digit = sum % 10;
        carry = Math.floor(sum / 10);

        current.next = new ListNode(digit);
        current = current.next;

        if (l1 !== null) {
            l1 = l1.next;
        }

        if (l2 !== null) {
            l2 = l2.next;
        }
    }

    return dummy.next;
}

// Convert Array to Linked List
function createLinkedList(arr: number[]): ListNode | null {
    const dummy = new ListNode(0);
    let current = dummy;

    for (const value of arr) {
        current.next = new ListNode(value);
        current = current.next;
    }

    return dummy.next;
}

// Convert Linked List to Array
function linkedListToArray(head: ListNode | null): number[] {
    const result: number[] = [];

    while (head !== null) {
        result.push(head.val);
        head = head.next;
    }

    return result;
}

// Test Case 1
const l1 = createLinkedList([2, 4, 3]);
const l2 = createLinkedList([5, 6, 4]);

const output1 = addTwoNumbers(l1, l2);

console.log("Input 1:", [2, 4, 3]);
console.log("Input 2:", [5, 6, 4]);
console.log("Output 1:", linkedListToArray(output1));

// Test Case 2
const l3 = createLinkedList([0]);
const l4 = createLinkedList([0]);

const output2 = addTwoNumbers(l3, l4);

console.log("Output 2:", linkedListToArray(output2));

// Test Case 3
const l5 = createLinkedList([9, 9, 9, 9, 9, 9, 9]);
const l6 = createLinkedList([9, 9, 9, 9]);

const output3 = addTwoNumbers(l5, l6);

console.log("Output 3:", linkedListToArray(output3));
