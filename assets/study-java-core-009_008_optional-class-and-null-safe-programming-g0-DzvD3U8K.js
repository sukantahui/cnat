import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const l=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 0: The Billion Dollar Mistake - NullPointerExceptions in Traditional Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
public class BillionDollarMistakeDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE BILLION DOLLAR MISTAKE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Student studentWithoutAddress = new Student("Swadeep Paul", null);\r
\r
        // 1. Traditional Fragile Code: Leads to runtime NullPointerException!\r
        System.out.println(">>> 1. Attempting fragile nested property access without null checks:");\r
        try {\r
            String city = studentWithoutAddress.getAddress().getCity().toUpperCase();\r
            System.out.println("   City: " + city);\r
        } catch (NullPointerException npe) {\r
            System.err.println("   [CRASH]: java.lang.NullPointerException caught! student.getAddress() returned null.");\r
        }\r
\r
        // 2. The Clunky Defensive Boilerplate (Deep Pyramid of Doom):\r
        System.out.println("\\n>>> 2. Defensive null checks (Clunky & Error-Prone):");\r
        String citySafe = "UNKNOWN CITY";\r
        if (studentWithoutAddress != null) {\r
            Address addr = studentWithoutAddress.getAddress();\r
            if (addr != null) {\r
                String c = addr.getCity();\r
                if (c != null) {\r
                    citySafe = c.toUpperCase();\r
                }\r
            }\r
        }\r
        System.out.println("   Extracted City Safely: " + citySafe);\r
\r
        System.out.println("\\n>>> THE SOLUTION IN JAVA 8+:");\r
        System.out.println("  - java.util.Optional<T> replaces clunky null checks with clean, fluent functional pipelines!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static class Student {\r
        private final String name;\r
        private final Address address;\r
\r
        public Student(String name, Address address) {\r
            this.name = name;\r
            this.address = address;\r
        }\r
\r
        public String getName() { return name; }\r
        public Address getAddress() { return address; }\r
    }\r
