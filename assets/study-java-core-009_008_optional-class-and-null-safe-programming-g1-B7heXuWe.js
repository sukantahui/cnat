import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 5: orElseGet(Supplier) - Lazy Fallback Evaluation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class OrElseGetSupplierDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ORELSEGET(SUPPLIER) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> cachedStudent = Optional.of("Swadeep Paul (Cache Hit)");\r
        Optional<String> missingStudent = Optional.empty();\r
\r
        // 1. Present Optional with orElseGet: Fallback lambda is NEVER executed!\r
        System.out.println(">>> 1. Present Optional with orElseGet:");\r
        String student1 = cachedStudent.orElseGet(() -> queryDatabaseForDefault());\r
        System.out.println("   --> Extracted Result: " + student1);\r
\r
        // 2. Empty Optional with orElseGet: Fallback lambda IS executed lazily!\r
        System.out.println("\\n>>> 2. Empty Optional with orElseGet:");\r
        String student2 = missingStudent.orElseGet(() -> queryDatabaseForDefault());\r
        System.out.println("   --> Extracted Result: " + student2);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static String queryDatabaseForDefault() {\r
        System.out.println("   [DB QUERY RUNNING]: Simulating expensive database query fallback...");\r
        return "Default Student Profile (Fetched from Postgres DB)";\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 5: orElseGet(Supplier)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'public T orElseGet(Supplier<? extends T> supplier)'.\r
   - If a value is present, returns the value.\r
   - Otherwise, invokes 'supplier.get()' and returns the result of that invocation.\r
\r
2. LAZY EVALUATION BENEFIT:\r
   - The Supplier lambda is only evaluated on-demand when the Optional is truly empty.\r
   - Perfect for expensive operations (REST calls, database lookups, security token creation).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"Why should you use orElseGet() instead of orElse() when creating a new domain object as fallback?",shortAnswer:"Because orElseGet(Supplier) defers object instantiation until absence is confirmed, whereas orElse(new Object()) allocates a new object on the heap every single time regardless of whether the Optional is empty.",explanation:"Saves garbage collection overhead and avoids executing expensive constructors unnecessarily.",hint:"Defers object instantiation until the Optional is confirmed empty.",level:"Intermediate",codeExample:"opt.orElseGet(() → new HeavyStudentDTO());"},{question:"What functional interface is accepted by orElseGet()?",shortAnswer:"java.util.function.Supplier<? extends T>, which takes zero arguments and returns an instance of type T.",explanation:"Matches lambda syntax () → compute().",hint:"Supplier<? extends T>",level:"Beginner",codeExample:"Supplier<String> fallback = () → 'Default';"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"orElseGet(Supplier)"}),": Lazy Fallback Computations"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deferred evaluation: executing expensive fallback computations or database queries ONLY when the Optional is actually empty."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"OrElseGetSupplierDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 009_008 Topic 5: orElseGet(Supplier)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic5_orelseget_supplier_note.txt"})}),e.jsx(a,{note:"orElseGet() takes a Supplier lambda. The lambda is called ONLY if the Optional is empty! If the Optional already has a value, zero CPU cycles are spent computing the fallback! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 6: orElseThrow() - Explicit Absence Semantics (Java 10+)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.NoSuchElementException;\r
import java.util.Optional;\r
\r
public class OrElseThrowSemanticsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: ORELSETHROW() (JAVA 10+) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> enrolledStudent = Optional.of("Tuhina Das");\r
        Optional<String> unregisteredStudent = Optional.empty();\r
\r
        // 1. Present Optional with orElseThrow(): returns wrapped value cleanly\r
        String name = enrolledStudent.orElseThrow();\r
        System.out.println("1. Unwrapped Valid Student: " + name);\r
