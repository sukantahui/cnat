import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 15: Thread-Safety in Singleton: Double-Checked Locking (DCL)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class DoubleCheckedLockingSingletonDemo {\r
\r
    public static class ThreadSafeDatabaseManager {\r
        // 'volatile' is MANDATORY: Prevents instruction reordering by the JVM JIT compiler!\r
        private static volatile ThreadSafeDatabaseManager instance;\r
\r
        private ThreadSafeDatabaseManager() {\r
            System.out.println("  [THREAD-SAFE DCL] Instance safely created on Heap!");\r
        }\r
\r
        // DOUBLE-CHECKED LOCKING (DCL) PATTERN: High-performance thread-safety\r
        public static ThreadSafeDatabaseManager getInstance() {\r
            // First check (no locking overhead for existing instance)\r
            if (instance == null) {\r
                synchronized (ThreadSafeDatabaseManager.class) {\r
                    // Second check (inside synchronized lock)\r
                    if (instance == null) {\r
                        instance = new ThreadSafeDatabaseManager();\r
                    }\r
                }\r
            }\r
            return instance;\r
        }\r
\r
        public void executeQuery(String sql) {\r
            System.out.println("  [QUERY EXECUTED] " + sql + " via instance 0x" + Integer.toHexString(System.identityHashCode(this)));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: DOUBLE-CHECKED LOCKING (DCL) SINGLETON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable task = () -> {\r
            ThreadSafeDatabaseManager manager = ThreadSafeDatabaseManager.getInstance();\r
            manager.executeQuery("SELECT * FROM trainees WHERE hub='Barrackpore'");\r
        };\r
\r
        Thread t1 = new Thread(task, "Thread-Swadeep");\r
        Thread t2 = new Thread(task, "Thread-Tuhina");\r
\r
        t1.start();\r
        t2.start();\r
\r
        try {\r
            t1.join();\r
            t2.join();\r
        } catch (InterruptedException e) {\r
            e.printStackTrace();\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 15: Thread-Safety in Singleton: Double-Checked Locking (DCL)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DOUBLE-CHECKED LOCKING RULES:\r
   - Use 'volatile' on the static instance variable.\r
   - Check 1: 'if (instance == null)' outside synchronized block (high performance).\r
   - Lock: 'synchronized (Singleton.class)'\r
   - Check 2: 'if (instance == null)' inside synchronized block (thread safety).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why is the 'volatile' keyword mandatory in Double-Checked Locking (DCL) Singleton in Java?",shortAnswer:"To prevent instruction reordering by the JVM JIT compiler and CPU hardware, ensuring the object is fully constructed before other threads see a non-null reference.",explanation:"Without 'volatile', another thread could see a partially initialized object reference due to memory reordering.",hint:"Prevents instruction reordering and guarantees visibility.",level:"Advanced",codeExample:"private static volatile Singleton instance;"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Concurrency & Thread-Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread-Safety in Singleton: Double-Checked Locking (DCL) & ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"volatile"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the industry-standard Double-Checked Locking pattern. Understand JVM instruction reordering, memory barriers, and why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"volatile"})," is critical for thread-safe lazy singletons."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"DoubleCheckedLockingSingletonDemo.java",highlightLines:[12,19,21,23,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Double-Checked Locking FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_004 Topic 15: Double-Checked Locking",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic15_dcl_note.txt"})}),e.jsx(r,{note:"Always make your instance volatile in DCL! Without volatile, compiler optimization can expose partially constructed objects to other threads. — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 16: Bill Pugh Singleton Implementation Using Static Inner Helper Class\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class BillPughSingletonPatternDemo {\r
\r
    public static class BillPughRegistryManager {\r
\r
        private BillPughRegistryManager() {\r
            System.out.println("  [BILL PUGH SINGLETON] Instance born via ClassLoader synchronization!");\r
        }\r
\r
        // STATIC INNER HELPER CLASS:\r
        // Loaded into memory ONLY when getInstance() references BillPughHolder!\r
        private static class BillPughHolder {\r
            private static final BillPughRegistryManager INSTANCE = new BillPughRegistryManager();\r
        }\r
\r
        // High performance global access (100% thread-safe with ZERO synchronized overhead!)\r
        public static BillPughRegistryManager getInstance() {\r
            return BillPughHolder.INSTANCE;\r
        }\r
\r
        public void printInfo() {\r
            System.out.println("  -> Bill Pugh Registry active! HashCode: " + System.identityHashCode(this));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: BILL PUGH SINGLETON PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Accessing Bill Pugh Singleton:");\r
        BillPughRegistryManager r1 = BillPughRegistryManager.getInstance();\r
        r1.printInfo();\r
\r
        System.out.println("\\n>>> 2. Accessing second time:");\r
        BillPughRegistryManager r2 = BillPughRegistryManager.getInstance();\r
        r2.printInfo();\r
\r
        System.out.println("\\n>>> Is r1 == r2? " + (r1 == r2));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 16: Bill Pugh Singleton Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BILL PUGH ARCHITECTURE:\r
   - Uses a private static inner helper class ('Holder').\r
   - Inner class loaded ONLY when 'getInstance()' is called (Lazy).\r
   - Thread safety guaranteed by JVM ClassLoader (Zero sync overhead).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is the Bill Pugh Singleton Pattern considered one of the best lazy singleton implementations in Java?",shortAnswer:"Because it achieves both lazy initialization and complete thread-safety naturally via JVM ClassLoader mechanisms without requiring any explicit 'synchronized' blocks or 'volatile' keywords.",explanation:"The inner static class is loaded only when 'getInstance()' references it, utilizing native JVM class loading synchronization.",hint:"Thread-safe lazy singleton utilizing JVM ClassLoader mechanics with zero lock overhead.",level:"Advanced",codeExample:"private static class Holder { static final Singleton INSTANCE = new Singleton(); }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Elite Design Pattern"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Bill Pugh Singleton Implementation Using Static Inner Helper Class"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why the Bill Pugh pattern is revered in enterprise Java: lazy initialization with zero synchronization performance penalties, powered by JVM ClassLoader specifications."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"BillPughSingletonPatternDemo.java",highlightLines:[16,17,21,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Bill Pugh Singleton FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_004 Topic 16: Bill Pugh Singleton",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic16_bill_pugh_note.txt"})}),e.jsx(r,{note:"The Bill Pugh Singleton is a masterpiece of Java design: it leverages the JVM ClassLoader's native lock to give you 100% thread safety without writing a single synchronized keyword! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 17: Enum Singleton: The Most Robust Singleton Implementation in Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class EnumSingletonRobustnessDemo {\r
\r
    // JOSHUA BLOCH'S GOLD STANDARD: Enum Singleton\r
    // 1. Thread-safe by JVM definition.\r
    // 2. Immune to Java Reflection attacks!\r
    // 3. Immune to Serialization / Deserialization duplicate creation!\r
    public enum CentralAcademicAuthority {\r
        INSTANCE; // Exactly one instance created by JVM\r
\r
        private String authorityLead = "Sukanta Hui";\r
        private String headquarters = "Barrackpore Central Hub";\r
\r
        public void issueCertificate(String traineeName, String course) {\r
            System.out.printf("  [AUTHORITY CERTIFICATE] %s certified in %s by %s @ %s\\n",\r
                    traineeName, course, authorityLead, headquarters);\r
        }\r
\r
        public void printStatus() {\r
            System.out.println("  -> Authority Singleton Active: " + name() + " (Hash: " + System.identityHashCode(this) + ")");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: ENUM SINGLETON ROBUSTNESS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Using Enum Singleton to issue certificates:");\r
        CentralAcademicAuthority auth1 = CentralAcademicAuthority.INSTANCE;\r
        auth1.issueCertificate("Swadeep Paul", "Java Core & Spring Boot Pro");\r
        auth1.printStatus();\r
\r
        System.out.println("\\n>>> 2. Verifying identity across references:");\r
        CentralAcademicAuthority auth2 = CentralAcademicAuthority.INSTANCE;\r
        System.out.println("  Is auth1 == auth2? " + (auth1 == auth2));\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 002_004 STATIC & SINGLETON PATTERNS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 17: Enum Singleton: The Most Robust Singleton in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY ENUM SINGLETON IS UNBEATABLE:\r
   - 100% Thread-safe (guaranteed by JVM).\r
   - Reflection Proof: 'Constructor.newInstance()' throws IllegalArgumentException for Enums.\r
   - Serialization Proof: Java guarantees only 1 enum constant exists during deserialization.\r
   - Recommended by Joshua Bloch (Effective Java).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why did Joshua Bloch (author of Effective Java) recommend Enum as the best way to implement a Singleton in Java?",shortAnswer:"Because Enum singletons provide ironclad protection against both Java Reflection instantiation attacks and Serialization/Deserialization duplicate creation, while guaranteeing thread-safety automatically.",explanation:"The JVM strictly forbids reflecting on enum constructors and handles enum serialization natively without creating new instances.",hint:"Immune to Reflection attacks and Serialization duplicate instance traps.",level:"Expert",codeExample:"public enum Singleton { INSTANCE; public void doWork() {} }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Joshua Bloch Gold Standard"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Enum Singleton: The Most Robust Singleton Implementation in Java"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why Joshua Bloch declared the Enum Singleton the gold standard of Java design patterns: completely immune to reflection attacks, serialization duplicates, and multithreaded race conditions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"EnumSingletonRobustnessDemo.java",highlightLines:[14,15,20,32,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enum Singleton FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 002_004 Topic 17: Enum Singleton",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic17_enum_singleton_note.txt"})}),e.jsx(r,{note:"Congratulations on finishing Module 002_004! Remember Joshua Bloch's golden advice: A single-element enum type is the best way to implement a singleton. Keep building great software in Barrackpore! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));export{f as T,T as a,v as b};
