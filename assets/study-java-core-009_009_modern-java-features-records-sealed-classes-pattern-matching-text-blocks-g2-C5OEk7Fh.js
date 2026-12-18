import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 10: Pattern Matching for switch & when Guards (Java 21+ Standard - JEP 441)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class PatternMatchingSwitchJava21Demo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: PATTERN MATCHING FOR SWITCH (JAVA 21) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> TESTING JAVA 21 PATTERN SWITCH WITH GUARDS (when):");\r
        System.out.println("  1. " + formatValue("Swadeep Paul"));\r
        System.out.println("  2. " + formatValue("A"));\r
        System.out.println("  3. " + formatValue(95));\r
        System.out.println("  4. " + formatValue(45));\r
        System.out.println("  5. " + formatValue(new Student(101, "Tuhina Das")));\r
        System.out.println("  6. " + formatValue(null));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    // Modern Java 21 Pattern Matching switch Expression:\r
    static String formatValue(Object obj) {\r
        return switch (obj) {\r
            case null -> "NULL VALUE DETECTED (Handled safely without NPE!)";\r
            // Pattern with guard clause 'when':\r
            case String s when s.length() > 5 -> "Long String (" + s.length() + " chars): " + s.toUpperCase();\r
            case String s -> "Short String: " + s;\r
            case Integer i when i >= 85 -> "Distinction Score: " + i + "%";\r
            case Integer i -> "Standard Score: " + i + "%";\r
            case Student s -> "Student Record: ID " + s.id() + ", Name: " + s.name();\r
            default -> "Unrecognized Type: " + obj.getClass().getSimpleName();\r
        };\r
    }\r
\r
    record Student(int id, String name) {}\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 10: Pattern Matching for switch (Java 21)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS PATTERN SWITCH (Java 21 Standard - JEP 441):\r
   - Switch statements and expressions can now match on object types directly.\r
   - Eliminates cascading 'if-else-if instanceof' chains.\r
