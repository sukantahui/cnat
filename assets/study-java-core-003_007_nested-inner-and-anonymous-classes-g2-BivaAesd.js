import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as s,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 10: Anonymous Classes in Callbacks, Event Listeners & Legacy Multithreading\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.Comparator;\r
import java.util.List;\r
\r
public class AnonymousCallbacksAndListenersDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: ANONYMOUS CALLBACKS & THREADING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Legacy Multithreading using Anonymous Runnable:\r
        Thread backgroundWorker = new Thread(new Runnable() {\r
            @Override\r
            public void run() {\r
                System.out.println("  [ASYNC THREAD] Generating Barrackpore attendance ledger in background...");\r
            }\r
        });\r
        backgroundWorker.start();\r
        backgroundWorker.join();\r
\r
        // 2. Custom Sorting with Anonymous Comparator:\r
        List<String> trainees = new ArrayList<>();\r
        trainees.add("Swadeep Paul (Barrackpore)");\r
        trainees.add("Tuhina Das (Naihati)");\r
        trainees.add("Abhronila Das (Shyamnagar)");\r
        trainees.add("Debangshu Mukherjee (Ichapur)");\r
\r
        // Anonymous Comparator sorting by name length:\r
        Collections.sort(trainees, new Comparator<String>() {\r
            @Override\r
            public int compare(String s1, String s2) {\r
                return Integer.compare(s1.length(), s2.length());\r
            }\r
        });\r
