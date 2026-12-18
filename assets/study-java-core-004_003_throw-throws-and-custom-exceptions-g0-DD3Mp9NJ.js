import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 0: The 'throw' Keyword: Explicitly Raising Exception Instances at Runtime\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class ThrowKeywordExplicitDemo {\r
\r
    public static void validateAdmissionAge(int age, String studentName) {\r
        System.out.printf("  Validating applicant: %s (Age: %d)%n", studentName, age);\r
\r
        // Explicitly instantiate and throw an exception object:\r
        if (age < 15) {\r
            throw new IllegalArgumentException("Student " + studentName + " must be at least 15 years old for professional Java training!");\r
        }\r
\r
        System.out.println("  [APPROVED] Admission eligibility verified for: " + studentName);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE 'throw' KEYWORD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Successful Validation (Swadeep Paul, Age 20):");\r
        validateAdmissionAge(20, "Swadeep Paul");\r
\r
        System.out.println("\\n>>> 2. Triggering Explicit 'throw' (Junior Applicant, Age 12):");\r
        try {\r
            validateAdmissionAge(12, "Junior Trainee");\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("  [CAUGHT THROWN EXCEPTION] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> SYNTAX RULES FOR 'throw':");\r
        System.out.println("  1. 'throw' is followed by an INSTANCE of Throwable (e.g. 'throw new MyException();').");\r
        System.out.println("  2. 'throw' immediately terminates the current execution flow.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 0: The 'throw' Keyword\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'throw' STATEMENT:\r
   - Keyword: 'throw' (singular verb).\r
   - Followed by an instantiated object: 'throw new Exception("message");'\r
   - Used inside method bodies to raise an error.\r
   - Instantly interrupts normal control flow.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is the syntax requirement and runtime effect of the 'throw' keyword in Java?",shortAnswer:"The 'throw' statement must be followed by an instantiated object of type 'Throwable' (or any subclass). When executed, it immediately stops current method execution, creates an active exception state, and begins searching the call stack for an enclosing try-catch handler.",explanation:"Used to explicitly signal precondition violations or business failures.",hint:"Requires an instantiated Throwable object and halts sequential execution immediately.",level:"Beginner",codeExample:'if (balance < 0) throw new IllegalArgumentException("Negative balance");'}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Explicit Raising"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"throw"})," Keyword: Explicitly Raising Exception Instances at Runtime"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to actively enforce business preconditions: using the ",e.jsx("code",{className:"text-rose-300 font-mono",children:"throw"})," statement to instantiate exception objects and abort invalid program states."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"ThrowKeywordExplicitDemo.java",highlightLines:[7,10,11,12,13,14,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Throw Keyword FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 004_003 Topic 0: The throw Keyword",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic0_throw_keyword_note.txt"})}),e.jsx(o,{note:"Think of 'throw' as pressing an emergency fire alarm button in your method body! When you execute 'throw new ...', execution stops right there! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 1: Throwing Built-in Standard Exceptions (Effective Java Item 72)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.util.NoSuchElementException;\r
\r
public class StandardExceptionsReuseDemo {\r
\r
    // 1. Reusing IllegalArgumentException for bad parameters:\r
    public static void setMonthlyInstallmentTenure(int months) {\r
        if (months <= 0 || months > 36) {\r
            throw new IllegalArgumentException("Installment tenure must be between 1 and 36 months! Received: " + months);\r
        }\r
        System.out.println("  [CONFIGURED] Installment tenure set to " + months + " months.");\r
    }\r
\r
    // 2. Reusing IllegalStateException for invalid object lifecycle:\r
    public static class CourseBatch {\r
        private boolean isClosed = false;\r
\r
        public void closeBatch() { this.isClosed = true; }\r
\r
        public void enrollStudent(String studentName) {\r
            if (isClosed) {\r
                throw new IllegalStateException("Cannot enroll " + studentName + "! Batch has already concluded.");\r
            }\r
            System.out.println("  [ENROLLED] " + studentName + " added to active batch.");\r
        }\r
    }\r
\r
    // 3. Reusing NoSuchElementException when searching:\r
    public static String findStudentByRoll(String rollNumber) {\r
        if (!"ROLL_101".equals(rollNumber)) {\r
            throw new NoSuchElementException("No student record found with roll number: " + rollNumber);\r
        }\r
        return "Abhronila Das (Barrackpore Hub)";\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: REUSING STANDARD EXCEPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. IllegalArgumentException Demo:");\r
        try {\r
            setMonthlyInstallmentTenure(48);\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("  [CAUGHT] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> 2. IllegalStateException Demo:");\r
        try {\r
            CourseBatch batch = new CourseBatch();\r
            batch.closeBatch();\r
            batch.enrollStudent("Debangshu Mukherjee");\r
        } catch (IllegalStateException e) {\r
            System.out.println("  [CAUGHT] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> 3. NoSuchElementException Demo:");\r
        try {\r
            findStudentByRoll("ROLL_999");\r
        } catch (NoSuchElementException e) {\r
            System.out.println("  [CAUGHT] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 1: Standard Exceptions Reuse\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE STANDARD EXCEPTIONS:\r
   - 'IllegalArgumentException'     : Bad argument passed by caller.\r
   - 'IllegalStateException'        : Object not in valid state for call.\r
   - 'NoSuchElementException'       : Requested element does not exist.\r
   - 'UnsupportedOperationException': Method not supported by implementation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why does Effective Java Item 72 advise developers to favor reusing standard exceptions (IllegalArgumentException, IllegalStateException, NoSuchElementException, UnsupportedOperationException) over inventing new custom exceptions?",shortAnswer:"1. Makes APIs easier to learn and read because all Java programmers already understand standard exception semantics. 2. Decreases memory footprint and classloader overhead. 3. Keeps exception hierarchies clean without redundant custom classes that add no new domain information.",explanation:"Only create custom exceptions if you have domain-specific recovery metadata.",hint:"Increases API readability, leverages existing idioms, and prevents class bloat.",level:"Intermediate",codeExample:'throw new UnsupportedOperationException("Immutable list cannot be modified");'}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Standard Idioms"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Throwing Built-in Standard Exceptions (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"IllegalArgumentException"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"IllegalStateException"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply Effective Java Item 72: mastering the standard JDK exception idioms to report invalid arguments, lifecycle violations, and missing elements cleanly."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"StandardExceptionsReuseDemo.java",highlightLines:[7,10,11,12,19,23,24,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Standard Exceptions FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_003 Topic 1: Standard Exceptions Reuse",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic1_standard_exceptions_reuse_note.txt"})}),e.jsx(o,{note:"Before creating a custom 'BadInputException', check if 'IllegalArgumentException' already does the job! Reusing standard exceptions makes your code intuitive to every Java engineer in the world! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 2: The 'throws' Keyword: Declaring Checked Exceptions as Part of API Contracts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.File;\r
import java.io.IOException;\r
import java.sql.SQLException;\r
\r
public class ThrowsKeywordContractDemo {\r
\r
    // Method declaring 'throws' for Checked Exceptions (Part of the public API contract):\r
    public static void exportAcademyLedger(String filePath) throws IOException, SQLException {\r
        System.out.println("  [CONTRACT EXPORT] Exporting records to: " + filePath);\r
\r
        if (filePath == null || filePath.isEmpty()) {\r
            throw new IOException("File path cannot be null or empty!");\r
        }\r
\r
        if (filePath.endsWith(".corrupt")) {\r
            throw new SQLException("Database connection severed during ledger serialization!");\r
        }\r
\r
        System.out.println("  [SUCCESS] Ledger exported cleanly to Barrackpore archive.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 'throws' KEYWORD CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The Role of 'throws':");\r
        System.out.println("  - Declares to callers what checked exceptions this method might produce.");\r
        System.out.println("  - Enforces that callers must either catch them or declare them in their own 'throws' clause.");\r
\r
        System.out.println("\\n>>> 2. Invoking Method with Required Caller Handling:");\r
        try {\r
            exportAcademyLedger("barrackpore_accounts_2026.csv");\r
        } catch (IOException | SQLException e) {\r
            System.out.println("  [CALLER HANDLED] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 2: The 'throws' Keyword\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'throws' CLAUSE:\r
   - Placed in the method signature / header.\r
   - Declares one or more comma-separated exception types.\r
   - Warns callers that they must handle or propagate them.\r
   - Only strictly required for Checked Exceptions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the purpose of the 'throws' keyword in a Java method signature?",shortAnswer:"The 'throws' keyword is part of the method's public API contract. It declares the list of Checked Exceptions that the method might propagate to its callers, alerting the compiler and caller developers to prepare appropriate 'try-catch' handling.",explanation:"Multiple exceptions are separated by commas (e.g. throws IOException, SQLException).",hint:"Declares checked exceptions in method header as part of the public contract.",level:"Beginner",codeExample:"public void process() throws IOException, SQLException { ... }"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"API Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"throws"})," Keyword: Declaring Checked Exceptions in Method Signatures"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Design transparent API contracts: using the ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"throws"})," clause in method signatures to declare potential checked failure modes to callers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ThrowsKeywordContractDemo.java",highlightLines:[7,12,15,16,19,20,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Throws Keyword FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 004_003 Topic 2: The throws Keyword",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic2_throws_keyword_note.txt"})}),e.jsx(o,{note:"The 'throws' keyword is like putting a warning label on a medicine bottle! It tells whoever calls this method: 'Caution: this method may throw IOException or SQLException, make sure you are prepared!' — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 3: Detailed Comparison: 'throw' vs 'throws' Keywords in Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.IOException;\r
\r
public class ThrowVsThrowsComparisonDemo {\r
\r
    // Method combining BOTH 'throws' (in signature) and 'throw' (inside body):\r
    public static void processEnrollment(String studentName, int feePaid) throws IOException {\r
        // 'throws' is in signature (DECLARATION)\r
\r
        if (studentName == null) {\r
            // 'throw' is inside body (EXECUTION OF ACTION)\r
            throw new NullPointerException("Student name cannot be null!");\r
        }\r
\r
        if (feePaid < 5000) {\r
            // 'throw' raises an explicit checked exception\r
            throw new IOException("Minimum admission deposit of 5000 INR required for " + studentName);\r
        }\r
\r
        System.out.println("  [SUCCESS] Enrolled " + studentName + " with deposit of " + feePaid + " INR");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: 'throw' vs 'throws' COMPARISON MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
        System.out.println("| Feature              | 'throw'                         | 'throws'                        |");\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
        System.out.println("| Location             | Inside method body              | In method signature / header    |");\r
        System.out.println("| Purpose              | Explicitly triggers an exception| Declares potential exceptions   |");\r
        System.out.println("| Operand              | Instance of Throwable (object)  | Class types (comma-separated)   |");\r
        System.out.println("| Quantity             | Exactly 1 instance at a time    | Multiple classes allowed        |");\r
        System.out.println("| Execution Effect     | Halts execution immediately     | Does not halt execution itself  |");\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
\r
        System.out.println("\\n>>> Executing Demo Invocation:");\r
        try {\r
            processEnrollment("Tuhina Das", 2000);\r
        } catch (IOException e) {\r
            System.out.println("  [CAUGHT] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 3: throw vs throws Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARISON MATRIX:\r
   - 'throw' : Action inside body → 'throw new MyException();' (singular object).\r
   - 'throws': Declaration in header → 'void m() throws A, B' (class names).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"What are the 3 fundamental differences between 'throw' and 'throws' in Java?",shortAnswer:"1. Location: 'throw' is used inside method bodies; 'throws' is used in method header signatures. 2. Operand: 'throw' is followed by a single instantiated object ('new Exception()'); 'throws' is followed by exception class names ('IOException, SQLException'). 3. Action: 'throw' actively halts execution and triggers an error; 'throws' passively declares potential errors to callers.",explanation:"One of the most frequently tested core Java interview distinctions.",hint:"throw is an active action inside the body; throws is a declaration in the method header.",level:"Beginner",codeExample:"void m() throws IOException { throw new IOException(); }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Core Comparison"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Detailed Comparison: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"throw"})," vs ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"throws"})," Keywords"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the definitive interview comparison: contrasting active runtime exception throwing inside method bodies with passive signature declarations in headers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"ThrowVsThrowsComparisonDemo.java",highlightLines:[7,10,14,15,18,19,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Throw vs Throws FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 004_003 Topic 3: throw vs throws",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic3_throw_vs_throws_note.txt"})}),e.jsx(o,{note:"Remember the easy trick: 'throw' has NO 's', so it throws ONE object! 'throws' HAS an 's', so it can declare MULTIPLE classes in the header! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 4: Method Overriding Rules with 'throws': The Liskov Substitution Principle\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.FileNotFoundException;\r
import java.io.IOException;\r
\r
// Parent class defining initial throws contract:\r
class BaseAcademyService {\r
    public void generateReport() throws IOException {\r
        System.out.println("  [BASE] Generating basic report...");\r
    }\r
}\r
\r
// 1. LEGAL OVERRIDE: Child throws a MORE SPECIFIC (Narrower) Checked Exception:\r
class BarrackporeBranchService extends BaseAcademyService {\r
    @Override\r
    public void generateReport() throws FileNotFoundException {\r
        System.out.println("  [LEGAL CHILD 1] Throws narrower FileNotFoundException.");\r
    }\r
}\r
\r
// 2. LEGAL OVERRIDE: Child throws NO Checked Exception at all:\r
class NaihatiBranchService extends BaseAcademyService {\r
    @Override\r
    public void generateReport() {\r
        System.out.println("  [LEGAL CHILD 2] Throws no checked exceptions at all.");\r
    }\r
}\r
\r
// 3. LEGAL OVERRIDE: Child can throw ANY Unchecked (RuntimeException) freely:\r
class ShyamnagarBranchService extends BaseAcademyService {\r
    @Override\r
    public void generateReport() throws NullPointerException, IllegalArgumentException {\r
        System.out.println("  [LEGAL CHILD 3] Throws unchecked RuntimeExceptions.");\r
    }\r
}\r
\r
/*\r
 * ILLEGAL OVERRIDE (Causes Compile Error):\r
 *\r
 * class BadChildService extends BaseAcademyService {\r
 *     @Override\r
 *     public void generateReport() throws Exception { // COMPILE ERROR!\r
 *         // Error: generateReport() in BadChildService cannot override generateReport() in BaseAcademyService\r
 *         // overridden method does not throw java.lang.Exception\r
 *     }\r
 * }\r
 */\r
\r
public class OverridingThrowsRulesDemo {\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: METHOD OVERRIDING WITH 'throws' RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BaseAcademyService service = new BarrackporeBranchService();\r
        service.generateReport();\r
\r
        System.out.println("\\n>>> 3 GOLDEN OVERRIDING RULES WITH 'throws':");\r
        System.out.println("  1. Child method CANNOT throw a BROADER (Superclass) checked exception than parent.");\r
        System.out.println("  2. Child method CAN throw a NARROWER (Subclass) checked exception or FEWER exceptions.");\r
        System.out.println("  3. Child method can throw ANY Unchecked Exception (RuntimeException) without restrictions.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 4: Method Overriding with throws\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OVERRIDING THROWS RULES:\r
   - Broader Checked Exception → ILLEGAL (Compile Error).\r
   - Narrower Checked Exception → LEGAL.\r
   - No Checked Exception → LEGAL.\r
   - Any RuntimeException → LEGAL.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What is the core rule regarding Checked Exceptions when overriding a method in a child class in Java?",shortAnswer:"The overriding child method CANNOT declare broader (superclass) or brand-new checked exceptions than those declared in the parent method signature. It may only declare: 1. The exact same checked exceptions. 2. Narrower (subclass) checked exceptions. 3. Fewer or no checked exceptions. (Unchecked RuntimeExceptions can be declared freely without restriction).",explanation:"Enforces the Liskov Substitution Principle (LSP) so polymorphic callers are never surprised.",hint:"Child can declare narrower or fewer checked exceptions, but NEVER broader ones.",level:"Intermediate",codeExample:"// Parent: void m() throws IOException\\n// Legal Child: void m() throws FileNotFoundException"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Polymorphic Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Method Overriding Rules with ",e.jsx("code",{className:"text-amber-400 font-mono",children:"throws"})," (Liskov Substitution Principle)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master polymorphic exception contracts: learning why child methods cannot throw broader checked exceptions and how to narrow exception signatures cleanly."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"OverridingThrowsRulesDemo.java",highlightLines:[7,10,15,17,23,25,31,33,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Overriding Throws FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 004_003 Topic 4: Overriding Throws Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic4_overriding_throws_rules_note.txt"})}),e.jsx(o,{note:"If a parent method promises to throw only IOException, the child cannot suddenly throw Exception! Otherwise, polymorphism would break for anyone holding a parent reference! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{j as T,C as a,O as b,R as c,k as d};
