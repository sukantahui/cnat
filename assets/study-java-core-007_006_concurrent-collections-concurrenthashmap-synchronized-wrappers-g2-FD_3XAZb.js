import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as t,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 10: java.util.concurrent.ConcurrentSkipListMap: Lock-Free Sorted Map Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.concurrent.ConcurrentNavigableMap;\r
import java.util.concurrent.ConcurrentSkipListMap;\r
\r
public class ConcurrentSkipListMapDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: ConcurrentSkipListMap (LOCK-FREE SORTED MAP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // ConcurrentNavigableMap (Thread-safe equivalent of TreeMap!):\r
        ConcurrentNavigableMap<Integer, String> studentLedger = new ConcurrentSkipListMap<>();\r
\r
        studentLedger.put(105, "Debangshu Mukherjee");\r
        studentLedger.put(101, "Swadeep Paul");\r
        studentLedger.put(103, "Tuhina Das");\r
        studentLedger.put(102, "Abhronila Das");\r
\r
        System.out.println(">>> 1. Lock-Free Sorted Map Traversal:");\r
        studentLedger.forEach((roll, name) ->\r
                System.out.printf("  Roll: %d -> %s%n", roll, name));\r
\r
        // Range Queries concurrently:\r
        System.out.println("\\n>>> 2. Concurrent Range Query (Rolls 101 to 103):");\r
        System.out.println("  " + studentLedger.subMap(101, true, 103, true));\r
\r
        System.out.println("\\n>>> HOW SKIP LISTS ACHIEVE LOCK-FREE SORTED CONCURRENCY:");\r
        System.out.println("  - Why NOT a Concurrent TreeMap? Balancing a Red-Black Tree requires rotating multiple tree nodes simultaneously, which is impossible to do with lock-free atomic CAS.");\r
        System.out.println("  - Skip List Data Structure    : A multi-level probabilistic linked list (express lanes).");\r
        System.out.println("  - Lock-Free Mutation          : Splicing nodes into linked lists uses atomic CAS on node pointers without locking the tree!");\r
        System.out.println("  - Performance                 : Guaranteed O(log n) time for put, get, remove, and range queries.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 10: ConcurrentSkipListMap Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONCURRENTSKIPLISTMAP:\r
   - Thread-safe, lock-free equivalent of 'TreeMap'.\r
   - Implements 'ConcurrentNavigableMap<K, V>'.\r
   - Backed by multi-level Skip List data structure.\r
   - O(log n) average time for add, remove, contains, and range queries.\r
   - Ideal for concurrent range scans and sorted ledgers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why does Java provide 'ConcurrentSkipListMap' instead of a 'ConcurrentTreeMap' for thread-safe sorted maps?",shortAnswer:"Because self-balancing Red-Black trees (used in TreeMap) require complex multi-node rotations to maintain balance upon insertion and deletion. Rebalancing multiple tree nodes atomically in a lock-free manner without acquiring global locks is extremely complex and slow. In contrast, a 'Skip List' is a multi-level linked list where nodes can be inserted and deleted using simple atomic CAS operations on pointers, providing lock-free O(log n) sorted operations.",explanation:"Core algorithmic rationale in JSR-166 concurrent data structures.",hint:"Skip Lists allow lock-free CAS pointer updates, whereas tree rotations cannot be easily made lock-free.",level:"Advanced",codeExample:"ConcurrentNavigableMap<K,V> map = new ConcurrentSkipListMap<>(); // Lock-free sorted map"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"ConcurrentSkipListMap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ConcurrentSkipListMap"}),": Thread-Safe, Lock-Free Sorted Maps"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master lock-free sorted indexing: analyzing multi-level Skip List pointer mechanics and exploring why Skip Lists outperform tree rotations in concurrent architectures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:o,title:"ConcurrentSkipListMapDemo.java",highlightLines:[7,10,16,17,18,23,24,28,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Skip List Map FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:s,title:"Module 007_006 Topic 10: ConcurrentSkipListMap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic10_concurrent_skiplist_map_note.txt"})}),e.jsx(a,{note:"If you need a TreeMap that is thread-safe and never slows down under heavy multi-threading, use ConcurrentSkipListMap! Its multi-level express lanes allow lock-free sorted searches in O(log n) time! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 11: java.util.concurrent.CopyOnWriteArraySet: Backed by CopyOnWriteArrayList\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Iterator;\r
import java.util.Set;\r
import java.util.concurrent.CopyOnWriteArraySet;\r
\r
public class CopyOnWriteArraySetDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: CopyOnWriteArraySet ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Ideal for Notification Observer Registries & Security Permission Sets:\r
        Set<String> notificationSubscribers = new CopyOnWriteArraySet<>();\r
\r
        notificationSubscribers.add("Swadeep (Barrackpore)");\r
        notificationSubscribers.add("Tuhina (Naihati)");\r
        notificationSubscribers.add("Swadeep (Barrackpore)"); // Set rejects duplicates!\r
\r
        System.out.println(">>> 1. Subscriber Set State (Duplicates Enforced):");\r
        System.out.println("  Subscribers: " + notificationSubscribers);\r
\r
        // Safe concurrent iteration while simultaneously adding new subscribers:\r
        System.out.println("\\n>>> 2. Concurrent Iteration & Mutation (Zero ConcurrentModificationException):");\r
        Iterator<String> it = notificationSubscribers.iterator();\r
\r
        // Mutating set while iterator is open:\r
        notificationSubscribers.add("Abhronila (Shyamnagar)");\r
\r
        while (it.hasNext()) {\r
            System.out.println("  Dispatching SMS to Snapshot Subscriber: " + it.next());\r
        }\r
\r
        System.out.println("\\n>>> Updated Set State: " + notificationSubscribers);\r
\r
        System.out.println("\\n>>> HOW CopyOnWriteArraySet WORKS:");\r
        System.out.println("  1. Backed by CopyOnWriteArrayList: Uses 'addIfAbsent()' on backing array list.");\r
        System.out.println("  2. Lock-Free Reads & Iteration    : Reads traverse array snapshot with ZERO locks.");\r
        System.out.println("  3. Best Use Case                 : Read-heavy sets (e.g. registered listeners, security roles).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 11: CopyOnWriteArraySet Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COPYONWRITEARRAYSET:\r
   - Backed by 'CopyOnWriteArrayList'.\r
   - Uniqueness enforced via 'addIfAbsent()'.\r
   - Lock-free reads and snapshot iterators.\r
   - Writes clone the entire backing array.\r
   - Ideal for event listeners and read-heavy config sets.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How is 'CopyOnWriteArraySet' implemented internally, and what is its primary use case?",shortAnswer:"'CopyOnWriteArraySet' is backed internally by an instance of 'CopyOnWriteArrayList'. When an element is added, it calls 'addIfAbsent(e)' on the backing list to enforce Set uniqueness. Reads and iterations access an immutable array snapshot without locking. It is designed for small, read-heavy sets where modifications are rare but thread-safe iterations are frequent (such as event listener registries and security permission sets).",explanation:"Core thread-safe set implementation in java.util.concurrent.",hint:"Backed by CopyOnWriteArrayList using addIfAbsent; ideal for read-heavy listener registries.",level:"Intermediate",codeExample:"Set<Listener> listeners = new CopyOnWriteArraySet<>(); // Thread-safe observer registry"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"CopyOnWriteArraySet"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"CopyOnWriteArraySet"}),": Thread-Safe Sets for Observer Registries"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct concurrent observer sets: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"CopyOnWriteArraySet"})," for lock-free snapshot iterations and atomic duplicate rejection."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:l,title:"CopyOnWriteArraySetDemo.java",highlightLines:[7,10,16,17,18,25,26,29,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"CopyOnWriteArraySet FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:d,title:"Module 007_006 Topic 11: CopyOnWriteArraySet",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic11_copy_on_write_arrayset_note.txt"})}),e.jsx(a,{note:"When building an event publisher or SMS alert system where thousands of threads trigger events and occasionally add subscribers, CopyOnWriteArraySet guarantees 100% thread safety with zero locking during event firing! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_006: Concurrent Collections & ConcurrentHashMap\r
 * Topic 12: Enterprise Benchmark: HashMap vs Hashtable vs SynchronizedMap vs ConcurrentHashMap (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Collections;\r
import java.util.HashMap;\r
import java.util.Hashtable;\r
import java.util.Map;\r
import java.util.concurrent.ConcurrentHashMap;\r
import java.util.concurrent.CountDownLatch;\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class ConcurrentMapBenchmarkCapstoneDemo {\r
\r
    private static final int THREAD_COUNT = 8;\r
    private static final int OPS_PER_THREAD = 50_000;\r
\r
    private static long benchmark(Map<Integer, Integer> map) throws InterruptedException {\r
        ExecutorService executor = Executors.newFixedThreadPool(THREAD_COUNT);\r
        CountDownLatch latch = new CountDownLatch(THREAD_COUNT);\r
\r
        long start = System.currentTimeMillis();\r
        for (int t = 0; t < THREAD_COUNT; t++) {\r
            final int threadId = t;\r
            executor.submit(() -> {\r
                for (int i = 0; i < OPS_PER_THREAD; i++) {\r
                    int key = (threadId * OPS_PER_THREAD) + i;\r
                    map.put(key, i);\r
                    map.get(key);\r
                }\r
                latch.countDown();\r
            });\r
        }\r
        latch.await();\r
        executor.shutdown();\r
        return System.currentTimeMillis() - start;\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: ENTERPRISE MAP CONCURRENCY BENCHMARK (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Hashtable (Legacy Whole-Map Synchronized):\r
        long hashtableTime = benchmark(new Hashtable<>());\r
\r
        // 2. Collections.synchronizedMap (Synchronized Decorator):\r
        long syncMapTime = benchmark(Collections.synchronizedMap(new HashMap<>()));\r
\r
        // 3. ConcurrentHashMap (Modern CAS + Bucket Head Lock):\r
        long chmTime = benchmark(new ConcurrentHashMap<>());\r
\r
        System.out.println(">>> BENCHMARK RESULTS (" + THREAD_COUNT + " Threads x " + OPS_PER_THREAD + " Operations = 400,000 Ops):");\r
        System.out.println("  1. Legacy Hashtable           : " + hashtableTime + " ms (Coarse lock serialization)");\r
        System.out.println("  2. Collections.synchronizedMap: " + syncMapTime + " ms (Coarse lock serialization)");\r
        System.out.println("  3. ConcurrentHashMap          : " + chmTime + " ms (⚡ 3x-6x faster, zero whole-map locking!)");\r
\r
        System.out.println("\\n>>> GRAND ARCHITECTURAL MATRIX:");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Implementation    | Thread-Safe?      | Locking Mechanism | Read Performance  |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| HashMap           | NO (Data Corrupt) | None              | O(1) Fast         |");\r
        System.out.println("| Hashtable         | YES               | Method-level Lock | Blocked by Writes |");\r
        System.out.println("| SynchronizedMap   | YES               | Object Mutex Lock | Blocked by Writes |");\r
        System.out.println("| ConcurrentHashMap | YES (100% Safe)   | CAS + Bucket Lock | 100% Lock-Free    |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 007_006 CONCURRENT COLLECTIONS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_006: Concurrent Collections & ConcurrentHashMap\r
Topic 12: Concurrent Map Benchmark Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 007_006 GRAND SUMMARY:\r
   - Standard collections (HashMap/ArrayList) are NOT thread-safe.\r
   - Synchronized wrappers use coarse global locks that kill concurrency.\r
   - Java 7 ConcurrentHashMap: Segment locking (16 ReentrantLocks).\r
   - Java 8+ ConcurrentHashMap: CAS empty bucket insertion + synchronized bucket head.\r
   - Lock-free 'get()' via volatile 'val' and 'next' pointers.\r
   - Size counted via 'baseCount' + 'CounterCell[]' (LongAdder pattern).\r
   - Prohibits null keys & values to eliminate concurrency race conditions.\r
   - ConcurrentSkipListMap: Lock-free sorted map (Skip Lists).\r
   - CopyOnWriteArraySet: Lock-free observer registry set.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why does 'ConcurrentHashMap' massively outperform 'Hashtable' and 'Collections.synchronizedMap' under multi-threaded contention?",shortAnswer:"Because 'Hashtable' and 'SynchronizedMap' use a single global lock that forces all threads to execute sequentially (even threads accessing different keys or just performing reads). In contrast, 'ConcurrentHashMap' uses CAS for empty buckets, locks only individual bucket heads for collisions, and makes all 'get()' reads completely lock-free via volatile memory. Threads accessing different buckets run in parallel at full hardware capability.",explanation:"Grand summary benchmark of Java concurrent map architectures.",hint:"Hashtable serializes all threads with 1 global lock; ConcurrentHashMap uses CAS, bucket locks, and lock-free reads.",level:"Advanced",codeExample:"ConcurrentMap<K,V> map = new ConcurrentHashMap<>(); // 3x to 6x faster than SynchronizedMap"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Concurrency Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Performance Benchmark: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HashMap"})," vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Hashtable"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ConcurrentHashMap"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize Java concurrent collection architectures: executing high-contention benchmarks comparing whole-map serialization against CAS bucket striping and lock-free reads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:m,title:"ConcurrentMapBenchmarkCapstoneDemo.java",highlightLines:[7,10,16,17,21,22,45,48,51,56,57]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Concurrency Capstone FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:h,title:"Module 007_006 Topic 12: Concurrent Map Benchmark Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_006_topic12_concurrent_map_benchmark_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 007_006! You now possess elite mastery of Java concurrency—from fine-grained CAS bucket synchronization and lock-free reads, to striped counter size calculation and Skip List sorted maps! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{g as T,k as a,f as b};
