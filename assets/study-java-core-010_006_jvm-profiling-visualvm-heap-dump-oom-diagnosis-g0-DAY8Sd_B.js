import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 0: Why Memory Leaks Occur in Java - Unintentional Object Retention\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class WhyMemoryLeaksOccurDemo {\r
\r
    // Simulating a lingering static reference (Memory Leak Root Cause):\r
    private static final List<byte[]> LINGERING_LEAK_HOLDER = new ArrayList<>();\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY MEMORY LEAKS OCCUR IN JAVA - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS A JAVA MEMORY LEAK (Unintentional Object Retention):");\r
        System.out.println("  - In C/C++: Memory leak occurs when allocated memory is forgotten without 'free()'.");\r
        System.out.println("  - In Java  : Memory leak occurs when an object is logically dead, but a live reference (GC Root) prevents GC from reclaiming it!\\n");\r
\r
        // Simulating memory accumulation:\r
        for (int i = 1; i <= 5; i++) {\r
            LINGERING_LEAK_HOLDER.add(new byte[1024 * 1024]); // 1MB each\r
            System.out.println("  - Accumulated leaked block #" + i + " (Held by static GC Root)");\r
        }\r
\r
        System.out.println("\\n>>> THE DANGER:");\r
        System.out.println("  - As long as LINGERING_LEAK_HOLDER exists, these 5MB cannot be freed.");\r
        System.out.println("  - Over days/weeks in production, this causes 'OutOfMemoryError: Java heap space'!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 0: Why Memory Leaks Occur in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEFINITION OF A JAVA MEMORY LEAK:\r
   - Also known as 'Unintentional Object Retention' or 'LPS' (Lapsed Pointer Syndrome).\r
   - An object that is no longer required for application execution remains reachable\r
     from an active GC Root (e.g. static collection, thread local, listener).\r
\r
2. SYMPTOMS IN PRODUCTION:\r
   - Application responsiveness gradually degrades over hours/days.\r
   - GC pause times increase and occur more frequently.\r
   - Ultimately results in 'java.lang.OutOfMemoryError: Java heap space'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"How can a memory leak occur in a language with an automatic garbage collector like Java?",shortAnswer:"A memory leak in Java occurs when an object that is no longer needed by application logic remains referenced by a live GC Root (e.g. a static collection, thread-local, or listener). Because the object is technically reachable, the Garbage Collector cannot legally reclaim it.",explanation:"GC only reclaims unreachable objects, not unneeded objects.",hint:"Logically dead objects remain referenced by live GC Roots.",level:"Beginner",codeExample:"static List<Data> list = new ArrayList<>(); // Never cleared → Leak"},{question:"What is the typical visual signature of a memory leak in a JVM memory monitoring graph (VisualVM)?",shortAnswer:"A classic 'sawtooth pattern' where the bottom floor of heap memory usage after each Full GC steadily climbs upward over time instead of returning to a stable baseline.",explanation:"Indicates that unreclaimable objects are accumulating over time.",hint:"The minimum heap baseline after GC steadily climbs over time.",level:"Intermediate",codeExample:"Heap after GC: 100MB → 250MB → 500MB → 900MB → Crash"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Memory Leaks Occur in Java: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Unintentional Object Retention"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The misconception of automatic GC: how lingering live references prevent GC from reclaiming dead objects, causing OutOfMemoryError crashes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"WhyMemoryLeaksOccurDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 010_006 Topic 0: Why Memory Leaks Occur",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic0_why_memory_leaks_occur_note.txt"})}),e.jsx(a,{note:"Many beginners believe Java cannot have memory leaks because of Garbage Collection! That is false! A Java memory leak happens when an object is NO LONGER NEEDED by business logic, but a live pointer is still holding it! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 1: Common Causes of Memory Leaks - The 6 Classic Antipatterns\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class CommonCausesMemoryLeaksDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: COMMON CAUSES OF MEMORY LEAKS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 6 CLASSIC JAVA MEMORY LEAK ANTIPATTERNS:");\r
        System.out.println("  1. STATIC CACHES           : Static Maps/Lists accumulating data without TTL or eviction (LRU).");\r
        System.out.println("  2. UNREGISTERED LISTENERS  : Adding event listeners to long-lived broadcasters without removing them.");\r
        System.out.println("  3. BROKEN HASH KEYS        : Mutating HashMap/HashSet key fields after insertion (lost entries).");\r
        System.out.println("  4. NON-STATIC INNER CLASSES: Anonymous inner classes holding hidden references to outer instances.");\r
        System.out.println("  5. THREADLOCAL IN POOLS    : Failing to call ThreadLocal.remove() on pooled worker threads.");\r
        System.out.println("  6. UNCLOSED NATIVE HANDLES : Leaking DirectByteBuffers, file descriptors, and JDBC connections.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 1: Common Causes of Memory Leaks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TAXONOMY OF JAVA LEAKS:\r
   - Heap Leaks       : Managed Java objects held by unintended GC Root chains.\r
   - Native/Off-Heap  : 'ByteBuffer.allocateDirect()', JNI malloc allocations, unclosed file descriptors.\r
   - Metaspace Leaks  : ClassLoader leakage from hot code reloading and dynamic proxy generation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is the difference between a Heap Memory Leak and an Off-Heap/Native Memory Leak?",shortAnswer:"A Heap Memory Leak involves standard Java objects on the JVM Heap kept alive by unintended references, while an Off-Heap/Native Leak involves native memory allocated outside the heap (e.g. DirectByteBuffers, JNI C++ allocations) not being properly freed.",explanation:"Off-Heap leaks do not trigger Heap OOM and must be tracked via OS metrics.",hint:"Heap leak is Java objects on heap; off-heap leak is direct native OS memory.",level:"Intermediate",codeExample:"ByteBuffer.allocateDirect(1024) → Lives in native off-heap memory."},{question:"Why does an unclosed JDBC ResultSet or Connection cause a memory leak?",shortAnswer:"Because database drivers allocate internal client buffers and native socket handles that remain pinned in memory until explicitly closed or finalized.",explanation:"Always use try-with-resources to ensure automatic closure.",hint:"Retains driver memory buffers and network socket handles.",level:"Beginner",codeExample:"try (Connection conn = ...; Statement st = ...) { ... }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Common Causes of Memory Leaks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The 6 Classic Antipatterns"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Production forensic survey: static caches, unremoved listeners, broken hash keys, non-static inner classes, thread locals, and unclosed native handles."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CommonCausesMemoryLeaksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_006 Topic 1: Common Causes of Memory Leaks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic1_common_causes_memory_leaks_note.txt"})}),e.jsx(a,{note:"The 6 deadly sins of Java memory leaks: 1) Unbounded static caches, 2) Lingering listeners, 3) Broken equals/hashCode keys, 4) Hidden inner class references, 5) ThreadLocal leaks in thread pools, and 6) Unclosed native resources! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 2: Static Collection Leaks - Unbounded Maps & Eviction Policies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.LinkedHashMap;\r
