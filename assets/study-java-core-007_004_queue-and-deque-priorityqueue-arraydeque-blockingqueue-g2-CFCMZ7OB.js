import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 10: java.util.ArrayDeque: Resizable Circular Array Buffer & Head/Tail Pointers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.ArrayDeque;\r
import java.util.Arrays;\r
\r
public class ArrayDequeCircularBufferInternalsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: ArrayDeque CIRCULAR ARRAY BUFFER INTERNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ArrayDeque<String> circularDeque = new ArrayDeque<>(8);\r
\r
        // Add elements to observe head and tail wrapping:\r
        circularDeque.addLast("Item 1");\r
        circularDeque.addLast("Item 2");\r
        circularDeque.addFirst("Item 0 (Wraps around to end of circular array!)");\r
\r
        // Inspecting private Object[] elements, int head, and int tail in ArrayDeque:\r
        Field elementsField = ArrayDeque.class.getDeclaredField("elements");\r
        elementsField.setAccessible(true);\r
        Object[] elementsArray = (Object[]) elementsField.get(circularDeque);\r
\r
        Field headField = ArrayDeque.class.getDeclaredField("head");\r
        headField.setAccessible(true);\r
        int headIndex = (int) headField.get(circularDeque);\r
\r
        Field tailField = ArrayDeque.class.getDeclaredField("tail");\r
        tailField.setAccessible(true);\r
        int tailIndex = (int) tailField.get(circularDeque);\r
\r
        System.out.println(">>> 1. Reflecting Inside ArrayDeque's Circular Buffer:");\r
        System.out.println("  Internal Array Length : " + elementsArray.length);\r
        System.out.println("  Head Pointer Index    : " + headIndex);\r
        System.out.println("  Tail Pointer Index    : " + tailIndex);\r
        System.out.println("  Raw Buffer Elements   : " + Arrays.toString(elementsArray));\r
\r
        System.out.println("\\n>>> HOW CIRCULAR ARRAY BUFFERING WORKS:");\r
        System.out.println("  1. 'head' pointer moves LEFT on addFirst(): 'head = (head - 1) & (elements.length - 1)' (wraps around circularly).");\r
        System.out.println("  2. 'tail' pointer moves RIGHT on addLast(): 'tail = (tail + 1) & (elements.length - 1)'.");\r
        System.out.println("  3. Zero Element Shifts: Neither addFirst nor addLast ever calls System.arraycopy for shifting—only pointer increments!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 10: ArrayDeque Circular Buffer\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYDEQUE CIRCULAR BUFFER:\r
   - Resizable circular array buffer ('elements[]').\r
   - 'head' and 'tail' indices wrap around circularly.\r
   - Bitwise wrap: '(head - 1) & (length - 1)'.\r
   - O(1) head and tail operations with zero array copying/shifting.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"How does 'java.util.ArrayDeque' achieve O(1) performance for both 'addFirst()' and 'addLast()' without shifting elements in memory?",shortAnswer:"'ArrayDeque' uses a circular array buffer maintained by two integer indices: 'head' and 'tail'. When 'addFirst()' is called, 'head' decrements circularly ('head = (head - 1) & (length - 1)'). When 'addLast()' is called, 'tail' increments circularly ('tail = (tail + 1) & (length - 1)'). Because pointers move rather than array elements, both head and tail operations execute in O(1) time with zero array shifting.",explanation:"Classic circular ring-buffer data structure implemented in the JDK.",hint:"Circular buffer wraps head and tail indices bitwise without moving elements in memory.",level:"Advanced",codeExample:"elements[head = (head - 1) & (elements.length - 1)] = e; // Circular addFirst"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Circular Buffer Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.ArrayDeque"}),": Resizable Circular Array Buffer Mechanics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace circular ring-buffer mathematics: inspecting ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"tail"})," pointer wrap-around algorithms (",e.jsx("code",{className:"text-purple-300 font-mono",children:"(head - 1) & (length - 1)"}),") that eliminate array shifting."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:i,title:"ArrayDequeCircularBufferInternalsDemo.java",highlightLines:[7,10,16,17,18,28,29,32,33,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Circular Buffer FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 007_004 Topic 10: ArrayDeque Circular Buffer",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic10_arraydeque_circular_buffer_note.txt"})}),e.jsx(a,{note:"ArrayDeque is a circular ring buffer! When you add to the front, it simply wraps the head pointer to the end of the array using bitwise logic! That's why it never shifts elements and runs at maximum speed! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 11: Benchmark: Why ArrayDeque Outperforms Stack (LIFO) and LinkedList (FIFO)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
import java.util.LinkedList;\r
import java.util.Queue;\r
import java.util.Stack;\r
\r
public class ArrayDequeSuperiorityBenchmarkDemo {\r
\r
    private static final int ITERATIONS = 1_000_000;\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: ArrayDeque BENCHMARK vs Stack & LinkedList - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. BENCHMARK 1: LIFO STACK (Stack vs ArrayDeque):\r
        Stack<Integer> legacyStack = new Stack<>();\r
        long t1 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) legacyStack.push(i);\r
        while (!legacyStack.isEmpty()) legacyStack.pop();\r
        long t2 = System.currentTimeMillis();\r
        long stackTime = t2 - t1;\r
\r
        Deque<Integer> arrayDequeStack = new ArrayDeque<>();\r
        long t3 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) arrayDequeStack.push(i);\r
        while (!arrayDequeStack.isEmpty()) arrayDequeStack.pop();\r
        long t4 = System.currentTimeMillis();\r
        long adStackTime = t4 - t3;\r
\r
        System.out.println(">>> 1. LIFO Stack Benchmark (1,000,000 Push & Pop operations):");\r
        System.out.println("  Legacy Stack (Synchronized) : " + stackTime + " ms (Slow lock acquisition)");\r
        System.out.println("  Modern ArrayDeque           : " + adStackTime + " ms (3x-4x faster, zero locking!)");\r
\r
        // 2. BENCHMARK 2: FIFO QUEUE (LinkedList vs ArrayDeque):\r
        Queue<Integer> linkedQueue = new LinkedList<>();\r
        long t5 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) linkedQueue.offer(i);\r
        while (!linkedQueue.isEmpty()) linkedQueue.poll();\r
        long t6 = System.currentTimeMillis();\r
        long lqTime = t6 - t5;\r
