import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 0: Architectural Overview of the Java Virtual Machine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.RuntimeMXBean;\r
\r
public class JvmArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: ARCHITECTURAL OVERVIEW OF THE JVM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        RuntimeMXBean runtimeBean = ManagementFactory.getRuntimeMXBean();\r
        Runtime runtime = Runtime.getRuntime();\r
\r
        System.out.println(">>> 1. RUNTIME JVM INSTANCE DIAGNOSTICS:");\r
        System.out.println("  - JVM Implementation  : " + runtimeBean.getVmName() + " (" + runtimeBean.getVmVendor() + ")");\r
        System.out.println("  - JVM Version         : " + runtimeBean.getVmVersion());\r
        System.out.println("  - Available CPU Cores : " + runtime.availableProcessors());\r
        System.out.println("  - Total Heap Memory   : " + (runtime.totalMemory() / (1024 * 1024)) + " MB");\r
        System.out.println("  - Max Heap Memory     : " + (runtime.maxMemory() / (1024 * 1024)) + " MB");\r
\r
        System.out.println("\\n>>> THE 4 CORE SUBSYSTEMS OF THE JVM:");\r
        System.out.println("  1. CLASSLOADER SUBSYSTEM : Loads, Links, and Initializes .class bytecode files into memory.");\r
        System.out.println("  2. RUNTIME DATA AREAS    : Heap, JVM Stacks, Metaspace/Method Area, PC Registers, Native Stacks.");\r
        System.out.println("  3. EXECUTION ENGINE      : Bytecode Interpreter, JIT Compiler (C1/C2 Tiered), Garbage Collector.");\r
        System.out.println("  4. NATIVE METHOD INTERFACE: JNI bridging to C/C++ native system libraries.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 0: Architectural Overview of the JVM\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 PILLARS OF JVM ARCHITECTURE:\r
   1. ClassLoader Subsystem: Responsible for dynamic class loading, bytecode verification, and linking.\r
   2. Runtime Data Areas: Memory allocated to JVM execution (Heap, Stack, Metaspace, PC Register, Native Stack).\r
   3. Execution Engine: Translates bytecode into machine code via Interpreter + JIT Compiler (HotSpot Tiered Compilation), managed by Garbage Collection.\r
   4. Native Interface (JNI): Executes native C/C++ libraries when bytecode requests system-level operations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What are the four primary subsystems of the Java Virtual Machine?",shortAnswer:"1. ClassLoader Subsystem, 2. Runtime Data Areas (Memory), 3. Execution Engine (Interpreter, JIT, GC), and 4. Java Native Interface (JNI) & Native Method Libraries.",explanation:"Standard HotSpot JVM high-level architectural specification.",hint:"ClassLoader, Runtime Memory Areas, Execution Engine, and JNI.",level:"Beginner",codeExample:"JVM = ClassLoaders + Memory (Heap/Stack) + Engine (JIT/GC) + JNI"},{question:"What is the role of the Execution Engine in the JVM?",shortAnswer:"The Execution Engine reads bytecode from the Runtime Data Areas and executes it either by interpreting instructions one-by-one or compiling frequently executed 'hot' methods into native machine code via the JIT (Just-In-Time) compiler.",explanation:"Combines fast startup (Interpreter) with peak performance (JIT).",hint:"Interprets and JIT-compiles bytecode into native CPU instructions.",level:"Intermediate",codeExample:"Interpreter → JIT Compiler (C1/C2) → Native CPU Execution"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Architectural Overview of the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java Virtual Machine (JVM)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 4 primary subsystems: ClassLoader Subsystem, Runtime Data Areas, Execution Engine (Interpreter & JIT), and Native Interface (JNI)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"JvmArchitectureOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 010_003 Topic 0: JVM Architecture Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic0_jvm_architecture_overview_note.txt"})}),e.jsx(r,{note:"The JVM is an abstract computing machine with its own instruction set, memory architecture, and execution engine! Understanding its 4 subsystems is what separates junior coders from senior architects! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 1: The 3 Major Phases of the ClassLoader Subsystem\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class ThreeClassLoaderPhasesDemo {\r
\r
    public static class PhaseLifecycleTracker {\r
        // Preparation phase sets count = 0 (default).\r
        // Initialization phase assigns count = 100 and executes SIB!\r
        public static int count = 100;\r
\r
        static {\r
            System.out.println("   ⚙️ [PHASE 3: INITIALIZATION]: Static Initializer Block (SIB) executed!");\r
            System.out.println("   ⚙️ [PHASE 3]: count initialized to: " + count);\r
        }\r
    }\r
\r
    public static void main(String[] args) throws ClassNotFoundException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 3 CLASSLOADER PHASES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. TRIGGERING CLASS LOADING WITHOUT INITIALIZATION (initialize = false):");\r
        // Class.forName with initialize = false only runs Phase 1 (Loading) and Phase 2 (Linking):\r
        Class<?> clazz = Class.forName(\r
            "com.coderaccotax.javatutorial.jvm.ThreeClassLoaderPhasesDemo$PhaseLifecycleTracker",\r
            false, // Do NOT initialize yet!\r
            ThreeClassLoaderPhasesDemo.class.getClassLoader()\r
        );\r
        System.out.println("  - Phase 1 & 2 completed: Class object created in Metaspace: " + clazz.getSimpleName());\r
        System.out.println("  - Notice that Static Initializer Block has NOT executed yet!\\n");\r
\r
        System.out.println(">>> 2. TRIGGERING PHASE 3 (INITIALIZATION) via First Active Use:");\r
        // Accessing static field count triggers Phase 3:\r
        int value = PhaseLifecycleTracker.count;\r
        System.out.println("  - Active use triggered initialization. Final static value: " + value);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 1: The 3 ClassLoader Phases\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 LIFECYCLE PHASES OF CLASS LOADING:\r
   1. LOADING:\r
      - Reads binary data of the class from file / network / jar.\r
      - Creates a 'java.lang.Class' instance in Metaspace.\r
   2. LINKING:\r
      - Verification : Checks binary format integrity, stack maps, and security.\r
      - Preparation  : Allocates memory for static fields and initializes to default values (0, null).\r
      - Resolution   : Replaces symbolic constant pool references with direct memory pointers.\r
   3. INITIALIZATION:\r
      - Executes static variable assignments and Static Initializer Blocks (SIBs) in order.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What are the 3 sub-steps of the Linking phase in the ClassLoader subsystem?",shortAnswer:"1. Verification (ensuring bytecode adheres to JVM constraints), 2. Preparation (allocating memory for static fields and assigning default values like 0/null), and 3. Resolution (replacing symbolic references with direct memory addresses).",explanation:"Standard JVM Linking specification.",hint:"Verification, Preparation, Resolution.",level:"Intermediate",codeExample:"Linking = Verify → Prepare → Resolve"},{question:"What triggers Phase 3 (Initialization) of a class?",shortAnswer:"The first active use of the class, such as instantiating with 'new', accessing a static field (non-constant), calling a static method, or using Class.forName(name, true, loader).",explanation:"Passive uses (like referencing static final compile-time constants) do not trigger initialization.",hint:"First active use: instantiation, static method call, or non-constant static field access.",level:"Intermediate",codeExample:"MyClass.staticMethod(); // Triggers initialization"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 3 Major Phases of the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ClassLoader Subsystem"}),": Loading, Linking & Initialization"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Step-by-step lifecycle: from raw disk .class file to a fully prepared, initialized Class object ready for instance allocation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ThreeClassLoaderPhasesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 010_003 Topic 1: The 3 ClassLoader Phases",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic1_three_classloader_phases_note.txt"})}),e.jsx(r,{note:"A class is NOT simply loaded and executed! It goes through 3 rigorous phases: 1) Loading (bytes to Class object), 2) Linking (Verify, Prepare, Resolve), and 3) Initialization (Static blocks and static field assignments)! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 2: Phase 1 - Loading: Bytecode Ingestion & Metaspace Representation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
import java.io.InputStream;\r
\r
public class Phase1ClassLoadingDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: PHASE 1 - CLASS LOADING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Inspecting raw bytecode ingestion of a compiled class file\r
        String resourcePath = Phase1ClassLoadingDemo.class.getName().replace('.', '/') + ".class";\r
        System.out.println(">>> 1. Ingesting raw bytecode stream for: " + resourcePath);\r
\r
        try (InputStream is = Phase1ClassLoadingDemo.class.getClassLoader().getResourceAsStream(resourcePath)) {\r
            if (is != null) {\r
                byte[] header = new byte[4];\r
                is.read(header);\r
\r
                // Java .class files ALWAYS start with the famous 4-byte magic number: 0xCAFEBABE!\r
                String hexMagic = String.format("%02X%02X%02X%02X", header[0], header[1], header[2], header[3]);\r
                System.out.println("  - First 4 Bytes (Magic Number) : 0x" + hexMagic);\r
                System.out.println("  - Is Valid Java Classfile?     : " + "CAFEBABE".equalsIgnoreCase(hexMagic) + " (0xCAFEBABE Verified!)");\r
            }\r
        }\r
\r
        System.out.println("\\n>>> WHAT HAPPENS IN METASPACE DURING PHASE 1:");\r
        System.out.println("  1. Binary stream is parsed into JVM internal Klass structures.");\r
        System.out.println("  2. 'java.lang.Class' mirror object is constructed on the Java heap/Metaspace.");\r
        System.out.println("  3. Method bytecode, constant pool tables, and field descriptors are mapped into Metaspace.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 2: Phase 1 (Class Loading)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE LOADING PHASE RESPONSIBILITIES:\r
   - Locates and ingests the binary representation of a class (e.g. from local filesystem,\r
     JAR archive, HTTP URL, or dynamic generator).\r
   - Validates the 4-byte header: '0xCAFEBABE' (Java Class File Magic Number).\r
   - Constructs the runtime metadata structures in Metaspace (Klass metadata).\r
   - Creates the corresponding 'java.lang.Class' instance.\r
\r
2. METASPACE MEMORY (Java 8+):\r
   - Replaced PermGen in Java 8.\r
   - Allocated in native process memory (off-heap), growing dynamically based on available OS RAM.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What is the 4-byte magic number present at the beginning of every valid compiled Java .class file?",shortAnswer:"0xCAFEBABE, used by the JVM classloader to quickly identify and verify that a file is a valid compiled Java bytecode file.",explanation:"Chosen by James Gosling in the early days of Oak/Java.",hint:"0xCAFEBABE",level:"Beginner",codeExample:"Magic bytes: 0xCA 0xFE 0xBA 0xBE"},{question:"Where is class metadata stored in the JVM starting with Java 8?",shortAnswer:"In Metaspace, which is allocated out of native (off-heap) process memory, replacing the older PermGen (Permanent Generation) from Java 7 and earlier.",explanation:"Eliminated the frequent 'java.lang.OutOfMemoryError: PermGen space' errors.",hint:"Metaspace (native memory).",level:"Beginner",codeExample:"JVM Option: -XX:MaxMetaspaceSize=512m"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Phase 1: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Loading"}),": Bytecode Ingestion & Metaspace Representation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From bytes to class metadata: how the JVM reads .class stream bytes from JARs/disks and instantiates the singleton java.lang.Class in Metaspace."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"Phase1ClassLoadingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 010_003 Topic 2: Phase 1: Class Loading",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic2_phase1_class_loading_note.txt"})}),e.jsx(r,{note:"During Loading, the ClassLoader reads the byte array from the .class file, validates the 0xCAFEBABE magic number, and constructs the java.lang.Class descriptor in native Metaspace memory! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 3: Phase 2 - Linking: Verification, Preparation, Resolution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class Phase2LinkingOverviewDemo {\r
\r
    // Demonstrating Preparation vs Initialization:\r
    public static class LinkingDemoTarget {\r
        // In PREPARATION: 'studentCount' is allocated in memory and set to 0.\r
        // In INITIALIZATION: 'studentCount' is set to 42.\r
        public static int studentCount = 42;\r
\r
        // In PREPARATION: 'DEFAULT_ACADEMY' is set to null.\r
        // In INITIALIZATION: 'DEFAULT_ACADEMY' is set to 'Barrackpore'.\r
        public static String DEFAULT_ACADEMY = "Barrackpore";\r
\r
        // Compile-time constant (static final primitive/String):\r
        // Stored directly in constant pool and initialized immediately!\r
        public static final String ACADEMY_CODE = "BKP-2026";\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: PHASE 2 - LINKING OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ACCESSING COMPILE-TIME CONSTANT (No Linking/Init of class needed!):");\r
        System.out.println("   - Academy Code: " + LinkingDemoTarget.ACADEMY_CODE);\r
\r
        System.out.println("\\n>>> THE 3 LINKING SUB-PHASES:");\r
        System.out.println("  1. VERIFICATION: Bytecode Verifier guarantees no stack overflow/underflow, valid branch targets.");\r
        System.out.println("  2. PREPARATION : Allocates memory for static variables and assigns DEFAULT values (0, false, null).");\r
        System.out.println("  3. RESOLUTION  : Replaces symbolic names (e.g. #12 -> 'java/lang/String') with direct memory pointers.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 3: Phase 2 (Linking Overview)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINKING SUB-PHASES DECONSTRUCTED:\r
   1. Verification:\r
      - Ensures binary class format is structurally valid.\r
      - Enforces type safety, access restrictions, and operand stack depth bounds.\r
   2. Preparation:\r
      - Allocates static memory in Metaspace/Heap.\r
      - Sets default values: 'int' → 0, 'boolean' → false, 'Object' → null.\r
   3. Resolution:\r
      - Dynamically resolves symbolic references in the Constant Pool to direct memory pointers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"What value is assigned to a static field 'public static int count = 50;' during the Preparation step of Linking?",shortAnswer:"The field is assigned the default primitive value 0. The value 50 is assigned later during Phase 3 (Initialization).",explanation:"Preparation sets default zeroes/nulls; Initialization executes explicit assignments.",hint:"Assigned default value 0; the explicit value 50 is assigned during Initialization.",level:"Intermediate",codeExample:"Preparation: count = 0; Initialization: count = 50;"},{question:"What is the purpose of the Bytecode Verifier in the Verification step?",shortAnswer:"To protect the host operating system and JVM from malicious or corrupted bytecode by ensuring that code does not violate type safety, overflow the operand stack, or perform illegal memory operations.",explanation:"Guarantees Java's core sandbox security model.",hint:"Ensures bytecode adheres to JVM safety and security constraints.",level:"Beginner",codeExample:"Verifies type safety, stack depths, and method access modifiers."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Phase 2: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Linking Overview"}),": Verification, Preparation & Resolution"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Connecting classes into the runtime state: structural verification, memory allocation for static fields, and constant pool pointer resolution."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"Phase2LinkingOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 010_003 Topic 3: Phase 2: Linking Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic3_phase2_linking_overview_note.txt"})}),e.jsx(r,{note:"Linking turns raw bytes into an executable part of the running JVM! Verification guarantees security; Preparation allocates static memory; Resolution connects symbolic references! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 4: Linking Step 1 - Verification & Bytecode Verifier\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class LinkingVerificationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: LINKING STEP 1 - VERIFICATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 PASSES OF BYTECODE VERIFICATION:");\r
        System.out.println("  Pass 1 (File Format Check): Validates 0xCAFEBABE magic number, major/minor versions.");\r
        System.out.println("  Pass 2 (Semantic Analysis): Checks final class restrictions, superclass validity.");\r
        System.out.println("  Pass 3 (Bytecode Verification): Data-flow analysis, stack map frame checks, operand types.");\r
        System.out.println("  Pass 4 (Symbolic Reference Check): Verifies target methods/fields exist during resolution.\\n");\r
\r
        System.out.println(">>> VERIFICATION FAILURE EXCEPTION:");\r
        System.out.println("  - If bytecode tampering or corruption is detected, JVM throws: 'java.lang.VerifyError'.");\r
        System.out.println("  - Disabling verification in production is strongly discouraged ('-Xverify:none').");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 4: Linking Step 1 (Verification)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT VERIFICATION GUARANTEES:\r
   - Variable values are never accessed without prior initialization.\r
   - Method calls adhere to access control modifiers (public/private/protected).\r
   - Parameters match expected method argument types.\r
   - Operand stack depth never overflows or underflows during execution.\r
   - Bytecode instructions have valid opcode branch targets.\r
\r
2. VERIFICATION ERROR:\r
   - 'java.lang.VerifyError' (subclass of 'LinkageError').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What exception is thrown by the JVM if a .class file contains corrupted or tampered bytecode?",shortAnswer:"java.lang.VerifyError, an unchecked LinkageError indicating that the bytecode violates JVM semantic or structural constraints.",explanation:"Protects the runtime from malicious code execution.",hint:"java.lang.VerifyError",level:"Beginner",codeExample:"throws java.lang.VerifyError"},{question:"Can bytecode verification be disabled via JVM command-line flags?",shortAnswer:"Historically, -Xverify:none or -noverify could disable verification, but this option has been deprecated in modern JDKs (Java 13+) due to severe security vulnerabilities.",explanation:"Modern JDKs enforce verification by default.",hint:"-noverify (deprecated in modern Java).",level:"Intermediate",codeExample:"Deprecated flag: -noverify"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Linking Step 1: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Verification & Bytecode Security"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Ensuring structural correctness: format checks, semantic constraints, operand stack bounds, and the VerifyError exception."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"LinkingVerificationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Architecture & ClassLoaders FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:E,title:"Module 010_003 Topic 4: Linking: Verification",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic4_linking_verification_note.txt"})}),e.jsx(r,{note:"The Bytecode Verifier is Java's digital bodyguard! It scans the bytecode instructions before execution to make sure there are no illegal memory jumps, no stack overflows, and no type violations! If corrupt, it throws java.lang.VerifyError! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{M as T,j as a,k as b,L as c,P as d};
