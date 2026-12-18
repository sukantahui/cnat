import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 10: When Does 'finally' NOT Execute? System.exit(), Fatal VM Crashes & Power Loss\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class WhenFinallyDoesNotExecuteDemo {\r
\r
    public static void demonstrateSystemExit(boolean terminateVm) {\r
        System.out.println("  1. Entering TRY block...");\r
\r
        try {\r
            if (terminateVm) {\r
                System.out.println("  2. Invoking 'System.exit(0)' (Instructing OS to kill JVM process)...");\r
                // System.exit(0); // If uncommented, JVM halts immediately and FINALLY NEVER RUNS!\r
            } else {\r
                System.out.println("  2. Standard execution without JVM termination.");\r
            }\r
        } finally {\r
            System.out.println("  3. [FINALLY] Cleanup routine executed.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: WHEN 'finally' DOES NOT EXECUTE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 RARE SCENARIOS WHERE 'finally' WILL NEVER RUN:");\r
        System.out.println("  1. System.exit(status) or Runtime.getRuntime().halt() is called.");\r
        System.out.println("  2. Fatal JVM native crash (e.g. fatal segmentation fault in JNI C++ code).");\r
        System.out.println("  3. Physical server hardware power loss or SIGKILL (kill -9) from OS.");\r
        System.out.println("  4. An infinite loop / deadlock inside the try/catch block itself.");\r
\r
        System.out.println("\\n>>> Standard Execution Simulation:");\r
        demonstrateSystemExit(false);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 10: When finally Does NOT Execute\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FINALLY BYPASS SCENARIOS:\r
   - 'System.exit(0)' / 'Runtime.halt()'.\r
   - Fatal JVM native crash (JNI).\r
   - OS SIGKILL / Hardware power cut.\r
   - Infinite loop / deadlock in try block.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Under what specific conditions will a 'finally' block FAIL to execute in Java?",shortAnswer:"1. When 'System.exit(status)' or 'Runtime.getRuntime().halt()' terminates the JVM process. 2. During a catastrophic JVM crash (e.g. segmentation fault in native JNI code). 3. Physical hardware power outage or operating system 'kill -9' signal. 4. If the try block enters an infinite loop or permanent thread deadlock.",explanation:"Apart from these extreme operating-system-level terminations, finally ALWAYS executes.",hint:"System.exit(), fatal JVM native crashes, OS kill -9, or infinite deadlocks in try.",level:"Intermediate",codeExample:"// System.exit(0) immediately terminates the entire OS process, skipping finally"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"JVM Termination"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When Does ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"finally"})," NOT Execute? ",e.jsx("code",{className:"text-rose-400 font-mono",children:"System.exit()"})," & JVM Crashes"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the exact boundary limits of the JVM: identifying the 4 rare scenarios where finally blocks are bypassed by OS process termination and native crashes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"WhenFinallyDoesNotExecuteDemo.java",highlightLines:[7,10,14,15,18,19,26,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"When Finally Fails FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 004_002 Topic 10: When finally Does Not Execute",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic10_when_finally_fails_note.txt"})}),e.jsx(a,{note:"Remember: 'finally' is guaranteed to execute against all normal Java code and exceptions. The ONLY way it won't run is if you pull the plug on the JVM with System.exit() or a native OS kill! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 11: The 'return in finally' Anti-Pattern: Value Overriding & Exception Swallowing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ReturnInFinallyAntiPatternDemo {\r
\r
    // SEVERE ANTI-PATTERN: Returning inside 'finally' overrides try return:\r
    public static int badReturnOverride() {\r
        try {\r
            return 100; // Expected return\r
        } finally {\r
            return 999; // FATAL: Overrides and destroys the return value of 100!\r
        }\r
    }\r
\r
    // DISASTER ANTI-PATTERN: Returning inside 'finally' SILENTLY SWALLOWS EXCEPTIONS!\r
    public static void dangerousExceptionSwallowing() {\r
        try {\r
            throw new RuntimeException("CRITICAL DATABASE CORRUPTION AT BARRACKPORE HUB!");\r
        } finally {\r
            return; // FATAL: Silently suppresses and discards the thrown RuntimeException!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: THE 'return in finally' ANTI-PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Demonstrating Return Value Destruction:");\r
        int val = badReturnOverride();\r
        System.out.println("  Method returned: " + val + " (Expected 100, but finally returned 999!)");\r
\r
        System.out.println("\\n>>> 2. Demonstrating Silent Exception Swallowing:");\r
        System.out.println("  Calling method that throws RuntimeException...");\r
        dangerousExceptionSwallowing();\r
        System.out.println("  [SHOCKING] Method returned normally! The RuntimeException was completely LOST!");\r
\r
        System.out.println("\\n>>> GOLDEN RULE:");\r
        System.out.println("  NEVER EVER place a 'return', 'break', or 'throw' inside a 'finally' block!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 11: Return in finally Anti-Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE DANGER OF RETURN IN FINALLY:\r
   - Overrides return values from try and catch.\r
   - Silently swallows propagating exceptions.\r
   - Converts severe crashes into fake successful executions.\r
   - RULE: 'finally' must ONLY perform resource cleanup, never control flow.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is placing a 'return' statement inside a 'finally' block considered one of the most dangerous anti-patterns in Java?",shortAnswer:"1. It silently overwrites and destroys any return value computed in the 'try' or 'catch' blocks. 2. Even worse, if an uncaught exception is being thrown by the 'try' block, a 'return' in 'finally' SILENTLY SWALLOWS and discards the exception entirely as if nothing went wrong, hiding critical bugs.",explanation:"Modern static analysis tools (SonarQube, SpotBugs) flag this as a critical blocker severity violation.",hint:"Overwrites previous return values and silently swallows uncaught exceptions.",level:"Intermediate",codeExample:"// BAD: try { throw new Error(); } finally { return; } // Error is silently lost!"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Severe Anti-Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Returning Values from a ",e.jsx("code",{className:"text-rose-400 font-mono",children:"finally"})," Block is a Dangerous Anti-Pattern"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Diagnose catastrophic exception swallowing: discovering why ",e.jsx("code",{className:"text-rose-300 font-mono",children:"return"})," in finally overrides previous returns, suppresses runtime crashes, and hides production errors."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ReturnInFinallyAntiPatternDemo.java",highlightLines:[7,10,12,13,17,18,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Return in Finally FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_002 Topic 11: Return in finally Anti-Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic11_return_in_finally_note.txt"})}),e.jsx(a,{note:"Never put 'return' inside a finally block! It will silently delete any exception thrown in try! If your server had a database failure, a return in finally makes Java pretend everything succeeded! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 12: Nested try-catch Blocks & Multi-Tier Exception Handling Delegation (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class NestedTryCatchDelegationCapstoneDemo {\r
\r
    public static void executeTwoTierProcessing(String rawNumber, int divisor) {\r
        System.out.println("  [OUTER ENTRY] Starting outer financial calculation tier...");\r
\r
        // OUTER TRY BLOCK: Handles broad system-level lifecycle\r
        try {\r
            int baseAmount = 10000;\r
\r
            // INNER TRY BLOCK 1: Specialized in parsing numbers\r
            int parsedFactor = 1;\r
            try {\r
                System.out.println("    [INNER TIER 1] Parsing input string: '" + rawNumber + "'");\r
                parsedFactor = Integer.parseInt(rawNumber);\r
            } catch (NumberFormatException nfe) {\r
                System.out.println("    [INNER RECOVERY 1] Invalid number format! Defaulted factor to 1.");\r
                parsedFactor = 1;\r
            }\r
\r
            // INNER TRY BLOCK 2: Specialized in arithmetic division\r
            try {\r
                System.out.println("    [INNER TIER 2] Dividing base amount by: " + divisor);\r
                int share = baseAmount / divisor;\r
                System.out.println("    [INNER TIER 2 SUCCESS] Share per student: " + (share * parsedFactor) + " INR");\r
            } catch (ArithmeticException ae) {\r
                System.out.println("    [INNER RECOVERY 2] Cannot divide by zero divisor!");\r
                // Re-throwing to delegate to outer block:\r
                throw new IllegalStateException("Calculation aborted due to zero divisor", ae);\r
            }\r
\r
        } catch (IllegalStateException outerEx) {\r
            System.out.println("  [OUTER CATCH] Outer supervisor caught delegated error: " + outerEx.getMessage());\r
            System.out.println("  [OUTER ROOT CAUSE] " + outerEx.getCause());\r
        } finally {\r
            System.out.println("  [OUTER FINALLY] Multi-tier audit ledger closed.\\n");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: NESTED try-catch DELEGATION CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> RUN 1: Inner local recovery (Number parsed with fallback):");\r
        executeTwoTierProcessing("invalid_str", 5);\r
\r
        System.out.println(">>> RUN 2: Inner-to-outer delegation (Arithmetic error escalated):");\r
        executeTwoTierProcessing("2", 0);\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" MODULE 004_002 TRY, CATCH, FINALLY & FLOW CONTROL 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 12: Nested try-catch Delegation Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 004_002 SUMMARY:\r
   - 'try' guards critical code.\r
   - 'catch' intercepts specific errors; order: Subclass FIRST, Superclass LAST.\r
   - Multi-catch: 'catch (A | B ex)' with implicitly final parameter.\r
   - 'finally' guarantees resource cleanup under all branches.\r
   - 'finally' runs even on 'return', but NOT on 'System.exit(0)'.\r
   - NEVER return from a 'finally' block (swallows exceptions).\r
   - Nested try-catch blocks provide granular multi-tier error delegation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"When and why should an architect design Nested try-catch blocks in Java?",shortAnswer:"Nested try-catch blocks are used when an inner operation has a localized fallback (e.g. default value if parsing fails) that should NOT abort the larger surrounding transaction, OR when an inner block handles a low-level error and re-throws a wrapped domain exception to be handled by the outer supervisor.",explanation:"Provides granular error handling without aborting entire composite routines.",hint:"Allows fine-grained local recovery without aborting the larger surrounding task.",level:"Advanced",codeExample:"try { try { parse(); } catch(NFE e) { defaultVal(); } divide(); } catch(Ex e) {}"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Flow Control Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Nested ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"try-catch"})," Blocks & Multi-Tier Exception Delegation (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize flow control mastery: orchestrating multi-tiered nested error recovery, local fallbacks, and escalating failures to outer supervisor catch blocks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"NestedTryCatchDelegationCapstoneDemo.java",highlightLines:[7,12,17,18,20,21,26,27,30,31,35,36,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Nested Try-Catch FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 004_002 Topic 12: Nested try-catch Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic12_nested_try_catch_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 004_002! You have mastered try, multiple catch blocks, ordering rules, Java 7 multi-catch, guaranteed finally execution, return corner cases, and nested delegation! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"}));export{f as T,E as a,N as b};