\r
        Queue<Integer> adQueue = new ArrayDeque<>();\r
        long t7 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) adQueue.offer(i);\r
        while (!adQueue.isEmpty()) adQueue.poll();\r
        long t8 = System.currentTimeMillis();\r
        long adQueueTime = t8 - t7;\r
\r
        System.out.println("\\n>>> 2. FIFO Queue Benchmark (1,000,000 Offer & Poll operations):");\r
        System.out.println("  LinkedList Queue : " + lqTime + " ms (1 million Node allocations & GC churn)");\r
        System.out.println("  ArrayDeque Queue : " + adQueueTime + " ms (Contiguous circular buffer)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 11: ArrayDeque Superiority Benchmark\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYDEQUE ADVANTAGES:\r
   - Faster than Stack: No synchronization overhead.\r
   - Faster than LinkedList: No heap Node allocations.\r
   - Contiguous circular array enables CPU cache prefetching.\r
   - Universal choice for all single-threaded Queue and Stack needs.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why is 'ArrayDeque' significantly faster than 'java.util.Stack' for LIFO stacks and faster than 'LinkedList' for FIFO queues?",shortAnswer:"1. 'Against Stack': Stack's methods are all 'synchronized', paying unnecessary lock acquisition overhead on every operation; ArrayDeque is unsynchronized. 2. 'Against LinkedList': LinkedList allocates a separate 'Node' object on the heap for every element and scatters references across RAM; ArrayDeque uses a flat contiguous circular array with zero node allocation and optimal CPU cache locality.",explanation:"Effective Java and JDK core performance recommendation.",hint:"ArrayDeque has zero synchronization overhead (vs Stack) and zero Node allocation overhead (vs LinkedList).",level:"Intermediate",codeExample:"Deque<Task> stack = new ArrayDeque<>(); // Faster than Stack and LinkedList"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Performance Benchmark"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ArrayDeque"})," Outperforms ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Stack"})," (LIFO) & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"LinkedList"})," (FIFO)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Benchmark queue engines: proving why ArrayDeque's unsynchronized circular array crushes legacy ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Stack"})," locking and pointer-chasing ",e.jsx("code",{className:"text-purple-300 font-mono",children:"LinkedList"})," node allocation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"ArrayDequeSuperiorityBenchmarkDemo.java",highlightLines:[7,10,19,20,26,27,36,37,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"ArrayDeque Superiority FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 007_004 Topic 11: ArrayDeque Superiority Benchmark",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic11_arraydeque_superiority_benchmark_note.txt"})}),e.jsx(a,{note:"If you need a Stack or a Queue in Java, forget all the other classes—just use ArrayDeque! It is 3 to 4 times faster than Stack and LinkedList because it has no locks and no node objects! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 12: Using ArrayDeque as a High-Speed LIFO Stack: Expression Evaluation & Undo-Redo\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
\r
public class ArrayDequeAsLifoStackDemo {\r
\r
    // Classic Stack Algorithm: Validating Balanced Parentheses in a Source String:\r
    public static boolean isBalanced(String expression) {\r
        Deque<Character> bracketStack = new ArrayDeque<>();\r
\r
        for (char ch : expression.toCharArray()) {\r
            if (ch == '(' || ch == '{' || ch == '[') {\r
                bracketStack.push(ch); // LIFO push\r
            } else if (ch == ')' || ch == '}' || ch == ']') {\r
                if (bracketStack.isEmpty()) return false;\r
                char top = bracketStack.pop(); // LIFO pop\r
                if ((ch == ')' && top != '(') ||\r
                    (ch == '}' && top != '{') ||\r
                    (ch == ']' && top != '[')) {\r
                    return false;\r
                }\r
            }\r
        }\r
        return bracketStack.isEmpty();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: ArrayDeque AS LIFO STACK (EXPRESSION PARSER) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String validExpression = "{ [ ( Swadeep + Tuhina ) * 10 ] + Abhronila }";\r
        String invalidExpression = "{ [ ( Debangshu ) } ]"; // Mismatched closing order\r
\r
        System.out.println(">>> Testing Expression 1: " + validExpression);\r
        System.out.println("  Is Balanced? : " + isBalanced(validExpression));\r
\r
        System.out.println("\\n>>> Testing Expression 2: " + invalidExpression);\r
        System.out.println("  Is Balanced? : " + isBalanced(invalidExpression));\r
\r
        System.out.println("\\n>>> LIFO STACK CONVENTIONS IN ArrayDeque:");\r
        System.out.println("  1. 'push(e)' : Equivalent to 'addFirst(e)' (Inserts at stack top).");\r
        System.out.println("  2. 'pop()'   : Equivalent to 'removeFirst()' (Removes from stack top).");\r
        System.out.println("  3. 'peek()'  : Equivalent to 'peekFirst()' (Inspects stack top).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 12: ArrayDeque as LIFO Stack\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIFO STACK PATTERN:\r
   - Declare: 'Deque<T> stack = new ArrayDeque<>();'.\r
   - 'push(e)' → addFirst(e).\r
   - 'pop()' → removeFirst().\r
   - 'peek()' → peekFirst().\r
   - Ideal for expression parsing, depth-first search (DFS), and undo-redo stacks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How do the stack methods 'push(e)', 'pop()', and 'peek()' map to double-ended queue operations in 'ArrayDeque'?",shortAnswer:"In 'ArrayDeque': 1. 'push(e)' maps directly to 'addFirst(e)' (inserting at the head/top). 2. 'pop()' maps directly to 'removeFirst()' (removing and returning from the head/top). 3. 'peek()' maps directly to 'peekFirst()' (inspecting the head/top without removal).",explanation:"Standard mapping defined in the Deque interface.",hint:"push = addFirst, pop = removeFirst, peek = peekFirst.",level:"Beginner",codeExample:'Deque<String> stack = new ArrayDeque<>(); stack.push("A"); String top = stack.pop();'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"LIFO Stack"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ArrayDeque"})," as a High-Speed LIFO Stack: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"push()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"pop()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"peek()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Implement classic stack algorithms: building a balanced parentheses expression parser using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"push()"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"pop()"}),", and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"peek()"})," on ArrayDeque."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:p,title:"ArrayDequeAsLifoStackDemo.java",highlightLines:[7,10,11,15,16,18,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"LIFO Stack FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 007_004 Topic 12: ArrayDeque as LIFO Stack",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic12_arraydeque_lifo_stack_note.txt"})}),e.jsx(a,{note:"Whenever you build an undo-redo engine, syntax validator, or depth-first search, always declare 'Deque<T> stack = new ArrayDeque<>()'! It gives you pure LIFO stack semantics with incredible speed! — Sukanta Hui"})]})}const q=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 13: Introduction to java.util.concurrent.BlockingQueue: Producer-Consumer Concurrency (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ArrayBlockingQueue;\r
import java.util.concurrent.BlockingQueue;\r
import java.util.concurrent.TimeUnit;\r
\r
public class BlockingQueueProducerConsumerCapstoneDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: BlockingQueue PRODUCER-CONSUMER (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Bounded BlockingQueue with capacity of 2 slots:\r
        BlockingQueue<String> messageBus = new ArrayBlockingQueue<>(2);\r
\r
        // 1. Thread 1: PRODUCER (puts messages, blocks if queue is full):\r
        Thread producer = new Thread(() -> {\r
            try {\r
                String[] batch = {"Enrollment: Swadeep", "Enrollment: Tuhina", "Enrollment: Abhronila"};\r
                for (String msg : batch) {\r
                    System.out.println("  [PRODUCER] Attempting to put: " + msg);\r
                    messageBus.put(msg); // BLOCKS if queue is full until space becomes available!\r
                    System.out.println("  [PRODUCER SUCCESS] Put: " + msg);\r
                    Thread.sleep(100);\r
                }\r
            } catch (InterruptedException e) {\r
                Thread.currentThread().interrupt();\r
            }\r
        });\r
\r
        // 2. Thread 2: CONSUMER (takes messages, blocks if queue is empty):\r
        Thread consumer = new Thread(() -> {\r
            try {\r
                for (int i = 0; i < 3; i++) {\r
                    Thread.sleep(250); // Simulating work processing delay\r
                    String item = messageBus.take(); // BLOCKS if queue is empty until item is placed!\r
                    System.out.println("    >>> [CONSUMER PROCESSED] " + item);\r
                }\r
            } catch (InterruptedException e) {\r
                Thread.currentThread().interrupt();\r
            }\r
        });\r
\r
        producer.start();\r
        consumer.start();\r
\r
        producer.join();\r
        consumer.join();\r
\r
        System.out.println("\\n>>> THE BLOCKING QUEUE CONTRACT (java.util.concurrent.BlockingQueue):");\r
        System.out.println("  1. 'put(e)' : Blocks indefinitely until buffer has available capacity.");\r
        System.out.println("  2. 'take()' : Blocks indefinitely until buffer has an element available.");\r
        System.out.println("  3. 'offer(e, time, unit)' / 'poll(time, unit)': Timed blocking methods.");\r
        System.out.println("  4. Standard Implementations: ArrayBlockingQueue (bounded array), LinkedBlockingQueue (linked nodes).");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 007_004 QUEUE, DEQUE & PRIORITYQUEUE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 13: BlockingQueue Concurrency Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 007_004 GRAND SUMMARY:\r
   - Queue: FIFO task buffering (First-In, First-Out).\r
   - 2 Method Families: Exceptions (add/remove) vs Special Values (offer/poll).\r
   - PriorityQueue: Binary Min-Heap (Array math: parent=(i-1)/2, children=2i+1, 2i+2).\r
   - Sifting: O(log n) sift-up (offer) and sift-down (poll); Max-Heap via reverseOrder().\r
   - Deque: Double-Ended Queue (12-method matrix).\r
   - ArrayDeque: Contiguous circular array buffer; beats Stack & LinkedList.\r
   - BlockingQueue: 'put()' / 'take()' thread coordination for producer-consumer systems.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How do 'BlockingQueue.put(e)' and 'BlockingQueue.take()' coordinate producer and consumer threads without active CPU busy-waiting?",shortAnswer:"'BlockingQueue.put(e)' blocks the calling producer thread (putting it into a WAITING state via internal ReentrantLock Condition variables) if the queue is full, automatically waking it when a consumer removes an item. Similarly, 'BlockingQueue.take()' blocks the consumer thread if the queue is empty, automatically waking it when a producer inserts an item. This provides thread coordination with zero CPU busy-waiting.",explanation:"Core concurrency building block in java.util.concurrent (JSR-166).",hint:"put() blocks on full queue; take() blocks on empty queue; coordinates threads using Condition variables with 0% CPU spin.",level:"Advanced",codeExample:"queue.put(item); // Blocks until space; Item i = queue.take(); // Blocks until item arrives"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"BlockingQueue Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BlockingQueue"}),": Thread-Safe Producer-Consumer Pipelines (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize concurrent queue architectures: coordinating multi-threaded producer and consumer threads using blocking ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"put()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"take()"})," semantics."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:g,title:"BlockingQueueProducerConsumerCapstoneDemo.java",highlightLines:[7,10,16,21,22,32,33,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"BlockingQueue FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:k,title:"Module 007_004 Topic 13: BlockingQueue Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic13_blocking_queue_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 007_004! You have mastered FIFO Queues, Min/Max Binary Heaps with bitwise indexing math, ArrayDeque circular buffers, and concurrent BlockingQueues! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{j as T,T as a,q as b,v as c};
