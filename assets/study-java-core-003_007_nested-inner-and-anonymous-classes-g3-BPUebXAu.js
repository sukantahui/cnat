import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 15: Performance & Memory Footprint: Static Nested vs Member Inner Classes Benchmark\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class InnerVsStaticMemoryBenchmarkDemo {\r
\r
    // Non-static inner class (contains hidden 8-byte pointer to outer object):\r
    public class MemberInnerNode {\r
        int value;\r
        MemberInnerNode(int v) { this.value = v; }\r
    }\r
\r
    // Static nested class (NO outer pointer; saves RAM across millions of nodes):\r
    public static class StaticNestedNode {\r
        int value;\r
        StaticNestedNode(int v) { this.value = v; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: MEMORY FOOTPRINT BENCHMARK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int nodeCount = 10_000_000;\r
        System.out.println(">>> Analyzing Memory Cost of " + nodeCount + " Nodes:");\r
        System.out.println();\r
        System.out.println("  1. MemberInnerNode (Non-static):");\r
        System.out.println("     - Extra 8-byte pointer (this$0) per instance.");\r
        System.out.println("     - 10M nodes = ~80 MB extra memory overhead!");\r
        System.out.println();\r
        System.out.println("  2. StaticNestedNode (Static):");\r
        System.out.println("     - Zero outer pointer overhead.");\r
        System.out.println("     - Saves 80 MB of heap memory, reduces GC pressure!");\r
\r
        System.out.println("\\n>>> VERDICT (Effective Java Item 24):");\r
        System.out.println("  ALWAYS prefer static member classes over non-static unless access to enclosing instance is required!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 15: Memory & Performance Benchmark\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PERFORMANCE RULES:\r
   - Non-static inner: +8 bytes per object (this$0 pointer).\r
   - Static nested: Zero extra pointer overhead.\r
   - High volume (1M+ nodes) → ALWAYS use static nested classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does Effective Java Item 24 recommend: 'Favor static member classes over non-static'?",shortAnswer:"Every non-static inner class instance retains a hidden reference ('this$0') to its enclosing instance, consuming an extra 8 bytes of heap memory per object and adding constructor time overhead. Static nested classes have no such reference, preventing memory leaks and saving memory in high-volume data structures.",explanation:"Standard optimization across Java Collections Framework (e.g. TreeMap.Entry, HashMap.Node).",hint:"Saves 8 bytes per instance and eliminates memory leak risks.",level:"Intermediate",codeExample:"public static class Node<E> { E item; Node<E> next; } // Zero outer overhead"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Heap Optimization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Performance & Memory Footprint: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Static Nested"})," vs ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Member Inner"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Quantify JVM heap overhead: measuring the 8-byte pointer cost of non-static inner instances and applying Effective Java Item 24 across millions of data structures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"InnerVsStaticMemoryBenchmarkDemo.java",highlightLines:[7,10,11,16,17,24,28,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Performance FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 003_007 Topic 15: Memory Benchmark",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic15_memory_benchmark_note.txt"})}),e.jsx(a,{note:"If you build a graph or tree with 10 million nodes, using static nested Node classes saves almost 100 megabytes of memory compared to non-static inner nodes! — Sukanta Hui"})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 16: Modern Java 16+ Additions: Local Records & Local Interfaces in Method Bodies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
import java.util.List;\r
\r
public class ModernLocalRecordsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: MODERN LOCAL RECORDS (JAVA 16+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // In Java 16+, we can declare immutable 'record' types right inside a method:\r
        record TraineeRank(String name, String hub, int score) {\r
            public boolean isTopper() {\r
                return score >= 90;\r
            }\r
        }\r
\r
        List<TraineeRank> batchResults = List.of(\r
                new TraineeRank("Swadeep Paul", "Barrackpore", 94),\r
                new TraineeRank("Tuhina Das", "Naihati", 91),\r
                new TraineeRank("Abhronila Das", "Shyamnagar", 88)\r
        );\r
\r
        System.out.println(">>> Evaluated Batch Rankings via Method-Local Record:");\r
        for (TraineeRank rank : batchResults) {\r
            System.out.printf("  Trainee: %-15s | Hub: %-12s | Score: %d | Topper? %s%n",\r
                    rank.name(), rank.hub(), rank.score(), rank.isTopper() ? "YES 🏆" : "NO");\r
        }\r
\r
        System.out.println("\\n>>> NOTE: Local records are implicitly static, lightweight, and immutable!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 16: Local Records (Java 16+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCAL RECORDS (Java 16+):\r
   - Declared inside method bodies.\r
   - Implicitly static (no outer pointer).\r
   - Immutable data carriers with auto-generated getters.\r
   - Ideal for Stream API intermediate aggregation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is a 'Local Record' (introduced in Java 16) and how does it enhance method-level data modeling?",shortAnswer:"A Local Record allows declaring an immutable data carrier record directly inside a method body. Unlike traditional method-local classes, local records are implicitly static (holding no outer reference) and automatically generate constructors, getters, equals(), hashCode(), and toString() in a single line.",explanation:"Ideal for intermediate aggregation in Stream pipelines and temporary tuple return values.",hint:"An immutable data carrier record declared directly inside a method block.",level:"Intermediate",codeExample:"void m() { record TempData(int id, String name) {} ... }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Java 16+"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern Java 16+ Additions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Local Records"})," in Method Bodies"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Leverage modern JVM language evolutions: declaring lightweight immutable ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"record"})," tuples directly inside method blocks for zero-ceremony data aggregation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ModernLocalRecordsDemo.java",highlightLines:[7,16,17,18,19,22,23,24,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Local Records FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 003_007 Topic 16: Local Records",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic16_local_records_note.txt"})}),e.jsx(a,{note:"Whenever you need a temporary 2-field data holder inside a complex calculation or Stream pipeline, use a local record! It takes 1 line of code and keeps your outer codebase clean! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 17: Enterprise Architecture Capstone: Event-Driven Notification Engine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class EventDrivenNotificationEngineCapstoneDemo {\r
\r
    // 1. Static Nested Event Class:\r
    public static class AdmissionEvent {\r
        private final String studentName;\r
        private final String center;\r
        private final double feePaid;\r
\r
        public AdmissionEvent(String name, String center, double fee) {\r
            this.studentName = name;\r
            this.center = center;\r
            this.feePaid = fee;\r
        }\r
\r
        public String getStudentName() { return studentName; }\r
        public String getCenter() { return center; }\r
        public double getFeePaid() { return feePaid; }\r
    }\r
\r
    // 2. Functional Interface Callback:\r
    public interface AdmissionEventListener {\r
        void onAdmissionCompleted(AdmissionEvent event);\r
    }\r
\r
    // 3. Inner Class Dispatcher:\r
    public class EventDispatcher {\r
        private final List<AdmissionEventListener> listeners = new ArrayList<>();\r
\r
        public void subscribe(AdmissionEventListener listener) {\r
            listeners.add(listener);\r
        }\r
\r
        public void publish(AdmissionEvent event) {\r
            for (AdmissionEventListener l : listeners) {\r
                l.onAdmissionCompleted(event);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: EVENT-DRIVEN ENGINE CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EventDrivenNotificationEngineCapstoneDemo engine = new EventDrivenNotificationEngineCapstoneDemo();\r
        EventDrivenNotificationEngineCapstoneDemo.EventDispatcher dispatcher = engine.new EventDispatcher();\r
\r
        // Subscribing with Anonymous Classes & Lambdas:\r
        dispatcher.subscribe(new AdmissionEventListener() {\r
            @Override\r
            public void onAdmissionCompleted(AdmissionEvent e) {\r
                System.out.printf("  [SMS SERVICE] Sent receipt to %s (%s center)%n", e.getStudentName(), e.getCenter());\r
            }\r
        });\r
\r
        dispatcher.subscribe(e ->\r
                System.out.printf("  [ACCOTAX LEDGER] Logged tuition payment of %.2f INR into Barrackpore Books.%n", e.getFeePaid())\r
        );\r
\r
        System.out.println(">>> Triggering New Admission Event Publication:");\r
        AdmissionEvent newStudent = new AdmissionEvent("Swadeep Paul", "Barrackpore", 12500.0);\r
        dispatcher.publish(newStudent);\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_007 NESTED, INNER & ANONYMOUS CLASSES 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 17: Event-Driven Engine Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_007 SUMMARY:\r
   - Member Inner Class: bound to outer instance ('outer.new Inner()').\r
   - Scope disambiguation: 'OuterClass.this.field'.\r
   - Static Nested Class: standalone helper ('new Outer.Static()').\r
   - Method-Local Class: scoped inside method, accesses effectively final vars.\r
   - Anonymous Class: unnamed inline class implementing interface or abstract class.\r
   - Modern Java 16+: Local Records for concise method-level immutable models.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"How do nested classes, static data models, and anonymous event listeners collaborate in enterprise callback architectures?",shortAnswer:"1. 'Static Nested Classes' model immutable event payloads (e.g. AdmissionEvent) with zero outer overhead. 2. 'Member Inner Classes' manage stateful publishing/subscription lifecycles bound to the engine. 3. 'Anonymous Classes & Lambdas' provide pluggable handler implementations on the fly.",explanation:"This architecture is the core foundation behind Spring ApplicationEvents and Java AWT/Swing.",hint:"Static nested classes model event data; inner classes manage dispatching; anonymous classes handle callbacks.",level:"Advanced",codeExample:"dispatcher.subscribe(new Listener() { public void onEvent(Event e) {} });"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Enterprise Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Enterprise Architecture: Designing an Event-Driven Callback Engine with Nested Classes"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize the complete nested class taxonomy: orchestrating static event data carriers, inner dispatchers, anonymous subscribers, and modern lambda callbacks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"EventDrivenNotificationEngineCapstoneDemo.java",highlightLines:[7,13,14,28,33,53,54,55,60,64]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Callback Engine FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 003_007 Topic 17: Event Engine Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic17_event_engine_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 003_007! You have mastered Member Inner Classes, OuterClass.this, Static Nested Builders, Method-Local classes, Anonymous callbacks, effectively final closures, and Java 16 Local Records! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));export{S as T,f as a,E as b};
