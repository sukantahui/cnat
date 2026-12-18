import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 5: The 'Catch or Specify' Requirement for Checked Exceptions in Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.File;\r
import java.io.IOException;\r
\r
public class CatchOrSpecifyRequirementDemo {\r
\r
    // APPROACH 1: "SPECIFY" (Duck the exception by declaring 'throws' on the method signature):\r
    public static void specifyApproach(String filename) throws IOException {\r
        System.out.println("  [SPECIFY] Declaring 'throws IOException' to propagate error to caller.");\r
        File f = new File(filename);\r
        f.createNewFile(); // Throws IOException\r
    }\r
\r
    // APPROACH 2: "CATCH" (Handle the exception immediately in a try-catch block):\r
    public static void catchApproach(String filename) {\r
        System.out.println("  [CATCH] Handling IOException right here locally.");\r
        try {\r
            File f = new File(filename);\r
            f.createNewFile();\r
        } catch (IOException e) {\r
            System.out.println("  [RECOVERED] Failed to create file: " + e.getMessage());\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE 'CATCH OR SPECIFY' MANDATE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 2 Valid Options Mandated by the Java Compiler for Checked Exceptions:");\r
        System.out.println("  Option 1: CATCH it locally using a 'try-catch' block.");\r
        System.out.println("  Option 2: SPECIFY it in the method header using the 'throws' clause.");\r
\r
        System.out.println("\\n>>> Executing Catch Approach:");\r
        catchApproach("system_lock.tmp");\r
\r
        System.out.println("\\n>>> Executing Specify Approach (Caller handles it):");\r
        try {\r
            specifyApproach("/invalid_root/system_lock.tmp");\r
        } catch (IOException e) {\r
            System.out.println("  [CALLER CATCH] Caller caught propagated error: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 5: Catch or Specify Requirement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE CATCH OR SPECIFY RULE:\r
   - Option A: Handle locally via 'try-catch'.\r
   - Option B: Propagate to caller via 'throws Exception' in method header.\r
   - Doing neither results in immediate compile error.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is the Java compiler's 'Catch or Specify' requirement for Checked Exceptions?",shortAnswer:"Code that invokes a method throwing a Checked Exception MUST satisfy one of two rules: 1. 'Catch': Enclose the call inside a 'try-catch' block and handle it. 2. 'Specify': Declare the exception in the enclosing method's signature using the 'throws' keyword to propagate it up the call stack.",explanation:"Failing to do either results in a compilation error: 'unreported exception; must be caught or declared to be thrown'.",hint:"Must either catch with try-catch or specify with throws clause.",level:"Beginner",codeExample:"void m() throws IOException { ... } // Specify\\ntry { m(); } catch(IOException e) {} // Catch"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Compiler Mandate"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Compiler's ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"'Catch or Specify'"})," Requirement for Checked Exceptions"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the two fundamental exception pathways: choosing between handling failures locally with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"try-catch"})," or delegating responsibility to callers with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"throws"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"CatchOrSpecifyRequirementDemo.java",highlightLines:[7,12,13,14,19,20,21,23,24,38,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Catch or Specify FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 004_001 Topic 5: Catch or Specify",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic5_catch_or_specify_note.txt"})}),e.jsx(o,{note:"Think of 'Catch or Specify' as: Either fix the problem yourself right now (catch), or warn your boss that you might fail so they can prepare (throws)! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 6: Unchecked Exceptions (Runtime): Subclasses of java.lang.RuntimeException\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class UncheckedRuntimeExceptionCatalogDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: UNCHECKED RUNTIME EXCEPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 5 Most Common Unchecked Exceptions in Java (Subclasses of RuntimeException):");\r
        System.out.println();\r
\r
        // 1. ArithmeticException:\r
        try {\r
            int result = 100 / 0;\r
        } catch (ArithmeticException e) {\r
            System.out.println("  1. ArithmeticException: " + e.getMessage() + " (Integer division by zero)");\r
        }\r
\r
        // 2. NullPointerException (NPE):\r
        try {\r
            String name = null;\r
            int len = name.length();\r
        } catch (NullPointerException e) {\r
            System.out.println("  2. NullPointerException: Attempted method invocation on null reference");\r
        }\r
\r
        // 3. ArrayIndexOutOfBoundsException:\r
        try {\r
            int[] scores = { 85, 90, 95 };\r
            int invalidScore = scores[10];\r
        } catch (ArrayIndexOutOfBoundsException e) {\r
            System.out.println("  3. ArrayIndexOutOfBoundsException: Index 10 out of bounds for length 3");\r
        }\r
\r
        // 4. IllegalArgumentException:\r
        try {\r
            Thread.sleep(-500); // Invalid negative duration\r
        } catch (IllegalArgumentException | InterruptedException e) {\r
            System.out.println("  4. IllegalArgumentException: " + e.getMessage());\r
        }\r
\r
        // 5. NumberFormatException (Subclass of IllegalArgumentException):\r
        try {\r
            int val = Integer.parseInt("Barrackpore123");\r
        } catch (NumberFormatException e) {\r
            System.out.println("  5. NumberFormatException: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> NOTE: Unchecked exceptions indicate PROGRAMMING BUGS that should be fixed via code logic, not try-catch!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 6: Unchecked Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNCHECKED EXCEPTIONS:\r
   - Subclasses of 'RuntimeException'.\r
   - Compiler does NOT enforce 'catch or specify'.\r
   - Examples: 'NullPointerException', 'ArithmeticException', 'ArrayIndexOutOfBoundsException'.\r
   - Root Cause: Programmer logic errors (fix code with if checks).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What are Unchecked Exceptions in Java and how do they differ from Checked Exceptions?",shortAnswer:"'Unchecked Exceptions' are subclasses of 'java.lang.RuntimeException' (and 'java.lang.Error'). The compiler does NOT require them to be caught or declared in 'throws' clauses. They typically represent programming defects or logic bugs (like NullPointerException or ArrayIndexOutOfBoundsException) that should be prevented via defensive checks.",explanation:"Catching RuntimeExceptions everywhere is an anti-pattern; fix the underlying logic bug instead.",hint:"Subclasses of RuntimeException; not enforced by compiler; represent logic bugs.",level:"Beginner",codeExample:"int len = str != null ? str.length() : 0; // Defensive check prevents NPE"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Runtime Defects"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unchecked Exceptions: Subclasses of ",e.jsx("code",{className:"text-rose-400 font-mono",children:"RuntimeException"})," (",e.jsx("code",{className:"text-rose-300 font-mono",children:"NullPointerException"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"ArithmeticException"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Catalogue the core runtime defects: understanding why the compiler ignores ",e.jsx("code",{className:"text-rose-300 font-mono",children:"NullPointerException"})," and why defensive coding beats try-catch wrapping."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"UncheckedRuntimeExceptionCatalogDemo.java",highlightLines:[7,14,15,21,22,28,29,35,36,42,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Unchecked Exceptions FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_001 Topic 6: Unchecked Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic6_unchecked_exceptions_note.txt"})}),e.jsx(o,{note:"Never write 'try { ... } catch (NullPointerException e)'! That is an amateur code smell. Use an if-statement: 'if (obj != null)'! Unchecked exceptions should be prevented, not caught! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 7: Enterprise Design Philosophy: When to Choose Checked vs Unchecked Exceptions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class CheckedVsUncheckedDesignPhilosophyDemo {\r
\r
    // 1. CHECKED EXCEPTION: The caller CAN and SHOULD reasonably recover from this external failure:\r
    public static class InsufficientBalanceException extends Exception {\r
        private final double shortfall;\r
        public InsufficientBalanceException(String msg, double shortfall) {\r
            super(msg);\r
            this.shortfall = shortfall;\r
        }\r
        public double getShortfall() { return shortfall; }\r
    }\r
\r
    // 2. UNCHECKED EXCEPTION: Represents a programming violation / precondition failure:\r
    public static class InvalidAccountStateException extends RuntimeException {\r
        public InvalidAccountStateException(String msg) {\r
            super(msg);\r
        }\r
    }\r
\r
    public static void executeTransfer(boolean isAccountActive, double balance, double transferAmount)\r
            throws InsufficientBalanceException {\r
        // Precondition check (Programmer error -> Unchecked):\r
        if (!isAccountActive) {\r
            throw new InvalidAccountStateException("Account is suspended or closed! Cannot initiate transfer.");\r
        }\r
\r
        // Business condition (Recoverable business failure -> Checked):\r
        if (transferAmount > balance) {\r
            throw new InsufficientBalanceException("Insufficient funds in account", transferAmount - balance);\r
        }\r
\r
        System.out.println("  [SUCCESS] Transferred " + transferAmount + " INR successfully.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CHECKED vs UNCHECKED DESIGN PHILOSOPHY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The Golden Rule of Exception Design (Effective Java Item 70):");\r
        System.out.println("  - Use CHECKED exceptions for recoverable business conditions (e.g. InsufficientBalance).");\r
        System.out.println("  - Use UNCHECKED (RuntimeException) for programming errors or invalid preconditions (e.g. AccountSuspended).");\r
\r
        System.out.println("\\n>>> Executing Transfer Simulation:");\r
        try {\r
            executeTransfer(true, 5000.0, 7500.0);\r
        } catch (InsufficientBalanceException e) {\r
            System.out.println("  [BUSINESS RECOVERY] Prompt customer to deposit shortfall of: " + e.getShortfall() + " INR");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 7: Checked vs Unchecked Design Philosophy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DESIGN DECISION MATRIX:\r
   - Can caller recover? → Use CHECKED ('extends Exception').\r
   - Is it a bug / bad argument? → Use UNCHECKED ('extends RuntimeException').\r
   - Precondition checks → 'IllegalArgumentException', 'IllegalStateException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the industry guideline for choosing between Checked and Unchecked custom exceptions in Java?",shortAnswer:"1. Use Checked Exceptions for recoverable conditions where the caller can take concrete action to fix the situation (e.g. prompt for shortfall deposit, retry a network request). 2. Use Unchecked Exceptions (RuntimeException) for programming bugs, contract violations, and preconditions (e.g. passing null or negative arguments).",explanation:"Effective Java Item 70: Use checked exceptions for recoverable conditions and runtime exceptions for programming errors.",hint:"Checked for recoverable business conditions; Unchecked for programming defects and preconditions.",level:"Intermediate",codeExample:"class ShortfallException extends Exception {} // Checked\\nclass InvalidArgException extends RuntimeException {} // Unchecked"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Architectural Philosophy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Philosophy: When to Design ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Checked"})," vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Unchecked"})," Exceptions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply Effective Java Item 70: designing domain exception hierarchies that distinguish actionable business recovery from fatal precondition violations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"CheckedVsUncheckedDesignPhilosophyDemo.java",highlightLines:[7,10,11,19,20,25,28,33,48,49]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Design Philosophy FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 004_001 Topic 7: Design Philosophy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic7_exception_design_philosophy_note.txt"})}),e.jsx(o,{note:"Ask this one simple question: 'Can the calling method realistically fix this issue?' If yes, make it Checked. If it's a programming bug or bad input, make it Unchecked! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 8: Modern Architectural Shift: Why Spring, Hibernate & Stream API Prefer Unchecked Exceptions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ModernUncheckedFrameworkTrendDemo {\r
\r
    // Spring Framework pattern: Wrapping checked SQLException into unchecked DataAccessException:\r
    public static class DataAccessException extends RuntimeException {\r
        public DataAccessException(String message, Throwable cause) {\r
            super(message, cause);\r
        }\r
    }\r
\r
    public static void executeSpringStyleRepositoryQuery() {\r
        try {\r
            // Simulating a low-level checked SQL failure:\r
            throw new java.sql.SQLException("Connection to Barrackpore DB timed out!");\r
        } catch (java.sql.SQLException checkedSqlEx) {\r
            // Translate checked exception into clean unchecked domain exception:\r
            throw new DataAccessException("Failed to query student records", checkedSqlEx);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: MODERN UNCHECKED FRAMEWORK TREND - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 Reasons Modern Java (Spring Boot, Hibernate, Quarkus) Prefers Unchecked Exceptions:");\r
        System.out.println("  1. Boilerplate Elimination: Avoids polluting intermediate method signatures with 'throws'.");\r
        System.out.println("  2. Stream API & Lambda Compatibility: Lambdas cannot throw checked exceptions without ugly wrappers.");\r
        System.out.println("  3. Centralized Exception Handlers (@ControllerAdvice): Unchecked exceptions bubble up to global HTTP handlers.");\r
\r
        System.out.println("\\n>>> Executing Spring-Style Repository Call:");\r
        try {\r
            executeSpringStyleRepositoryQuery();\r
        } catch (DataAccessException e) {\r
            System.out.println("  [CENTRAL HANDLER] Caught Unchecked Exception: " + e.getMessage());\r
            System.out.println("  [ROOT CAUSE] " + e.getCause());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 8: Modern Unchecked Framework Trend\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODERN FRAMEWORK PRACTICES:\r
   - Wrap low-level checked exceptions into unchecked domain exceptions.\r
   - Spring translates 'SQLException' into 'DataAccessException'.\r
   - Avoids cluttering 10 intermediate service layers.\r
   - Handled globally at Controller/API boundary.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why have modern Java frameworks (like Spring, Hibernate, and Quarkus) shifted away from Checked Exceptions toward Unchecked Exceptions?",shortAnswer:"1. Eliminates signature pollution (intermediate service layers are not forced to declare 'throws' for DAO errors). 2. Enables seamless functional programming with Java 8 Streams and Lambdas. 3. Enables clean Centralized Exception Handling (e.g. '@ControllerAdvice' in Spring Web) where unhandled errors map automatically to HTTP error codes.",explanation:"Checked exceptions are widely considered an experiment that failed in large-scale modern architectures.",hint:"Eliminates boilerplate throws, enables lambda compatibility, and enables centralized error handlers.",level:"Intermediate",codeExample:'throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User missing");'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Frameworks"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern Architectural Trend: Why Spring & Modern Frameworks Prefer ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Unchecked Exceptions"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand enterprise framework design: wrapping checked JDBC exceptions into clean unchecked domain types and building centralized ",e.jsx("code",{className:"text-sky-300 font-mono",children:"@ControllerAdvice"})," error filters."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ModernUncheckedFrameworkTrendDemo.java",highlightLines:[7,10,11,16,20,21,35,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Framework Trend FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:E,title:"Module 004_001 Topic 8: Modern Framework Trend",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic8_modern_framework_trend_note.txt"})}),e.jsx(o,{note:"If you work with Spring Boot, you will notice that almost 100% of Spring exceptions inherit from RuntimeException! This keeps your code clean and allows global handlers to catch everything! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_001: Exception Hierarchy\r
 * Topic 9: Common Standard Java Exceptions Catalog: Triggers & Defensive Preventions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class CommonStandardExceptionsCatalogDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: COMMON JAVA EXCEPTIONS CATALOG - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+---------------------------------------+-----------+-----------------------------------------------+");\r
        System.out.println("| Exception Name                        | Type      | Root Trigger Cause                            |");\r
        System.out.println("+---------------------------------------+-----------+-----------------------------------------------+");\r
        System.out.println("| NullPointerException (NPE)            | Unchecked | Calling method/field on null reference        |");\r
        System.out.println("| ArrayIndexOutOfBoundsException        | Unchecked | Accessing array with negative or excessive index|");\r
        System.out.println("| ClassCastException                    | Unchecked | Casting object to incompatible subtype        |");\r
        System.out.println("| IllegalArgumentException              | Unchecked | Method received inappropriate parameter       |");\r
        System.out.println("| IllegalStateException                 | Unchecked | Object invoked in unsuitable lifecycle state  |");\r
        System.out.println("| NumberFormatException                 | Unchecked | Parsing non-numeric string into number        |");\r
        System.out.println("| IOException                           | Checked   | File, network, or stream communication failure|");\r
        System.out.println("| SQLException                          | Checked   | Database syntax, connection or query error    |");\r
        System.out.println("| ClassNotFoundException                | Checked   | JVM failed to load dynamic class by name      |");\r
        System.out.println("+---------------------------------------+-----------+-----------------------------------------------+");\r
\r
        // Demonstration of ClassCastException:\r
        try {\r
            Object text = "Barrackpore Training Center";\r
            Integer num = (Integer) text; // Invalid downcast!\r
        } catch (ClassCastException e) {\r
            System.out.println("\\n>>> Caught ClassCastException: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_001: Exception Hierarchy\r
Topic 9: Common Exceptions Catalog\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STANDARD EXCEPTIONS SUMMARY:\r
   - 'NPE'              : Invocation on null pointer.\r
   - 'ClassCastException': Incompatible downcasting.\r
   - 'IllegalArgument'  : Method argument validation failure.\r
   - 'IllegalState'     : Object state lifecycle violation.\r
   - 'NumberFormat'     : Integer.parseInt("abc") failure.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"What is the difference between 'IllegalArgumentException' and 'IllegalStateException' in standard Java APIs?",shortAnswer:"'IllegalArgumentException' indicates that a method was passed an invalid or inappropriate argument (e.g. negative radius). 'IllegalStateException' indicates that the method invocation was invalid because the target object is currently in an inappropriate lifecycle state (e.g. attempting to read from an already-closed stream).",explanation:"Item 72 of Effective Java mandates reusing standard Java exceptions.",hint:"IllegalArgumentException is for bad parameters; IllegalStateException is for bad object state.",level:"Intermediate",codeExample:'if (isClosed) throw new IllegalStateException("Connection already closed");'}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Standard Catalog"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Common Standard Java Exceptions & Their Root Triggers"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Catalogue the core exceptions in the JDK: distinguishing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"IllegalArgumentException"})," from ",e.jsx("code",{className:"text-sky-300 font-mono",children:"IllegalStateException"})," and practicing standard exception reuse."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"CommonStandardExceptionsCatalogDemo.java",highlightLines:[7,14,15,16,17,18,19,20,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Standard Catalog FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 004_001 Topic 9: Common Exceptions Catalog",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_001_topic9_common_exceptions_catalog_note.txt"})}),e.jsx(o,{note:"Don't invent custom exceptions for everything! Java already provides IllegalArgumentException, IllegalStateException, and UnsupportedOperationException! Reusing standard exceptions makes your API easy for other developers to learn! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{T,I as a,j as b,O as c,R as d};
