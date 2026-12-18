import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 0: Modern Java Release Cadence & LTS Milestones (Java 8 -> 21)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
import java.util.List;\r
\r
public class ModernJavaReleaseCadenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: MODERN JAVA RELEASE CADENCE & LTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CURRENT RUNNING JVM ENVIRONMENT:");\r
        System.out.println("  - Java Runtime Version : " + System.getProperty("java.version"));\r
        System.out.println("  - Java VM Vendor       : " + System.getProperty("java.vm.vendor"));\r
        System.out.println("  - Java VM Name         : " + System.getProperty("java.vm.name") + "\\n");\r
\r
        List<JavaLtsMilestone> ltsReleases = List.of(\r
            new JavaLtsMilestone("Java 8 (2014)", "Lambdas, Stream API, Optional, java.time, CompletableFuture"),\r
            new JavaLtsMilestone("Java 11 (2018)", "var in lambdas, String methods (isBlank, lines), HTTP Client API"),\r
            new JavaLtsMilestone("Java 17 (2021)", "Records (JEP 395), Sealed Classes (JEP 409), Pattern Matching instanceof"),\r
            new JavaLtsMilestone("Java 21 (2023)", "Virtual Threads (Loom), Pattern Matching switch, Sequenced Collections, Record Patterns")\r
        );\r
