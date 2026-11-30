import{b as r,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as S}from"./FAQTemplate-16IfroqC.js";import{P as b}from"./PlainTextPrint-C6NaUtnE.js";import{A as h,d as P,u as v,an as q,af as _,ab as M,b as N,aD as U,h as A,F as C,a9 as B}from"./vendor-icons-C-6Ij7BC.js";const l=[{setId:1,title:"Set 1: Stack Principles, LIFO Mechanics & Push/Pop Basics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which data structure principle does a Stack follow?
(a) FIFO (First In First Out)
(b) LIFO (Last In First Out)
(c) LILO (Last In Last Out)
(d) Priority Order`,solution:"(b) LIFO (Last In First Out). The most recently inserted element is removed first.",markingScheme:"1 Mark for (b) LIFO."},{qNo:2,marks:1,question:"What Python list method is conventionally used to implement the Push operation in a stack?",solution:"append() (e.g. stack.append(item)).",markingScheme:"1 Mark for append()."},{qNo:3,marks:1,question:`What condition occurs when a Pop operation is attempted on an empty stack?
(a) Overflow
(b) Underflow
(c) Deadlock
(d) Memory Error`,solution:"(b) Underflow. Popping from an empty stack causes Stack Underflow.",markingScheme:"1 Mark for (b) Underflow."},{qNo:4,marks:1,question:"Which index in a Python list corresponds to the 'top' of the stack when implemented using append() and pop()?",solution:"-1 (the last index, stack[-1]).",markingScheme:"1 Mark for -1 or last index."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the contents of stack after operations:
stack = []
stack.append(10)
stack.append(20)
x = stack.pop()
stack.append(30)
stack.append(40)
stack.pop()
print(stack)`,solution:`1. append(10) -> [10]
2. append(20) -> [10, 20]
3. pop() removes 20 -> [10]
4. append(30) -> [10, 30]
5. append(40) -> [10, 30, 40]
6. pop() removes 40 -> [10, 30]
Output:
[10, 30]`,markingScheme:"1 Mark for step tracing, 1 Mark for [10, 30]."},{qNo:6,marks:2,question:"Why should we check if stack is empty before performing a pop() or peek() operation in Python?",solution:"Calling pop() on an empty Python list raises an IndexError: pop from empty list. Checking ensures graceful Underflow handling without crashing.",markingScheme:"1 Mark for IndexError on empty list, 1 Mark for graceful Underflow prevention."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Write two Python functions:
1. is_empty(stk): Returns True if stk is empty, else False.
2. peek(stk): Returns the top element without removing it, or None with message 'Underflow' if empty.`,solution:`def is_empty(stk):
    return len(stk) == 0

def peek(stk):
    if is_empty(stk):
        print('Stack Underflow!')
        return None
    return stk[-1]`,markingScheme:"1 Mark for is_empty, 2 Marks for peek with Underflow check and stk[-1] return."},{qNo:8,marks:3,question:"Write a function display_stack(stk) that prints all elements from top to bottom without modifying the stack.",solution:`def display_stack(stk):
    if not stk:
        print('Stack is Empty')
        return
    print('Top ->', end=' ')
    for i in range(len(stk) - 1, -1, -1):
        print(stk[i], end=' ')
    print()`,markingScheme:"1 Mark for empty check, 1.5 Marks for top-to-bottom traversal (reverse loop), 0.5 Mark for output formatting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete modular program in Python with functions:
1. push_divisible_by_5(stk, num_list): Pushes all numbers divisible by 5 from num_list into stk.
2. pop_all(stk): Pops and displays each number until stack is empty. If stack is already empty, display 'Underflow'.
Demonstrate with num_list = [12, 25, 30, 44, 55, 61, 70].`,solution:`def push_divisible_by_5(stk, num_list):
    for n in num_list:
        if n % 5 == 0:
            stk.append(n)

def pop_all(stk):
    if not stk:
        print('Stack Underflow!')
        return
    print('Popping elements:')
    while stk:
        print(stk.pop(), end=' ')
    print()

def main():
    my_stack = []
    num_list = [12, 25, 30, 44, 55, 61, 70]
    push_divisible_by_5(my_stack, num_list)
    print('Stack after pushes:', my_stack)
    pop_all(my_stack)

main()`,markingScheme:"2.5 Marks for push_divisible_by_5 (n % 5 == 0 check and append), 2.5 Marks for pop_all (Underflow check & while loop with pop), 1 Mark for driver demonstration."}]}]},{setId:2,title:"Set 2: String & Character Stacks, Palindromes & Reversal",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"How does a stack naturally reverse a sequence of characters?",solution:"Because characters pushed in order are popped in the exact reverse order due to the LIFO property.",markingScheme:"1 Mark for LIFO property pops in reverse order."},{qNo:2,marks:1,question:"What does len(stack) == 0 check in stack algorithms?",solution:"Whether the stack is empty (Underflow condition).",markingScheme:"1 Mark for empty stack / Underflow check."},{qNo:3,marks:1,question:`Which operation removes an element from the stack?
(a) push
(b) peek
(c) pop
(d) dequeue`,solution:"(c) pop.",markingScheme:"1 Mark for (c) pop."},{qNo:4,marks:1,question:"True or False: In a software stack implemented with a Python dynamic list, Stack Overflow is rare because Python lists grow dynamically in memory.",solution:"True. Stack Overflow primarily occurs in fixed-size arrays or when memory is exhausted.",markingScheme:"1 Mark for True."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
for ch in 'CBSE':
    s.append(ch)
res = ''
while s:
    res += s.pop()
print(res)`,solution:`Characters pushed: 'C', 'B', 'S', 'E'.
Popped: 'E', 'S', 'B', 'C'.
Output:
ESBC`,markingScheme:"1 Mark for LIFO reversal, 1 Mark for 'ESBC'."},{qNo:6,marks:2,question:"Differentiate between Underflow and Overflow conditions in stack data structures.",solution:"Underflow occurs when attempting to pop from an empty stack. Overflow occurs when attempting to push onto a full stack (in fixed-size storage).",markingScheme:"1 Mark for Underflow (pop on empty), 1 Mark for Overflow (push on full)."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function reverse_string_using_stack(text) that reverses text using a stack.",solution:`def reverse_string_using_stack(text):
    stack = []
    for ch in text:
        stack.append(ch)
    rev = ''
    while stack:
        rev += stack.pop()
    return rev`,markingScheme:"1 Mark for pushing characters, 1.5 Marks for popping into rev string, 0.5 Mark for returning rev."},{qNo:8,marks:3,question:"Write a function is_palindrome_stack(word) that uses a stack to check if word is a palindrome.",solution:`def is_palindrome_stack(word):
    clean = word.lower()
    stack = list(clean)
    reversed_chars = []
    while stack:
        reversed_chars.append(stack.pop())
    return clean == ''.join(reversed_chars)`,markingScheme:"1 Mark for pushing to stack, 1.5 Marks for popping and comparing, 0.5 Mark for boolean return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A list contains employee designations: ['Manager', 'Clerk', 'Accountant', 'Peon', 'Director', 'Supervisor']. Write Python functions:
1. push_long_designations(stk, desig_list): Pushes all designations with character length greater than 6 into stk.
2. pop_and_count(stk): Pops all elements, displays each, and returns the total number of items popped. If stack is empty, prints 'Underflow' and returns 0.`,solution:`def push_long_designations(stk, desig_list):
    for d in desig_list:
        if len(d) > 6:
            stk.append(d)

def pop_and_count(stk):
    if not stk:
        print('Stack Underflow!')
        return 0
    count = 0
    print('Popped Designations:')
    while stk:
        item = stk.pop()
        print(item)
        count += 1
    return count

def main():
    stack = []
    desigs = ['Manager', 'Clerk', 'Accountant', 'Peon', 'Director', 'Supervisor']
    push_long_designations(stack, desigs)
    print('Stack:', stack)
    total = pop_and_count(stack)
    print(f'Total elements popped: {total}')

main()`,markingScheme:"2.5 Marks for push_long_designations (len(d) > 6 check & append), 2.5 Marks for pop_and_count (Underflow check, loop, print & count), 1 Mark for main test."}]}]},{setId:3,title:"Set 3: Record & Dictionary Stacks (Tuples, Key Filtering)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Can an element pushed onto a Python stack be a composite structure like a tuple (id, name, score)?",solution:"Yes. Python stacks (implemented via lists) can store elements of any arbitrary type including tuples, dictionaries, and objects.",markingScheme:"1 Mark for Yes with explanation."},{qNo:2,marks:1,question:"What does stack[-1][1] access if each stack item is a tuple (Roll, Name, Marks)?",solution:"The 'Name' of the topmost student currently on the stack.",markingScheme:"1 Mark for Name of topmost student."},{qNo:3,marks:1,question:`Which of the following creates an empty stack in Python?
(a) stk = {}
(b) stk = []
(c) stk = ()
(d) stk = set()`,solution:"(b) stk = [].",markingScheme:"1 Mark for (b)."},{qNo:4,marks:1,question:"When popping a dictionary record from a stack, what does item['salary'] retrieve?",solution:"The value mapped to the 'salary' key for that popped record.",markingScheme:"1 Mark for value mapped to 'salary' key."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
stk = []
stk.append({'roll': 1, 'marks': 85})
stk.append({'roll': 2, 'marks': 92})
stk.append({'roll': 3, 'marks': 78})
while stk:
    rec = stk.pop()
    if rec['marks'] > 80:
        print(rec['roll'], end=' ')`,solution:`Popped in order:
1. roll 3 (marks 78 -> not > 80)
2. roll 2 (marks 92 -> prints 2)
3. roll 1 (marks 85 -> prints 1)
Output:
2 1`,markingScheme:"1 Mark for LIFO pop order analysis, 1 Mark for exact output: 2 1."},{qNo:6,marks:2,question:"Explain why stk.pop(0) should NOT be used to implement a stack in Python.",solution:"stk.pop(0) removes the first element (FIFO queue behavior), shifting all remaining elements left in O(n) time, whereas a stack requires LIFO removal from the top (stk.pop()) in O(1) time.",markingScheme:"1 Mark for FIFO vs LIFO distinction, 1 Mark for O(n) shifting performance cost."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_students(stk, student_dict) where student_dict maps roll_no to percentage. Push only those students having percentage >= 75 as (roll, percentage) tuples.",solution:`def push_students(stk, student_dict):
    for roll, pct in student_dict.items():
        if pct >= 75:
            stk.append((roll, pct))`,markingScheme:"1 Mark for iterating items(), 1.5 Marks for pct >= 75 condition, 0.5 Mark for tuple append."},{qNo:8,marks:3,question:"Write a function pop_student(stk) that pops and returns the top student tuple. If empty, print 'Underflow' and return None.",solution:`def pop_student(stk):
    if not stk:
        print('Underflow')
        return None
    return stk.pop()`,markingScheme:"1.5 Marks for empty check and 'Underflow' message, 1.5 Marks for stk.pop() return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A dictionary stores book details: {'B01': ['Python', 450], 'B02': ['C++', 300], 'B03': ['Java', 600], 'B04': ['DSA', 750]}. Write functions:
1. Push_Books(stk, book_dict): Pushes book codes of all books whose price is greater than 400 into stk.
2. Pop_Books(stk): Pops and displays each book code. When empty, displays 'Stack Empty'.
Show execution.`,solution:`def Push_Books(stk, book_dict):
    for bcode, details in book_dict.items():
        if details[1] > 400:
            stk.append(bcode)

def Pop_Books(stk):
    if not stk:
        print('Stack Empty')
        return
    print('Popped Books:')
    while stk:
        print(stk.pop())

def main():
    stk = []
    books = {'B01': ['Python', 450], 'B02': ['C++', 300], 'B03': ['Java', 600], 'B04': ['DSA', 750]}
    Push_Books(stk, books)
    print('Stack after push:', stk)
    Pop_Books(stk)

main()`,markingScheme:"2.5 Marks for Push_Books (details[1] > 400 check & append), 2.5 Marks for Pop_Books (Underflow check & while pop), 1 Mark for main execution."}]}]},{setId:4,title:"Set 4: Mathematical Stacks, Factorials, Primes & Divisibility",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the time complexity of the push (append) and pop operations in a Python list-based stack?
(a) O(1) amortized
(b) O(n)
(c) O(log n)
(d) O(n^2)`,solution:"(a) O(1) amortized.",markingScheme:"1 Mark for (a) O(1)."},{qNo:2,marks:1,question:"In expression evaluation, what data structure is universally used to convert infix expressions to postfix?",solution:"A Stack.",markingScheme:"1 Mark for Stack."},{qNo:3,marks:1,question:"What is returned by stack.pop() if stack is [5, 10, 15]?",solution:"15.",markingScheme:"1 Mark for 15."},{qNo:4,marks:1,question:"State whether stack[-1] modifies the stack.",solution:"No. stack[-1] (peek) inspects the top element without removing or altering anything.",markingScheme:"1 Mark for No (read-only inspection)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
for i in range(1, 6):
    if i % 2 != 0: s.append(i * 10)
while s:
    print(s.pop(), end=' ')`,solution:`Odd numbers: 1, 3, 5 -> Pushed: 10, 30, 50.
Popped in LIFO: 50, 30, 10.
Output:
50 30 10`,markingScheme:"1 Mark for identifying pushed elements, 1 Mark for LIFO output 50 30 10."},{qNo:6,marks:2,question:"Explain how recursion in Python utilizes an internal call stack.",solution:"Each recursive function call allocates a new stack frame on the system call stack storing local variables and return address. When a call returns, its frame is popped.",markingScheme:"1 Mark for call stack frame allocation, 1 Mark for return address/popping."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_primes(stk, limit) that finds all prime numbers up to limit and pushes them onto stk.",solution:`def is_prime(n):
    if n < 2: return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0: return False
    return True

def push_primes(stk, limit):
    for num in range(2, limit + 1):
        if is_prime(num):
            stk.append(num)`,markingScheme:"1.5 Marks for prime detection logic, 1.5 Marks for range loop and append."},{qNo:8,marks:3,question:"Write a function pop_sum(stk) that pops all numbers from stk and returns their sum. If empty, return 0.",solution:`def pop_sum(stk):
    total = 0
    while stk:
        total += stk.pop()
    return total`,markingScheme:"1 Mark for total variable, 1.5 Marks for while loop and pop, 0.5 Mark for returning sum."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to evaluate postfix arithmetic expressions using a stack for single-digit operands and operators (+, -, *, /).
Example: ['2', '3', '1', '*', '+', '9', '-'] should evaluate to -4.
Function: evaluate_postfix(tokens)`,solution:`def evaluate_postfix(tokens):
    stack = []
    for token in tokens:
        if token.isdigit():
            stack.append(int(token))
        else:
            val2 = stack.pop()
            val1 = stack.pop()
            if token == '+': res = val1 + val2
            elif token == '-': res = val1 - val2
            elif token == '*': res = val1 * val2
            elif token == '/': res = val1 // val2
            stack.append(res)
    return stack.pop()

print('Result:', evaluate_postfix(['2', '3', '1', '*', '+', '9', '-']))`,markingScheme:"2 Marks for operand push, 2.5 Marks for operator pop of 2 operands in correct order (val1, val2), 1.5 Marks for arithmetic evaluation and result return."}]}]},{setId:5,title:"Set 5: Nested Structure Filtering (Lists of Dictionaries)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What happens if you attempt to pop from an empty list in Python without checking?
(a) Returns None
(b) Raises IndexError: pop from empty list
(c) Creates a 0 element
(d) Loops indefinitely`,solution:"(b) Raises IndexError: pop from empty list.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Which function returns the current number of elements in a stack?",solution:"len(stack).",markingScheme:"1 Mark for len()."},{qNo:3,marks:1,question:"In a stack containing items [A, B, C], which item was inserted first?",solution:"A (bottom of stack).",markingScheme:"1 Mark for A."},{qNo:4,marks:1,question:"State whether push operation adds to index 0 or index -1 in standard Python stack implementation.",solution:"Index -1 (appended at the end of the list).",markingScheme:"1 Mark for index -1 (end of list)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
stk = []
for w in ['sun', 'earth', 'mars', 'jupiter']:
    if len(w) <= 4: stk.append(w)
while stk:
    print(stk.pop().upper(), end=' ')`,solution:`Filtered words with length <= 4: 'sun', 'mars'.
Pushed: ['sun', 'mars'].
Popped in LIFO: 'MARS', 'SUN'.
Output:
MARS SUN`,markingScheme:"1 Mark for filtering 'sun' and 'mars', 1 Mark for LIFO upper: MARS SUN."},{qNo:6,marks:2,question:"Why is stack referred to as a 'restricted data structure'?",solution:"Because insertion (push) and deletion (pop) are strictly restricted to only one end, called the TOP.",markingScheme:"1 Mark for access restricted to one end, 1 Mark for called TOP."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_vowel_words(stk, sentence) that splits sentence into words and pushes those starting with a vowel (A, E, I, O, U).",solution:`def push_vowel_words(stk, sentence):
    vowels = ('a', 'e', 'i', 'o', 'u')
    for word in sentence.split():
        if word.lower().startswith(vowels):
            stk.append(word)`,markingScheme:"1 Mark for sentence.split(), 1.5 Marks for startswith vowel tuple check, 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function pop_all_and_display(stk) that pops and prints each element on a new line until empty, printing 'Empty' if initially empty.",solution:`def pop_all_and_display(stk):
    if not stk:
        print('Empty')
        return
    while stk:
        print(stk.pop())`,markingScheme:"1 Mark for initial empty check, 1.5 Marks for while loop popping, 0.5 Mark for print."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A company stores customer packages in a list of dictionaries: [{'pkg_id': 'P1', 'weight': 5.2, 'dest': 'Delhi'}, {'pkg_id': 'P2', 'weight': 12.0, 'dest': 'Mumbai'}, {'pkg_id': 'P3', 'weight': 3.5, 'dest': 'Kolkata'}, {'pkg_id': 'P4', 'weight': 15.5, 'dest': 'Goa'}].
Write Python functions:
1. Push_Heavy_Packages(stk, pkg_list): Pushes package ID of packages weighing over 10.0 kg into stk.
2. Dispatch_Packages(stk): Pops and displays each package ID being dispatched until empty. If empty, displays 'No packages to dispatch'.`,solution:`def Push_Heavy_Packages(stk, pkg_list):
    for pkg in pkg_list:
        if pkg['weight'] > 10.0:
            stk.append(pkg['pkg_id'])

def Dispatch_Packages(stk):
    if not stk:
        print('No packages to dispatch')
        return
    print('Dispatching Heavy Packages:')
    while stk:
        print(f'Dispatching: {stk.pop()}')

def main():
    stk = []
    packages = [{'pkg_id': 'P1', 'weight': 5.2, 'dest': 'Delhi'}, {'pkg_id': 'P2', 'weight': 12.0, 'dest': 'Mumbai'}, {'pkg_id': 'P3', 'weight': 3.5, 'dest': 'Kolkata'}, {'pkg_id': 'P4', 'weight': 15.5, 'dest': 'Goa'}]
    Push_Heavy_Packages(stk, packages)
    print('Stack of heavy packages:', stk)
    Dispatch_Packages(stk)

main()`,markingScheme:"2.5 Marks for Push_Heavy_Packages (pkg['weight'] > 10.0 check & push), 2.5 Marks for Dispatch_Packages (Underflow check, while loop and pop display), 1 Mark for main."}]}]},{setId:6,title:"Set 6: Balanced Parentheses Checking & Symbol Validation",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Why is a stack the ideal data structure for parenthesis matching in compilers?
(a) It maintains FIFO order
(b) The most recently opened bracket must be the first one closed (LIFO)
(c) It sorts brackets
(d) It uses less memory than an integer`,solution:"(b) The most recently opened bracket must be the first one closed (LIFO).",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What does an unexpected closing bracket with an empty stack indicate during parenthesis checking?",solution:"Unbalanced brackets / Underflow (a closing bracket has no corresponding opening bracket).",markingScheme:"1 Mark for unbalanced brackets / missing opening bracket."},{qNo:3,marks:1,question:"If the stack is not empty after processing all characters in an expression, is the expression balanced?",solution:"No. It means one or more opening brackets were never closed.",markingScheme:"1 Mark for No (unclosed opening brackets remain)."},{qNo:4,marks:1,question:`Which method in Python removes all items from a list at once?
(a) list.clear()
(b) list.reset()
(c) list.popall()
(d) list.empty()`,solution:"(a) list.clear().",markingScheme:"1 Mark for (a) clear()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the state of the stack for expression: '( [ ] )'
Show push and pop steps.`,solution:`1. '(' -> push -> ['(']
2. '[' -> push -> ['(', '[']
3. ']' -> matches '[' -> pop '[' -> ['(']
4. ')' -> matches '(' -> pop '(' -> []
Stack is empty -> Balanced!`,markingScheme:"1 Mark for step by step stack state, 1 Mark for concluding Balanced."},{qNo:6,marks:2,question:"Write code to clear a stack completely using a while loop and pop().",solution:`while stack:
    stack.pop()`,markingScheme:"1 Mark for while stack condition, 1 Mark for stack.pop()."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function is_balanced_parentheses(expr) that returns True if the string containing only '(' and ')' is balanced, else False.",solution:`def is_balanced_parentheses(expr):
    stack = []
    for ch in expr:
        if ch == '(':
            stack.append(ch)
        elif ch == ')':
            if not stack: return False
            stack.pop()
    return len(stack) == 0`,markingScheme:"1 Mark for push '(', 1.5 Marks for ')' check and underflow return False, 0.5 Mark for final empty check."},{qNo:8,marks:3,question:"Write a function count_unmatched(expr) that returns the total number of unmatched brackets.",solution:`def count_unmatched(expr):
    stack = []
    unmatched_close = 0
    for ch in expr:
        if ch == '(':
            stack.append(ch)
        elif ch == ')':
            if stack: stack.pop()
            else: unmatched_close += 1
    return unmatched_close + len(stack)`,markingScheme:"1 Mark for stack push, 1.5 Marks for unmatched_close count, 0.5 Mark for returning sum."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python function is_balanced_all_brackets(expr) that handles '()', '[]', and '{}'. Return True if perfectly balanced, else False.
Test with: '{ [ a + (b * c) ] }' and '( [ a + b } )'.`,solution:`def is_balanced_all_brackets(expr):
    stack = []
    mapping = {')': '(', ']': '[', '}': '{'}
    for ch in expr:
        if ch in mapping.values():
            stack.append(ch)
        elif ch in mapping:
            if not stack or stack[-1] != mapping[ch]:
                return False
            stack.pop()
    return len(stack) == 0

print('Test 1:', is_balanced_all_brackets('{ [ a + (b * c) ] }')) # True
print('Test 2:', is_balanced_all_brackets('( [ a + b } )')) # False`,markingScheme:"2 Marks for mapping dictionary & opening bracket push, 2.5 Marks for closing bracket top matching & pop, 1.5 Marks for final stack empty check & tests."}]}]},{setId:7,title:"Set 7: Queue vs Stack Comparisons & Reversible Buffers",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the primary architectural difference between a Stack and a Queue?
(a) Stack is LIFO; Queue is FIFO
(b) Stack is nonlinear; Queue is linear
(c) Stack has two ends; Queue has one
(d) Stack uses trees; Queue uses lists`,solution:"(a) Stack is LIFO (Last In First Out); Queue is FIFO (First In First Out).",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"In which end are insertions and deletions done in a Stack?",solution:"Both insertions and deletions are done exclusively at the TOP end.",markingScheme:"1 Mark for at the TOP end."},{qNo:3,marks:1,question:"What does the operation Pop return when invoked on stack [10, 20, 30]?",solution:"30 (the last element).",markingScheme:"1 Mark for 30."},{qNo:4,marks:1,question:"True or False: A queue can be implemented using two stacks.",solution:"True. Two stacks (inbox and outbox) can simulate a FIFO queue.",markingScheme:"1 Mark for True."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to transfer all elements from stack1 into stack2 so that the order of elements is inverted.",solution:`stack2 = []
while stack1:
    stack2.append(stack1.pop())`,markingScheme:"1 Mark for while stack1, 1 Mark for stack2.append(stack1.pop())."},{qNo:6,marks:2,question:"State two real-world examples of a Stack.",solution:`1. A stack of plates in a cafeteria.
2. Browser navigation history (Back button pops the most recently visited page).`,markingScheme:"1 Mark per valid real-world example."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function copy_stack(src_stk) that returns an identical new copy of src_stk without modifying the original stack.",solution:`def copy_stack(src_stk):
    return list(src_stk)`,markingScheme:"1.5 Marks for list(src_stk) or src_stk.copy(), 1.5 Marks for explanation that original is unchanged."},{qNo:8,marks:3,question:"Write a function remove_bottom_element(stk) that removes the bottom-most element of stk and preserves the order of remaining elements.",solution:`def remove_bottom_element(stk):
    if not stk:
        return None
    temp = []
    while stk:
        temp.append(stk.pop())
    bottom = temp.pop() # removes bottom
    while temp:
        stk.append(temp.pop())
    return bottom`,markingScheme:"1 Mark for popping to temp, 1 Mark for removing bottom, 1 Mark for restoring elements into stk."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Implement a BrowserHistory class in Python using a Stack:
1. visit(url): Pushes a new URL onto the back_stack.
2. back(): Pops the current page and returns the previous URL. If no previous page exists, prints 'No history' and returns None.
3. current_page(): Returns the top URL without removing it.
Demonstrate by visiting 'google.com', 'python.org', 'cbse.nic.in', then going back twice.`,solution:`class BrowserHistory:
    def __init__(self):
        self.back_stack = []
        
    def visit(self, url):
        self.back_stack.append(url)
        print(f'Visited: {url}')
        
    def back(self):
        if len(self.back_stack) <= 1:
            print('No history')
            return None
        current = self.back_stack.pop()
        prev = self.back_stack[-1]
        print(f'Navigated back from {current} to {prev}')
        return prev
        
    def current_page(self):
        return self.back_stack[-1] if self.back_stack else None

h = BrowserHistory()
h.visit('google.com')
h.visit('python.org')
h.visit('cbse.nic.in')
h.back()
h.back()`,markingScheme:"2 Marks for visit method, 2.5 Marks for back method with history check, 1.5 Marks for current_page and demonstration."}]}]},{setId:8,title:"Set 8: Stack with Custom Objects & Complex Filtering",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What built-in statement is commonly used with pop() to handle stack empty condition gracefully?
(a) if stack:
(b) try-except IndexError:
(c) Both (a) and (b)
(d) while True:`,solution:"(c) Both (a) and (b). Both 'if stack:' guard check and 'try-except IndexError' are valid Python idioms.",markingScheme:"1 Mark for (c)."},{qNo:2,marks:1,question:"What is the result of bool([]) in Python when testing a stack?",solution:"False. An empty list evaluates to False in boolean context.",markingScheme:"1 Mark for False."},{qNo:3,marks:1,question:"What is an activation record / stack frame?",solution:"A chunk of memory pushed onto the system call stack containing the parameters, local variables, and return address of a function call.",markingScheme:"1 Mark for chunk of memory with parameters, locals, and return address."},{qNo:4,marks:1,question:"True or False: Elements can be inserted into the middle of a stack.",solution:"False. A stack strictly permits insertion only at the TOP.",markingScheme:"1 Mark for False."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
s.append(('A', 1))
s.append(('B', 2))
s.append(('C', 3))
print(s[-1][0], s.pop()[1], len(s))`,solution:`s[-1] is ('C', 3) -> s[-1][0] is 'A' (wait, s[-1] is ('C',3), s[-1][0] is 'C').
s.pop()[1] pops ('C', 3) and returns 3.
len(s) is now 2.
Output:
C 3 2`,markingScheme:"1 Mark for identifying 'C' and 3, 1 Mark for remaining len 2."},{qNo:6,marks:2,question:"Write code to find the maximum element in a numerical stack without losing any stack elements.",solution:`max_val = max(stk) if stk else None
print('Max:', max_val)`,markingScheme:"1 Mark for max(stk) without pop, 1 Mark for empty check."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_consonant_words(stk, words_list) that pushes all words that start with a consonant.",solution:`def push_consonant_words(stk, words_list):
    vowels = ('a', 'e', 'i', 'o', 'u')
    for w in words_list:
        if w and w[0].lower() not in vowels and w[0].isalpha():
            stk.append(w)`,markingScheme:"1 Mark for loop, 1.5 Marks for consonant check (isalpha and not in vowels), 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function count_elements_greater_than(stk, val) that counts elements in stk strictly greater than val without modifying stk.",solution:`def count_elements_greater_than(stk, val):
    return sum(1 for item in stk if item > val)`,markingScheme:"1.5 Marks for generator expression item > val, 1.5 Marks for sum() and non-destructive traversal."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with functions:
1. Push_Emp(stk, emp_dict): emp_dict has structure {eid: [name, dept, sal]}. Pushes [eid, name] of all employees with dept == 'Accounts' and sal >= 40000 into stk.
2. Pop_Emp(stk): Pops and displays each record. If empty, displays 'Underflow'.
Demonstrate with sample dictionary.`,solution:`def Push_Emp(stk, emp_dict):
    for eid, info in emp_dict.items():
        if info[1].lower() == 'accounts' and info[2] >= 40000:
            stk.append([eid, info[0]])

def Pop_Emp(stk):
    if not stk:
        print('Underflow')
        return
    print('Popped Accounts Employees:')
    while stk:
        rec = stk.pop()
        print(f'ID: {rec[0]}, Name: {rec[1]}')

def main():
    stk = []
    employees = {
        101: ['Suresh', 'Accounts', 45000],
        102: ['Anita', 'Sales', 50000],
        103: ['Rajesh', 'Accounts', 38000],
        104: ['Priya', 'Accounts', 62000]
    }
    Push_Emp(stk, employees)
    print('Stack after Push:', stk)
    Pop_Emp(stk)

main()`,markingScheme:"2.5 Marks for Push_Emp (dept == 'accounts' and sal >= 40000 check), 2.5 Marks for Pop_Emp (underflow check & while pop display), 1 Mark for main test."}]}]},{setId:9,title:"Set 9: Multi-Stack Operations & Advanced Algorithmic Tracing",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is an infix expression?
(a) Operator before operands
(b) Operator between operands
(c) Operator after operands
(d) Expression without operator`,solution:"(b) Operator between operands (e.g. A + B).",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:`What is a postfix (Reverse Polish) expression?
(a) Operator between operands
(b) Operator after operands
(c) Operator before operands
(d) Parenthesized expression`,solution:"(b) Operator after operands (e.g. A B +).",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:`What is the equivalent postfix form of (A + B) * C?
(a) A B + C *
(b) A B C + *
(c) + A B * C
(d) A + B C *`,solution:"(a) A B + C *.",markingScheme:"1 Mark for (a)."},{qNo:4,marks:1,question:"State whether postfix expressions require parentheses to define operator precedence.",solution:"No. The order of evaluation in postfix notation is strictly unambiguous and requires zero parentheses.",markingScheme:"1 Mark for No (unambiguous order without parentheses)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Evaluate the postfix expression using a stack table: 5 6 2 + * 12 4 / -",solution:`1. Push 5, push 6, push 2 -> [5, 6, 2]
2. '+' -> 6 + 2 = 8 -> push 8 -> [5, 8]
3. '*' -> 5 * 8 = 40 -> push 40 -> [40]
4. Push 12, push 4 -> [40, 12, 4]
5. '/' -> 12 / 4 = 3 -> push 3 -> [40, 3]
6. '-' -> 40 - 3 = 37 -> push 37 -> [37]
Final Result: 37`,markingScheme:"1 Mark for intermediate stack states, 1 Mark for final answer 37."},{qNo:6,marks:2,question:"Convert the infix expression A + B * C - D to postfix notation showing operator stack states.",solution:`Precedence: * > + == -
1. A -> Postfix: A
2. + -> Stack: [+]
3. B -> Postfix: A B
4. * -> Stack: [+, *]
5. C -> Postfix: A B C
6. - -> Pop * and +, Postfix: A B C * +, Stack: [-]
7. D -> Postfix: A B C * + D
8. End -> Pop -, Postfix: A B C * + D -
Result: A B C * + D -`,markingScheme:"1 Mark for correct precedence handling, 1 Mark for final expression: A B C * + D -."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function separate_even_odd(stk, even_stk, odd_stk) that pops all elements from stk and pushes even numbers to even_stk and odd numbers to odd_stk.",solution:`def separate_even_odd(stk, even_stk, odd_stk):
    while stk:
        val = stk.pop()
        if val % 2 == 0:
            even_stk.append(val)
        else:
            odd_stk.append(val)`,markingScheme:"1 Mark for while stk loop, 1 Mark for val % 2 == 0 check and push, 1 Mark for odd push."},{qNo:8,marks:3,question:"Write a function merge_stacks(stk1, stk2) that merges elements of stk2 into stk1 while maintaining the original order of stk1 below stk2.",solution:`def merge_stacks(stk1, stk2):
    stk1.extend(stk2)
    stk2.clear()`,markingScheme:"1.5 Marks for extend / appending stk2 elements onto stk1, 1.5 Marks for clearing stk2."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program with functions:
1. Push_Player(stk, player_list): player_list contains tuples (p_name, runs, wickets). Pushes player name into stk if runs > 500 or wickets > 20.
2. Pop_Player(stk): Pops and displays player names. If empty, prints 'No Players in Stack'.
Show execution.`,solution:`def Push_Player(stk, player_list):
    for p in player_list:
        if p[1] > 500 or p[2] > 20:
            stk.append(p[0])

def Pop_Player(stk):
    if not stk:
        print('No Players in Stack')
        return
    print('Popped Star Players:')
    while stk:
        print(stk.pop())

def main():
    stk = []
    players = [
        ('Virat', 650, 2),
        ('Bumrah', 45, 28),
        ('Rahul', 320, 0),
        ('Jadeja', 420, 22)
    ]
    Push_Player(stk, players)
    print('Star players stack:', stk)
    Pop_Player(stk)

main()`,markingScheme:"2.5 Marks for Push_Player (runs > 500 or wickets > 20 condition), 2.5 Marks for Pop_Player (empty check & while loop pop), 1 Mark for main."}]}]},{setId:10,title:"Set 10: Complete Stack Mastery & Board Examination Blueprint",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`In CBSE examination questions on Stacks, what is the standard signature for a Push function?
(a) Push(stk, item)
(b) stk.push(item)
(c) push_item()
(d) add(stk)`,solution:"(a) Push(stk, item) or Push(stk) accepting the target data structure as parameter.",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"What does the Pop function in CBSE questions return when the stack is empty?",solution:"'Underflow' or None (with message displayed).",markingScheme:"1 Mark for 'Underflow' / None."},{qNo:3,marks:1,question:"Which data structure is also known as a 'Pushdown List'?",solution:"A Stack.",markingScheme:"1 Mark for Stack."},{qNo:4,marks:1,question:"State the number of pointers maintained in a software stack.",solution:"One pointer (TOP).",markingScheme:"1 Mark for One pointer (TOP)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
stk = []
for i in [1, 2, 3, 4, 5]:
    stk.append(i * i)
print(stk.pop() + stk.pop())`,solution:`Pushed squares: 1, 4, 9, 16, 25.
First pop() -> 25
Second pop() -> 16
Sum = 25 + 16 = 41.
Output:
41`,markingScheme:"1 Mark for identifying 25 and 16, 1 Mark for 41."},{qNo:6,marks:2,question:"State two applications of stack in operating systems and compiler design.",solution:`1. Function call management and recursion (call stack).
2. Parsing and syntax tree evaluation of arithmetic expressions.`,markingScheme:"1 Mark per valid application."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_multiples(stk, lst, k) that pushes all elements from lst that are multiples of k into stk.",solution:`def push_multiples(stk, lst, k):
    for num in lst:
        if num % k == 0:
            stk.append(num)`,markingScheme:"1 Mark for loop, 1.5 Marks for num % k == 0 check, 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function pop_and_print_formatted(stk) that pops elements and prints them separated by ' -> ' followed by 'None'.",solution:`def pop_and_print_formatted(stk):
    if not stk:
        print('None')
        return
    while stk:
        print(stk.pop(), end=' -> ')
    print('None')`,markingScheme:"1 Mark for empty check, 1.5 Marks for while loop and end=' -> ', 0.5 Mark for final 'None'."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete CBSE standard program with functions:
1. Push_Hotel(stk, hotel_dict): hotel_dict contains {room_no: [guest_name, room_type, bill_amount]}. Pushes [room_no, guest_name] into stk if room_type == 'Deluxe' and bill_amount > 5000.
2. Pop_Hotel(stk): Pops and displays each guest's room and name until empty. If empty, prints 'Underflow'.
Demonstrate with sample hotel records.`,solution:`def Push_Hotel(stk, hotel_dict):
    for room_no, info in hotel_dict.items():
        if info[1].lower() == 'deluxe' and info[2] > 5000:
            stk.append([room_no, info[0]])

def Pop_Hotel(stk):
    if not stk:
        print('Stack Underflow!')
        return
    print('Popped Deluxe Guests:')
    while stk:
        room, name = stk.pop()
        print(f'Room: {room} | Guest: {name}')

def main():
    stk = []
    hotels = {
        101: ['Mr. Sharma', 'Standard', 3500],
        102: ['Ms. Roy', 'Deluxe', 7500],
        103: ['Dr. Sen', 'Deluxe', 4500],
        104: ['Mrs. Verma', 'Deluxe', 9000]
    }
    Push_Hotel(stk, hotels)
    print('Stack contents:', stk)
    Pop_Hotel(stk)

main()`,markingScheme:"2.5 Marks for Push_Hotel (info[1] == 'deluxe' and info[2] > 5000 condition & append), 2.5 Marks for Pop_Hotel (Underflow check & while pop display), 1 Mark for main."}]}]}],j=[{id:1,question:"Stack Data Structures Exam Blueprint Question 1: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:2,question:"Stack Data Structures Exam Blueprint Question 2: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:3,question:"Stack Data Structures Exam Blueprint Question 3: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:4,question:"Stack Data Structures Exam Blueprint Question 4: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:5,question:"Stack Data Structures Exam Blueprint Question 5: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:6,question:"Stack Data Structures Exam Blueprint Question 6: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:7,question:"Stack Data Structures Exam Blueprint Question 7: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:8,question:"Stack Data Structures Exam Blueprint Question 8: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:9,question:"Stack Data Structures Exam Blueprint Question 9: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:10,question:"Stack Data Structures Exam Blueprint Question 10: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:11,question:"Stack Data Structures Exam Blueprint Question 11: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:12,question:"Stack Data Structures Exam Blueprint Question 12: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:13,question:"Stack Data Structures Exam Blueprint Question 13: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:14,question:"Stack Data Structures Exam Blueprint Question 14: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:15,question:"Stack Data Structures Exam Blueprint Question 15: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:16,question:"Stack Data Structures Exam Blueprint Question 16: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:17,question:"Stack Data Structures Exam Blueprint Question 17: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:18,question:"Stack Data Structures Exam Blueprint Question 18: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:19,question:"Stack Data Structures Exam Blueprint Question 19: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:20,question:"Stack Data Structures Exam Blueprint Question 20: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:21,question:"Stack Data Structures Exam Blueprint Question 21: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:22,question:"Stack Data Structures Exam Blueprint Question 22: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:23,question:"Stack Data Structures Exam Blueprint Question 23: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:24,question:"Stack Data Structures Exam Blueprint Question 24: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:25,question:"Stack Data Structures Exam Blueprint Question 25: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."}],E=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: DATA STRUCTURES - STACKS (SAMPLE QUESTION PAPERS)\r
=========================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY CONCEPTS:\r
1. Principle: LIFO (Last In First Out).\r
2. Push: stack.append(item) -> O(1)\r
3. Pop:\r
   if not stack:\r
       print('Stack Underflow!')\r
       return None\r
   return stack.pop()\r
