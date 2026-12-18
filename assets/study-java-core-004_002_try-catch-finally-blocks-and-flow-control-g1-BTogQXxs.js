import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 5: Java 7 Multi-Catch Syntax: Combining Disjoint Exceptions in a Single Block\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.IOException;\r
import java.sql.SQLException;\r
\r
public class Java7MultiCatchSyntaxDemo {\r
\r
    public static void executeDatabaseAndIoPipeline(boolean failWithSql) throws IOException, SQLException {\r
        if (failWithSql) {\r
            throw new SQLException("Failed to connect to PostgreSQL at Barrackpore hub!");\r
        } else {\r
            throw new IOException("Failed to write transaction receipt to storage disk!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: JAVA 7 MULTI-CATCH SYNTAX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // JAVA 7 MULTI-CATCH: Using the pipe '|' operator to handle multiple exception types together:\r
        try {\r
            executeDatabaseAndIoPipeline(true);\r
        } catch (IOException | SQLException ex) {\r
            System.out.println(">>> 1. Intercepted Error in Multi-Catch Handler:");\r
            System.out.println("  Class Type   : " + ex.getClass().getSimpleName());\r
            System.out.println("  Error Message: " + ex.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> 2. Multi-Catch Constraint Rule:");\r
        System.out.println("  The piped exception types MUST be DISJOINT (siblings in hierarchy).");\r
        System.out.println("  Writing 'catch (FileNotFoundException | IOException ex)' is a COMPILE ERROR because they have an inheritance relationship!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 5: Java 7 Multi-Catch Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTI-CATCH RULES (Java 7+):\r
   - Syntax: 'catch (IOException | SQLException ex)'\r
   - Eliminates duplicate logging and recovery code.\r
   - Piped exceptions MUST be disjoint (no inheritance relationship).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What is the Java 7 Multi-Catch syntax and what rule governs the exception types combined with the pipe '|' operator?",shortAnswer:"Multi-Catch allows combining multiple exception types in a single catch parameter: 'catch (TypeA | TypeB ex)'. Rule: The combined exception types MUST be DISJOINT (they cannot have an inheritance relationship where one is a subclass of another, e.g. 'catch (FileNotFoundException | IOException ex)' is illegal).",explanation:"Introduced in Project Coin (Java 7) to drastically reduce duplicated error-handling boilerplate.",hint:"Uses the pipe '|' operator; combined types must not inherit from each other.",level:"Beginner",codeExample:"try { ... } catch (IOException | SQLException ex) { log.error(ex); }"}];function s(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java 7 Multi-Catch"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 7 Multi-Catch Syntax: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"catch (IOException | SQLException ex)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Eliminate repetitive error-handling boilerplate: using the pipe operator to catch disjoint exception siblings and understanding type hierarchy constraints."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"Java7MultiCatchSyntaxDemo.java",highlightLines:[7,10,11,12,13,23,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Multi-Catch FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 004_002 Topic 5: Java 7 Multi-Catch",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic5_multi_catch_syntax_note.txt"})}),e.jsx(a,{note:"Before Java 7, if you had 5 different exceptions requiring the same logger statement, you had to copy-paste 5 identical catch blocks! Multi-catch lets you combine them with '|' into 1 clean block! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:s},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 6: Why the Multi-Catch Exception Parameter is Implicitly Final\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.IOException;\r
import java.sql.SQLException;\r
\r
public class MultiCatchImplicitlyFinalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: MULTI-CATCH IMPLICITLY FINAL PARAMETER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Traditional Single-Catch: The parameter is NOT final (reassignment is allowed, though discouraged):\r
        try {\r
            throw new IOException("Original I/O Exception");\r
        } catch (IOException singleEx) {\r
            System.out.println(">>> 1. Single-Catch parameter reassignment:");\r
            singleEx = new IOException("Reassigned I/O Exception"); // Legal in single-catch!\r
            System.out.println("  singleEx: " + singleEx.getMessage());\r
        }\r
\r
        // 2. Java 7 Multi-Catch: The parameter is strictly and implicitly FINAL:\r
        try {\r
            if (System.currentTimeMillis() > 0) throw new SQLException("Database connection dropped!");\r
            else throw new IOException("Disk failure!");\r
        } catch (IOException | SQLException multiEx) {\r
            System.out.println("\\n>>> 2. Multi-Catch parameter is IMPLICITLY FINAL:");\r
            System.out.println("  multiEx: " + multiEx.getMessage());\r
\r
            // COMPILE ERROR if we attempt reassignment:\r
            // multiEx = new SQLException("Another SQL error"); // Error: Cannot assign a value to final variable multiEx!\r
        }\r
\r
        System.out.println("\\n>>> WHY IS MULTI-CATCH PARAMETER FINAL?");\r
        System.out.println("  Because 'multiEx' has a union type (IOException | SQLException).");\r
        System.out.println("  If reassignment were permitted, you could assign an IOException into a variable that was actually handling an SQLException, destroying type safety!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 6: Multi-Catch Implicitly Final\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FINAL PARAMETER RULE:\r
   - Single-catch parameter can be reassigned (bad practice).\r
   - Multi-catch parameter is IMPLICITLY FINAL.\r
   - Reassignment causes immediate compile error.\r
   - Preserves static type safety across union types.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why is the exception parameter in a Java Multi-Catch block ('catch (IOException | SQLException ex)') implicitly final?",shortAnswer:"Because the parameter 'ex' has a static union type. If reassignment were allowed, client code could assign an instance of 'IOException' to 'ex' while the active runtime branch was actually handling an 'SQLException', which would break static type safety and compiler type verification.",explanation:"Therefore, the Java language specification mandates that multi-catch parameters are implicitly final.",hint:"Prevents assigning one union type instance into an incompatible active branch.",level:"Intermediate",codeExample:"// multiEx = new SQLException(); // COMPILE ERROR: Cannot reassign final variable"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Type Safety Guard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Multi-Catch Exception Parameter is Implicitly ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"final"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Explore JVM type safety invariants: understanding why Java strictly forbids reassigning union-type multi-catch parameters and preserves compiler integrity."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MultiCatchImplicitlyFinalDemo.java",highlightLines:[7,14,15,17,18,23,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Implicitly Final FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 004_002 Topic 6: Multi-Catch Implicitly Final",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic6_multicatch_final_note.txt"})}),e.jsx(a,{note:"Even though you don't write the keyword 'final', the multi-catch variable is 100% final! The compiler guarantees you cannot reassign it! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 7: The 'finally' Block: Guaranteed Resource Cleanup & Teardown Invariant\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class FinallyBlockGuaranteedCleanupDemo {\r
\r
    public static void executeDatabaseTransaction(boolean triggerError) {\r
        System.out.println("  [STEP 1] Acquiring Barrackpore database connection lock...");\r
\r
        try {\r
            System.out.println("  [STEP 2] Executing student fee transaction...");\r
            if (triggerError) {\r
                throw new RuntimeException("Network link to Naihati bank server dropped!");\r
            }\r
            System.out.println("  [STEP 3] Transaction committed successfully.");\r
        } catch (RuntimeException e) {\r
            System.out.println("  [STEP 4] Catch block: Logged failure (" + e.getMessage() + ")");\r
        } finally {\r
            // THE GUARANTEED INVARIANT: Always executes regardless of success or failure!\r
            System.out.println("  [FINALLY CLEANUP] Connection lock released. File handles flushed.");\r
        }\r
\r
        System.out.println("  [STEP 5] Transaction method finished.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: THE 'finally' BLOCK GUARANTEE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> RUN 1: SUCCESSFUL EXECUTION (Finally executes after try):");\r
        executeDatabaseTransaction(false);\r
\r
        System.out.println(">>> RUN 2: FAILED EXECUTION (Finally executes after catch):");\r
        executeDatabaseTransaction(true);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 7: The 'finally' Block\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'finally' GUARANTEE:\r
   - Always executes after 'try' or 'catch'.\r
   - Dedicated exclusively to cleanup and resource closing.\r
   - Executes even if an unhandled exception propagates.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the primary purpose of the 'finally' block in Java exception handling?",shortAnswer:"The 'finally' block provides a guaranteed execution guarantee for cleanup and resource release code (such as closing database connections, flushing file buffers, or releasing locks). It ALWAYS executes whether an exception occurs or not, and whether an exception is caught or uncaught.",explanation:"Ensures no resource leaks occur even under unexpected runtime faults.",hint:"Guarantees resource teardown execution regardless of whether an exception occurred.",level:"Beginner",codeExample:"try { open(); } catch(...) { ... } finally { close(); }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Resource Teardown"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"finally"})," Block: Guaranteed Resource Cleanup & Teardown"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Guarantee resource safety in the JVM: releasing database connection locks, flushing file streams, and preventing leakages under unexpected runtime failures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"FinallyBlockGuaranteedCleanupDemo.java",highlightLines:[7,10,14,15,18,19,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Finally Block FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 004_002 Topic 7: The finally Block",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic7_finally_block_note.txt"})}),e.jsx(a,{note:"If your code opens a database connection or file, it MUST be closed in a finally block! Even if your calculation throws an ArithmeticException, the finally block will ensure the file is closed! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 8: Comprehensive Flow of Control in try-catch-finally Under All Execution Scenarios\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class TryCatchFinallyAllBranchesDemo {\r
\r
    public static void testBranch(int scenario) {\r
        System.out.println("  [BRANCH START] Testing Scenario #" + scenario);\r
\r
        try {\r
            System.out.println("    1. Inside TRY");\r
            if (scenario == 2) throw new NumberFormatException("Format Error");\r
            if (scenario == 3) throw new NullPointerException("Unhandled NPE Error");\r
            System.out.println("    2. End of TRY (No Exception)");\r
        } catch (NumberFormatException e) {\r
            System.out.println("    3. Inside CATCH (Handled NumberFormatException)");\r
        } finally {\r
            System.out.println("    4. Inside FINALLY (Always Runs)");\r
        }\r
\r
        System.out.println("    5. After try-catch-finally (Normal Code)\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: try-catch-finally EXECUTION BRANCHES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Scenario 1: NO Exception Thrown:");\r
        System.out.println("  Expected: 1 -> 2 -> 4 -> 5");\r
        testBranch(1);\r
\r
        System.out.println(">>> 2. Scenario 2: HANDLED Exception Thrown:");\r
        System.out.println("  Expected: 1 -> (Aborts 2) -> 3 -> 4 -> 5");\r
        testBranch(2);\r
\r
        System.out.println(">>> 3. Scenario 3: UNHANDLED Exception Thrown (NPE):");\r
        System.out.println("  Expected: 1 -> (Aborts 2) -> (Catch skipped) -> 4 -> (Abrupt termination, 5 never runs)");\r
        try {\r
            testBranch(3);\r
        } catch (NullPointerException e) {\r
            System.out.println("  [OUTER RECOVERY] Caught unhandled NPE in caller.");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 8: Comprehensive Flow of Control\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BRANCH EXECUTION MATRIX:\r
   - Branch 1 (No error)     : try → finally → post-code.\r
   - Branch 2 (Caught error) : try → catch → finally → post-code.\r
   - Branch 3 (Uncaught error): try → finally → abrupt termination (propagate).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"If an UNHANDLED exception is thrown inside a try block, does the 'finally' block still execute before the method terminates abruptly?",shortAnswer:"YES. Even if an exception is thrown that matches NONE of the catch blocks, the 'finally' block STILL executes before the exception is propagated up to the caller and the current method stack frame is popped.",explanation:"This ensures database connections and socket locks are never orphaned even during crashes.",hint:"Finally block executes even for unhandled propagating exceptions.",level:"Intermediate",codeExample:"// Flow on unhandled error: try → (catch skipped) → finally → propagate"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"All Execution Branches"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Flow of Control in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"try-catch-finally"})," Under All Execution Branches"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace all execution pathways: analyzing normal completion, handled recovery, and verifying that finally blocks execute even when exceptions are uncaught."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"TryCatchFinallyAllBranchesDemo.java",highlightLines:[7,10,11,12,13,15,17,18,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Execution Branches FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 004_002 Topic 8: Flow of Control Branches",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic8_control_flow_branches_note.txt"})}),e.jsx(a,{note:"Even if nobody catches the exception, the finally block runs right before the method dies! That is why finally is so reliable for closing files and network sockets! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_002: Try, Catch, Finally & Flow Control\r
 * Topic 9: Corner Cases: Does 'finally' Execute When 'return' Is Inside try or catch? (YES!)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class FinallyWithReturnStatementDemo {\r
\r
    public static int calculateDiscountWithEarlyReturn(boolean hasCoupon) {\r
        try {\r
            System.out.println("  1. Inside TRY block");\r
            if (hasCoupon) {\r
                System.out.println("  2. Early 'return 25' encountered in TRY block!");\r
                return 25; // Prepares to return 25% discount\r
            }\r
            System.out.println("  3. Standard 'return 10' in TRY block");\r
            return 10;\r
        } catch (Exception e) {\r
            System.out.println("  4. Inside CATCH");\r
            return 0;\r
        } finally {\r
            // THE CRUCIAL TEST: Does finally run before the return completes? YES!\r
            System.out.println("  5. [FINALLY EXECUTED] Cleanup executed BEFORE method returns to caller!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: 'finally' EXECUTION WITH 'return' STATEMENTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Calling Method with Early Return:");\r
        int discount = calculateDiscountWithEarlyReturn(true);\r
\r
        System.out.println("\\n>>> Method Returned to Main with Value: " + discount + "%");\r
\r
        System.out.println("\\n>>> JVM BEHAVIOR:");\r
        System.out.println("  When the JVM encounters 'return', it temporarily stores the return value in a local variable,");\r
        System.out.println("  executes the 'finally' block completely, and THEN finishes returning to the caller!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_002: Try, Catch, Finally & Flow Control\r
Topic 9: finally on return Statements\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RETURN WITH FINALLY:\r
   - Does finally execute on 'return'? YES!\r
   - Sequence: Return value evaluated → finally executes → method returns.\r
   - Guaranteed cleanup even with multiple early return paths.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"Does the 'finally' block execute if there is an explicit 'return' statement inside the 'try' or 'catch' block?",shortAnswer:"YES, ABSOLUTELY. The JVM intercepts the 'return' statement, evaluates and stores the return value in a hidden temporary register, executes the entire 'finally' block, and only then delivers the returned value to the caller.",explanation:"One of the most famous and universally asked Java interview questions.",hint:"Yes! Finally executes immediately before the return completes.",level:"Intermediate",codeExample:'try { return 10; } finally { System.out.println("Runs before return"); }'}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Classic Interview Favorite"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Corner Cases: Does ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"finally"})," Execute on ",e.jsx("code",{className:"text-amber-400 font-mono",children:"return"})," Statements? (YES!)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the classic interview corner case: tracing how the JVM temporarily stores return values, completes finally blocks, and guarantees cleanup on early returns."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"FinallyWithReturnStatementDemo.java",highlightLines:[7,10,12,13,14,18,19,21,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Finally on Return FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 004_002 Topic 9: finally on return",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_002_topic9_finally_on_return_note.txt"})}),e.jsx(a,{note:"This is asked in 99% of Java interviews: 'If I have return in try, does finally run?' The answer is ALWAYS YES! The finally block executes right before the return value is handed back to the caller! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{k as T,A as a,j as b,M as c,R as d};
