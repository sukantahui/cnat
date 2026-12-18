import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 0: Why Standard Collections (HashMap, ArrayList) Are NOT Thread-Safe\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class StandardCollectionsThreadSafetyHazardsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: STANDARD COLLECTIONS THREAD-SAFETY HAZARDS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // UNSYNCHRONIZED HashMap shared across 2 concurrent worker threads:\r
        Map<Integer, String> unsynchronizedMap = new HashMap<>();\r
\r
        Thread t1 = new Thread(() -> {\r
            for (int i = 0; i < 5000; i++) {\r
                unsynchronizedMap.put(i, "Thread-1-" + i);\r
            }\r
        });\r
\r
        Thread t2 = new Thread(() -> {\r
            for (int i = 5000; i < 10000; i++) {\r
                unsynchronizedMap.put(i, "Thread-2-" + i);\r
            }\r
        });\r
\r
        t1.start();\r
        t2.start();\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println(">>> 1. Concurrent Mutation of Plain HashMap:");\r
        System.out.println("  Expected Map Size : 10000");\r
        System.out.println("  Actual Map Size   : " + unsynchronizedMap.size() + " (Data corruption / lost updates due to race conditions!)");\r
\r
        System.out.println("\\n>>> 3 DEADLY HAZARDS OF CONCURRENT ACCESS TO STANDARD COLLECTIONS:");\r
        System.out.println("  1. Lost Updates / Silent Overwrites: Two threads writing to the same bucket overwrite each other's pointers.");\r
        System.out.println("  2. Inconsistent Size Field         : The 'size' integer counter is updated non-atomically (size++ is not atomic).");\r
        System.out.println("  3. Pre-Java 8 Infinite Loops       : In Java 7, concurrent table resizing caused circular linked list pointers (100% CPU lockup)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 0: Non-Thread-Safe Collections Hazards\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STANDARD COLLECTIONS HAZARDS:\r
   - HashMap & ArrayList have zero internal synchronization.\r
   - Race conditions cause lost updates and node pointer corruption.\r
   - 'size++' is non-atomic (read-modify-write race).\r
   - Iterators throw 'ConcurrentModificationException'.\r
   - NEVER share plain HashMap/ArrayList across threads without synchronization.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What specific concurrency hazards occur when multiple threads mutate a standard 'java.util.HashMap' or 'java.util.ArrayList' without synchronization?",shortAnswer:"1. 'Data Corruption & Lost Updates': concurrent writes to the same bucket cause node pointers to overwrite each other, causing elements to disappear silently. 2. 'Corrupted Size Counters': non-atomic 'size++' updates result in 'map.size()' reporting fewer elements than actually inserted. 3. 'ConcurrentModificationException': iterators fail-fast if modifications occur during traversal. 4. 'Historical CPU Spikes': in Java 7, concurrent resizing created circular linked lists that spun CPU cores at 100% indefinitely.",explanation:"Fundamental reason why concurrent collections exist in Java.",hint:"Lost updates, corrupted size counters, ConcurrentModificationException, and infinite resizing loops (pre-Java 8).",level:"Intermediate",codeExample:"Map<K,V> map = new HashMap<>(); // DANGEROUS when accessed concurrently by multiple threads"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Thread Safety Hazards"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Standard Collections Are ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NOT"})," Thread-Safe: Race Conditions & Corruption"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Demonstrate multi-threaded data corruption: executing concurrent mutations on plain HashMaps to witness race conditions, lost updates, and corrupted size counters."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"StandardCollectionsThreadSafetyHazardsDemo.java",highlightLines:[7,10,16,18,19,24,25,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Thread Safety Hazards FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 007_006 Topic 0: Thread Safety Hazards",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic0_thread_safety_hazards_note.txt"})}),e.jsx(a,{note:"If two threads call 'put()' on a standard HashMap at the exact same moment, one of them will overwrite the other's node pointer, and your data vanishes into thin air! Standard collections must never be mutated concurrently without protection! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 1: The Synchronized Wrapper Approach: Collections.synchronizedMap() & Iteration Locks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Collections;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class SynchronizedWrappersAndIterationLockDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: Collections.synchronizedMap() & ITERATION LOCK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Wrapping standard HashMap with synchronized wrapper:\r
        Map<String, String> syncMap = Collections.synchronizedMap(new HashMap<>());\r
\r
        syncMap.put("BRK-101", "Swadeep Paul");\r
        syncMap.put("NAI-102", "Tuhina Das");\r
        syncMap.put("SHY-103", "Abhronila Das");\r
\r
        System.out.println(">>> 1. Synchronized Map Populated Safely:");\r
        System.out.println("  Size: " + syncMap.size());\r
\r
        // 2. MANDATORY USER SYNCHRONIZATION DURING ITERATION:\r
        // JDK Warning: Must manually synchronize on the map instance when traversing it!\r
        System.out.println("\\n>>> 2. Thread-Safe Iteration (Manual Synchronized Block Required!):");\r
        synchronized (syncMap) { // MANDATORY LOCK!\r
            for (Map.Entry<String, String> entry : syncMap.entrySet()) {\r
                System.out.println("  Entry: " + entry.getKey() + " -> " + entry.getValue());\r
            }\r
        }\r
\r
        System.out.println("\\n>>> HOW SYNCHRONIZED WRAPPERS WORK:");\r
        System.out.println("  1. Decorator Pattern : 'Collections.synchronizedMap(m)' wraps the underlying map inside 'SynchronizedMap'.");\r
        System.out.println("  2. Coarse Mutex Lock : Every method (put, get, remove) is wrapped with 'synchronized(mutex) { return m.put(k,v); }'.");\r
        System.out.println("  3. Iteration Trap    : Iterators are NOT synchronized! Developers MUST wrap iteration in a 'synchronized(map)' block.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 1: Synchronized Wrappers & Iteration Lock\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNCHRONIZED WRAPPERS:\r
   - 'Collections.synchronizedMap(map)'.\r
   - 'Collections.synchronizedList(list)'.\r
   - Uses Decorator pattern with coarse-grained 'mutex' lock.\r
   - Individual methods are thread-safe.\r
   - MANDATORY: Wrap iterations in 'synchronized(map) { ... }' blocks!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why does the Java Javadoc mandate that developers manually synchronize on 'Collections.synchronizedMap(map)' when iterating over it?",shortAnswer:"While 'Collections.synchronizedMap' protects individual method calls ('put', 'get', 'remove') with 'synchronized(mutex)', iterating over 'keySet()', 'values()', or 'entrySet()' involves multiple separate method calls ('hasNext()', 'next()') spread across a loop. If another thread mutates the map between 'hasNext()' and 'next()', the iterator throws 'ConcurrentModificationException'. Manual synchronization on the map prevents concurrent mutations throughout the entire loop.",explanation:"Crucial rule highlighted in Javadoc for all Collections.synchronizedXxx wrappers.",hint:"Iterators span multiple method calls; manual synchronized(map) block protects the entire iteration loop.",level:"Intermediate",codeExample:"synchronized(syncMap) { for (Entry e : syncMap.entrySet()) { ... } }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Synchronized Wrappers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Synchronized Wrapper Approach: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections.synchronizedMap()"})," & Iteration Locks"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Examine synchronized decorators: implementing thread-safe maps with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collections.synchronizedMap"})," and applying mandatory manual synchronization during iterator traversals."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"SynchronizedWrappersAndIterationLockDemo.java",highlightLines:[7,10,16,17,26,27,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Synchronized Wrappers FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_006 Topic 1: Synchronized Wrappers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic1_synchronized_wrappers_note.txt"})}),e.jsx(a,{note:"If you use Collections.synchronizedMap(), remember this golden rule: when you iterate with a for-each loop, you MUST wrap it inside 'synchronized(map)'! If you forget, your app will throw ConcurrentModificationException in production! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 2: Bottleneck of Synchronized Wrappers: Coarse-Grained Whole-Map Lock Contention\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class SynchronizedWrapperBottleneckAnalysisDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: SYNCHRONIZED WRAPPER LOCK CONTENTION BOTTLENECK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE ARCHITECTURAL DEFECT OF SYNCHRONIZED WRAPPERS (AND Hashtable):");\r
        System.out.println("  - Imagine an office building with 100 rooms, but only 1 master door key!");\r
        System.out.println("  - Even if 50 people want to work in 50 completely different rooms (different buckets):");\r
        System.out.println("  - ONLY ONE PERSON CAN ENTER THE BUILDING AT A TIME!");\r
        System.out.println("  - All other 49 people are blocked in the hallway (WAITING state) wasting CPU power!");\r
        System.out.println();\r
        System.out.println(">>> 3 CRIPPLING BOTTLENECK CHARACTERISTICS:");\r
        System.out.println("  1. Whole-Map Coarse Lock  : A single mutex locks the ENTIRE map object for all operations.");\r
        System.out.println("  2. Read-Blocks-Read Contention: Even when 16 CPU cores only want to READ ('get()'), only 1 thread can read at a time!");\r
        System.out.println("  3. Scalability Collapse   : Adding more CPU cores actually DEGRADES throughput due to thread context switching overhead!");\r
\r
        System.out.println("\\n>>> SOLUTION: ConcurrentHashMap (Fine-Grained Bucket Locks & Lock-Free Reads)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 2: Synchronized Wrapper Bottleneck\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCK CONTENTION BOTTLENECK:\r
   - Coarse-grained global mutex locks the entire map.\r
   - Multiple threads accessing different buckets block each other.\r
   - Reads block reads; writes block writes.\r
   - Multi-core scalability collapses under high concurrency.\r
   - Obsolete in modern Java → use 'ConcurrentHashMap'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why do 'Hashtable' and 'Collections.synchronizedMap()' fail to scale on modern multi-core server processors?",shortAnswer:"Because they use a single coarse-grained object-level monitor lock (whole-map lock). Every single method ('put', 'get', 'remove', 'containsKey') must acquire this exact same global mutex. Even when multiple threads are reading from or writing to completely different buckets, they block each other sequentially. Adding more CPU cores increases lock contention and context-switching overhead rather than increasing throughput.",explanation:"Core scalability bottleneck that led Doug Lea to design ConcurrentHashMap in JSR-166.",hint:"Uses a single global lock for the entire map; reads block reads and writes block writes across all buckets.",level:"Intermediate",codeExample:"// Inside SynchronizedMap: public V get(Object k) { synchronized(mutex) { return m.get(k); } }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Lock Contention Bottleneck"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Bottleneck of Synchronized Wrappers: Coarse-Grained Whole-Map Lock Contention"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze concurrency scalability collapse: understanding why coarse whole-map monitor locks serialize multi-core processors and stall high-throughput enterprise systems."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:h,title:"SynchronizedWrapperBottleneckAnalysisDemo.java",highlightLines:[7,10,13,14,15,16,20,21,22,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Lock Contention FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:m,title:"Module 007_006 Topic 2: Synchronized Wrapper Bottleneck",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic2_synchronized_wrapper_bottleneck_note.txt"})}),e.jsx(a,{note:"Imagine an AccoTax office where 50 accountants are trying to file taxes, but there is only 1 pen in the whole office! That is Hashtable and SynchronizedMap! ConcurrentHashMap gives every accountant their own separate pen! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 3: java.util.concurrent.ConcurrentHashMap: High-Performance Lock-Free Concurrency\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
import java.util.concurrent.ConcurrentMap;\r
\r
public class ConcurrentHashMapFundamentalsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: ConcurrentHashMap FUNDAMENTALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ConcurrentMap<String, Integer> admissionCounters = new ConcurrentHashMap<>();\r
\r
        // High-concurrency worker threads mutating map simultaneously:\r
        Thread worker1 = new Thread(() -> {\r
            for (int i = 0; i < 5000; i++) {\r
                admissionCounters.merge("Barrackpore", 1, Integer::sum);\r
            }\r
        });\r
\r
        Thread worker2 = new Thread(() -> {\r
            for (int i = 0; i < 5000; i++) {\r
                admissionCounters.merge("Barrackpore", 1, Integer::sum);\r
            }\r
        });\r
\r
        worker1.start();\r
        worker2.start();\r
        worker1.join();\r
        worker2.join();\r
\r
        System.out.println(">>> 1. Thread-Safe Atomic Increments via ConcurrentHashMap:");\r
        System.out.println("  Total Barrackpore Enrollments: " + admissionCounters.get("Barrackpore") + " (Guaranteed 10,000 without data loss!)");\r
\r
        System.out.println("\\n>>> WHY ConcurrentHashMap IS THE ENTERPRISE GOLD STANDARD:");\r
        System.out.println("  1. 100% Thread-Safe : Guaranteed thread-safety across all read and write methods without data corruption.");\r
        System.out.println("  2. Fine-Grained Locking: Only locks the specific bucket head node being modified; all other buckets remain unlocked!");\r
        System.out.println("  3. Lock-Free Reads  : 'get()' never acquires locks and executes at hardware memory speed.");\r
        System.out.println("  4. High Scalability : Scales linearly with available CPU cores.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 3: ConcurrentHashMap Fundamentals\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONCURRENTHASHMAP FUNDAMENTALS:\r
   - Part of 'java.util.concurrent' (JSR-166).\r
   - High-throughput thread-safe map.\r
   - Fine-grained bucket locking (not whole-map locking).\r
   - Lock-free 'get()' reads using volatile memory semantics.\r
   - Highly scalable across multi-core server processors.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is 'java.util.concurrent.ConcurrentHashMap' and what are its 3 primary architectural advantages over synchronized wrappers?",shortAnswer:"'ConcurrentHashMap' is a high-performance, thread-safe hash map designed by Doug Lea for concurrent applications. Its 3 primary advantages are: 1. 'Fine-Grained Locking': locks only the specific bucket head being modified, allowing concurrent writes to other buckets. 2. 'Lock-Free Reads': 'get()' lookups use volatile memory semantics without acquiring any locks. 3. 'Linear Scalability': throughput increases with additional CPU cores.",explanation:"Standard concurrent dictionary in enterprise Java applications.",hint:"Fine-grained bucket locking, lock-free reads, and linear multi-core scalability.",level:"Intermediate",codeExample:"ConcurrentMap<K,V> map = new ConcurrentHashMap<>(); // Enterprise standard"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ConcurrentHashMap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.concurrent.ConcurrentHashMap"}),": High-Performance Thread Safety"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover modern concurrent map architecture: analyzing fine-grained bucket synchronization, lock-free reads, and linear multi-core scalability."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"ConcurrentHashMapFundamentalsDemo.java",highlightLines:[7,10,16,20,21,26,27,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"ConcurrentHashMap FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 007_006 Topic 3: ConcurrentHashMap Fundamentals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic3_concurrenthashmap_fundamentals_note.txt"})}),e.jsx(a,{note:"Whenever you need a shared map in a multithreaded web application or Spring Boot backend, ALWAYS reach for ConcurrentHashMap! It gives you 100% thread safety with virtually zero lock contention! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 4: Historical ConcurrentHashMap (Java 7): Segment Locking & ConcurrencyLevel\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class Java7SegmentLockingArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: JAVA 7 ConcurrentHashMap SEGMENT LOCKING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HISTORICAL ARCHITECTURE (JAVA 7 CONCURRENTHASHMAP):");\r
        System.out.println("  1. Segment Array     : 'final Segment<K,V>[] segments' (Default size: 16).");\r
        System.out.println("  2. Segment Class     : Each Segment literally extended 'ReentrantLock' and owned its own internal HashEntry[] table!");\r
        System.out.println("  3. ConcurrencyLevel  : The default concurrency level was 16, allowing up to 16 concurrent write threads simultaneously.");\r
        System.out.println("  4. Two-Level Hashing : The key hash was first used to find the Segment index, then used inside the segment to find the bucket index.");\r
        System.out.println();\r
        System.out.println(">>> WHY JAVA 8 ABANDONED SEGMENT LOCKING:");\r
        System.out.println("  - Memory Overhead: Allocating 16 separate Segment objects and 16 separate HashEntry tables created massive heap memory bloat for small maps.");\r
        System.out.println("  - Concurrency Bottleneck: Concurrency was strictly capped at 16 segments (unless manually tuned). Multiple keys in the same segment still blocked each other.");\r
        System.out.println("  - Java 8 Solution: Replaced Segment objects with direct bucket-level locks and CAS operations!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 4: Java 7 Segment Locking Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 7 SEGMENT LOCKING:\r
   - 'Segment<K,V>[] segments' (Default 16).\r
   - Each Segment extends 'ReentrantLock'.\r
   - Allowed 16 concurrent write threads.\r
   - High memory bloat (16 tables allocated).\r
   - Replaced in Java 8 with fine-grained per-bucket CAS & synchronization.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"How did 'ConcurrentHashMap' achieve concurrency in Java 7, and why was this approach redesigned in Java 8?",shortAnswer:"In Java 7, ConcurrentHashMap used 'Segment Locking' (Lock Striping): the map was divided into an array of 16 'Segment' objects, where each Segment extended 'ReentrantLock' and managed its own sub-table. This allowed up to 16 threads to write concurrently to different segments. It was redesigned in Java 8 because 16 Segment objects caused massive memory overhead for small maps and concurrency was artificially capped at the segment count. Java 8 replaced segments with direct per-bucket synchronization and CAS operations.",explanation:"Classic architectural evolution question in Java technical interviews.",hint:"Java 7 used an array of 16 Segment objects extending ReentrantLock; Java 8 replaced them with per-bucket CAS and node locks.",level:"Intermediate",codeExample:"static class Segment<K,V> extends ReentrantLock { transient volatile HashEntry<K,V>[] table; }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Java 7 Segment Locking"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Historical ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentHashMap"})," (Java 7): Segment Locking & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"concurrencyLevel"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace concurrent data structure history: examining Java 7's 16-segment lock striping array (",e.jsx("code",{className:"text-purple-300 font-mono",children:"ReentrantLock"}),") and analyzing why it was superseded in Java 8."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:k,title:"Java7SegmentLockingArchitectureDemo.java",highlightLines:[7,10,13,14,15,16,20,21,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java 7 Segment Locking FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 007_006 Topic 4: Java 7 Segment Locking",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic4_java7_segment_locking_note.txt"})}),e.jsx(a,{note:"In Java 7, ConcurrentHashMap divided the map into 16 slices called Segments, each with its own lock! In Java 8, Doug Lea made it even better by putting locks directly on each individual bucket node! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{A as T,j as a,H as b,E as c,I as d};
