import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 10: Old Generation - Tenured Promotion & MaxTenuringThreshold\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class OldGenTenuringThresholdsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: OLD GENERATION & TENURING PROMOTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. OBJECT PROMOTION LIFECYCLE (EDEN -> SURVIVOR -> OLD GEN):");\r
        System.out.println("  - New Object Born (Eden)       : Age = 0");\r
        System.out.println("  - Survives Minor GC #1 (S0)    : Age = 1");\r
        System.out.println("  - Survives Minor GC #2 (S1)    : Age = 2");\r
        System.out.println("  - ... Survives Minor GC #15    : Age = 15 (Max Age!)\\n");\r
\r
        System.out.println(">>> 2. PROMOTION TRIGGER:");\r
        System.out.println("  - Once an object's age exceeds '-XX:MaxTenuringThreshold=15':");\r
        System.out.println("  - The object is PROMOTED into the OLD / TENURED GENERATION!\\n");\r
\r
        System.out.println(">>> 3. PREMATURE PROMOTION & DIRECT OLD GEN ALLOCATION:");\r
        System.out.println("  - Large Objects: If an object exceeds '-XX:PretenureSizeThreshold', it bypasses Eden and goes straight to Old Gen!");\r
        System.out.println("  - Dynamic Tenuring: If a Survivor space is over 50% full (TargetSurvivorRatio), younger objects are promoted early!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 10: Old Gen & Tenuring Thresholds\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE OLD (TENURED) GENERATION:\r
   - Holds long-lived objects that have survived multiple Minor GC cycles (singletons, long-lived caches, active sessions).\r
   - Cleaned during Major GC or Full GC (which takes significantly longer than Minor GC).\r
\r
2. KEY PROMOTION FLAGS:\r
   - '-XX:MaxTenuringThreshold=<age>' : Maximum age before promotion (default 15, max 15 because object header age is 4 bits).\r
   - '-XX:PretenureSizeThreshold=<bytes>' : Allocates huge arrays/objects directly into Old Gen to avoid churning Eden.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why is the maximum possible value for -XX:MaxTenuringThreshold capped at 15 in the HotSpot JVM?",shortAnswer:"Because the JVM object header (Mark Word) allocates exactly 4 bits to store the object age counter. The maximum value that can be represented with 4 bits is (2^4 - 1) = 15.",explanation:"Fundamental binary constraint of the 64-bit Mark Word format.",hint:"The object age is stored in a 4-bit field in the Mark Word header.",level:"Advanced",codeExample:"4 bits → 0000 (0) to 1111 (15)"},{question:"What is Premature Promotion in the JVM Heap?",shortAnswer:"A situation where short-lived objects are promoted into the Old Generation before dying, usually because the Survivor spaces are too small to hold active survivors, increasing Old Gen GC pressure and pause times.",explanation:"Tuned by increasing Young Gen / Survivor space sizes.",hint:"Short-lived objects promoted to Old Gen due to undersized Survivor spaces.",level:"Intermediate",codeExample:"Premature Promotion → Excessive Full GC pauses"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Old Generation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Tenured Objects & Promotion Thresholds"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Promoting senior objects: how objects move from Survivor to Old Gen after reaching MaxTenuringThreshold, and premature promotion hazards."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"OldGenTenuringThresholdsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JVM Memory Areas FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 010_004 Topic 10: Old Gen & Tenuring Thresholds",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic10_old_gen_tenuring_thresholds_note.txt"})}),e.jsx(r,{note:"Every time an object survives a Minor GC, its age counter increases by 1! Once it reaches MaxTenuringThreshold (default 15), it is promoted to the Old Generation! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 11: Thread Local Allocation Buffer (TLAB) - Lock-Free Object Creation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class TlabThreadLocalAllocationBufferDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: TLAB (THREAD LOCAL ALLOCATION BUFFER) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CONCURRENCY ALLOCATION PROBLEM:");\r
        System.out.println("  - Without TLAB: Every thread allocating an object in Eden must synchronize on a global heap allocation pointer.");\r
        System.out.println("  - Result: Severe lock contention, CPU cache misses, and poor multi-threaded throughput!\\n");\r
\r
        System.out.println(">>> THE TLAB SOLUTION:");\r
        System.out.println("  1. The JVM assigns a dedicated, small region of Eden space (a TLAB) to each individual thread.");\r
        System.out.println("  2. When Thread A creates 'new Student()', it allocates exclusively from its private TLAB using a simple 'bump-the-pointer' assembly instruction.");\r
        System.out.println("  3. ZERO synchronization locks or atomic CAS operations are required!");\r
        System.out.println("  4. When Thread A's TLAB is exhausted, it synchronizes ONCE to request a new TLAB block from Eden.\\n");\r
\r
        System.out.println(">>> TLAB TUNING FLAGS:");\r
        System.out.println("  - Enabled by Default : -XX:+UseTLAB");\r
        System.out.println("  - Diagnostic Logging : -XX:+PrintTLAB (in debug builds)");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 11: TLAB (Thread Local Allocation Buffer)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS TLAB:\r
   - Thread Local Allocation Buffer: A small chunk of Eden memory assigned exclusively\r
     to a single thread for rapid, lock-free object allocation.\r
\r
2. BUMP-THE-POINTER TECHNIQUE:\r
   - Allocation simply increments a top-pointer: 'current_pointer += object_size'.\r
   - If 'current_pointer <= end_pointer', allocation succeeds in ~2 CPU cycles!\r
\r
3. RETRIEVAL & RESIZING:\r
   - TLABs are enabled by default ('-XX:+UseTLAB').\r
   - The JVM dynamically resizes each thread's TLAB based on its allocation rate.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"How does TLAB enable lock-free object allocation in multi-threaded Java applications?",shortAnswer:"By assigning each thread its own private slice of Eden memory, allowing threads to allocate objects concurrently using simple pointer bumping without acquiring global heap synchronization locks.",explanation:"Eliminates global lock contention during high-throughput allocation.",hint:"Allocates private Eden chunks per thread using lock-free pointer bumping.",level:"Intermediate",codeExample:"Thread A → TLAB A; Thread B → TLAB B (Concurrent & Lock-Free)"},{question:"What happens when an object is too large to fit into a thread's current TLAB?",shortAnswer:"The JVM either allocates a new TLAB for the thread or directly allocates the large object in the shared Eden/Old generation using an atomic CAS (Compare-And-Swap) operation.",explanation:"Controlled by the TLAB refill waste limit threshold.",hint:"Allocated in a new TLAB or directly on shared Eden/Old Gen.",level:"Advanced",codeExample:"Large object → Direct Eden/Old Gen allocation via CAS."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Local Allocation Buffer: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"TLAB Lock-Free Object Creation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extreme allocation performance: how each thread receives a private chunk of Eden space to allocate objects via pointer bump without synchronization locks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TlabThreadLocalAllocationBufferDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JVM Memory Areas FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_004 Topic 11: TLAB (Thread Local Allocation Buffer)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic11_tlab_thread_local_allocation_buffer_note.txt"})}),e.jsx(r,{note:"If 100 threads all allocated objects in Eden at the same time, they would fight over memory locks! TLAB gives each thread its own private slice of Eden so objects can be created lock-free in nanoseconds! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 12: Deep Dive into Thread Stack Frames - LVT, Operand Stack & Frame Data\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class ThreadStackFramesOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: THREAD STACK FRAMES DECONSTRUCTED - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 INTERNAL SECTIONS OF A JVM STACK FRAME:");\r
        System.out.println("  ┌─────────────────────────────────────────────────────────────┐");\r
        System.out.println("  │                      JVM STACK FRAME                        │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 1. LOCAL VARIABLE TABLE (LVT)                               │");\r
        System.out.println("  │    - Stores parameters (slot 0 = 'this') & local variables. │");\r
        System.out.println("  │    - 32-bit types use 1 slot; 64-bit (long/double) use 2.   │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 2. OPERAND STACK (LIFO Evaluation Workspace)                │");\r
        System.out.println("  │    - Pushes operands, performs arithmetic (iadd), pops.     │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 3. FRAME DATA                                               │");\r
        System.out.println("  │    - Runtime Constant Pool reference (#index).              │");\r
        System.out.println("  │    - Normal method return completion info.                  │");\r
        System.out.println("  │    - Exception dispatch handler table.                      │");\r
        System.out.println("  └─────────────────────────────────────────────────────────────┘");\r
\r
        // Executing arithmetic to demonstrate stack frame evaluation:\r
        int result = calculateCourseFee(4000, 500);\r
        System.out.println("\\n>>> Method execution completed with result: ₹" + result);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static int calculateCourseFee(int baseFee, int labFee) {\r
        // LVT: Slot 0 = baseFee, Slot 1 = labFee, Slot 2 = total\r
        // Operand Stack: iload_0 (4000) -> iload_1 (500) -> iadd (4500) -> istore_2\r
        int total = baseFee + labFee;\r
        return total;\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 12: Thread Stack Frames Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A STACK FRAME:\r
   - A data structure created and allocated on the Java Thread Stack for every method invocation.\r
   - Size of LVT and maximum Operand Stack depth are computed at compile time by 'javac'.\r
\r
2. THE 3 FRAME COMPONENTS:\r
   1. Local Variable Table (LVT) : Stores method arguments and local variables.\r
   2. Operand Stack              : LIFO workspace where opcodes push and pop operands.\r
   3. Frame Data                 : Dynamic constant pool linking, return address, exception table.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"When is the memory size and maximum operand stack depth of a JVM Stack Frame determined?",shortAnswer:"At compile time by javac. The compiler calculates the exact number of local variable slots (max_locals) and the maximum operand stack depth (max_stack) and encodes them directly into the method's bytecode Code attribute.",explanation:"Zero dynamic resizing of individual stack frames occurs at runtime.",hint:"Determined at compile time by javac and stored in the Code attribute.",level:"Intermediate",codeExample:"Code attribute: stack=2, locals=3, args_size=2"},{question:"What is stored in Slot 0 of the Local Variable Table for non-static instance methods?",shortAnswer:"The 'this' reference pointing to the current object instance. For static methods, Slot 0 stores the first method parameter instead.",explanation:"Explains why static methods have no access to 'this'.",hint:"The 'this' reference to the current heap instance.",level:"Beginner",codeExample:"Instance method: Slot 0 = this; Static method: Slot 0 = first arg"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Stack Frames: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LVT, Operand Stack & Frame Data"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissecting a Stack Frame: the 3 internal components that execute every Java method invocation with zero Garbage Collection overhead."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ThreadStackFramesOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JVM Memory Areas FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_004 Topic 12: Thread Stack Frames Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic12_thread_stack_frames_overview_note.txt"})}),e.jsx(r,{note:"Every Stack Frame consists of 3 distinct sections: 1) Local Variable Table (stores method parameters and local vars), 2) Operand Stack (push/pop workspace for arithmetic), and 3) Frame Data (return addresses and constant pool pointers)! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 13: Local Variable Table (LVT) - Slot Indexing & Slot Reuse\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class LocalVariableTableLvtDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: LOCAL VARIABLE TABLE (LVT) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        LocalVariableTableLvtDemo demo = new LocalVariableTableLvtDemo();\r
        demo.demonstrateSlots("Swadeep Paul", 101, 94.5);\r
