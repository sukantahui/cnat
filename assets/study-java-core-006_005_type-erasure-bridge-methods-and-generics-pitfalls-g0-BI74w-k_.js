import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 0: How Java Achieves Backward Compatibility: The Type Erasure Compiler Mechanism\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class TypeErasureFundamentalsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: TYPE ERASURE & BACKWARD COMPATIBILITY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = new ArrayList<>();\r
        List<Integer> rollNumbers = new ArrayList<>();\r
\r
        System.out.println(">>> 1. Comparing Runtime Classes of Parameterized Collections:");\r
        System.out.println("  studentNames Class : " + studentNames.getClass().getName());\r
        System.out.println("  rollNumbers Class  : " + rollNumbers.getClass().getName());\r
        System.out.println("  Are Runtime Classes Equal? : " + (studentNames.getClass() == rollNumbers.getClass()) + " (Both are raw java.util.ArrayList!)");\r
\r
        System.out.println("\\n>>> WHAT IS TYPE ERASURE?");\r
        System.out.println("  - Generics were introduced in Java 5 (2004).");\r
        System.out.println("  - To ensure 100% binary backward compatibility with pre-Java 5 legacy code, generics exist ONLY at compile time.");\r
        System.out.println("  - The javac compiler checks type safety, then ERASES all generic type arguments (<String>, <Integer>) from bytecode!");\r
        System.out.println("  - At runtime, the JVM has NO knowledge that 'studentNames' was parameterized with <String>!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 0: Type Erasure Mechanism\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TYPE ERASURE ESSENTIALS:\r
   - Compile-time type verification → runtime type erasure.\r
   - Preserves 100% backward compatibility with pre-Java 5 code.\r
   - At runtime, 'List<String>' and 'List<Integer>' are both raw 'ArrayList'.\r
   - JVM bytecode contains zero parameterized type variables.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does 'studentNames.getClass() == rollNumbers.getClass()' evaluate to true when one is 'List<String>' and the other is 'List<Integer>'?",shortAnswer:"Due to Java's 'Type Erasure' compiler mechanism. Generics are a compile-time construct designed for type-checking. During compilation, the compiler strips all generic type arguments from bytecode to ensure backward compatibility with legacy JVMs. At runtime, both instances are represented by the identical raw class 'java.util.ArrayList'.",explanation:"Core JVM architectural decision implemented in Java 5.",hint:"Generic types are erased at compile time; at runtime both instances are raw ArrayList.",level:"Beginner",codeExample:"new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass() // true"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Erasure"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"How Java Achieves Backward Compatibility: The Type Erasure Compiler Mechanism"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover JVM internals: analyzing how the Java compiler erases type variables during bytecode generation to guarantee 100% backward compatibility with legacy JVMs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"TypeErasureFundamentalsDemo.java",highlightLines:[7,10,16,17,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Type Erasure FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 006_005 Topic 0: Type Erasure Mechanism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic0_type_erasure_mechanism_note.txt"})}),e.jsx(a,{note:"Generics are a compile-time illusion! The compiler checks all your types to make sure there are no bugs, and then erases them completely so old JVMs can run the code without changes! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 1: Compilation Type Replacement: Unbounded (Object) vs Bounded (Upper Bound)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
// 1. Unbounded Generic Class:\r
class GenericBox<T> {\r
    private T item;\r
    public void set(T item) { this.item = item; }\r
    public T get() { return item; }\r
    // After Compilation: 'T' is replaced with 'java.lang.Object'!\r
}\r
\r
// 2. Bounded Generic Class:\r
class NumericBox<T extends Number> {\r
    private T value;\r
    public void set(T value) { this.value = value; }\r
    public T get() { return value; }\r
    // After Compilation: 'T' is replaced with its upper bound 'java.lang.Number'!\r
}\r
\r
public class TypeReplacementCompilationRulesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: COMPILATION TYPE REPLACEMENT RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW JAVAC REPLACES TYPE PARAMETERS IN BYTECODE:");\r
        System.out.println("  Case 1: Unbounded '<T>' is replaced with 'java.lang.Object'.");\r
        System.out.println("          'public void set(T item)' becomes 'public void set(Object item)' in bytecode.");\r
        System.out.println();\r
        System.out.println("  Case 2: Bounded '<T extends Number>' is replaced with 'java.lang.Number'.");\r
        System.out.println("          'public void set(T val)' becomes 'public void set(Number val)' in bytecode.");\r
        System.out.println();\r
        System.out.println("  Case 3: Multiple Bounds '<T extends Number & Comparable<T>>' is replaced with the FIRST bound ('Number').");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 1: Type Replacement Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TYPE REPLACEMENT RULES:\r
   - '<T>' → replaced with 'Object'.\r
   - '<T extends SuperType>' → replaced with 'SuperType'.\r
   - '<T extends Bound1 & Bound2>' → replaced with 'Bound1'.\r
   - Guarantees valid non-generic JVM bytecode.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"During type erasure, what type replaces 'T' in '<T>' vs '<T extends Comparable<T> & Serializable>' in compiled bytecode?",shortAnswer:"1. In unbounded '<T>', 'T' is replaced with 'java.lang.Object'. 2. In multiple bounds '<T extends Comparable<T> & Serializable>', 'T' is replaced with the FIRST bound in the list ('Comparable'). The compiler generates synthetic bridge casts if methods from subsequent interface bounds are accessed.",explanation:"Defined by JLS 4.6: Type Erasure rules.",hint:"Unbounded erases to Object; multiple bounds erases to the first bound in the list.",level:"Intermediate",codeExample:"class Multi<T extends Number & Serializable> // 'T' erases to 'Number'"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Type Replacement"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compilation Type Replacement: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Object"})," vs Upper Bounds"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace bytecode transformations: understanding how javac replaces type parameters with Object or their bounding supertypes during compilation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TypeReplacementCompilationRulesDemo.java",highlightLines:[7,10,11,16,17,26,27,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Type Replacement FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 006_005 Topic 1: Type Replacement Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic1_type_replacement_rules_note.txt"})}),e.jsx(a,{note:"If your generic parameter is unbounded like '<T>', the compiler replaces it with Object! If it is bounded like '<T extends Number>', the compiler replaces it with Number! That is how bytecode stays simple! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 2: Inserting Explicit Type Casts Automatically in Generated Bytecode\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class AutomaticBytecodeCastingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: AUTOMATIC BYTECODE CAST INSERTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> list = new ArrayList<>();\r
        list.add("Swadeep Paul (Barrackpore)");\r
\r
        // Developer writes clean code without manual casting:\r
        String name = list.get(0);\r
\r
        System.out.println(">>> 1. Retrieved String element: " + name);\r
\r
        System.out.println("\\n>>> WHAT THE COMPILER ACTUALLY GENERATES BEHIND THE SCENES:");\r
        System.out.println("  1. In pre-Java 5, developers wrote: 'String name = (String) list.get(0);'");\r
        System.out.println("  2. In modern Java, developers write: 'String name = list.get(0);'");\r
        System.out.println("  3. IN BYTECODE: The javac compiler automatically generates the 'checkcast java/lang/String' instruction!");\r
        System.out.println("  4. You write clean code; the compiler inserts guaranteed safe bytecode casts automatically.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 2: Automatic Bytecode Casting\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AUTOMATIC CAST INSERTION:\r
   - Developer writes: 'String s = list.get(0);'.\r
   - Bytecode generated: 'checkcast java/lang/String'.\r
   - Compiler guarantees cast validity before generation.\r
   - Provides clean syntax with zero manual boilerplate.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"If type erasure erases 'List<String>.get(0)' to return 'Object', how does 'String s = list.get(0);' compile without a manual cast?",shortAnswer:"The Java compiler automatically inserts a synthetic 'checkcast java/lang/String' bytecode instruction immediately after the 'invokevirtual List.get()' instruction. Because the compiler verified type safety during source compilation, this automated cast is guaranteed to succeed at runtime with zero risk of ClassCastException.",explanation:"Automatic cast insertion is the second half of the type erasure transformation.",hint:"The compiler automatically inserts a 'checkcast' instruction in bytecode after reading from erased Object collections.",level:"Intermediate",codeExample:"// Bytecode: invokevirtual List.get() → checkcast java/lang/String"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bytecode Casts"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Inserting Explicit Type Casts Automatically in Generated Bytecode"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Deconstruct compilation artifacts: analyzing how javac automatically inserts synthetic ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"checkcast"})," bytecode instructions to eliminate manual casting boilerplate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"AutomaticBytecodeCastingDemo.java",highlightLines:[7,10,16,17,20,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Bytecode Casts FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 006_005 Topic 2: Automatic Bytecode Casts",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic2_automatic_bytecode_casts_note.txt"})}),e.jsx(a,{note:"Before Java 5, developers had to write '(String) list.get(0)' on every single read! With generics, you don't write the cast, but the compiler quietly puts a 'checkcast' in the bytecode for you! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 3: Synthetic Bridge Methods: Preserving Polymorphism in Inherited Generics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.lang.reflect.Method;\r
\r
// Generic Base Node:\r
class BaseNode<T> {\r
    public void setData(T data) {\r
        System.out.println("  BaseNode.setData(Object)");\r
    }\r
}\r
\r
// Subclass binding 'T' to concrete 'String':\r
class StringNode extends BaseNode<String> {\r
    // Overridden method in source code:\r
    @Override\r
    public void setData(String data) {\r
        System.out.println("  StringNode.setData(String) -> Received: " + data);\r
    }\r
\r
    // THE COMPILER SYNTHESIZES A HIDDEN BRIDGE METHOD IN BYTECODE:\r
    // public void setData(Object data) {\r
    //     setData((String) data); // Bridges raw Object call to our String method!\r
    // }\r
}\r
\r
public class SyntheticBridgeMethodPolymorphismDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: SYNTHETIC BRIDGE METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StringNode stringNode = new StringNode();\r
        BaseNode rawRef = stringNode; // Polymorphic reference\r
\r
        System.out.println(">>> 1. Invoking setData via Polymorphic BaseNode Reference:");\r
        rawRef.setData("Swadeep Paul (Barrackpore)");\r
\r
        System.out.println("\\n>>> 2. Reflecting on StringNode Declared Methods to Find Bridge Method:");\r
        Method[] methods = StringNode.class.getDeclaredMethods();\r
        for (Method m : methods) {\r
            if (m.getName().equals("setData")) {\r
                System.out.printf("  Method: %-25s | Parameter: %-18s | Is Bridge? %b%n",\r
                        m.getName(), m.getParameterTypes()[0].getSimpleName(), m.isBridge());\r
            }\r
        }\r
\r
        System.out.println("\\n>>> WHY BRIDGE METHODS ARE MANDATORY:");\r
        System.out.println("  1. In BaseNode, type erasure erases 'setData(T)' to 'setData(Object)'.");\r
        System.out.println("  2. In StringNode, our method is 'setData(String)', which does NOT match 'setData(Object)' signature!");\r
        System.out.println("  3. To preserve method overriding and polymorphism, javac generates a synthetic 'setData(Object)' bridge method!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 3: Synthetic Bridge Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BRIDGE METHODS:\r
   - Generated automatically by javac compiler.\r
   - Preserves polymorphic overriding across generic inheritance.\r
   - Bridges erased parent 'method(Object)' to child 'method(ConcreteType)'.\r
   - Verified via reflection: 'method.isBridge() == true'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is a 'Synthetic Bridge Method' in Java Generics, and why does the compiler generate it?",shortAnswer:"When a class extends or implements a parameterized class/interface (e.g. 'class MyNode extends BaseNode<String>'), type erasure erases the parent method to 'setData(Object)', while the child defines 'setData(String)'. Without a bridge method, the child would overload instead of override the parent method. The javac compiler generates a hidden synthetic 'bridge method' ('setData(Object)') that delegates to 'setData(String)', preserving runtime polymorphism.",explanation:"Inspectable at runtime via 'Method.isBridge()'.",hint:"A synthetic method generated by javac to bridge erased Object signatures and preserve polymorphism.",level:"Advanced",codeExample:"for (Method m : clazz.getDeclaredMethods()) if (m.isBridge()) { ... }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Bridge Methods"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Synthetic Bridge Methods: Preserving Polymorphism in Inherited Generics"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Inspect compiler-generated artifacts: discovering how javac creates synthetic ",e.jsx("code",{className:"text-purple-300 font-mono",children:"bridge methods"})," to preserve polymorphic method overriding across generic inheritance."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"SyntheticBridgeMethodPolymorphismDemo.java",highlightLines:[7,10,16,17,36,37,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Bridge Methods FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 006_005 Topic 3: Synthetic Bridge Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic3_synthetic_bridge_methods_note.txt"})}),e.jsx(a,{note:"Bridge methods are invisible helpers created by Java! When you override a generic method with a concrete class like String, Java generates a hidden 'setData(Object)' method that forwards calls to your 'setData(String)' method! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 4: Inspecting Bytecode with 'javap -c -v': Observing Erased Types & Bridge Flags\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
public class JavapBytecodeDisassemblyDemo {\r
\r
    public static class ExampleHolder<T extends CharSequence> {\r
        private T value;\r
        public void setValue(T val) { this.value = val; }\r
        public T getValue() { return value; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: BYTECODE DISASSEMBLY VIA javap - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW TO DISASSEMBLE & VERIFY TYPE ERASURE USING JAVAP:");\r
        System.out.println("  Command: 'javap -c -v ExampleHolder.class'");\r
        System.out.println();\r
        System.out.println(">>> TYPICAL BYTECODE OUTPUT GENERATED BY JAVAC:");\r
        System.out.println("  public void setValue(java.lang.CharSequence);");\r
        System.out.println("    descriptor: (Ljava/lang/CharSequence;)V");\r
        System.out.println("    flags: (0x0001) ACC_PUBLIC");\r
        System.out.println("    Code:");\r
        System.out.println("       0: aload_0");\r
        System.out.println("       1: aload_1");\r
        System.out.println("       2: putfield      #7 // Field value:Ljava/lang/CharSequence;");\r
        System.out.println("       5: return");\r
        System.out.println();\r
        System.out.println(">>> OBSERVATIONS:");\r
        System.out.println("  1. 'T' was completely erased to 'java.lang.CharSequence' in field and method descriptors.");\r
        System.out.println("  2. Bridge methods will show flag: 'ACC_BRIDGE, ACC_SYNTHETIC'.");\r
        System.out.println("  3. Signature attribute preserves generic metadata for IDE reflection!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 4: Javap Bytecode Disassembly\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVAP COMMAND TOOLS:\r
   - 'javap -c -v MyClass.class'.\r
   - Reveals erased field descriptors (Ljava/lang/Object;).\r
   - Identifies 'checkcast' instructions.\r
   - Shows 'ACC_BRIDGE' and 'ACC_SYNTHETIC' method flags.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"What flags are attached to a synthetic bridge method in Java bytecode when inspected with 'javap -v'?",shortAnswer:"In the disassembled classfile header generated by 'javap -v', a bridge method is tagged with two specific access flags: 'ACC_BRIDGE' (marking it as an artificial method generated for generic overriding) and 'ACC_SYNTHETIC' (marking that it was generated automatically by the compiler and not written by the developer).",explanation:"Standard JVM classfile format specification (JVMS 4.7.15).",hint:"Tagged with 'ACC_BRIDGE' and 'ACC_SYNTHETIC' flags in the classfile constant pool.",level:"Advanced",codeExample:"flags: (0x1041) ACC_PUBLIC, ACC_BRIDGE, ACC_SYNTHETIC"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Bytecode Disassembly"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inspecting Bytecode with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"javap -c -v"}),": Observing Erased Types & Bridge Flags"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Disassemble compiled classes: using JDK's ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"javap"})," utility to observe erased type descriptors, checkcast instructions, and synthetic bridge method flags."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"JavapBytecodeDisassemblyDemo.java",highlightLines:[7,10,11,20,21,25,26,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Javap FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:j,title:"Module 006_005 Topic 4: Javap Bytecode Disassembly",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic4_javap_bytecode_disassembly_note.txt"})}),e.jsx(a,{note:"You can verify type erasure with your own eyes by running 'javap -c MyClass.class' in your terminal! You will see that all your <T> types turned into Object or CharSequence in the actual bytecode! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{w as T,B as a,I as b,D as c,O as d};
