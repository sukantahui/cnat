import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 15: The Mutable Key Hazard: How Mutating Keys Produces Unreachable "Lost Keys"\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
import java.util.Objects;\r
\r
class MutableEmployeeKey {\r
    private String department; // MUTABLE KEY FIELD!\r
\r
    public MutableEmployeeKey(String department) { this.department = department; }\r
    public void setDepartment(String department) { this.department = department; }\r
\r
    @Override\r
    public int hashCode() { return Objects.hash(department); }\r
\r
    @Override\r
    public boolean equals(Object obj) {\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        MutableEmployeeKey other = (MutableEmployeeKey) obj;\r
        return Objects.equals(this.department, other.department);\r
    }\r
\r
    @Override\r
    public String toString() { return "Dept[" + department + "]"; }\r
}\r
\r
public class HashMapMutableKeyLostProblemDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: THE LOST KEY PROBLEM IN HashMap - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Map<MutableEmployeeKey, String> staffAllocation = new HashMap<>();\r
        MutableEmployeeKey key = new MutableEmployeeKey("Accounts-Barrackpore");\r
\r
        staffAllocation.put(key, "Swadeep Paul (Lead Accountant)");\r
\r
        System.out.println(">>> 1. Lookup with Original Key:");\r
        System.out.println("  get(key) : " + staffAllocation.get(key) + " (Successfully retrieved!)");\r
\r
        // DANGEROUS MUTATION: Modifying the department field AFTER insertion:\r
        key.setDepartment("Taxation-Naihati");\r
\r
        System.out.println("\\n>>> 2. Lookup AFTER Mutating Key Field:");\r
        System.out.println("  get(key)          : " + staffAllocation.get(key) + " (RETURNS NULL! KEY IS LOST!)");\r
        System.out.println("  containsKey(key)  : " + staffAllocation.containsKey(key) + " (Returns false!)");\r
        System.out.println("  Map Size          : " + staffAllocation.size() + " (Still contains 1 entry in memory!)");\r