4. Peek: stack[-1] (reads top element without removing)\r
5. Underflow: Trying to pop from an empty stack (len(stk) == 0).\r
6. Traversal / Display: From top to bottom (range(len(stk)-1, -1, -1)).\r
7. CBSE Standard Questions:\r
   - Filter items from list/tuple/dict and push onto stack based on condition.\r
   - Pop and display elements until empty.\r
`;function F(){const[d,f]=r.useState(1),[g,k]=r.useState({}),[o,u]=r.useState(2700),[a,c]=r.useState(!1);r.useEffect(()=>{let t=null;return a&&o>0?t=setInterval(()=>{u(n=>n-1)},1e3):o===0&&c(!1),()=>clearInterval(t)},[a,o]);const i=l.find(t=>t.setId===d)||l[0],w=t=>{k(n=>({...n,[t]:!n[t]}))},x=()=>{c(!1),u(2700)},y=t=>{const n=Math.floor(t/60),s=t%60;return`${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(h,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(h,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Data Structures: Stacks (LIFO Operations): Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(P,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(v,{className:`w-5 h-5 ${o<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${o<300?"text-rose-400":"text-amber-300"}`,children:y(o)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>c(!a),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:a?"Pause Timer":"Start Timer",children:a?e.jsx(q,{className:"w-4 h-4"}):e.jsx(_,{className:"w-4 h-4"})}),e.jsx("button",{onClick:x,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(M,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:l.map(t=>{const n=t.setId===d;return e.jsxs("button",{onClick:()=>{f(t.setId),k({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${n?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",t.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:t.title.split(":")[1]||t.title})]},t.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(N,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:i.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",i.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",i.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:i.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:t.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[t.questions.length," ",t.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:t.questions.map(s=>{const m=`${i.setId}_${s.qNo}`,p=!!g[m];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",s.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:s.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",s.marks," ",s.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>w(m),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:p?"Hide Model Solution":"View Solution & Marking Scheme"}),p?e.jsx(U,{className:"w-3.5 h-3.5"}):e.jsx(A,{className:"w-3.5 h-3.5"})]}),p&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:s.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:s.markingScheme})]})]})]})]},s.qNo)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(C,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(b,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:E})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(B,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(S,{questions:j})]})]})}export{F as default};
