import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 5: Modern ConcurrentHashMap (Java 8+): CAS Insertion & Synchronized Bucket Head\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
\r
public class ModernJava8CasAndBucketLockDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: MODERN JAVA 8+ CAS & BUCKET HEAD SYNCHRONIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentHashMap<String, String> centerMap = new ConcurrentHashMap<>();\r
\r
        // 1. SCENARIO A: Inserting into an EMPTY bucket (Lock-Free CAS):\r
        centerMap.put("BRK-1", "Barrackpore Head Office"); // Uses CAS (casTabAt) with ZERO locks!\r
\r
        // 2. SCENARIO B: Inserting into an OCCUPIED bucket (Fine-grained synchronized lock):\r
        centerMap.put("BRK-1", "Barrackpore Main Office"); // Synchronizes ONLY on the head Node of BRK-1's bucket!\r
\r
        System.out.println(">>> 1. Map State: " + centerMap);\r
\r
        System.out.println("\\n>>> THE 2-TIER JAVA 8+ MUTATION ALGORITHM:");\r
        System.out.println("  1. If Bucket is EMPTY (null):");\r
        System.out.println("     - Java executes 'casTabAt(tab, i, null, new Node(hash, key, value))'.");\r
        System.out.println("     - Compare-And-Swap (CAS) uses CPU hardware atomic instructions with ZERO locking overhead!");\r
        System.out.println();\r
        System.out.println("  2. If Bucket is OCCUPIED (collision):");\r
        System.out.println("     - Java acquires a 'synchronized(f)' lock ONLY on the first Node 'f' of that bucket.");\r
        System.out.println("     - All other buckets (e.g. 15 out of 16 buckets) remain 100% unlocked and available for other threads!");\r
        System.out.println("     - If bucket chain reaches 8 nodes, converts to Red-Black Tree (TreeBin) protected by TreeNode locks.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 5: Modern Java 8+ CAS & Bucket Locks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODERN JAVA 8+ CONCURRENTHASHMAP:\r
   - Eliminates Segment objects.\r
   - Empty bucket → lock-free CAS ('casTabAt').\r
   - Occupied bucket → 'synchronized(headNode)'.\r
   - Maximum concurrency: number of concurrent writes = number of buckets!\r
   - Converts bucket to TreeBin at 8 nodes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"Describe the 2-tier mutation strategy used by 'ConcurrentHashMap' in Java 8+ when calling 'put(key, value)'.",shortAnswer:"1. 'Empty Bucket (Lock-Free CAS)': If the calculated bucket is empty ('null'), Java inserts the new node using atomic hardware CAS ('casTabAt()') without acquiring any lock. 2. 'Occupied Bucket (Fine-Grained Node Lock)': If the bucket is already occupied, Java acquires a monitor lock ONLY on the bucket's head node ('synchronized(f)'). Only threads writing to that exact same bucket wait; threads accessing any other bucket execute concurrently with zero blocking.",explanation:"Core algorithmic innovation of Java 8 ConcurrentHashMap (Doug Lea).",hint:"Empty bucket → lock-free CAS; Occupied bucket → synchronized on head node of that bucket.",level:"Advanced",codeExample:"if (casTabAt(tab, i, null, new Node<>(...))) break; else synchronized(f) { ... }"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern CAS & Bucket Locks"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentHashMap"})," (Java 8+): ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"CAS"})," & Synchronized Bucket Head"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect Java 8+ concurrency internals: analyzing lock-free atomic ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"CAS"})," insertions for empty buckets and fine-grained head-node synchronization (",e.jsx("code",{className:"text-sky-300 font-mono",children:"synchronized(f)"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"ModernJava8CasAndBucketLockDemo.java",highlightLines:[7,10,16,17,20,26,27,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern CAS & Bucket Locks FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 007_006 Topic 5: Modern CAS & Bucket Locks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic5_modern_cas_and_bucket_locks_note.txt"})}),e.jsx(a,{note:"In Java 8+, if a bucket is empty, Java puts your item there using CPU hardware CAS without any locks at all! If the bucket is occupied, it locks ONLY that one bucket's first node! All other buckets stay wide open! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 6: Lock-Free Reads in ConcurrentHashMap: Volatile Node Pointers & Memory Visibility\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
\r
public class ConcurrentHashMapLockFreeReadsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: LOCK-FREE READS IN ConcurrentHashMap - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentHashMap<String, String> studentRecords = new ConcurrentHashMap<>();\r
        studentRecords.put("STU-101", "Swadeep Paul");\r
\r
        // Calling get() is 100% LOCK-FREE:\r
        String name = studentRecords.get("STU-101");\r
        System.out.println(">>> 1. Lock-Free Read Result: " + name);\r
\r
        System.out.println("\\n>>> HOW ConcurrentHashMap ACHIEVES LOCK-FREE READS:");\r
        System.out.println("  1. In JDK Source Code for Node<K,V>:");\r
        System.out.println("     - 'volatile V val;'         -> The value field is declared volatile!");\r
        System.out.println("     - 'volatile Node<K,V> next;' -> The next node pointer is declared volatile!");\r
        System.out.println("  2. Happens-Before Memory Guarantee:");\r
        System.out.println("     - Any write to 'val' or 'next' by a mutating thread is IMMEDIATELY visible to reading threads without locks.");\r
        System.out.println("  3. Non-Blocking Traversal:");\r
        System.out.println("     - 'get(key)' never acquires a synchronized lock or CAS loop; it traverses nodes at raw hardware memory speed.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 6: Lock-Free Reads via Volatile Fields\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCK-FREE READS:\r
   - 'get()' never acquires locks.\r
   - Node fields: 'volatile V val;' and 'volatile Node<K,V> next;'.\r
   - JMM Happens-Before guarantee: writes immediately visible to readers.\r
   - Raw hardware memory read speed for 99% of web application traffic.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why are 'get()' read operations completely lock-free in 'ConcurrentHashMap'?",shortAnswer:"Because in the internal 'Node<K,V>' class, both the value field ('volatile V val;') and the next pointer ('volatile Node<K,V> next;') are declared 'volatile'. According to the Java Memory Model (JMM), a write to a volatile field establishes a 'happens-before' relationship with subsequent volatile reads. A reading thread is mathematically guaranteed to observe the latest updated values and linked chain without acquiring any monitor locks.",explanation:"Core Java Memory Model visibility guarantee in JSR-166.",hint:"Volatile 'val' and volatile 'next' guarantee memory visibility without requiring any locks during get().",level:"Advanced",codeExample:"static class Node<K,V> { final int hash; final K key; volatile V val; volatile Node<K,V> next; }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lock-Free Reads"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentHashMap"})," Reads: Lock-Free via ",e.jsx("code",{className:"text-purple-400 font-mono",children:"volatile"})," Fields"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace Java Memory Model visibility: examining how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"volatile V val"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"volatile Node next"})," provide lock-free reads with happens-before guarantees."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ConcurrentHashMapLockFreeReadsDemo.java",highlightLines:[7,10,16,17,22,23,24,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Lock-Free Reads FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 007_006 Topic 6: Lock-Free Reads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic6_lock_free_reads_note.txt"})}),e.jsx(a,{note:"In high-traffic systems, 95% of operations are 'get()' reads! Because ConcurrentHashMap declares node pointers as 'volatile', reading threads NEVER wait or block on locks! They read directly from memory at hardware speed! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 7: ConcurrentHashMap Size Calculation: baseCount & CounterCell[] (LongAdder Pattern)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
\r
public class ConcurrentHashMapSizeCalculationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ConcurrentHashMap SIZE & CounterCell[] - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\r
        map.put("A", 1);\r
        map.put("B", 2);\r
        map.put("C", 3);\r
\r
        // size() vs mappingCount():\r
        int intSize = map.size();\r
        long longSize = map.mappingCount(); // Recommended in Java 8+ for high volume collections\r
\r
        System.out.println(">>> 1. Size Queries:");\r
        System.out.println("  size()         : " + intSize);\r
        System.out.println("  mappingCount() : " + longSize + " (Long value preventing 32-bit overflow)");\r
\r
        System.out.println("\\n>>> HOW ConcurrentHashMap COUNTS ELEMENTS CONCURRENTLY (LongAdder Pattern):");\r
        System.out.println("  - Problem: If 64 threads all update a single 'volatile long size' with atomic CAS, they will stall each other (CAS contention storm).");\r
        System.out.println("  - Solution (Striped Counters):");\r
        System.out.println("    1. Under LOW contention  : Threads update 'private transient volatile long baseCount' via CAS.");\r
        System.out.println("    2. Under HIGH contention : Threads distribute increments across a striped 'CounterCell[] counterCells' array based on thread hash.");\r
        System.out.println("    3. During 'size() / mappingCount()': Java computes: 'sum = baseCount + sum(counterCells[i].value)'.");\r
        System.out.println("  - Result: Blazingly fast concurrent size updates with zero global lock bottlenecks!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 7: Size Calculation & CounterCell Array\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SIZE CALCULATION:\r
   - 'baseCount' + sum of 'CounterCell[]' array.\r
   - LongAdder striped counter design.\r
   - Low contention → updates 'baseCount'.\r
   - High contention → distributes updates across 'CounterCell' slots.\r
   - 'mappingCount()' preferred over 'size()' in Java 8+.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does 'ConcurrentHashMap' compute its size without creating a global CAS bottleneck across multiple threads?",shortAnswer:"ConcurrentHashMap uses the 'LongAdder / Striped Counter' pattern. It maintains a 'volatile long baseCount' field and a striped 'CounterCell[] counterCells' array. When thread contention on 'baseCount' is low, threads update 'baseCount' via CAS. When contention is high, threads hash to independent 'CounterCell' slots. When 'size()' or 'mappingCount()' is called, it sums 'baseCount' and all active 'CounterCell' values, eliminating global lock or CAS bottlenecks.",explanation:"Core high-throughput concurrency design in java.util.concurrent.",hint:"Striped counters (baseCount + sum of CounterCell array) eliminate CAS storm contention.",level:"Advanced",codeExample:"long sum = baseCount; if (counterCells != null) { for (CounterCell c : counterCells) sum += c.value; }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Striped Size Counters"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentHashMap"})," Size: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"baseCount"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"CounterCell[]"})," (LongAdder Pattern)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand high-throughput counter striping: analyzing how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"baseCount"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"CounterCell[]"})," eliminate CAS storms during concurrent element counting."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"ConcurrentHashMapSizeCalculationDemo.java",highlightLines:[7,10,16,17,21,22,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Size Calculation FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_006 Topic 7: Size Calculation & CounterCell",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic7_size_calculation_countercell_note.txt"})}),e.jsx(a,{note:"If 50 threads try to increment a single counter at once, 49 of them will fail CAS and retry! Doug Lea solved this with CounterCell array: threads spread their increments across different slots, and size() sums them up! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 8: Why ConcurrentHashMap Prohibits Null Keys & Null Values (The Ambiguity Hazard)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
\r
public class ConcurrentHashMapNullProhibitionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: WHY ConcurrentHashMap FORBIDS NULL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentHashMap<String, String> map = new ConcurrentHashMap<>();\r
\r
        // 1. Attempting to insert null key:\r
        System.out.println(">>> 1. Testing Null Key Insertion:");\r
        try {\r
            map.put(null, "Barrackpore Value");\r
        } catch (NullPointerException e) {\r
            System.out.println("  [CAUGHT EXPECTED NPE] map.put(null, val) threw NullPointerException!");\r
        }\r
\r
        // 2. Attempting to insert null value:\r
        System.out.println("\\n>>> 2. Testing Null Value Insertion:");\r
        try {\r
            map.put("BRK-101", null);\r
        } catch (NullPointerException e) {\r
            System.out.println("  [CAUGHT EXPECTED NPE] map.put(key, null) threw NullPointerException!");\r
        }\r
\r
        System.out.println("\\n>>> DOUG LEA'S REASONING: THE CONCURRENT NULL AMBIGUITY HAZARD:");\r
        System.out.println("  - In single-threaded HashMap: If 'map.get(key) == null', you can call 'map.containsKey(key)' to check if the key is absent or mapped to null.");\r
        System.out.println("  - In Concurrent Multithreaded Map:");\r
        System.out.println("    1. Thread A calls 'map.get(key)' -> returns null.");\r
        System.out.println("    2. Before Thread A can call 'map.containsKey(key)', Thread B inserts or removes the key!");\r
        System.out.println("    3. The map state changed between the two calls! 'containsKey()' cannot confirm past state!");\r
        System.out.println("    4. In concurrent environments, null produces dangerous race-condition ambiguities.");\r
        System.out.println("    5. Rule: Concurrent collections (ConcurrentHashMap, ConcurrentLinkedQueue) strictly ban nulls!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 8: Null Prohibition in Concurrent Collections\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NULL PROHIBITION:\r
   - 'put(null, v)' → throws NullPointerException.\r
   - 'put(k, null)' → throws NullPointerException.\r
   - Eliminates 'get(k) == null' ambiguity in multithreading.\r
   - Prevents race conditions between 'get()' and 'containsKey()'.\r
   - Shared rule across all JSR-166 concurrent queues and maps.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does 'ConcurrentHashMap' strictly prohibit both null keys and null values (throwing NullPointerException)?",shortAnswer:"Because in a concurrent multi-threaded environment, allowing null values creates an insurmountable race-condition ambiguity. In a single-threaded HashMap, if 'map.get(key)' returns null, the thread can call 'map.containsKey(key)' to distinguish between 'key is absent' vs 'key maps to null'. In a concurrent map, another thread could insert, update, or remove the key between the 'get()' and 'containsKey()' calls, making it impossible to resolve the ambiguity reliably. Doug Lea strictly banned nulls to guarantee deterministic concurrency.",explanation:"Direct design philosophy by Doug Lea (author of java.util.concurrent).",hint:"Prevents race conditions between get() returning null and containsKey() verifying if key was absent.",level:"Intermediate",codeExample:'map.put(null, "v"); // Throws NPE! | map.put("k", null); // Throws NPE!'}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Null Prohibition"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentHashMap"})," Prohibits ",e.jsx("code",{className:"text-rose-400 font-mono",children:"null"})," Keys & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"null"})," Values"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze concurrent design principles: discovering why Doug Lea banned nulls in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ConcurrentHashMap"})," to prevent race conditions between ",e.jsx("code",{className:"text-sky-300 font-mono",children:"get()"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"containsKey()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:C,title:"ConcurrentHashMapNullProhibitionDemo.java",highlightLines:[7,10,17,18,25,26,33,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Null Prohibition FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 007_006 Topic 8: Null Prohibition",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic8_null_prohibition_note.txt"})}),e.jsx(a,{note:"Never pass null to ConcurrentHashMap! In multithreaded systems, if get() returns null, you can't tell if the key is missing or if another thread just deleted it! To avoid bugs, ConcurrentHashMap throws a NullPointerException immediately! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 9: Atomic Operations on ConcurrentHashMap: putIfAbsent(), computeIfAbsent() & replace()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
import java.util.concurrent.ConcurrentMap;\r
\r
public class ConcurrentHashMapAtomicOperationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ATOMIC OPERATIONS ON ConcurrentHashMap - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentMap<String, String> tokenRegistry = new ConcurrentHashMap<>();\r
\r
        // 1. putIfAbsent(): Atomic insertion if key does not exist:\r
        String prev1 = tokenRegistry.putIfAbsent("BRK-101", "Swadeep Paul");\r
        String prev2 = tokenRegistry.putIfAbsent("BRK-101", "Duplicate Swadeep"); // Fails atomically!\r
\r
        System.out.println(">>> 1. putIfAbsent() Results:");\r
        System.out.println("  1st Insertion previous value: " + prev1 + " (Inserted!)");\r
        System.out.println("  2nd Insertion previous value: " + prev2 + " (Rejected atomically!)");\r
\r
        // 2. replace(key, oldValue, newValue): Atomic Compare-And-Swap (CAS):\r
        boolean replacedWrong = tokenRegistry.replace("BRK-101", "Wrong Old Value", "New Value");\r
        boolean replacedCorrect = tokenRegistry.replace("BRK-101", "Swadeep Paul", "Swadeep Paul (Senior Lead)");\r
\r
        System.out.println("\\n>>> 2. Atomic replace(key, oldValue, newValue):");\r
        System.out.println("  Replace with wrong expected value  : " + replacedWrong + " (Failed CAS)");\r
        System.out.println("  Replace with correct expected value: " + replacedCorrect + " (Successful CAS!)");\r
\r
        // 3. remove(key, value): Conditional atomic removal:\r
        boolean removedWrong = tokenRegistry.remove("BRK-101", "Outdated Value");\r
        boolean removedCorrect = tokenRegistry.remove("BRK-101", "Swadeep Paul (Senior Lead)");\r
\r
        System.out.println("\\n>>> 3. Conditional remove(key, value):");\r
        System.out.println("  Remove with wrong value  : " + removedWrong + " (Skipped)");\r
        System.out.println("  Remove with matched value: " + removedCorrect + " (Atomically unlinked!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 9: Atomic Operations on ConcurrentMap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ATOMIC OPERATIONS:\r
   - 'putIfAbsent(k, v)': atomically puts only if absent.\r
   - 'replace(k, oldVal, newVal)': atomic CAS replace.\r
   - 'remove(k, val)': removes only if currently mapped to val.\r
   - 'computeIfAbsent(k, k → compute())': atomic lazy creation.\r
   - Eliminates Check-Then-Act race conditions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why must you use 'putIfAbsent()', 'replace(key, oldVal, newVal)', and 'computeIfAbsent()' instead of separate 'if (!map.containsKey(key)) map.put(key, val)' blocks in concurrent code?",shortAnswer:"Because separate 'if (!containsKey) { put(); }' checks are NOT atomic (Check-Then-Act race condition). Between the 'containsKey()' check and the subsequent 'put()' call, another thread can interleave and insert an entry, leading to race conditions and overwritten state. The atomic methods on 'ConcurrentMap' execute the entire verification and mutation as an indivisible atomic operation.",explanation:"Fundamental concurrency pattern: avoiding Check-Then-Act race conditions.",hint:"Atomic methods prevent Check-Then-Act race conditions where other threads interleave between check and mutation.",level:"Intermediate",codeExample:"map.putIfAbsent(k, v); // Atomic Check-Then-Act | map.replace(k, oldVal, newVal); // Atomic CAS"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Atomic Map Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Atomic Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"putIfAbsent()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"replace()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"computeIfAbsent()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Eliminate check-then-act race conditions: utilizing atomic ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"putIfAbsent"}),", conditional ",e.jsx("code",{className:"text-sky-300 font-mono",children:"replace(k, old, new)"}),", and atomic removals."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"ConcurrentHashMapAtomicOperationsDemo.java",highlightLines:[7,10,16,17,24,25,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Atomic Operations FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 007_006 Topic 9: Atomic Operations on ConcurrentMap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic9_atomic_operations_note.txt"})}),e.jsx(a,{note:"Never write 'if (!map.containsKey(k)) map.put(k, v)' in multithreaded code! That creates a classic check-then-act race condition! Use 'map.putIfAbsent(k, v)' or 'map.computeIfAbsent()' instead to make it 100% atomic! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{w as T,T as a,H as b,E as c,I as d};
