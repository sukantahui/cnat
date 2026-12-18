import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 5: Preserving Root Causes: 'super(message, cause)' vs 'initCause()'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.IOException;\r
\r
public class PreservingRootCausesMechanismsDemo {\r
\r
    // APPROACH 1: Constructor Chaining (Preferred, Cleanest, Immutable):\r
    public static class ModernChainedException extends Exception {\r
        public ModernChainedException(String msg, Throwable cause) {\r
            super(msg, cause);\r
        }\r
    }\r
\r
    // APPROACH 2: Legacy initCause() Method (Used for legacy classes lacking cause constructors):\r
    public static class LegacyStyleException extends Exception {\r
        public LegacyStyleException(String msg) {\r
            super(msg);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: PRESERVING ROOT CAUSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        IOException rootError = new IOException("Barrackpore router interface timeout!");\r
\r
        // 1. Constructor Chaining:\r
        ModernChainedException modern = new ModernChainedException("Payment Gateway Unreachable", rootError);\r
        System.out.println(">>> 1. Constructor Chained Cause : " + modern.getCause().getMessage());\r
\r
        // 2. initCause() Method (Can be called only ONCE per instance):\r
        LegacyStyleException legacy = new LegacyStyleException("Account Sync Failed");\r
        legacy.initCause(rootError);\r
        System.out.println(">>> 2. initCause() Linked Cause : " + legacy.getCause().getMessage());\r
\r
        // Attempting to call initCause() a second time triggers IllegalStateException:\r
        try {\r
            legacy.initCause(new RuntimeException("Duplicate cause"));\r
        } catch (IllegalStateException e) {\r
            System.out.println(">>> 3. [SAFETY GUARD] initCause() can only be called once: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 5: Preserving Root Causes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CAUSE LINKING MECHANISMS:\r
   - Modern: 'super(message, cause)' in constructor.\r
   - Legacy: 'ex.initCause(rootCause)'.\r
   - Calling initCause() twice throws 'IllegalStateException'.\r
   - Always preserve root causes to avoid losing diagnostic context.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is the difference between chaining exceptions via 'super(message, cause)' vs 'throwable.initCause(cause)' in Java?",shortAnswer:"'super(message, cause)' is the preferred modern constructor approach, creating an immutable chained exception at instantiation time. 'initCause()' is a legacy method allowing post-creation cause attachment on older exception classes that lacked cause constructors. 'initCause()' can only be invoked ONCE on an instance; calling it again throws IllegalStateException.",explanation:"Both mechanisms populate the cause field retrieved via getCause().",hint:"super(msg, cause) in constructor is preferred; initCause() is for legacy classes and can only run once.",level:"Intermediate",codeExample:'MyEx ex = new MyEx("msg"); ex.initCause(rootCause);'}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Root Cause Linking"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Preserving Root Causes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"super(msg, cause)"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"initCause()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master cause attachment mechanics: comparing modern constructor forwarding against legacy ",e.jsx("code",{className:"text-sky-300 font-mono",children:"initCause()"})," invocations and preventing diagnostic loss."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"PreservingRootCausesMechanismsDemo.java",highlightLines:[7,10,11,12,17,18,29,34,35,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Root Cause FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 004_005 Topic 5: Preserving Root Causes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic5_preserving_root_causes_note.txt"})}),e.jsx(a,{note:"Never throw a new exception without passing the old exception into the constructor! If you do 'throw new MyException('Failed')' without passing 'e', you completely destroy the stack trace of where the bug happened! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 6: The 'Log and Throw' Anti-Pattern: Preventing Log Clutter & Duplicate Alerts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class LogAndThrowAntiPatternDemo {\r
\r
    // ANTI-PATTERN: Logging the error AND rethrowing it at every layer!\r
    public static void badDataLayer() {\r
        try {\r
            int err = 10 / 0;\r
        } catch (ArithmeticException e) {\r
            System.out.println("  [BAD LOG LAYER 1 - DAO] Error occurred: " + e.getMessage());\r
            throw e; // RETHROWING AFTER LOGGING!\r
        }\r
    }\r
\r
    public static void badServiceLayer() {\r
        try {\r
            badDataLayer();\r
        } catch (ArithmeticException e) {\r
            System.out.println("  [BAD LOG LAYER 2 - SERVICE] Error in service: " + e.getMessage());\r
            throw e; // RETHROWING AFTER LOGGING AGAIN!\r
        }\r
    }\r
\r
    // BEST PRACTICE: Handle OR Rethrow - NEVER BOTH!\r
    public static void cleanController() {\r
        try {\r
            badServiceLayer();\r
        } catch (ArithmeticException e) {\r
            // ONLY the outermost boundary logs the complete error once:\r
            System.out.println("  [CLEAN LOG - CONTROLLER BOUNDARY ONLY] Error handled once with full trace: " + e.getMessage());\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE 'LOG AND THROW' ANTI-PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Executing Request with Log-and-Throw Clutter:");\r
        cleanController();\r
\r
        System.out.println("\\n>>> THE GOLDEN LOGGING RULE:");\r
        System.out.println("  Either HANDLE the exception (and log it), OR RETHROW it (so the caller can handle it).");\r
        System.out.println("  NEVER DO BOTH! Doing both multiplies log noise by 5x and triggers false alarm storms in monitoring!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 6: Log and Throw Anti-Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE GOLDEN RULE OF LOGGING:\r
   - Handle OR Throw → NEVER BOTH.\r
   - Logging + Rethrowing creates N identical stack traces in logs.\r
   - Let exceptions bubble to the top boundary (Controller) and log once.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is 'Log and Throw' (logging an exception in a catch block and then immediately rethrowing it) considered a severe anti-pattern?",shortAnswer:"Because if every method layer in a call stack logs and rethrows the exception, a single failure produces duplicate 50-line stack traces in log files at every layer (DAO, Service, Controller). This floods log storage, clutters debugging, and triggers duplicate alert storms in monitoring systems like Splunk or Datadog.",explanation:"The golden rule is: 'Handle or Propagate, Never Both'.",hint:"Causes duplicate log spam across multiple layers and triggers false monitoring alerts.",level:"Intermediate",codeExample:"// BAD: catch(Ex e) { log.error(e); throw e; } // Logged multiple times!"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Logging Anti-Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"'Log and Throw'"})," Anti-Pattern: Preventing Log Clutter & Alert Storms"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Clean up enterprise observability: learning why you must choose between handling an error or rethrowing it, preventing duplicate multi-tier stack trace pollution."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"LogAndThrowAntiPatternDemo.java",highlightLines:[7,10,12,13,17,20,21,26,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Log and Throw FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_005 Topic 6: Log and Throw Anti-Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic6_log_and_throw_note.txt"})}),e.jsx(a,{note:"If your DAO logs an error, your Service logs the error, and your Controller logs the error, you get 3 identical error alerts at 3 AM for 1 single bug! Log it ONCE at the top boundary! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 7: The 'Swallow and Ignore' Anti-Pattern: Silent Data Corruption & Empty Catches\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class SwallowAndIgnoreAntiPatternDemo {\r
\r
    // CATASTROPHIC ANTI-PATTERN: Empty Catch Block (Swallowing exceptions):\r
    public static void processTraineeFeePayment(String studentName, int amount) {\r
        try {\r
            // Risky financial operation:\r
            if (amount < 0) {\r
                throw new IllegalArgumentException("Negative payment amount: " + amount);\r
            }\r
            System.out.println("  [PAID] Processed " + amount + " INR for " + studentName);\r
        } catch (Exception e) {\r
            // EMPTY CATCH BLOCK: The exception is swallowed in total silence!\r
            // No logging, no rethrowing, no user notification!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: THE 'SWALLOW & IGNORE' ANTI-PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Executing Method with Empty Catch Block:");\r
        processTraineeFeePayment("Swadeep Paul", -5000);\r
\r
        System.out.println("  [OUTPUT] Notice that the program continued with ZERO warnings or errors!");\r
        System.out.println("  [REALITY] The negative payment failed silently, corrupting accounts and leaving zero audit trace!");\r
\r
        System.out.println("\\n>>> EFFECTIVE JAVA ITEM 77 MANDATE:");\r
        System.out.println("  'An empty catch block defeats the entire purpose of exceptions.'");\r
        System.out.println("  If an exception should genuinely be ignored, the catch block MUST contain an explicit explanatory comment!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 7: Swallow and Ignore Anti-Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SWALLOWING ANTI-PATTERN:\r
   - 'catch (Exception e) {}' with empty body.\r
   - Masks bugs and causes silent data corruption.\r
   - Mandatory: At minimum, log the exception or throw a RuntimeException.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does Effective Java Item 77 state: 'Do not ignore exceptions' and why is an empty catch block considered disastrous?",shortAnswer:"An empty catch block silently ignores the exception as if nothing went wrong. The program continues executing with corrupted data, missing records, and invalid state with zero logs or alerts, turning simple bugs into impossible-to-diagnose production nightmares.",explanation:"SonarQube flags empty catch blocks as critical major security code smells.",hint:"Empty catch blocks cause silent failures, data corruption, and impossible-to-debug defects.",level:"Beginner",codeExample:"// NEVER DO THIS: catch (Exception e) {} // Silent disaster!"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Silent Bug Threat"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"'Swallow & Ignore'"})," Anti-Pattern: Silent Data Corruption"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply Effective Java Item 77: discovering why empty catch blocks defeat the entire purpose of exceptions and turn easily fixable errors into silent production disasters."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"SwallowAndIgnoreAntiPatternDemo.java",highlightLines:[7,10,11,12,14,15,16]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Swallowing Exceptions FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 004_005 Topic 7: Swallow and Ignore Anti-Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic7_swallow_and_ignore_note.txt"})}),e.jsx(a,{note:"Writing 'catch (Exception e) {}' is like seeing a fire alarm flashing in your building and putting tape over the speaker so you can't hear it! Never swallow exceptions! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 8: The 'Catch Generic Throwable/Exception' Anti-Pattern\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class CatchGenericThrowableAntiPatternDemo {\r
\r
    // ANTI-PATTERN 1: Catching 'Throwable' (Swallows OutOfMemoryError and ThreadDeath):\r
    public static void dangerousCatchThrowable() {\r
        try {\r
            // Risky operation\r
            String text = null;\r
            text.toLowerCase();\r
        } catch (Throwable t) {\r
            // DANGEROUS: Intercepts fatal JVM Errors like OutOfMemoryError or StackOverflowError!\r
            System.out.println("  [DANGEROUS] Intercepted Throwable: " + t.getClass().getSimpleName());\r
        }\r
    }\r
\r
    // BEST PRACTICE: Catch specific, intended exceptions:\r
    public static void specificCleanCatch() {\r
        try {\r
            String text = null;\r
            text.toLowerCase();\r
        } catch (NullPointerException e) {\r
            System.out.println("  [BEST PRACTICE] Caught specific NullPointerException.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CATCH GENERIC THROWABLE ANTI-PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Dangerous Generic Catch Throwable:");\r
        dangerousCatchThrowable();\r
\r
        System.out.println("\\n>>> 2. Clean Specific Catch:");\r
        specificCleanCatch();\r
\r
        System.out.println("\\n>>> WHY CATCHING THROWABLE IS DANGEROUS:");\r
        System.out.println("  1. 'Throwable' includes 'java.lang.Error' (OutOfMemoryError, InternalError).");\r
        System.out.println("  2. Swallowing Errors traps the JVM in a damaged, corrupted state without recovery.");\r
        System.out.println("  3. Always catch specific domain exceptions or at most 'Exception' at the outermost boundary.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 8: Catch Generic Throwable Anti-Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANTI-PATTERN RULES:\r
   - NEVER catch 'Throwable' (catches fatal JVM Errors).\r
   - Avoid catching generic 'Exception' in low-level business methods.\r
   - Catch specific exceptions (e.g. 'IOException', 'SQLException').\r
   - Only global frameworks (like Spring) catch generic Exception at API boundaries.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why should developers NEVER catch 'java.lang.Throwable' in business code?",shortAnswer:"'Throwable' is the superclass of 'java.lang.Error'. Catching Throwable intercepts catastrophic JVM failures like OutOfMemoryError, StackOverflowError, and ThreadDeath. When these are caught in application code, the JVM is prevented from crashing cleanly and is left running in an unstable, corrupted memory state.",explanation:"Only top-level framework infrastructure should ever catch Throwable.",hint:"Catches fatal JVM Errors, preventing clean restarts and leaving memory corrupted.",level:"Intermediate",codeExample:"// BAD: catch (Throwable t) { ... } // Catches OutOfMemoryError!"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Anti-Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"'Catch Generic Throwable/Exception'"})," Anti-Pattern"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Maintain JVM stability: discovering why catching ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Throwable"})," traps the JVM in corrupt memory states and learning precise exception filtering."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"CatchGenericThrowableAntiPatternDemo.java",highlightLines:[7,10,14,15,20,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Catch Generic FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:E,title:"Module 004_005 Topic 8: Catch Generic Throwable",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic8_catch_generic_throwable_note.txt"})}),e.jsx(a,{note:"Catching Throwable is dangerous because if the JVM runs out of memory (OutOfMemoryError), your catch block catches it and tries to keep running! Always catch specific exceptions! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 004_005: Propagation, Chaining & Best Practices\r
 * Topic 9: Documenting Exceptions in Javadoc: Effective Java Item 74 & @throws Tag\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.FileNotFoundException;\r
\r
public class JavadocExceptionDocumentationDemo {\r
\r
    /**\r
     * Enrolls a student in the Barrackpore Java Core professional track.\r
     *\r
     * @param studentName The full name of the student (must not be null or blank)\r
     * @param admissionFee The deposit amount (must be positive)\r
     * @return Confirmation receipt token string\r
     *\r
     * @throws IllegalArgumentException if {@code studentName} is empty or {@code admissionFee <= 0}\r
     * @throws NullPointerException if {@code studentName} is null\r
     * @throws FileNotFoundException if the syllabus prospectus file is missing on disk\r
     */\r
    public static String enrollTrainee(String studentName, double admissionFee) throws FileNotFoundException {\r
        if (studentName == null) {\r
            throw new NullPointerException("Student name cannot be null!");\r
        }\r
        if (studentName.trim().isEmpty() || admissionFee <= 0) {\r
            throw new IllegalArgumentException("Invalid admission parameters!");\r
        }\r
\r
        System.out.println("  [ENROLLED] " + studentName + " in Barrackpore batch with fee: " + admissionFee + " INR");\r
        return "RCPT_BKP_" + System.currentTimeMillis();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: JAVADOC @throws DOCUMENTATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 RULES OF EFFECTIVE JAVA ITEM 74 (Document All Exceptions):");\r
        System.out.println("  1. Document EVERY Checked exception with an explicit '@throws' tag.");\r
        System.out.println("  2. Document EVERY Unchecked exception that callers must avoid (e.g. NPE, IllegalArgument).");\r
        System.out.println("  3. DO NOT include Unchecked exceptions in the method header 'throws' signature, ONLY in Javadoc!");\r
\r
        System.out.println("\\n>>> Executing Valid Enrollment:");\r
        try {\r
            String receipt = enrollTrainee("Abhronila Das", 7500.0);\r
            System.out.println("  Receipt Issued: " + receipt);\r
        } catch (FileNotFoundException e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_005: Propagation, Chaining & Best Practices\r
Topic 9: Javadoc @throws Documentation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVADOC EXCEPTION RULES:\r
   - Use '@throws ExceptionType condition description'.\r
   - Document both Checked and Unchecked exceptions.\r
   - Do NOT clutter method header with unchecked exceptions.\r
   - Provides clear preconditions to API consumers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What are the rules prescribed by Effective Java Item 74 for documenting exceptions with Javadoc?",shortAnswer:"1. Document EVERY exception (both checked and unchecked) using the Javadoc '@throws' tag with the exact condition under which it occurs. 2. Declare Checked Exceptions in the method 'throws' signature. 3. Do NOT declare Unchecked Exceptions in the method header signature—document them exclusively in Javadoc.",explanation:"Keeps public API signatures clean while providing comprehensive developer documentation.",hint:"Document all exceptions in Javadoc @throws; only include checked exceptions in method header.",level:"Intermediate",codeExample:"/** @throws IllegalArgumentException if amount <= 0 */ public void pay(int amount) {}"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Javadoc Engineering"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Documenting Exceptions in Javadoc Using the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@throws"})," Tag"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply Effective Java Item 74: writing professional Javadoc ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"@throws"})," tags to clearly articulate precondition constraints and failure modes for API consumers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"JavadocExceptionDocumentationDemo.java",highlightLines:[7,13,14,15,16,17,18,19,21,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Javadoc @throws FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 004_005 Topic 9: Javadoc Documentation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_005_topic9_javadoc_documentation_note.txt"})}),e.jsx(a,{note:"Never hide failure conditions! Use '@throws IllegalArgumentException if amount is negative' so that anyone calling your method from Naihati or Shyamnagar knows exactly how to use it safely! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{k as T,O as a,j as b,P as c,R as d};
