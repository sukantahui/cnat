import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 0: Structured Exception Handling vs Legacy Return-Code Checking\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class StructuredExceptionsVsReturnCodesDemo {\r
\r
    // ANTI-PATTERN: The C-style Return Code Error Checking:\r
    public static int withdrawLegacy(int currentBalance, int amount) {\r
        if (amount <= 0) return -1; // Error code -1: Invalid amount\r
        if (amount > currentBalance) return -2; // Error code -2: Insufficient funds\r
        return currentBalance - amount; // Success: returns new balance (What if balance happens to be -1?)\r
    }\r
\r
    // BEST PRACTICE: Structured Java Exception Handling:\r
    public static int withdrawStructured(int currentBalance, int amount) {\r
        if (amount <= 0) {\r
            throw new IllegalArgumentException("Withdrawal amount must be positive! Received: " + amount);\r
        }\r
        if (amount > currentBalance) {\r
            throw new IllegalStateException("Insufficient funds! Balance: " + currentBalance + ", Requested: " + amount);\r
        }\r
        return currentBalance - amount;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: STRUCTURED EXCEPTION HANDLING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int balance = 5000;\r
\r
        System.out.println(">>> 1. Legacy Return-Code Pitfalls (Errors can be silently ignored by callers):");\r
        int res = withdrawLegacy(balance, 10000);\r
        if (res == -2) {\r
            System.out.println("  [LEGACY] Error detected manually via if-check: Insufficient funds.");\r
        }\r
\r
        System.out.println("\\n>>> 2. Modern Structured Exception Handling (Errors CANNOT be ignored):");\r
        try {\r
            withdrawStructured(balance, 10000);\r
        } catch (IllegalStateException e) {\r
            System.out.println("  [STRUCTURED CATCH] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> WHY STRUCTURED EXCEPTIONS WIN:");\r
        System.out.println("  1. Separation of Normal Business Logic from Error-Handling Code.");\r
        System.out.println("  2. Impossible to Silently Ignore: Unhandled errors bubble up and halt execution safely.");\r
        System.out.println("  3. Rich Diagnostic Context: Stack trace, error message, and exception type hierarchy.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 0: Structured Exception Handling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RETURN CODE FLAWS:\r
   - Callers can forget to check return codes.\r
   - Return value conflation (is -1 an error or a valid answer?).\r
   - Clutters business logic with nested if-else checks.\r
\r
2. STRUCTURED EXCEPTION ADVANTAGES:\r
   - Clean separation via try-catch.\r
   - Cannot be ignored.\r
   - Rich stack trace diagnostics.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why is structured exception handling in Java vastly superior to C-style return code error checking?",shortAnswer:"1. Separates regular business logic from error-handling paths. 2. Exceptions cannot be silently ignored by callers (they halt execution or propagate if unhandled). 3. Eliminates return-value ambiguities (e.g. distinguishing a real result of -1 from an error code of -1). 4. Carries full stack traces and contextual error messages.",explanation:"Standard foundation of all modern object-oriented software engineering.",hint:"Separates business logic, prevents silent error ignoring, and provides stack traces.",level:"Beginner",codeExample:'if (amount > balance) throw new InsufficientFundsException("Cannot withdraw");'}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Fault Tolerance Strategy"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Structured Exception Handling is Superior to Return-Code Error Checking"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why modern enterprise systems eliminate C-style error codes: separating clean happy-path business logic from failure recovery and enforcing unignorable error handling."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"StructuredExceptionsVsReturnCodesDemo.java",highlightLines:[7,10,11,12,17,18,20,21,37,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Structured Exceptions FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 004_001 Topic 0: Structured Exception Handling",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic0_structured_exceptions_note.txt"})}),e.jsx(a,{note:"In C programming, if you forgot to check 'if (result == -1)', the program continued running with corrupted data! In Java, an unhandled exception halts immediately, preventing database and financial corruption! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 1: The Java Exception Hierarchy: java.lang.Throwable, Error & Exception\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ThrowableHierarchyTaxonomyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE java.lang.Throwable HIERARCHY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE JAVA EXCEPTION HIERARCHY TREE:");\r
        System.out.println();\r
        System.out.println("                     Object");\r
        System.out.println("                        |");\r
        System.out.println("                java.lang.Throwable  (Root of all errors & exceptions)");\r
        System.out.println("                   /          \\\\");\r
        System.out.println("                  /            \\\\");\r
        System.out.println("         java.lang.Error    java.lang.Exception");\r
        System.out.println("          (Fatal JVM faults)       /         \\\\");\r
        System.out.println("                                  /           \\\\");\r
        System.out.println("                         CHECKED EXCEPTIONS   RuntimeException");\r
        System.out.println("                         (IOException,         (UNCHECKED)");\r
        System.out.println("                          SQLException, etc.)  (NullPointerException,");\r
        System.out.println("                                                ArithmeticException)");\r
\r
        System.out.println("\\n>>> 3 CORE HIERARCHY RULES:");\r
        System.out.println("  1. ONLY subclasses of 'Throwable' can be thrown ('throw') or caught ('catch').");\r
        System.out.println("  2. 'Error' represents catastrophic JVM-level failures that applications should NEVER catch.");\r
        System.out.println("  3. 'Exception' represents recoverable conditions that applications CAN and SHOULD handle.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 1: Throwable Hierarchy Taxonomy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HIERARCHY BREAKDOWN:\r
   - 'Object' → 'Throwable' (Root).\r
   - Branch A: 'Error' (JVM hardware/RAM failure - unrecoverable).\r
   - Branch B: 'Exception' (Application conditions - recoverable).\r
     - Checked: Subclasses of Exception (compile-time enforced).\r
     - Unchecked: Subclasses of RuntimeException.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is the root class of the entire Java exception and error hierarchy?",shortAnswer:"'java.lang.Throwable'. Only instances of 'Throwable' (or any of its subclasses) can be thrown by the JVM or the 'throw' statement, and only 'Throwable' subclasses can be specified in a 'catch' clause.",explanation:"Throwable splits directly into two main branches: java.lang.Error and java.lang.Exception.",hint:"java.lang.Throwable is the ultimate superclass of Error and Exception.",level:"Beginner",codeExample:"public class MyCustomException extends Exception { ... } // Subclass of Throwable"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Hierarchy Tree"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Java Exception Hierarchy: ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Throwable"})," as Root Class"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete object inheritance tree: understanding the separation between fatal JVM ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Error"})," failures and application-level ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Exception"})," classes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"ThrowableHierarchyTaxonomyDemo.java",highlightLines:[7,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Throwable Hierarchy FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_001 Topic 1: Throwable Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic1_throwable_hierarchy_note.txt"})}),e.jsx(a,{note:"Draw the Throwable tree in your notebook! Throwable splits into Error and Exception. Under Exception, everything is Checked EXCEPT RuntimeException and its subclasses! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 2: java.lang.Error: Unrecoverable System Failures (OutOfMemoryError, StackOverflowError)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class UnrecoverableErrorsDemo {\r
\r
    // Simulating infinite recursion triggering StackOverflowError:\r
    public static void recursiveStackOverflow(int counter) {\r
        if (counter % 5000 == 0) {\r
            System.out.println("  Depth: " + counter);\r
        }\r
        recursiveStackOverflow(counter + 1); // Never terminates until call stack memory is exhausted!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: java.lang.Error UNRECOVERABLE FAILURES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 Classic Examples of Fatal java.lang.Error:");\r
        System.out.println("  1. OutOfMemoryError (OOM)  : JVM Heap RAM is completely exhausted.");\r
        System.out.println("  2. StackOverflowError (SOE): Call stack memory exhausted by infinite recursion.");\r
        System.out.println("  3. VirtualMachineError     : The underlying JVM is broken or severely corrupted.");\r
\r
        System.out.println("\\n>>> Demonstrating StackOverflowError Catch & Diagnosis (For educational analysis only):");\r
        try {\r
            recursiveStackOverflow(1);\r
        } catch (StackOverflowError e) {\r
            System.out.println("\\n  [CAUGHT FATAL ERROR] StackOverflowError occurred!");\r
            System.out.println("  Class: " + e.getClass().getName());\r
            System.out.println("  NOTE: In real applications, NEVER catch Errors! Let the process crash and alert DevOps.");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 2: java.lang.Error\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ERROR CHARACTERISTICS:\r
   - Subclass of 'Throwable'.\r
   - Unchecked by compiler.\r
   - Indicates serious JVM/hardware issues (RAM, stack).\r
   - Examples: 'OutOfMemoryError', 'StackOverflowError', 'NoClassDefFoundError'.\r
   - NEVER catch Error in production code.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why is it considered a dangerous anti-pattern to catch 'java.lang.Error' or 'Throwable' in enterprise applications?",shortAnswer:"Errors represent fatal JVM infrastructure conditions (like OutOfMemoryError or VirtualMachineError) where the JVM's internal integrity is compromised. If caught, the application may continue executing in a corrupted, unpredictable state that leaks data or causes silent failures. The JVM should be allowed to crash and restart.",explanation:"Catching Error or Throwable swallows OutOfMemoryErrors and ThreadDeaths.",hint:"Errors indicate fatal JVM failures; catching them leaves the JVM in an unstable, corrupted state.",level:"Intermediate",codeExample:"// BAD: catch (Throwable t) { ... } // Swallows fatal JVM Errors!"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Fatal JVM Failures"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"java.lang.Error"}),": Unrecoverable System Failures (",e.jsx("code",{className:"text-rose-300 font-mono",children:"OutOfMemoryError"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Diagnose fatal JVM crashes: understanding call-stack exhaustion in ",e.jsx("code",{className:"text-rose-300 font-mono",children:"StackOverflowError"})," and why catching ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Error"})," corrupts server stability."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:x,title:"UnrecoverableErrorsDemo.java",highlightLines:[7,10,11,14,21,22,23,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Errors FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:m,title:"Module 004_001 Topic 2: java.lang.Error",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic2_errors_unrecoverable_note.txt"})}),e.jsx(a,{note:"If your server runs out of RAM (OutOfMemoryError), catching it in a try-catch will not magically give you more RAM! The JVM is dying; let it restart cleanly! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 3: java.lang.Exception: Recoverable Application-Level Conditions & Handling\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.File;\r
import java.io.FileReader;\r
import java.io.IOException;\r
\r
public class RecoverableExceptionsDemo {\r
\r
    public static void readAcademyConfig(String filePath) {\r
        File file = new File(filePath);\r
        try {\r
            System.out.println("  Attempting to open configuration: " + file.getAbsolutePath());\r
            FileReader reader = new FileReader(file);\r
            reader.close();\r
        } catch (IOException e) {\r
            // RECOVERABLE REACTION: Graceful fallback to default configuration!\r
            System.out.println("  [RECOVERY ACTIVATED] Config file missing (" + e.getMessage() + ")");\r
            System.out.println("  [FALLBACK] Loaded default settings for Barrackpore Academy.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.lang.Exception RECOVERABLE CONDITIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The Core Purpose of java.lang.Exception:");\r
        System.out.println("  - Represents conditions from which a well-written application CAN reasonably recover.");\r
        System.out.println("  - Examples: Missing configuration files, transient database timeouts, invalid user input.");\r
\r
        System.out.println("\\n>>> 2. Executing Graceful Recovery Workflow:");\r
        readAcademyConfig("non_existent_config.json");\r
\r
        System.out.println("\\n>>> Application continues executing smoothly without crashing!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 3: java.lang.Exception\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RECOVERABLE CONDITIONS:\r
   - 'java.lang.Exception' models recoverable failures.\r
   - Catching allows graceful fallbacks (e.g. default configs, retries).\r
   - Prevents sudden application process termination.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What differentiates 'java.lang.Exception' from 'java.lang.Error' in terms of application design?",shortAnswer:"'java.lang.Exception' represents recoverable conditions that a reasonable application should anticipate, catch, and handle gracefully (e.g. falling back to defaults if a file is missing). 'java.lang.Error' represents fatal system conditions from which recovery is impossible.",explanation:"Exception handling forms the core of application fault-tolerance and resilience.",hint:"Exceptions are recoverable application conditions; Errors are fatal system failures.",level:"Beginner",codeExample:"try { readFile(); } catch (IOException e) { loadDefaults(); }"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Recoverable Conditions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Exception"}),": Recoverable Application-Level Conditions"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build resilient, self-healing applications: catching recoverable ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"IOException"})," errors and providing automated fallback mechanisms without crashing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"RecoverableExceptionsDemo.java",highlightLines:[7,14,15,17,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Recoverable Exceptions FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 004_001 Topic 3: java.lang.Exception",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic3_recoverable_exceptions_note.txt"})}),e.jsx(a,{note:"Whenever you catch an Exception, ask yourself: 'How can I recover gracefully?' If a file is missing, load default settings; if a server is busy, retry in 2 seconds! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 4: Checked Exceptions (Compile-Time Enforced): IOException, SQLException, ClassNotFoundException\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.FileInputStream;\r
import java.io.FileNotFoundException;\r
import java.io.IOException;\r
\r
public class CheckedExceptionsCompileTimeDemo {\r
\r
    // Method that throws Checked Exceptions (FileNotFoundException & IOException):\r
    public static void loadBarrackporeSyllabus(String path) throws IOException {\r
        FileInputStream fis = new FileInputStream(path); // May throw FileNotFoundException (Checked!)\r
        int data = fis.read(); // May throw IOException (Checked!)\r
        fis.close();\r
        System.out.println("  Read First Byte: " + data);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CHECKED EXCEPTIONS ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. What makes an exception 'CHECKED' in Java?");\r
        System.out.println("  - ANY direct or indirect subclass of 'java.lang.Exception' (EXCEPT RuntimeException).");\r
        System.out.println("  - The Java compiler actively checks and enforces that you handle or declare it!");\r
\r
        System.out.println("\\n>>> 2. Handling Checked Exception via Try-Catch:");\r
        try {\r
            loadBarrackporeSyllabus("curriculum_2026.pdf");\r
        } catch (FileNotFoundException e) {\r
            System.out.println("  [CAUGHT SPECIFIC CHECKED EXCEPTION] File missing: " + e.getMessage());\r
        } catch (IOException e) {\r
            System.out.println("  [CAUGHT GENERAL CHECKED EXCEPTION] I/O Failure: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 4: Checked Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHECKED EXCEPTIONS:\r
   - Direct subclasses of 'Exception' (excluding RuntimeException).\r
   - Enforced by the compiler at compile time.\r
   - Examples: 'IOException', 'SQLException', 'ClassNotFoundException'.\r
   - Mandatory: Must be caught ('try-catch') or declared ('throws').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"Which classes in the Java exception hierarchy are classified as Checked Exceptions?",shortAnswer:"'Checked Exceptions' include 'java.lang.Exception' and all of its subclasses EXCEPT 'java.lang.RuntimeException' (and its descendants). Prominent examples include IOException, SQLException, ClassNotFoundException, and ParseException.",explanation:"Checked exceptions are checked by javac at compile time.",hint:"All subclasses of Exception except RuntimeException.",level:"Beginner",codeExample:"public void read() throws IOException { ... } // Checked exception declaration"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compile-Time Enforcement"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Checked Exceptions: Subclasses of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Exception"})," (",e.jsx("code",{className:"text-amber-400 font-mono",children:"IOException"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"SQLException"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand compile-time exception checking: exploring why the compiler refuses to build code until external I/O and database failures are explicitly acknowledged."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"CheckedExceptionsCompileTimeDemo.java",highlightLines:[7,14,15,16,29,30,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Checked Exceptions FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 004_001 Topic 4: Checked Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic4_checked_exceptions_note.txt"})}),e.jsx(a,{note:"If your code calls a method that throws IOException and you don't wrap it in try-catch or declare 'throws IOException', your Java file will NOT even compile! That is the definition of a Checked Exception! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{N as T,O as a,R as b,A as c,I as d};
