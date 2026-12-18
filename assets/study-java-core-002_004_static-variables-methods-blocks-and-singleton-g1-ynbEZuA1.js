import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 5: Restrictions on Static Methods: No Instance Variables, 'this' or 'super'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticMethodRestrictionsDemo {\r
\r
    public static class TraineePortal {\r
        public static String organizationName = "Coder & AccoTax";\r
        private String traineeName;\r
\r
        public TraineePortal(String traineeName) {\r
            this.traineeName = traineeName;\r
        }\r
\r
        // STATIC METHOD\r
        public static void displayOrganizationInfo() {\r
            // 1. CAN access other static members:\r
            System.out.println("  [STATIC METHOD] Organization: " + organizationName);\r
\r
            // 2. CANNOT access instance variables:\r
            // System.out.println(this.traineeName); // COMPILE ERROR!\r
\r
            // 3. CANNOT use 'this' or 'super':\r
            // System.out.println(this); // COMPILE ERROR!\r
\r
            // 4. CAN access instance members ONLY through a newly passed object reference:\r
            TraineePortal temp = new TraineePortal("Guest Trainee");\r
            System.out.println("  [STATIC METHOD] Accessing instance via explicit ref: " + temp.traineeName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: STATIC METHOD RESTRICTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineePortal.displayOrganizationInfo();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 5: Restrictions on Static Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 2 GOLDEN RESTRICTIONS:\r
   - Restriction 1: Static methods cannot directly reference instance fields/methods.\r
   - Restriction 2: Static methods cannot use 'this' or 'super'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What are the two absolute restrictions on static methods in Java?",shortAnswer:"1. Cannot access instance variables or instance methods directly without an explicit object reference. 2. Cannot use the 'this' or 'super' keywords.",explanation:"Because static methods execute in class context where no Heap instance pointer is present.",hint:"No direct instance field access and no 'this' or 'super'.",level:"Beginner",codeExample:"static void test() { /* No this.x allowed */ }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compiler Prohibitions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restrictions on Static Methods: No Instance Variables, ",e.jsx("code",{className:"text-rose-400 font-mono",children:"this"})," or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"super"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand why static methods cannot interact directly with instance state and why attempting to use ",e.jsx("code",{className:"text-rose-400 font-mono",children:"this"})," or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"super"})," triggers compile-time errors."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"StaticMethodRestrictionsDemo.java",highlightLines:[19,28,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Method Restrictions FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_004 Topic 5: Static Method Restrictions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic5_static_restrictions_note.txt"})}),e.jsx(r,{note:"If a static method needs to access instance data, it must create or receive an object reference as a parameter! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 6: Can Static Methods Be Overloaded? (Yes, Compile-Time Polymorphism)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticMethodOverloadingDemo {\r
\r
    public static class FormatToolkit {\r
        // Overloaded static method 1: Formats student name\r
        public static String formatInfo(String studentName) {\r
            return "Trainee: " + studentName.toUpperCase();\r
        }\r
\r
        // Overloaded static method 2: Formats name + roll\r
        public static String formatInfo(String studentName, int roll) {\r
            return String.format("Trainee: %s [Roll #%d]", studentName, roll);\r
        }\r
\r
        // Overloaded static method 3: Formats name + roll + hub\r
        public static String formatInfo(String studentName, int roll, String hub) {\r
            return String.format("Trainee: %s [Roll #%d] @ %s Hub", studentName, roll, hub);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: STATIC METHOD OVERLOADING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(FormatToolkit.formatInfo("Swadeep Paul"));\r
        System.out.println(FormatToolkit.formatInfo("Tuhina Das", 102));\r
        System.out.println(FormatToolkit.formatInfo("Debangshu Mukherjee", 103, "Barrackpore"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 6: Static Method Overloading\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OVERLOADING RULES:\r
   - Static methods CAN be overloaded freely by changing parameter types/counts.\r
   - Resolved at compile time based on static reference types.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Can static methods be overloaded in Java?",shortAnswer:"Yes! Java allows multiple static methods with the same name in the same class as long as their parameter lists (types, count, or order) differ.",explanation:"Static method overloading is resolved statically at compile time using static method signatures.",hint:"Yes, static methods can be overloaded based on different parameter signatures.",level:"Beginner",codeExample:`static void print(int a) {}
static void print(String s) {}`}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Compile-Time Polymorphism"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Can Static Methods Be Overloaded? (Yes!)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how compile-time method signature resolution allows static methods to be overloaded cleanly across parameter counts and types."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"StaticMethodOverloadingDemo.java",highlightLines:[12,17,22,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Method Overloading FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_004 Topic 6: Static Method Overloading",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic6_static_overloading_note.txt"})}),e.jsx(r,{note:"Yes, static methods can be overloaded just like regular instance methods! The compiler picks the right method at compile time based on parameter types. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 7: Can Static Methods Be Overridden? (No, Method Hiding Concept)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticMethodHidingDemo {\r
\r
    // Parent Class\r
    public static class SuperPortal {\r
        public static void printAnnouncement() {\r
            System.out.println("  [SUPER PORTAL static] Standard Academy Announcement");\r
        }\r
\r
        public void printInstanceGreeting() {\r
            System.out.println("  [SUPER PORTAL instance] Welcome to SuperPortal!");\r
        }\r
    }\r
\r
    // Child Class\r
    public static class SpecialBranchPortal extends SuperPortal {\r
        // METHOD HIDING: Re-declaring a static method with same signature HIDES the parent method!\r
        // It is NOT overridden polymorphically!\r
        public static void printAnnouncement() {\r
            System.out.println("  [SPECIAL BRANCH static] Special Barrackpore Cloud Track Announcement");\r
        }\r
\r
        @Override\r
        public void printInstanceGreeting() {\r
            System.out.println("  [SPECIAL BRANCH instance] Welcome to Barrackpore Special Branch!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: METHOD HIDING VS METHOD OVERRIDING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Reference of SuperClass pointing to Child Instance:\r
        SuperPortal ref = new SpecialBranchPortal();\r
\r
        System.out.println(">>> 1. Calling static method on Parent Reference (Triggers METHOD HIDING):");\r
        // Static dispatch uses the COMPILE-TIME REFERENCE TYPE (SuperPortal):\r
        ref.printAnnouncement(); // Prints SuperPortal announcement!\r
\r
        System.out.println("\\n>>> 2. Calling instance method on Parent Reference (Triggers OVERRIDING):");\r
        // Dynamic dispatch uses RUNTIME OBJECT TYPE (SpecialBranchPortal):\r
        ref.printInstanceGreeting(); // Prints SpecialBranchPortal greeting!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 7: Static Method Hiding vs Method Overriding\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD HIDING VS OVERRIDING:\r
   -----------------------------------------------------------------------------\r
   FEATURE              STATIC METHOD (Hiding)        INSTANCE METHOD (Overriding)\r
   -----------------------------------------------------------------------------\r
   Polymorphism         NO (Static Binding)           YES (Dynamic Virtual Dispatch)\r
   Resolved At          Compile Time                  Runtime\r
   Dispatched Via       Reference Variable Type       Heap Object Runtime Type\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Can static methods be overridden in Java? What is Method Hiding?",shortAnswer:"No! Static methods cannot be overridden. If a subclass declares a static method with the same signature, it HIDES the superclass static method. The method invoked depends strictly on the compile-time reference type, not the runtime object.",explanation:"Overriding requires dynamic dispatch ('invokevirtual'). Static methods use static binding ('invokestatic').",hint:"Static methods are hidden (compile-time binding), not overridden (runtime dispatch).",level:"Intermediate",codeExample:"Parent p = new Child(); p.staticMethod(); // Calls Parent's static method!"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Method Hiding"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Can Static Methods Be Overridden? (No, Method Hiding Concept)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the crucial interview puzzle: why static methods are hidden rather than overridden, and how compile-time reference binding dictates static method execution."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"StaticMethodHidingDemo.java",highlightLines:[12,22,40,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Method Hiding FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 002_004 Topic 7: Method Hiding vs Overriding",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic7_method_hiding_note.txt"})}),e.jsx(r,{note:"If you call a static method on a reference, Java uses the reference type (compile-time binding). If you call an instance method, Java uses the object type (dynamic dispatch). That is why static methods hide, not override! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 8: Static Initialization Blocks (SIB): Execution During Class Loading\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class StaticInitializationBlockDemo {\r
\r
    public static class RegionalCenterRegistry {\r
        // Complex static collection\r
        public static final Map<String, String> HUB_DIRECTORS = new HashMap<>();\r
\r
        // STATIC INITIALIZATION BLOCK (SIB):\r
        // Executes ONCE when RegionalCenterRegistry is loaded by ClassLoader\r
        static {\r
            System.out.println("  [SIB EXECUTING] Populating regional hub registry...");\r
            HUB_DIRECTORS.put("BKP", "Sukanta Hui (Barrackpore Central)");\r
            HUB_DIRECTORS.put("NHT", "Naihati Regional Branch");\r
            HUB_DIRECTORS.put("SHY", "Shyamnagar Tech Lab");\r
            HUB_DIRECTORS.put("ICP", "Ichapur Extension Center");\r
            System.out.println("  [SIB COMPLETED] Registry populated with " + HUB_DIRECTORS.size() + " hubs.");\r
        }\r
\r
        public static String getDirector(String code) {\r
            return HUB_DIRECTORS.getOrDefault(code, "Unknown Hub");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: STATIC INITIALIZATION BLOCKS (SIB) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Accessing Static Method (Triggers Class Loading & SIB):");\r
        String dir = RegionalCenterRegistry.getDirector("BKP");\r
        System.out.println("  Director for BKP: " + dir);\r
\r
        System.out.println("\\n>>> 2. Accessing Second Time (SIB does NOT re-execute):");\r
        String dir2 = RegionalCenterRegistry.getDirector("NHT");\r
        System.out.println("  Director for NHT: " + dir2);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 8: Static Initialization Blocks (SIB)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SIB RULES:\r
   - Enclosed in 'static { ... }'.\r
   - Executes ONCE upon class loading.\r
   - Used for complex static initialization (Maps, database configs, native libraries).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is a Static Initialization Block (SIB) in Java and when does it execute?",shortAnswer:"An unnamed block declared with 'static { ... }' that executes exactly ONCE when the class is loaded into Metaspace memory by the JVM ClassLoader.",explanation:"Used to initialize complex static data structures, load native C/C++ libraries ('System.loadLibrary'), or load database drivers.",hint:"Executes once when class is loaded into memory.",level:"Beginner",codeExample:"static { /* Initialize static constants / database drivers */ }"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Class Loading Genesis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Static Initialization Blocks (SIB): Execution During Class Loading"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how the JVM ClassLoader fires Static Initialization Blocks upon class genesis to populate complex static maps, configuration settings, and native drivers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"StaticInitializationBlockDemo.java",highlightLines:[17,18,24,35,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Initialization Block FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 002_004 Topic 8: Static Initialization Blocks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic8_sib_note.txt"})}),e.jsx(r,{note:"If you need to populate a static Map or load a database driver before any code runs, use a Static Initialization Block! It executes safely once when the class is loaded. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 9: Order of Execution with Multiple Static Blocks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class MultipleStaticBlocksOrderDemo {\r
\r
    public static class SystemBootstrapper {\r
        public static String systemVersion;\r
        public static String encryptionKey;\r
\r
        // Static Block 1\r
        static {\r
            systemVersion = "v2026.1-RELEASE";\r
            System.out.println("  [SIB 1] Loaded system version: " + systemVersion);\r
        }\r
\r
        // Static Block 2\r
        static {\r
            encryptionKey = "AES-256-" + System.currentTimeMillis();\r
            System.out.println("  [SIB 2] Generated system encryption key: " + encryptionKey);\r
        }\r
\r
        // Static Block 3\r
        static {\r
            System.out.println("  [SIB 3] Security checks passed. System ready!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: MULTIPLE STATIC BLOCKS EXECUTION ORDER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Triggering Class Loading of SystemBootstrapper:");\r
        String ver = SystemBootstrapper.systemVersion;\r
        System.out.println("\\n>>> SystemBootstrapper successfully initialized with version: " + ver);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 9: Multiple Static Blocks Execution Order\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE SIB RULES:\r
   - Execute in strict top-to-bottom textual order.\r
   - Compiled into one unified '<clinit>' method.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"In what order do multiple static initialization blocks execute in a Java class?",shortAnswer:"In the exact top-to-bottom textual order in which they appear in the source code file.",explanation:"The compiler combines multiple SIBs into a single '<clinit>' method in bytecode in sequential appearance order.",hint:"Exact top-to-bottom source code order.",level:"Beginner",codeExample:`static { /* First */ }
static { /* Second */ }`}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Bytecode Assembly"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Order of Execution with Multiple Static Blocks"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand how javac concatenates multiple Static Initialization Blocks into a unified ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"<clinit>"})," bytecode method, preserving top-to-bottom order."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"MultipleStaticBlocksOrderDemo.java",highlightLines:[15,21,27,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Multiple Static Blocks FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:I,title:"Module 002_004 Topic 9: Multiple Static Blocks Order",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic9_multiple_sib_note.txt"})}),e.jsx(r,{note:"Multiple static blocks execute from top to bottom, exactly as you wrote them. The compiler merges them into one single <clinit> method. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{B as T,O as a,k as b,M as c,R as d};
