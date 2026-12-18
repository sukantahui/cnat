import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 5: PriorityQueue Internal Structure: Binary Min-Heap Array Indexing Mathematics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.Arrays;\r
import java.util.PriorityQueue;\r
\r
public class PriorityQueueMinHeapArrayMathDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: PriorityQueue MIN-HEAP ARRAY MATHEMATICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();\r
        // Ingest numbers in random order:\r
        minHeap.offer(50);\r
        minHeap.offer(20);\r
        minHeap.offer(80);\r
        minHeap.offer(10);\r
        minHeap.offer(30);\r
        minHeap.offer(90);\r
\r
        // Inspecting private Object[] queue backing array:\r
        Field queueField = PriorityQueue.class.getDeclaredField("queue");\r
        queueField.setAccessible(true);\r
        Object[] queueArray = (Object[]) queueField.get(minHeap);\r
\r
        System.out.println(">>> 1. Backing Object[] queue Array State:");\r
        System.out.println("  Active Elements in Array: " + Arrays.toString(Arrays.copyOf(queueArray, minHeap.size())));\r
        System.out.println("  Root of Heap (Index 0)  : " + queueArray[0] + " (Smallest element guaranteed at index 0!)");\r
\r
        System.out.println("\\n>>> 2. BINARY HEAP ARRAY MATHEMATICAL INDEXING FORMULAS:");\r
        System.out.println("  For any node at index 'i':");\r
        System.out.println("    - Parent Index      : (i - 1) / 2");\r
        System.out.println("    - Left Child Index  : (2 * i) + 1");\r
        System.out.println("    - Right Child Index : (2 * i) + 2");\r
        System.out.println();\r
        System.out.println(">>> 3. Tracing Tree Nodes in our Array:");\r
        System.out.printf("  Root [Index 0 = %d]: Left Child [Index 1 = %d], Right Child [Index 2 = %d]%n",\r
                queueArray[0], queueArray[1], queueArray[2]);\r
        System.out.printf("  Node [Index 1 = %d]: Left Child [Index 3 = %d], Right Child [Index 4 = %d]%n",\r
                queueArray[1], queueArray[3], queueArray[4]);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 5: Binary Min-Heap Array Math\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MIN-HEAP ARRAY MATHEMATICS:\r
   - Root (minimum): always at index 0 ('queue[0]').\r
   - Parent of 'i'     → '(i - 1) / 2'.\r
   - Left child of 'i'  → '2 * i + 1'.\r
   - Right child of 'i' → '2 * i + 2'.\r
   - Zero pointer overhead; stores complete binary tree in a flat array.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the mathematical formulas used to locate the parent, left child, and right child of a node at index 'i' in PriorityQueue's backing array?",shortAnswer:"In a zero-indexed binary heap array: 1. 'Parent Index' = '(i - 1) / 2' (integer division). 2. 'Left Child Index' = '(2 * i) + 1'. 3. 'Right Child Index' = '(2 * i) + 2'. This allows complete binary trees to be represented compactly in a flat array without allocating separate pointer node objects.",explanation:"Classic binary heap array indexing mathematics.",hint:"Parent: (i-1)/2, Left Child: 2i+1, Right Child: 2i+2.",level:"Intermediate",codeExample:"int parent = (i - 1) >>> 1; int left = (i << 1) + 1; int right = left + 1;"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Min-Heap Array Math"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"PriorityQueue Internal Structure: Binary Min-Heap Array Indexing Mathematics"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace binary heap storage: calculating parent (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(i-1)/2"}),") and child (",e.jsx("code",{className:"text-sky-300 font-mono",children:"2i+1"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"2i+2"}),") offsets in flat array buffers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"PriorityQueueMinHeapArrayMathDemo.java",highlightLines:[7,10,16,17,24,25,30,31,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Heap Mathematics FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 007_004 Topic 5: Binary Min-Heap Array Math",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic5_min_heap_array_math_note.txt"})}),e.jsx(a,{note:"Binary heaps do not need node pointers like linked trees! Because the tree is completely full, we store all nodes in a flat array and compute children with '(2*i) + 1'! It is clean, fast, and cache-friendly! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 6: PriorityQueue Operations: O(log n) Sift-Up (offer) & Sift-Down (poll)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.PriorityQueue;\r
\r
public class PriorityQueueSiftOperationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: PriorityQueue SIFT-UP & SIFT-DOWN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PriorityQueue<Integer> pq = new PriorityQueue<>();\r
\r
        // 1. INSERTION & SIFT-UP (siftUp / siftUpUsingComparator):\r
        // Element is added at tail, then swapped UP with its parent until min-heap property is satisfied:\r
        pq.offer(30);\r
        pq.offer(20);\r
        pq.offer(10); // Sifts up to root index 0!\r
