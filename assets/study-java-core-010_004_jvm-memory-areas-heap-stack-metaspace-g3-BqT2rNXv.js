import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as r,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 15: Frame Data - Constant Pool Resolution & Exception Dispatch Tables\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class FrameDataExceptionDispatchDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: FRAME DATA & EXCEPTION DISPATCH - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 RESPONSIBILITIES OF FRAME DATA IN A STACK FRAME:");\r
        System.out.println("  1. DYNAMIC LINKING REFERENCE : Pointer to the Runtime Constant Pool in Metaspace (#index resolution).");\r
        System.out.println("  2. NORMAL RETURN COMPLETION  : Restores previous frame's PC register and pushes return value to caller's operand stack.");\r
        System.out.println("  3. EXCEPTION DISPATCH TABLE  : Table mapping [start_pc, end_pc, handler_pc, catch_type] to handle try-catch blocks!\\n");\r
\r
        // Executing try-catch to demonstrate Exception Table handling:\r
        int result = safeFeeCalculation(4500, 0);\r
        System.out.println(">>> Safe Exception Recovery Result: ₹" + result);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static int safeFeeCalculation(int amount, int discountDivisor) {\r
        try {\r
            return amount / discountDivisor; // Throws ArithmeticException\r
        } catch (ArithmeticException ex) {\r
            System.out.println("   [EXCEPTION TABLE MATCHED]: Caught Division by Zero, fallback applied!");\r
            return amount; // Default fallback\r
        }\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 15: Frame Data & Exception Dispatch\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT RESIDES IN FRAME DATA:\r
   - Dynamic Linking Pointer: Points to the Runtime Constant Pool for resolving symbolic names.\r
   - Normal Return Completion: Restores caller stack frame and passes return value.\r
   - Exception Table: Stores ranges of bytecodes guarded by 'try-catch' blocks.\r
\r
2. EXCEPTION TABLE STRUCTURE IN BYTECODE:\r
   - 'from'    : Bytecode offset where try block starts.\r
   - 'to'      : Bytecode offset where try block ends.\r
   - 'target'  : Bytecode offset of the catch handler.\r
   - 'type'    : Class of exception caught (e.g. 'ArithmeticException').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"How does the JVM locate the appropriate catch block when an exception is thrown inside a method?",shortAnswer:"The JVM inspects the method's Exception Table stored in Frame Data, matching the current Program Counter (PC) register within the [from, to] bytecode offset range and comparing the thrown exception type against the catch type.",explanation:"If matched, PC jumps directly to the handler offset; if unmatched, the frame pops and the exception propagates.",hint:"Matches current PC against the [from, to] ranges in the Exception Table.",level:"Advanced",codeExample:"Exception table: from=0, to=4, target=7, type=java/lang/ArithmeticException"},{question:"What is the role of Dynamic Linking in the Frame Data section?",shortAnswer:"It holds a reference to the Runtime Constant Pool for the current class to translate symbolic method and field references into direct memory references at runtime.",explanation:"Enables late binding and polymorphism.",hint:"Points to the Runtime Constant Pool to resolve symbolic references.",level:"Intermediate",codeExample:"Translates symbolic #12 into direct vtable method address."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Frame Data: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Constant Pool Resolution & Exception Dispatch"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Completing the stack frame: runtime constant pool reference resolution, normal method return completion, and the exception dispatch handler table."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"FrameDataExceptionDispatchDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 010_004 Topic 15: Frame Data & Exception Dispatch",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic15_frame_data_exception_dispatch_note.txt"})}),e.jsx(n,{note:"When an exception is thrown, the JVM checks the Frame Data Exception Table! If a catch block matches, it jumps to that handler; if not, it pops the frame and passes the exception down to the caller! — Sukanta Hui"})]})}const y=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 16: Analyzing JVM Memory Errors - Diagnostic Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class AnalyzingMemoryErrorsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: ANALYZING JVM MEMORY ERRORS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 MAJOR JVM MEMORY ERRORS & ROOT CAUSE MATRIX:");\r
        System.out.println("  -----------------------------------------------------------------------------------------------");\r
        System.out.println("  MEMORY ERROR                    AFFECTED AREA     ROOT CAUSE                    COMMON FIX");\r
        System.out.println("  -----------------------------------------------------------------------------------------------");\r
        System.out.println("  OutOfMemoryError: Java heap     Heap Area         Memory Leak / Huge dataset    Analyze Heap Dump (.hprof), increase -Xmx");\r
        System.out.println("  OutOfMemoryError: Metaspace     Metaspace         ClassLoader leak / CGLIB      Set -XX:MaxMetaspaceSize, fix static refs");\r
        System.out.println("  StackOverflowError              JVM Thread Stack  Infinite recursion / Deep calls Fix recursion base case, tune -Xss");\r
        System.out.println("  OutOfMemoryError: GC overhead   Heap Area         98% time in GC, <2% reclaimed Optimize allocation, eliminate leaks");\r
        System.out.println("  OutOfMemoryError: unable native OS Native RAM     Exhausted OS thread limits    Tune OS ulimit -u, use Virtual Threads (Java 21)");\r
        System.out.println("  -----------------------------------------------------------------------------------------------\\n");\r
