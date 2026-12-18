import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 10: Enums Implementing Interfaces: Extensible Enums & Strategy Pattern\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
// Common Interface:\r
interface TaxAssessmentStrategy {\r
    double computeTax(double taxableIncome);\r
}\r
\r
// Enum implementing interface for Indian Income Tax Regimes:\r
public enum IncomeTaxRegime implements TaxAssessmentStrategy {\r
    OLD_REGIME {\r
        @Override\r
        public double computeTax(double taxableIncome) {\r
            // Allows 80C deductions, higher progressive slab rate:\r
            return taxableIncome * 0.20;\r
        }\r
    },\r
    NEW_REGIME {\r
        @Override\r
        public double computeTax(double taxableIncome) {\r
            // Lower progressive rate, no 80C deductions:\r
            return taxableIncome * 0.15;\r
        }\r
    };\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: ENUMS IMPLEMENTING INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double traineeIncome = 800000.0; // 8 Lakhs INR\r
\r
        System.out.println(">>> Calculating Tax via Polymorphic TaxAssessmentStrategy Interface:");\r
        for (TaxAssessmentStrategy strategy : IncomeTaxRegime.values()) {\r
            double tax = strategy.computeTax(traineeIncome);\r
            System.out.printf("  %s -> Tax Payable: %.2f INR%n", strategy, tax);\r
        }\r
\r
        System.out.println("\\n>>> EXTENSIBLE STRATEGY PATTERN:");\r
        System.out.println("  By implementing interfaces, enums can be passed polymorphically to any method expecting that interface!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 10: Enums Implementing Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERFACE IMPLEMENTATION:\r
   - 'public enum MyEnum implements MyInterface'\r
   - Can implement multiple interfaces.\r
   - Enables Strategy Pattern with enums.\r
   - Polymorphically assignable to interface reference types.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does Java permit Enums to implement interfaces even though they cannot extend classes?",shortAnswer:"Implementing interfaces allows enums to participate in polymorphic hierarchies and the Strategy Design Pattern. It enables passing enum constants to generic APIs expecting an interface type (e.g. 'TaxStrategy'), achieving extensible behavior without violating the single-class-inheritance rule.",explanation:"Effective Java Item 38: Emulate extensible enums with interfaces.",hint:"Allows enums to participate polymorphically in design patterns and generic APIs.",level:"Intermediate",codeExample:"public enum MathOp implements BinaryOperation { ADD, SUBTRACT }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interface Extensibility"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Enums Implementing Interfaces: Extensible Enums & The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Strategy Pattern"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build extensible strategy engines: implementing interfaces across enum constants to enable polymorphic assignment and pluggable tax calculation rules."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"IncomeTaxRegime.java",highlightLines:[7,12,13,14,19,20,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Interface Implementation FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 003_008 Topic 10: Enums Implementing Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic10_enums_implementing_interfaces_note.txt"})}),e.jsx(r,{note:"If you need extensible enums (where different modules can add new operations), have an interface like 'Operation' and let different enums implement it! This is pure Effective Java elegance! — Sukanta Hui"})]})}const y=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 11: High-Performance Enum Collections: java.util.EnumSet (Bit-Vector) & EnumMap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
