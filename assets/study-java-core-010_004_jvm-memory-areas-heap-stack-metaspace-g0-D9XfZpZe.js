import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as r,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 0: The 5 Runtime Data Areas of the Java Virtual Machine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.MemoryMXBean;\r
import java.lang.management.MemoryUsage;\r
\r
public class FiveRuntimeDataAreasDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE 5 RUNTIME DATA AREAS OF THE JVM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        MemoryMXBean memoryBean = ManagementFactory.getMemoryMXBean();\r
        MemoryUsage heapUsage = memoryBean.getHeapMemoryUsage();\r
        MemoryUsage nonHeapUsage = memoryBean.getNonHeapMemoryUsage();\r
\r
        System.out.println(">>> 1. THREAD-SHARED RUNTIME DATA AREAS (GLOBAL ACROSS ALL THREADS):");\r
        System.out.println("  A. HEAP MEMORY (Objects & Arrays):");\r
        System.out.println("     - Initial Heap (Xms) : " + (heapUsage.getInit() / (1024 * 1024)) + " MB");\r
        System.out.println("     - Used Heap          : " + (heapUsage.getUsed() / (1024 * 1024)) + " MB");\r
        System.out.println("     - Max Heap (Xmx)     : " + (heapUsage.getMax() / (1024 * 1024)) + " MB");\r
        System.out.println("  B. METASPACE / METHOD AREA (Class metadata, bytecode, constant pool):");\r
        System.out.println("     - Used Metaspace     : " + (nonHeapUsage.getUsed() / (1024 * 1024)) + " MB\\n");\r