\r
        System.out.println("\\n>>> 2. Trainees Sorted by Length via Anonymous Comparator:");\r
        for (String trainee : trainees) {\r
            System.out.println("  - " + trainee);\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 10: Anonymous Callbacks & Listeners\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMMON PATTERNS:\r
   - 'new Thread(new Runnable() { public void run() {...} }).start()'\r
   - 'Collections.sort(list, new Comparator<T>() {...})'\r
   - GUI Event handling (ActionListeners, MouseListeners).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Where were Anonymous Inner Classes predominantly used prior to Java 8?",shortAnswer:"1. GUI event listeners (e.g. Swing 'button.addActionListener(new ActionListener() { ... })'). 2. Multithreading ('new Thread(new Runnable() { ... }).start()'). 3. Collections sorting ('Collections.sort(list, new Comparator<T>() { ... })').",explanation:"Many single-abstract-method (SAM) use cases were superseded by Java 8 lambdas.",hint:"GUI event handlers, Thread Runnables, and Comparator sorting callbacks.",level:"Beginner",codeExample:"button.addActionListener(new ActionListener() { public void actionPerformed(ActionEvent e) {} });"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Callbacks & Threads"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Anonymous Classes in Event Listeners, Callbacks & Legacy Multithreading"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build interactive pipelines: dispatching asynchronous background threads with ",e.jsxs("code",{className:"text-emerald-300 font-mono",children:["new Runnable() ","{ ... }"]})," and custom sorting with anonymous ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Comparator"})," instances."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:r,title:"AnonymousCallbacksAndListenersDemo.java",highlightLines:[7,19,20,21,34,35,36,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Callbacks FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:o,title:"Module 003_007 Topic 10: Anonymous Callbacks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic10_anonymous_callbacks_note.txt"})}),e.jsx(a,{note:"Understanding anonymous classes is vital for reading legacy enterprise codebases like Spring 3/4 or Android apps before Java 8 lambdas became prevalent! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 11: Effectively Final Rule (Java 8+): Variable Capture in Inner & Anonymous Closures\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
interface DiscountPolicy {\r
    double applyDiscount(double price);\r
}\r
\r
public class EffectivelyFinalClosureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: EFFECTIVELY FINAL VARIABLE CAPTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. In Java 7: local variables captured by inner classes HAD to be explicitly declared 'final':\r
        final double flatDiscount = 500.0;\r
\r
        // 2. In Java 8+: 'final' keyword is optional if the variable is EFFECTIVELY FINAL (never reassigned):\r
        double festivalBonusDiscount = 250.0; // Effectively final!\r
\r
        DiscountPolicy diwaliPolicy = new DiscountPolicy() {\r
            @Override\r
            public double applyDiscount(double price) {\r
                // Capturing flatDiscount and festivalBonusDiscount into closure:\r
                return price - flatDiscount - festivalBonusDiscount;\r
            }\r
        };\r
\r
        // IF WE REASSIGN festivalBonusDiscount LATER:\r
        // festivalBonusDiscount = 300.0;\r
        // COMPILE ERROR: "Local variable referenced from an inner class must be final or effectively final"!\r
\r
        double originalFee = 5000.0;\r
        double discountedFee = diwaliPolicy.applyDiscount(originalFee);\r
\r
        System.out.println(">>> 1. Fee Calculation with Captured Closure Variables:");\r
        System.out.println("  Original Admission Fee: " + originalFee + " INR");\r
        System.out.println("  Flat Discount (final) : " + flatDiscount + " INR");\r
        System.out.println("  Festival (Eff. Final) : " + festivalBonusDiscount + " INR");\r
        System.out.println("  Final Payable Fee     : " + discountedFee + " INR");\r
\r
        System.out.println("\\n>>> WHY THE RULE EXISTS:");\r
        System.out.println("  When an inner class captures a local variable, it makes a PRIVATE COPY on the heap.");\r
        System.out.println("  If the variable were mutable, the copy and the stack variable would fall out of sync!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 11: Effectively Final Rule\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EFFECTIVELY FINAL RULES:\r
   - Initialized once and never reassigned.\r
   - 'final' keyword is optional since Java 8.\r
   - Inner classes capture a heap-allocated copy.\r
   - Mutating the variable causes a compile-time error.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is an 'Effectively Final' variable in Java (introduced in Java 8) and why must captured variables be effectively final?",shortAnswer:"A variable is 'effectively final' if its value is never modified after initialization, even if the 'final' keyword is omitted. Captured variables must be effectively final because the JVM creates a copy of the primitive/reference inside the inner class on the heap; allowing mutations would create synchronization discrepancies between stack frames and the heap.",explanation:"Applies equally to Anonymous Inner Classes, Method-Local classes, and Java 8 Lambdas.",hint:"A variable that is never reassigned; copies are passed to the inner class on heap.",level:"Intermediate",codeExample:"int x = 10; Runnable r = () → System.out.println(x); // x is effectively final"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Closure Mechanics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-amber-400 font-mono",children:"Effectively Final"})," Variable Rule (Java 8+) for Inner Class Closures"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand closure variable capture in the JVM: tracing why local variables must never be reassigned after capture and how Java 8 eliminated mandatory ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"final"})," keyword boilerplate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"EffectivelyFinalClosureDemo.java",highlightLines:[7,18,21,23,24,25,26,27,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Effectively Final FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:d,title:"Module 003_007 Topic 11: Effectively Final Rule",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic11_effectively_final_note.txt"})}),e.jsx(a,{note:"If a method finishes execution, its stack frame is destroyed! But the inner class may live on in another thread. That is why Java copies the effectively final variable into the inner class heap object! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 12: Bytecode Analysis: How javac Compiles Inner Classes (Outer$Inner.class, Outer$1.class)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class BytecodeCompilationStructureDemo {\r
\r
    // 1. Compiled to: BytecodeCompilationStructureDemo$NamedInner.class\r
    public class NamedInner {\r
        public void test() {}\r
    }\r
\r
    // 2. Compiled to: BytecodeCompilationStructureDemo$StaticHelper.class\r
    public static class StaticHelper {\r
        public void test() {}\r
    }\r
\r
    public void runDemo() {\r
        // 3. Compiled to: BytecodeCompilationStructureDemo$1MethodLocal.class\r
        class MethodLocal {\r
            public void test() {}\r
        }\r
        new MethodLocal().test();\r
\r
        // 4. Compiled to: BytecodeCompilationStructureDemo$1.class\r
        Runnable r1 = new Runnable() {\r
            @Override\r
            public void run() {}\r
        };\r
\r
        // 5. Compiled to: BytecodeCompilationStructureDemo$2.class\r
        Runnable r2 = new Runnable() {\r
            @Override\r
            public void run() {}\r
        };\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: BYTECODE COMPILATION STRUCTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> How 'javac' Generates .class Files on Disk for Nested Classes:");\r
        System.out.println("  1. BytecodeCompilationStructureDemo.class               (Outer Class)");\r
        System.out.println("  2. BytecodeCompilationStructureDemo$NamedInner.class       (Member Inner)");\r
        System.out.println("  3. BytecodeCompilationStructureDemo$StaticHelper.class     (Static Nested)");\r
        System.out.println("  4. BytecodeCompilationStructureDemo$1MethodLocal.class     (Method Local)");\r
        System.out.println("  5. BytecodeCompilationStructureDemo$1.class                (1st Anonymous Class)");\r
        System.out.println("  6. BytecodeCompilationStructureDemo$2.class                (2nd Anonymous Class)");\r
\r
        System.out.println("\\n>>> KEY INSIGHT: The JVM itself has NO concept of inner classes!");\r
        System.out.println("  The Java compiler flattens all nested classes into top-level classes using '$' separators!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 12: Bytecode Analysis & Class Files\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BYTECODE FILE NAMING:\r
   - 'Outer$Inner.class'         : Member inner / Static nested.\r
   - 'Outer$1Local.class'        : Method-local inner class.\r
   - 'Outer$1.class'             : First anonymous inner class.\r
   - 'Outer$2.class'             : Second anonymous inner class.\r
   - JVM sees all classes as separate top-level classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Does the Java Virtual Machine (JVM) natively support nested or inner classes in bytecode?",shortAnswer:"NO. The JVM bytecode specification only recognizes top-level classes. The 'javac' compiler transforms and flattens every nested, inner, and anonymous class into a separate, distinct top-level '.class' file using the dollar sign '$' naming convention (e.g. 'Outer$Inner.class' and 'Outer$1.class').",explanation:"Synthetic package-private constructors are generated by javac to bridge private access.",hint:"JVM has no concept of inner classes; javac flattens them into Outer$Inner.class files.",level:"Intermediate",codeExample:"// javac generates: Outer.class, Outer$Inner.class, Outer$1.class"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Bytecode Analysis: How ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"javac"})," Compiles Inner Classes (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Outer$1.class"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Look under the hood of the Java compiler: understanding synthetic class generation, dollar sign file naming conventions, and how the JVM flattens nested hierarchies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"BytecodeCompilationStructureDemo.java",highlightLines:[7,10,15,20,26,32,43,44,45,46,47,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Bytecode Analysis FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:y,title:"Module 003_007 Topic 12: Bytecode Analysis",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic12_bytecode_analysis_note.txt"})}),e.jsx(a,{note:"If you open your bin/ or target/ folder after compiling, you will see many files with '$' in their names! Every anonymous class gets its own numbered .class file like Outer$1.class! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 13: Inner Classes and Memory Leaks: Hidden Outer References in Event Listeners\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class InnerClassMemoryLeakDemo {\r
\r
    // Simulating a long-lived global event listener registry:\r
    public static final List<Runnable> GLOBAL_EVENT_LISTENERS = new ArrayList<>();\r
\r
    // A heavy Outer Class representing an entire Academy UI Window with large byte buffers:\r
    public static class HeavyUiWindow {\r
        private byte[] largeImageData = new byte[10 * 1024 * 1024]; // 10 MB payload!\r
        private String windowTitle = "Barrackpore Student Dashboard";\r
\r
        public void registerLeakingListener() {\r
            // BAD PRACTICE: Non-static anonymous inner class holds implicit hidden reference to HeavyUiWindow!\r
            GLOBAL_EVENT_LISTENERS.add(new Runnable() {\r
                @Override\r
                public void run() {\r
                    System.out.println("  Event fired for: " + windowTitle);\r
                }\r
            });\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: INNER CLASS MEMORY LEAK DIAGNOSIS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating HeavyUiWindow and Registering Listener:");\r
        HeavyUiWindow window = new HeavyUiWindow();\r
        window.registerLeakingListener();\r
\r
        // Nullifying local reference to HeavyUiWindow:\r
        window = null;\r
        System.gc(); // Requesting garbage collection\r
\r
        System.out.println("\\n>>> 2. Memory Leak Analysis:");\r
        System.out.println("  Even though 'window = null', the 10 MB HeavyUiWindow CANNOT be garbage collected!");\r
        System.out.println("  Because GLOBAL_EVENT_LISTENERS holds the Runnable, which holds a hidden 'this$0' reference to HeavyUiWindow!");\r
        System.out.println("\\n>>> REMEDY: Use static nested classes or WeakReference in event listeners!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 13: Memory Leaks in Inner Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY LEAK MECHANISM:\r
   - Inner class holds hidden reference ('this$0') to Outer instance.\r
   - If Inner is registered in a static/global list, Outer CANNOT be GC'd.\r
   - Causes OutOfMemoryError in Android Activities & Swing UI.\r
   - Solution: Use 'static class' or 'WeakReference'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why do non-static member inner classes and anonymous classes frequently cause OutOfMemoryError memory leaks in Android or GUI systems?",shortAnswer:"Because non-static inner classes hold a hidden reference ('this$0') to their outer enclosing object (e.g. an Activity or Frame). If the inner class is registered with a long-lived service (like an EventBus or ThreadPool), the entire heavy outer object is prevented from being garbage-collected even after its lifecycle has ended.",explanation:"Remedy: Use 'static nested classes' and pass a 'WeakReference' to the outer object.",hint:"The hidden outer reference prevents the garbage collector from reclaiming the enclosing instance.",level:"Advanced",codeExample:"static class SafeListener implements Runnable { ... } // Static prevents memory leaks"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Memory Leak Pitfall"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Inner Classes & Memory Leaks: Hidden Outer References in Event Listeners"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Diagnose severe garbage collection traps in GUI and mobile apps: tracing how long-lived listeners retain heavy outer instances via compiler-generated ",e.jsx("code",{className:"text-rose-300 font-mono",children:"this$0"})," pointers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:x,title:"InnerClassMemoryLeakDemo.java",highlightLines:[7,13,16,17,20,21,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Memory Leaks FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:g,title:"Module 003_007 Topic 13: Inner Class Memory Leaks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic13_inner_memory_leak_note.txt"})}),e.jsx(a,{note:"This is why Android developers used to get Activity memory leaks all the time with Handlers and AsyncTasks! Making the inner class 'static' completely breaks the retention link! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 14: Comparing Anonymous Inner Classes vs Java 8 Lambdas (Architecture & 'this' Scope)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class AnonymousVsLambdaComparisonDemo {\r
\r
    private String scopeOrigin = "Enclosing Outer Class Scope";\r
\r
    public void testScopes() {\r
\r
        // 1. Anonymous Inner Class ('this' refers to the ANONYMOUS CLASS INSTANCE itself):\r
        Runnable anonRunnable = new Runnable() {\r
            private String scopeOrigin = "Anonymous Class Scope";\r
\r
            @Override\r
            public void run() {\r
                System.out.println("  1. Anonymous Class 'this': " + this.scopeOrigin);\r
                System.out.println("     Outer Scope Reference : " + AnonymousVsLambdaComparisonDemo.this.scopeOrigin);\r
            }\r
        };\r
        anonRunnable.run();\r
\r
        // 2. Java 8 Lambda Expression ('this' refers to the ENCLOSING CLASS INSTANCE - Lexical Scoping):\r
        Runnable lambdaRunnable = () -> {\r
            // In a lambda, 'this' refers directly to the enclosing outer object!\r
            System.out.println("  2. Lambda Expression 'this': " + this.scopeOrigin);\r
        };\r
        lambdaRunnable.run();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: ANONYMOUS CLASSES vs JAVA 8 LAMBDAS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 Key Architectural Differences:");\r
        System.out.println("  1. 'this' Scope: In anonymous classes, 'this' is the inner object; in lambdas, 'this' is lexical (outer object).");\r
        System.out.println("  2. Class Generation: Anonymous creates 'Outer$1.class'; Lambda uses 'invokedynamic' (no .class file).");\r
        System.out.println("  3. Target Types: Anonymous can extend classes and multi-method interfaces; Lambda works ONLY with Functional Interfaces (SAM).");\r
\r
        System.out.println("\\n>>> Executing Scope Comparison Demo:");\r
        new AnonymousVsLambdaComparisonDemo().testScopes();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 14: Anonymous Classes vs Lambdas\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANONYMOUS vs LAMBDA COMPARISON:\r
   - Scope of 'this': Inner instance vs Enclosing outer instance (lexical).\r
   - Bytecode: Generates 'Outer$1.class' vs 'invokedynamic' instruction.\r
   - Interface: Multiple methods/abstract class vs Single Abstract Method (SAM).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What is the fundamental difference in how 'this' keyword behaves in an Anonymous Inner Class versus a Java 8 Lambda expression?",shortAnswer:"In an Anonymous Inner Class, 'this' refers to the anonymous inner class instance itself. In a Lambda expression, 'this' is lexically scoped and refers directly to the enclosing outer class instance where the lambda was defined.",explanation:"Also, lambdas are compiled via invokedynamic without creating extra .class files on disk.",hint:"Anonymous 'this' refers to inner instance; lambda 'this' refers to outer enclosing instance.",level:"Intermediate",codeExample:"// In Lambda: this.field accesses enclosing class instance variable directly"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Comparing Anonymous Inner Classes vs Java 8 Lambdas: Architecture & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"this"})," Scope"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand the modern functional shift: contrasting object-level ",e.jsx("code",{className:"text-amber-300 font-mono",children:"this"})," bindings, lexical scoping, and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"invokedynamic"})," bytecode generation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"AnonymousVsLambdaComparisonDemo.java",highlightLines:[7,13,14,18,19,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Anonymous vs Lambdas FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:A,title:"Module 003_007 Topic 14: Anonymous vs Lambdas",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic14_anonymous_vs_lambdas_note.txt"})}),e.jsx(a,{note:"Remember in technical interviews: A lambda is NOT just syntactic sugar for an anonymous class! Lambdas use invokedynamic, create no extra class files, and have lexical 'this' scoping! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{I as T,E as a,T as b,L as c,O as d};
