import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 5: Optimizing ArrayList: ensureCapacity(int) & trimToSize() Memory Tuning\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.ArrayList;\r
\r
public class ArrayListCapacityOptimizationDemo {\r
\r
    private static int getInternalCapacity(ArrayList<?> list) throws Exception {\r
        Field elementDataField = ArrayList.class.getDeclaredField("elementData");\r
        elementDataField.setAccessible(true);\r
        Object[] elementData = (Object[]) elementDataField.get(list);\r
        return elementData == null ? 0 : elementData.length;\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ArrayList OPTIMIZATION (ensureCapacity & trimToSize) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // SCENARIO 1: We know upfront that 50,000 records will be loaded:\r
        System.out.println(">>> 1. Using ensureCapacity(50000) to Pre-Allocate in 1 Shot:");\r
        ArrayList<String> optimizedList = new ArrayList<>();\r
        optimizedList.ensureCapacity(50000); // Pre-allocates array of 50,000 slots!\r
        System.out.println("  Capacity after ensureCapacity(50000): " + getInternalCapacity(optimizedList));\r
\r
        // SCENARIO 2: Ingest 30,000 records, leaving 20,000 empty slots:\r
        for (int i = 0; i < 30000; i++) {\r
            optimizedList.add("Record " + i);\r
        }\r
        System.out.printf("  Current State: Size=%d, Internal Capacity=%d (20,000 wasted slots!)%n",\r
                optimizedList.size(), getInternalCapacity(optimizedList));\r
\r
        // SCENARIO 3: Releasing wasted heap memory via trimToSize():\r
        System.out.println("\\n>>> 2. Releasing Memory via trimToSize():");\r
        optimizedList.trimToSize();\r
        System.out.printf("  State after trimToSize(): Size=%d, Internal Capacity=%d (Zero wasted memory!)%n",\r
                optimizedList.size(), getInternalCapacity(optimizedList));\r
\r
        System.out.println("\\n>>> 2 GOLDEN RULES FOR ArrayList PERFORMANCE:");\r
        System.out.println("  1. Bulk Load Upfront : Use 'new ArrayList<>(expectedSize)' or 'ensureCapacity(n)' to eliminate all resize array allocations.");\r
        System.out.println("  2. Long-Lived Caches : Call 'trimToSize()' on static/long-lived lists after loading to reclaim unused heap memory.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 5: ArrayList Optimization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYLIST TUNING:\r
   - Constructor: 'new ArrayList<>(expectedSize)'.\r
   - 'ensureCapacity(n)': pre-allocates capacity in 1 shot, eliminates resizes.\r
   - 'trimToSize()': shrinks backing array to match exact 'size'.\r
   - Essential for large datasets and long-lived memory caches.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"When should you use 'ensureCapacity(int minCapacity)' vs 'trimToSize()' on an ArrayList?",shortAnswer:"1. Use 'ensureCapacity(int)' BEFORE performing large batch insertions when the approximate element count is known, preventing multiple costly array allocations and memory copying passes. 2. Use 'trimToSize()' AFTER completing insertions on long-lived or cached lists to shrink the backing array down to the exact 'size', freeing unused memory slots for garbage collection.",explanation:"Standard enterprise heap tuning techniques for high-throughput Java applications.",hint:"ensureCapacity pre-allocates to avoid resizes; trimToSize shrinks the buffer to size to free memory.",level:"Intermediate",codeExample:"list.ensureCapacity(100000); // Pre-allocate; list.trimToSize(); // Shrink buffer"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capacity Optimization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Optimizing ArrayList: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ensureCapacity()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"trimToSize()"})," Tuning"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Tune JVM heap allocation: pre-allocating buffer capacities to eliminate repeated array resizes and reclaiming idle memory using ",e.jsx("code",{className:"text-sky-300 font-mono",children:"trimToSize()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ArrayListCapacityOptimizationDemo.java",highlightLines:[7,10,14,15,23,24,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optimization FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 007_002 Topic 5: ArrayList Optimization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic5_arraylist_optimization_note.txt"})}),e.jsx(a,{note:"If you know you are fetching 10,000 student records from a database, never use 'new ArrayList<>()' without arguments! Use 'new ArrayList<>(10000)'! That single change eliminates 12 separate array reallocations! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 6: java.util.LinkedList Internal Mechanics: Doubly Linked List Node Structure\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.LinkedList;\r
\r
public class LinkedListNodeStructureInternalsDemo {\r
\r
    // Simulating internal Node<E> structure of java.util.LinkedList:\r
    public static class MiniNode<E> {\r
        E item;\r
        MiniNode<E> next;\r
        MiniNode<E> prev;\r
\r
        MiniNode(MiniNode<E> prev, E element, MiniNode<E> next) {\r
            this.item = element;\r
            this.next = next;\r
            this.prev = prev;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: LinkedList DOUBLY LINKED NODE INTERNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LinkedList<String> list = new LinkedList<>();\r
        list.add("Swadeep Paul (Barrackpore)");\r
        list.add("Tuhina Das (Naihati)");\r
        list.add("Abhronila Das (Shyamnagar)");\r
\r
        System.out.println(">>> 1. LinkedList Elements:");\r
        System.out.println("  " + list);\r
\r
        System.out.println("\\n>>> ANATOMY OF A LinkedList NODE (java.util.LinkedList.Node<E>):");\r
        System.out.println("  +-----------------------------------------------------------+");\r
        System.out.println("  |                      Node<E> Structure                    |");\r
        System.out.println("  |  [Node<E> prev (8B)] | [E item (8B)] | [Node<E> next (8B)]|");\r
        System.out.println("  +-----------------------------------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> MEMORY OVERHEAD PER ELEMENT:");\r
        System.out.println("  - ArrayList : Stores raw 4-8 byte pointer in elementData[].");\r
        System.out.println("  - LinkedList: Allocates a separate Node object on the heap for EVERY element (24-32 bytes overhead per node!).");\r
        System.out.println("  - Pointer Chasing: Nodes are scattered across the heap, causing frequent CPU Cache Misses.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 6: LinkedList Node Internals\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINKEDLIST NODE INTERNALS:\r
   - Doubly linked list structure.\r
   - Node: '{ E item; Node next; Node prev; }'.\r
   - Heavy memory overhead (24-32 bytes per node).\r
   - Scattered heap allocation causes CPU cache misses.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Describe the internal data structure of 'java.util.LinkedList' and its memory overhead per element compared to 'ArrayList'.",shortAnswer:"'java.util.LinkedList' is implemented as a doubly linked list where each element is wrapped in a dedicated heap object: 'Node<E> { E item; Node<E> next; Node<E> prev; }'. While an ArrayList only stores a single reference pointer (4-8 bytes) in a contiguous array, each LinkedList Node requires 24 to 32 bytes of heap memory (object header + 3 pointers), creating massive memory overhead and GC pressure.",explanation:"Core structural reason why LinkedList consumes 4x-6x more memory than ArrayList.",hint:"Doubly linked list of Node objects (item, next, prev); creates 24-32 bytes of overhead per node.",level:"Intermediate",codeExample:"private static class Node<E> { E item; Node<E> next; Node<E> prev; }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"LinkedList Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.LinkedList"})," Internal Mechanics: Doubly Linked Node Structure"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect doubly linked list architecture: exploring the ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Node<E>"})," pointer layout (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"prev"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"item"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"next"}),") and analyzing per-node heap memory overhead."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"LinkedListNodeStructureInternalsDemo.java",highlightLines:[7,10,11,12,13,14,25,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LinkedList Internals FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 007_002 Topic 6: LinkedList Node Internals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic6_linkedlist_node_internals_note.txt"})}),e.jsx(a,{note:"Every time you add an element to a LinkedList, Java creates a brand new Node object on the heap with 3 reference pointers! That creates 6 times more memory overhead than an ArrayList! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 7: java.util.LinkedList Implementing Both List and Deque Interfaces\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Deque;\r
import java.util.LinkedList;\r
import java.util.List;\r
\r
public class LinkedListDualInterfaceContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: LinkedList AS BOTH List & Deque - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LinkedList<String> dualList = new LinkedList<>();\r
\r
        // 1. AS A LIST (Index-based access):\r
        List<String> asList = dualList;\r
        asList.add("Swadeep Paul");\r
        asList.add("Tuhina Das");\r
        System.out.println(">>> 1. Accessed via List Interface: " + asList.get(0));\r
\r
        // 2. AS A DEQUE (Head & Tail operations):\r
        Deque<String> asDeque = dualList;\r
        asDeque.addFirst("Abhronila Das (Inserted at Head)");\r
        asDeque.addLast("Debangshu Mukherjee (Inserted at Tail)");\r
\r
        System.out.println("\\n>>> 2. After Deque Head & Tail Additions:");\r
        System.out.println("  Peek First : " + asDeque.peekFirst());\r
        System.out.println("  Peek Last  : " + asDeque.peekLast());\r
        System.out.println("  All Items  : " + dualList);\r
\r
        // 3. AS A FIFO QUEUE / LIFO STACK:\r
        asDeque.push("Stack Top Item"); // LIFO push\r
        System.out.println("\\n>>> 3. LIFO Pop : " + asDeque.pop());\r
\r
        System.out.println("\\n>>> DUAL INTERFACE ARCHITECTURE:");\r
        System.out.println("  - LinkedList implements 'java.util.List<E>' AND 'java.util.Deque<E>'.");\r
        System.out.println("  - Provides List operations (get, set, indexOf) + Deque operations (addFirst, removeLast, push, pop, poll).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 7: LinkedList Dual Interface Contract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DUAL INTERFACE IMPLEMENTATION:\r
   - 'implements List<E>, Deque<E>, Cloneable, Serializable'.\r
   - List API: 'get(i)', 'set(i, val)', 'indexOf()'.\r
   - Deque API: 'addFirst()', 'addLast()', 'pollFirst()', 'pop()', 'push()'.\r
   - O(1) head and tail operations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why does 'java.util.LinkedList' implement both 'List' and 'Deque' interfaces in Java?",shortAnswer:"Because its underlying doubly linked list node structure naturally supports fast O(1) pointer updates at both ends (head and tail) as well as positional index traversal. Implementing both interfaces allows LinkedList to serve simultaneously as an indexed sequential List and as a double-ended Queue (Deque) or LIFO Stack.",explanation:"Core versatile design of java.util.LinkedList.",hint:"Doubly linked structure allows O(1) operations at head and tail (Deque) and indexed access (List).",level:"Intermediate",codeExample:'Deque<String> d = new LinkedList<>(); d.addFirst("A"); d.addLast("B");'}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Dual Interface"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"LinkedList"})," Implementing Both ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Deque"})," Interfaces"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Explore dual interface capabilities: utilizing LinkedList as a sequential index-based List and as a double-ended Queue (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"addFirst()"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"pollLast()"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"push()"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"pop()"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"LinkedListDualInterfaceContractDemo.java",highlightLines:[7,10,16,17,23,24,25,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Dual Interface FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 007_002 Topic 7: LinkedList Dual Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic7_linkedlist_dual_interface_note.txt"})}),e.jsx(a,{note:"LinkedList wears two hats in Java! When treated as a List, it has get(index); when treated as a Deque, it has addFirst() and removeLast()! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),L=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 8: LinkedList Performance: O(1) Head/Tail vs O(n) Indexed Access (Nearest End Traversal)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.LinkedList;\r
\r
public class LinkedListPerformanceCharacteristicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: LinkedList PERFORMANCE & NEAREST-END TRAVERSAL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LinkedList<Integer> list = new LinkedList<>();\r
        for (int i = 0; i < 50000; i++) list.add(i);\r
\r
        // 1. O(1) HEAD INSERTION / DELETION (Pointer updates only):\r
        long t1 = System.nanoTime();\r
        list.addFirst(-1);\r
        long t2 = System.nanoTime();\r
        System.out.printf(">>> 1. O(1) Head Insertion (addFirst) : %d ns%n", (t2 - t1));\r
\r
        // 2. O(n) MIDDLE ACCESS (Requires traversing pointers from nearest end!):\r
        long t3 = System.nanoTime();\r
        int midVal = list.get(25000); // Must traverse 25,000 pointers!\r
        long t4 = System.nanoTime();\r
        System.out.printf(">>> 2. O(n) Middle Access (get(25000)): %d ns (val=%d)%n", (t4 - t3), midVal);\r
\r
        System.out.println("\\n>>> HOW LinkedList.node(int index) OPTIMIZES TRAVERSAL:");\r
        System.out.println("  - If index < (size >> 1): Starts from 'first' node and traverses FORWARD using 'node.next'.");\r
        System.out.println("  - If index >= (size >> 1): Starts from 'last' node and traverses BACKWARD using 'node.prev'.");\r
        System.out.println("  - Traverses at most n/2 nodes, but still fundamentally O(n) linear time!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 8: LinkedList Performance Profile\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINKEDLIST PERFORMANCE:\r
   - addFirst() / addLast() → O(1) instant pointer update.\r
   - removeFirst() / removeLast() → O(1).\r
   - get(i) / set(i, val) → O(n) linear pointer traversal.\r
   - node(i) helper traverses from nearest end (first or last).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How does 'LinkedList.get(int index)' determine whether to traverse forward from the head or backward from the tail?",shortAnswer:"In the internal helper method 'node(int index)', LinkedList checks: 'if (index < (size >> 1))'. If the requested index is in the first half of the list, it begins at the 'first' pointer and steps forward using 'node.next'. If the index is in the second half, it begins at the 'last' pointer and steps backward using 'node.prev'.",explanation:"Internal binary search optimization for doubly linked list traversal.",hint:"Checks 'index < (size >> 1)'; traverses from head if in first half, from tail if in second half.",level:"Intermediate",codeExample:"Node<E> node(int index) { if (index < (size >> 1)) ... else ... }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"LinkedList Traversal"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["LinkedList Performance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(1)"})," Head/Tail vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"O(n)"})," Nearest-End Traversal"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace internal node traversal algorithms: exploring why head/tail operations execute in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," time while index lookups require walking pointers from the nearest end."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:L,title:"LinkedListPerformanceCharacteristicsDemo.java",highlightLines:[7,10,16,17,22,23,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LinkedList Performance FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 007_002 Topic 8: LinkedList Performance Profile",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic8_linkedlist_performance_note.txt"})}),e.jsx(a,{note:"If you call 'linkedList.get(50000)', Java literally walks 50,000 pointers one by one from head to node! Never loop through a LinkedList using an index 'for(int i=0; i<size; i++) list.get(i)' or it becomes a horrific O(n²) disaster! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 9: Comprehensive Head-to-Head Benchmark: ArrayList vs LinkedList (CPU Cache Locality)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.LinkedList;\r
import java.util.List;\r
\r
public class ArrayListVsLinkedListBenchmarkDemo {\r
\r
    private static final int ITERATIONS = 100_000;\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: HEAD-TO-HEAD BENCHMARK: ArrayList vs LinkedList - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> arrayList = new ArrayList<>();\r
        List<Integer> linkedList = new LinkedList<>();\r
\r
        // 1. BENCHMARK 1: SEQUENTIAL APPENDS (add()):\r
        long t1 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) arrayList.add(i);\r
        long t2 = System.currentTimeMillis();\r
        long alAppendTime = t2 - t1;\r
\r
        long t3 = System.currentTimeMillis();\r
        for (int i = 0; i < ITERATIONS; i++) linkedList.add(i);\r
        long t4 = System.currentTimeMillis();\r
        long llAppendTime = t4 - t3;\r
\r
        System.out.println(">>> 1. 100,000 Sequential Appends:");\r
        System.out.println("  ArrayList  : " + alAppendTime + " ms (Fast contiguous allocation)");\r
        System.out.println("  LinkedList : " + llAppendTime + " ms (100,000 separate Node heap allocations!)");\r
\r
        // 2. BENCHMARK 2: SEQUENTIAL ITERATION (for-each sum):\r
        long t5 = System.currentTimeMillis();\r
        long alSum = 0;\r
        for (int v : arrayList) alSum += v;\r
        long t6 = System.currentTimeMillis();\r
        long alIterTime = t6 - t5;\r
\r
        long t7 = System.currentTimeMillis();\r
        long llSum = 0;\r
        for (int v : linkedList) llSum += v;\r
        long t8 = System.currentTimeMillis();\r
        long llIterTime = t8 - t7;\r
\r
        System.out.println("\\n>>> 2. 100,000 Sequential Iteration / Traversal:");\r
        System.out.println("  ArrayList  : " + alIterTime + " ms (CPU L1/L2 Cache Prefetching Hits!)");\r
        System.out.println("  LinkedList : " + llIterTime + " ms (Pointer Chasing & CPU Cache Misses!)");\r
\r
        System.out.println("\\n>>> THE HARDWARE REALITY: CPU CACHE LINES (64 Bytes):");\r
        System.out.println("  - Modern CPUs load memory in 64-byte Cache Lines.");\r
        System.out.println("  - ArrayList is contiguous; loading one element loads the next 8-16 elements into CPU cache for free!");\r
        System.out.println("  - LinkedList nodes are scattered randomly across heap memory, forcing a cold RAM fetch on every node!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 9: ArrayList vs LinkedList Benchmark\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BENCHMARK COMPARISON:\r
   - Appends: ArrayList 3x-5x faster (no Node allocations).\r
   - Iteration: ArrayList 5x-10x faster (CPU Cache Lines).\r
   - Random Access: ArrayList O(1) vs LinkedList O(n).\r
   - Memory Overhead: ArrayList 4 bytes vs LinkedList 24-32 bytes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"Why does 'ArrayList' iterate significantly faster than 'LinkedList' on modern CPU hardware even though both are O(n) mathematically?",shortAnswer:"Due to 'CPU Spatial Locality and Hardware Prefetching'. ArrayList stores references in a contiguous memory array. When the CPU fetches an element, its hardware prefetcher loads an entire 64-byte cache line into high-speed L1/L2 CPU cache, executing subsequent reads instantly. In contrast, LinkedList nodes are scattered randomly across the JVM heap, causing frequent CPU cache misses and forcing expensive main RAM stalls (Pointer Chasing).",explanation:"Foundational computer architecture insight applied to Java data structures.",hint:"Contiguous array elements benefit from CPU L1/L2 cache prefetching; LinkedList nodes cause cache misses.",level:"Advanced",codeExample:"for (int x : arrayList) { ... } // 10x faster due to CPU cache line prefetching"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Hardware Benchmark"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Comprehensive Benchmark: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ArrayList"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"LinkedList"})," & CPU Cache Locality"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Execute real-world performance benchmarks: discovering how CPU spatial locality and 64-byte cache line prefetching give contiguous ArrayLists a decisive advantage over pointer-chasing LinkedLists."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"ArrayListVsLinkedListBenchmarkDemo.java",highlightLines:[7,10,18,19,23,24,33,34,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Benchmark FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:k,title:"Module 007_002 Topic 9: Benchmark & CPU Cache Locality",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic9_arraylist_vs_linkedlist_benchmark_note.txt"})}),e.jsx(a,{note:"In university textbooks, people teach that LinkedList is better for insertions. But on modern CPUs, ArrayList wins almost 100% of the time because hardware loves contiguous memory and CPU cache lines! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{E as T,j as a,C as b,O as c,D as d};
