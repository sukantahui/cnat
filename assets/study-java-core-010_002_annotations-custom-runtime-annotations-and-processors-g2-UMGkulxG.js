import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 10: Valid Data Types for Annotation Elements\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.util.Arrays;\r
\r
public class ValidAnnotationElementTypesDemo {\r
\r
    public enum AcademyTier { FOUNDATION, INTERMEDIATE, PRO }\r
\r
    // Nested Annotation Type\r
    public @interface CenterLocation {\r
        String city();\r
        String pin();\r
    }\r
\r
    // Custom Annotation showcasing ALL 6 LEGAL DATA TYPES:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface ComprehensiveCourseConfig {\r
        // 1. Primitive types (byte, short, int, long, float, double, boolean, char)\r
        int courseId();\r
        double baseFee();\r
        boolean isActive() default true;\r
\r
        // 2. String\r
        String courseTitle();\r
\r
        // 3. Class (Type descriptor)\r
        Class<?> handlerClass() default Object.class;\r
\r
        // 4. Enum\r
        AcademyTier tier() default AcademyTier.PRO;\r
\r
        // 5. Another Annotation (Nested)\r
        CenterLocation primaryCenter();\r
\r
        // 6. 1-Dimensional Arrays of any of the above\r
        String[] prerequisites() default {};\r
        CenterLocation[] branchOffices() default {};\r
    }\r
