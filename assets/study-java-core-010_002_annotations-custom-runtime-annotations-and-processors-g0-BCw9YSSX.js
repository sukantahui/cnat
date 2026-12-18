import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 0: What are Java Annotations? Structured Code Metadata\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
\r
public class WhatAreAnnotationsDemo {\r
\r
    // Custom Annotation Definition:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface CourseDetails {\r
        String faculty() default "Sukanta Hui";\r
        String center() default "Barrackpore";\r
        int durationMonths() default 6;\r
    }\r
\r
    // Applying metadata to a class:\r
    @CourseDetails(faculty = "Sukanta Hui", center = "Barrackpore (Main Hub)", durationMonths = 4)\r
    public static class FullStackJavaModule {\r
        public void executeSyllabus() {\r
            System.out.println("Executing Java Core to Pro syllabus at Barrackpore Academy...");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT ARE JAVA ANNOTATIONS? - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        FullStackJavaModule module = new FullStackJavaModule();\r
        module.executeSyllabus();\r
\r
        // Reading the attached metadata at runtime via Reflection:\r
        Class<?> clazz = module.getClass();\r
        if (clazz.isAnnotationPresent(CourseDetails.class)) {\r
            CourseDetails details = clazz.getAnnotation(CourseDetails.class);\r
            System.out.println("\\n>>> METADATA DISCOVERED ON CLASS:");\r
            System.out.println("   - Faculty         : " + details.faculty());\r
            System.out.println("   - Training Center : " + details.center());\r
            System.out.println("   - Duration        : " + details.durationMonths() + " months");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 0: What are Java Annotations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE ANNOTATIONS (Java 5+):\r
   - A form of syntactic metadata that can be added to Java source code.\r
   - Target elements: packages, types (classes/interfaces/enums/records), constructors,\r
     methods, fields, parameters, and local variables.\r
   - Prefix: '@' symbol (e.g. '@Override', '@Entity', '@Test').\r
\r
2. THREE MAIN PURPOSES OF ANNOTATIONS:\r
   1. Information for the Compiler: Detecting errors or suppressing warnings ('@Override', '@SuppressWarnings').\r
   2. Compile-Time / Build-Time Processing: Code generation ('@Getter', '@Builder' via Lombok/APT).\r
   3. Runtime Processing: Framework dependency injection and transaction boundaries (Spring '@Transactional').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Do annotations in Java alter the direct bytecode logic of a method by themselves?",shortAnswer:"No. Annotations are passive metadata containers. They have no direct executable logic unless read and processed by external tools (javac compiler, APT processors, or runtime Reflection).",explanation:"Annotations declare intent; frameworks execute behavior.",hint:"Annotations are passive metadata that require a processor or reflection to act.",level:"Beginner",codeExample:"@Test public void test() { ... } // Requires JUnit runner to execute"},{question:"When were annotations introduced into the Java programming language?",shortAnswer:"Java 5 (JSR 175) in 2004, revolutionizing Java development by replacing verbose XML configuration files with code-level annotations.",explanation:"Started the transition toward configuration-by-exception.",hint:"Java 5 (JSR 175).",level:"Beginner",codeExample:"@Override"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What are ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java Annotations"}),"? Declarative Structured Metadata"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Code that describes code: attaching metadata tags to classes, methods, parameters, and fields to guide compilers, IDEs, and runtime frameworks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"WhatAreAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 010_002 Topic 0: What are Java Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic0_what_are_annotations_note.txt"})}),e.jsx(r,{note:"Annotations are metadata tags! They do not change code execution directly; instead, tools like the javac compiler, IDEs, and frameworks like Spring read these tags and take action! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 1: Standard Built-in Annotations (@Override, @Deprecated, @SuppressWarnings)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class StandardBuiltinAnnotationsDemo {\r
\r
    public interface StudentEvaluator {\r
        void evaluate(String studentName);\r
    }\r
\r
    public static class AcademyManager implements StudentEvaluator {\r
\r
        // 1. @Override: Compile-time check verifying method exists in interface/parent\r
        @Override\r
        public void evaluate(String studentName) {\r
            System.out.println("Evaluating student: " + studentName + " at Barrackpore Center.");\r
        }\r
\r
        // 2. @Deprecated (since, forRemoval) [Java 9+ Enhanced]:\r
        @Deprecated(since = "9.0", forRemoval = true)\r
        public void legacyOfflineRegistration(String studentName) {\r
            System.out.println("⚠️ [DEPRECATED METHOD]: Registering offline (Will be removed in future release!)");\r
        }\r
\r
        // 3. @SuppressWarnings: Suppresses specific compiler warning categories\r
        @SuppressWarnings({"rawtypes", "unchecked"})\r
        public void processLegacyList() {\r
            List legacyRawList = new ArrayList(); // Raw type warning suppressed!\r
            legacyRawList.add("Swadeep Paul");\r
            legacyRawList.add(101);\r
            System.out.println("Processed raw list without compiler warnings: " + legacyRawList);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: STANDARD BUILT-IN ANNOTATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyManager manager = new AcademyManager();\r
        manager.evaluate("Swadeep Paul");\r
        manager.legacyOfflineRegistration("Tuhina Das");\r
        manager.processLegacyList();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 1: Standard Built-in Annotations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE BUILT-IN ANNOTATIONS IN 'java.lang':\r
   - '@Override'\r
     * Informs compiler that method must override superclass or interface method.\r
     * Prevents subtle typo bugs (e.g. 'hashcode()' vs 'hashCode()').\r
   - '@Deprecated(since="17", forRemoval=true)'\r
     * Signals element is outdated. 'forRemoval=true' indicates imminent deletion.\r
   - '@SuppressWarnings({"unchecked", "deprecation", "rawtypes"})'\r
     * Instructs compiler to ignore specific named warnings.\r
   - '@FunctionalInterface'\r
     * Validates interface has exactly ONE abstract method.\r
   - '@SafeVarargs'\r
     * Suppresses heap pollution warnings on generic varargs methods/constructors.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What is the consequence of omitting @Override when overriding a method?",shortAnswer:"The method will still override if the signature matches perfectly. However, if there is a signature typo (e.g. equals(Student s) instead of equals(Object o)), the compiler treats it as an overload rather than an override without giving any error.",explanation:"Always apply @Override to catch signature mismatches at compile time.",hint:"Leaves the code vulnerable to silent overload typo bugs.",level:"Beginner",codeExample:"@Override public boolean equals(Object o) { ... }"},{question:"What do the 'since' and 'forRemoval' attributes in @Deprecated indicate?",shortAnswer:"'since' specifies the version in which the element was first deprecated (e.g. '17'), and 'forRemoval=true' indicates that the API is scheduled for complete removal in an upcoming major release.",explanation:"Enhanced in Java 9 to improve API deprecation tracking.",hint:"'since' indicates version; 'forRemoval=true' indicates imminent deletion.",level:"Intermediate",codeExample:"@Deprecated(since='17', forRemoval=true)"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Standard Built-in Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Override, @Deprecated & @SuppressWarnings"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Core JDK annotations: enforcing compile-time polymorphism checks, deprecation lifecycle tracking with since and forRemoval, and suppressing compiler warnings."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"StandardBuiltinAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_002 Topic 1: Standard Built-in Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic1_standard_builtin_annotations_note.txt"})}),e.jsx(r,{note:"Always use @Override! It saves you from painful spelling mistakes when overriding methods. And in Java 9+, @Deprecated has since='11' and forRemoval=true to tell developers when a method will be deleted! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 2: Meta-Annotations Overview (Annotations That Annotate Annotations)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Documented;\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Inherited;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
\r
public class MetaAnnotationsOverviewDemo {\r
\r
    // Custom Annotation fully configured with Meta-Annotations:\r
    @Documented                            // 1. Include in Javadoc\r
    @Inherited                             // 2. Automatically inherited by subclasses\r
    @Target({ElementType.TYPE, ElementType.METHOD}) // 3. Allowed on classes, interfaces & methods\r
    @Retention(RetentionPolicy.RUNTIME)    // 4. Retained in memory at runtime\r
    public @interface AcademyService {\r
        String serviceCode() default "DEFAULT_SRV";\r
        String managedBy() default "Barrackpore Admin";\r
    }\r
\r
    @AcademyService(serviceCode = "SRV-JAVA-101", managedBy = "Sukanta Hui")\r
    public static class StudentRegistrationSystem {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: META-ANNOTATIONS OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> clazz = StudentRegistrationSystem.class;\r
        AcademyService ann = clazz.getAnnotation(AcademyService.class);\r
\r
        System.out.println(">>> 1. Custom Annotation Configured via Meta-Annotations:");\r
        System.out.println("   - Target Class : " + clazz.getSimpleName());\r
        System.out.println("   - Service Code : " + ann.serviceCode());\r
        System.out.println("   - Managed By   : " + ann.managedBy());\r
\r
        System.out.println("\\n>>> THE 5 STANDARD META-ANNOTATIONS (java.lang.annotation.*):");\r
        System.out.println("   1. @Retention  : Defines lifecycle stage (SOURCE, CLASS, RUNTIME).");\r
        System.out.println("   2. @Target     : Restricts applicable code locations (TYPE, METHOD, FIELD, etc.).");\r
        System.out.println("   3. @Documented : Includes annotation in Javadoc output.");\r
        System.out.println("   4. @Inherited  : Subclasses inherit parent class annotations.");\r
        System.out.println("   5. @Repeatable : Allows multiple annotations of same type on one element.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 2: Meta-Annotations Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE META-ANNOTATIONS:\r
   - Built-in annotations in 'java.lang.annotation' used specifically to decorate\r
     and configure custom annotation declarations.\r
\r
2. THE 5 CORE META-ANNOTATIONS:\r
   -----------------------------------------------------------------------------\r
   META-ANNOTATION   PURPOSE\r
   -----------------------------------------------------------------------------\r
   @Retention        Controls how long the annotation is retained (SOURCE, CLASS, RUNTIME).\r
   @Target           Restricts what language elements the annotation can be applied to.\r
   @Documented       Ensures the annotation appears in generated Javadoc HTML.\r
   @Inherited        Enables automatic inheritance by subclasses of annotated classes.\r
   @Repeatable       Permits declaring the same annotation multiple times on an element.\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What package contains Java's standard meta-annotations?",shortAnswer:"java.lang.annotation package (containing @Retention, @Target, @Documented, @Inherited, @Repeatable, RetentionPolicy, and ElementType).",explanation:"Core Java standard library package for annotation definitions.",hint:"java.lang.annotation",level:"Beginner",codeExample:"import java.lang.annotation.*;"},{question:"What happens if you create a custom annotation without specifying @Target?",shortAnswer:"The custom annotation can be applied to almost ANY valid Java element (classes, methods, fields, parameters, constructors, local variables), except type parameter declarations.",explanation:"Omitting @Target creates an unconstrained annotation.",hint:"It can be applied to all standard Java elements by default.",level:"Intermediate",codeExample:"public @interface OpenAnnotation {} // Applicable everywhere"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Meta-Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Annotations That Annotate Other Annotations"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The architect's toolkit: understanding @Retention, @Target, @Documented, @Inherited, and @Repeatable in the java.lang.annotation package."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"MetaAnnotationsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 010_002 Topic 2: Meta-Annotations Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic2_meta_annotations_overview_note.txt"})}),e.jsx(r,{note:"Meta-annotations are the rules for your annotations! When creating custom annotations, you MUST decide: Where can it be used (@Target)? And How long does it live (@Retention)? — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 3: @Retention Deep Dive - SOURCE vs CLASS vs RUNTIME\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
\r
public class RetentionPoliciesDeepDiveDemo {\r
\r
    // 1. SOURCE RETENTION: Discarded by compiler (Never in .class bytecode)\r
    @Retention(RetentionPolicy.SOURCE)\r
    public @interface SourceLevelCheck { String note(); }\r
\r
    // 2. CLASS RETENTION: Retained in .class bytecode, but DISCARDED by JVM at runtime (Default!)\r
    @Retention(RetentionPolicy.CLASS)\r
    public @interface BytecodeLevelAudit { String auditor(); }\r
\r
    // 3. RUNTIME RETENTION: Retained in .class AND loaded into JVM memory for Reflection\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface RuntimeInspector { String role(); }\r
\r
    // Annotated Class:\r
    @SourceLevelCheck(note = "Verified for Barrackpore Academy syllabus")\r
    @BytecodeLevelAudit(auditor = "Bytecode Tool ASM")\r
    @RuntimeInspector(role = "STUDENT_ADMIN")\r
    public static class SampleEntity {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: RETENTION POLICIES DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> clazz = SampleEntity.class;\r
\r
        System.out.println(">>> TESTING RUNTIME REFLECTION VISIBILITY OF THE 3 RETENTION POLICIES:");\r
        System.out.println("  - Is @SourceLevelCheck present at runtime?  : " + clazz.isAnnotationPresent(SourceLevelCheck.class) + " (FALSE - Erased by javac)");\r
        System.out.println("  - Is @BytecodeLevelAudit present at runtime?: " + clazz.isAnnotationPresent(BytecodeLevelAudit.class) + " (FALSE - Ignored by JVM)");\r
        System.out.println("  - Is @RuntimeInspector present at runtime? : " + clazz.isAnnotationPresent(RuntimeInspector.class) + " (TRUE! - Loaded in memory)");\r
\r
        System.out.println("\\n>>> RETENTION POLICY SUMMARY:");\r
        System.out.println("  1. SOURCE  : Used by javac / IDEs / Lombok (Zero bytecode footprint).");\r
        System.out.println("  2. CLASS   : Used by bytecode analysis tools (FindBugs, Sonar, default).");\r
        System.out.println("  3. RUNTIME : Required for Spring DI, Hibernate, JUnit, Jackson.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 3: @Retention Policies Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 RETENTION POLICIES ('java.lang.annotation.RetentionPolicy'):\r
   -----------------------------------------------------------------------------\r
   POLICY             STORED IN .CLASS?   LOADED BY JVM?   VISIBLE VIA REFLECTION?\r
   -----------------------------------------------------------------------------\r
   SOURCE             NO (Erased by javac) NO              NO\r
   CLASS (Default)    YES                 NO (Dropped by VM) NO\r
   RUNTIME            YES                 YES              YES\r
   -----------------------------------------------------------------------------\r
\r
2. DEFAULT POLICY:\r
   - If '@Retention' is not specified on a custom annotation, it defaults to 'RetentionPolicy.CLASS'.\r
   - Common Pitfall: Forgetting '@Retention(RetentionPolicy.RUNTIME)' causes 'clazz.getAnnotation()'\r
     to return 'null' at runtime!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What is the default retention policy if @Retention is omitted from a custom annotation?",shortAnswer:"RetentionPolicy.CLASS is the default. The annotation is recorded in the .class bytecode file but is not loaded into JVM memory at runtime, making it invisible to Reflection.",explanation:"One of the most common beginner bugs in custom annotation development.",hint:"RetentionPolicy.CLASS",level:"Beginner",codeExample:"public @interface MissingRetention {} // Defaults to CLASS (invisible at runtime)"},{question:"Why does Lombok use RetentionPolicy.SOURCE for its annotations?",shortAnswer:"Because Lombok processes annotations during compilation (via Annotation Processing API) to generate getters/setters directly into bytecode, rendering the annotations unnecessary in the compiled .class files at runtime.",explanation:"Keeps bytecode lean and eliminates runtime overhead.",hint:"Lombok generates code at compile time, so runtime retention is not needed.",level:"Intermediate",codeExample:"@Getter @Setter // Discarded after bytecode is generated"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Retention"})," Deep Dive: SOURCE vs CLASS vs RUNTIME Policies"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Lifecycle architectures: compile-time discarding (SOURCE), bytecode retention without JVM loading (CLASS), and reflection availability (RUNTIME)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:x,title:"RetentionPoliciesDeepDiveDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 010_002 Topic 3: @Retention Policies Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic3_retention_policies_deep_dive_note.txt"})}),e.jsx(r,{note:"RetentionPolicy.SOURCE is erased by javac (like @Override). RetentionPolicy.CLASS is in .class but ignored by JVM (default). RetentionPolicy.RUNTIME is loaded into JVM memory for Reflection! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 4: @Target Deep Dive - ElementType Placement Constraints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
import java.util.List;\r
\r
public class TargetElementTypeDeepDiveDemo {\r
\r
    // 1. Field Only Target:\r
    @Target(ElementType.FIELD)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface FieldOnly { String column(); }\r
\r
    // 2. Method & Parameter Target:\r
    @Target({ElementType.METHOD, ElementType.PARAMETER})\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface Audited { String action(); }\r
\r
    // 3. Java 8 TYPE_USE Target: Can be placed on any type usage (generics, casts)!\r
    @Target(ElementType.TYPE_USE)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface NonNullField {}\r
\r
    // Demonstrating targeted placements:\r
    public static class StudentEnrollment {\r
        @FieldOnly(column = "student_name")\r
        private String name;\r
\r
        // TYPE_USE on generic type argument:\r
        private List<@NonNullField String> subjects;\r
\r
        @Audited(action = "ENROLL_STUDENT")\r
        public void enroll(@Audited(action = "STUDENT_ID_PARAM") int id) {\r
            System.out.println("Enrolling student ID: " + id + " at Barrackpore Academy...");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: @TARGET DEEP DIVE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentEnrollment enrollment = new StudentEnrollment();\r
        enrollment.enroll(101);\r
\r
        System.out.println("\\n>>> ELEMENTTYPE TARGETS (java.lang.annotation.ElementType):");\r
        System.out.println("   - TYPE           : Classes, Interfaces, Enums, Records");\r
        System.out.println("   - FIELD          : Instance & Static fields");\r
        System.out.println("   - METHOD         : Method declarations");\r
        System.out.println("   - PARAMETER      : Method parameter variables");\r
        System.out.println("   - CONSTRUCTOR    : Constructor declarations");\r
        System.out.println("   - LOCAL_VARIABLE : Local variables inside method bodies");\r
        System.out.println("   - ANNOTATION_TYPE: Meta-annotations only");\r
        System.out.println("   - TYPE_USE       : Anywhere a type is referenced (Java 8+)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 4: @Target Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT @TARGET CONTROLS:\r
   - Restricts which syntactic elements the annotation can be attached to.\r
   - Values defined in 'java.lang.annotation.ElementType' enum.\r
\r
2. ELEMENTTYPE.TYPE_USE (Java 8+):\r
   - Allows annotations to be placed on any use of a type:\r
     * Generics: 'List<@NonNull String> list'\r
     * Type casts: '(@NonNull String) obj'\r
     * Implements: 'class Foo implements @ReadOnly Bar'\r
     * Throws: 'void read() throws @Critical IOException'\r
   - Used heavily by static analysis tools (Checker Framework, NullAway).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"What happens if a developer places an annotation on a method when its @Target is restricted to ElementType.FIELD?",shortAnswer:"The javac compiler emits a compile-time error: 'annotation not applicable to this kind of declaration'.",explanation:"Enforces design constraints at compile time.",hint:"Produces a compile-time error.",level:"Beginner",codeExample:"@Target(ElementType.FIELD) public @interface Column {}"},{question:"What is the difference between ElementType.TYPE and ElementType.TYPE_USE?",shortAnswer:"ElementType.TYPE applies strictly to type declarations (class, interface, enum, record), while ElementType.TYPE_USE can be applied anywhere a type is referenced, including generic type parameters, casts, and exception declarations.",explanation:"TYPE_USE enables granular static type-checking annotations.",hint:"TYPE is for class declarations; TYPE_USE is for any type reference including generics.",level:"Intermediate",codeExample:"List<@NonNull String> items; // Requires ElementType.TYPE_USE"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Target"})," Deep Dive: Restricting Annotation Locations & TYPE_USE"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Placement enforcement: TYPE, FIELD, METHOD, PARAMETER, CONSTRUCTOR, and Java 8 TYPE_USE for type annotations (e.g. List<String>)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:A,title:"TargetElementTypeDeepDiveDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:E,title:"Module 010_002 Topic 4: @Target & ElementType Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic4_target_elementtype_deep_dive_note.txt"})}),e.jsx(r,{note:"ElementType.TYPE_USE introduced in Java 8 allows annotations to appear anywhere a type is used — inside generic collections, casts, and throws clauses! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{j as T,I as a,C as b,D as c,P as d};