import java.util.EnumMap;\r
import java.util.EnumSet;\r
\r
public class EnumSetAndEnumMapHighPerformanceDemo {\r
\r
    public enum AccessPermission {\r
        READ, WRITE, EXECUTE, DELETE, AUDIT\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: EnumSet & EnumMap HIGH PERFORMANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. EnumSet (Backed by a single 64-bit Long bit-vector! Extremely fast bitwise operations):\r
        EnumSet<AccessPermission> adminPermissions = EnumSet.allOf(AccessPermission.class);\r
        EnumSet<AccessPermission> studentPermissions = EnumSet.of(AccessPermission.READ, AccessPermission.EXECUTE);\r
        EnumSet<AccessPermission> writeOnlyRange = EnumSet.range(AccessPermission.WRITE, AccessPermission.DELETE);\r
\r
        System.out.println(">>> 1. java.util.EnumSet (Bit-Vector Backed Set):");\r
        System.out.println("  Admin Permissions   : " + adminPermissions);\r
        System.out.println("  Student Permissions : " + studentPermissions);\r
        System.out.println("  Write Range         : " + writeOnlyRange);\r
        System.out.println("  Student has WRITE?  : " + studentPermissions.contains(AccessPermission.WRITE));\r
\r
        // 2. EnumMap (Backed internally by a compact array indexed by ordinal! Faster than HashMap):\r
        EnumMap<AcademicBranch, Integer> branchEnrollments = new EnumMap<>(AcademicBranch.class);\r
        branchEnrollments.put(AcademicBranch.BARRACKPORE, 150);\r
        branchEnrollments.put(AcademicBranch.NAIHATI, 85);\r
        branchEnrollments.put(AcademicBranch.SHYAMNAGAR, 60);\r
\r
        System.out.println("\\n>>> 2. java.util.EnumMap (Compact Array-Backed Map):");\r
        branchEnrollments.forEach((branch, count) ->\r
                System.out.printf("  Center: %-12s -> Active Trainees: %d%n", branch, count)\r
        );\r
\r
        System.out.println("\\n>>> PERFORMANCE SUMMARY:");\r
        System.out.println("  - EnumSet operations execute at raw bitwise machine speed (O(1) bit shifts).");\r
        System.out.println("  - EnumMap eliminates hash collisions and rehashing (direct array indexing).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 11: EnumSet & EnumMap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENUMSET & ENUMMAP:\r
   - 'EnumSet.of(...)', 'EnumSet.allOf(...)', 'EnumSet.range(...)'.\r
   - EnumSet: Bit-vector representation (fastest possible Set).\r
   - EnumMap: Array-indexed Map without hashing or hash collisions.\r
   - Always prefer EnumSet/EnumMap whenever enum keys are used.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why is 'java.util.EnumSet' vastly faster and more memory-efficient than 'java.util.HashSet' when storing enum constants?",shortAnswer:"'EnumSet' is backed internally by a single primitive 'long' (or array of longs) acting as a bit-vector. Adding, removing, or checking membership translates to single-cycle bitwise CPU operations (AND, OR, NOT), consuming practically zero heap memory and beating HashSet by orders of magnitude.",explanation:"Effective Java Item 36: Use EnumSet instead of bit fields.",hint:"Backed internally by a 64-bit long bit-vector running at hardware bit-shift speeds.",level:"Intermediate",codeExample:"EnumSet<Permission> set = EnumSet.of(Permission.READ, Permission.WRITE);"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Specialized Collections"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["High-Performance Enum Collections: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"EnumSet"})," (Bit-Vector) & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"EnumMap"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Supercharge collection performance: using bit-vector backed ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"EnumSet"})," and array-indexed ",e.jsx("code",{className:"text-sky-300 font-mono",children:"EnumMap"})," for zero-collision lookups."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"EnumSetAndEnumMapHighPerformanceDemo.java",highlightLines:[7,10,19,20,21,29,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Collections FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 003_008 Topic 11: Enum Collections",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic11_enum_collections_note.txt"})}),e.jsx(r,{note:"Never use HashSet for enums! EnumSet is backed by a 64-bit Long bitmask. Adding and checking elements takes literally 1 CPU clock cycle! It is the fastest collection in the entire Java runtime! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 12: Why Enum is the Ultimate Thread-Safe Singleton in Java (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
import java.io.*;\r
\r
// The Gold-Standard Thread-Safe, Serialization-Proof, Reflection-Proof Singleton:\r
public enum DatabaseConnectionPoolSingleton {\r
    INSTANCE;\r
\r
    private int activeConnections = 0;\r
    private final String dbUrl = "jdbc:postgresql://localhost:5432/coderaccotax_db";\r
\r
    public void executeQuery(String sql) {\r
        activeConnections++;\r
        System.out.printf("  [DB POOL INSTANCE] Executing: '%s' | Active Connections: %d%n", sql, activeConnections);\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: ENUM SINGLETON ARCHITECTURE CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Accessing the singleton instance:\r
        DatabaseConnectionPoolSingleton pool = DatabaseConnectionPoolSingleton.INSTANCE;\r
        pool.executeQuery("SELECT * FROM student_admissions WHERE center = 'Barrackpore'");\r
\r
        System.out.println("\\n>>> The 4 Pillars of Enum Singleton Invulnerability (Effective Java Item 3):");\r
        System.out.println("  1. 100% THREAD-SAFE: Class-loading initialization is guaranteed thread-safe by the JVM without volatile or locks.");\r
        System.out.println("  2. SERIALIZATION-PROOF: Java serialization handles enums specially; readObject() never creates duplicate instances!");\r
        System.out.println("  3. REFLECTION-PROOF: Constructor.newInstance() explicitly throws IllegalArgumentException if used on an Enum!");\r
        System.out.println("  4. ZERO BOILERPLATE: 3 lines of code replace 25 lines of double-checked locking boilerplate.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_008 JAVA ENUMS & SPECIALIZED METHODS 100% COMPLETE!");\r
        System.out.println(" SEGMENT 3: STRINGS, WRAPPERS & CORE UTILITIES 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 12: Enum Singleton Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_008 SUMMARY:\r
   - Enums eliminate brittle int constants.\r
   - Enums implicitly extend java.lang.Enum and are final.\r
   - Safe to compare with '=='.\r
   - Built-in methods: name(), ordinal(), values(), valueOf().\r
   - Enums support fields, constructors, and constant-specific abstract methods.\r
   - EnumSet (bit-vector) and EnumMap (array-indexed) offer maximum performance.\r
   - Single-element Enum is the ultimate thread-safe, serialization-proof Singleton.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Why does Joshua Bloch (author of Effective Java) state: 'A single-element enum type is the best way to implement a singleton'?",shortAnswer:"Because an Enum Singleton provides absolute protection against all 3 classic singleton destruction attacks for free: 1. Thread-safety (JVM classloader guarantees single initialization). 2. Serialization (Java serialization guarantees identical instance return). 3. Reflection attacks (Constructor.newInstance() throws an exception when called on enums).",explanation:"Replaces vulnerable double-checked locking with 3 clean lines of code.",hint:"Immune to multithreading race conditions, serialization duplication, and reflection attacks.",level:"Advanced",codeExample:"public enum Singleton { INSTANCE; public void doWork() {} }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Singleton Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Enum is the Ultimate Thread-Safe ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Singleton"})," in Java (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the highest standard of enterprise singleton architecture: exploring why single-element enums provide impenetrable defense against multithreading races, serialization duplication, and reflection attacks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"DatabaseConnectionPoolSingleton.java",highlightLines:[7,10,11,14,15,23,24,27,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Singleton FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 003_008 Topic 12: Enum Singleton Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic12_enum_singleton_note.txt"})}),e.jsx(r,{note:"Congratulations! You have completed Module 003_008 and ALL OF SEGMENT 3! You have mastered Java Strings, StringBuilders, Wrapper Classes, Math & BigDecimals, java.time, Regex Pattern & Matcher, Nested Classes, and Java Enums! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"}));export{y as T,f as a,T as b};
