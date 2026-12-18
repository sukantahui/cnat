import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 5: Automatic Resource Teardown Sequence: Reverse Order of Declaration\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
class InstrumentedResource implements AutoCloseable {\r
    private final String name;\r
\r
    public InstrumentedResource(String name) {\r
        this.name = name;\r
        System.out.println("  [INITIALIZED 1st/2nd/3rd] Opened: " + name);\r
    }\r
\r
    @Override\r
    public void close() {\r
        System.out.println("  [CLOSED IN REVERSE ORDER] Closed: " + name);\r
    }\r
}\r
\r
public class ReverseOrderTeardownSequenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: REVERSE ORDER OF DECLARATION CLOSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Initializing 3 Resources in Order: A -> B -> C:");\r
        try (\r
            InstrumentedResource resA = new InstrumentedResource("Resource_A_DatabaseConnection");\r
            InstrumentedResource resB = new InstrumentedResource("Resource_B_StatementQuery");\r
            InstrumentedResource resC = new InstrumentedResource("Resource_C_ResultSetCursor")\r
        ) {\r
            System.out.println("\\n  [INSIDE TRY BODY] Performing business logic with A, B, and C...\\n");\r
        }\r
\r
        System.out.println("\\n>>> WHY REVERSE ORDER (LIFO: C -> B -> A)?");\r
        System.out.println("  - Resource C (ResultSet) depends on Resource B (Statement), which depends on Resource A (Connection).");\r
        System.out.println("  - Closing in REVERSE order ensures dependent child resources close cleanly BEFORE parent dependencies terminate!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 5: Reverse Order Teardown\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TEARDOWN SEQUENCE:\r
   - Declaration Order: Res1 → Res2 → Res3.\r
   - Closing Order: Res3.close() → Res2.close() → Res1.close().\r
   - Protects dependent child resources against premature parent termination.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"In what order are resources closed when multiple resources are declared in a single Try-with-Resources statement?",shortAnswer:"Resources are closed in the exact REVERSE ORDER of their declaration (Last-In, First-Out / LIFO). If declared as 'resA', 'resB', 'resC', they will be closed in the order 'resC.close()', 'resB.close()', and finally 'resA.close()'.",explanation:"Ensures dependent child objects (like ResultSet) close before parent objects (Connection) close.",hint:"Closed in reverse order of declaration (LIFO).",level:"Beginner",codeExample:"try (A a = new A(); B b = new B()) { ... } // b closes first, then a"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"LIFO Teardown"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Automatic Invocation of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"close()"})," in Reverse Order of Declaration"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand dependency-aware resource teardown: discovering why the JVM guarantees Last-In-First-Out closing sequence to protect dependent stream pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:a,title:"ReverseOrderTeardownSequenceDemo.java",highlightLines:[7,13,14,25,26,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Reverse Order FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 004_004 Topic 5: Reverse Order Teardown",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic5_reverse_order_teardown_note.txt"})}),e.jsx(s,{note:"If you open a Database Connection first and then a ResultSet second, you MUST close the ResultSet first before closing the Connection! Try-with-resources handles this automatically in reverse order! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 6: Managing Multiple Resources in a Single Statement: Semicolon Syntax\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.IOException;\r
\r
public class MultipleResourcesSemicolonSyntaxDemo {\r
\r
    public static void processDataTransformation(byte[] rawData) {\r
        System.out.println("  [PIPELINE START] Opening multiple stream resources...");\r
\r
        // Separating multiple resource declarations with semicolons ';' (Trailing semicolon is optional):\r
        try (\r
            ByteArrayInputStream inStream = new ByteArrayInputStream(rawData);\r
            ByteArrayOutputStream outStream = new ByteArrayOutputStream();\r
        ) {\r
            int byteVal;\r
            while ((byteVal = inStream.read()) != -1) {\r
                outStream.write(Character.toUpperCase(byteVal)); // Transform to uppercase\r
            }\r
\r
            System.out.println("  [TRANSFORMED DATA] " + outStream.toString());\r
            System.out.println("  [STATUS] Both inStream and outStream will now close automatically.");\r
\r
        } catch (IOException e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("  [PIPELINE COMPLETE] Resources released cleanly.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: MULTIPLE RESOURCES SEMICOLON SYNTAX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        byte[] input = "barrackpore academy java tutorial".getBytes();\r
        processDataTransformation(input);\r
\r
        System.out.println(">>> SYNTAX RULES FOR MULTIPLE RESOURCES:");\r
        System.out.println("  1. Each resource declaration must be separated by a semicolon ';'.");\r
        System.out.println("  2. The trailing semicolon after the last resource is optional in Java 7+.");\r
        System.out.println("  3. All declared resources must implement AutoCloseable.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 6: Multiple Resources Semicolon Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE RESOURCES SYNTAX:\r
   - Separate declarations with semicolons: 'try (Res1 r1 = ...; Res2 r2 = ...)'.\r
   - Both resources are scoped to the try block.\r
   - Automatically closed in reverse order upon completion.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"How do you declare multiple AutoCloseable resources inside a single Try-with-Resources header?",shortAnswer:"Separate each resource declaration with a semicolon ';' inside the try parentheses: 'try (ResourceA a = new ResourceA(); ResourceB b = new ResourceB()) { ... }'. The trailing semicolon after the final resource is optional.",explanation:"All resources in the header will be closed in reverse order of declaration upon exit.",hint:"Separate declarations using semicolons ';' inside the try parentheses.",level:"Beginner",codeExample:"try (InputStream in = ...; OutputStream out = ...) { ... }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Multi-Resource ARM"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Managing Multiple Resources in a Single Statement: Semicolon Syntax"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Coordinate complex data streams: declaring input and output pipelines in a single unified try statement separated by semicolons."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"MultipleResourcesSemicolonSyntaxDemo.java",highlightLines:[7,10,15,16,17,18,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Multiple Resources FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 004_004 Topic 6: Multiple Resources ARM",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic6_multiple_resources_arm_note.txt"})}),e.jsx(s,{note:"You can declare as many resources as you want inside try (...) separated by semicolons! Java will track every single one and close them all cleanly! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 7: Java 9 Enhancement: Using Pre-Declared 'Effectively Final' Variables in ARM\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.InputStream;\r
\r
public class Java9EffectivelyFinalArmDemo {\r
\r
    public static void executeJava9Arm(InputStream existingStream) {\r
        System.out.println("  [JAVA 9 ARM] Managing external stream parameter directly...");\r
\r
        // JAVA 9 ENHANCEMENT: Passing an already-instantiated, effectively final variable directly!\r
        // (In Java 7/8, you were forced to create a redundant variable: 'try (InputStream s = existingStream)')\r
        try (existingStream) {\r
            int first = existingStream.read();\r
            System.out.println("  Read byte value: " + first);\r
        } catch (Exception e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("  [SUCCESS] External stream closed cleanly.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: JAVA 9 EFFECTIVELY FINAL ARM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        byte[] payload = { 101, 102, 103 };\r
        InputStream stream = new ByteArrayInputStream(payload); // 'stream' is effectively final (never reassigned)\r
\r
        System.out.println(">>> Passing pre-declared stream to Java 9 Try-with-Resources:");\r
        executeJava9Arm(stream);\r
\r
        System.out.println(">>> THE JAVA 9 IMPROVEMENT:");\r
        System.out.println("  - Prior to Java 9, try-with-resources required a fresh variable declaration: 'try (Reader r = reader)'.");\r
        System.out.println("  - Java 9+ allows writing 'try (reader)' directly, provided 'reader' is final or effectively final!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 7: Java 9 ARM Enhancement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 9 ARM ENHANCEMENT:\r
   - Pre-Java 9: 'try (Resource r = externalRes)' (Required declaration).\r
   - Java 9+: 'try (externalRes)' (Direct reference allowed).\r
   - Constraint: Variable must be final or effectively final.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What major syntactic enhancement was introduced in Java 9 for Try-with-Resources statements?",shortAnswer:"Java 9 allows passing previously declared 'final' or 'effectively final' resource variables directly into the try parentheses (e.g. 'try (myStream) { ... }'). In Java 7 and 8, developers were forced to create redundant alias declarations inside the header (e.g. 'try (InputStream s = myStream) { ... }').",explanation:"Eliminates duplicate variable declarations when resources are initialized outside the try statement.",hint:"Allows passing pre-existing final/effectively final variables directly without re-declaration.",level:"Intermediate",codeExample:"Reader r = getReader(); try (r) { ... } // Legal in Java 9+"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java 9 Modernization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 9 Enhancement: Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Effectively Final"})," Variables in ARM"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Clean up modern codebases: leveraging Java 9 syntax to pass pre-declared effectively final resource handles directly into try-with-resources headers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:m,title:"Java9EffectivelyFinalArmDemo.java",highlightLines:[7,10,13,14,15,16,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java 9 ARM FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 004_004 Topic 7: Java 9 ARM",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic7_java9_arm_note.txt"})}),e.jsx(s,{note:"If a method takes an open stream parameter, in Java 9+ you can write 'try (stream)' directly without creating a dummy second variable! Much cleaner! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 8: Suppressed Exceptions: Preserving Primary Business Exceptions in ARM\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
// A resource whose close() method also fails:\r
class FailingResource implements AutoCloseable {\r
    private final String id;\r
\r
    public FailingResource(String id) { this.id = id; }\r
\r
    public void doBusinessTask() {\r
        System.out.println("  [TASK EXECUTING] Executing primary calculation on " + id);\r
        throw new IllegalStateException("PRIMARY FAILURE: Calculation calculation formula invalid in Barrackpore!");\r
    }\r
\r
    @Override\r
    public void close() {\r
        System.out.println("  [CLOSING...] Attempting to close " + id);\r
        throw new RuntimeException("SECONDARY FAILURE: Network socket crashed during close()!");\r
    }\r
}\r
\r
public class SuppressedExceptionsCaptureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SUPPRESSED EXCEPTIONS CAPTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Executing ARM where BOTH try-body AND close() throw exceptions:");\r
        try (FailingResource res = new FailingResource("RES_BKP_01")) {\r
            res.doBusinessTask();\r
        } catch (Exception primaryEx) {\r
            System.out.println("\\n>>> 1. PRIMARY EXCEPTION PRESERVED:");\r
            System.out.println("  Class   : " + primaryEx.getClass().getSimpleName());\r
            System.out.println("  Message : " + primaryEx.getMessage());\r
\r
            System.out.println("\\n>>> 2. INSPECTING SUPPRESSED SECONDARY EXCEPTIONS (Throwable.getSuppressed()):");\r
            Throwable[] suppressedArray = primaryEx.getSuppressed();\r
            System.out.println("  Total Suppressed Exceptions Count: " + suppressedArray.length);\r
\r
            for (Throwable sup : suppressedArray) {\r
                System.out.println("  - Suppressed Class   : " + sup.getClass().getSimpleName());\r
                System.out.println("  - Suppressed Message : " + sup.getMessage());\r
            }\r
        }\r
\r
        System.out.println("\\n>>> WHY SUPPRESSED EXCEPTIONS WIN OVER LEGACY FINALLY:");\r
        System.out.println("  In legacy finally, the secondary close() error ERASED the primary business error.");\r
        System.out.println("  In ARM, Java preserves the primary error and attaches secondary errors via addSuppressed()!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 8: Suppressed Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUPPRESSED EXCEPTIONS:\r
   - Primary Exception = Error from try block (preserved).\r
   - Suppressed Exception = Error from close() method (attached).\r
   - Access via 'ex.getSuppressed()'.\r
   - Eliminates legacy exception masking.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is a 'Suppressed Exception' in Java Try-with-Resources and how do you access it?",shortAnswer:"When both the 'try' block and the automatic 'close()' method throw exceptions, the JVM preserves the try block's exception as the PRIMARY exception. The exception thrown by 'close()' is attached to the primary exception as a 'Suppressed Exception'. You access them via 'primaryException.getSuppressed()'.",explanation:"Introduced in Java 7 to solve the critical legacy flaw of exception masking in finally blocks.",hint:"The primary try exception is kept; secondary close() errors are attached and retrieved via getSuppressed().",level:"Intermediate",codeExample:'for (Throwable s : ex.getSuppressed()) { log.warn("Suppressed error: ", s); }'}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Diagnostic Preservation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Suppressed Exceptions: Capturing Secondary ",e.jsx("code",{className:"text-amber-400 font-mono",children:"close()"})," Failures"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master deep exception diagnostics: understanding how try-with-resources attaches secondary teardown errors as suppressed exceptions to the primary business fault."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:h,title:"SuppressedExceptionsCaptureDemo.java",highlightLines:[7,10,11,16,17,26,27,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Suppressed Exceptions FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 004_004 Topic 8: Suppressed Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic8_suppressed_exceptions_note.txt"})}),e.jsx(s,{note:"Before Java 7, if close() failed in finally, it completely erased your original database calculation error! With Suppressed Exceptions, you get both errors in your log file! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 004_004: Try-with-Resources & AutoCloseable\r
 * Topic 9: Programmatic Inspection of Suppressed Exceptions using Throwable.getSuppressed()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ProgrammaticSuppressedInspectionDemo {\r
\r
    // Simulating multiple resources failing during close():\r
    public static class FlawedResource implements AutoCloseable {\r
        private final String resourceName;\r
\r
        public FlawedResource(String name) { this.resourceName = name; }\r
\r
        public void execute() {\r
            throw new RuntimeException("Primary failure in " + resourceName + " business execution!");\r
        }\r
\r
        @Override\r
        public void close() {\r
            throw new RuntimeException("Close failure in " + resourceName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: PROGRAMMATIC getSuppressed() INSPECTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        try (\r
            FlawedResource r1 = new FlawedResource("Resource_Alpha");\r
            FlawedResource r2 = new FlawedResource("Resource_Beta")\r
        ) {\r
            r1.execute();\r
        } catch (Exception ex) {\r
            System.out.println(">>> 1. PRIMARY ROOT EXCEPTION:");\r
            System.out.println("  Class   : " + ex.getClass().getName());\r
            System.out.println("  Message : " + ex.getMessage());\r
\r
            System.out.println("\\n>>> 2. ITERATING ALL SUPPRESSED EXCEPTIONS:");\r
            Throwable[] suppressed = ex.getSuppressed();\r
            System.out.println("  Suppressed Count: " + suppressed.length);\r
\r
            for (int i = 0; i < suppressed.length; i++) {\r
                System.out.printf("  [%d] Suppressed Message: %s%n", i + 1, suppressed[i].getMessage());\r
            }\r
\r
            System.out.println("\\n>>> 3. PRINTING COMPOSITE STACK TRACE:");\r
            ex.printStackTrace(System.out); // Built-in printStackTrace automatically includes suppressed lines!\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_004: Try-with-Resources & AutoCloseable\r
Topic 9: getSuppressed Inspection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. getSuppressed() API:\r
   - Returns 'Throwable[]' array of suppressed secondary errors.\r
   - 'ex.addSuppressed(secondaryEx)' used internally by ARM.\r
   - 'printStackTrace()' formats suppressed errors automatically.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"How does 'Throwable.printStackTrace()' format and render Suppressed Exceptions in the console?",shortAnswer:"'Throwable.printStackTrace()' automatically formats all suppressed exceptions beneath the primary stack trace, prefixing each suppressed exception with 'Suppressed: ...' and indenting its associated call stack, guaranteeing full diagnostic visibility without extra logging code.",explanation:"Seamlessly supported across standard JDK logging tools and production APM agents.",hint:"Automatically outputs 'Suppressed: ...' sections beneath the primary stack trace.",level:"Intermediate",codeExample:"ex.printStackTrace(); // Built-in support prints both primary and suppressed traces"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Diagnostic Inspection"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inspecting Suppressed Exceptions using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Throwable.getSuppressed()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Inspect multi-tiered runtime failures: iterating suppressed arrays, parsing chained teardown faults, and reading composite stack trace output."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:E,title:"ProgrammaticSuppressedInspectionDemo.java",highlightLines:[7,13,14,18,19,27,28,38,39,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Suppressed Inspection FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 004_004 Topic 9: getSuppressed Inspection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_004_topic9_suppressed_inspection_note.txt"})}),e.jsx(s,{note:"When debugging production logs in Barrackpore, look for 'Suppressed:' lines right under the main exception! They tell you which resource failed during closing! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{N as T,C as a,j as b,O as c,k as d};
