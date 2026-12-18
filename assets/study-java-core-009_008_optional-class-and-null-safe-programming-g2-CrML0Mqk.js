import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 10: ifPresent() & ifPresentOrElse() (Java 9+) - Clean Side-Effect Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class IfPresentOrElseDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: IFPRESENT & IFPRESENTORELSE (JAVA 9+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<String> activeStudent = Optional.of("Swadeep Paul (Barrackpore Center)");\r
        Optional<String> missingStudent = Optional.empty();\r
\r
        // 1. ifPresent(Consumer): Executes action only if value exists\r
        System.out.print("1. ifPresent on active student: ");\r
        activeStudent.ifPresent(name -> System.out.println("Notification sent to: " + name));\r
\r
        System.out.print("   ifPresent on missing student: ");\r
        missingStudent.ifPresent(name -> System.out.println("Notification sent to: " + name));\r
        System.out.println("(Zero side-effects, nothing executed!)");\r
\r
        // 2. ifPresentOrElse(Consumer, Runnable) [Java 9]: Both branches covered functionally!\r
        System.out.println("\\n2. Java 9 ifPresentOrElse() on active student:");\r
        activeStudent.ifPresentOrElse(\r
            name -> System.out.println("   [SUCCESS]: Welcome back, " + name + "!"),\r
            () -> System.out.println("   [WARNING]: Guest access - Please register at Barrackpore!")\r
        );\r
\r
        System.out.println("\\n3. Java 9 ifPresentOrElse() on missing student:");\r
        missingStudent.ifPresentOrElse(\r
            name -> System.out.println("   [SUCCESS]: Welcome back, " + name + "!"),\r
            () -> System.out.println("   [WARNING]: Guest access - Please register at Barrackpore Academy!")\r
        );\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 10: ifPresent & ifPresentOrElse (Java 9+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IFPRESENT(CONSUMER):\r
   - Signature: 'public void ifPresent(Consumer<? super T> action)'.\r
   - If a value is present, performs the given action with the value.\r
   - Otherwise, does nothing.\r
\r
2. IFPRESENTORELSE(CONSUMER, RUNNABLE) [JAVA 9+]:\r
   - Signature: 'public void ifPresentOrElse(Consumer<? super T> action, Runnable emptyAction)'.\r
   - If a value is present, invokes 'action.accept(value)'.\r
   - If absent, invokes 'emptyAction.run()'.\r
   - Provides a clean functional replacement for traditional 'if (opt.isPresent()) ... else ...'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"What is the key advantage of ifPresentOrElse() over traditional if-else blocks?",shortAnswer:"It allows handling both presence and absence in a single fluent expression without calling isPresent() and get() manually, preventing accidental NoSuchElementException bugs.",explanation:"Introduced in Java 9 to complete Optional branch handling.",hint:"Eliminates imperative if-else and prevents unsafe get() calls.",level:"Beginner",codeExample:"opt.ifPresentOrElse(System.out::println, () → System.out.println('Missing'));"},{question:"What functional interface types are used by ifPresentOrElse()?",shortAnswer:"1. java.util.function.Consumer<? super T> for the present value action. 2. java.lang.Runnable for the empty fallback action.",explanation:"Consumer accepts the present value; Runnable takes 0 args and returns void.",hint:"Consumer (for present) and Runnable (for empty).",level:"Intermediate",codeExample:"opt.ifPresentOrElse(Consumer<T>, Runnable);"}];function o(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ifPresent() & ifPresentOrElse()"}),": Side-Effect Execution (Java 9+)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Consuming present values cleanly: executing consumers when present, and handling both branches with ifPresentOrElse(Consumer, Runnable) in Java 9."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"IfPresentOrElseDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 009_008 Topic 10: ifPresent & ifPresentOrElse",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic10_ifpresent_ifpresentorelse_note.txt"})}),e.jsx(r,{note:"ifPresentOrElse() in Java 9 replaces the ugly if-else block! You pass a Consumer for the success case and a Runnable for the missing case! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 11: filter(Predicate) on Optional - Conditional Validation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class FilterPredicateOptionalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: FILTER(PREDICATE) ON OPTIONAL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<UserAccount> adminUser = Optional.of(new UserAccount("Swadeep", "ADMIN", true));\r
        Optional<UserAccount> guestUser = Optional.of(new UserAccount("Abhronila", "GUEST", true));\r
        Optional<UserAccount> disabledUser = Optional.of(new UserAccount("Debangshu", "ADMIN", false));\r
\r
        System.out.println(">>> TESTING ADMIN ACCESS VALIDATION VIA OPTIONAL.FILTER():");\r
\r
        // Validating admin role and active status via chained filters:\r
        checkAdminAccess("Admin User", adminUser);\r
        checkAdminAccess("Guest User", guestUser);\r
        checkAdminAccess("Disabled Admin", disabledUser);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static void checkAdminAccess(String label, Optional<UserAccount> userOpt) {\r
        Optional<UserAccount> authorizedAdmin = userOpt\r
            .filter(UserAccount::active)                       // Rule 1: Must be active\r
            .filter(u -> "ADMIN".equalsIgnoreCase(u.role())); // Rule 2: Must have ADMIN role\r
\r
        System.out.println("  - " + label + " Access Status: " + \r
            authorizedAdmin.map(u -> "GRANTED (" + u.username() + ")").orElse("DENIED / RESTRICTED"));\r
    }\r
\r
    record UserAccount(String username, String role, boolean active) {}\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 11: filter(Predicate) on Optional\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'public Optional<T> filter(Predicate<? super T> predicate)'.\r
   - If a value is present and matches the predicate, returns this Optional.\r
   - If a value is present but fails the predicate, returns 'Optional.empty()'.\r
   - If the Optional was already empty, returns 'Optional.empty()'.\r
\r
2. COMMON USE CASES:\r
   - Security permissions & role checks.\r
   - Numerical threshold validation.\r
   - Non-empty string validation ('opt.filter(s → !s.isBlank())').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"What does optional.filter(predicate) return if the Optional is empty?",shortAnswer:"It returns Optional.empty() immediately without evaluating the predicate.",explanation:"Safe to call without checking isPresent() first.",hint:"Returns Optional.empty() without running the predicate.",level:"Beginner",codeExample:"Optional.<String>empty().filter(s → s.length() > 5); // Returns Optional.empty()"},{question:"How can you validate that a String Optional contains non-blank text using filter?",shortAnswer:"By chaining .filter(Predicate.not(String::isBlank)) or .filter(s → !s.trim().isEmpty()).",explanation:"Converts blank string Optionals to Optional.empty() cleanly.",hint:"opt.filter(Predicate.not(String::isBlank))",level:"Intermediate",codeExample:"Optional<String> validText = textOpt.filter(Predicate.not(String::isBlank));"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"filter(Predicate)"}),": Conditional Value Retention on Optional"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Null-safe validation: evaluating predicate conditions on wrapped values, converting failing values to Optional.empty(), and eliminating guard clauses."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"FilterPredicateOptionalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:c,title:"Module 009_008 Topic 11: filter(Predicate) on Optional",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic11_filter_predicate_optional_note.txt"})}),e.jsx(r,{note:"Optional.filter() is fantastic for security and validation checks: if the student is inactive or the user is not an admin, filter() turns the Optional into Optional.empty() immediately! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 12: map(Function) on Optional - Safe 1-to-1 Value Transformation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class MapFunctionOptionalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: MAP(FUNCTION) ON OPTIONAL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Optional<StudentProfile> studentOpt = Optional.of(\r
            new StudentProfile(101, "Swadeep Paul", "Barrackpore", 94.0)\r
        );\r
