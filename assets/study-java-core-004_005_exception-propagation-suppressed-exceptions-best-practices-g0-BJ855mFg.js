import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 0: Exception Propagation: How Unhandled Errors Bubble Up the Call Stack\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ExceptionPropagationBubblingDemo {\r
\r
    // Method Level 3 (Deepest in call stack):\r
    public static void methodLevel3_LowLevelIO() {\r
        System.out.println("    [LEVEL 3] Reached deepest method. Triggering ArithmeticException (100 / 0)...");\r
        int fault = 100 / 0; // Unhandled here! Bubbles up to Level 2!\r
        System.out.println("    [LEVEL 3] This line will NEVER execute!");\r
    }\r
\r
    // Method Level 2 (Intermediate layer):\r
    public static void methodLevel2_BusinessService() {\r
        System.out.println("  [LEVEL 2] Invoking Level 3...");\r
        methodLevel3_LowLevelIO(); // Unhandled here! Bubbles up to Level 1!\r
        System.out.println("  [LEVEL 2] This line will NEVER execute!");\r
    }\r
\r
    // Method Level 1 (Top application layer with try-catch):\r
    public static void methodLevel1_Controller() {\r
        System.out.println("[LEVEL 1] Controller initiating request...");\r
        try {\r
            methodLevel2_BusinessService();\r
        } catch (ArithmeticException e) {\r
            System.out.println("[LEVEL 1 CATCH] Intercepted propagated error: " + e.getMessage());\r
        }\r
        System.out.println("[LEVEL 1] Controller completed gracefully.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: EXCEPTION PROPAGATION BUBBLING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Tracing Call Stack Propagation (Level 3 -> Level 2 -> Level 1):");\r
        methodLevel1_Controller();\r
\r
        System.out.println("\\n>>> HOW PROPAGATION WORKS:");\r
        System.out.println("  1. When an exception occurs in Level 3, the JVM looks for a local try-catch.");\r
        System.out.println("  2. Finding none, Level 3 stack frame is popped, and the error bubbles to Level 2.");\r
        System.out.println("  3. Finding none in Level 2, it bubbles to Level 1, where the catch block intercepts it!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 0: Exception Propagation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXCEPTION PROPAGATION:\r
   - Starts at the failing line in method N.\r
   - Searches local try-catch; if absent, method terminates immediately.\r
   - Bubbles up to caller method (N-1).\r
   - Repeats until caught or JVM Default Exception Handler terminates the thread.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is 'Exception Propagation' in Java and what happens to the method call stack during propagation?",shortAnswer:"When an exception occurs inside a method that lacks a matching 'catch' block, the JVM immediately drops (unwinds) the current method stack frame and passes (bubbles) the active exception object up to the calling method. This process repeats up the call stack until an enclosing catch block is found or the main thread terminates.",explanation:"Allows low-level errors to be handled centrally at higher architectural layers.",hint:"Unhandled exceptions bubble up the call stack, popping stack frames until caught.",level:"Beginner",codeExample:"// Level3 (fails) → Level2 (propagates) → Level1 (catches)"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Stack Bubbling"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Exception Propagation: How Unhandled Errors Bubble Up the Call Stack"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace call-stack error ascension: understanding how runtime exceptions bubble from deep data access layers up through business services to top-level controllers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ExceptionPropagationBubblingDemo.java",highlightLines:[7,10,11,16,17,23,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Propagation FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 004_005 Topic 0: Exception Propagation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic0_exception_propagation_note.txt"})}),e.jsx(r,{note:"Think of exception propagation like passing a hot potato! If Method 3 can't hold it, it throws it to Method 2, which throws it to Method 1! If nobody catches it, the main thread drops it and crashes! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 1: Stack Unwinding: Automatic Stack Frame Teardown & Finally Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class StackUnwindingLifecycleDemo {\r
\r
    public static void depthThree() {\r
        try {\r
            System.out.println("      [DEPTH 3] Allocated frame. Triggering failure...");\r
            throw new RuntimeException("Database timeout in Barrackpore terminal!");\r
        } finally {\r
            System.out.println("      [DEPTH 3 FINALLY] Stack frame 3 unwinding cleanup complete.");\r
        }\r
    }\r
\r
    public static void depthTwo() {\r
        try {\r
            System.out.println("    [DEPTH 2] Allocated frame. Calling depthThree...");\r
            depthThree();\r
        } finally {\r
            System.out.println("    [DEPTH 2 FINALLY] Stack frame 2 unwinding cleanup complete.");\r
        }\r
    }\r
\r
    public static void depthOne() {\r
        try {\r
            System.out.println("  [DEPTH 1] Allocated frame. Calling depthTwo...");\r
            depthTwo();\r
        } catch (RuntimeException e) {\r
            System.out.println("  [DEPTH 1 CATCH] Intercepted after all inner frames unwound: " + e.getMessage());\r
        } finally {\r
            System.out.println("  [DEPTH 1 FINALLY] Stack frame 1 cleanup complete.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: STACK UNWINDING LIFECYCLE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Initiating Multi-Level Stack Unwinding Trace:");\r
        depthOne();\r
\r
        System.out.println("\\n>>> THE STACK UNWINDING GUARANTEE:");\r
        System.out.println("  Even as each intermediate stack frame is violently dismantled,");\r
        System.out.println("  every method's 'finally' block is GUARANTEED to execute before its frame is discarded!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 1: Stack Unwinding\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STACK UNWINDING PROCESS:\r
   - Call stack allocates frames on invocation (Push).\r
   - Exception triggers rapid frame deallocation (Pop / Unwind).\r
   - Invariant: 'finally' block in every frame runs before frame destruction.\r
   - Preserves memory and lock safety.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is 'Stack Unwinding' and how does the JVM handle 'finally' blocks during the unwinding process?",shortAnswer:"'Stack Unwinding' is the process where the JVM pops stack frames off the thread call stack one by one during exception propagation. As each stack frame is dismantled, the JVM guarantees that any enclosing 'finally' block in that frame is executed before the frame is discarded.",explanation:"Guarantees resource integrity across all intermediate method layers.",hint:"The JVM pops stack frames one by one, executing each frame's finally block during teardown.",level:"Intermediate",codeExample:"// Frame3 (finally runs) → Frame2 (finally runs) → Frame1 (catch runs)"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Frame Dismantling"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Stack Unwinding: Automatic Stack Frame Teardown & Finally Guarantees"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Observe JVM call-stack mechanics: tracing how the JVM systematically deconstructs active stack frames and guarantees finally execution across all unwound layers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StackUnwindingLifecycleDemo.java",highlightLines:[7,10,11,13,17,18,20,24,25,27,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stack Unwinding FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 004_005 Topic 1: Stack Unwinding",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic1_stack_unwinding_note.txt"})}),e.jsx(r,{note:"Notice in the demo how Depth 3 finally runs, then Depth 2 finally runs, and then Depth 1 catch runs! Even during catastrophic unwinding, Java never forgets a single finally block! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 2: The JVM Default Exception Handler & Thread.UncaughtExceptionHandler\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class DefaultUncaughtExceptionHandlerDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: JVM DEFAULT EXCEPTION HANDLER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Setting a Custom Global UncaughtExceptionHandler for the current thread:\r
        Thread.currentThread().setUncaughtExceptionHandler((thread, throwable) -> {\r
            System.out.println(">>> [GLOBAL UNCAUGHT HANDLER HOOK ACTIVATED]");\r
            System.out.println("  Terminating Thread : " + thread.getName() + " (ID: " + thread.getId() + ")");\r
            System.out.println("  Exception Class    : " + throwable.getClass().getName());\r
            System.out.println("  Exception Message  : " + throwable.getMessage());\r
            System.out.println("  [ALERT] Dispatched critical telemetry alert to Barrackpore DevOps dashboard!");\r
        });\r
\r
        System.out.println(">>> 1. Thread UncaughtExceptionHandler is configured.");\r
        System.out.println(">>> 2. What happens when an exception reaches the bottom of main() unhandled?");\r
        System.out.println("  - The JVM invokes the thread's UncaughtExceptionHandler.");\r
        System.out.println("  - By default, it prints the stack trace to System.err and kills the thread.");\r
        System.out.println("  - If all non-daemon user threads die, the entire JVM process exits!");\r
\r
        System.out.println("\\n>>> 3. Triggering simulated unhandled crash:");\r
        throw new IllegalStateException("Simulated fatal uncaught crash in Barrackpore main thread!");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 2: Default Exception Handler\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNCAUGHT EXCEPTION LIFECYCLE:\r
   - Unhandled in main() → Invokes 'Thread.UncaughtExceptionHandler'.\r
   - Default action: Prints stack trace to System.err & halts thread.\r
   - Enterprise hook: 'Thread.setDefaultUncaughtExceptionHandler(...)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What happens when an exception propagates all the way out of the 'main()' method without being caught?",shortAnswer:"The JVM invokes the thread's 'UncaughtExceptionHandler' (or the JVM's default handler). By default, it prints the complete stack trace to 'System.err' and terminates the offending thread. If the terminated thread was the last running non-daemon thread, the entire JVM process exits.",explanation:"Enterprise systems install global UncaughtExceptionHandlers to log crashes to APM systems before exit.",hint:"JVM invokes UncaughtExceptionHandler, prints stack trace, and terminates the thread.",level:"Intermediate",codeExample:'Thread.setDefaultUncaughtExceptionHandler((t, e) → log.error("Crash in: " + t, e));'}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"JVM Death Hook"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The JVM Default Exception Handler & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"UncaughtExceptionHandler"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master global crash safety: configuring thread-level ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"UncaughtExceptionHandler"})," hooks to capture fatal uncaught crashes and alert monitoring telemetry."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"DefaultUncaughtExceptionHandlerDemo.java",highlightLines:[7,14,15,16,17,18,19,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Default Handler FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 004_005 Topic 2: Default Exception Handler",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic2_default_exception_handler_note.txt"})}),e.jsx(r,{note:"In production Android apps and Spring servers, you always configure a default UncaughtExceptionHandler to send crash reports to Crashlytics or Sentry before the app dies! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 3: Reading & Deciphering Java Stack Traces: Root Causes, Files & Line Numbers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class DecipheringStackTracesDemo {\r
\r
    public static void computeStudentRank(String scoreString) {\r
        parseAndRank(scoreString); // Line 12\r
    }\r
\r
    public static void parseAndRank(String scoreString) {\r
        int val = Integer.parseInt(scoreString); // Line 16 (Throws NumberFormatException)\r
        System.out.println("  Rank score calculated: " + val);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: DECIPHERING JAVA STACK TRACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        try {\r
            computeStudentRank("Invalid_Grade_A");\r
        } catch (NumberFormatException e) {\r
            System.out.println(">>> 1. RAW STACK TRACE OUTPUT:");\r
            e.printStackTrace(System.out);\r
\r
            System.out.println("\\n>>> 2. HOW TO READ A JAVA STACK TRACE IN 3 STEPS:");\r
            System.out.println("  Step 1 (Top Line): Identifies the Exception Class and Message ('NumberFormatException: For input string...')");\r
            System.out.println("  Step 2 (First 'at' line in your package): The exact line where the exception exploded (Line 16 in parseAndRank).");\r
            System.out.println("  Step 3 (Subsequent 'at' lines downward): The historical chain of caller methods leading up to the crash.");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 3: Deciphering Stack Traces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STACK TRACE ANATOMY:\r
   - Line 1: 'ExceptionType: Error Message'.\r
   - 'at ClassName.methodName(FileName.java:LineNumber)'.\r
   - Read from the top down to find your own code's line number.\r
   - 'Caused by:' sections at the bottom indicate root causes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How do you systematically read and debug a Java stack trace from top to bottom?",shortAnswer:"1. Read the very top line: Identifies the exception type (e.g. NullPointerException) and descriptive error message. 2. Look at the FIRST 'at ...' line containing your application's package name: Identifies the exact file name and line number where the error was thrown. 3. Read downwards: Traces the chain of method calls leading up to that failure.",explanation:"Mastery of stack trace reading is the single most important practical debugging skill in Java.",hint:"Top line is error type/message; first application line is the exact crash point; lines below trace callers.",level:"Beginner",codeExample:"// Exception in thread 'main' java.lang.NPE: msg\\n// at com.app.Service.run(Service.java:42)"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Diagnostic Forensics"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Reading & Deciphering Java Stack Traces: Root Causes, Files & Line Numbers"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the forensic art of stack trace analysis: reading exception messages, locating exact line numbers, and navigating caller ancestry chains."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"DecipheringStackTracesDemo.java",highlightLines:[7,11,12,15,16,25,26,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stack Trace FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 004_005 Topic 3: Stack Trace Forensics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic3_stack_trace_forensics_note.txt"})}),e.jsx(r,{note:"Don't panic when you see a 50-line red stack trace in your console! Scroll up to the very first line that contains your own package name and click on the line number in blue! That is where your bug is! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 4: Exception Chaining / Wrapping: Translating Technical Failures into Domain Semantics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.sql.SQLException;\r
\r
public class ExceptionChainingAndWrappingDemo {\r
\r
    // Domain exception:\r
    public static class StudentEnrollmentPersistenceException extends RuntimeException {\r
        public StudentEnrollmentPersistenceException(String message, Throwable cause) {\r
            super(message, cause); // Forwarding cause establishes the chain!\r
        }\r
    }\r
\r
    public static void persistStudentRecordToDatabase(String studentName) {\r
        try {\r
            // Simulating low-level database failure:\r
            throw new SQLException("Deadlock detected on Barrackpore student table!");\r
        } catch (SQLException rawSqlEx) {\r
            // EXCEPTION CHAINING: Wrap low-level SQL error into high-level business domain exception:\r
            throw new StudentEnrollmentPersistenceException(\r
                    "Failed to enroll student '" + studentName + "' due to database failure",\r
                    rawSqlEx\r
            );\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: EXCEPTION CHAINING & WRAPPING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        try {\r
            persistStudentRecordToDatabase("Tuhina Das");\r
        } catch (StudentEnrollmentPersistenceException domainEx) {\r
            System.out.println(">>> 1. Intercepted High-Level Domain Exception:");\r
            System.out.println("  Domain Message : " + domainEx.getMessage());\r
\r
            System.out.println("\\n>>> 2. Inspecting Underlying Root Cause (domainEx.getCause()):");\r
            Throwable rootCause = domainEx.getCause();\r
            System.out.println("  Root Cause Class   : " + rootCause.getClass().getName());\r
            System.out.println("  Root Cause Message : " + rootCause.getMessage());\r
\r
            System.out.println("\\n>>> 3. Chained Stack Trace (Includes 'Caused by:' section):");\r
            domainEx.printStackTrace(System.out);\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 4: Exception Chaining\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXCEPTION CHAINING:\r
   - High-level layers should not leak 'SQLException'.\r
   - Wrap in domain exceptions: 'throw new DomainEx("msg", sqlEx);'.\r
   - Preserves root cause via 'getCause()'.\r
   - Renders 'Caused by: ...' in stack traces.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"What is 'Exception Chaining' (or Exception Wrapping) and why is it an essential architecture practice (Effective Java Item 73)?",shortAnswer:"Exception Chaining is the practice of catching a low-level implementation exception (like SQLException or IOException) and throwing a higher-level domain exception (like OrderPersistenceException) that wraps the original error as its 'cause'. It prevents implementation details from leaking into high-level APIs while preserving the complete root cause for debugging.",explanation:"Effective Java Item 73: Throw exceptions appropriate to the abstraction.",hint:"Translates low-level errors into high-level domain exceptions while keeping the root cause.",level:"Intermediate",codeExample:'throw new DomainException("Business failure", lowLevelEx);'}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Abstraction Protection"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Exception Chaining & Wrapping: Translating Technical Failures into Domain Semantics"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply Effective Java Item 73: encapsulating low-level database and network errors into expressive domain exceptions without losing root cause forensic histories."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"ExceptionChainingAndWrappingDemo.java",highlightLines:[7,10,11,12,19,20,21,22,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exception Chaining FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 004_005 Topic 4: Exception Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic4_exception_chaining_note.txt"})}),e.jsx(r,{note:"If your UI controller catches SQLException, your architecture is leaking database details! Catch the SQLException in the DAO layer and rethrow StudentPersistenceException with the SQL error as the cause! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{A as T,j as a,I as b,P as c,D as d};
