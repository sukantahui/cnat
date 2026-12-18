import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 5: Record Limitations & Serialization Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
import java.io.Serializable;\r
\r
public class RecordLimitationsArchitectureDemo {\r
\r
    // 1. Valid: Record implementing interfaces (Serializable, Comparable)\r
    public record SecuredStudentToken(int studentId, String token, long expiryEpoch) implements Serializable {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: RECORD LIMITATIONS & ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 HARD ARCHITECTURAL RULES OF JAVA RECORDS:");\r
        System.out.println("  1. Cannot extend any class (Records already implicitly extend java.lang.Record).");\r
        System.out.println("  2. Cannot be extended by any class (Records are implicitly 'final').");\r
        System.out.println("  3. Cannot declare additional non-static instance fields (All instance state must be in header).");\r
        System.out.println("  4. Cannot declare native methods.\\n");\r
\r
        System.out.println(">>> SAFE SERIALIZATION ARCHITECTURE:");\r
        System.out.println("  - Traditional Java serialization bypasses constructors via reflection (a massive security hole).");\r
        System.out.println("  - Record serialization ALWAYS invokes the Canonical Constructor, guaranteeing invariant validation!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 5: Record Limitations & Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT RECORDS CANNOT DO:\r
   - Cannot extend another class ('extends AnyClass' is a compilation error).\r
   - Cannot be subclassed ('class SubRecord extends MyRecord' is a compilation error).\r
   - Cannot declare extra instance fields ('private int extraState;' is a compilation error).\r
   - Cannot be abstract.\r
\r
2. WHAT RECORDS CAN DO:\r
   - Implement interfaces ('implements Serializable, Cloneable').\r
   - Declare static fields, static methods, static initializers.\r
   - Declare local records inside methods (Java 16+).\r
   - Declare generic type parameters ('record Pair<K, V>(K key, V value) {}').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"Can you declare an extra private instance field inside the body of a Java Record?",shortAnswer:"No! A Record cannot declare any instance fields outside of the component list specified in the record header. Doing so produces a compile-time error.",explanation:"Records guarantee that their state is 100% defined by their header components.",hint:"Compile-time error; all instance fields must be in the header.",level:"Beginner",codeExample:"record User(String name) { private int age; // COMPILE ERROR! }"},{question:"Why is serialization of Java Records more secure than traditional Java class serialization?",shortAnswer:"Traditional class serialization bypasses constructors and injects byte fields directly into memory. Record deserialization strictly calls the canonical constructor, ensuring all compact constructor validation rules are enforced.",explanation:"Prevents object state tampering attacks.",hint:"Record deserialization always calls the canonical constructor.",level:"Advanced",codeExample:"Deserialization invokes: new RecordName(c1, c2...)"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Record Architectural Limitations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Immutability, Inheritance & Serialization"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding the boundaries: why records cannot extend classes, why instance fields cannot be added, and transparent safe serialization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"RecordLimitationsArchitectureDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern Java Features FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 009_009 Topic 5: Record Limitations & Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic5_record_limitations_architecture_note.txt"})}),e.jsx(r,{note:"Records cannot declare additional non-static instance fields, cannot extend classes, and cannot be extended! They are designed purely as transparent data carriers! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 6: Sealed Classes & Interfaces (Java 17+ Standard - JEP 409)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class SealedClassesJep409Demo {\r
\r
    // Sealed Interface: Permitted subclasses explicitly declared\r
    public sealed interface PaymentMethod permits UpiPayment, CardPayment, NetBankingPayment {}\r
\r
    public static final class UpiPayment implements PaymentMethod {\r
        private final String upiId;\r
        public UpiPayment(String upiId) { this.upiId = upiId; }\r
        public String getUpiId() { return upiId; }\r
    }\r
\r
    public static final class CardPayment implements PaymentMethod {\r
        private final String last4Digits;\r
        public CardPayment(String last4Digits) { this.last4Digits = last4Digits; }\r
        public String getLast4Digits() { return last4Digits; }\r
    }\r
\r
    public static final class NetBankingPayment implements PaymentMethod {\r
        private final String bankCode;\r
        public NetBankingPayment(String bankCode) { this.bankCode = bankCode; }\r
        public String getBankCode() { return bankCode; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: SEALED CLASSES (JEP 409) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        PaymentMethod p1 = new UpiPayment("swadeep@upi");\r
        PaymentMethod p2 = new CardPayment("4421");\r
\r
        System.out.println("1. Created Permitted Payment Instances:");\r
        System.out.println("   - UPI Payment  : " + p1.getClass().getSimpleName());\r
        System.out.println("   - Card Payment : " + p2.getClass().getSimpleName());\r
\r
        System.out.println("\\n>>> WHY SEALED CLASSES ARE REVOLUTIONARY:");\r
        System.out.println("  1. Domain Integrity: Prevents unauthorized external subclasses from breaking invariants.");\r
        System.out.println("  2. Exhaustiveness: Enables the compiler to verify all cases in switch expressions!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 6: Sealed Classes & Interfaces (JEP 409)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE SEALED CLASSES:\r
   - Introduced in Java 17 (JEP 409).\r
   - Allows a class or interface to declare which other classes or interfaces may extend\r
     or implement it.\r
   - Syntax:\r
     'public sealed class Shape permits Circle, Rectangle, Triangle {}'\r
\r
2. CORE MOTIVATION:\r
   - Bridges the gap between fully open inheritance ('public') and closed ('final').\r
   - Models closed algebraic data types (ADTs) in object-oriented Java.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the primary architectural purpose of Sealed Classes in Java 17+?",shortAnswer:"To restrict which specific classes or interfaces can extend or implement a type, enabling domain modeling of closed type hierarchies and allowing the compiler to perform exhaustiveness checking in switch expressions.",explanation:"Prevents arbitrary external subclasses.",hint:"Restricts subclassing to an explicit permitted whitelist.",level:"Intermediate",codeExample:"public sealed interface Result permits Success, Failure {}"},{question:"Can an unauthorized third-party class in another package extend a sealed class?",shortAnswer:"No! The compiler enforces that all permitted subclasses must be declared in the permits clause and must reside in the same module or package as the sealed class.",explanation:"Guarantees domain boundary integrity at compile time.",hint:"No, compilation fails if the class is not explicitly permitted.",level:"Beginner",codeExample:"class Unauthorized extends SealedClass // COMPILE ERROR!"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Sealed Classes & Interfaces: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Restricting Subclassing (JEP 409)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Regaining control over class hierarchies: restricting which classes may extend or implement a type using sealed, permits, and closed type hierarchies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"SealedClassesJep409Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern Java Features FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 009_009 Topic 6: Sealed Classes (JEP 409)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic6_sealed_classes_jep409_note.txt"})}),e.jsx(r,{note:"Before Java 17, a class was either wide open for anyone to extend (public) or completely locked down (final). Sealed classes give you the perfect middle ground: you choose exactly WHICH subclasses are permitted! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 7: Sealed Hierarchy Modifiers - final, sealed, non-sealed\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class SealedHierarchyModifiersDemo {\r
\r
    // Root Sealed Class\r
    public abstract static sealed class AcademicCourse permits JavaCoreCourse, WebCourse, OpenCourse {}\r
\r
    // Option 1: FINAL - Completely closed (No further subclassing allowed)\r
    public static final class JavaCoreCourse extends AcademicCourse {}\r
\r
    // Option 2: SEALED - Cascaded restriction (Permits only specific sub-subclasses)\r
    public static sealed class WebCourse extends AcademicCourse permits ReactCourse, AngularCourse {}\r
    public static final class ReactCourse extends WebCourse {}\r
    public static final class AngularCourse extends WebCourse {}\r
\r
    // Option 3: NON-SEALED - Re-opened (Anyone can extend OpenCourse freely!)\r
    public static non-sealed class OpenCourse extends AcademicCourse {}\r
    public static class CommunityCourse extends OpenCourse {} // Legal!\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: SEALED HIERARCHY MODIFIERS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 MANDATORY SUBCLASS MODIFIERS:");\r
        System.out.println("  1. 'final'      : Prevents any further inheritance (JavaCoreCourse).");\r
        System.out.println("  2. 'sealed'     : Continues restricted inheritance down another level (WebCourse).");\r
        System.out.println("  3. 'non-sealed' : Unlocks the hierarchy; any class can extend it (OpenCourse).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 7: Sealed Hierarchy Modifiers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 SUBCLASS MODIFIER OPTIONS:\r
   - A permitted subclass of a sealed class MUST declare one of the following:\r
     1. 'final'      : Cannot be extended any further.\r
     2. 'sealed'     : Must define its own 'permits' clause.\r
     3. 'non-sealed' : Re-opens the hierarchy for open extension by any class.\r
\r
2. COMPILATION ENFORCEMENT:\r
   - Omitting all 3 modifiers on a permitted subclass causes a compile-time error.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What happens if a permitted subclass of a sealed class does not declare final, sealed, or non-sealed?",shortAnswer:"A compile-time error occurs. Java syntax mandates that every permitted subclass must explicitly declare whether it is final, sealed, or non-sealed.",explanation:"Ensures the author of the subclass explicitly declares its extension policy.",hint:"Causes a compilation error; one of the three modifiers is mandatory.",level:"Beginner",codeExample:"public class Sub extends SealedParent {} // COMPILE ERROR: missing final/sealed/non-sealed"},{question:"What is the purpose of the non-sealed keyword?",shortAnswer:"The non-sealed keyword allows a permitted subclass to opt out of the sealed restriction and re-open itself for unrestricted inheritance by any other class.",explanation:"Provides flexibility when a branch of a hierarchy needs open polymorphism.",hint:"Re-opens the hierarchy for open extension.",level:"Intermediate",codeExample:"public non-sealed class OpenBranch extends SealedRoot {}"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Sealed Hierarchy Modifiers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"final, sealed & non-sealed Subclasses"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 3 mandatory subclass modifiers: locking down with final, cascading with sealed, or opening up with non-sealed."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"SealedHierarchyModifiersDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern Java Features FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_009 Topic 7: Sealed Hierarchy Modifiers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic7_sealed_hierarchy_modifiers_note.txt"})}),e.jsx(r,{note:"Every permitted subclass of a sealed class MUST declare exactly ONE of three modifiers: 1) final (no further subclasses), 2) sealed (cascade restrictions), or 3) non-sealed (open for anyone)! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 8: Sealed Class Rules & Same-File Automatic Permits Inference\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class SealedRulesInferenceDemo {\r
\r
    // 1. Same-File Permits Inference:\r
    // Notice NO 'permits' clause here! Because all subclasses are in this same file,\r
    // javac infers 'permits SuccessResponse, ErrorResponse' automatically!\r
    public sealed interface ApiResponse {}\r
\r
    public record SuccessResponse(String payload, long timestamp) implements ApiResponse {}\r
    public record ErrorResponse(int errorCode, String errorMessage) implements ApiResponse {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SAME-FILE PERMITS INFERENCE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        ApiResponse res1 = new SuccessResponse("Data loaded successfully", System.currentTimeMillis());\r
        ApiResponse res2 = new ErrorResponse(404, "Student record missing");\r
\r
        System.out.println("1. Success Response: " + res1);\r
        System.out.println("2. Error Response  : " + res2);\r
\r
        System.out.println("\\n>>> SEALED INFERENCE RULES:");\r
        System.out.println("  - When subclasses are in the same .java file, 'permits' is optional.");\r
        System.out.println("  - Records can implement sealed interfaces directly (records are implicitly final!).");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 8: Sealed Rules & Same-File Inference\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PERMITS OMISSION RULE:\r
   - If all permitted subclasses or implementing records are declared in the SAME compilation\r
     unit (same .java file), the 'permits' clause can be omitted.\r
   - The compiler automatically discovers and populates the permitted list.\r
\r
2. RECORDS AS SEALED IMPLEMENTATIONS:\r
   - Java Records are implicitly 'final'.\r
   - Therefore, a record implementing a sealed interface fulfills the modifier requirement\r
     without needing to declare 'final'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"When is the 'permits' clause optional on a sealed class or interface?",shortAnswer:"When all permitted subclasses or records are declared within the same source file (.java file). The compiler infers the permits list automatically.",explanation:"Reduces boilerplate when defining closed algebraic sum types in one file.",hint:"When all subclasses are declared in the exact same .java source file.",level:"Intermediate",codeExample:"sealed interface Result {} record Ok() implements Result {} record Err() implements Result {}"},{question:"Why don't Java Records implementing a sealed interface need to declare the 'final' keyword?",shortAnswer:"Because all Java Records are implicitly final by specification. The compiler recognizes this and considers the sealed modifier requirement fully satisfied.",explanation:"Records cannot be extended, making them naturally sealed leaves.",hint:"Records are implicitly final by language specification.",level:"Beginner",codeExample:"record Success(String data) implements SealedResponse {} // Valid and implicitly final"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Sealed Class Rules: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Module Boundaries & Same-File Inference"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Advanced sealed rules: automatic permits inference when subclasses reside in the same source file, and modular package constraints."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"SealedRulesInferenceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern Java Features FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 009_009 Topic 8: Sealed Rules & Same-File Inference",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic8_sealed_rules_inference_note.txt"})}),e.jsx(r,{note:"Pro tip: If your permitted subclasses are defined in the SAME .java source file as the sealed class, you can omit the permits clause entirely! The compiler infers it automatically! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 9: Pattern Matching for instanceof (Java 16+ Standard - JEP 394)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class PatternMatchingInstanceOfDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: PATTERN MATCHING FOR INSTANCEOF - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Object mysteryObject1 = "Swadeep Paul (Barrackpore)";\r
        Object mysteryObject2 = 94.5;\r
        Object mysteryObject3 = new Student(101, "Tuhina Das");\r
\r
        System.out.println(">>> TESTING MODERN PATTERN MATCHING INSTANCEOF:");\r
        inspectObject(mysteryObject1);\r
        inspectObject(mysteryObject2);\r
        inspectObject(mysteryObject3);\r
\r
        // Conditional Pattern Matching with Flow Scoping (using && operator):\r
        Object textObj = "   Java Core 21 LTS   ";\r
        if (textObj instanceof String s && !s.isBlank()) {\r
            System.out.println("\\n>>> Pattern with Guard (&& s.isBlank()): Trimmed -> '" + s.trim() + "'");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static void inspectObject(Object obj) {\r
        // Modern Java 16+: Combines type check and casting into one step!\r
        if (obj instanceof String s) {\r
            System.out.println("  - Matched String  : " + s.toUpperCase() + " (Length: " + s.length() + ")");\r
        } else if (obj instanceof Double d) {\r
            System.out.println("  - Matched Double  : " + d + " (Formatted: " + String.format("%.2f", d) + "%)");\r
        } else if (obj instanceof Student s) {\r
            System.out.println("  - Matched Student : ID " + s.id() + ", Name: " + s.name());\r
        }\r
    }\r
\r
    record Student(int id, String name) {}\r
}\r
`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 9: Pattern Matching for instanceof (JEP 394)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PATTERN MATCHING INSTANCEOF SYNTAX:\r
   - Before Java 16:\r
     'if (obj instanceof String) { String s = (String) obj; System.out.println(s.length()); }'\r
   - Modern Java 16+:\r
     'if (obj instanceof String s) { System.out.println(s.length()); }'\r
\r
2. FLOW SCOPING (Scoping Rules):\r
   - The pattern variable 's' is in scope ONLY in branches where the pattern has matched.\r
   - Allowed in '&&' expressions:\r
     'if (obj instanceof String s && s.length() > 5)' → Legal (s is in scope on RHS of &&).\r
   - NOT allowed in '||' expressions:\r
     'if (obj instanceof String s || s.length() > 5)' → Compile error (s might not match).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"Why is 'if (obj instanceof String s || s.length() > 5)' a compilation error?",shortAnswer:"Because if obj is NOT a String, the left side is false and evaluation continues to the right side of the || operator where s was never initialized or bound, violating type safety.",explanation:"Flow scoping ensures pattern variables are only accessible when the type check definitely succeeded.",hint:"s is not definitely assigned on the right-hand side of || operator.",level:"Intermediate",codeExample:"// COMPILE ERROR: if (obj instanceof String s || s.length() > 0)"},{question:"Is pattern variable s in scope after an early return guard check?",shortAnswer:"Yes! If you write 'if (!(obj instanceof String s)) return;', the pattern variable s remains in scope for the remainder of the method block.",explanation:"Flow scoping recognizes that reaching subsequent lines implies obj was indeed a String.",hint:"Yes, flow scoping makes s available after a negative early return.",level:"Advanced",codeExample:"if (!(obj instanceof String s)) return; System.out.println(s.toUpperCase()); // Legal!"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Pattern Matching for ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"instanceof (JEP 394)"}),": Eliminating Explicit Casts"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Modern type testing: combining instanceof check and variable declaration into a single step, eliminating boilerplate (Type) obj casts."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:C,title:"PatternMatchingInstanceOfDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Modern Java Features FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:j,title:"Module 009_009 Topic 9: Pattern Matching for instanceof",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic9_pattern_matching_instanceof_note.txt"})}),e.jsx(r,{note:"Gone are the days of writing if (obj instanceof String) { String s = (String) obj; }! In modern Java, just write if (obj instanceof String s) and variable s is immediately available and typed! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{N as T,O as a,M as b,I as c,w as d};
