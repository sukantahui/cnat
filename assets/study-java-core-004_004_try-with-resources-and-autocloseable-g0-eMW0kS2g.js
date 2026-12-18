import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 0: The Flaws of Legacy Manual Resource Cleanup in 'finally' Blocks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.FileInputStream;\r
import java.io.FileOutputStream;\r
import java.io.IOException;\r
\r
public class LegacyFinallyFlawsDemo {\r
\r
    // ANTI-PATTERN: Pre-Java 7 Verbose, Error-Prone Manual Resource Teardown:\r
    public static void copyFileLegacy(String src, String dest) {\r
        FileInputStream in = null;\r
        FileOutputStream out = null;\r
\r
        try {\r
            in = new FileInputStream(src);\r
            out = new FileOutputStream(dest);\r
\r
            int b;\r
            while ((b = in.read()) != -1) {\r
                out.write(b);\r
            }\r
            System.out.println("  [LEGACY] File copied successfully.");\r
\r
        } catch (IOException e) {\r
            System.out.println("  [LEGACY ERROR] " + e.getMessage());\r
        } finally {\r
            // NIGHTMARE BOILERPLATE: Closing resources safely in finally requires nested try-catches!\r
            if (in != null) {\r
                try {\r
                    in.close();\r
                } catch (IOException e) {\r
                    // Suppresses original exception if in.close() fails!\r
                }\r
            }\r
            if (out != null) {\r
                try {\r
                    out.close();\r
                } catch (IOException e) {\r
                    // Suppresses original exception if out.close() fails!\r
                }\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: FLAWS OF LEGACY 'finally' RESOURCE CLEANUP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 CRITICAL FLAWS OF PRE-JAVA 7 RESOURCE MANAGEMENT:");\r
        System.out.println("  1. Massive Boilerplate: 20 lines of nested try-catch-finally code to close 2 streams.");\r
        System.out.println("  2. Exception Masking: If 'in.close()' throws an exception, 'out.close()' is NEVER called, leaking memory!");\r
        System.out.println("  3. Suppressed Diagnostics: An exception in 'finally' completely wipes out the original exception from 'try'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 0: Flaws of Legacy finally\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LEGACY CLEANUP ANTI-PATTERNS:\r
   - Nested try-catch blocks inside 'finally'.\r
   - Null-checks required before closing.\r
   - If first 'close()' fails, subsequent streams are never closed (leak).\r
   - Clutters code and masks original business exceptions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What were the 3 severe issues with managing resources (like File and DB streams) using legacy 'finally' blocks in Java?",shortAnswer:"1. Massive nested boilerplate (checking for null and wrapping each 'close()' in its own try-catch). 2. Resource leak cascades: If the first stream's close() threw an exception, the second stream was never closed. 3. Exception masking: A failure during close() in finally completely obliterated the original, more important business exception from the try block.",explanation:"Effective Java Item 9 mandates: Prefer try-with-resources to try-finally.",hint:"Nested boilerplate, leak cascades if first close() throws, and exception masking.",level:"Beginner",codeExample:"// Ugly legacy pattern: finally { if (s!=null) try { s.close(); } catch(e){} }"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Legacy Anti-Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Problem with Manual Resource Cleanup in Legacy ",e.jsx("code",{className:"text-rose-400 font-mono",children:"finally"})," Blocks"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why pre-Java 7 manual resource teardowns caused devastating production leaks, masked diagnostic stack traces, and produced unwieldy nested boilerplate."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"LegacyFinallyFlawsDemo.java",highlightLines:[7,14,15,27,28,29,30,35,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Legacy Cleanup FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 004_004 Topic 0: Legacy Cleanup Flaws",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic0_legacy_cleanup_flaws_note.txt"})}),e.jsx(r,{note:"In the old days of Java 1.4 to 6, closing 3 database objects (Connection, Statement, ResultSet) took 30 lines of ugly finally code! Java 7 changed everything with Try-with-Resources! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 1: Introduction to Automatic Resource Management (ARM) / Try-with-Resources\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.InputStream;\r
\r
public class ArmIntroductionFoundationsDemo {\r
\r
    public static void processStreamArm(byte[] data) {\r
        System.out.println("  [ARM INITIATED] Entering Try-with-Resources block...");\r
\r
        // Try-with-Resources (ARM): Resource is declared in parentheses after 'try':\r
        try (InputStream in = new ByteArrayInputStream(data)) {\r
            int firstByte = in.read();\r
            System.out.println("  [READ DATA] First byte value: " + firstByte);\r
            // Resource 'in' is AUTOMATICALLY CLOSED here by the JVM as execution exits!\r
        } catch (Exception e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("  [ARM FINISHED] Stream closed safely with zero manual code.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: AUTOMATIC RESOURCE MANAGEMENT (ARM) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        byte[] sampleBytes = { 65, 66, 67, 68 }; // 'A', 'B', 'C', 'D'\r
        processStreamArm(sampleBytes);\r
\r
        System.out.println(">>> THE 3 PILLARS OF TRY-WITH-RESOURCES:");\r
        System.out.println("  1. Zero Boilerplate: No null checks, no explicit in.close(), no finally block needed.");\r
        System.out.println("  2. Guaranteed Closing: Executes close() whether the block finishes normally or throws an exception.");\r
        System.out.println("  3. AutoCloseable Invariant: Any class implementing 'java.lang.AutoCloseable' works seamlessly.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 1: Introduction to ARM\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARM / TRY-WITH-RESOURCES:\r
   - Syntax: 'try (Resource r = new Resource()) { ... }'\r
   - Automatically calls 'r.close()' upon exit.\r
   - Eliminates tedious manual finally blocks.\r
   - Guaranteed closing even during exceptions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is Automatic Resource Management (ARM) in Java and when was it introduced?",shortAnswer:"Introduced in Java 7 (Project Coin), ARM (also known as Try-with-Resources) is a language feature that automatically closes any resource declared inside the 'try (Resource r = ...)' parentheses at the end of the statement, eliminating the need for manual 'finally' blocks and 'close()' calls.",explanation:"Any class that implements java.lang.AutoCloseable can be used in ARM.",hint:"Introduced in Java 7; automatically closes resources declared in try parentheses.",level:"Beginner",codeExample:'try (InputStream is = new FileInputStream("file.txt")) { ... }'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Resource Management"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Introduction to Automatic Resource Management (ARM) / Try-with-Resources (Java 7+)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Revolutionize resource safety: learning how Java 7 Automatic Resource Management eliminates leak hazards and closes I/O handles automatically."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ArmIntroductionFoundationsDemo.java",highlightLines:[7,10,14,15,16,17,18]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ARM Foundations FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 004_004 Topic 1: ARM Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic1_arm_foundations_note.txt"})}),e.jsx(r,{note:"Always use try-with-resources for files, sockets, database connections, and scanners! It makes your code 50% shorter and 100% leak-proof! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 2: Try-with-Resources Syntax, Scope Mechanics & Optional catch/finally\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.BufferedReader;\r
import java.io.StringReader;\r
import java.io.IOException;\r
\r
public class TryWithResourcesSyntaxMechanicsDemo {\r
\r
    public static void readAcademyNotes(String content) {\r
        // Syntax: 'try (Declaration) { Body } [catch] [finally]'\r
        try (BufferedReader reader = new BufferedReader(new StringReader(content))) {\r
            String line;\r
            while ((line = reader.readLine()) != null) {\r
                System.out.println("  [NOTE LINE] " + line);\r
            }\r
            // 'reader' is automatically closed RIGHT HERE before any catch/finally block runs!\r
        } catch (IOException e) {\r
            System.out.println("  [CATCH] Handled read error: " + e.getMessage());\r
        } finally {\r
            System.out.println("  [FINALLY] Optional finally block executes AFTER resources are closed.\\n");\r
        }\r
\r
        // NOTE ON VARIABLE SCOPE:\r
        // 'reader' is in scope ONLY within the try block parentheses and body.\r
        // reader.readLine(); // COMPILE ERROR: Cannot find symbol 'reader'!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: TRY-WITH-RESOURCES SYNTAX & MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String syllabus = "Java Core Foundations\\nOOP Mastery in Barrackpore\\nException Handling";\r
        readAcademyNotes(syllabus);\r
\r
        System.out.println(">>> 3 SYNTACTICAL RULES:");\r
        System.out.println("  1. Scope of resource variable is strictly restricted to the 'try' body.");\r
        System.out.println("  2. 'close()' is called BEFORE any 'catch' or 'finally' block is executed.");\r
        System.out.println("  3. 'catch' and 'finally' blocks are completely OPTIONAL in try-with-resources!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 2: Try-with-Resources Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNTAX & EXECUTION ORDER:\r
   - Resource variable is scoped strictly to the try block.\r
   - Resource.close() is called BEFORE catch/finally.\r
   - 'catch' and 'finally' are completely optional.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"In what exact execution order does the JVM invoke 'close()' relative to 'catch' and 'finally' blocks in a Try-with-Resources statement?",shortAnswer:"The resource's 'close()' method is executed FIRST, immediately upon leaving the try block, BEFORE any matching 'catch' block or 'finally' block is entered. This guarantees that resources are closed before exception handlers attempt error recovery.",explanation:"A critical architectural sequence that guarantees clean state during catch recovery.",hint:"Resource close() executes BEFORE catch and finally blocks run.",level:"Intermediate",codeExample:"// Order: try_body → resource.close() → catch_block → finally_block"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Syntax Mechanics"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Try-with-Resources Syntax & Execution Mechanics"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the exact execution lifecycle: understanding block variable scoping, optional catch/finally clauses, and why resource teardown happens before error handlers run."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"TryWithResourcesSyntaxMechanicsDemo.java",highlightLines:[7,10,13,14,15,18,19,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ARM Syntax FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 004_004 Topic 2: ARM Syntax Mechanics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic2_arm_syntax_mechanics_note.txt"})}),e.jsx(r,{note:"Notice that in try-with-resources, the 'catch' and 'finally' blocks are completely optional! If you declare 'throws IOException' on your method, you can write 'try (Reader r = ...)' with NO catch and NO finally! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 3: The java.lang.AutoCloseable Interface: Single Method 'void close() throws Exception'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
// Custom class implementing the core Java AutoCloseable contract:\r
class BarrackporeLabTerminal implements AutoCloseable {\r
\r
    private final String terminalId;\r
\r
    public BarrackporeLabTerminal(String id) {\r
        this.terminalId = id;\r
        System.out.println("  [ACQUIRED] Lab terminal initialized: " + id);\r
    }\r
\r
    public void runCodingSession(String student) {\r
        System.out.println("  [RUNNING] " + student + " is compiling Java Core modules on " + terminalId);\r
    }\r
\r
    @Override\r
    public void close() throws Exception {\r
        System.out.println("  [AUTOCLOSE] Lab terminal " + terminalId + " session closed & resources freed.");\r
    }\r
}\r
\r
public class AutoCloseableInterfaceContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.lang.AutoCloseable CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Executing ARM with Custom AutoCloseable Resource:");\r
        try (BarrackporeLabTerminal terminal = new BarrackporeLabTerminal("TERM_BKP_01")) {\r
            terminal.runCodingSession("Swadeep Paul");\r
        } catch (Exception e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> THE AutoCloseable CONTRACT RULES:");\r
        System.out.println("  1. Located in 'java.lang' (No import needed).");\r
        System.out.println("  2. Single method: 'void close() throws Exception;'.");\r
        System.out.println("  3. Implementations should make close() IDEMPOTENT (safe to invoke multiple times).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 3: AutoCloseable Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AUTOCLOSEABLE SPECIFICATION:\r
   - Root interface for ARM: 'java.lang.AutoCloseable'.\r
   - Method: 'void close() throws Exception;'.\r
   - Implementers should narrow the throws clause if possible.\r
   - Must be idempotent (safe against double-closing).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the single method declared in 'java.lang.AutoCloseable' and what is its exception signature?",shortAnswer:"'void close() throws Exception;'. Because it declares 'throws Exception', custom implementers are encouraged to narrow this throws clause to a specific exception (e.g. 'throws IOException') or omit throws entirely if close() cannot fail.",explanation:"Implementations of close() should be idempotent (calling close() again has no side effects).",hint:"Declared in java.lang with method 'void close() throws Exception'.",level:"Beginner",codeExample:"public class MyResource implements AutoCloseable { public void close() {} }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.AutoCloseable"})," Interface: ",e.jsx("code",{className:"text-sky-400 font-mono",children:"void close() throws Exception"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Implement the foundational ARM interface: building custom managed resources, understanding idempotent cleanup guarantees, and narrowing exception signatures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"AutoCloseableInterfaceContractDemo.java",highlightLines:[7,9,17,18,19,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"AutoCloseable FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 004_004 Topic 3: AutoCloseable Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic3_autocloseable_contract_note.txt"})}),e.jsx(r,{note:"When implementing AutoCloseable, if your close() method doesn't throw any exceptions, declare 'public void close()' WITHOUT 'throws Exception'! That way callers don't need a try-catch for close()! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 4: The java.io.Closeable Interface: The Legacy I/O Sub-Interface of AutoCloseable\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.Closeable;\r
import java.io.IOException;\r
\r
public class CloseableVsAutoCloseableComparisonDemo {\r
\r
    // Implementing java.io.Closeable (Restricted strictly to IOException):\r
    public static class AcademyStreamPipe implements Closeable {\r
        @Override\r
        public void close() throws IOException {\r
            System.out.println("  [CLOSEABLE] AcademyStreamPipe closed via IOException contract.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: java.io.Closeable vs AutoCloseable - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+--------------------------+-------------------------------------+-------------------------------------+");\r
        System.out.println("| Feature                  | java.lang.AutoCloseable (Java 7+)   | java.io.Closeable (Java 5+)         |");\r
        System.out.println("+--------------------------+-------------------------------------+-------------------------------------+");\r
        System.out.println("| Package                  | java.lang                           | java.io                             |");\r
        System.out.println("| close() Exception        | throws Exception                    | throws IOException                  |");\r
        System.out.println("| Hierarchy Relationship   | Super-interface of Closeable        | Sub-interface of AutoCloseable      |");\r
        System.out.println("| Primary Target           | Any generic resource (DB, Lock, etc)| Strictly I/O byte/character streams |");\r
        System.out.println("| Idempotency Mandate      | Recommended                         | REQUIRED by specification           |");\r
        System.out.println("+--------------------------+-------------------------------------+-------------------------------------+");\r
\r
        System.out.println("\\n>>> Executing Closeable in Try-with-Resources:");\r
        try (AcademyStreamPipe pipe = new AcademyStreamPipe()) {\r
            System.out.println("  Transmitting bytes across Barrackpore network pipe...");\r
        } catch (IOException e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 4: Closeable vs AutoCloseable\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CLOSEABLE DIFFERENCES:\r
   - 'java.io.Closeable' extends 'java.lang.AutoCloseable'.\r
   - Narrows exception from 'Exception' to 'IOException'.\r
   - Dedicated specifically to I/O streams (FileInputStream, etc.).\r
   - Both work seamlessly with Try-with-Resources.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"What is the key difference between 'java.lang.AutoCloseable' and 'java.io.Closeable' in Java?",shortAnswer:"'java.io.Closeable' is a sub-interface of 'java.lang.AutoCloseable' retrofitted in Java 7. Its 'close()' method declares 'throws IOException' (narrower than AutoCloseable's 'throws Exception') and strictly requires idempotent closing. It is intended specifically for I/O streams.",explanation:"Closeable extends AutoCloseable for backward compatibility with pre-Java 7 I/O classes.",hint:"Closeable extends AutoCloseable and narrows the throws clause to IOException.",level:"Intermediate",codeExample:"public interface Closeable extends AutoCloseable { void close() throws IOException; }"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Interface Taxonomy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.io.Closeable"})," Interface (Sub-Interface with ",e.jsx("code",{className:"text-amber-400 font-mono",children:"IOException"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Compare interface specifications: understanding why ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Closeable"})," extends ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"AutoCloseable"})," and narrows exception propagation to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"IOException"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"CloseableVsAutoCloseableComparisonDemo.java",highlightLines:[7,10,13,14,15,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Closeable vs AutoCloseable FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:C,title:"Module 004_004 Topic 4: Closeable vs AutoCloseable",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic4_closeable_vs_autocloseable_note.txt"})}),e.jsx(r,{note:"If you are writing general resources (like Database connection pools or thread locks), implement AutoCloseable. If you are writing a byte or character stream, implement Closeable! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{j as T,v as a,k as b,N as c,O as d};