\r
        System.out.println(">>> 1. Sift-Up on Insertion (offer()):");\r
        System.out.println("  Top of Heap (peek()) : " + pq.peek() + " (O(1) instant read)");\r
\r
        // 2. EXTRACTION & SIFT-DOWN (siftDown / siftDownUsingComparator):\r
        // Root is removed, last element moves to root, then swapped DOWN with smaller child:\r
        int extractedMin = pq.poll(); // Removes 10, sifts down to restore heap!\r
\r
        System.out.println("\\n>>> 2. Sift-Down on Extraction (poll()):");\r
        System.out.println("  Extracted Min Element : " + extractedMin);\r
        System.out.println("  New Root after Sift-Down: " + pq.peek());\r
\r
        System.out.println("\\n>>> TIME COMPLEXITY OF HEAP OPERATIONS:");\r
        System.out.println("  - peek()  : O(1)     (Directly reads array[0])");\r
        System.out.println("  - offer() : O(log n) (Sift-up tree height)");\r
        System.out.println("  - poll()  : O(log n) (Sift-down tree height)");\r
        System.out.println("  - remove(Object): O(n) (Requires linear scan to find item before sifting)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 6: Sift-Up & Sift-Down Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HEAP SIFTING OPERATIONS:\r
   - 'peek()' → O(1) instant root lookup ('queue[0]').\r
   - 'offer()' → O(log n) sift-up from tail.\r
   - 'poll()' → O(log n) sift-down from root.\r
   - 'remove(o)' → O(n) linear search + O(log n) sift.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"Explain the mechanics of 'sift-up' during 'offer()' and 'sift-down' during 'poll()' in a PriorityQueue.",shortAnswer:"1. 'Sift-Up (offer)': The new element is appended to the end of the array. It compares itself with its parent at '(k-1)/2'; if smaller, it swaps with the parent, repeating upward until the heap invariant is restored (O(log n)). 2. 'Sift-Down (poll)': The root at index 0 is returned. The last array element is moved to index 0, then compared with its smallest child; if larger, it swaps downward, repeating until the heap invariant is restored (O(log n)).",explanation:"Core heap algorithms in the Java runtime library.",hint:"offer() uses sift-up from tail to root; poll() replaces root with last item and uses sift-down.",level:"Intermediate",codeExample:"private void siftUp(int k, E x) { ... } private void siftDown(int k, E x) { ... }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Heap Sifting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["PriorityQueue Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(log n)"})," Sift-Up & Sift-Down Mechanics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect heap restoration algorithms: analyzing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"siftUp"})," on insertion (",e.jsx("code",{className:"text-sky-300 font-mono",children:"offer"}),"), ",e.jsx("code",{className:"text-amber-300 font-mono",children:"siftDown"})," on extraction (",e.jsx("code",{className:"text-purple-300 font-mono",children:"poll"}),"), and constant-time root peeks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"PriorityQueueSiftOperationsDemo.java",highlightLines:[7,10,16,17,18,24,25,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Heap Sifting FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 007_004 Topic 6: Sift-Up & Sift-Down Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic6_heap_sift_operations_note.txt"})}),e.jsx(a,{note:"When you add an item to a PriorityQueue, Java 'bubbles' it up the tree until it finds its proper place (sift-up). When you remove the top item, Java takes the bottom item, puts it at the top, and 'bubbles' it down (sift-down)! Both take O(log n) time! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 7: Building a Max-Heap Using Collections.reverseOrder() / Custom Reverse Comparators\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Collections;\r
import java.util.PriorityQueue;\r
import java.util.Queue;\r
\r
public class PriorityQueueMaxHeapReverseOrderDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: BUILDING A MAX-HEAP IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. DEFAULT MIN-HEAP (Lowest number extracted first):\r
        Queue<Integer> minHeap = new PriorityQueue<>();\r
        minHeap.offer(4500);\r
        minHeap.offer(1200);\r
        minHeap.offer(9800);\r
\r
        System.out.println(">>> 1. Default Min-Heap Dispatch (Lowest Fee First):");\r
        while (!minHeap.isEmpty()) {\r
            System.out.println("  Min Polled : ₹" + minHeap.poll());\r
        }\r
\r
        // 2. REVERSE MAX-HEAP (Highest number extracted first via Collections.reverseOrder()):\r
        Queue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());\r
        maxHeap.offer(4500);\r
        maxHeap.offer(1200);\r
        maxHeap.offer(9800);\r
\r
        System.out.println("\\n>>> 2. Max-Heap Dispatch (Collections.reverseOrder() - Highest Fee First):");\r
        while (!maxHeap.isEmpty()) {\r
            System.out.println("  Max Polled : ₹" + maxHeap.poll());\r
        }\r
\r
        System.out.println("\\n>>> REAL-WORLD MAX-HEAP USE CASES:");\r
        System.out.println("  1. Top-K Largest Elements: Finding the highest revenue branches or highest student scores in a stream.");\r
        System.out.println("  2. CPU Process Schedulers: Highest priority CPU threads dispatched first.");\r
        System.out.println("  3. Financial Trading Engines: Highest bidding buyers matched first with sellers.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 7: Building a Max-Heap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAX-HEAP IN JAVA:\r
   - Default PriorityQueue = Min-Heap.\r
   - Max-Heap syntax: 'new PriorityQueue<>(Collections.reverseOrder())'.\r
   - Root index 0 holds the maximum element.\r
   - Essential for Top-K largest problems and priority dispatching.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How do you instantiate a 'Max-Heap' using Java's standard 'PriorityQueue' class?",shortAnswer:"By passing 'Collections.reverseOrder()' (or a custom reversed Comparator) into the PriorityQueue constructor: 'PriorityQueue<T> maxHeap = new PriorityQueue<>(Collections.reverseOrder());'. This reverses the natural comparison logic, ensuring the maximum element sits at the root index 0.",explanation:"Standard interview and LeetCode algorithmic technique in Java.",hint:"Pass 'Collections.reverseOrder()' into the PriorityQueue constructor.",level:"Beginner",codeExample:"PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Max-Heap Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Building a Max-Heap Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections.reverseOrder()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct inverted priority heaps: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collections.reverseOrder()"})," to build Max-Heaps for Top-K stream queries and highest-bidder scheduling."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"PriorityQueueMaxHeapReverseOrderDemo.java",highlightLines:[7,10,16,17,24,25,26,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Max-Heap FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 007_004 Topic 7: Building a Max-Heap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic7_max_heap_reverse_order_note.txt"})}),e.jsx(a,{note:"By default, PriorityQueue is a Min-Heap (smallest item at top). If you want a Max-Heap (largest item at top), just pass 'Collections.reverseOrder()' to the constructor! It is that simple! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 8: The java.util.Deque (Double-Ended Queue) Interface: Head & Tail Operations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
\r
public class DequeDoubleEndedQueueContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: java.util.Deque (DOUBLE-ENDED QUEUE) CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Deque<String> dispatcher = new ArrayDeque<>();\r
\r
        // 1. Ingesting at Both Ends:\r
        dispatcher.addFirst("Regular Task 1");\r
        dispatcher.addLast("Low Priority Task 2");\r
        dispatcher.addFirst("VIP Emergency Task 0 (Jumped to Head!)");\r
\r
        System.out.println(">>> 1. Deque State after Dual-End Ingestion:");\r
        System.out.println("  " + dispatcher);\r
\r
        // 2. Extracting from Both Ends:\r
        System.out.println("\\n>>> 2. Dual-End Extractions:");\r
        System.out.println("  Removed from Head (removeFirst()) : " + dispatcher.removeFirst());\r
        System.out.println("  Removed from Tail (removeLast())  : " + dispatcher.removeLast());\r
        System.out.println("  Remaining in Deque                : " + dispatcher);\r
\r
        System.out.println("\\n>>> THE 3 PERSONAS OF java.util.Deque<E>:");\r
        System.out.println("  1. FIFO Queue : 'offerLast(e)' + 'pollFirst()' (First-In, First-Out).");\r
        System.out.println("  2. LIFO Stack : 'push(e)' + 'pop()' (Last-In, First-Out).");\r
        System.out.println("  3. Double Queue: Ingest and extract at both head and tail dynamically.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 8: java.util.Deque Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEQUE CONTRACT:\r
   - Double-Ended Queue (pronounced 'deck').\r
   - Insert and extract at both head and tail.\r
   - Replaces legacy 'Stack' class for LIFO operations.\r
   - Dual-mode: acts as FIFO queue, LIFO stack, and deque buffer.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What does 'Deque' stand for in Java, and what are its 3 primary architectural use cases?",shortAnswer:"'Deque' stands for 'Double-Ended Queue' (pronounced 'deck'). It supports element insertion and removal at both endpoints. Its 3 primary use cases are: 1. 'FIFO Queue' (operating at head and tail), 2. 'LIFO Stack' (push and pop at head), and 3. 'Bidirectional Work Stealing' buffers in thread pools (e.g. ForkJoinPool).",explanation:"Core contract of java.util.Deque introduced in Java 6.",hint:"Double-Ended Queue; can act as a FIFO Queue, a LIFO Stack, or a bidirectional work-stealing buffer.",level:"Beginner",codeExample:'Deque<String> dq = new ArrayDeque<>(); dq.addFirst("Head"); dq.addLast("Tail");'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Deque Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Deque"})," Interface: Double-Ended Queue Architecture"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master double-ended collection semantics: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Deque"})," as a versatile FIFO buffer, high-speed LIFO stack, and bidirectional work-stealing queue."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"DequeDoubleEndedQueueContractDemo.java",highlightLines:[7,10,16,17,18,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Deque FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 007_004 Topic 8: java.util.Deque Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic8_deque_interface_note.txt"})}),e.jsx(a,{note:"Deque (pronounced 'deck') is like a train tunnel with doors at both ends! You can load passengers from the front (addFirst) or the back (addLast), and unload them from either end! — Sukanta Hui"})]})}const q=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 9: Deque Method Suite: offerFirst/Last, pollFirst/Last & peekFirst/Last Matrix\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