\r
        System.out.println("\\n>>> WHY DID THE ENTRY BECOME UNREACHABLE?");\r
        System.out.println("  1. Original Hash Code computed for 'Accounts-Barrackpore' -> placed entry in Bucket 3.");\r
        System.out.println("  2. Mutated Hash Code computed for 'Taxation-Naihati' -> 'get()' looks in Bucket 11!");\r
        System.out.println("  3. Bucket 11 is empty, so 'get()' returns null.");\r
        System.out.println("  4. The entry in Bucket 3 cannot be removed or retrieved (Silent Heap Memory Leak!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 15: Mutable Key Lost Problem\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOST KEY HAZARD:\r
   - Never use mutable objects as Map keys.\r
   - Mutating key fields changes 'hashCode()'.\r
   - 'get()' and 'containsKey()' look in the wrong bucket and return null/false.\r
   - Trapped entry causes silent heap memory leak.\r
   - Best practice: Use immutable objects (String, Integer, Records) as keys.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is the 'Lost Key' problem in a HashMap, and how does it create silent memory leaks?",shortAnswer:"The 'Lost Key' problem occurs when a mutable object is used as a HashMap key and its fields participating in 'hashCode()' are modified after insertion. When 'get(key)' or 'remove(key)' is called later, the newly computed hash code directs the search to a different bucket, returning 'null'. The original entry remains trapped in the old bucket indefinitely, consuming heap memory without any way to retrieve or clean it up.",explanation:"Classic production defect pattern and core Java interview scenario.",hint:"Key mutation alters hashCode causing lookups to inspect the wrong bucket; original entry becomes unreachable.",level:"Advanced",codeExample:'key.setDept("New"); map.get(key); // returns null! Entry is stuck in old bucket forever!'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Lost Key Hazard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Mutable Key Hazard: How Mutating Keys Produces Unreachable ",e.jsx("code",{className:"text-rose-400 font-mono",children:'"Lost Keys"'})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Examine dangerous enterprise defects: observing how mutating key fields after insertion strands entries in obsolete hash buckets, causing silent memory leaks and null lookups."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"HashMapMutableKeyLostProblemDemo.java",highlightLines:[7,10,16,17,36,37,43,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Lost Key FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 007_005 Topic 15: Mutable Key Lost Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic15_mutable_key_lost_problem_note.txt"})}),e.jsx(r,{note:"This is a classic senior Java interview question: 'What happens if you change a key's field after putting it in a HashMap?' The answer is: the key is LOST! Java looks in the new bucket and finds nothing, while the old entry sits in memory forever! Always use immutable keys! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 16: java.util.LinkedHashMap: Insertion Order vs Access Order Modes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.LinkedHashMap;\r
import java.util.Map;\r
\r
public class LinkedHashMapOrderingModesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: LinkedHashMap INSERTION vs ACCESS ORDER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. DEFAULT: INSERTION-ORDER MODE (accessOrder = false):\r
        Map<String, String> insertionOrderMap = new LinkedHashMap<>();\r
        insertionOrderMap.put("BRK-1", "Swadeep");\r
        insertionOrderMap.put("NAI-2", "Tuhina");\r
        insertionOrderMap.put("SHY-3", "Abhronila");\r
\r
        // Accessing first key:\r
        insertionOrderMap.get("BRK-1");\r
\r
        System.out.println(">>> 1. Insertion-Order Mode (Accessing 'BRK-1' does NOT change order):");\r
        System.out.println("  " + insertionOrderMap);\r
\r
        // 2. ACCESS-ORDER MODE (accessOrder = true via 3-arg constructor):\r
        // Constructor: (initialCapacity, loadFactor, accessOrder)\r
        Map<String, String> accessOrderMap = new LinkedHashMap<>(16, 0.75f, true);\r
        accessOrderMap.put("BRK-1", "Swadeep");\r
        accessOrderMap.put("NAI-2", "Tuhina");\r
        accessOrderMap.put("SHY-3", "Abhronila");\r
\r
        System.out.println("\\n>>> 2. Access-Order Mode Before Lookups:");\r
        System.out.println("  " + accessOrderMap);\r
\r
        // Accessing 'BRK-1' and 'NAI-2':\r
        accessOrderMap.get("BRK-1"); // Moves 'BRK-1' to the tail (Most Recently Used)!\r
        accessOrderMap.get("NAI-2"); // Moves 'NAI-2' to the tail!\r
\r
        System.out.println("\\n>>> 3. Access-Order Mode After get('BRK-1') and get('NAI-2'):");\r
        System.out.println("  " + accessOrderMap + " ('SHY-3' is now Least Recently Used at the Head!)");\r
\r
        System.out.println("\\n>>> HOW LinkedHashMap ACHIEVES ACCESS ORDERING:");\r
        System.out.println("  1. Extends 'HashMap.Node' into 'LinkedHashMap.Entry' which adds 'before' and 'after' pointers.");\r
        System.out.println("  2. When 'get(key)' is invoked with 'accessOrder=true', the node is unlinked from its current position and re-linked at the TAIL.");\r
        System.out.println("  3. The HEAD of the doubly linked list perpetually holds the LEAST RECENTLY USED (LRU) entry!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 16: LinkedHashMap Ordering Modes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINKEDHASHMAP MODES:\r
   - Default: insertion-order (reflects put sequence).\r
   - Access-order: 'new LinkedHashMap<>(16, 0.75f, true)'.\r
   - 'get()' moves entry to TAIL (Most Recently Used).\r
   - HEAD always holds Least Recently Used (LRU) entry.\r
   - Singly hash buckets + global doubly linked list ('before', 'after').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is the difference between 'insertion-order' and 'access-order' modes in 'java.util.LinkedHashMap'?",shortAnswer:"1. 'Insertion-Order (default)': iteration order reflects the exact chronological order in which keys were first inserted into the map. Calling 'get()' does not alter the order. 2. 'Access-Order (accessOrder = true)': every time 'get(k)' or 'put(k, v)' accesses an existing entry, that entry is automatically moved to the TAIL of the internal doubly linked list. Consequently, the HEAD always points to the Least Recently Used (LRU) element, making it ideal for LRU caching.",explanation:"Core mechanism of LinkedHashMap configured via new LinkedHashMap(cap, loadFactor, accessOrder).",hint:"Access-order mode moves accessed elements to the tail, keeping least-recently-used items at the head.",level:"Intermediate",codeExample:"Map<K,V> map = new LinkedHashMap<>(16, 0.75f, true); // access-order mode"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"LinkedHashMap Modes"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"LinkedHashMap"}),": Insertion Order vs Access Order (",e.jsx("code",{className:"text-sky-400 font-mono",children:"accessOrder = true"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master access-driven collection reordering: configuring ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"accessOrder = true"})," to automatically relocate accessed entries to the tail of the doubly linked chain."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"LinkedHashMapOrderingModesDemo.java",highlightLines:[7,10,16,17,27,28,36,37,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LinkedHashMap Modes FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_005 Topic 16: LinkedHashMap Modes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic16_linkedhashmap_ordering_modes_note.txt"})}),e.jsx(r,{note:"When you pass 'true' as the third argument to LinkedHashMap, every time you call 'get()', Java moves that item to the very back of the line! The oldest unused item stays at the front, ready to be evicted! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 17: Building an LRU Cache Using LinkedHashMap & removeEldestEntry()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.LinkedHashMap;\r
import java.util.Map;\r
\r
// Complete, Production-Grade LRU Cache in ~15 lines of code:\r
class LruMemoryCache<K, V> extends LinkedHashMap<K, V> {\r
    private final int maxCapacity;\r
\r
    public LruMemoryCache(int maxCapacity) {\r
        // accessOrder = true enables LRU access tracking:\r
        super(maxCapacity, 0.75f, true);\r
        this.maxCapacity = maxCapacity;\r
    }\r
\r
    // JDK Hook: Invoked by put() and putAll() after inserting a new entry:\r
    @Override\r
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {\r
        // If current size exceeds maxCapacity, automatically evict eldest entry at HEAD!\r
        boolean shouldEvict = size() > maxCapacity;\r
        if (shouldEvict) {\r
            System.out.printf("    [LRU EVICTION HOOK] Evicting least recently used entry: %s=%s%n",\r
                    eldest.getKey(), eldest.getValue());\r
        }\r
        return shouldEvict;\r
    }\r
}\r
\r
public class LinkedHashMapLruCacheImplementationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: PRODUCTION LRU CACHE WITH LinkedHashMap - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Create LRU Cache bounded to MAX 3 items:\r
        LruMemoryCache<String, String> studentCache = new LruMemoryCache<>(3);\r
\r
        System.out.println(">>> 1. Ingesting 3 Items into Cache (Capacity 3):");\r
        studentCache.put("STU-1", "Swadeep");\r
        studentCache.put("STU-2", "Tuhina");\r
        studentCache.put("STU-3", "Abhronila");\r
        System.out.println("  Cache State : " + studentCache);\r
\r
        System.out.println("\\n>>> 2. Accessing 'STU-1' (Makes STU-1 Most Recently Used):");\r
        studentCache.get("STU-1");\r
        System.out.println("  Cache State : " + studentCache + " ('STU-2' is now Eldest/LRU)");\r
\r
        System.out.println("\\n>>> 3. Ingesting 4th Item 'STU-4' (Triggers Eviction of 'STU-2'):");\r
        studentCache.put("STU-4", "Debangshu");\r
        System.out.println("  Final Cache State : " + studentCache + " (STU-2 was evicted cleanly!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 17: LRU Cache Implementation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LRU CACHE RECIPE:\r
   - Extends 'LinkedHashMap<K, V>'.\r
   - Constructor: 'super(capacity, 0.75f, true)'.\r
   - Override: 'protected boolean removeEldestEntry(Map.Entry eldest)'.\r
   - Return 'size() > maxCapacity'.\r
   - O(1) reads, O(1) writes, automatic O(1) eviction!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How do you implement a fixed-size LRU (Least Recently Used) cache in Java using 'LinkedHashMap'?",shortAnswer:"1. Subclass 'LinkedHashMap' and pass 'accessOrder = true' to the super constructor ('super(capacity, 0.75f, true)'). 2. Override the protected hook method 'removeEldestEntry(Map.Entry eldest)' to return 'size() > maxCapacity'. Whenever a new entry is added that exceeds the maximum capacity, LinkedHashMap automatically removes the eldest (least recently used) entry at the head.",explanation:"Classic enterprise interview pattern and real-world caching idiom.",hint:"Subclass LinkedHashMap with accessOrder=true and override removeEldestEntry returning size() > maxCapacity.",level:"Advanced",codeExample:"protected boolean removeEldestEntry(Map.Entry<K,V> eldest) { return size() > maxCapacity; }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"LRU Cache Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implementing an LRU Cache Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LinkedHashMap"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"removeEldestEntry()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct production memory caches: overriding ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"removeEldestEntry"})," on access-ordered LinkedHashMaps to build bounded O(1) LRU eviction pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"LinkedHashMapLruCacheImplementationDemo.java",highlightLines:[7,10,11,15,16,20,21,38,39,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LRU Cache FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 007_005 Topic 17: LRU Cache Implementation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic17_lru_cache_implementation_note.txt"})}),e.jsx(r,{note:"If an interviewer asks: 'Write an LRU Cache in Java in 5 minutes', write this exact class! Subclass LinkedHashMap, pass 'true' for accessOrder, and override 'removeEldestEntry(eldest) { return size() > maxCapacity; }'! It is flawless! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 18: java.util.TreeMap: Red-Black Tree Map Sorted by Key & NavigableMap Operations (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.NavigableMap;\r
import java.util.TreeMap;\r
\r
public class TreeMapNavigableMapCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: TreeMap & NavigableMap ARCHITECTURE (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NavigableMap<Integer, String> studentLedger = new TreeMap<>();\r
        studentLedger.put(105, "Debangshu Mukherjee (Ichapur)");\r
        studentLedger.put(101, "Swadeep Paul (Barrackpore)");\r
        studentLedger.put(103, "Tuhina Das (Naihati)");\r
        studentLedger.put(102, "Abhronila Das (Shyamnagar)");\r
\r
        System.out.println(">>> 1. Automatic Key-Sorted In-Order Traversal:");\r
        studentLedger.forEach((roll, name) ->\r
                System.out.printf("  Roll: %d -> %s%n", roll, name));\r
\r
        // 2. NavigableMap Proximity Lookups:\r
        System.out.println("\\n>>> 2. Proximity Range Queries around Roll 103:");\r
        System.out.println("  firstKey()           : " + studentLedger.firstKey());\r
        System.out.println("  lastKey()            : " + studentLedger.lastKey());\r
        System.out.println("  lowerKey(103)  (<103): " + studentLedger.lowerKey(103));\r
        System.out.println("  floorKey(103) (<=103): " + studentLedger.floorKey(103));\r
        System.out.println("  ceilingKey(104) (>=104): " + studentLedger.ceilingKey(104));\r
        System.out.println("  higherKey(103) (>103): " + studentLedger.higherKey(103));\r
\r
        // 3. SubMap Slicing:\r
        System.out.println("\\n>>> 3. SubMap Range Slice [Roll 101 to 103 Inclusive]:");\r
        System.out.println("  " + studentLedger.subMap(101, true, 103, true));\r
\r
        System.out.println("\\n>>> 4. Reverse View (descendingMap()):");\r
        System.out.println("  " + studentLedger.descendingMap());\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 007_005 MAP IMPLEMENTATIONS & HASHMAP INTERNALS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 18: TreeMap & NavigableMap Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 007_005 GRAND SUMMARY:\r
   - Map: Key-Value association; unique keys.\r
   - HashMap Internals: Node<K,V>[] table, 16 initial cap, 0.75 load factor.\r
   - Bitwise Math: '(h ^ (h >>> 16))' spreading, '(n - 1) & hash' indexing.\r
   - Treeification: >= 8 nodes (table >= 64) → TreeNode<K,V> (O(log n)).\r
   - Untreeification: <= 6 nodes → converts back to Node<K,V> (hysteresis).\r
   - Resizing: '(e.hash & oldCap) == 0' split (no re-hashing).\r
   - Keys: Immutable (String, Integer); mutable keys cause Lost Key memory leaks.\r
   - LinkedHashMap: accessOrder mode for LRU cache ('removeEldestEntry').\r
   - TreeMap: Red-Black tree, O(log n), NavigableMap proximity queries, prohibits null keys.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Summarize the architectural differences between 'HashMap', 'LinkedHashMap', and 'TreeMap' across ordering, time complexity, and internal structure.",shortAnswer:"1. 'HashMap': Unordered; backed by a hash bucket array ('Node<K,V>[]') with Red-Black treeification (TreeBin); O(1) average lookup; allows 1 null key. 2. 'LinkedHashMap': Maintains insertion or access order; backed by HashMap buckets + a global doubly-linked list; O(1) lookup; allows 1 null key; ideal for LRU caching. 3. 'TreeMap': Maintains sorted key order; backed by a pure Red-Black self-balancing binary search tree; O(log n) lookup; implements NavigableMap; does NOT permit null keys (throws NullPointerException).",explanation:"Grand architectural summary of the Java Map hierarchy.",hint:"HashMap: O(1) unordered; LinkedHashMap: O(1) insertion/access order; TreeMap: O(log n) sorted Red-Black tree.",level:"Advanced",codeExample:"Map<K,V> hm = new HashMap<>(); Map<K,V> lhm = new LinkedHashMap<>(); NavigableMap<K,V> tm = new TreeMap<>();"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Map Architecture Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.TreeMap"}),": Red-Black Tree Key Sorting & NavigableMap (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize Java Map architectures: comparing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"HashMap"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"LinkedHashMap"}),", and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"TreeMap"})," across time complexity, bitwise mechanics, and range queries."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"TreeMapNavigableMapCapstoneDemo.java",highlightLines:[7,10,16,17,18,19,27,28,29,30,36,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Map Capstone FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:M,title:"Module 007_005 Topic 18: Map Architecture Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic18_map_architecture_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 007_005! You now hold deep, authoritative knowledge of Java Maps—from bitwise XOR hash spreading and bucket arrays, to Red-Black treeification, LRU caching, and TreeMap navigation! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{T,L as a,E as b,O as c};
