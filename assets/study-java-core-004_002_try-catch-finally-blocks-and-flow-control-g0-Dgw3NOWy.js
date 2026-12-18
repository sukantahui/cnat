import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 0: The 'try' Block: Guarding Critical Execution Paths in Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class TryBlockGuardedExecutionDemo {\r
\r
    public static void processStudentTuition(String rawFeeInput) {\r
        System.out.println("  [ENTRY] Entering transaction processing routine...");\r
\r
        // The 'try' block marks the guarded section where exceptions might arise:\r
        try {\r
            System.out.println("  [GUARDED STEP 1] Attempting to parse fee: " + rawFeeInput);\r
            int feeAmount = Integer.parseInt(rawFeeInput); // Potential NumberFormatException!\r
\r
            System.out.println("  [GUARDED STEP 2] Calculating installments (12-month tenure)...");\r
            int monthlyPayment = feeAmount / 12; // Potential ArithmeticException!\r
\r
            System.out.println("  [GUARDED STEP 3] Monthly installment: " + monthlyPayment + " INR");\r
            System.out.println("  [SUCCESS] All guarded statements completed successfully.");\r
        } catch (NumberFormatException e) {\r
            System.out.println("  [RECOVERY] Invalid numeric fee format: '" + rawFeeInput + "'");\r
        }\r
\r
        System.out.println("  [EXIT] Exiting transaction routine safely.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE 'try' BLOCK GUARDED EXECUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Scenario 1: Valid input (All try statements execute smoothly):");\r
        processStudentTuition("12000");\r
\r
        System.out.println(">>> Scenario 2: Corrupted input (Execution aborts inside try and jumps to catch):");\r
        processStudentTuition("Invalid_Ten_Thousand");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 0: The 'try' Block\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'try' BLOCK:\r
   - Encloses statements that may throw exceptions.\r
   - Must be followed by at least one 'catch' block OR a 'finally' block.\r
   - If an error occurs, execution immediately exits the try block.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"What happens to the remaining statements inside a 'try' block if an exception is thrown on line 3?",shortAnswer:"The remaining statements in the 'try' block are immediately skipped (aborted). The JVM creates an exception object, stops execution of the try block, and jumps directly to the first matching 'catch' block (or propagates if no catch matches).",explanation:"Lines after the point of failure inside the try block are never executed.",hint:"Remaining statements in the try block are immediately bypassed upon failure.",level:"Beginner",codeExample:"try { doA(); doB(); /* fails here */ doC(); /* never runs */ } catch(...) {}"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Guarded Execution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"try"})," Block: Guarding Critical Code Sections"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master guarded code execution in Java: enclosing risky calculations, tracing immediate abort jumps, and isolating failure zones."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"TryBlockGuardedExecutionDemo.java",highlightLines:[7,12,13,14,16,17,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Try Block FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 004_002 Topic 0: The try Block",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic0_try_block_note.txt"})}),e.jsx(a,{note:"The try block is like an insurance policy for your code! You put only the statements that might fail inside it, keeping safe statements outside! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 1: The 'catch' Block: Exception Interception, Inspection & Stack Traces\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class CatchBlockInspectionDemo {\r
\r
    public static void inspectExceptionObject(String input) {\r
        try {\r
            int score = Integer.parseInt(input);\r
            System.out.println("  Parsed Score: " + score);\r
        } catch (NumberFormatException ex) {\r
            System.out.println(">>> 1. Intercepted Exception Object Inspection:");\r
            System.out.println("  ex.getClass().getName() : " + ex.getClass().getName());\r
            System.out.println("  ex.getMessage()         : " + ex.getMessage());\r
            System.out.println("  ex.getLocalizedMessage(): " + ex.getLocalizedMessage());\r
\r
            System.out.println("\\n>>> 2. Diagnostic Stack Trace Output (ex.printStackTrace()):");\r
            ex.printStackTrace(System.out); // Printing to stdout for display\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 'catch' BLOCK INSPECTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        inspectExceptionObject("BarrackporeGradeA");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 1: The 'catch' Block\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'catch' BLOCK:\r
   - Parameter specifies target exception type ('catch (IOException ex)').\r
   - Polymorphic: catches the declared type and all its subclasses.\r
   - Core methods: 'getMessage()', 'getCause()', 'printStackTrace()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What core diagnostic methods are available on the exception object caught inside a 'catch (Exception ex)' block?",shortAnswer:"1. 'ex.getMessage()': Returns the detailed descriptive error string. 2. 'ex.getClass().getName()': Returns the exact runtime exception type. 3. 'ex.getCause()': Returns the underlying chained root cause. 4. 'ex.printStackTrace()': Prints the complete call-stack history leading up to the point of failure.",explanation:"Logging these diagnostics with SLF4J/Logback is essential in enterprise systems.",hint:"getMessage(), getCause(), and printStackTrace() provide full diagnostic context.",level:"Beginner",codeExample:'catch (Exception e) { log.error("Operation failed: {}", e.getMessage(), e); }'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Exception Interception"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"catch"})," Block: Intercepting & Inspecting Exception Diagnostics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Intercept errors with surgical precision: extracting descriptive messages via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"getMessage()"})," and logging call-stack execution paths."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"CatchBlockInspectionDemo.java",highlightLines:[7,10,11,13,14,15,16,17,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Catch Block FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_002 Topic 1: The catch Block",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic1_catch_block_note.txt"})}),e.jsx(a,{note:"Never leave an empty catch block: 'catch (Exception e) {}'! That is called 'swallowing the exception' and it makes debugging impossible when something fails silently in production! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 2: Execution Flow Comparison: Normal Execution vs Exception Branching\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ExecutionFlowComparisonDemo {\r
\r
    public static void executeFlowTrace(int divisor) {\r
        System.out.println("  [1] Statement BEFORE try block");\r
\r
        try {\r
            System.out.println("  [2] Inside try block - Step A");\r
            int result = 100 / divisor; // Fails if divisor is 0!\r
            System.out.println("  [3] Inside try block - Step B (Calculated: " + result + ")");\r
        } catch (ArithmeticException ex) {\r
            System.out.println("  [4] Inside catch block - Handled ArithmeticException!");\r
        }\r
\r
        System.out.println("  [5] Statement AFTER try-catch block\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: EXECUTION FLOW COMPARISON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CASE A: NO EXCEPTION OCCURS (divisor = 2):");\r
        System.out.println("Expected Sequence: 1 -> 2 -> 3 -> 5 (Catch is skipped)");\r
        executeFlowTrace(2);\r
\r
        System.out.println(">>> CASE B: EXCEPTION OCCURS (divisor = 0):");\r
        System.out.println("Expected Sequence: 1 -> 2 -> (Aborts 3) -> 4 -> 5");\r
        executeFlowTrace(0);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 2: Execution Flow Control\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FLOW CONTROL RULES:\r
   - Success Case: try block runs to completion → catch skipped → post-code runs.\r
   - Failure Case: try block aborts at failure → catch runs → post-code runs.\r
   - Uncaught Error: try aborts → method terminates abruptly → exception propagates.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"In standard try-catch execution flow, what is the exact statement sequence when an exception is thrown on step 2 of a 3-step try block?",shortAnswer:"1. Step 1 (runs). 2. Step 2 (fails and throws exception). 3. Step 3 inside try is SKIPPED. 4. Matching 'catch' block executes. 5. Code continues sequentially with statements AFTER the try-catch structure.",explanation:"Guarantees graceful continuation rather than abrupt process termination.",hint:"Statements after the failure in try are skipped; catch executes; execution continues after catch.",level:"Beginner",codeExample:"// Flow: try_step1 → try_step2 (fails) → catch_block → post_statements"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Flow Tracing"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Execution Flow: Normal Execution vs Exception Branching"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace step-by-step JVM execution paths: contrasting normal completed try blocks against immediate abort jumps to catch handlers and post-block recovery."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"ExecutionFlowComparisonDemo.java",highlightLines:[7,10,12,13,14,15,16,17,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Execution Flow FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:m,title:"Module 004_002 Topic 2: Execution Flow",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic2_execution_flow_note.txt"})}),e.jsx(a,{note:"Notice that in both Case A and Case B, statement [5] after the try-catch block executes! That proves try-catch protects your application from crashing! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 3: Multiple Catch Blocks: Handling Diverse Failure Scenarios Independently\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class MultipleCatchBlocksDemo {\r
\r
    public static void executeMultiScenario(String[] rawInputs, int index) {\r
        System.out.printf("  [INVOCATION] Array Length: %d, Accessing Index: %d%n", rawInputs.length, index);\r
\r
        try {\r
            // Risky Operation 1: Array access (May throw ArrayIndexOutOfBoundsException)\r
            String targetElement = rawInputs[index];\r
\r
            // Risky Operation 2: String length on potential null (May throw NullPointerException)\r
            int len = targetElement.length();\r
\r
            // Risky Operation 3: Number parsing (May throw NumberFormatException)\r
            int parsedScore = Integer.parseInt(targetElement);\r
\r
            // Risky Operation 4: Division (May throw ArithmeticException)\r
            int bonus = 100 / parsedScore;\r
\r
            System.out.println("  [SUCCESS] Calculated Bonus: " + bonus);\r
\r
        } catch (ArrayIndexOutOfBoundsException e) {\r
            System.out.println("  [HANDLER 1] Invalid array index provided: " + e.getMessage());\r
        } catch (NullPointerException e) {\r
            System.out.println("  [HANDLER 2] Found null element at index " + index);\r
        } catch (NumberFormatException e) {\r
            System.out.println("  [HANDLER 3] Cannot parse string to integer: " + e.getMessage());\r
        } catch (ArithmeticException e) {\r
            System.out.println("  [HANDLER 4] Cannot divide bonus by zero score!");\r
        }\r
\r
        System.out.println("  [STATUS] Finished handling scenario.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: MULTIPLE CATCH BLOCKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String[] batchData = { "50", "0", "Naihati", null };\r
\r
        System.out.println(">>> Scenario 1 (Valid calculation):");\r
        executeMultiScenario(batchData, 0); // 100 / 50 = 2\r
\r
        System.out.println(">>> Scenario 2 (ArithmeticException):");\r
        executeMultiScenario(batchData, 1); // 100 / 0\r
\r
        System.out.println(">>> Scenario 3 (NumberFormatException):");\r
        executeMultiScenario(batchData, 2); // parse "Naihati"\r
\r
        System.out.println(">>> Scenario 4 (NullPointerException):");\r
        executeMultiScenario(batchData, 3); // null.length()\r
\r
        System.out.println(">>> Scenario 5 (ArrayIndexOutOfBoundsException):");\r
        executeMultiScenario(batchData, 99); // index 99 out of bounds\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 3: Multiple Catch Blocks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE CATCH RULES:\r
   - A single try block can have multiple catch blocks.\r
   - Evaluated from top to bottom.\r
   - Exactly one matching catch block executes.\r
   - Allows independent recovery actions per failure type.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How does the JVM select which 'catch' block to execute when multiple catch blocks are chained after a single 'try'?",shortAnswer:"The JVM checks the catch blocks in TOP-TO-BOTTOM sequential order. It executes the FIRST catch block whose declared exception type matches or is a superclass of the thrown exception object. Only ONE catch block is ever executed per try invocation.",explanation:"Once a matching catch block finishes, all subsequent catch blocks are skipped.",hint:"Evaluated top-to-bottom; exactly one matching catch block executes.",level:"Beginner",codeExample:"try { ... } catch (TypeA a) { ... } catch (TypeB b) { ... }"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Specialized Handlers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Multiple ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"catch"})," Blocks: Handling Diverse Failure Scenarios Independently"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build multi-lane error recovery: routing array index bounds, null pointers, and number format errors to dedicated recovery handlers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"MultipleCatchBlocksDemo.java",highlightLines:[7,10,13,16,19,22,26,28,30,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Multiple Catch FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 004_002 Topic 3: Multiple Catch Blocks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic3_multiple_catch_blocks_note.txt"})}),e.jsx(a,{note:"Multiple catch blocks allow you to tailor your response! For a NumberFormatException, you ask the user to re-type the input; for a DatabaseException, you reconnect! Different problems get different solutions! — Sukanta Hui"})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 4: Catch Block Ordering Rule: Specific Subclasses MUST Precede General Superclasses\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.FileInputStream;\r