\r
public class DequeMethodSuiteMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: Deque COMPLETE METHOD MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Deque<String> deque = new ArrayDeque<>();\r
\r
        // 1. Safe Special-Value Additions (offerFirst & offerLast):\r
        deque.offerFirst("Swadeep (Head)");\r
        deque.offerLast("Tuhina (Tail)");\r
        deque.offerFirst("Abhronila (New Head)");\r
\r
        System.out.println(">>> 1. Ingestion via offerFirst & offerLast:");\r
        System.out.println("  Deque Elements: " + deque);\r
\r
        // 2. Safe Inspection (peekFirst & peekLast):\r
        System.out.println("\\n>>> 2. Inspection (peekFirst & peekLast):");\r
        System.out.println("  peekFirst() : " + deque.peekFirst());\r
        System.out.println("  peekLast()  : " + deque.peekLast());\r
\r
        // 3. Safe Extraction (pollFirst & pollLast):\r
        System.out.println("\\n>>> 3. Extraction (pollFirst & pollLast):");\r
        System.out.println("  pollFirst() : " + deque.pollFirst() + " (Extracted Head)");\r
        System.out.println("  pollLast()  : " + deque.pollLast() + " (Extracted Tail)");\r
        System.out.println("  Remaining   : " + deque);\r
\r
        System.out.println("\\n>>> THE COMPLETE DEQUE METHOD MATRIX (12 CORE METHODS):");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Position & Action | Throws Exception on Fail  | Returns Special Value     |");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Insert at Head    | addFirst(e) / push(e)     | offerFirst(e) -> false    |");\r
        System.out.println("| Insert at Tail    | addLast(e) / add(e)       | offerLast(e) -> false     |");\r
        System.out.println("| Remove from Head  | removeFirst() / pop()     | pollFirst() -> null       |");\r
        System.out.println("| Remove from Tail  | removeLast()              | pollLast() -> null        |");\r
        System.out.println("| Examine Head      | getFirst() / element()    | peekFirst() -> null       |");\r
        System.out.println("| Examine Tail      | getLast()                 | peekLast() -> null        |");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 9: Deque Method Matrix\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEQUE 12-METHOD MATRIX:\r
   - Head: addFirst/offerFirst, removeFirst/pollFirst, getFirst/peekFirst.\r
   - Tail: addLast/offerLast, removeLast/pollLast, getLast/peekLast.\r
   - Stack methods: 'push()' = addFirst, 'pop()' = removeFirst.\r
   - Special-value methods return false/null on bounds violations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Summarize the 12 core methods of the 'java.util.Deque' interface organized by head/tail position and error handling strategy.",shortAnswer:"1. 'Head Operations': Exception: 'addFirst(e)', 'removeFirst()', 'getFirst()'. Special Value: 'offerFirst(e)', 'pollFirst()', 'peekFirst()'. 2. 'Tail Operations': Exception: 'addLast(e)', 'removeLast()', 'getLast()'. Special Value: 'offerLast(e)', 'pollLast()', 'peekLast()'. Stack equivalents 'push/pop' map to 'addFirst/removeFirst'.",explanation:"Complete 12-method matrix of java.util.Deque.",hint:"6 methods for Head (add/remove/get vs offer/poll/peek) and 6 matching methods for Tail.",level:"Intermediate",codeExample:'dq.offerFirst("H"); dq.offerLast("T"); String h = dq.pollFirst(); String t = dq.pollLast();'}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"12-Method Matrix"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Deque Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"offerFirst()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"pollLast()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"peekFirst()"})," Matrix"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete 12-method Deque matrix: comparing head and tail manipulation APIs across exception-throwing and safe special-value failure modes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:j,title:"DequeMethodSuiteMatrixDemo.java",highlightLines:[7,10,16,17,18,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Deque Matrix FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 007_004 Topic 9: Deque Method Matrix",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic9_deque_method_matrix_note.txt"})}),e.jsx(a,{note:"Memorizing the 12 Deque methods is easy! Just remember 3 verbs (add/offer, remove/poll, get/peek) and attach either 'First' or 'Last' to each! That covers all 12 combinations! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{k as T,I as a,O as b,q as c,M as d};
