import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 0: Why Enums Are Needed: Eliminating Brittle Integer Constants Anti-Pattern\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class WhyEnumsAreEssentialDemo {\r
\r
    // ANTI-PATTERN: The "int Enum Pattern" (Pre-Java 5 Flawed Approach):\r
    public static final int COURSE_JAVA_CORE = 1;\r
    public static final int COURSE_SPRING_BOOT = 2;\r
    public static final int COURSE_ACCOTAX_GST = 3;\r
\r
    // Type-safe enum replacement:\r
    public enum CourseType {\r
        JAVA_CORE,\r
        SPRING_BOOT,\r
        ACCOTAX_GST\r
    }\r
\r
    public static void enrollWithLegacyInt(int courseCode) {\r
        System.out.println("  [LEGACY] Enrolled in course code: " + courseCode);\r
    }\r
\r
    public static void enrollWithTypeSafeEnum(CourseType course) {\r
        System.out.println("  [TYPE-SAFE ENUM] Enrolled in course: " + course);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY ENUMS ARE ESSENTIAL IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The Danger of the Legacy 'int Enum Pattern':");\r
        enrollWithLegacyInt(COURSE_JAVA_CORE); // Valid\r
        enrollWithLegacyInt(999999); // SILENT BUG: 999999 is not a valid course, but compiler allows it!\r
\r
        System.out.println("\\n>>> 2. The Type-Safety of Modern Java Enums:");\r
        enrollWithTypeSafeEnum(CourseType.JAVA_CORE); // Valid & Safe\r
        // enrollWithTypeSafeEnum(999999); // COMPILE ERROR! Cannot pass invalid integers!\r
\r
        System.out.println("\\n>>> WHY ENUMS WIN:");\r
        System.out.println("  1. Compile-Time Type Safety: Impossible to pass invalid values.");\r
        System.out.println("  2. Informative String Representation: Prints 'JAVA_CORE' instead of cryptic '1'.");\r
        System.out.println("  3. Immutable and Thread-Safe by design.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 0: Why Enums Are Needed\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INT ENUM ANTI-PATTERN FLAWS:\r
   - Zero compile-time type safety.\r
   - Allows invalid integers like 999999.\r
   - Prints raw digits instead of descriptive names.\r
\r
2. MODERN ENUM ADVANTAGES:\r
   - 100% Type-Safe.\r
   - Dedicated namespace.\r
   - Built-in toString(), equals(), hashCode().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What were the severe flaws of the pre-Java 5 'int enum pattern' (public static final int STATUS_ACTIVE = 1)?",shortAnswer:"1. Zero type-safety (any integer could be passed, leading to silent bugs). 2. No namespace safety (constants with value 1 in different domains could be compared or mixed up). 3. Brittle recompilation issues. 4. Meaningless print output (printed raw numbers instead of descriptive names).",explanation:"Effective Java Item 34 mandates using enums instead of int constants.",hint:"Zero type-safety, no namespace isolation, and meaningless numeric debug output.",level:"Beginner",codeExample:"public enum Status { ACTIVE, INACTIVE, SUSPENDED }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Anti-Pattern Elimination"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Enums Are Needed: Eliminating Brittle ",e.jsx("code",{className:"text-rose-400 font-mono",children:"int"})," Constants"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why modern Java architectures mandate type-safe enums: replacing brittle numeric codes, catching invalid states at compile time, and enhancing debugging logs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"WhyEnumsAreEssentialDemo.java",highlightLines:[7,10,11,12,16,17,18,19,23,27,36,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Why Enums FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 003_008 Topic 0: Why Enums Are Needed",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic0_why_enums_needed_note.txt"})}),e.jsx(r,{note:"Never use 'public static final int' for status codes or days of the week! If a student passes '99' to an int method, Java compiles it silently. With an Enum, the compiler blocks invalid data immediately! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 1: The 'enum' Keyword: Creating Type-Safe Enumeration Types & Constants\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
// Declaring a top-level or nested type-safe enum:\r
public enum AcademicBranch {\r
    BARRACKPORE,\r
    NAIHATI,\r
    SHYAMNAGAR,\r
    ICHAPUR\r
}\r
\r
class BranchUsageDemo {\r
\r
    public static void printBranchInfo(AcademicBranch branch) {\r
        System.out.println("  Selected Training Hub: " + branch);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 'enum' KEYWORD FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicBranch primaryCenter = AcademicBranch.BARRACKPORE;\r
        AcademicBranch extensionCenter = AcademicBranch.NAIHATI;\r
\r
        System.out.println(">>> 1. Utilizing Type-Safe Enum Constants:");\r
        printBranchInfo(primaryCenter);\r
        printBranchInfo(extensionCenter);\r
\r
        System.out.println("\\n>>> 2. Enum Reference Identity (== vs equals):");\r
        // Because enums are strictly singleton constants, '==' is always 100% safe and preferred!\r
        boolean isSame = (primaryCenter == AcademicBranch.BARRACKPORE);\r
        System.out.println("  primaryCenter == AcademicBranch.BARRACKPORE? " + isSame);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 1: The 'enum' Keyword\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENUM SYNTAX:\r
   - 'public enum Day { MON, TUE, WED }'\r
   - Constants are uppercase by convention.\r
   - Singleton guarantee in JVM.\r
   - Always compare enums using '==' instead of '.equals()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is it safe and recommended to compare Enum constants using the reference equality operator '==' in Java?",shortAnswer:"Because the JVM guarantees that each enum constant is an absolute singleton instance created once during class loading. There is only ever one instance of each enum constant in memory, making '==' completely safe, null-safe, and faster than '.equals()'.",explanation:"'==' prevents NullPointerException if the reference is null.",hint:"Enum constants are singleton instances in the JVM, so '==' is safe and null-friendly.",level:"Beginner",codeExample:"if (status == Status.ACTIVE) { ... } // Safe against null!"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type-Safe Enums"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"enum"})," Keyword: Creating Type-Safe Enumeration Types"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the foundation of Java enumerations: declaring domain constants, JVM singleton guarantees, and comparing enum constants with null-safe ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"=="})," operators."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"AcademicBranch.java",highlightLines:[7,8,9,10,11,12,13,28,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Keyword FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_008 Topic 1: The enum Keyword",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic1_enum_keyword_note.txt"})}),e.jsx(r,{note:"Always use '==' to compare enums! If myVar is null, 'myVar.equals(Status.ACTIVE)' will throw a NullPointerException, but 'myVar == Status.ACTIVE' returns false cleanly without crashing! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 2: How the Compiler Compiles Enums: Implicit java.lang.Enum Inheritance & Final Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class CompilerEnumInheritanceDemo {\r
\r
    public enum StudentGrade {\r
        A_PLUS, A, B, C, F\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: HOW THE COMPILER COMPILES ENUMS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> What the 'javac' Compiler Generates Under the Hood for 'StudentGrade':");\r
        System.out.println();\r
        System.out.println("  public final class StudentGrade extends java.lang.Enum<StudentGrade> {");\r
        System.out.println("      public static final StudentGrade A_PLUS = new StudentGrade("A_PLUS", 0);");\r
        System.out.println("      public static final StudentGrade A      = new StudentGrade("A", 1);");\r
        System.out.println("      public static final StudentGrade B      = new StudentGrade("B", 2);");\r
        System.out.println("      public static final StudentGrade C      = new StudentGrade("C", 3);");\r
        System.out.println("      public static final StudentGrade F      = new StudentGrade("F", 4);");\r
        System.out.println("      private StudentGrade(String name, int ordinal) { super(name, ordinal); }");\r
        System.out.println("      public static StudentGrade[] values() { ... }");\r
        System.out.println("      public static StudentGrade valueOf(String name) { ... }");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n>>> 3 CRITICAL ARCHITECTURAL CONSEQUENCES:");\r
        System.out.println("  1. Enums CANNOT extend another class (since Java lacks multiple class inheritance).");\r
        System.out.println("  2. Enum classes are implicitly 'final' (they cannot be subclassed).");\r
        System.out.println("  3. Enums CAN implement multiple interfaces!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 2: Compiler Enum Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPILER SYNTHESIS:\r
   - 'public final class MyEnum extends java.lang.Enum<MyEnum>'\r
   - Constants are 'public static final' fields initialized with super(name, ordinal).\r
   - Cannot extend any class (already extends java.lang.Enum).\r
   - CAN implement interfaces.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Can an enum in Java explicitly extend another class using the 'extends' keyword?",shortAnswer:"NO. Because the Java compiler automatically and implicitly makes every enum inherit from 'java.lang.Enum<E>'. Since Java does not support multiple class inheritance, an enum cannot extend any other class (though it CAN implement one or more interfaces).",explanation:"All enum classes are also implicitly final and cannot be subclassed.",hint:"Every enum implicitly extends java.lang.Enum; multiple inheritance of classes is forbidden.",level:"Intermediate",codeExample:"// enum Bad extends Parent {} // COMPILE ERROR: Cannot extend another class"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Compiler Decompilation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How the Compiler Compiles Enums: Implicit ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Enum"})," Inheritance"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Decompile Java enums under the hood: understanding how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"javac"})," converts enum syntax into a final class extending ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"java.lang.Enum"})," with static singleton constants."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"CompilerEnumInheritanceDemo.java",highlightLines:[7,10,17,18,19,20,21,22,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Inheritance FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 003_008 Topic 2: Compiler Enum Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic2_compiler_enum_note.txt"})}),e.jsx(r,{note:"If an interviewer asks: 'Can an enum extend a class?', answer with a confident NO! Because the compiler already made it extend java.lang.Enum, and Java does not support multiple class inheritance! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 3: Built-in Enum Methods: name(), ordinal(), values() & valueOf()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class BuiltInEnumMethodsDemo {\r
\r
    public enum TraineeStatus {\r
        REGISTERED,\r
        IN_TRAINING,\r
        GRADUATED,\r
        PLACED\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: BUILT-IN ENUM METHODS SUITE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeStatus current = TraineeStatus.IN_TRAINING;\r
\r
        // 1. name() -> Exact declared name as String:\r
        System.out.println(">>> 1. current.name()    : " + current.name());\r
\r
        // 2. ordinal() -> Zero-based position index (Avoid relying on ordinal in production databases!):\r
        System.out.println(">>> 2. current.ordinal() : " + current.ordinal() + " (Position 1)");\r
\r
        // 3. values() -> Static array of all constants in declaration order:\r
        System.out.println("\\n>>> 3. TraineeStatus.values() Array:");\r
        for (TraineeStatus s : TraineeStatus.values()) {\r
            System.out.printf("  - %-12s (Ordinal: %d)%n", s.name(), s.ordinal());\r
        }\r
\r
        // 4. valueOf(String) -> Parses String to Enum constant (Case-Sensitive!):\r
        TraineeStatus parsed = TraineeStatus.valueOf("PLACED");\r
        System.out.println("\\n>>> 4. TraineeStatus.valueOf("PLACED"): " + parsed);\r
\r
        // IllegalArgumentException if name does not exist:\r
        try {\r
            TraineeStatus.valueOf("UNKNOWN_STATUS");\r
        } catch (IllegalArgumentException e) {\r
            System.out.println(">>> 5. Caught IllegalArgumentException for invalid valueOf string!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 3: Built-in Enum Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE ENUM METHODS:\r
   - 'name()'            : Returns exact name String ('IN_TRAINING').\r
   - 'ordinal()'         : Returns 0-based declaration index (avoid for DB storage).\r
   - 'values()'          : Returns array of all constants in order.\r
   - 'valueOf("NAME")'   : Parses string to enum (throws IllegalArgumentException).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does Effective Java Item 35 strongly advise against relying on 'enum.ordinal()' for business logic or database persistence?",shortAnswer:"Because 'ordinal()' represents the zero-based declaration order. If a developer reorders constants, inserts a new constant in the middle, or deletes an obsolete constant, all ordinal integer values shift, corrupting persisted database records and business rankings.",explanation:"Store enum names ('String') or explicit integer codes in custom fields instead.",hint:"Reordering enum constants changes ordinal values, breaking stored database records.",level:"Intermediate",codeExample:"int pos = status.ordinal(); // DANGEROUS for database persistence"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Built-in Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Built-in Enum Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"name()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"ordinal()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"values()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"valueOf()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the standard enum utility suite: iterating array constants with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"values()"}),", parsing strings with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"valueOf()"}),", and avoiding ordinal database persistence pitfalls."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"BuiltInEnumMethodsDemo.java",highlightLines:[7,10,11,12,13,23,26,30,31,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Built-in Methods FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:E,title:"Module 003_008 Topic 3: Built-in Enum Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic3_builtin_enum_methods_note.txt"})}),e.jsx(r,{note:"Never store ordinal() in MySQL database columns! If someone adds a new enum constant at the top tomorrow, ordinal 0 becomes 1 and your entire database records will be scrambled! Store name() or a custom code! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 4: Iterating Enum Constants: For-Each Loop, Stream Pipelines & Arrays\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
import java.util.Arrays;\r
\r
public class EnumIterationPatternsDemo {\r
\r
    public enum WeekdaySchedule {\r
        MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ENUM ITERATION PATTERNS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Iterating with Enhanced For-Each Loop over values():");\r
        for (WeekdaySchedule day : WeekdaySchedule.values()) {\r
            boolean isWeekend = (day == WeekdaySchedule.SATURDAY || day == WeekdaySchedule.SUNDAY);\r
            System.out.printf("  Day: %-10s | Mode: %s%n", day, isWeekend ? "Weekend Lab / Rest" : "Classroom Lecture");\r
        }\r
\r
        System.out.println("\\n>>> 2. Modern Java 8+ Stream Processing over Enum Constants:");\r
        long weekendCount = Arrays.stream(WeekdaySchedule.values())\r
                .filter(d -> d == WeekdaySchedule.SATURDAY || d == WeekdaySchedule.SUNDAY)\r
                .count();\r
\r
        System.out.println("  Total Weekend Days in Schedule: " + weekendCount);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 4: Enum Iteration\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ITERATION PATTERNS:\r
   - For-each: 'for (MyEnum e : MyEnum.values())'\r
   - Stream API: 'Arrays.stream(MyEnum.values()).filter(...)'\r
   - Maintains exact declaration sequence.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"How do you iterate through all constants in a Java enum using a for-each loop and Java Stream API?",shortAnswer:"Invoke the static method 'EnumClass.values()' which returns an array of all enum constants in their exact declaration order. You can iterate over this array directly in an enhanced for-each loop ('for (Day d : Day.values())') or convert it to a Stream ('Arrays.stream(Day.values())').",explanation:"The values() method is synthesized by the Java compiler during compilation.",hint:"Use Enum.values() with an enhanced for-each loop or Arrays.stream().",level:"Beginner",codeExample:"for (Status s : Status.values()) { System.out.println(s); }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Iteration Patterns"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Iterating Enum Constants: For-Each Loops & Stream Pipelines"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Process enum constants systematically: traversing array constants with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"values()"}),", filtering schedules, and integrating functional Stream pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:b,title:"EnumIterationPatternsDemo.java",highlightLines:[7,10,11,20,21,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Iteration FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:A,title:"Module 003_008 Topic 4: Enum Iteration",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic4_enum_iteration_note.txt"})}),e.jsx(r,{note:"When building UI dropdown menus or REST validation lists, 'MyEnum.values()' allows you to populate all available options in 1 line of code! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{I as T,w as a,R as b,O as c,k as d};