\r
        // 1. Transforming StudentProfile -> String (Extracting Name)\r
        Optional<String> nameOpt = studentOpt.map(StudentProfile::name);\r
        System.out.println("1. Extracted Name Optional: " + nameOpt);\r
\r
        // 2. Transforming String -> Integer (Length calculation)\r
        Optional<Integer> lengthOpt = nameOpt.map(String::length);\r
        System.out.println("2. Name Length Optional   : " + lengthOpt);\r
\r
        // 3. Null-Safety inside map(): If mapper returns null, map() returns Optional.empty()!\r
        Optional<String> nullMapping = studentOpt.map(s -> (String) null);\r
        System.out.println("\\n3. Mapper returning null becomes: " + nullMapping + " (NO NPE!)");\r
\r
        // 4. Transforming on an EMPTY Optional: mapper is safely skipped\r
        Optional<StudentProfile> emptyStudent = Optional.empty();\r
        Optional<String> emptyName = emptyStudent.map(StudentProfile::name);\r
        System.out.println("4. Mapping on Empty Optional  : " + emptyName);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentProfile(int id, String name, String center, double score) {}\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 12: map(Function) on Optional\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: '<U> Optional<U> map(Function<? super T, ? extends U> mapper)'.\r
   - If a value is present, applies the mapping function to it.\r
   - If the mapping function returns a non-null result 'r', returns 'Optional.ofNullable(r)'.\r
   - If the mapping function returns null OR the Optional is empty, returns 'Optional.empty()'.\r
