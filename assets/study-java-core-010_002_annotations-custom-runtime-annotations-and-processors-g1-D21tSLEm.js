import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 5: @Documented Meta-Annotation - Javadoc Metadata Preservation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Documented;\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
\r
public class DocumentedMetaAnnotationDemo {\r
\r
    // 1. With @Documented: Will appear in public Javadoc HTML!\r
    @Documented\r
    @Target(ElementType.METHOD)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface PublicApiEndpoint {\r
        String version() default "v1.0";\r
        String description();\r
    }\r
\r
    // 2. Without @Documented: Secret internal annotation (Hidden from Javadoc HTML)\r
    @Target(ElementType.METHOD)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface InternalDevHack {}\r
\r
    public static class StudentPortalService {\r
\r
        @PublicApiEndpoint(version = "v2.0", description = "Retrieves student report card from Barrackpore DB")\r
        public void getReportCard(int studentId) {\r
            System.out.println("Fetching report card for ID: " + studentId);\r
        }\r
\r
        @InternalDevHack\r
        public void bypassCacheForTesting() {\r
            System.out.println("Internal test routine executed.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: @DOCUMENTED META-ANNOTATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentPortalService service = new StudentPortalService();\r
        service.getReportCard(101);\r
\r
        System.out.println("\\n>>> @DOCUMENTED BEST PRACTICES:");\r
        System.out.println("  - Apply @Documented to public framework annotations (e.g. @Autowired, @Transactional).");\r
        System.out.println("  - Omit @Documented from private implementation details and internal code linters.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 5: @Documented Meta-Annotation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT @DOCUMENTED DOES:\r
   - Instructs the 'javadoc' tool that elements annotated with this custom annotation\r
     should display the annotation above their signatures in generated HTML documentation.\r
\r
2. DEFAULT BEHAVIOR:\r
   - Without '@Documented', custom annotations are completely invisible in Javadoc HTML,\r
     even if they have 'RetentionPolicy.RUNTIME'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Why should library developers apply @Documented to public API annotations?",shortAnswer:"Because without @Documented, the javadoc tool strips the annotations from the generated documentation HTML, preventing developers using the library from knowing that the method or class requires or supports that annotation.",explanation:"Crucial for public contracts like @Transactional or @NonNull.",hint:"Ensures annotations are visible in the generated HTML Javadoc documentation.",level:"Beginner",codeExample:"@Documented public @interface ApiContract {}"},{question:"Does @Documented have any effect on runtime Reflection or bytecode execution?",shortAnswer:"No. @Documented is strictly a tool directive for the javadoc documentation generator and has zero effect on runtime performance or bytecode execution.",explanation:"Purely a documentation metadata flag.",hint:"Zero effect on runtime execution or bytecode.",level:"Beginner",codeExample:"// Only affects javadoc generation tool"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Documented"}),": Preserving Metadata in Public API Javadocs"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"API documentation governance: ensuring custom annotations appear in generated Javadoc HTML documentation for external library consumers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:r,title:"DocumentedMetaAnnotationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 010_002 Topic 5: @Documented Meta-Annotation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic5_documented_meta_annotation_note.txt"})}),e.jsx(o,{note:"By default, annotations are omitted from generated Javadoc! Adding @Documented ensures that anyone reading your API documentation sees your custom annotations in the HTML docs! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 6: @Inherited Meta-Annotation - Subclass Annotation Inheritance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Inherited;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
\r
public class InheritedMetaAnnotationDemo {\r
\r
    // 1. INHERITED Annotation: Subclasses will automatically possess this annotation!\r
    @Inherited\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface AcademySecured { String securityLevel() default "ADMIN"; }\r
\r
    // 2. NON-INHERITED Annotation: Subclasses will NOT inherit this!\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface TransientLabel { String label(); }\r
\r
    // Parent Base Class\r
    @AcademySecured(securityLevel = "FACULTY_HIGH")\r
    @TransientLabel(label = "BASE_TEMPLATE")\r
    public static class BaseAcademyController {}\r
\r
    // Child Subclass (Declares NO annotations directly):\r
    public static class StudentManagementController extends BaseAcademyController {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: @INHERITED META-ANNOTATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> childClass = StudentManagementController.class;\r
\r
        System.out.println(">>> TESTING ANNOTATION INHERITANCE ON SUBCLASS (StudentManagementController):");\r
        System.out.println("  - @AcademySecured present? : " + childClass.isAnnotationPresent(AcademySecured.class) + " (TRUE! Inherited from BaseAcademyController)");\r
        System.out.println("  - @TransientLabel present? : " + childClass.isAnnotationPresent(TransientLabel.class) + " (FALSE - Not marked @Inherited)");\r
\r
        if (childClass.isAnnotationPresent(AcademySecured.class)) {\r
            AcademySecured sec = childClass.getAnnotation(AcademySecured.class);\r
            System.out.println("  --> Inherited Security Level: " + sec.securityLevel());\r
        }\r
\r
        System.out.println("\\n>>> CRUCIAL @INHERITED RULE:");\r
        System.out.println("  - @Inherited ONLY affects class-to-class inheritance (extends BaseClass).");\r
        System.out.println("  - It has ZERO effect on interfaces (implementing an annotated interface does NOT inherit annotations!).");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 6: @Inherited Meta-Annotation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT @INHERITED DOES:\r
   - Indicates that an annotation type is automatically inherited from superclass to subclass.\r
   - When querying a subclass via 'isAnnotationPresent()' or 'getAnnotation()', the JVM walks\r
     up the superclass hierarchy to find inherited annotations.\r
\r
2. CRITICAL LIMITATIONS:\r
   - Only applies to CLASS inheritance ('extends').\r
   - Does NOT apply to interfaces (classes implementing annotated interfaces do NOT inherit).\r
   - Does NOT apply to methods or fields (overriding methods do not inherit method annotations).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"If an interface is annotated with an @Inherited annotation, does a class implementing that interface inherit the annotation?",shortAnswer:"No! The @Inherited meta-annotation only works for superclass-to-subclass inheritance via the 'extends' keyword. It has no effect when implementing interfaces.",explanation:"Core Java language specification rule for @Inherited.",hint:"No, @Inherited only applies to superclasses, not interfaces.",level:"Intermediate",codeExample:"@Inherited public @interface ServiceAnn {}\\ninterface I {}\\nclass C implements I {} // C does NOT have ServiceAnn"},{question:"Does @Inherited cause overridden methods in a subclass to inherit annotations from the superclass method?",shortAnswer:"No. @Inherited only applies to type declarations (classes). Overridden methods in subclasses do not inherit annotations from the overridden superclass method.",explanation:"Method annotations must be declared explicitly on each overriding method if needed.",hint:"No, @Inherited only applies to classes, not method overrides.",level:"Advanced",codeExample:"// Subclass method must re-declare annotations"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Inherited"}),": Automatic Class Hierarchy Annotation Propagation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Inheritance behavior: enabling subclasses to automatically inherit annotations from parent classes, and understanding interface inheritance limitations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"InheritedMetaAnnotationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_002 Topic 6: @Inherited Meta-Annotation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic6_inherited_meta_annotation_note.txt"})}),e.jsx(o,{note:"@Inherited only works for CLASS inheritance! It does NOT inherit annotations from interfaces to implementing classes! Remember this critical difference! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 7: @Repeatable Annotations (Java 8+) - Container Annotation Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Repeatable;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.reflect.Method;\r
\r
public class RepeatableAnnotationsJava8Demo {\r
\r
    // 1. Container Annotation (Holds an array of repeated annotations):\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface BatchTimetables {\r
        BatchTimetable[] value();\r
    }\r
\r
    // 2. Repeatable Annotation: References its container annotation class\r
    @Repeatable(BatchTimetables.class)\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface BatchTimetable {\r
        String day();\r
        String time();\r
        String center() default "Barrackpore";\r
    }\r
\r
    // 3. Applying REPEATED annotations on a single method cleanly:\r
    public static class CourseScheduler {\r
\r
        @BatchTimetable(day = "Monday", time = "10:00 AM", center = "Barrackpore")\r
        @BatchTimetable(day = "Wednesday", time = "02:00 PM", center = "Naihati")\r
        @BatchTimetable(day = "Saturday", time = "04:30 PM", center = "Shyamnagar")\r
        public void scheduleJavaCoreBatch() {\r
            System.out.println("Java Core batch schedules active across multiple centers!");\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: @REPEATABLE ANNOTATIONS (JAVA 8+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Method method = CourseScheduler.class.getMethod("scheduleJavaCoreBatch");\r
\r
        // Reading repeated annotations via getAnnotationsByType() [Java 8]:\r
        BatchTimetable[] schedules = method.getAnnotationsByType(BatchTimetable.class);\r
\r
        System.out.println(">>> 1. DISCOVERED REPEATED SCHEDULES VIA getAnnotationsByType():");\r
        for (BatchTimetable s : schedules) {\r
            System.out.println("   - Day: " + s.day() + " | Time: " + s.time() + " | Center: " + s.center());\r
        }\r
\r
        // Under the hood: It is stored in the container annotation @BatchTimetables!\r
        BatchTimetables container = method.getAnnotation(BatchTimetables.class);\r
        System.out.println("\\n>>> 2. Under the hood Container Annotation:");\r
        System.out.println("   - Container Class: " + container.getClass().getSimpleName());\r
        System.out.println("   - Contained Elements Count: " + container.value().length);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 7: @Repeatable Annotations (Java 8+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT @REPEATABLE DOES (Java 8+):\r
   - Allows an annotation type to be applied more than once to the same declaration.\r
   - Eliminates clunky container wrapping syntax (e.g. '@Filters({@Filter, @Filter})').\r
\r
2. THE TWO REQUIRED STEPS:\r
   1. Define Container Annotation with a 'value()' method returning an array:\r
      'public @interface Schedules { Schedule[] value(); }'\r
   2. Annotate the repeated annotation with '@Repeatable(Schedules.class)'.\r
\r
3. REFLECTION EXTRACTION METHOD:\r
   - Use 'element.getAnnotationsByType(Schedule.class)' to extract the array directly.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What is the requirement for the container annotation used with @Repeatable?",shortAnswer:"The container annotation must declare a 'value()' method whose return type is an array of the repeatable annotation type (e.g. MyAnnotation[] value();) and its @Retention and @Target must be at least as broad as the repeatable annotation.",explanation:"Enforced by javac at compile time.",hint:"Must declare a value() method returning an array of the repeatable annotation.",level:"Intermediate",codeExample:"@Retention(RetentionPolicy.RUNTIME) public @interface Containers { Item[] value(); }"},{question:"Which Reflection method should you call to retrieve repeatable annotations?",shortAnswer:"element.getAnnotationsByType(MyAnnotation.class), introduced in Java 8 to unwrap and return all repeated instances directly as an array.",explanation:"getAnnotation() would only return the container annotation wrapper.",hint:"getAnnotationsByType()",level:"Beginner",codeExample:"Schedule[] list = method.getAnnotationsByType(Schedule.class);"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Repeatable"})," (Java 8+): Declaring Multiple Annotations on One Element"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Container annotation architecture: declaring repeated annotations cleanly without clumsy container annotation wrapper boilerplate."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"RepeatableAnnotationsJava8Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_002 Topic 7: @Repeatable Annotations in Java 8",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic7_repeatable_annotations_java8_note.txt"})}),e.jsx(o,{note:"In Java 8, @Repeatable allows you to write @BatchTimetable multiple times on the same method! Under the hood, Java wraps them inside a container annotation like @BatchTimetables! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 8: Creating Custom Annotations via @interface Syntax\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Annotation;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
\r
public class CreatingCustomAnnotationsDemo {\r
\r
    // Defining a Custom Annotation:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface StudentAudit {\r
        String auditorName();\r
        String campus() default "Barrackpore";\r
        int reviewCycleDays() default 30;\r
    }\r
\r
    // Applying Custom Annotation:\r
    @StudentAudit(auditorName = "Sukanta Hui", campus = "Barrackpore Hub", reviewCycleDays = 15)\r
    public static class FinalProjectSubmission {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CREATING CUSTOM ANNOTATIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> clazz = FinalProjectSubmission.class;\r
        StudentAudit audit = clazz.getAnnotation(StudentAudit.class);\r
\r
        System.out.println(">>> 1. Inspecting Custom Annotation Instance:");\r
        System.out.println("   - Auditor Name       : " + audit.auditorName());\r
        System.out.println("   - Campus Center      : " + audit.campus());\r
        System.out.println("   - Review Cycle Days  : " + audit.reviewCycleDays() + " days");\r
\r
        System.out.println("\\n>>> 2. Verifying Annotation Superclass:");\r
        System.out.println("   - Is Annotation?     : " + audit.annotationType().isAnnotation());\r
        System.out.println("   - Base Interface     : " + Annotation.class.getName());\r
\r
        System.out.println("\\n>>> RULES FOR @INTERFACE ELEMENT METHODS:");\r
        System.out.println("  1. Methods must have ZERO parameters (no arguments).");\r
        System.out.println("  2. Methods cannot have a 'throws' clause.");\r
        System.out.println("  3. Methods can have default values using the 'default' keyword.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 8: Creating Custom Annotations (@interface)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE '@INTERFACE' KEYWORD:\r
   - Declares an annotation type.\r
   - Implicitly extends 'java.lang.annotation.Annotation'.\r
   - Annotation types cannot explicitly extend other classes or interfaces.\r
\r
2. ELEMENT METHOD RULES:\r
   - No parameters allowed ('String value()' is valid; 'String value(int x)' is a compile error).\r
   - No 'throws' clauses allowed.\r
   - Return types are restricted to specific allowed types.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Can an element method in a custom annotation declare parameters (e.g. String title(int id))?",shortAnswer:"No! All methods in an annotation declaration must have zero parameters. Declaring parameters produces a compile-time error.",explanation:"Annotation attributes are declarative properties, not dynamic functions.",hint:"Zero parameters are allowed in annotation methods.",level:"Beginner",codeExample:"public @interface Invalid { String value(int id); // COMPILE ERROR! }"},{question:"Can an annotation explicitly extend another annotation (e.g. @interface SubAnn extends BaseAnn)?",shortAnswer:"No. Java syntax does not allow annotations to use the 'extends' keyword. All annotations implicitly extend java.lang.annotation.Annotation.",explanation:"Inheritance between annotations is not supported in Java.",hint:"No, annotations cannot extend other annotations.",level:"Intermediate",codeExample:"public @interface MyAnn {} // Implicitly extends java.lang.annotation.Annotation"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Custom Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The @interface Syntax & Contracts"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Crafting domain annotations: the @interface declaration, extending java.lang.annotation.Annotation implicitly, and element method syntax."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:A,title:"CreatingCustomAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 010_002 Topic 8: Creating Custom Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic8_creating_custom_annotations_note.txt"})}),e.jsx(o,{note:"When you write public @interface MyAnn, the compiler creates an interface extending java.lang.annotation.Annotation! Annotation methods cannot take parameters or throw exceptions! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 010_002: Java Annotations & Custom Processors\r
 * Topic 9: Annotation Attributes - Default Values & The value() Shortcut\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.annotations;\r
\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
\r
public class DefaultValuesValueShortcutDemo {\r
\r
    // 1. Single-Element Annotation using special 'value()' method:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface SecurityRole {\r
        String value(); // The special shortcut method!\r
        String center() default "Barrackpore"; // Optional with default\r
    }\r
\r
    // 2. Applying with the 'value' shortcut (No need to write 'value = "ADMIN"!'):\r
    @SecurityRole("HEAD_INSTRUCTOR")\r
    public static class TeacherPortal {}\r
\r
    // 3. Applying with multiple attributes:\r
    @SecurityRole(value = "STUDENT_LEAD", center = "Naihati Lab")\r
    public static class StudentPortal {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: DEFAULT VALUES & VALUE() SHORTCUT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SecurityRole role1 = TeacherPortal.class.getAnnotation(SecurityRole.class);\r
        System.out.println("1. TeacherPortal (Used value() shortcut):");\r
        System.out.println("   - Role   : " + role1.value());\r
        System.out.println("   - Center : " + role1.center() + " (Auto-filled from default!)");\r
\r
        SecurityRole role2 = StudentPortal.class.getAnnotation(SecurityRole.class);\r
        System.out.println("\\n2. StudentPortal (Explicit attributes):");\r
        System.out.println("   - Role   : " + role2.value());\r
        System.out.println("   - Center : " + role2.center());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_002: Java Annotations & Custom Processors\r
Topic 9: Default Values & value() Shortcut\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'VALUE()' SINGLE-ELEMENT SHORTCUT:\r
   - If an annotation has an element named 'value()', and it is the ONLY element being specified,\r
     the attribute name can be omitted:\r
     '@SecurityRole("ADMIN")' is identical to '@SecurityRole(value="ADMIN")'.\r
\r
2. DEFAULT VALUES:\r
   - Specified via the 'default' keyword: 'String center() default "Barrackpore";'.\r
   - Elements with defaults are OPTIONAL when declaring the annotation.\r
   - Elements without defaults are MANDATORY.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"When can the attribute name be omitted when applying an annotation?",shortAnswer:"When the attribute is named 'value()' and it is the only attribute being assigned a value in the annotation declaration (e.g. @SuppressWarnings('unchecked')).",explanation:"Standard Java syntactic sugar for single-element annotations.",hint:"When the attribute is named value() and is the only attribute specified.",level:"Beginner",codeExample:"@Role('ADMIN') // Shortcut for @Role(value = 'ADMIN')"},{question:"Can an annotation element default value be set to null (e.g. String name() default null)?",shortAnswer:"No! The Java language specification strictly prohibits null as a default value (or as an assigned value) for annotation elements. Doing so causes a compile-time error.",explanation:"Use empty strings ('') or sentinel enum values instead of null.",hint:"No, null is never allowed in annotation attributes or defaults.",level:"Intermediate",codeExample:"String name() default ''; // Valid; default null is a COMPILE ERROR!"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java Annotations & APT"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Annotation Attributes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Default Values & The value() Shortcut"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Ergonomic syntax: declaring default values for optional attributes, and omitting attribute names using the special value() single-element shortcut."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:T,title:"DefaultValuesValueShortcutDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Annotations FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 010_002 Topic 9: Default Values & value() Shortcut",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_002_topic9_default_values_value_shortcut_note.txt"})}),e.jsx(o,{note:"If you name your annotation method value(), users can write @Role('ADMIN') instead of @Role(value = 'ADMIN')! It makes your custom annotations super clean! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{I as T,j as a,D as b,M as c,w as d};
