import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 5: Linking Step 2 - Preparation & Memory Allocations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class LinkingPreparationDemo {\r
\r
    // Demonstrating the difference between Preparation and Initialization:\r
    public static class PreparationInspector {\r
        // Step 2 (Preparation)   : enrolledCount = 0 (Default primitive value)\r
        // Step 3 (Initialization): enrolledCount = 250 (Explicit code assignment)\r
        public static int enrolledCount = 250;\r
\r
        // Step 2 (Preparation)   : isOnlineActive = false\r
        // Step 3 (Initialization): isOnlineActive = true\r
        public static boolean isOnlineActive = true;\r
\r
        // Step 2 (Preparation)   : centerName = null\r
        // Step 3 (Initialization): centerName = "Barrackpore Campus"\r
        public static String centerName = "Barrackpore Campus";\r
\r
        // EXCEPTION: ConstantValue attribute in Constant Pool:\r
        // 'static final' compile-time constants are initialized in Preparation directly!\r
        public static final int MAX_STUDENTS_PER_BATCH = 30;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: LINKING STEP 2 - PREPARATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> DEFAULT VALUES ASSIGNED DURING PREPARATION:");\r
        System.out.println("  - byte / short / int / long : 0 / 0L");\r
        System.out.println("  - float / double            : 0.0f / 0.0d");\r
        System.out.println("  - char                      : '\\u0000'");\r
        System.out.println("  - boolean                   : false");\r
        System.out.println("  - Any Object Reference      : null\\n");\r
\r
        System.out.println(">>> COMPILE-TIME CONSTANTS (static final primitives/strings):");\r
        System.out.println("  - Constant: " + PreparationInspector.MAX_STUDENTS_PER_BATCH + " (Assigned in Preparation via ConstantValue!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 5: Linking Step 2 (Preparation)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT OCCURS IN PREPARATION:\r
   - JVM allocates memory in Metaspace/Heap for static variables (class variables).\r
   - Sets each variable to the default initial value of its datatype (0, false, null).\r
   - No user code or expressions are executed yet.\r
\r
2. SPECIAL CASE - 'ConstantValue' ATTRIBUTE:\r
   - If a field is 'static final' with a compile-time constant expression, the compiler\r
     attaches a 'ConstantValue' attribute.\r
   - The JVM assigns the real value during Preparation rather than waiting for Initialization!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"When is the value 100 assigned to 'public static final int MAX = 100;' versus 'public static int count = 100;'?",shortAnswer:"'public static final int MAX = 100;' is assigned during the Preparation phase via the ConstantValue attribute. In contrast, 'public static int count = 100;' is set to 0 in Preparation and assigned 100 later during the Initialization phase (<clinit>).",explanation:"Compile-time constants bypass <clinit> initialization.",hint:"Constants assigned in Preparation; non-constants assigned in Initialization.",level:"Intermediate",codeExample:"final constant → Preparation; non-final static → Initialization"},{question:"Where are static variables allocated in modern HotSpot JVMs?",shortAnswer:"In modern HotSpot JVMs (Java 8+), class metadata resides in native Metaspace, but static field reference variables are allocated directly on the Java Heap as part of the companion java.lang.Class instance.",explanation:"Allows garbage collection of static objects when classes unload.",hint:"Allocated on the Java Heap as part of the Class mirror object.",level:"Advanced",codeExample:"Static fields live on the Java Heap alongside the Class object."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Linking Step 2: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Preparation & Default Allocations"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Allocating class variables: assigning default zeroes and nulls to static fields in Metaspace before code-level initialization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"LinkingPreparationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 010_003 Topic 5: Linking: Preparation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic5_linking_preparation_note.txt"})}),e.jsx(r,{note:"During Preparation, static memory is allocated and filled with binary zeroes: ints become 0, booleans become false, and objects become null! The actual values you wrote in code are assigned later in Initialization! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 6: Linking Step 3 - Resolution of Symbolic References\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class LinkingResolutionDemo {\r
\r
    public static class StudentService {\r
        public void printCenter() {\r
            System.out.println("Center: Barrackpore Main Campus");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: LINKING STEP 3 - RESOLUTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // When javac compiles this line, it writes a symbolic reference in the Constant Pool:\r
        // Symbolic Reference: Methodref #com/coderaccotax/.../StudentService.printCenter()V\r
        StudentService service = new StudentService();\r
\r
        // During Resolution: The JVM locates StudentService in Metaspace and replaces\r
        // the symbolic string with a direct memory offset/pointer in the vtable!\r
        service.printCenter();\r
\r
        System.out.println("\\n>>> SYMBOLIC VS DIRECT REFERENCES:");\r
        System.out.println("  - Symbolic Reference : Stored in bytecode constant pool as text names/descriptors.");\r
        System.out.println("  - Direct Reference   : Pointer to Metaspace memory, vtable offset, or field memory offset.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 6: Linking Step 3 (Resolution)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS RESOLUTION:\r
   - The process of replacing symbolic references in the Runtime Constant Pool\r
     with direct pointers to memory structures (classes, interfaces, fields, methods).\r
\r
2. TIMING OF RESOLUTION:\r
   - Eager Resolution : Performed immediately when the class is linked.\r
   - Lazy Resolution  : Deferred until the instruction referencing the symbol is first executed (default in most HotSpot implementations).\r
\r
3. COMMON RESOLUTION ERRORS:\r
   - 'NoSuchMethodError', 'NoSuchFieldError', 'NoClassDefFoundError', 'IllegalAccessError'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the difference between a symbolic reference and a direct reference?",shortAnswer:"A symbolic reference is a string-based name and type descriptor stored in the bytecode constant pool, while a direct reference is an actual memory address, virtual table (vtable) index, or field offset pointing to the target entity in JVM memory.",explanation:"Resolution converts the former into the latter.",hint:"Symbolic is text/descriptor in constant pool; direct is an actual memory pointer.",level:"Intermediate",codeExample:"Symbolic: #4 Methodref → Direct: Pointer to method table offset 0x7FFF"},{question:"What exception occurs during Resolution if a method referenced in bytecode does not exist in the target class?",shortAnswer:"java.lang.NoSuchMethodError (an unchecked IncompatibleClassChangeError thrown when binary dependencies become out of sync).",explanation:"Common when deploying incompatible JAR versions to production.",hint:"NoSuchMethodError",level:"Beginner",codeExample:"throws java.lang.NoSuchMethodError"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Linking Step 3: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Resolution & Symbolic Pointers"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Replacing names with addresses: resolving constant pool symbolic references (class, method, field names) to direct memory addresses."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"LinkingResolutionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 010_003 Topic 6: Linking: Resolution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic6_linking_resolution_note.txt"})}),e.jsx(r,{note:"Inside a .class file, method calls are stored as symbolic strings like '#5 Methodref java/lang/String.length:()I'! In Resolution, the JVM replaces those text strings with direct memory pointers to the actual executable function in memory! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 7: Phase 3 - Initialization (<clinit>) & Static Execution Order\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class Phase3ClassInitializationDemo {\r
\r
    public static class AcademyBatchTracker {\r
        // Step 1: Static field assignment\r
        public static String campus = initializeCampus();\r
\r
        // Step 2: Static Initializer Block (SIB)\r
        static {\r
            System.out.println("   ⚙️ [SIB 1 EXECUTING]: Configuring Barrackpore Lab workstations...");\r
            labCapacity = 50;\r
        }\r
\r
        public static int labCapacity;\r
\r
        // Step 3: Second SIB\r
        static {\r
            System.out.println("   ⚙️ [SIB 2 EXECUTING]: Capacity set to: " + labCapacity + " workstations.");\r
        }\r
\r
        private static String initializeCampus() {\r
            System.out.println("   ⚙️ [STATIC FIELD INIT]: Campus assigned to Barrackpore.");\r
            return "Barrackpore Main Hub";\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: PHASE 3 - INITIALIZATION (<clinit>) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. TRIGGERING INITIALIZATION OF AcademyBatchTracker:");\r
        // First active use triggers execution of the synthesized <clinit>() method:\r
        System.out.println("Final Campus Name: " + AcademyBatchTracker.campus);\r
\r
        System.out.println("\\n>>> THE <clinit>() CONTRACT:");\r
        System.out.println("  1. Synthesized automatically by javac combining all static initializers in source order.");\r
        System.out.println("  2. The JVM acquires an internal initialization lock guaranteeing thread safety.");\r
        System.out.println("  3. Guaranteed to execute at most once per ClassLoader lifetime.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 7: Phase 3 (Class Initialization)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS <clinit>():\r
   - The Class Initializer method synthesized by 'javac'.\r
   - Combines all static variable initializers and 'static { ... }' blocks in the order\r
     they appear textually in the source code.\r
\r
2. THREAD SAFETY GUARANTEE:\r
   - The JVM uses an internal class initialization lock to ensure that '<clinit>()' is executed\r
     by exactly one thread while other concurrent threads block and wait.\r
   - This provides the foundation for the thread-safe Bill Pugh Singleton Design Pattern!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"How does the JVM guarantee thread safety during class initialization (<clinit>)?",shortAnswer:"The JVM maintains an internal initialization lock on the Class object. When multiple threads concurrently attempt to initialize a class for the first time, only one thread executes <clinit>() while all other threads block until initialization finishes.",explanation:"This is why the Initialization-on-demand holder (Bill Pugh Singleton) idiom is completely thread-safe without explicit synchronization.",hint:"Uses an internal JVM class initialization lock.",level:"Advanced",codeExample:"private static class Holder { static final Singleton INSTANCE = new Singleton(); }"},{question:"In what order are static fields and static initializer blocks executed inside <clinit>()?",shortAnswer:"In the exact textual order in which they appear in the source code from top to bottom.",explanation:"Top-to-bottom order determines initialization precedence.",hint:"In source code declaration order from top to bottom.",level:"Beginner",codeExample:"static int a = 1; static { a = 2; } // a becomes 2"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Phase 3: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Initialization (<clinit>)"}),": Executing SIBs & Static Fields"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Bringing the class alive: the compiler-generated <clinit> method, thread-safe class initialization, and static execution order."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"Phase3ClassInitializationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 010_003 Topic 7: Phase 3: Class Initialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic7_phase3_class_initialization_note.txt"})}),e.jsx(r,{note:"The compiler collects all static variable assignments and static initializer blocks into a single hidden method called <clinit>()! The JVM guarantees that <clinit>() is thread-safe and runs only ONCE! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 8: Built-in ClassLoader Hierarchy - 3-Tiered Tree Navigation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
import java.sql.DriverManager;\r
import java.util.ArrayList;\r
\r
public class BuiltinClassLoaderHierarchyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: BUILT-IN CLASSLOADER HIERARCHY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Application / System ClassLoader (Our own classes)\r
        ClassLoader appLoader = BuiltinClassLoaderHierarchyDemo.class.getClassLoader();\r
        System.out.println("1. App ClassLoader (Our Class)     : " + appLoader);\r
\r
        // 2. Platform ClassLoader (Parent of AppLoader - Standard extensions/SQL/XML)\r
        ClassLoader platformLoader = appLoader.getParent();\r
        System.out.println("2. Platform ClassLoader (Parent)   : " + platformLoader);\r
\r
        // 3. Bootstrap ClassLoader (Parent of PlatformLoader - Native C++ core / null in Java)\r
        ClassLoader bootstrapLoader = platformLoader.getParent();\r
        System.out.println("3. Bootstrap ClassLoader (Root)    : " + bootstrapLoader + " (null represents Bootstrap in Java!)");\r
\r
        // 4. Verifying Core Java Classes (java.lang.String, ArrayList):\r
        System.out.println("\\n>>> CORE CLASSES LOADED BY BOOTSTRAP CLASSLOADER:");\r
        System.out.println("  - String.class.getClassLoader()    : " + String.class.getClassLoader() + " (Bootstrap)");\r
        System.out.println("  - ArrayList.class.getClassLoader() : " + ArrayList.class.getClassLoader() + " (Bootstrap)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 8: Built-in ClassLoader Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 BUILT-IN CLASSLOADERS:\r
   -----------------------------------------------------------------------------\r
   LOADER                    RESPONSIBILITY                   PARENT\r
   -----------------------------------------------------------------------------\r
   Bootstrap ClassLoader     Core JDK ('java.base', Object, String) None (Native root)\r
   Platform ClassLoader      Platform modules (SQL, XML, Logging)   Bootstrap\r
   App/System ClassLoader    User classpath / application JARs     Platform\r
   -----------------------------------------------------------------------------\r
\r
2. WHY 'getClassLoader()' RETURNS NULL:\r
   - In Java, the Bootstrap ClassLoader is implemented in native C/C++ inside the JVM.\r
   - It is not represented as a Java object, so 'String.class.getClassLoader()' returns 'null'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Why does String.class.getClassLoader() return null in Java?",shortAnswer:"Because java.lang.String is loaded by the Bootstrap ClassLoader, which is written in native C/C++ inside the JVM binary and is represented as null in the Java language API.",explanation:"null return value is the official sentinel for the Bootstrap ClassLoader.",hint:"Bootstrap ClassLoader is implemented in native C++ and represented as null.",level:"Beginner",codeExample:"String.class.getClassLoader() == null // true"},{question:"What is the parent of the Application (System) ClassLoader?",shortAnswer:"The Platform ClassLoader (in Java 9+) or Extension ClassLoader (in Java 8 and earlier).",explanation:"Renamed to PlatformClassLoader during the modularization of Java 9.",hint:"Platform ClassLoader (Java 9+) / Extension ClassLoader (Java 8).",level:"Beginner",codeExample:"ClassLoader.getSystemClassLoader().getParent(); // PlatformClassLoader"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Built-in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ClassLoader Hierarchy"}),": Bootstrap, Platform & App Loaders"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Navigating the 3-tiered loader tree: parent-child links between Bootstrap, Platform (Extension), and Application/System ClassLoaders."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"BuiltinClassLoaderHierarchyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 010_003 Topic 8: Built-in ClassLoader Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic8_builtin_classloader_hierarchy_note.txt"})}),e.jsx(r,{note:"Let's print the parent chain of ClassLoaders! String.class returns null because it is loaded by the native Bootstrap ClassLoader! Our application class is loaded by AppClassLoader! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 9: The Bootstrap ClassLoader - Primordial Native Loader\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class BootstrapClassLoaderDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: THE BOOTSTRAP CLASSLOADER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INSPECTING FUNDAMENTAL BOOTSTRAP-LOADED TYPES:");\r
        printLoaderInfo("java.lang.Object", Object.class);\r
        printLoaderInfo("java.lang.Class", Class.class);\r
        printLoaderInfo("java.lang.System", System.class);\r
        printLoaderInfo("java.lang.Thread", Thread.class);\r
        printLoaderInfo("java.util.Map", java.util.Map.class);\r
\r
        System.out.println("\\n>>> HISTORICAL EVOLUTION:");\r
        System.out.println("  - In Java 8 and earlier: Bootstrap loader loaded 'rt.jar' (Runtime JAR, ~65MB).");\r
        System.out.println("  - In Java 9 and later  : Modularized! Loads 'java.base' and core modules from 'lib/modules' (jimage format).");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static void printLoaderInfo(String label, Class<?> clazz) {\r
        System.out.println("  - " + label + " ClassLoader: " + clazz.getClassLoader() + " (Native Bootstrap)");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 9: The Bootstrap ClassLoader\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTERISTICS OF THE BOOTSTRAP CLASSLOADER:\r
   - Implemented in native C/C++ (part of the HotSpot JVM kernel).\r
   - Has no parent classloader (it is the root of the hierarchy).\r
   - Responsible for loading fundamental JVM types ('java.lang.*', 'java.util.*', 'java.io.*').\r
\r
2. RUNTIME STORAGE (Java 8 vs 9+):\r
   - Java 8 : Loaded from '$JAVA_HOME/jre/lib/rt.jar'.\r
   - Java 9+: Loaded from modular runtime image file '$JAVA_HOME/lib/modules' (jimage).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"Where did the Bootstrap ClassLoader load core classes from in Java 8 versus Java 9+?",shortAnswer:"In Java 8, it loaded classes from rt.jar located in jre/lib. In Java 9+, rt.jar was removed and replaced by modular runtime image jimage files located in lib/modules.",explanation:"Modularization in Java 9 eliminated rt.jar.",hint:"Java 8: rt.jar; Java 9+: lib/modules jimage.",level:"Intermediate",codeExample:"Java 9+: $JAVA_HOME/lib/modules"},{question:"Can you instantiate a new instance of the Bootstrap ClassLoader in Java code?",shortAnswer:"No. The Bootstrap ClassLoader is an internal native C++ component of the JVM and is not exposed as an instantiable Java class.",explanation:"Expressed strictly as null in Java APIs.",hint:"No, it is a native C++ JVM component.",level:"Beginner",codeExample:"Cannot write: new BootstrapClassLoader()"}];function L(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Bootstrap ClassLoader: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Native C++ Core Loader & java.base"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The primordial loader: how the JVM bootstraps itself, loading foundational classes (Object, Class, System) from the base runtime image."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"BootstrapClassLoaderDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 010_003 Topic 9: The Bootstrap ClassLoader",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic9_bootstrap_classloader_note.txt"})}),e.jsx(r,{note:"The Bootstrap ClassLoader is the seed from which the entire JVM grows! It is written in C++ and loads java.lang.Object and java.base before any Java code can run! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"}));export{I as T,N as a,M as b,B as c,P as d};