\r
2. NULL-PROTECTION FEATURE:\r
   - 'map()' wraps the output of the function using 'Optional.ofNullable()', automatically\r
     absorbing any null values produced by getter methods.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,O=[{question:"What happens if the function passed to Optional.map() returns null?",shortAnswer:"Optional.map() automatically converts the null result into Optional.empty() using Optional.ofNullable() under the hood, preventing NullPointerExceptions.",explanation:"Protects against legacy getter methods returning null.",hint:"Returns Optional.empty() safely.",level:"Intermediate",codeExample:"Optional.of('text').map(s → (String) null); // Returns Optional.empty()"},{question:"How does Optional.map() prevent nested null checks in deep object graphs?",shortAnswer:"By chaining map() calls: studentOpt.map(Student::getAddress).map(Address::getCity).orElse('Default'). If any intermediate getter returns null or is empty, the pipeline immediately resolves to Optional.empty().",explanation:"Flattens what would otherwise be a deeply nested if-null tree.",hint:"Chaining map() calls propagates empty state safely across the graph.",level:"Beginner",codeExample:"userOpt.map(User::getProfile).map(Profile::getEmail).orElse('no-email');"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"map(Function)"}),": Safe 1-to-1 Transformations on Optional"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Null-safe property navigation: extracting fields, transforming datatypes, and automatic Optional wrapping of non-null results."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"MapFunctionOptionalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:O})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 009_008 Topic 12: map(Function) on Optional",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic12_map_function_optional_note.txt"})}),e.jsx(r,{note:"If the function passed to map() returns null, map() automatically converts the result into Optional.empty() for you! No NullPointerException possible! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 13: flatMap(Function) on Optional - Un-Nesting Optional Returning Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.Optional;\r
\r
public class FlatMapFunctionOptionalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: FLATMAP(FUNCTION) ON OPTIONAL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Student student = new Student("Swadeep Paul", Optional.of(new Address("Barrackpore")));\r
        Student studentNoAddress = new Student("Tuhina Das", Optional.empty());\r
\r
        // 1. THE MAP PROBLEM: Produces nested Optional<Optional<Address>>!\r
        Optional<Student> studentOpt = Optional.of(student);\r
        Optional<Optional<Address>> nested = studentOpt.map(Student::address);\r
        System.out.println("1. Using map() creates clunky nested: " + nested);\r
\r
        // 2. THE FLATMAP SOLUTION: Flattens to single Optional<Address>\r
        Optional<Address> flatAddress = studentOpt.flatMap(Student::address);\r
        System.out.println("2. Using flatMap() flattens cleanly: " + flatAddress);\r
\r
        // 3. Multi-level flatMap Chaining (Student -> Optional<Address> -> Optional<String> City):\r
        String city = studentOpt\r
            .flatMap(Student::address)\r
            .map(Address::city)\r
            .orElse("NO_CITY_REGISTERED");\r
        System.out.println("3. Extracted City via flatMap chain: " + city);\r
\r
        // 4. Missing address handled gracefully:\r
        String cityMissing = Optional.of(studentNoAddress)\r
            .flatMap(Student::address)\r
            .map(Address::city)\r
            .orElse("NO_CITY_REGISTERED");\r
        System.out.println("4. Missing Address City via chain  : " + cityMissing);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record Student(String name, Optional<Address> address) {}\r
    record Address(String city) {}\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 13: flatMap(Function) on Optional\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: '<U> Optional<U> flatMap(Function<? super T, ? extends Optional<? extends U>> mapper)'.\r
   - Unlike 'map()', which wraps the function return value in an 'Optional', 'flatMap()' expects\r
     the function to RETURN an 'Optional<U>' directly, and does NOT add an extra layer of wrapping.\r
\r
2. MAP VS FLATMAP SUMMARY:\r
   -----------------------------------------------------------------------------\r
   METHOD     FUNCTION RETURN TYPE      RESULT TYPE\r
   -----------------------------------------------------------------------------\r
   map()      U                         Optional<U>\r
   map()      Optional<U>               Optional<Optional<U>> (Nested!)\r
   flatMap()  Optional<U>               Optional<U> (Cleanly flattened!)\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"When should you use Optional.flatMap() instead of Optional.map()?",shortAnswer:"Use flatMap() when the mapping function itself returns an Optional<U>. flatMap un-nests the result so you get Optional<U> instead of a cumbersome nested Optional<Optional<U>>.",explanation:"Analogous to flatMap in Streams.",hint:"Use flatMap when the transformation function already returns an Optional.",level:"Intermediate",codeExample:"userOpt.flatMap(User::getOptionalAddress).map(Address::getCity);"},{question:"What happens if flatMap's mapping function returns null instead of an Optional?",shortAnswer:"A NullPointerException is thrown. The contract of flatMap requires the mapper to return a non-null Optional (or Optional.empty()).",explanation:"Returning raw null from flatMap mapper violates the contract.",hint:"Throws NullPointerException if the mapping function returns null.",level:"Advanced",codeExample:"opt.flatMap(x → null); // Throws NullPointerException!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"flatMap(Function)"}),": Flattening Nested Optionals"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preventing Optional<Optional<T>> nesting: flattening methods that already return Optional into clean 1-level Optional chains."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"FlatMapFunctionOptionalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_008 Topic 13: flatMap(Function) on Optional",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic13_flatmap_function_optional_note.txt"})}),e.jsx(r,{note:"Whenever a getter returns an Optional (e.g. getAddress() returns Optional<Address>), using map() gives you Optional<Optional<Address>>! Use flatMap() to flatten it into a clean Optional<Address>! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 009_008: The Optional Class & Null-Safe Functional Programming\r
 * Topic 14: Optional.stream() (Java 9+) - Bridging Optionals into Stream Pipelines\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.optional;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class OptionalStreamJava9Demo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: OPTIONAL.STREAM() (JAVA 9+) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> studentIds = List.of(101, 999, 102, 888, 103);\r
\r
        // We lookup students by ID: valid IDs return Optional.of(Student), invalid return Optional.empty()\r
        System.out.println(">>> 1. Processing List of IDs and fetching Student Optionals:");\r
\r
        // Java 9 Idiom: flatMap(Optional::stream)\r
        // 1. findStudent(101) -> Optional.of("Swadeep")  -> Stream of ["Swadeep"]\r
        // 2. findStudent(999) -> Optional.empty()         -> Empty Stream [] (Vanishes!)\r
        // 3. findStudent(102) -> Optional.of("Tuhina")   -> Stream of ["Tuhina"]\r
        List<String> foundStudents = studentIds.stream()\r
            .map(OptionalStreamJava9Demo::findStudentById) // Stream<Optional<String>>\r
            .flatMap(Optional::stream)                     // Stream<String> (Java 9 magic!)\r
            .map(String::toUpperCase)\r
            .toList();\r
\r
        System.out.println(">>> 2. Collected Active Students (Empty Optionals Dropped):");\r
        foundStudents.forEach(s -> System.out.println("   - " + s));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static Optional<String> findStudentById(int id) {\r
        if (id == 101) return Optional.of("Swadeep Paul (Barrackpore)");\r
        if (id == 102) return Optional.of("Tuhina Das (Naihati)");\r
        if (id == 103) return Optional.of("Abhronila Das (Shyamnagar)");\r
        return Optional.empty(); // Not found\r
    }\r
}\r
`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_008: The Optional Class & Null-Safe Functional Programming\r
Topic 14: Optional.stream() (Java 9+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT (Java 9+):\r
   - Signature: 'public Stream<T> stream()'.\r
   - If a value is present, returns a sequential Stream containing ONLY that single value.\r
   - If empty, returns an EMPTY Stream of size 0.\r
\r
2. THE CANONICAL STREAM-OPTIONAL IDIOM:\r
   - 'Stream<Optional<T>>' → 'Stream<T>':\r
     'stream.flatMap(Optional::stream)'\r
   - Replaces clunky Java 8 pattern:\r
     'stream.filter(Optional::isPresent).map(Optional::get)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"How does Optional.stream() simplify transforming Stream<Optional<T>> to Stream<T> in Java 9+?",shortAnswer:"Using stream.flatMap(Optional::stream). For present Optionals, it produces a 1-element stream that is unwrapped; for empty Optionals, it produces a 0-element stream that is discarded during flattening.",explanation:"Replaces .filter(Optional::isPresent).map(Optional::get).",hint:"stream.flatMap(Optional::stream)",level:"Intermediate",codeExample:"List<User> users = userIds.stream().map(repo::findById).flatMap(Optional::stream).toList();"},{question:"What does Optional.empty().stream().count() return?",shortAnswer:"It returns 0L, representing an empty stream of size 0.",explanation:"Optional.of('val').stream().count() returns 1L.",hint:"Returns 0L.",level:"Beginner",codeExample:"Optional.empty().stream().count(); // 0"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_008 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Optional & Null-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Converting Optional to Stream: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Optional.stream()"})," (Java 9+)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Bridging Optionals and Streams: using stream.flatMap(Optional::stream) to filter and unwrap present optionals in collection streams."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"OptionalStreamJava9Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Optional & Null-Safe Programming FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:N,title:"Module 009_008 Topic 14: Optional.stream() in Java 9",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_008_topic14_optional_stream_java9_note.txt"})}),e.jsx(r,{note:"In Java 9, Optional.stream() made filtering lists of Optionals effortless: just write stream.flatMap(Optional::stream) and all empty Optionals vanish while present values are automatically unwrapped! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{j as T,M as a,C as b,I as c,k as d};