\r
        // 1. Simulating Controlled Recursion Depth vs Stack:\r
        System.out.println(">>> 1. TESTING RECURSION DEPTH ON STACK (StackOverflow Safety Check):");\r
        int safeDepth = calculateSafeRecursionDepth(100);\r
        System.out.println("  - Successfully executed recursion of depth 100 on thread stack! Result: " + safeDepth);\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 010_004 COMPLETE: JVM MEMORY MODEL & RUNTIME AREAS MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static int calculateSafeRecursionDepth(int n) {\r
        if (n <= 0) return 0;\r
        return 1 + calculateSafeRecursionDepth(n - 1);\r
    }\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 16: Analyzing Memory Errors Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JVM MEMORY ERROR TRIAGE GUIDE:\r
   1. 'java.lang.OutOfMemoryError: Java heap space'\r
      - Objects cannot be allocated on Heap despite Full GC.\r
      - Diagnostic Tool: Capture dump with '-XX:+HeapDumpOnOutOfMemoryError'.\r
   2. 'java.lang.OutOfMemoryError: Metaspace'\r
      - Native metadata limit reached due to classloader leakage.\r
      - Diagnostic Tool: 'jcmd <pid> GC.class_stats' / VisualVM.\r
   3. 'java.lang.StackOverflowError'\r
      - Thread stack frame capacity exceeded by recursive calls.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Which JVM flag automatically captures a heap dump file (.hprof) when an OutOfMemoryError occurs in production?",shortAnswer:"-XX:+HeapDumpOnOutOfMemoryError (combined with -XX:HeapDumpPath=/var/logs/dump.hprof) automatically generates a snapshot of all heap objects for post-mortem debugging in Eclipse MAT or VisualVM.",explanation:"Indispensable production diagnostic setting for enterprise JVM applications.",hint:"-XX:+HeapDumpOnOutOfMemoryError",level:"Beginner",codeExample:"java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/logs/dump.hprof -jar app.jar"},{question:"What causes 'java.lang.OutOfMemoryError: GC overhead limit exceeded'?",shortAnswer:"The JVM throws this error when the application spends more than 98% of its CPU time executing garbage collection but reclaims less than 2% of the heap, preventing the application from freezing in an endless GC loop.",explanation:"Early warning circuit breaker before hard heap exhaustion.",hint:"Spends >98% time in GC and reclaims <2% heap memory.",level:"Intermediate",codeExample:"Early detection circuit breaker against GC thrashing."}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Analyzing JVM Memory Errors: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Heap OOM vs Metaspace OOM vs StackOverflowError"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Diagnostic mastery: distinguishing Java heap space OutOfMemoryError, Metaspace OutOfMemoryError, and thread StackOverflowError with root cause fixes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"AnalyzingMemoryErrorsCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 010_004 Topic 16: Analyzing Memory Errors Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic16_analyzing_memory_errors_capstone_note.txt"})}),e.jsx(n,{note:"Congratulations on mastering Module 4 of Segment 10! You now understand the exact difference between Heap OOM, Metaspace OOM, and StackOverflowError! Next up: Garbage Collection Algorithms & Tuning (G1, ZGC)! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));export{y as T,E as a};