\r
        System.out.println("\\n>>> LVT SLOT REUSE MECHANISM:");\r
        System.out.println("  - When a block '{ int temp = 10; }' ends, slot allocated to 'temp' is freed.");\r
        System.out.println("  - Subsequent local variables in the same method reuse the exact same slot index!");\r
        System.out.println("  - Saves stack frame memory consumption!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    // Inspecting Slot Layout:\r
    // Slot 0: this (instance reference)\r
    // Slot 1: studentName (Object reference - 1 slot)\r
    // Slot 2: studentId (int - 1 slot)\r
    // Slot 3 & 4: score (double - 64-bit takes 2 slots!)\r
    public void demonstrateSlots(String studentName, int studentId, double score) {\r
        System.out.println(">>> 1. LVT SLOTS ALLOCATED FOR THIS METHOD:");\r
        System.out.println("  - Slot 0 : 'this' instance pointer (" + this.getClass().getSimpleName() + ")");\r
        System.out.println("  - Slot 1 : studentName = '" + studentName + "'");\r
        System.out.println("  - Slot 2 : studentId   = " + studentId);\r
        System.out.println("  - Slot 3/4: score      = " + score + " (64-bit double occupies 2 slots)");\r
\r
        {\r
            // Block scoped variable:\r
            int tempTax = 500;\r
            System.out.println("  - Slot 5 : tempTax = " + tempTax + " (In active block scope)");\r
        } // tempTax goes out of scope here!\r
\r
        // Slot 5 is REUSED by discountCode:\r
        int discountCode = 9942;\r
        System.out.println("  - Slot 5 [REUSED] : discountCode = " + discountCode);\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 13: Local Variable Table (LVT)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LVT SLOT ALLOCATION RULES:\r
   - Slot unit: 32-bit word.\r
   - Types using 1 Slot: 'boolean', 'byte', 'char', 'short', 'int', 'float', Reference pointers.\r
   - Types using 2 Slots: 'long', 'double' (64-bit quantities).\r
\r
2. SLOT REUSE (Memory Optimization):\r
   - 'javac' assigns slot indices using lifetime analysis.\r
   - If variable A's scope finishes before variable B is declared, B reuses A's slot index.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"How many slots in the Local Variable Table are occupied by a 64-bit long or double primitive?",shortAnswer:"Two consecutive 32-bit slots (e.g. slot n and slot n+1).",explanation:"All 64-bit primitive types occupy two slot positions in the LVT.",hint:"Two consecutive slots.",level:"Beginner",codeExample:"double d = 4.5; // Takes 2 LVT slots"},{question:"How does javac optimize Local Variable Table size using slot reuse?",shortAnswer:"When a local variable goes out of scope (e.g. at the end of a block {...}), its slot index is made available and reused by subsequent local variables declared later in the same method.",explanation:"Reduces total stack frame memory footprint.",hint:"Reuses slot indices when previous variables exit their scope blocks.",level:"Intermediate",codeExample:"{ int a = 1; } int b = 2; // b reuses slot of a"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Local Variable Table: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Slot Indexing & Variable Scopes"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Inside the Stack Frame: how method arguments and local variables occupy 32-bit slots, slot reuse for out-of-scope variables, and 64-bit long/double slots."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"LocalVariableTableLvtDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JVM Memory Areas FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 010_004 Topic 13: Local Variable Table (LVT)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic13_local_variable_table_lvt_note.txt"})}),e.jsx(r,{note:"The Local Variable Table is an array of 32-bit slots! Primitive types like int and references take 1 slot, while long and double take 2 consecutive slots! And when a variable goes out of its curly-brace scope, javac reuses that slot! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 14: The Operand Stack - Bytecode Arithmetic & LIFO Evaluation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class OperandStackEvaluationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: THE OPERAND STACK - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> TRACING BYTECODE EVALUATION FOR: 'int result = addAndMultiply(10, 20);'");\r
        System.out.println("  Bytecode Sequence:");\r
        System.out.println("  1. bipush 10        -> [Operand Stack: 10]");\r
        System.out.println("  2. bipush 20        -> [Operand Stack: 10, 20]");\r
        System.out.println("  3. iadd             -> Pops 10 and 20, adds them -> [Operand Stack: 30]");\r
        System.out.println("  4. iconst_2         -> [Operand Stack: 30, 2]");\r
        System.out.println("  5. imul             -> Pops 30 and 2, multiplies -> [Operand Stack: 60]");\r
        System.out.println("  6. istore_1         -> Pops 60 and stores into LVT Slot 1 (result)!\\n");\r
\r
        int calculated = addAndMultiply(10, 20);\r
        System.out.println(">>> Verified Java Output: " + calculated);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static int addAndMultiply(int a, int b) {\r
        return (a + b) * 2;\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 14: The Operand Stack\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE OPERAND STACK:\r
   - A Last-In-First-Out (LIFO) stack of 32-bit words inside each Stack Frame.\r
   - Used by the Execution Engine as a scratchpad for arithmetic, logic operations,\r
     and staging method arguments before invoking methods.\r
\r
2. STACK-BASED VS REGISTER-BASED ARCHITECTURE:\r
   - Java uses a Stack-Based virtual machine model (portable, simple bytecode instruction set).\r
   - Android Dalvik/ART uses a Register-Based model (fewer total instructions, tailored for mobile ARM CPUs).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why did James Gosling and the Java team design the JVM as a stack-based architecture rather than register-based?",shortAnswer:"For hardware independence and portability. Different physical CPUs have varying numbers of physical registers (e.g. x86 vs ARM vs SPARC). A stack-based virtual machine is trivial to implement on any CPU architecture without register allocation complexity.",explanation:"Fundamental design philosophy behind 'Write Once, Run Anywhere'.",hint:"Ensures hardware portability across CPUs with different register architectures.",level:"Intermediate",codeExample:"Stack-based VM is 100% portable across all CPU architectures."},{question:"How does the 'iadd' bytecode instruction operate on the Operand Stack?",shortAnswer:"It pops the top two 32-bit integers from the Operand Stack, calculates their sum, and pushes the integer result back onto the top of the Operand Stack.",explanation:"Standard binary arithmetic operation in the JVM instruction set.",hint:"Pops top two integers, adds them, and pushes the sum.",level:"Beginner",codeExample:"iload_1 → iload_2 → iadd → istore_3"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Operand Stack: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Bytecode Arithmetic & Evaluation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"LIFO evaluation engine: how JVM opcodes (iload, istore, iadd, invokevirtual) push, pop, and calculate values on the Operand Stack."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:A,title:"OperandStackEvaluationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JVM Memory Areas FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 010_004 Topic 14: The Operand Stack",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic14_operand_stack_evaluation_note.txt"})}),e.jsx(r,{note:"The JVM is a Stack-Based Virtual Machine, not register-based! All calculations like 10 + 20 push 10 and 20 onto the Operand Stack, execute iadd to pop and add them, and push 30 back! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{j as T,L as a,N as b,C as c,R as d};