\r
    static class Address {\r
        private final String city;\r
        public Address(String city) { this.city = city; }\r
        public String getCity() { return city; }\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 0: The Billion Dollar Mistake (Null Reference Perils)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE NULL REFERENCE PROBLEM:\r
   - Invented in 1965 by Sir Tony Hoare (ALGOL W) to represent absence of reference.\r
   - Problems with 'null' in Java:\r
     1. Unchecked runtime 'NullPointerException' (NPE).\r
     2. Pollutes domain logic with nested defensive 'if (x != null)' statements.\r
     3. Type system does not declare whether a method can return null.\r
\r
2. THE FUNCTIONAL SOLUTION:\r
   - Monadic wrapper 'java.util.Optional<T>' (inspired by Haskell's Maybe and Scala's Option).\r
   - Encapsulates value presence or absence cleanly in the type system.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"Why did Sir Tony Hoare refer to the null reference as his 'Billion Dollar Mistake'?",shortAnswer:"Because it has led to innumerable software vulnerabilities, crashes, and billions of dollars in debugging and patching costs over decades across all major programming languages.",explanation:"null references bypass type safety, allowing null to masquerade as any object type.",hint:"Bypasses the type system leading to widespread runtime crashes.",level:"Beginner",codeExample:"String s = null; s.length(); // Crashes with NullPointerException!"},{question:"How does java.util.Optional solve the ambiguity of method return values?",shortAnswer:"By returning Optional<T>, the method signature explicitly and statically communicates to the caller that a result may be absent, forcing the caller to handle absence without relying on runtime null assumptions.",explanation:"Eliminates guessing whether a method might return null.",hint:"Forces callers to acknowledge and handle possible absence in code.",level:"Beginner",codeExample:"Optional<Student> findById(int id); // Clear compile-time contract"}];function s(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Billion Dollar Mistake: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Tony Hoare's Null Reference & NullPointerException"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The history and perils of null in software engineering: defensive if (x != null) boilerplate, cascading NPEs, and the quest for type-safe presence."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"BillionDollarMistakeDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 009_008 Topic 0: The Billion Dollar Mistake",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic0_billion_dollar_mistake_note.txt"})}),e.jsx(r,{note:"Sir Tony Hoare called inventing the null pointer in 1965 his 'Billion Dollar Mistake'! In traditional Java, missing null checks cause runtime crashes in production. Optional gives us compile-time clarity! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:s},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 1: The Philosophy of java.util.Optional<T>\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class PhilosophyOfOptionalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: PHILOSOPHY OF OPTIONAL<T> - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Value is Present: Container holds an object\r
        Optional<String> presentStudent = Optional.of("Swadeep Paul (Barrackpore)");\r
        System.out.println("1. Present Optional:");\r
        System.out.println("   - Container : " + presentStudent);\r
        System.out.println("   - isPresent : " + presentStudent.isPresent());\r
        System.out.println("   - isEmpty   : " + presentStudent.isEmpty() + " (Java 11+)");\r
\r
        // 2. Value is Absent: Container is empty (NOT NULL!)\r
        Optional<String> absentStudent = Optional.empty();\r
        System.out.println("\\n2. Absent Optional (Empty container, NOT a null pointer!):");\r
        System.out.println("   - Container : " + absentStudent);\r
        System.out.println("   - isPresent : " + absentStudent.isPresent());\r
        System.out.println("   - isEmpty   : " + absentStudent.isEmpty());\r
\r
        // 3. Querying with fallback safely\r
        System.out.println("\\n3. Extracting with fallback:");\r
        System.out.println("   - Present unwrapped: " + presentStudent.orElse("Default Guest"));\r
        System.out.println("   - Absent unwrapped : " + absentStudent.orElse("Default Guest"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 1: Philosophy of java.util.Optional<T>\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS OPTIONAL<T>:\r
   - A final, value-based container object which may or may not contain a non-null value.\r
   - If a value is present, 'isPresent()' returns true.\r
   - If no value is present, the object is considered 'empty' and 'isEmpty()' returns true.\r
\r
2. CORE INTENT:\r
   - Designed primarily to provide a type-level solution for representing 'no result'\r
     from library methods where returning null was traditionally error-prone.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Is an empty Optional object the same as a null reference?",shortAnswer:"No! An empty Optional (Optional.empty()) is a valid, non-null heap object instance representing an empty box. Invoking methods on Optional.empty() is completely safe and never throws a NullPointerException.",explanation:"This eliminates null pointer dereferencing completely.",hint:"Optional.empty() is a valid non-null instance, not a null pointer.",level:"Beginner",codeExample:"Optional<String> opt = Optional.empty(); opt.isPresent(); // Returns false safely!"},{question:"When was the isEmpty() method added to the java.util.Optional class?",shortAnswer:"isEmpty() was introduced in Java 11 as the direct inverse of isPresent(), eliminating the need to write !opt.isPresent().",explanation:"Improves code readability.",hint:"Java 11",level:"Beginner",codeExample:"if (opt.isEmpty()) { ... }"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Philosophy of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Optional<T>"}),": Explicit Container of Presence"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deconstructing Optional as a single-element container: representing presence vs absence cleanly without polluting heap architectures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"PhilosophyOfOptionalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 009_008 Topic 1: Philosophy of Optional",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic1_philosophy_of_optional_note.txt"})}),e.jsx(r,{note:"Optional is like a sealed parcel box: it either contains a value inside (Present) or it is empty (Absent). You cannot touch the content until you unseal the box with safe functional methods! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 2: Creating Optional Instances - of(), ofNullable(), empty()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class CreatingOptionalInstancesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CREATING OPTIONAL INSTANCES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Optional.empty(): Creating an explicitly empty optional\r
        Optional<String> emptyOpt = Optional.empty();\r
        System.out.println("1. Optional.empty(): " + emptyOpt);\r
\r
        // 2. Optional.of(value): Requires NON-NULL value (Throws NPE immediately if null passed!)\r
        String studentName = "Tuhina Das";\r
        Optional<String> validOpt = Optional.of(studentName);\r
        System.out.println("2. Optional.of('Tuhina Das'): " + validOpt);\r
\r
        try {\r
            System.out.println("   Attempting Optional.of(null)...");\r
            Optional.of(null); // Intentionally fails fast!\r
        } catch (NullPointerException ex) {\r
            System.err.println("   [NPE CAUGHT]: Optional.of(null) throws NullPointerException immediately!");\r
        }\r
\r
        // 3. Optional.ofNullable(value): Safe bridge for unknown/nullable values\r
        String nonNullCenter = "Barrackpore";\r
        String nullableCenter = null;\r
\r
        Optional<String> safeOpt1 = Optional.ofNullable(nonNullCenter);\r
        Optional<String> safeOpt2 = Optional.ofNullable(nullableCenter);\r
\r
        System.out.println("\\n3. Optional.ofNullable():");\r
        System.out.println("   - ofNullable('Barrackpore') : " + safeOpt1 + " (Present)");\r
        System.out.println("   - ofNullable(null)          : " + safeOpt2 + " (Returns Optional.empty() safely!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 2: Creating Optional Instances\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE STATIC FACTORY METHODS:\r
   1. 'Optional.empty()'\r
      - Returns an immutable singleton empty Optional instance.\r
   2. 'Optional.of(T value)'\r
      - Wraps a non-null value.\r
      - Throws 'NullPointerException' immediately if 'value == null' (Fail-fast behavior).\r
   3. 'Optional.ofNullable(T value)'\r
      - Safe for potentially null values.\r
      - Returns 'Optional.of(value)' if value is non-null.\r
      - Returns 'Optional.empty()' if value is null.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What happens if you pass a null value to Optional.of() versus Optional.ofNullable()?",shortAnswer:"Optional.of(null) throws a NullPointerException immediately at creation time, whereas Optional.ofNullable(null) safely returns Optional.empty() without throwing any exception.",explanation:"Use Optional.of when null is an illegal bug condition; use Optional.ofNullable when null is a valid representation of absence.",hint:"Optional.of(null) throws NPE; Optional.ofNullable(null) returns Optional.empty().",level:"Beginner",codeExample:"Optional.of(null); // Throws NPE!\\nOptional.ofNullable(null); // Returns Optional.empty()"},{question:"Is Optional.empty() allocated as a new object on the heap every time it is called?",shortAnswer:"No, Optional.empty() returns a cached immutable singleton instance, avoiding unnecessary heap allocations.",explanation:"Memory efficient singleton pattern inside the JDK.",hint:"Returns a shared singleton instance.",level:"Intermediate",codeExample:"Optional.empty() === Optional.empty(); // True (same singleton)"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Optional Instances: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Optional.of(), ofNullable() & empty()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 3 factory methods: strict non-null wrapping with of(), safe nullable ingestion with ofNullable(), and creating empty instances."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"CreatingOptionalInstancesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_008 Topic 2: Creating Optional Instances",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic2_creating_optional_instances_note.txt"})}),e.jsx(r,{note:"Rule of thumb: If you are 100% sure the value is NOT null, use Optional.of(x). If the value might be null (like from a legacy API or database), ALWAYS use Optional.ofNullable(x)! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 3: Extracting Values Safely - The .get() Anti-Pattern vs Safe Alternatives\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.NoSuchElementException;\r
import java.util.Optional;\r
\r
public class ExtractingValuesSafelyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: EXTRACTING VALUES SAFELY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> emptyScholarship = Optional.empty();\r
\r
        // 1. THE ANTI-PATTERN: Calling .get() on an empty Optional crashes!\r
        System.out.println(">>> 1. The .get() Anti-Pattern:");\r
        try {\r
            String value = emptyScholarship.get(); // Throws NoSuchElementException!\r
            System.out.println("Value: " + value);\r
        } catch (NoSuchElementException ex) {\r
            System.err.println("   [CRASH]: java.util.NoSuchElementException: No value present!");\r
            System.out.println("   --> Calling .get() blindly defeats the entire safety purpose of Optional.");\r
        }\r
\r
        // 2. THE 4 SAFE EXTRACTION STRATEGIES:\r
        System.out.println("\\n>>> 2. The 4 Safe Extraction Strategies:");\r
\r
        // Strategy A: orElse(eagerDefault)\r
        String valA = emptyScholarship.orElse("General Merit (Default)");\r
        System.out.println("   A. orElse()      : " + valA);\r
\r
        // Strategy B: orElseGet(lazySupplier)\r
        String valB = emptyScholarship.orElseGet(() -> "Computed Fallback: " + System.currentTimeMillis());\r
        System.out.println("   B. orElseGet()   : " + valB);\r
\r
        // Strategy C: ifPresent(consumer)\r
        System.out.print("   C. ifPresent()   : ");\r
        emptyScholarship.ifPresent(s -> System.out.println("Found: " + s));\r
        System.out.println("(Nothing printed because Optional is empty!)");\r
\r
        // Strategy D: orElseThrow(customException)\r
        // emptyScholarship.orElseThrow(() -> new ScholarshipNotFoundException("No grant available"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 3: Extracting Values Safely (.get() Anti-Pattern)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'OPTIONAL.GET()' TRAP:\r
   - 'optional.get()' throws 'NoSuchElementException: No value present' if empty.\r
   - Blindly calling '.get()' is just as hazardous as dereferencing a raw null pointer.\r
\r
2. THE 4 MODERN SAFE EXTRACTION METHODS:\r
   1. 'orElse(T other)': Fallback to eager constant.\r
   2. 'orElseGet(Supplier<? extends T> supplier)': Fallback to lazy computation.\r
   3. 'orElseThrow()': Throws NoSuchElementException with explicit intent (Java 10+).\r
   4. 'orElseThrow(Supplier<? extends X> exceptionSupplier)': Throws domain exception.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Why is calling Optional.get() without a preceding isPresent() check considered a code smell?",shortAnswer:"Because it throws an unchecked NoSuchElementException at runtime if the Optional is empty, defeating the entire compile-time safety objective of using the Optional class.",explanation:"Modern IDEs (like IntelliJ) flag raw .get() calls as severe warnings.",hint:"Throws NoSuchElementException if empty, defeating Optional safety.",level:"Beginner",codeExample:"// BAD:\\nString s = opt.get();\\n// GOOD:\\nString s = opt.orElse('Default');"},{question:"What is the recommended alternative to optional.get() in Java 10+ when you explicitly want to throw an exception if absent?",shortAnswer:"Call optional.orElseThrow(), which clearly communicates the intent that absence is an exceptional state.",explanation:"orElseThrow() is preferred over get() because its name makes the risk explicit.",hint:"optional.orElseThrow()",level:"Beginner",codeExample:"User user = userRepository.findById(id).orElseThrow();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Extracting Values Safely: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Why optional.get() is an Anti-Pattern"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The danger of raw unwrapping: why calling optional.get() recreates NullPointerExceptions as NoSuchElementException, and safe functional alternatives."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"ExtractingValuesSafelyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 009_008 Topic 3: Extracting Values Safely",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic3_extracting_values_safely_note.txt"})}),e.jsx(r,{note:"Calling optional.get() without checking isPresent() is just replacing a NullPointerException with a NoSuchElementException! Never use .get() in production — always use orElse(), orElseGet(), or orElseThrow()! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 4: orElse(fallbackValue) - Eager Default Fallbacks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class OrElseFallbackDemo {\r
\r
    public static final String DEFAULT_ACADEMY_CENTER = "Barrackpore (Main Campus)";\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ORELSE(FALLBACK) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> assignedCenter = Optional.of("Naihati Training Lab");\r
        Optional<String> unassignedCenter = Optional.empty();\r
\r
        // 1. orElse with Present Optional: returns wrapped value\r
        String center1 = assignedCenter.orElse(DEFAULT_ACADEMY_CENTER);\r
        System.out.println("1. Present Student Center: " + center1);\r
\r
        // 2. orElse with Empty Optional: returns eager fallback constant\r
        String center2 = unassignedCenter.orElse(DEFAULT_ACADEMY_CENTER);\r
        System.out.println("2. Unassigned Student Center: " + center2);\r
\r
        // 3. String literal fallback\r
        Optional<String> studentDiscountCode = Optional.empty();\r
        String activeCode = studentDiscountCode.orElse("NO_DISCOUNT");\r
        System.out.println("3. Applied Discount Code: " + activeCode);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 4: orElse(fallbackValue)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'public T orElse(T other)'.\r
   - If a value is present, returns the value.\r
   - Otherwise, returns 'other'.\r
\r
2. WHEN TO USE ORELSE:\r
   - When the fallback is a constant literal (e.g. '"UNKNOWN"', '0', 'false').\r
   - When the fallback is a pre-existing static object ('Collections.emptyList()').\r
\r
3. CAVEAT (EAGER EVALUATION):\r
   - The argument inside 'orElse(expression)' is ALWAYS evaluated upfront, even if the\r
     Optional is NOT empty!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,N=[{question:"When is orElse(value) the most appropriate choice for extracting an Optional?",shortAnswer:"When the fallback value is an already existing primitive, string literal, or static constant that requires zero computation or database access.",explanation:"Cheap constants are ideal for orElse().",hint:"When the fallback value is a cheap literal or existing constant.",level:"Beginner",codeExample:"String status = opt.orElse('ACTIVE');"},{question:"Is the argument expression passed into orElse() evaluated if the Optional contains a value?",shortAnswer:"Yes! Because Java evaluates method parameters eagerly before invoking the method, whatever is passed inside orElse(compute()) will be computed every time, even if the result is thrown away.",explanation:"To avoid eager execution of heavy methods, use orElseGet() with a lambda Supplier.",hint:"Yes, arguments in method calls are evaluated eagerly in Java.",level:"Intermediate",codeExample:"opt.orElse(heavyDatabaseQuery()); // heavyDatabaseQuery() runs EVERY TIME!"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"orElse(fallbackValue)"}),": Eager Default Fallbacks"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Providing immediate fallback constants: when orElse() is appropriate for literals, constants, and pre-allocated default models."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"OrElseFallbackDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:O,title:"Module 009_008 Topic 4: orElse(fallbackValue)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic4_orelse_fallback_note.txt"})}),e.jsx(r,{note:"Use orElse(constant) when your default value is already created and cheap, like a String literal or a static constant! If calculating the default takes time or queries a database, use orElseGet() instead! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{j as T,C as a,k as b,P as c,I as d};