import java.io.FileNotFoundException;\r
import java.io.IOException;\r
\r
public class CatchBlockOrderingRuleDemo {\r
\r
    public static void loadAcademyResource(String path) {\r
        try {\r
            FileInputStream fis = new FileInputStream(path);\r
            fis.read();\r
            fis.close();\r
        }\r
        // RULE: Most specific subclass (FileNotFoundException) MUST come FIRST:\r
        catch (FileNotFoundException fnf) {\r
            System.out.println("  [SPECIFIC CATCH 1] File does not exist: " + fnf.getMessage());\r
        }\r
        // General superclass (IOException) MUST follow after its subclasses:\r
        catch (IOException ioe) {\r
            System.out.println("  [GENERAL CATCH 2] General I/O transmission failure: " + ioe.getMessage());\r
        }\r
        // Ultimate root application catch (Exception) comes LAST:\r
        catch (Exception ex) {\r
            System.out.println("  [FALLBACK CATCH 3] Unexpected general error: " + ex.getMessage());\r
        }\r
\r
        /*\r
         * ILLEGAL ORDERING DEMONSTRATION (Causes Compile Error):\r
         *\r
         * catch (IOException ioe) { ... }\r
         * catch (FileNotFoundException fnf) { ... }\r
         *\r
         * COMPILE ERROR: "exception java.io.FileNotFoundException has already been caught"\r
         * Because IOException catches all its subclasses, making FileNotFoundException unreachable!\r
         */\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CATCH BLOCK ORDERING RULE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Executing Properly Ordered Catch Blocks:");\r
        loadAcademyResource("non_existent_file.dat");\r
\r
        System.out.println("\\n>>> THE GOLDEN ORDERING RULE:");\r
        System.out.println("  Subclass (Child) FIRST -> Superclass (Parent) SECOND -> Root (Ancestor) LAST!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 4: Catch Block Ordering Rule\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ORDERING MANDATE:\r
   - Child/Subclass MUST come BEFORE Parent/Superclass.\r
   - Example: 'FileNotFoundException' → 'IOException' → 'Exception'.\r
   - Inverting the order results in a compile-time "unreachable code" error.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What happens if a developer places 'catch (IOException e)' BEFORE 'catch (FileNotFoundException e)' in Java?",shortAnswer:"The Java compiler generates a COMPILE ERROR: 'exception java.io.FileNotFoundException has already been caught'. Because 'FileNotFoundException' is a subclass of 'IOException', the first catch block would intercept all file errors, making the second catch block completely unreachable dead code.",explanation:"The compiler strictly enforces the Subclass-First ordering rule for catch blocks.",hint:"Causes a compile error because the subclass catch block becomes unreachable.",level:"Beginner",codeExample:"// Order: catch (FileNotFoundException e) {} catch (IOException e) {}"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Ordering Rule"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Ordering Rule for Multiple Catch Blocks: Subclasses MUST Precede Superclasses"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Avoid unreachable catch block compile errors: mastering the Child-First, Parent-Second hierarchy sorting rule for resilient error interceptors."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:k,title:"CatchBlockOrderingRuleDemo.java",highlightLines:[7,14,15,18,19,22,23,26,27,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Catch Ordering FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 004_002 Topic 4: Catch Block Ordering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic4_catch_ordering_rule_note.txt"})}),e.jsx(a,{note:"Think of catch blocks like a filter net: you place the finest net (subclass) on top, and the coarsest net (Exception) at the bottom! If you put the big net on top, nothing reaches the smaller net! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{A as T,I as a,w as b,F as c,v as d};
