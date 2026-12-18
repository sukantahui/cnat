import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 5: The 4 Primary Branches of JCF: List, Set, Queue & Map Taxonomy Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class FourPrimaryJcfBranchesTaxonomyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE 4 PRIMARY BRANCHES OF JCF - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 PILLARS OF JAVA DATA STRUCTURES:");\r
        System.out.println("  1. LIST   : Ordered Sequence | Zero-Indexed | Permits Duplicates.");\r
        System.out.println("              Implementations: ArrayList (fast read), LinkedList (fast node insert), Vector (legacy synchronized).");\r
        System.out.println();\r
        System.out.println("  2. SET    : Unique Elements | Forbids Duplicates | Mathematical Set.");\r
        System.out.println("              Implementations: HashSet (O(1) unordered), LinkedHashSet (insertion ordered), TreeSet (red-black sorted).");\r
        System.out.println();\r
        System.out.println("  3. QUEUE  : FIFO / LIFO Buffers | Task Scheduling & Dispatching.");\r
        System.out.println("              Implementations: PriorityQueue (natural/custom heap order), ArrayDeque (blazing double-ended queue).");\r
        System.out.println();\r
        System.out.println("  4. MAP    : Key-Value Dictionary | Unique Keys | Fast Lookups.");\r
        System.out.println("              Implementations: HashMap (O(1) hash bucket), LinkedHashMap (ordered entries), TreeMap (sorted keys).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 5: 4 Primary Branches of JCF\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 JCF BRANCHES:\r
   - List  : Index-based sequence, permits duplicates.\r
   - Set   : Mathematical uniqueness, no duplicates.\r
   - Queue : FIFO/LIFO processing buffer.\r
   - Map   : Key-Value dictionary (unique keys).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Summarize the primary behavioral differences among List, Set, Queue, and Map in the Java Collections Framework.",shortAnswer:"1. 'List': Ordered sequence accessed by numeric index; permits duplicate elements. 2. 'Set': Mathematical set containing strictly unique elements; forbids duplicates. 3. 'Queue/Deque': Collection designed for holding elements prior to processing (FIFO queue, LIFO stack, or Priority heap). 4. 'Map': Key-Value dictionary where each unique key maps to exactly one value.",explanation:"The foundational taxonomy of all Java data structures.",hint:"List = ordered/duplicates; Set = unique/no duplicates; Queue = processing buffer; Map = key-value pairs.",level:"Beginner",codeExample:"List<T> list; Set<T> set; Queue<T> queue; Map<K, V> map;"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JCF 4 Branches"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 4 Primary Branches of JCF: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Set"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Queue"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Map"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the four pillars of Java collections: comparing indexing, uniqueness contracts, buffering semantics, and key-value mapping paradigms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"FourPrimaryJcfBranchesTaxonomyDemo.java",highlightLines:[7,10,13,14,16,17,19,20,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"4 Branches FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 007_001 Topic 5: 4 Primary JCF Branches",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic5_four_primary_jcf_branches_note.txt"})}),e.jsx(a,{note:"Whenever you have data to store, ask yourself 3 questions: Do I need an ordered list (List)? Do I need strict uniqueness (Set)? Do I need key-value lookup (Map)? Or do I need a processing queue (Queue)? Your answer picks the right branch instantly! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 6: 1. java.util.List: Ordered Zero-Indexed Sequence & Duplicate Permissibility\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ListInterfaceContractBehaviorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: java.util.List<E> CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRankings = new ArrayList<>();\r
\r
        // 1. Positional Insertion:\r
        studentRankings.add("Swadeep Paul (Rank 1)");\r
        studentRankings.add("Tuhina Das (Rank 2)");\r
        studentRankings.add("Abhronila Das (Rank 3)");\r
\r
        // 2. Duplicate Permissibility:\r
        studentRankings.add("Swadeep Paul (Rank 1)"); // Legal duplicate!\r
\r
        // 3. Index-Based Insertion & Retrieval:\r
        studentRankings.add(1, "Debangshu Mukherjee (New Rank 2)"); // Shifts existing elements right!\r
        String rankZero = studentRankings.get(0);\r
        String lastElement = studentRankings.get(studentRankings.size() - 1);\r
\r
        System.out.println(">>> 1. List Inspection (Indexed Order Preserved):");\r
        for (int i = 0; i < studentRankings.size(); i++) {\r
            System.out.printf("  Index [%d] : %s%n", i, studentRankings.get(i));\r
        }\r
\r
        // 4. Index-Based Search (indexOf / lastIndexOf):\r
        System.out.println("\\n>>> 2. Positional Search:");\r
        System.out.println("  First Index of 'Swadeep Paul (Rank 1)' : " + studentRankings.indexOf("Swadeep Paul (Rank 1)"));\r
        System.out.println("  Last Index of 'Swadeep Paul (Rank 1)'  : " + studentRankings.lastIndexOf("Swadeep Paul (Rank 1)"));\r
\r
        System.out.println("\\n>>> CORE PROPERTIES OF java.util.List<E>:");\r
        System.out.println("  1. Strict Ordering : Insertion order is permanently preserved.");\r
        System.out.println("  2. Zero-Indexed    : Elements accessed by integer index 'get(int)' and 'set(int, E)'.");\r
        System.out.println("  3. Duplicate Safe  : Any number of duplicate and null elements are allowed.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 6: java.util.List Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIST INTERFACE CONTRACT:\r
   - Extends 'Collection<E>'.\r
   - Zero-indexed positional access: 'get(i)', 'set(i, e)', 'add(i, e)'.\r
   - Preserves strict insertion ordering.\r
   - Permits duplicate elements and multiple nulls.\r
   - Offers 'indexOf()', 'lastIndexOf()', 'subList()', 'listIterator()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"What distinct capabilities does 'java.util.List<E>' add on top of the base 'java.util.Collection<E>' interface?",shortAnswer:"1. 'Positional Index Access': Methods like 'get(int index)', 'set(int index, E element)', 'add(int index, E element)', and 'remove(int index)'. 2. 'Search by Equality': 'indexOf(Object)' and 'lastIndexOf(Object)'. 3. 'Bidirectional Traversal': 'listIterator()' returning a 'ListIterator' supporting previous(), hasPrevious(), and in-place replacement. 4. 'Sub-List Views': 'subList(fromIndex, toIndex)'.",explanation:"The core sequence contract defining List behavior in Java.",hint:"Adds zero-indexed positional access (get/set/add by index), search (indexOf), subList views, and ListIterator.",level:"Beginner",codeExample:'list.add(0, "First"); String s = list.get(0); int pos = list.indexOf("First");'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"List Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["1. ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.List"}),": Ordered, Indexed Sequence & Duplicate Permissibility"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master linear sequence semantics: utilizing zero-based index access (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"get()"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"set()"}),"), duplicate permissibility, and positional sub-list manipulation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ListInterfaceContractBehaviorDemo.java",highlightLines:[7,10,16,17,21,24,25,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"List Interface FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_001 Topic 6: java.util.List Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic6_list_interface_note.txt"})}),e.jsx(a,{note:"A List is like a numbered notebook! You can open any page by index ('list.get(2)'), you can have duplicate names on different pages, and the order never changes unless you sort it! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 7: 2. java.util.Set: Unique Elements, Duplicate Rejection & Mathematical Sets\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.LinkedHashSet;\r
import java.util.Set;\r
import java.util.TreeSet;\r
\r
public class SetInterfaceContractBehaviorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: java.util.Set<E> CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Duplicate Rejection Behavior:\r
        Set<String> uniqueStudents = new HashSet<>();\r
        boolean added1 = uniqueStudents.add("Swadeep Paul (Barrackpore)");\r
        boolean added2 = uniqueStudents.add("Tuhina Das (Naihati)");\r
        boolean addedDuplicate = uniqueStudents.add("Swadeep Paul (Barrackpore)"); // Returns false, duplicate rejected!\r
\r
        System.out.println(">>> 1. Set Insertion & Duplicate Rejection Results:");\r
        System.out.println("  Added Swadeep 1st time? : " + added1);\r
        System.out.println("  Added Tuhina?           : " + added2);\r
        System.out.println("  Added Swadeep 2nd time? : " + addedDuplicate + " (Duplicate REJECTED!)");\r
        System.out.println("  Final Set Elements      : " + uniqueStudents);\r
\r
        // 2. Comparing Set Flavors (HashSet vs LinkedHashSet vs TreeSet):\r
        Set<String> hashSet = new HashSet<>(Set.of("Naihati", "Barrackpore", "Shyamnagar", "Ichapur"));\r
        Set<String> linkedHashSet = new LinkedHashSet<>(Set.of("Naihati", "Barrackpore", "Shyamnagar", "Ichapur"));\r
        Set<String> treeSet = new TreeSet<>(Set.of("Naihati", "Barrackpore", "Shyamnagar", "Ichapur"));\r
\r
        System.out.println("\\n>>> 2. Set Implementation Ordering Comparison:");\r
        System.out.println("  HashSet       (O(1) Unordered)          : " + hashSet);\r
        System.out.println("  LinkedHashSet (Insertion Ordered)       : " + linkedHashSet);\r
        System.out.println("  TreeSet       (Sorted Natural Order)    : " + treeSet);\r
\r
        System.out.println("\\n>>> CORE PROPERTIES OF java.util.Set<E>:");\r
        System.out.println("  1. Strict Uniqueness : At most one null element; rejects duplicates via 'equals()' and 'hashCode()'.");\r
        System.out.println("  2. No Index Access   : Does not provide 'get(int index)' because elements have no numeric position.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 7: java.util.Set Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SET INTERFACE CONTRACT:\r
   - Extends 'Collection<E>'.\r
   - Strictly unique elements (no duplicates).\r
   - 'add(e)' returns false if element already exists.\r
   - HashSet: O(1) unordered.\r
   - LinkedHashSet: preserves insertion order.\r
   - TreeSet: sorted Red-Black tree order.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How does 'java.util.Set<E>' detect and reject duplicate elements when calling 'set.add(element)'?",shortAnswer:"When calling 'set.add(e)', the Set implementation uses 'equals()' and 'hashCode()' (in HashSet/LinkedHashSet) or 'compareTo()/compare()' (in TreeSet). If an existing element 'e2' evaluates to '(e == null ? e2 == null : e.equals(e2))' or compare returns 0, the Set leaves the collection unmodified and returns 'false', guaranteeing strict uniqueness.",explanation:"Core contract of java.util.Set and Effective Java Item 10 & 11.",hint:"Uses hashCode() and equals() to check for equality; returns false if already present.",level:"Beginner",codeExample:'Set<String> s = new HashSet<>(); s.add("A"); boolean rejected = !s.add("A");'}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Set Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["2. ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Set"}),": Unordered/Ordered Unique Elements & Duplicate Rejection"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce mathematical uniqueness: exploring duplicate rejection mechanics, ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"equals()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"hashCode()"})," integration, and comparing HashSet, LinkedHashSet, and TreeSet."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"SetInterfaceContractBehaviorDemo.java",highlightLines:[7,10,16,17,18,19,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Set Interface FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 007_001 Topic 7: java.util.Set Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic7_set_interface_note.txt"})}),e.jsx(a,{note:"If you are storing emails, voter IDs, roll numbers, or usernames where duplicates must NEVER happen, use a Set! 'set.add()' returns false if the item already exists, making deduplication effortless! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 8: 3. java.util.Queue & Deque: FIFO / LIFO Buffers & Task Dispatching\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
import java.util.PriorityQueue;\r
import java.util.Queue;\r
\r
public class QueueAndDequeContractBehaviorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: java.util.Queue & Deque CONTRACTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. STANDARD FIFO QUEUE (First-In, First-Out via ArrayDeque):\r
        Queue<String> ticketCounter = new ArrayDeque<>();\r
        ticketCounter.offer("Swadeep (Token 1)");\r
        ticketCounter.offer("Tuhina (Token 2)");\r
        ticketCounter.offer("Abhronila (Token 3)");\r
\r
        System.out.println(">>> 1. FIFO Queue Processing (ArrayDeque):");\r
        System.out.println("  Next in Line (peek()) : " + ticketCounter.peek());\r
        System.out.println("  Served & Removed (poll()): " + ticketCounter.poll());\r
        System.out.println("  Remaining in Line     : " + ticketCounter);\r
\r
        // 2. DOUBLE-ENDED QUEUE (Deque as LIFO Stack):\r
        Deque<String> undoStack = new ArrayDeque<>();\r
        undoStack.push("Action 1: Type text");\r
        undoStack.push("Action 2: Format bold");\r
        undoStack.push("Action 3: Insert table");\r
\r
        System.out.println("\\n>>> 2. LIFO Stack Processing (Deque):");\r
        System.out.println("  Top of Stack (peek()) : " + undoStack.peek());\r
        System.out.println("  Undone Action (pop()) : " + undoStack.pop());\r
        System.out.println("  Remaining Stack       : " + undoStack);\r
\r
        // 3. PRIORITY QUEUE (Min-Heap Ordering):\r
        Queue<Integer> feePriorityQueue = new PriorityQueue<>();\r
        feePriorityQueue.offer(9800);\r
        feePriorityQueue.offer(1200);\r
        feePriorityQueue.offer(4500);\r
\r
        System.out.println("\\n>>> 3. Priority Queue (Processed in Ascending Numerical Priority):");\r
        while (!feePriorityQueue.isEmpty()) {\r
            System.out.println("  Dispatched Priority Item: ₹" + feePriorityQueue.poll());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 8: Queue & Deque Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. QUEUE & DEQUE CONTRACT:\r
   - Queue: FIFO task buffering (First-In, First-Out).\r
   - Deque: Double-Ended Queue (supports FIFO queue and LIFO stack).\r
   - 'offer()' / 'poll()' → return false/null (safe).\r
   - 'add()' / 'remove()' → throw exceptions.\r
   - PriorityQueue: heap-ordered priority dispatching.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is the key difference between 'Queue.add()/remove()' and 'Queue.offer()/poll()' methods in Java?",shortAnswer:"'add()' and 'remove()' throw runtime exceptions ('IllegalStateException' when full, 'NoSuchElementException' when empty). In contrast, 'offer()' and 'poll()' are designed for safe buffering and concurrency: 'offer()' returns 'false' if insertion fails, and 'poll()' returns 'null' if the queue is empty, avoiding exception overhead.",explanation:"Two sets of methods provided on the Queue interface for distinct error-handling strategies.",hint:"add/remove throw exceptions; offer/poll return special values (false / null).",level:"Intermediate",codeExample:"if (queue.offer(task)) { ... } Task t = queue.poll(); // Returns null if empty"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Queue & Deque"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["3. ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Queue"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Deque"}),": FIFO Buffers, LIFO Stacks & Priority Heaps"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct high-throughput dispatchers: mastering First-In First-Out buffering (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Queue"}),"), Last-In First-Out stacks (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Deque"}),"), and heap priority queues."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"QueueAndDequeContractBehaviorDemo.java",highlightLines:[7,10,16,17,18,25,26,27,34,35,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Queue & Deque FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 007_001 Topic 8: Queue & Deque",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic8_queue_and_deque_note.txt"})}),e.jsx(a,{note:"Never use the old legacy 'Stack' class in Java! Always use 'ArrayDeque' for both queues (offer/poll) and stacks (push/pop)! It is faster, modern, and unsynchronized for maximum performance! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 9: 4. java.util.Map: Key-Value Dictionaries & Independent Hierarchy Contract\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class MapInterfaceContractBehaviorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: java.util.Map<K, V> CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Map<String, String> studentCourses = new HashMap<>();\r
\r
        // 1. put() and Overwriting on Duplicate Key:\r
        studentCourses.put("STU-101", "Java Full Stack (Barrackpore)");\r
        studentCourses.put("STU-102", "Python Data Science (Naihati)");\r
        studentCourses.put("STU-103", "GST & Taxation (Shyamnagar)");\r
\r
        // Putting with existing key replaces value and returns old value:\r
        String oldCourse = studentCourses.put("STU-101", "Spring Boot & Microservices (Barrackpore)");\r
\r
        System.out.println(">>> 1. Map Key-Value Ingestion:");\r
        System.out.println("  Previous Course for STU-101 : " + oldCourse);\r
        System.out.println("  Updated Course for STU-101  : " + studentCourses.get("STU-101"));\r
\r
        // 2. Querying Keys and Values:\r
        System.out.println("\\n>>> 2. Map Queries:");\r
        System.out.println("  Contains Key 'STU-102'?   : " + studentCourses.containsKey("STU-102"));\r
        System.out.println("  getOrDefault for STU-999  : " + studentCourses.getOrDefault("STU-999", "Unregistered"));\r
\r
        // 3. The 3 Collection Views of a Map:\r
        System.out.println("\\n>>> 3. The 3 Collection Views of java.util.Map:");\r
        System.out.println("  1. Key Set   (keySet())   [Set<K>]        : " + studentCourses.keySet());\r
        System.out.println("  2. Values    (values())   [Collection<V>] : " + studentCourses.values());\r
        System.out.println("  3. Entries   (entrySet()) [Set<Entry>]    : " + studentCourses.entrySet());\r
\r
        System.out.println("\\n>>> Iterating over Map.Entry pairs:");\r
        for (Map.Entry<String, String> entry : studentCourses.entrySet()) {\r
            System.out.printf("  Roll ID: %-8s | Course: %s%n", entry.getKey(), entry.getValue());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 9: java.util.Map Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAP INTERFACE CONTRACT:\r
   - Key-Value pairs with strictly unique keys.\r
   - Independent hierarchy from 'java.util.Collection'.\r
   - 'put(K, V)', 'get(K)', 'getOrDefault(K, default)'.\r
   - 3 Collection Views: keySet(), values(), entrySet().\r
   - 'Map.Entry<K, V>' for fast key-value traversal.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What are the 3 distinct Collection Views provided by the 'java.util.Map' interface to bridge Maps with Collections?",shortAnswer:"1. 'keySet()': returns a 'Set<K>' view containing all unique keys. 2. 'values()': returns a 'Collection<V>' view containing all values (which may have duplicates). 3. 'entrySet()': returns a 'Set<Map.Entry<K, V>>' view containing key-value pair objects. All 3 views are backed directly by the underlying Map.",explanation:"How Maps interface seamlessly with Collection algorithms and iteration.",hint:"keySet() (Set of keys), values() (Collection of values), and entrySet() (Set of Map.Entry pairs).",level:"Intermediate",codeExample:"for (Map.Entry<K, V> e : map.entrySet()) { K k = e.getKey(); V v = e.getValue(); }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Map Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["4. ",e.jsx("code",{className:"text-purple-400 font-mono",children:"java.util.Map"}),": Key-Value Pairs, Unique Keys & Collection Views"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master dictionary mappings: utilizing key-value association, fast ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," lookup, and traversing Map collection views (",e.jsx("code",{className:"text-sky-300 font-mono",children:"keySet"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"values"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"entrySet"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"MapInterfaceContractBehaviorDemo.java",highlightLines:[7,10,16,17,18,21,31,32,33,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Map Interface FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 007_001 Topic 9: java.util.Map Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic9_map_interface_note.txt"})}),e.jsx(a,{note:"Whenever you iterate over a Map, always use 'map.entrySet()' instead of looping through 'map.keySet()' and calling 'map.get(key)'! 'entrySet()' is twice as fast because it gives you both key and value together in one single lookup! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{O as T,E as a,N as b,A as c,D as d};