\r
        System.out.println(">>> MAJOR ENTERPRISE LONG-TERM SUPPORT (LTS) MILESTONES:");\r
        ltsReleases.forEach(m -> {\r
            System.out.println("   🚀 " + m.version() + ":");\r
            System.out.println("      Features: " + m.keyHighlights());\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record JavaLtsMilestone(String version, String keyHighlights) {}\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 0: Modern Java Release Cadence & LTS\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 6-MONTH RELEASE CADENCE:\r
   - Introduced with Java 9 (March / September regular release cycle).\r
   - Non-LTS releases: Supported for 6 months until the next release.\r
   - LTS (Long Term Support) releases: Supported for 5+ years by Oracle, RedHat, Amazon, Eclipse Adoptium.\r
\r
2. MAJOR LTS MILESTONES:\r
   - Java 8  : Foundation of Functional Java (Lambdas, Streams).\r
   - Java 11 : Cloud-native modernization (ZGC, HttpClient, var).\r
   - Java 17 : Structural OOP clarity (Records, Sealed Classes, instanceof Pattern Matching).\r
   - Java 21 : High-throughput concurrency & Data-Oriented Programming (Virtual Threads, Pattern Switch, Sequenced Collections).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the release frequency of standard Java feature versions versus LTS releases?",shortAnswer:"Feature versions are released every 6 months (March and September), while enterprise Long Term Support (LTS) versions are designated every 2 years (previously every 3 years).",explanation:"Java 17 (2021) and Java 21 (2023) represent recent LTS versions.",hint:"Feature release every 6 months; LTS designated every 2 years.",level:"Beginner",codeExample:"Java 17 (LTS) → Java 21 (LTS) → Java 25 (LTS)"},{question:"Why do enterprise organizations standardize primarily on LTS versions of Java?",shortAnswer:"Because LTS releases receive long-term stability patches, critical security updates, and active vendor support for 5 to 10 years without requiring bi-annual runtime upgrades.",explanation:"Provides long-term architectural stability for production servers.",hint:"Guarantees multi-year security patches and production stability.",level:"Beginner",codeExample:"OpenJDK 17 LTS / OpenJDK 21 LTS"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Overview of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Modern Java Release Cadence"})," & LTS Milestones"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From Java 8 to Java 21 LTS: the 6-month rapid release model, Long Term Support (LTS) versions, and the modern Java renaissance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ModernJavaReleaseCadenceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 009_009 Topic 0: Modern Java Release Cadence",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic0_modern_java_release_cadence_note.txt"})}),e.jsx(a,{note:"Since Java 9, Oracle ships a new Java version every 6 months like clockwork! Every 2 years, we get an enterprise Long Term Support (LTS) release: Java 8, 11, 17, and Java 21! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 1: Java Records (Java 16+ Standard - JEP 395) - Immutable Data Carriers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class JavaRecordsJep395Demo {\r
\r
    // 1-Line Immutable Data Carrier:\r
    // Automatically generates: private final fields, canonical constructor,\r
    // accessors id(), name(), center(), score(), equals(), hashCode(), toString()!\r
    public record StudentRecord(int id, String name, String center, double score) {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JAVA RECORDS (JEP 395) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentRecord s1 = new StudentRecord(101, "Swadeep Paul", "Barrackpore", 94.5);\r
        StudentRecord s2 = new StudentRecord(101, "Swadeep Paul", "Barrackpore", 94.5);\r
        StudentRecord s3 = new StudentRecord(102, "Tuhina Das", "Naihati", 96.0);\r
\r
        // 1. Auto-generated toString():\r
        System.out.println("1. Auto-generated toString():\\n   " + s1);\r
\r
        // 2. Auto-generated Accessor methods (name() NOT getName()):\r
        System.out.println("\\n2. Accessor methods:");\r
        System.out.println("   - ID     : " + s1.id());\r
        System.out.println("   - Name   : " + s1.name());\r
        System.out.println("   - Center : " + s1.center());\r
        System.out.println("   - Score  : " + s1.score() + "%");\r
\r
        // 3. Auto-generated Value-based equals() & hashCode():\r
        System.out.println("\\n3. Value Equality (equals & hashCode):");\r
        System.out.println("   - s1.equals(s2) (Identical data) : " + s1.equals(s2) + " (TRUE!)");\r
        System.out.println("   - s1.equals(s3) (Different data) : " + s1.equals(s3) + " (FALSE)");\r
        System.out.println("   - s1.hashCode() == s2.hashCode() : " + (s1.hashCode() == s2.hashCode()));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 1: Java Records (JEP 395)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A JAVA RECORD (Java 16+):\r
   - A specialized class type designed to act as an immutable carrier for a fixed set of data.\r
   - Syntax: 'public record Point(int x, int y) {}'\r
\r
2. COMPARISON WITH TRADITIONAL POJO / JAVABEANS:\r
   - Traditional POJO: 50+ lines of mutable fields, boilerplate getters, setters,\r
     constructors, equals(), hashCode(), and toString().\r
   - Record: 1 line of clean code; 100% immutable by default; transparent data access.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"How do accessor method names in Java Records differ from traditional JavaBeans?",shortAnswer:"Record accessors use the exact component name without the 'get' prefix (e.g. s.name() and s.age() rather than s.getName() and s.getAge()).",explanation:"Emphasizes that records are transparent data carriers rather than mutable JavaBeans.",hint:"Uses fieldName() instead of getFieldName().",level:"Beginner",codeExample:"record User(String name) {} // Accessed via user.name()"},{question:"Are fields in a Java Record mutable?",shortAnswer:"No. All component fields declared in the record header are implicitly private and final. There are no setters generated.",explanation:"Guarantees shallow immutability and thread safety.",hint:"All record fields are implicitly private and final.",level:"Beginner",codeExample:"record Point(int x, int y) {} // x and y are private final"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java Records: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Immutable Data Carriers (JEP 395)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Saying goodbye to Lombok and POJO boilerplate: replacing 60 lines of getters, setters, equals, hashCode, and constructors with a 1-line record."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"JavaRecordsJep395Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 009_009 Topic 1: Java Records (JEP 395)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic1_java_records_jep395_note.txt"})}),e.jsx(a,{note:"A Java Record is pure declarative data modeling: record Student(int id, String name, double score) {} gives you an immutable class with fields, constructor, getters, equals, hashCode, and toString in ONE SINGLE LINE! — Sukanta Hui"})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 2: Anatomy of a Record - Components & Reflection\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
import java.lang.reflect.RecordComponent;\r
import java.util.Arrays;\r
\r
public class AnatomyOfRecordDemo {\r
\r
    public record CourseInfo(String code, String title, int durationWeeks, double fee) {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: ANATOMY OF A RECORD - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        CourseInfo course = new CourseInfo("JAVA-PRO", "Java Core to Pro", 12, 4500.0);\r
\r
        // 1. Inspecting Record Class Hierarchy via Reflection\r
        Class<?> clazz = course.getClass();\r
        System.out.println("1. Class Hierarchy:");\r
        System.out.println("   - Class Name       : " + clazz.getName());\r
        System.out.println("   - Superclass       : " + clazz.getSuperclass().getName() + " (java.lang.Record!)");\r
        System.out.println("   - isRecord()       : " + clazz.isRecord() + " (Java 16+ reflection method)");\r
\r
        // 2. Inspecting Record Components dynamically\r
        System.out.println("\\n2. Record Components (Metadata introspection):");\r
        RecordComponent[] components = clazz.getRecordComponents();\r
        for (RecordComponent rc : components) {\r
            System.out.println("   - Component: " + rc.getName() + " [Type: " + rc.getType().getSimpleName() + ", Accessor: " + rc.getAccessor().getName() + "()]");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 2: Anatomy of a Record\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RECORD COMPILATION RULES:\r
   - Implicit Superclass: 'java.lang.Record' (Inherits basic record contracts).\r
   - Implicit Modifier: 'final' (Records cannot be extended/subclassed).\r
   - Component Fields: Generated as 'private final' matching header parameters.\r
   - Accessors: Public getter-less methods ('x()', 'y()').\r
\r
2. REFLECTION ENHANCEMENTS:\r
   - 'Class.isRecord()': Returns true if class is a record.\r
   - 'Class.getRecordComponents()': Returns array of 'RecordComponent' metadata.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Can a Java Record explicitly extend another class (e.g. record Point(int x) extends Shape)?",shortAnswer:"No! All records implicitly extend java.lang.Record. Because Java does not support multiple class inheritance, a record cannot declare an extends clause.",explanation:"However, records CAN implement any number of interfaces.",hint:"Cannot extend classes (already extends java.lang.Record), but can implement interfaces.",level:"Intermediate",codeExample:"// VALID: record Student(int id) implements Serializable, Comparable<Student> {}"},{question:"What is the return type of clazz.getRecordComponents()?",shortAnswer:"java.lang.reflect.RecordComponent[], an array containing introspection metadata for each component defined in the record header.",explanation:"Added in Java 16 for reflection and serialization frameworks.",hint:"RecordComponent[]",level:"Intermediate",codeExample:"RecordComponent[] comps = Point.class.getRecordComponents();"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Anatomy of a Record: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Components, Headers & Internal Bytecode"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissecting record internals: how the JVM compiles record components into final fields, java.lang.Record superclass inheritance, and bytecode reflection."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"AnatomyOfRecordDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_009 Topic 2: Anatomy of a Record",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic2_anatomy_of_record_note.txt"})}),e.jsx(a,{note:"Every Java Record implicitly extends java.lang.Record! You can verify this using reflection: s.getClass().getSuperclass() returns java.lang.Record, and isRecord() returns true! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 3: Compiler Generated Artifacts - Canonical Constructor & Value Equality\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
public class CompilerGeneratedArtifactsDemo {\r
\r
    public record CenterEnrollment(String studentName, String branch, double score) {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: COMPILER GENERATED ARTIFACTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CenterEnrollment e1 = new CenterEnrollment("Swadeep Paul", "Barrackpore", 94.0);\r
        CenterEnrollment e2 = new CenterEnrollment("Swadeep Paul", "Barrackpore", 94.0);\r
\r
        System.out.println(">>> 1. VALUE-BASED EQUALS & HASHCODE IN ACTION:");\r
        System.out.println("  - e1 memory identity == e2 : " + (e1 == e2) + " (Different heap objects)");\r
        System.out.println("  - e1.equals(e2)            : " + e1.equals(e2) + " (Identical field values!)");\r
        System.out.println("  - e1.hashCode()            : " + e1.hashCode());\r
        System.out.println("  - e2.hashCode()            : " + e2.hashCode() + " (Identical hash!)");\r
\r
        // 2. Perfect compatibility with Hash Collections (HashSet deduplication)\r
        Set<CenterEnrollment> uniqueEnrollments = new HashSet<>();\r
        uniqueEnrollments.add(e1);\r
        uniqueEnrollments.add(e2); // Discarded as duplicate automatically!\r
\r
        System.out.println("\\n>>> 2. HashSet Deduplication with Records:");\r
        System.out.println("  - Total entries in HashSet (Expected: 1): " + uniqueEnrollments.size());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 3: Compiler Generated Artifacts\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT JAVAC SYNTHESIZES AUTOMATICALLY:\r
   1. Canonical Constructor: 'public RecordName(T1 c1, T2 c2...)' matching component types.\r
   2. Component Accessors: 'public T1 c1()', 'public T2 c2()'.\r
   3. 'equals(Object o)': True if and only if all corresponding components are equal.\r
   4. 'hashCode()': Combines hash codes of all components consistently with equals.\r
   5. 'toString()': Returns formatted string: 'RecordName[c1=v1, c2=v2]'.\r
\r
2. VALUE OBJECT INTEGRITY:\r
   - Two record instances with identical component values are structurally interchangeable.\r
   - Solves bugs with custom equals/hashCode omissions in traditional DTO classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"How does equals() in a Java Record handle primitive fields versus object reference fields?",shortAnswer:"Primitive fields are compared by value (e.g. == for ints, Double.compare for doubles), while object reference fields are compared via Objects.equals(this.field, other.field).",explanation:"Generated automatically according to the Java Record Language Specification.",hint:"Primitives compared by value; objects compared using Objects.equals().",level:"Intermediate",codeExample:"record Data(int id, String text) {} // Compares id with == and text with Objects.equals()"},{question:"What is the Canonical Constructor in a Java Record?",shortAnswer:"The constructor whose parameter list matches the component list of the record header in number, order, and types, initializing each private final field.",explanation:"Automatically provided by the compiler unless explicitly customized.",hint:"The full-parameter constructor matching the record header signature.",level:"Beginner",codeExample:"public Point(int x, int y) { this.x = x; this.y = y; }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compiler Generated Artifacts: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Constructors, Accessors & Value Equality"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep dive into what javac synthesizes: canonical constructor, field-by-field equals(), consistent hashCode(), and structured toString()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"CompilerGeneratedArtifactsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 009_009 Topic 3: Compiler Generated Artifacts",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic3_compiler_generated_artifacts_note.txt"})}),e.jsx(a,{note:"Records implement Value-Based Equality! Two record instances with identical field values will ALWAYS return true for equals(), making them ideal for HashSet, HashMap keys, and Collections operations! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 4: Customizing Records - Compact Constructors & Data Normalization\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.modern;\r
\r
public class CompactConstructorsDemo {\r
\r
    public record StudentRegistration(String name, String center, double score) {\r
\r
        // 1. COMPACT CONSTRUCTOR: No parameter list required!\r
        // Ideal for input validation and data normalization (e.g. trimming strings):\r
        public StudentRegistration {\r
            if (name == null || name.isBlank()) {\r
                throw new IllegalArgumentException("Student name cannot be null or blank!");\r
            }\r
            if (score < 0.0 || score > 100.0) {\r
                throw new IllegalArgumentException("Score must be between 0.0 and 100.0!");\r
            }\r
            // Data normalization:\r
            name = name.trim();\r
            center = center != null ? center.trim() : "Barrackpore (Default)";\r
            // Note: 'this.name = name' assignment happens AUTOMATICALLY after this block!\r
        }\r
\r
        // 2. Custom Business Methods inside Records:\r
        public boolean isDistinction() {\r
            return score >= 85.0;\r
        }\r
\r
        // 3. Static Factory Method:\r
        public static StudentRegistration ofDefault(String name, double score) {\r
            return new StudentRegistration(name, "Barrackpore", score);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: COMPACT CONSTRUCTORS & VALIDATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Valid Record Creation with automatic trimming:\r
        StudentRegistration s1 = new StudentRegistration("  Swadeep Paul  ", " Naihati ", 94.5);\r
        System.out.println("1. Clean Normalized Record:");\r
        System.out.println("   - Name   : '" + s1.name() + "' (Trimmed)");\r
        System.out.println("   - Center : '" + s1.center() + "' (Trimmed)");\r
        System.out.println("   - Distinction? " + s1.isDistinction());\r
\r
        // 2. Invalid Record Creation (Triggers validation exception in compact constructor):\r
        System.out.println("\\n2. Testing Validation Failure (Negative Score):");\r
        try {\r
            new StudentRegistration("Tuhina Das", "Barrackpore", -15.0);\r
        } catch (IllegalArgumentException ex) {\r
            System.err.println("   [VALIDATION FAILED]: " + ex.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_009: Modern Java Features\r
Topic 4: Customizing Records (Compact Constructors)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPACT CONSTRUCTOR SYNTAX:\r
   - Eliminates the boilerplate parameter list:\r
     'public RecordName { /* validation and normalization */ }'\r
   - Field assignment ('this.field = field') is performed automatically by the compiler\r
     at the end of the constructor.\r
\r
2. WHAT CAN BE ADDED TO RECORDS:\r
   - Custom instance methods (e.g. 'isDistinction()').\r
   - Static fields and static helper methods.\r
   - Secondary overloaded constructors (must delegate to canonical constructor via 'this(...)').\r
   - Implementing interfaces.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"How does a Compact Constructor in a Java Record differ from a Canonical Constructor?",shortAnswer:"A Compact Constructor has no explicit parameter list in its declaration (public RecordName { ... }) and does not require explicit this.field = field assignments, which occur automatically after the block executes.",explanation:"Ideal for clean validation and input normalization.",hint:"Omits parameter list; field assignments happen automatically.",level:"Beginner",codeExample:"public Point { if (x < 0) throw new IllegalArgumentException(); }"},{question:"Can an overloaded constructor in a Record skip calling the canonical constructor?",shortAnswer:"No. Any secondary/overloaded constructor in a Record MUST delegate to another constructor or the canonical constructor using this(...).",explanation:"Ensures all component fields are properly initialized.",hint:"Must delegate to the canonical constructor via this(...).",level:"Intermediate",codeExample:"public Point(int x) { this(x, 0); // Mandatory delegation }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_009 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Customizing Records: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Compact Constructors & Normalization"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Validating and normalizing record data: writing constructor validation without repeating parameter declarations, adding custom methods, and static helpers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"CompactConstructorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Modern Java Features FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 009_009 Topic 4: Compact Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_009_topic4_compact_constructors_note.txt"})}),e.jsx(a,{note:"A Compact Constructor has no parameter list: public StudentRegistration { if (score < 0) throw ...; }! The assignments this.x = x happen automatically at the end of the constructor block! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{j as T,J as a,w as b,M as c,O as d};