\r
        // 2. Empty Optional with orElseThrow(): throws NoSuchElementException explicitly\r
        System.out.println("\\n2. Attempting orElseThrow() on Empty Optional:");\r
        try {\r
            unregisteredStudent.orElseThrow();\r
        } catch (NoSuchElementException ex) {\r
            System.err.println("   [EXPECTED EXCEPTION]: " + ex.getClass().getName() + ": " + ex.getMessage());\r
            System.out.println("   --> Clean, unambiguous exception thrown indicating missing mandatory data!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 6: orElseThrow() Semantics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT (Java 10+):\r
   - Signature: 'public T orElseThrow()'.\r
   - If a value is present, returns the value.\r
   - Otherwise, throws 'NoSuchElementException("No value present")'.\r
\r
2. WHY OR ELSE THROW WAS ADDED TO REPLACE GET():\r
   - Method name '.get()' sounds innocent and disguises the risk of throwing an exception.\r
   - '.orElseThrow()' clearly communicates that absence will trigger an exception.\r
   - Java architects recommend '.orElseThrow()' over '.get()' in all modern codebases.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Why was orElseThrow() added in Java 10 when get() already existed?",shortAnswer:"orElseThrow() was added as a clearer, self-documenting alternative to get(). Its name explicitly signals to developers and code reviewers that an exception will be thrown if the value is absent.",explanation:"Java language architects consider get() to have been poorly named.",hint:"Self-documenting method name that makes the risk of an exception explicit.",level:"Beginner",codeExample:"User user = repo.findById(id).orElseThrow();"},{question:"What exception type is thrown by orElseThrow() when invoked on an empty Optional?",shortAnswer:"java.util.NoSuchElementException with the detail message 'No value present'.",explanation:"Standard JDK runtime exception for missing elements.",hint:"NoSuchElementException",level:"Beginner",codeExample:"Optional.empty().orElseThrow(); // Throws NoSuchElementException"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"orElseThrow()"}),": Clear Exception Semantics (Java 10+)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Expressing mandatory requirements: throwing NoSuchElementException without parameters in Java 10+ to indicate non-negotiable value absence."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"OrElseThrowSemanticsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 009_008 Topic 6: orElseThrow() Semantics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic6_orelsethrow_semantics_note.txt"})}),e.jsx(a,{note:"In Java 10, orElseThrow() without arguments was added as the official replacement for .get()! It does the same thing as .get() but its name screams: THIS WILL THROW AN EXCEPTION IF EMPTY! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 7: orElseThrow(Supplier<Exception>) - Domain Exception Mapping\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class OrElseThrowDomainExceptionsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ORELSETHROW(CUSTOM EXCEPTION) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        int searchId = 999;\r
        Optional<Student> studentOpt = findStudentById(searchId);\r
\r
        System.out.println(">>> Searching for Student ID " + searchId + " in Database...");\r
        try {\r
            Student student = studentOpt.orElseThrow(\r
                () -> new StudentNotFoundException("Student with ID " + searchId + " not found at Barrackpore Academy!")\r
            );\r
            System.out.println("Student: " + student.name());\r
        } catch (StudentNotFoundException ex) {\r
            System.err.println("   [BUSINESS EXCEPTION CAUGHT]: " + ex.getMessage());\r
            System.out.println("   --> In Spring Boot, this maps automatically to HTTP 404 NOT FOUND!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static Optional<Student> findStudentById(int id) {\r
        if (id == 101) return Optional.of(new Student(101, "Swadeep Paul"));\r
        return Optional.empty(); // Simulated database miss\r
    }\r
\r
    record Student(int id, String name) {}\r
\r
    static class StudentNotFoundException extends RuntimeException {\r
        public StudentNotFoundException(String message) {\r
            super(message);\r
        }\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 7: orElseThrow with Domain Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - '<X extends Throwable> T orElseThrow(Supplier<? extends X> exceptionSupplier) throws X'\r
\r
2. ENTERPRISE DESIGN PATTERN:\r
   - Common in Spring Boot / Jakarta EE service layers.\r
   - Maps database repository misses directly into HTTP 404 / 400 custom domain exceptions.\r
   - Example:\r
     'userRepo.findById(id).orElseThrow(() → new UserNotFoundException(id));'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"How does orElseThrow(Supplier) fit into modern Spring Boot REST controller architecture?",shortAnswer:"It allows concise 1-line entity retrieval from JPA repositories, immediately throwing a domain exception (like ResourceNotFoundException) if the database query returns Optional.empty(), which an @ExceptionHandler or @ResponseStatus converts to HTTP 404.",explanation:"Eliminates verbose if-null checks in service layers.",hint:"Converts repository Optional.empty() into HTTP 404 domain exceptions.",level:"Intermediate",codeExample:"return repo.findById(id).orElseThrow(() → new ResourceNotFoundException('User ' + id));"},{question:"Can orElseThrow(Supplier) throw checked exceptions?",shortAnswer:"Yes! Because the generic type is <X extends Throwable>, the supplier can construct and throw checked exceptions as well as unchecked RuntimeExceptions.",explanation:"The calling method must declare the checked exception in its throws clause.",hint:"Yes, supports both checked and unchecked exceptions.",level:"Intermediate",codeExample:"opt.orElseThrow(() → new IOException('File missing'));"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"orElseThrow(Supplier<Exception>)"}),": Domain-Specific Error Handling"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Mapping absence to business exceptions: throwing StudentNotFoundException, ResourceNotFoundException, or custom REST 404 responses cleanly."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"OrElseThrowDomainExceptionsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_008 Topic 7: orElseThrow with Domain Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic7_orelsethrow_domain_exceptions_note.txt"})}),e.jsx(a,{note:"This is standard practice in Spring Boot REST APIs! When a user or student is not found by ID, throw your custom ResourceNotFoundException directly with .orElseThrow(() → new ResourceNotFoundException('ID not found'))! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 8: Performance Benchmark - orElse() vs orElseGet()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class OrElseVsOrElseGetBenchmarkDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: ORELSE VS ORELSEGET BENCHMARK - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> presentStudent = Optional.of("Swadeep Paul (Existing Cache Entry)");\r
\r
        // 1. Testing orElse(): Eager evaluation (Runs computeHeavyDefault() UNNECESSARILY!)\r
        System.out.println(">>> 1. Testing orElse() with a PRESENT Optional:");\r
        String res1 = presentStudent.orElse(computeHeavyDefault("orElse"));\r
        System.out.println("   Result: " + res1);\r
\r
        // 2. Testing orElseGet(): Lazy evaluation (NEVER runs computeHeavyDefault()!)\r
        System.out.println("\\n>>> 2. Testing orElseGet() with a PRESENT Optional:");\r
        String res2 = presentStudent.orElseGet(() -> computeHeavyDefault("orElseGet"));\r
        System.out.println("   Result: " + res2);\r
\r
        System.out.println("\\n>>> BENCHMARK VERDICT:");\r
        System.out.println("  - Notice that 'computeHeavyDefault' WAS EXECUTED for orElse() even though the value was present!");\r
        System.out.println("  - For orElseGet(), the supplier was SKIPPED ENTIRELY, saving CPU cycles and DB queries!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static String computeHeavyDefault(String caller) {\r
        System.out.println("   ⚠️ [HEAVY COMPUTATION EXECUTED] Called from: " + caller);\r
        return "Heavy Default Value";\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 8: Performance Benchmark (orElse vs orElseGet)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CRITICAL COMPARISON SUMMARY:\r
   -----------------------------------------------------------------------------\r
   METHOD            EVALUATION TYPE    WHEN IS ARGUMENT EVALUATED?\r
   -----------------------------------------------------------------------------\r
   orElse(val)       Eager              ALWAYS (at method invocation time)\r
   orElseGet(lambda) Lazy               ONLY IF Optional is EMPTY\r
   -----------------------------------------------------------------------------\r
\r
2. RULE OF THUMB:\r
   - Use 'orElse(val)' ONLY for pre-existing constants or cheap literals.\r
   - Use 'orElseGet(() → compute())' whenever the fallback involves:\r
     * Calling another method.\r
     * Creating new objects on heap ('new Student()').\r
     * Accessing databases, files, or network services.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"Why does orElse(computeDefault()) execute computeDefault() even when the Optional contains a value?",shortAnswer:"Because Java is a pass-by-value language that evaluates method arguments before calling the method. The JVM must compute the return value of computeDefault() first to pass it as the parameter to orElse().",explanation:"orElseGet avoids this by passing a functional Supplier lambda instead of a precomputed value.",hint:"Java evaluates method parameters eagerly before method invocation.",level:"Intermediate",codeExample:"opt.orElse(heavyMethod()); // heavyMethod() runs unconditionally before orElse starts!"},{question:"What is the memory and performance risk of using orElse(new ArrayList<>()) in a high-throughput loop?",shortAnswer:"A new ArrayList instance will be allocated on the heap during every single iteration, causing high memory churn and GC pressure even if 99% of the Optionals are present.",explanation:"Use orElseGet(ArrayList::new) to allocate only on empty Optionals.",hint:"Creates wasteful heap allocations on every iteration.",level:"Intermediate",codeExample:"opt.orElseGet(ArrayList::new); // Zero allocation when present!"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Performance Benchmark: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"orElse() vs orElseGet()"})," in Action"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"High-stakes performance profiling: proving why orElse() runs side-effects unconditionally while orElseGet() runs strictly on-demand."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"OrElseVsOrElseGetBenchmarkDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 009_008 Topic 8: orElse vs orElseGet Benchmark",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic8_orelse_vs_orelseget_benchmark_note.txt"})}),e.jsx(a,{note:"Look at the console output of this benchmark carefully! Notice that when the Optional is present, orElse() still executed the heavy method, while orElseGet() did NOT! That is the critical performance secret of orElseGet()! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 9: Functional Transformations on Optional - Pipeline Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class FunctionalTransformationsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: FUNCTIONAL TRANSFORMATIONS ON OPTIONAL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<StudentEnrollment> enrollmentOpt = Optional.of(\r
            new StudentEnrollment("Swadeep Paul", "Barrackpore", 94.5)\r
        );\r
\r
        // Fluent functional pipeline on Optional:\r
        // 1. filter: score >= 90 (Distinction check)\r
        // 2. map: extract center name\r
        // 3. map: transform to uppercase\r
        // 4. orElse: fallback if any step fails or is empty\r
        String distinctionCenter = enrollmentOpt\r
            .filter(e -> e.score() >= 90.0)\r
            .map(StudentEnrollment::center)\r
            .map(String::toUpperCase)\r
            .orElse("NOT_QUALIFIED");\r
\r
        System.out.println("Distinction Center Result: " + distinctionCenter);\r
\r
        // Demonstrating failure at filter step:\r
        Optional<StudentEnrollment> lowScoreOpt = Optional.of(\r
            new StudentEnrollment("Abhronila Das", "Shyamnagar", 78.0)\r
        );\r
\r
        String lowScoreResult = lowScoreOpt\r
            .filter(e -> e.score() >= 90.0) // Fails filter -> turns into Optional.empty()!\r
            .map(StudentEnrollment::center)\r
            .orElse("NOT_QUALIFIED");\r
\r
        System.out.println("Low Score Student Result : " + lowScoreResult);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentEnrollment(String name, String center, double score) {}\r
}\r
`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 9: Functional Transformations Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OPTIONAL AS A MONADIC CONTAINER:\r
   - Optional mirrors the Stream API functional operations:\r
     * 'filter(Predicate)' : Conditionally retains value or converts to empty.\r
     * 'map(Function)'     : Transforms contained value (1-to-1).\r
     * 'flatMap(Function)' : Transforms and un-nests Optional-returning functions.\r
     * 'stream()' [Java 9] : Converts Optional to Stream (0 or 1 element).\r
\r
2. MONADIC SHORT-CIRCUITING:\r
   - If an Optional becomes empty at ANY point in the chain, subsequent 'map' and 'filter'\r
     operations are immediately skipped without errors!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"What happens if a map() transformation is called on an empty Optional?",shortAnswer:"The mapping function is never invoked, and Optional.empty() is returned immediately.",explanation:"Allows chaining transformations safely without null checks at each step.",hint:"The mapping function is skipped and Optional.empty() is returned.",level:"Beginner",codeExample:"Optional.empty().map(String::toUpperCase); // Returns Optional.empty() safely"},{question:"How does Optional.filter(predicate) behave when the predicate evaluates to false?",shortAnswer:"It converts the Optional into Optional.empty(). If the predicate evaluates to true, the original Optional is returned unchanged.",explanation:"Enables declarative conditional validation.",hint:"Returns Optional.empty() if predicate is false.",level:"Beginner",codeExample:"Optional.of('Java').filter(s → s.length() > 10); // Returns Optional.empty()"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Functional Transformations on ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Optional"}),": Overview & Pipeline Architecture"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Treating Optional as a zero-or-one element Monad: composing filter(), map(), flatMap(), and stream() for elegant null-safe pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"FunctionalTransformationsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:O,title:"Module 009_008 Topic 9: Functional Transformations Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic9_functional_transformations_overview_note.txt"})}),e.jsx(a,{note:"Optional has the exact same filter() and map() methods as Streams! You can think of Optional as a Stream that contains at most ONE element! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{j as T,k as a,C as b,I as c,R as d};