\r
2. KEY FEATURES:\r
   1. Type Patterns: 'case String s → ...'\r
   2. Guard Clauses ('when'): 'case String s when s.length() > 5 → ...'\r
   3. Direct Null Handling: 'case null → ...' (No longer throws NullPointerException by default).\r
   4. Exhaustiveness Checking: Compiler ensures all possible values are covered.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"How does Java 21 pattern switch handle null values?",shortAnswer:"In Java 21, you can explicitly define a 'case null ->' branch inside the switch. If no 'case null' is provided and null is passed to a pattern switch, it throws a NullPointerException by default.",explanation:"Provides clean, declarative null handling.",hint:"Supports explicit 'case null ->' branch.",level:"Beginner",codeExample:"switch (obj) { case null → 'Empty'; case String s → s; default → 'Other'; }"},{question:"What keyword is used for guard clauses in Java 21 pattern matching switch?",shortAnswer:"The 'when' keyword (e.g. 'case String s when s.length() > 10 → ...').",explanation:"Earlier preview versions experimented with '&&', but Java 21 finalized 'when'.",hint:"The 'when' keyword.",level:"Beginner",codeExample:"case Integer score when score >= 90 → 'Distinction';"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Pattern Matching for ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"switch & when Guards (JEP 441)"}),": Modern Dispatching"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Data-oriented programming in Java 21: switching on object types, replacing if-else chains, null case handling, and boolean when guard clauses."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PatternMatchingSwitchJava21Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 009_009 Topic 10: Pattern Matching for switch (Java 21)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic10_pattern_matching_switch_java21_note.txt"})}),e.jsx(a,{note:"In Java 21, switch can test types directly with case String s, case Integer i, and case null! You can even add guard conditions with when s.length() > 10! It replaces massive if-else cascades! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 11: Exhaustiveness Checking in Switch Expressions with Sealed Classes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class ExhaustivenessCheckingSwitchDemo {\r
\r
    // Sealed hierarchy: Only 3 permitted subtypes\r
    public sealed interface PaymentStatus permits Pending, Successful, Failed {}\r
\r
    public record Pending(String transactionRef, long initiatedEpoch) implements PaymentStatus {}\r
    public record Successful(String transactionRef, String authCode, double amount) implements PaymentStatus {}\r
    public record Failed(String transactionRef, String errorCode, String reason) implements PaymentStatus {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: EXHAUSTIVENESS CHECKING WITH SEALED TYPES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PaymentStatus status1 = new Successful("TXN-101", "AUTH-9942", 4500.0);\r
        PaymentStatus status2 = new Failed("TXN-102", "ERR-INSUFFICIENT-FUNDS", "Declined by bank");\r
        PaymentStatus status3 = new Pending("TXN-103", System.currentTimeMillis());\r
\r
        System.out.println("1. " + generateUserAlert(status1));\r
        System.out.println("2. " + generateUserAlert(status2));\r
        System.out.println("3. " + generateUserAlert(status3));\r
\r
        System.out.println("\\n>>> THE POWER OF EXHAUSTIVENESS:");\r
        System.out.println("  - Notice there is NO 'default' branch in generateUserAlert()!");\r
        System.out.println("  - The compiler proves all 3 subtypes (Pending, Successful, Failed) are covered.");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    // Modern Exhaustive Switch Expression: NO 'default' needed!\r
    static String generateUserAlert(PaymentStatus status) {\r
        return switch (status) {\r
            case Successful s -> "✅ Payment of ₹" + s.amount() + " confirmed (Auth: " + s.authCode() + ")";\r
            case Failed f     -> "❌ Payment failed [" + f.errorCode() + "]: " + f.reason();\r
            case Pending p    -> "⏳ Payment " + p.transactionRef() + " is currently processing...";\r
            // If someone adds 'case Refunded' to PaymentStatus, this file WILL NOT COMPILE\r
            // until 'case Refunded' is explicitly handled here!\r
        };\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 11: Exhaustiveness Checking with Sealed Types\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOW EXHAUSTIVENESS WORKS:\r
   - When switching on an enum or a 'sealed' type, the compiler knows the full closed\r
     set of permitted subclasses.\r
   - If the 'switch' expression covers every permitted subclass, NO 'default' branch is required.\r
\r
2. ARCHITECTURAL SAFETY:\r
   - If a new permitted subclass is added in the future, the compiler generates errors\r
     at all switch sites across the codebase that fail to cover the new type.\r
   - Eliminates silent runtime bugs caused by forgotten switch branches.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why is omitting the 'default' branch considered an advantage when switching over sealed hierarchies?",shortAnswer:"Because omitting 'default' forces the Java compiler to verify that every permitted subclass is explicitly handled. If a new subclass is added later, the compiler immediately flags all incomplete switch sites.",explanation:"A default branch would swallow the new subclass silently, leading to subtle runtime bugs.",hint:"Ensures future subclasses are caught at compile time rather than swallowed by default.",level:"Advanced",codeExample:"switch (sealedShape) { case Circle c → ...; case Rect r → ...; } // 100% verified"},{question:"Does exhaustiveness checking apply to switch statements as well as switch expressions?",shortAnswer:"In Java 21+, pattern switch statements as well as switch expressions require exhaustiveness when operating on sealed types or pattern selectors.",explanation:"Ensures type safety across all modern switch constructs.",hint:"Yes, pattern switch statements also require exhaustiveness in Java 21.",level:"Intermediate",codeExample:"switch (status) { case Ok → ...; case Err → ...; }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Exhaustiveness Checking: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Switch Expressions with Sealed Types"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Compile-time perfection: combining Sealed Classes with pattern switch to eliminate default branches and catch missing subclasses during compilation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ExhaustivenessCheckingSwitchDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 009_009 Topic 11: Exhaustiveness Checking in Switch",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic11_exhaustiveness_checking_switch_note.txt"})}),e.jsx(a,{note:"When you switch over a sealed hierarchy, the compiler KNOWS every permitted subclass! If you cover all of them, NO default branch is needed! And if someone adds a new subclass tomorrow, your code refuses to compile until you handle it! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 12: Record Patterns (Java 21+ Standard - JEP 440) - Direct Deconstruction\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class RecordPatternsJep440Demo {\r
\r
    public record Center(String city, String district) {}\r
    public record Student(String name, Center center, double score) {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: RECORD PATTERNS (JEP 440) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Object studentObj = new Student("Swadeep Paul", new Center("Barrackpore", "North 24 Parganas"), 94.5);\r
\r
        // 1. Basic Record Pattern with instanceof: Direct Deconstruction!\r
        if (studentObj instanceof Student(String name, Center center, double score)) {\r
            System.out.println("1. Deconstructed Student Record Directly:");\r
            System.out.println("   - Extracted Name  : " + name);\r
            System.out.println("   - Extracted Center: " + center.city());\r
            System.out.println("   - Extracted Score : " + score + "%");\r
        }\r
\r
        // 2. NESTED Record Pattern (Deep Destructuring in 1 Step!):\r
        System.out.println("\\n2. Deep Nested Record Destructuring in Java 21:");\r
        if (studentObj instanceof Student(String name, Center(String city, String district), double score)) {\r
            System.out.println("   - Student Name    : " + name);\r
            System.out.println("   - Extracted City  : " + city);\r
            System.out.println("   - Extracted Dist  : " + district);\r
            System.out.println("   - Extracted Score : " + score + "%");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 12: Record Patterns (JEP 440)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE RECORD PATTERNS (Java 21 Standard - JEP 440):\r
   - Allows deconstructing record instances into their individual constituent components\r
     directly inside 'instanceof' and 'switch' expressions.\r
   - Syntax:\r
     'if (obj instanceof Point(int x, int y)) { /* use x and y directly */ }'\r
\r
2. NESTED RECORD PATTERNS:\r
   - Records containing other records can be destructured recursively in a single pattern:\r
     'if (obj instanceof Order(Customer(String name, Address(String city)), double total))'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What is the primary benefit of Record Patterns introduced in Java 21 (JEP 440)?",shortAnswer:"Record Patterns enable direct, concise deconstruction of record components into local pattern variables inside instanceof and switch expressions without calling individual accessor methods manually.",explanation:"Enables elegant data-oriented programming.",hint:"Destructures record components directly without calling accessor methods.",level:"Intermediate",codeExample:"if (obj instanceof Point(int x, int y)) { System.out.println(x + y); }"},{question:"Can Record Patterns be nested inside other Record Patterns?",shortAnswer:"Yes! Java 21 supports arbitrary levels of nested record pattern deconstruction, allowing deep component extraction in a single expression.",explanation:"Unpacks composite nested data structures seamlessly.",hint:"Supports recursive nested deconstruction.",level:"Advanced",codeExample:"if (obj instanceof Rect(Point(int x1, int y1), Point(int x2, int y2))) { ... }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Record Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Deconstructing Records in Pattern Matching (JEP 440)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Direct component destructuring: extracting record components in place with Point(int x, int y) and nested record patterns in Java 21."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"RecordPatternsJep440Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_009 Topic 12: Record Patterns (JEP 440)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic12_record_patterns_jep440_note.txt"})}),e.jsx(a,{note:"Record Patterns in Java 21 let you deconstruct an object on the fly! Instead of writing Student s and then calling s.name() and s.score(), you write Student(String name, double score) and the fields are already extracted! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 13: Sequenced Collections (Java 21+ Standard - JEP 431) - Modern Java Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
import java.util.ArrayList;\r
import java.util.LinkedHashMap;\r
import java.util.LinkedHashSet;\r
import java.util.List;\r
import java.util.SequencedCollection;\r
import java.util.SequencedMap;\r
import java.util.SequencedSet;\r
\r
public class SequencedCollectionsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: SEQUENCED COLLECTIONS (JAVA 21) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. SequencedCollection on List (getFirst(), getLast(), addFirst(), addLast(), reversed())\r
        SequencedCollection<String> studentList = new ArrayList<>(List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das"));\r
        studentList.addFirst("Anish Dey (Head)");\r
        studentList.addLast("Priya Sharma (Tail)");\r
\r
        System.out.println("1. SequencedCollection (List):");\r
        System.out.println("   - Full List     : " + studentList);\r
        System.out.println("   - getFirst()    : " + studentList.getFirst());\r
        System.out.println("   - getLast()     : " + studentList.getLast());\r
        System.out.println("   - reversed()    : " + studentList.reversed());\r
\r
        // 2. SequencedSet on LinkedHashSet\r
        SequencedSet<String> centerSet = new LinkedHashSet<>(List.of("Barrackpore", "Naihati", "Shyamnagar"));\r
        System.out.println("\\n2. SequencedSet (LinkedHashSet):");\r
        System.out.println("   - First Center  : " + centerSet.getFirst());\r
        System.out.println("   - Last Center   : " + centerSet.getLast());\r
        System.out.println("   - Reversed View : " + centerSet.reversed());\r
\r
        // 3. SequencedMap on LinkedHashMap (firstEntry(), lastEntry(), reversed())\r
        SequencedMap<Integer, String> studentMap = new LinkedHashMap<>();\r
        studentMap.put(101, "Swadeep");\r
        studentMap.put(102, "Tuhina");\r
        studentMap.put(103, "Abhronila");\r
\r
        System.out.println("\\n3. SequencedMap (LinkedHashMap):");\r
        System.out.println("   - firstEntry()  : " + studentMap.firstEntry());\r
        System.out.println("   - lastEntry()   : " + studentMap.lastEntry());\r
        System.out.println("   - reversed()    : " + studentMap.reversed());\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" SEGMENT 9 FULLY COMPLETE: FUNCTIONAL & MODERN JAVA (8 -> 21) MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 13: Sequenced Collections (Java 21 JEP 431) Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE NEW INTERFACES (Java 21 JEP 431):\r
   - 'SequencedCollection<E>': Extends 'Collection<E>'.\r
     * 'addFirst(E)', 'addLast(E)'\r
     * 'getFirst()', 'getLast()'\r
     * 'removeFirst()', 'removeLast()'\r
     * 'SequencedCollection<E> reversed()' → Reverse-ordered view.\r
   - 'SequencedSet<E>': Extends 'Set<E>, SequencedCollection<E>'.\r
   - 'SequencedMap<K, V>': Extends 'Map<K, V>'.\r
     * 'firstEntry()', 'lastEntry()', 'pollFirstEntry()', 'pollLastEntry()', 'reversed()'.\r
\r
2. UNIFIED ENCOUNTER ORDER API:\r
   - Unifies List, Deque, LinkedHashSet, SortedSet, LinkedHashMap under a single standard contract.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What problem was solved by introducing Sequenced Collections in Java 21 (JEP 431)?",shortAnswer:"Prior to Java 21, the Java Collections Framework lacked a unified interface for collections with a defined encounter order, forcing developers to use different, awkward APIs (list.get(0), deque.getFirst(), set.iterator().next()) for the same conceptual operation.",explanation:"SequencedCollection unifies first/last/reversed access across Lists, Sets, and Maps.",hint:"Unifies first, last, and reverse-order access across all ordered collection types.",level:"Intermediate",codeExample:"list.getFirst(); set.getLast(); map.firstEntry(); map.reversed();"},{question:"Does calling collection.reversed() in Java 21 create a new copy of the collection?",shortAnswer:"No. reversed() returns a lightweight, zero-copy reverse-ordered view of the original collection. Mutations on the reversed view reflect in the original collection and vice-versa.",explanation:"Highly memory and performance efficient.",hint:"Returns a zero-copy reverse-ordered view.",level:"Intermediate",codeExample:"SequencedCollection<String> rev = list.reversed(); // Zero copy view"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Sequenced Collections: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Unified First/Last APIs (Java 21 JEP 431)"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Fixing a 25-year collection omission: SequencedCollection, SequencedSet, SequencedMap with getFirst(), getLast(), addFirst(), and reversed()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"SequencedCollectionsCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 009_009 Topic 13: Sequenced Collections Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic13_sequenced_collections_capstone_note.txt"})}),e.jsx(a,{note:"Before Java 21, getting the first element of a List was list.get(0), of a Deque was deque.getFirst(), and of a LinkedHashSet required iterator().next()! Java 21 solved this 25-year headache with SequencedCollection: list.getFirst(), list.getLast(), and list.reversed()! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{T,N as a,j as b,C as c};