import java.util.Map;\r
\r
public class StaticCollectionLeaksDemo {\r
\r
    // 1. LEAK ANTIPATTERN: Unbounded Static Map (Grows infinitely)\r
    // private static final Map<String, Object> UNBOUNDED_LEAK = new HashMap<>();\r
\r
    // 2. PRODUCTION FIX: Bounded LRU (Least-Recently-Used) Cache\r
    public static class BoundedLruCache<K, V> extends LinkedHashMap<K, V> {\r
        private final int maxEntries;\r
\r
        public BoundedLruCache(int maxEntries) {\r
            super(maxEntries, 0.75f, true); // true = access-order\r
            this.maxEntries = maxEntries;\r
        }\r
\r
        @Override\r
        protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {\r
            return size() > maxEntries; // Evict eldest entry when limit is exceeded!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: STATIC COLLECTION LEAKS & LRU CACHES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BoundedLruCache<Integer, String> studentCache = new BoundedLruCache<>(3);\r
\r
        System.out.println(">>> 1. Adding 3 students to bounded LRU cache (Limit = 3):");\r
        studentCache.put(101, "Swadeep Paul");\r
        studentCache.put(102, "Tuhina Das");\r
        studentCache.put(103, "Abhronila Das");\r
        System.out.println("  - Cache contents: " + studentCache);\r
\r
        System.out.println("\\n>>> 2. Accessing student 101 (Promoting it to most-recently used):");\r
        studentCache.get(101);\r
\r
        System.out.println("\\n>>> 3. Inserting student 104 (Exceeds capacity -> Evicts eldest entry 102!):");\r
        studentCache.put(104, "Debangshu Mukherjee");\r
        System.out.println("  - Cache contents after eviction: " + studentCache);\r
        System.out.println("  - Notice student 102 was safely evicted! Zero memory leak! ✅");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 2: Static Collection Leaks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY STATIC COLLECTIONS LEAK:\r
   - Static fields are rooted in the loaded Class object in Metaspace (permanent GC Root).\r
   - Any object placed into a static Collection will NEVER be collected until explicitly removed.\r
\r
2. PRODUCTION REMEDIES:\r
   - Bounded Collections with LRU eviction ('LinkedHashMap.removeEldestEntry()').\r
   - 'WeakHashMap' for metadata caching (entries are collected when keys lose strong references).\r
   - Production caching libraries: Caffeine Cache, Guava Cache, Ehcache with TTL/TTI expiration.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"How does WeakHashMap help prevent memory leaks when used as a cache?",shortAnswer:"WeakHashMap stores its keys using WeakReferences. When a key object has no other strong references in the application, the GC reclaims the key, and WeakHashMap automatically purges the associated map entry.",explanation:"Ideal for associating metadata with objects without pinning them in memory.",hint:"Keys are WeakReferences and get collected when no strong references remain.",level:"Intermediate",codeExample:"Map<Student, Metadata> cache = new WeakHashMap<>();"},{question:"How can LinkedHashMap be configured to function as a bounded LRU cache in standard Java?",shortAnswer:"By instantiating LinkedHashMap with accessOrder = true and overriding the protected boolean removeEldestEntry(Map.Entry eldest) method to return true when size() exceeds the maximum allowed limit.",explanation:"Built-in standard library LRU cache mechanism.",hint:"Set accessOrder=true and override removeEldestEntry().",level:"Intermediate",codeExample:"protected boolean removeEldestEntry(Entry e) { return size() > max; }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Static Collection Leaks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Unbounded Maps & Eviction Policies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The #1 production leak: how static List and Map collections grow forever, and how to fix them using WeakHashMap, Caffeine, or LRU eviction."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"StaticCollectionLeaksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 010_006 Topic 2: Static Collection Leaks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic2_static_collection_leaks_note.txt"})}),e.jsx(a,{note:"Never use a bare static HashMap as a cache in production! Without an eviction policy or maximum size limit, it will grow forever until your server crashes with an OOM! Use WeakHashMap or Caffeine Cache! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 3: Unregistered Listeners & Callbacks - The Lapsed Listener Problem\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class UnregisteredListenersCallbacksDemo {\r
\r
    public interface StudentFeeListener {\r
        void onFeePaid(String studentName, double amount);\r
    }\r
\r
    // Long-lived event broadcaster (Singleton / Global Service):\r
    public static class AcademyEventBroadcaster {\r
        private final List<StudentFeeListener> listeners = new ArrayList<>();\r
\r
        public void registerListener(StudentFeeListener listener) {\r
            listeners.add(listener);\r
        }\r
\r
        public void unregisterListener(StudentFeeListener listener) {\r
            listeners.remove(listener); // Mandatory to prevent leak!\r
        }\r
    }\r
\r
    // Short-lived UI / Window component:\r
    public static class StudentEnrollmentDialog implements StudentFeeListener, AutoCloseable {\r
        private final String studentName;\r
        private final AcademyEventBroadcaster broadcaster;\r
\r
        public StudentEnrollmentDialog(String name, AcademyEventBroadcaster broadcaster) {\r
            this.studentName = name;\r
            this.broadcaster = broadcaster;\r
            // Registering listener:\r
            this.broadcaster.registerListener(this);\r
            System.out.println("   [DIALOG OPENED]: " + studentName + " (Listener Registered)");\r
        }\r
\r
        @Override\r
        public void onFeePaid(String name, double amount) {\r
            System.out.println("   --> Dialog updated for " + name + ": ₹" + amount);\r
        }\r
\r
        @Override\r
        public void close() {\r
            // FIX: Unregister listener on close!\r
            broadcaster.unregisterListener(this);\r
            System.out.println("   [DIALOG CLOSED]: " + studentName + " (Listener Unregistered ✅)");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: UNREGISTERED LISTENERS & CALLBACKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyEventBroadcaster globalBroadcaster = new AcademyEventBroadcaster();\r
\r
        // Using try-with-resources to guarantee listener unregistration:\r
        try (StudentEnrollmentDialog dialog = new StudentEnrollmentDialog("Swadeep Paul", globalBroadcaster)) {\r
            // Dialog actively in use\r
        } // AutoCloseable triggers dialog.close() -> Unregisters listener!\r
\r
        System.out.println("\\n>>> VERDICT: Zero Lapsed Listener Memory Leak!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 3: Unregistered Listeners & Callbacks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE LAPSED LISTENER PROBLEM:\r
   - A short-lived subscriber object registers as a listener to a long-lived publisher object.\r
   - The publisher retains a strong reference to the subscriber in its internal list.\r
   - Even if the application discards the subscriber, the publisher keeps the subscriber\r
     (and everything the subscriber references) alive indefinitely!\r
\r
2. DEFENSIVE PATTERNS:\r
   - Always implement 'AutoCloseable' and unregister in 'close()'.\r
   - Use 'WeakReference' lists in publisher implementations (EventBus / WeakListeners).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why does the 'Lapsed Listener Problem' cause memory leaks in Java GUI and event-driven architectures?",shortAnswer:"Because the long-lived event publisher holds a strong reference to the listener callback in its subscriber collection. If the subscriber window or component closes without unregistering, the publisher keeps the entire subscriber object tree pinned in memory.",explanation:"One of the most common causes of client-side and server-side memory leaks.",hint:"Long-lived publisher holds strong references to short-lived subscribers.",level:"Intermediate",codeExample:"publisher.register(subscriber); // Must call publisher.unregister(subscriber)!"},{question:"How can an event publisher be designed so that listeners are automatically garbage collected without manual unregistration?",shortAnswer:"By storing subscriber callbacks in a WeakReference collection or using a WeakListener wrapper, allowing subscribers to be garbage collected when they lose other strong references.",explanation:"Pioneered in UI frameworks like JavaFX and Swing.",hint:"Use WeakReference listeners in the publisher.",level:"Advanced",codeExample:"List<WeakReference<Listener>> listeners = new ArrayList<>();"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unregistered Listeners & Callbacks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The Lapsed Listener Problem"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Event broadcaster leaks: why registering a short-lived listener with a long-lived publisher keeps the entire subscriber object graph pinned in memory."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"UnregisteredListenersCallbacksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 010_006 Topic 3: Unregistered Listeners & Callbacks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic3_unregistered_listeners_callbacks_note.txt"})}),e.jsx(a,{note:"When you register a listener: publisher.addListener(this), the publisher now holds a strong reference to your object! If you forget publisher.removeListener(this) when closing, your entire object graph is leaked forever! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 4: Broken equals() & hashCode() in Hash Collections - Silent Memory Leaks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.HashSet;\r
import java.util.Objects;\r
import java.util.Set;\r
\r
public class BrokenEqualsHashCodeLeaksDemo {\r
\r
    // Mutable Key Class (Dangerous for Hash collections!):\r
    public static class MutableStudentKey {\r
        public int studentId;\r
        public String center;\r
\r
        public MutableStudentKey(int id, String center) {\r
            this.studentId = id;\r
            this.center = center;\r
        }\r
\r
        @Override\r
        public boolean equals(Object o) {\r
            if (this == o) return true;\r
            if (o == null || getClass() != o.getClass()) return false;\r
            MutableStudentKey that = (MutableStudentKey) o;\r
            return studentId == that.studentId && Objects.equals(center, that.center);\r
        }\r
\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(studentId, center);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: BROKEN HASH KEYS & MUTABLE LEAKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<MutableStudentKey> activeStudents = new HashSet<>();\r
\r
        MutableStudentKey key = new MutableStudentKey(101, "Barrackpore");\r
        activeStudents.add(key);\r
        System.out.println("1. Added Student Key 101 (Barrackpore). Set Size: " + activeStudents.size());\r
\r
        // DANGEROUS MUTATION: Mutating field changes the hashCode calculation!\r
        key.center = "Naihati Center"; // Hash code has now changed!\r
\r
        System.out.println("\\n>>> 2. ATTEMPTING TO REMOVE MUTATED KEY FROM SET:");\r
        boolean removed = activeStudents.remove(key);\r
        System.out.println("  - Did remove() succeed? : " + removed + " (FAILED! ❌)");\r
        System.out.println("  - Current Set Size      : " + activeStudents.size() + " (Item is TRAPPED in memory forever!)");\r
\r
        System.out.println("\\n>>> GOLDEN RULE:");\r
        System.out.println("  - ALWAYS make Map keys and Set elements IMMUTABLE (Use Java Records or 'final' fields)!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 4: Broken equals() & hashCode() Leaks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY MUTABLE HASH KEYS LEAK:\r
   - 'HashSet' / 'HashMap' calculates bucket index based on 'key.hashCode()' upon insertion.\r
   - If the key is mutated, its hash code changes.\r
   - When 'set.remove(key)' or 'set.contains(key)' is called later, the JVM searches the WRONG bucket,\r
     failing to find the entry and leaving it permanently trapped in memory!\r
\r
2. DEFENSIVE ARCHITECTURE:\r
   - Use Java 'record' types for composite keys (immutable by default).\r
   - Ensure all key fields are marked 'final'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"Why does mutating a field of an object already stored in a HashSet cause a memory leak?",shortAnswer:"Because the object was placed into a specific hash bucket based on its initial hashCode. Mutating its fields changes its hashCode, so subsequent remove() or clear() calls search a different hash bucket, leaving the original entry permanently stuck in the set.",explanation:"One of the most elusive memory leak bugs in Java collections.",hint:"HashCode changes after mutation, so remove() looks in the wrong bucket.",level:"Intermediate",codeExample:"key.field = 'newVal'; set.remove(key); // Returns false, remains in memory!"},{question:"What language construct in modern Java is recommended for creating map keys to prevent mutable key memory leaks?",shortAnswer:"Java Records (e.g. record StudentKey(int id, String dept) {}), because records are inherently immutable with automatic compiler-generated equals() and hashCode() implementations.",explanation:"Guarantees key immutability and correct hash contracts.",hint:"Java Records (immutable by design).",level:"Beginner",codeExample:"record StudentKey(int id, String campus) {}"}];function M(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Broken ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equals() & hashCode()"})," in Hash Collections"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Silent memory leaks: why mutable keys or missing hash codes cause duplicate entries to accumulate endlessly in HashMaps and HashSets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"BrokenEqualsHashCodeLeaksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 010_006 Topic 4: Broken equals/hashCode Leaks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic4_broken_equals_hashcode_leaks_note.txt"})}),e.jsx(a,{note:"If you put a mutable object into a HashSet and then modify its field, its hash code changes! You can never find it, remove it, or clear it! It becomes a ghost entry trapped in memory forever! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"}));export{j as T,O as a,N as b,T as c,w as d};