\r
    @ComprehensiveCourseConfig(\r
        courseId = 101,\r
        baseFee = 4500.0,\r
        courseTitle = "Full Stack Java Core to Pro",\r
        tier = AcademyTier.PRO,\r
        primaryCenter = @CenterLocation(city = "Barrackpore", pin = "700120"),\r
        prerequisites = {"Basic C Programming", "Core OOP Concepts"}\r
    )\r
    public static class FullStackCourse {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: VALID ANNOTATION DATA TYPES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        ComprehensiveCourseConfig config = FullStackCourse.class.getAnnotation(ComprehensiveCourseConfig.class);\r
\r
        System.out.println(">>> 1. Reading Nested Annotation & Array Attributes:");\r
        System.out.println("   - Course Title  : " + config.courseTitle());\r
        System.out.println("   - Base Fee      : ₹" + config.baseFee());\r
        System.out.println("   - Tier (Enum)   : " + config.tier());\r
        System.out.println("   - Primary City  : " + config.primaryCenter().city() + " (PIN: " + config.primaryCenter().pin() + ")");\r
        System.out.println("   - Prerequisites : " + Arrays.toString(config.prerequisites()));\r
\r
        System.out.println("\\n>>> WHAT TYPES ARE ILLEGAL IN ANNOTATIONS:");\r
        System.out.println("  ❌ Arbitrary custom classes (e.g. StudentProfile).");\r
        System.out.println("  ❌ Collections (List<String>, Map<String, Object>).");\r
        System.out.println("  ❌ Multi-dimensional arrays (String[][]).");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 10: Valid Annotation Element Types\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE ONLY ALLOWED RETURN TYPES FOR ANNOTATION METHODS:\r
   1. All 8 Primitives ('int', 'double', 'boolean', 'char', 'long', 'float', 'byte', 'short').\r
   2. 'java.lang.String'.\r
   3. 'java.lang.Class' (or 'Class<?>').\r
   4. Any 'enum' type.\r
   5. Any other 'annotation' type (nested annotations).\r
   6. 1-Dimensional arrays of any of the above (e.g. 'String[]', 'Class<?>[]', 'int[]').\r
\r
2. STRICT RESTRICTIONS:\r
   - No arbitrary object references.\r
   - No generic Collections ('List<String>', 'Set<Integer>').\r
   - No multidimensional arrays ('String[][]').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Can an annotation element declare a return type of List<String> or Map<String, String>?",shortAnswer:"No! The Java compiler strictly forbids generic Collections as annotation element return types. You must use a 1-dimensional array (String[]) instead.",explanation:"Enforced to keep annotation metadata simple and statically evaluable.",hint:"No, Collections are forbidden; use 1D arrays like String[] instead.",level:"Beginner",codeExample:"// BAD: List<String> tags();\\n// GOOD: String[] tags();"},{question:"Are 2D arrays (such as String[][]) allowed as annotation element types?",shortAnswer:"No. Only 1-dimensional arrays of the supported types are permitted in annotation declarations.",explanation:"Multidimensional arrays violate the annotation grammar specification.",hint:"No, only 1D arrays are permitted.",level:"Intermediate",codeExample:"int[] ids(); // Legal\\nint[][] matrix(); // COMPILE ERROR!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Valid Data Types for ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Annotation Elements"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 6 allowed type categories: primitives, String, Class, Enums, other Annotations, and 1-dimensional arrays thereof."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"ValidAnnotationElementTypesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 010_002 Topic 10: Valid Annotation Element Types",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic10_valid_annotation_element_types_note.txt"})}),e.jsx(a,{note:"Remember: You cannot use arbitrary Objects or Collections (like List or Map) as annotation attributes! Java only allows: 1) Primitives, 2) String, 3) Class, 4) Enum, 5) Another Annotation, and 6) 1D arrays of these! — Sukanta Hui"})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 11: Processing Runtime Annotations via Reflection - Mini Test Runner\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
import java.lang.reflect.Method;\r
\r
public class ProcessingRuntimeAnnotationsDemo {\r
\r
    // 1. Custom Test Annotation\r
    @Target(ElementType.METHOD)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface AcademyTest {\r
        String description();\r
        boolean enabled() default true;\r
    }\r
\r
    // 2. Test Suite Class\r
    public static class StudentValidationTestSuite {\r
\r
        @AcademyTest(description = "Verify Swadeep's Barrackpore Enrollment")\r
        public void testSwadeepEnrollment() {\r
            System.out.println("   --> Running Swadeep Enrollment Test: PASSED ✅");\r
        }\r
\r
        @AcademyTest(description = "Verify Disabled Test Behavior", enabled = false)\r
        public void testDisabledFeature() {\r
            System.out.println("   --> Running Disabled Test (Should NOT run!)");\r
        }\r
\r
        public void helperMethodNotAnnotated() {\r
            System.out.println("   --> Unannotated helper method");\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: PROCESSING RUNTIME ANNOTATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentValidationTestSuite suite = new StudentValidationTestSuite();\r
        Class<?> clazz = suite.getClass();\r
\r
        System.out.println(">>> RUNNING MINI JUNIT-STYLE TEST RUNNER FOR: " + clazz.getSimpleName());\r
\r
        int passed = 0, skipped = 0;\r
        for (Method m : clazz.getDeclaredMethods()) {\r
            if (m.isAnnotationPresent(AcademyTest.class)) {\r
                AcademyTest testAnn = m.getAnnotation(AcademyTest.class);\r
                System.out.println("\\nDiscovered Test Method: " + m.getName() + "()");\r
                System.out.println(" - Description : " + testAnn.description());\r
                System.out.println(" - Enabled     : " + testAnn.enabled());\r
\r
                if (testAnn.enabled()) {\r
                    m.invoke(suite); // Execute test method dynamically!\r
                    passed++;\r
                } else {\r
                    System.out.println("   --> Test SKIPPED ⏸️ (enabled = false)");\r
                    skipped++;\r
                }\r
            }\r
        }\r
\r
        System.out.println("\\n>>> TEST RUNNER SUMMARY: " + passed + " Passed, " + skipped + " Skipped.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 11: Processing Runtime Annotations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REFLECTION METHODS FOR ANNOTATIONS ('AnnotatedElement' interface):\r
   - 'boolean isAnnotationPresent(Class<? extends Annotation> annotationClass)'\r
   - '<T extends Annotation> T getAnnotation(Class<T> annotationClass)'\r
   - 'Annotation[] getAnnotations()': All annotations (including inherited).\r
   - 'Annotation[] getDeclaredAnnotations()': Directly declared annotations.\r
\r
2. RUNTIME PIPELINE PATTERN:\r
   - Iterate over class / method / field descriptors.\r
   - Test for presence of target annotation.\r
   - Extract attribute values.\r
   - Execute framework behavior (security check, dependency injection, validation).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What interface provides getAnnotation() and isAnnotationPresent() across Class, Method, Field, and Constructor?",shortAnswer:"java.lang.reflect.AnnotatedElement, which is implemented by Class, Method, Field, Constructor, and Parameter.",explanation:"Provides uniform annotation introspection across all language elements.",hint:"AnnotatedElement interface.",level:"Intermediate",codeExample:"AnnotatedElement element = clazz.getMethod('test'); element.isAnnotationPresent(Test.class);"},{question:"What does getAnnotation(MyAnn.class) return if the annotation is NOT present on the target element?",shortAnswer:"It returns null.",explanation:"Always check isAnnotationPresent() or verify non-null before dereferencing.",hint:"Returns null.",level:"Beginner",codeExample:"MyAnn ann = element.getAnnotation(MyAnn.class); if (ann != null) { ... }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Processing Runtime Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isAnnotationPresent() & Reflection Pipeline"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Building a custom mini-framework: discovering annotations on classes, methods, and fields to validate data constraints and execute automated test runners."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ProcessingRuntimeAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_002 Topic 11: Processing Runtime Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic11_processing_runtime_annotations_note.txt"})}),e.jsx(a,{note:"Let's build our own mini-JUnit test runner! We scan a class for @AcademyTest methods and execute only the annotated methods dynamically via Reflection! — Sukanta Hui"})]})}const b=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 12: Compile-Time Annotation Processing (APT) - Modern Java Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
public class CompileTimeAptCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: COMPILE-TIME ANNOTATION PROCESSING (APT) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW THE ANNOTATION PROCESSING TOOL (APT) WORKS DURING javac COMPILATION:");\r
        System.out.println("  1. javac starts compilation round 1 on .java source files.");\r
        System.out.println("  2. javac scans AST (Abstract Syntax Tree) for annotations.");\r
        System.out.println("  3. Registered 'javax.annotation.processing.Processor' plugins are invoked.");\r
        System.out.println("  4. Processors generate new source files (e.g. MapStruct generates StudentMapperImpl.java).");\r
        System.out.println("  5. javac loops back (Round 2) to compile the freshly generated source files!");\r
        System.out.println("  6. Once no new files are generated, javac emits final .class bytecode.\\n");\r
\r
        System.out.println(">>> MAJOR COMPILE-TIME ANNOTATION PROCESSORS IN INDUSTRY:");\r
        System.out.println("  - Project Lombok : @Getter, @Setter, @Builder (AST manipulation).");\r
        System.out.println("  - MapStruct      : High-performance type-safe DTO-to-Entity bean mappers.");\r
        System.out.println("  - Google Auto    : @AutoValue, @AutoService compile-time code generators.");\r
        System.out.println("  - Dagger 2       : Compile-time dependency injection without runtime reflection.");\r
        System.out.println("  - Micronaut / Quarkus: Ahead-Of-Time (AOT) DI for instant serverless startup.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 010_002 COMPLETE: JAVA ANNOTATIONS & APT MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 12: Compile-Time APT Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ANNOTATION PROCESSING (JSR 269):\r
   - A standard API ('javax.annotation.processing.*') integrated directly into 'javac'.\r
   - Executes during the compilation phase before bytecode is emitted.\r
   - Operates in iterative 'rounds' until all generated files are fully processed.\r
\r
2. RUNTIME REFLECTION VS COMPILE-TIME APT:\r
   -----------------------------------------------------------------------------\r
   FEATURE            RUNTIME REFLECTION         COMPILE-TIME APT\r
   -----------------------------------------------------------------------------\r
   Execution Timing   Application Startup / Run  Compilation Time ('javac')\r
   Performance Cost   Startup delay & Reflection Zero runtime overhead (pure code)\r
   Type Safety        Runtime errors             Compile-time errors & IDE check\r
   Examples           Spring, Hibernate          Lombok, MapStruct, Dagger\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What is the primary performance advantage of compile-time annotation processing (APT) over runtime reflection?",shortAnswer:"APT generates pure, standard Java source code at compile time with zero runtime reflection overhead, resulting in instant application startup, zero reflection overhead during execution, and full compile-time type safety.",explanation:"Pioneered by frameworks like Dagger, MapStruct, and Quarkus.",hint:"Eliminates runtime reflection overhead and enables instant startup times.",level:"Intermediate",codeExample:"Generated code runs as standard direct method calls."},{question:"What standard Java interface must a custom compile-time annotation processor implement?",shortAnswer:"javax.annotation.processing.Processor (typically extended via javax.annotation.processing.AbstractProcessor).",explanation:"Registered via META-INF/services/javax.annotation.processing.Processor or @AutoService.",hint:"javax.annotation.processing.Processor (or AbstractProcessor).",level:"Advanced",codeExample:"public class MyProcessor extends AbstractProcessor { ... }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compile-Time Annotation Processing: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"APT & javax.annotation.processing.Processor"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Zero runtime overhead: how Lombok, MapStruct, and AutoValue hook into javac compilation rounds to generate source code and bytecode at build time."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"CompileTimeAptCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 010_002 Topic 12: Compile-Time APT Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic12_compile_time_apt_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 2 of Segment 10! You now understand both Runtime Reflection Annotations and Compile-Time Annotation Processors (APT)! Next up: The inner engine of Java — JVM Architecture & ClassLoaders! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));export{h as T,b as a,f as b};