\r
        System.out.println(">>> 2. THREAD-PRIVATE RUNTIME DATA AREAS (CREATED PER THREAD):");\r
        System.out.println("  C. JVM THREAD STACK   : Stack frames for active method calls (Local variables, Operand stack).");\r
        System.out.println("  D. PC REGISTER        : Program Counter pointing to currently executing bytecode opcode.");\r
        System.out.println("  E. NATIVE METHOD STACK: C/C++ execution stack for JNI operations.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 0: The 5 Runtime Data Areas\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 5 RUNTIME DATA AREAS SPECIFICATION:\r
   -----------------------------------------------------------------------------\r
   AREA                  LIFECYCLE      THREAD VISIBILITY   STORES\r
   -----------------------------------------------------------------------------\r
   Heap Area             JVM Lifetime   Shared (All Threads) Objects, Instances, Arrays\r
   Method Area/Metaspace JVM Lifetime   Shared (All Threads) Class metadata, bytecodes, pools\r
   JVM Thread Stack      Thread Life    Private per Thread  Stack Frames, local variables\r
   PC Register           Thread Life    Private per Thread  Current bytecode instruction index\r
   Native Method Stack   Thread Life    Private per Thread  C/C++ native method frames (JNI)\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Which of the 5 JVM Runtime Data Areas are shared across all threads in the JVM process?",shortAnswer:"The Heap Area and the Method Area (Metaspace in Java 8+). All threads can concurrently access object instances on the Heap and class metadata in Metaspace.",explanation:"The remaining three (Stack, PC Register, Native Stack) are private to each thread.",hint:"Heap and Method Area (Metaspace).",level:"Beginner",codeExample:"Shared: Heap + Metaspace; Private: Stack + PC + Native Stack"},{question:"What is created on the JVM Thread Stack every time a method is invoked?",shortAnswer:"A new Stack Frame, which contains the Local Variable Table (LVT), Operand Stack, and Frame Data (constant pool references and return info).",explanation:"Popped from the stack when the method returns.",hint:"A Stack Frame containing Local Variables, Operand Stack, and Frame Data.",level:"Beginner",codeExample:"Method Call → Pushes Stack Frame; Return → Pops Stack Frame"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 5 Runtime Data Areas of the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"JVM Memory Model"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master map of JVM memory: thread-shared areas (Heap, Metaspace) vs thread-private areas (JVM Stack, PC Register, Native Stack)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"FiveRuntimeDataAreasDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 010_004 Topic 0: The 5 Runtime Data Areas",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic0_five_runtime_data_areas_note.txt"})}),e.jsx(n,{note:"JVM Memory is divided into 5 distinct areas! 2 are SHARED across all threads (Heap & Metaspace), and 3 are PRIVATE to every individual thread (Stack, PC Register, Native Stack)! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 1: Method Area & Metaspace - Shared Class Metadata Storage\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.MemoryPoolMXBean;\r
\r
public class MethodAreaMetaspaceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: METHOD AREA & METASPACE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INSPECTING RUNTIME METASPACE POOL METRICS:");\r
        for (MemoryPoolMXBean pool : ManagementFactory.getMemoryPoolMXBeans()) {\r
            if (pool.getName().toLowerCase().contains("metaspace")) {\r
                System.out.println("  - Pool Name    : " + pool.getName());\r
                System.out.println("  - Memory Type  : " + pool.getType() + " (Non-Heap / Native Memory)");\r
                System.out.println("  - Used Memory  : " + (pool.getUsage().getUsed() / (1024 * 1024)) + " MB");\r
                System.out.println("  - Committed    : " + (pool.getUsage().getCommitted() / (1024 * 1024)) + " MB");\r
            }\r
        }\r
\r
        System.out.println("\\n>>> WHAT RESIDES INSIDE METASPACE:");\r
        System.out.println("  1. Klass Metadata Structures (Method tables, vtables, itables).");\r
        System.out.println("  2. Runtime Constant Pool (Literal constants, method/field references).");\r
        System.out.println("  3. Method Bytecode Arrays & JIT compiled code pointers.");\r
        System.out.println("  4. Annotations metadata.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 1: Method Area & Metaspace\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE METHOD AREA:\r
   - A logical memory area defined in the JVM specification that stores per-class structures:\r
     * Runtime Constant Pool.\r
     * Field and method data.\r
     * Code for methods and constructors.\r
\r
2. METASPACE IMPLEMENTATION (Java 8+):\r
   - Allocated out of native memory (off-heap).\r
   - Dynamically expands to avoid artificial limits.\r
   - Guarded by '-XX:MaxMetaspaceSize'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Is Metaspace subject to Java Garbage Collection?",shortAnswer:"Yes. When a ClassLoader becomes unreachable and has zero live instances of its loaded classes on the heap, the JVM garbage collector reclaims the associated class metadata from Metaspace (Class Unloading).",explanation:"Crucial for application servers reloading web applications.",hint:"Yes, reclaimed during Full GC when ClassLoaders become dead.",level:"Intermediate",codeExample:"Dead ClassLoader → Metaspace metadata unloads during Full GC."},{question:"What JVM flag sets the upper limit on Metaspace memory to prevent memory exhaustion?",shortAnswer:"-XX:MaxMetaspaceSize=<size>, for example: -XX:MaxMetaspaceSize=512m.",explanation:"By default, Metaspace has no upper limit and can consume all available OS RAM.",hint:"-XX:MaxMetaspaceSize",level:"Beginner",codeExample:"java -XX:MaxMetaspaceSize=256m -jar app.jar"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Method Area & Metaspace: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Shared Off-Heap Class Metadata"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Storing the blueprint: runtime constant pool, field & method data, static variables, and constructor bytecode in native process memory."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MethodAreaMetaspaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_004 Topic 1: Method Area & Metaspace",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic1_method_area_metaspace_note.txt"})}),e.jsx(n,{note:"The Method Area is a logical concept in the JVM specification. In Java 8+, HotSpot implements it using Metaspace in native OS memory rather than the old JVM heap PermGen! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 2: The JVM Heap Area - Object Instances & Array Allocations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class JvmHeapAreaDemo {\r
\r
    public static class StudentRecord {\r
        private final int id;\r
        private final String name;\r
        private final double[] examMarks; // Array allocated on heap!\r
\r
        public StudentRecord(int id, String name, double[] examMarks) {\r
            this.id = id;\r
            this.name = name;\r
            this.examMarks = examMarks;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE JVM HEAP AREA - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Object instance and double array allocated directly on the Heap:\r
        StudentRecord student = new StudentRecord(101, "Swadeep Paul", new double[]{92.5, 88.0, 95.0});\r
\r
        System.out.println(">>> 1. ALLOCATION IN HEAP MEMORY:");\r
        System.out.println("  - 'student' reference variable : Resides on the JVM Thread STACK.");\r
        System.out.println("  - 'StudentRecord' instance     : Resides on the HEAP.");\r
        System.out.println("  - 'examMarks' double[] array   : Resides on the HEAP.\\n");\r
\r
        System.out.println(">>> 2. HEAP MEMORY FLAGS:");\r
        System.out.println("  - Initial Heap Size : -Xms (e.g. -Xms2g)");\r
        System.out.println("  - Maximum Heap Size : -Xmx (e.g. -Xmx4g)");\r
        System.out.println("  - Best Practice     : Set -Xms equal to -Xmx in production to avoid resizing pauses!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 2: The JVM Heap Area\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTERISTICS OF THE HEAP:\r
   - Created when the JVM starts up and shared among all active threads.\r
   - Stores all class instances, records, strings, and arrays.\r
   - Objects are NEVER explicitly freed by code; the Garbage Collector reclaims unreferenced objects.\r
\r
2. PRODUCTION TUNING FLAGS:\r
   - '-Xms<size>' : Sets initial heap size.\r
   - '-Xmx<size>' : Sets maximum heap size.\r
   - Production Tip: Setting '-Xms == -Xmx' eliminates runtime heap resizing pauses.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Where is the array object created by 'int[] arr = new int[500];' allocated in memory?",shortAnswer:"The array object itself is allocated on the JVM Heap Area. The reference variable 'arr' is stored in the Local Variable Table on the current Thread Stack.",explanation:"All arrays in Java are objects and live on the Heap.",hint:"The array object is on the Heap; the reference variable is on the Stack.",level:"Beginner",codeExample:"int[] arr = new int[500]; // Array object on Heap, arr on Stack"},{question:"Why is it an enterprise best practice to set -Xms equal to -Xmx on production servers?",shortAnswer:"To eliminate GC pauses and OS memory allocation overhead caused by dynamic heap resizing during application traffic spikes.",explanation:"Allocates the complete heap memory footprint upfront at startup.",hint:"Eliminates runtime heap expansion and contraction pauses.",level:"Intermediate",codeExample:"java -Xms4g -Xmx4g -jar production-app.jar"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The JVM Heap Area: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Object Instances & Array Allocation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The object playground: shared memory where all class instances and arrays are allocated, managed by Garbage Collection algorithms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"JvmHeapAreaDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 010_004 Topic 2: The JVM Heap Area",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic2_jvm_heap_area_note.txt"})}),e.jsx(n,{note:"Every time you write new Student() or new int[100], that object is allocated on the Heap! The Heap is the largest data area in the JVM and is managed entirely by the Garbage Collector! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),M=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 3: Java Thread Stack - Private Method Execution Frames\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class JavaThreadStackDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: JAVA THREAD STACK - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INITIATING METHOD CALL CHAIN (Pushing Stack Frames):");\r
        methodA("Swadeep Paul", 101);\r
\r
        System.out.println("\\n>>> STACK MEMORY PROPERTIES:");\r
        System.out.println("  1. Thread Isolation: Thread A cannot access Thread B's stack frame.");\r
        System.out.println("  2. Zero GC Cost    : Memory is automatically freed when the frame pops on method return.");\r
        System.out.println("  3. Size Tuning     : '-Xss' controls stack size per thread (default ~1MB).");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static void methodA(String studentName, int id) {\r
        System.out.println("   --> Entering methodA() [Stack Frame 1 Pushed]");\r
        int internalCalculatedScore = 95;\r
        methodB(studentName, internalCalculatedScore);\r
        System.out.println("   <-- Exiting methodA() [Stack Frame 1 Popped]");\r
    }\r
\r
    static void methodB(String studentName, int score) {\r
        System.out.println("      --> Entering methodB() [Stack Frame 2 Pushed]");\r
        System.out.println("      --> Student: " + studentName + " | Score: " + score + "%");\r
        System.out.println("      <-- Exiting methodB() [Stack Frame 2 Popped]");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 3: Java Thread Stack\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTERISTICS OF THE JVM THREAD STACK:\r
   - Created simultaneously when a Java Thread is created.\r
   - Holds Stack Frames. A frame is pushed when a method is called and popped when it returns.\r
   - Stores primitive local variables and object references.\r
\r
2. STACK CONFIGURATION:\r
   - '-Xss<size>' : Sets thread stack size (e.g. '-Xss512k' or '-Xss1m').\r
   - Deep recursive calls without base cases exhaust stack memory, triggering 'StackOverflowError'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"Can two threads share local variables located in their respective stack frames?",shortAnswer:"No! JVM Thread Stacks are strictly thread-private. A thread can never access or modify the stack frame or local variables of another thread, ensuring thread safety for local variables.",explanation:"Only Heap and Metaspace objects can be shared between threads.",hint:"No, stack frames are completely private to each individual thread.",level:"Beginner",codeExample:"Local variables are intrinsically thread-safe."},{question:"What error is thrown when a thread's method invocation depth exceeds the allocated stack size?",shortAnswer:"java.lang.StackOverflowError, a subclass of VirtualMachineError caused by infinite recursion or excessively deep method call chains.",explanation:"Tuned via the -Xss JVM flag.",hint:"StackOverflowError",level:"Beginner",codeExample:"void loop() { loop(); } // Throws StackOverflowError"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java Thread Stack: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Private Method Frames & Call Sequences"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The execution stack: how each thread receives its own private call stack, pushing stack frames on invocation and popping on return."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:M,title:"JavaThreadStackDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 010_004 Topic 3: Java Thread Stack",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic3_java_thread_stack_note.txt"})}),e.jsx(n,{note:"Every thread has its own private Stack! When methodA() calls methodB(), a new Stack Frame is pushed. When methodB() returns, its frame is popped and destroyed! No GC is involved on the stack! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 4: Program Counter (PC) Register - Bytecode Instruction Pointer\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class ProgramCounterPcRegisterDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PROGRAM COUNTER (PC) REGISTER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS THE PROGRAM COUNTER (PC) REGISTER:");\r
        System.out.println("  1. Each Java thread has its own private PC Register created when the thread starts.");\r
        System.out.println("  2. If the thread is executing a Java method, PC holds the offset/address of the current bytecode instruction.");\r
        System.out.println("  3. If executing a Native (C/C++) method, the PC Register value is 'undefined'.\\n");\r
\r
        System.out.println(">>> ROLE DURING THREAD CONTEXT SWITCHING:");\r
        System.out.println("  - When CPU switches from Thread 1 to Thread 2, Thread 1's PC is saved.");\r
        System.out.println("  - When Thread 1 resumes, the CPU reads its PC Register to continue execution at the exact instruction!\\n");\r
\r
        System.out.println(">>> UNIQUE JVM PROPERTY:");\r
        System.out.println("  - The PC Register is the ONLY memory area in the JVM specification that NEVER throws OutOfMemoryError!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 4: Program Counter (PC) Register\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT THE PC REGISTER DOES:\r
   - Stores the memory address / bytecode offset of the JVM instruction currently being executed\r
     by the thread.\r
   - Essential for context switching and CPU scheduling across multi-core architectures.\r
\r
2. KEY RULES:\r
   - One PC Register per Thread (Thread-Private).\r
   - Java Method: Contains address of current bytecode opcode.\r
   - Native Method: Contains 'Undefined'.\r
   - NEVER throws 'OutOfMemoryError'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is stored in a thread's PC Register when it is executing a native C/C++ method via JNI?",shortAnswer:"The value of the PC Register is 'Undefined' because native C/C++ instructions execute directly on the physical host CPU and are not managed by JVM bytecode offsets.",explanation:"Defined explicitly in the JVM Specification Section 2.5.1.",hint:"Undefined",level:"Intermediate",codeExample:"Executing Native C → PC Register is Undefined"},{question:"Which JVM memory area is the only one guaranteed by the specification never to throw an OutOfMemoryError?",shortAnswer:"The Program Counter (PC) Register. It has a fixed, minute size (just enough to hold an instruction pointer) and requires no dynamic heap/stack memory allocation.",explanation:"All other four areas can throw OutOfMemoryError or StackOverflowError.",hint:"The Program Counter (PC) Register.",level:"Beginner",codeExample:"PC Register never throws OutOfMemoryError."}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Program Counter (PC) Register: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Tracking Bytecode Instructions"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The thread conductor: how the hardware-like PC register points to the current bytecode offset and coordinates thread context switching."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"ProgramCounterPcRegisterDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 010_004 Topic 4: Program Counter (PC) Register",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic4_program_counter_pc_register_note.txt"})}),e.jsx(n,{note:"The PC Register is the smallest memory area in the JVM! Each thread has its own PC Register holding the address of the currently executing bytecode instruction! It never throws an OutOfMemoryError! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{k as T,j as a,N as b,P as c,H as d};
