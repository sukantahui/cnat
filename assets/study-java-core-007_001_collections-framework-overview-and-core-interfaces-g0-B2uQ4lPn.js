import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 0: Why Arrays are Insufficient: Fixed Capacity, Manual Shifts & Inflexibility\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Arrays;\r
import java.util.List;\r
\r
public class ArraysVsCollectionsComparisonDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY ARRAYS ARE INSUFFICIENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. ARRAY LIMITATIONS (Fixed Capacity, Manual Insertion Logic):\r
        String[] studentArray = new String[2]; // Fixed size 2\r
        studentArray[0] = "Swadeep Paul";\r
        studentArray[1] = "Tuhina Das";\r
\r
        // To add a 3rd student, we must manually allocate a new bigger array and copy elements:\r
        String[] expandedArray = new String[studentArray.length + 1];\r
        System.arraycopy(studentArray, 0, expandedArray, 0, studentArray.length);\r
        expandedArray[2] = "Abhronila Das";\r
\r
        System.out.println(">>> 1. Primitive Array (Requires Manual Resizing):");\r
        System.out.println("  " + Arrays.toString(expandedArray));\r
\r
        // 2. JAVA COLLECTIONS FRAMEWORK (Dynamic Auto-Resizing & High-Level APIs):\r
        List<String> studentList = new ArrayList<>();\r
        studentList.add("Swadeep Paul");\r
        studentList.add("Tuhina Das");\r
        studentList.add("Abhronila Das"); // Auto-resizes seamlessly!\r
        studentList.remove("Tuhina Das"); // In-place deletion without manual shifts!\r
\r
        System.out.println("\\n>>> 2. JCF Dynamic Collection (Zero Boilerplate):");\r
        System.out.println("  " + studentList);\r
\r
        System.out.println("\\n>>> THE 4 CRITICAL DEFICIENCIES OF ARRAYS:");\r
        System.out.println("  1. Fixed Size: Cannot grow or shrink dynamically once created in memory.");\r
        System.out.println("  2. Manual Shifts: Deleting element at index 0 requires manually shifting all elements left.");\r
        System.out.println("  3. Lack of Data Structure Models: Arrays cannot enforce uniqueness (Sets) or key-value lookup (Maps).");\r
        System.out.println("  4. Generics Incompatibility: Arrays are covariant and clash with generic type safety.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 0: Why Arrays are Insufficient\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYS VS COLLECTIONS:\r
   - Arrays: Fixed size, manual arraycopy, lacks Set/Map semantics.\r
   - Collections: Dynamic auto-growth, O(1) searches, rich APIs.\r
   - Solves array covariance issues via generic type safety.\r
   - Standard backbone of modern Java applications.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the primary architectural reasons that make raw Java arrays insufficient for complex enterprise application development?",shortAnswer:"1. 'Fixed Capacity': Arrays cannot grow or shrink dynamically after heap allocation. 2. 'No High-Level APIs': Inserting or deleting elements requires manual array reallocation and 'System.arraycopy' shifts. 3. 'Single Dimensional Semantics': Arrays cannot model hash-based uniqueness (Sets), priority heaps (Queues), or key-value indexing (Maps). 4. 'Array Covariance Flaws': Array runtime typing clashes with compile-time generic invariance.",explanation:"Led Sun Microsystems to introduce the Java Collections Framework (JCF) in Java 1.2.",hint:"Fixed size, manual resizing/shifting, lack of Set/Map abstractions, and array covariance issues.",level:"Beginner",codeExample:'List<String> list = new ArrayList<>(); list.add("Swadeep"); // Dynamic resizing'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JCF Motivation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Arrays are Insufficient for Modern Software: Fixed Capacity & Inflexibility"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why arrays fell short: examining fixed capacity constraints, manual element shifting overhead, and the architectural motivation behind the Java Collections Framework."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ArraysVsCollectionsComparisonDemo.java",highlightLines:[7,10,16,17,21,22,23,29,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Arrays vs Collections FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 007_001 Topic 0: Why Arrays are Insufficient",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic0_why_arrays_insufficient_note.txt"})}),e.jsx(a,{note:"Welcome to Segment 7: Java Collections Framework! Arrays were fine in the 1990s, but modern enterprise software needs dynamic resizing, hash lookup, uniqueness checks, and FIFO queues! JCF gives you all of this ready out of the box! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 1: Introduction to Java Collections Framework (JCF) Architecture in java.util\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class JcfArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JAVA COLLECTIONS FRAMEWORK ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 CORE COMPONENTS OF JAVA COLLECTIONS FRAMEWORK:");\r
        System.out.println("  1. Interfaces   : Abstract data types defining contracts (Collection, List, Set, Queue, Map).");\r
        System.out.println("  2. Implementations: Concrete data structure engines (ArrayList, HashSet, PriorityQueue, HashMap).");\r
        System.out.println("  3. Algorithms   : High-performance polymorphic utilities (Collections.sort(), binarySearch(), shuffle()).");\r
\r
        System.out.println("\\n>>> JCF HIERARCHY TREE IN java.util:");\r
        System.out.println("  java.lang.Iterable<T>");\r
        System.out.println("    └── java.util.Collection<E>");\r
        System.out.println("          ├── java.util.List<E>   (ArrayList, LinkedList, Vector)");\r
        System.out.println("          ├── java.util.Set<E>    (HashSet, LinkedHashSet, TreeSet)");\r
        System.out.println("          └── java.util.Queue<E>  (PriorityQueue, ArrayDeque, BlockingQueue)");\r
        System.out.println();\r
        System.out.println("  java.util.Map<K, V> (SEPARATE HIERARCHY!)");\r
        System.out.println("    ├── HashMap, LinkedHashMap, TreeMap");\r
        System.out.println("    └── ConcurrentHashMap");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 1: JCF Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JCF ARCHITECTURE:\r
   - 3 Pillars: Interfaces, Implementations, Algorithms.\r
   - Root: 'Iterable<T>' → 'Collection<E>' → List, Set, Queue.\r
   - 'Map<K, V>' is in an independent hierarchy.\r
   - All classes reside in 'java.util' (and 'java.util.concurrent').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why does the 'java.util.Map' interface NOT inherit from the root 'java.util.Collection' interface in Java?",shortAnswer:"Because their data models are fundamentally incompatible. 'Collection<E>' represents a collection of individual single elements (1-dimensional sequence or set). 'Map<K, V>' represents key-value pairs (2-dimensional mapping where keys are unique). Core Collection methods like 'add(E)' make no sense for a Map, which requires 'put(K, V)'.",explanation:"Classic architectural interview question on JCF design.",hint:"Collection models single elements (add(E)), while Map models key-value pairs (put(K, V)).",level:"Intermediate",codeExample:"// Collection<E> (1 element) vs Map<K, V> (key-value pair mapping)"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Architecture Tree"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to Java Collections Framework (JCF) Architecture in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master JCF taxonomy: exploring the 3 pillars of collections architecture (Interfaces, Implementations, Algorithms) and understanding why Map sits in an independent hierarchy."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"JcfArchitectureOverviewDemo.java",highlightLines:[7,10,13,14,15,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JCF Architecture FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_001 Topic 1: JCF Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic1_jcf_architecture_note.txt"})}),e.jsx(a,{note:"A top interview question: 'Is Map a Collection in Java?' The answer is NO! Collection handles single elements, while Map handles key-value pairs! Map is part of the Collections Framework, but does NOT inherit from java.util.Collection! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 2: The Root Interface: java.lang.Iterable<T> & forEach() Default Method\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Iterator;\r
import java.util.List;\r
\r
public class IterableInterfaceAndForEachDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: java.lang.Iterable<T> & forEach() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> branches = List.of("Barrackpore Central", "Naihati Center", "Shyamnagar Hub");\r
\r
        // 1. ITERATION STYLE 1: Enhanced For-Each Loop (Syntactic sugar for Iterable.iterator()):\r
        System.out.println(">>> 1. Enhanced For-Each Loop (Requires Iterable<T>):");\r
        for (String branch : branches) {\r
            System.out.println("  Branch: " + branch);\r
        }\r
\r
        // 2. ITERATION STYLE 2: Explicit Iterator Traversal:\r
        System.out.println("\\n>>> 2. Explicit Iterator Traversal (iterator()):");\r
        Iterator<String> iterator = branches.iterator();\r
        while (iterator.hasNext()) {\r
            System.out.println("  Iterator Next: " + iterator.next());\r
        }\r
\r
        // 3. ITERATION STYLE 3: Functional forEach() (Java 8 Default Method on Iterable):\r
        System.out.println("\\n>>> 3. Functional forEach() with Method Reference:");\r
        branches.forEach(b -> System.out.println("  Lambda Action: " + b));\r
\r
        System.out.println("\\n>>> THE CONTRACT OF java.lang.Iterable<T>:");\r
        System.out.println("  1. 'Iterator<T> iterator()' : Mandatory method returning an active iterator cursor.");\r
        System.out.println("  2. Enhanced For Loop       : Any custom class implementing Iterable<T> can be used in 'for (T item : myObject)'!");\r
        System.out.println("  3. 'default void forEach(Consumer<? super T> action)' : Integrated functional iteration.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 2: java.lang.Iterable Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ITERABLE ROOT CONTRACT:\r
   - Resides in 'java.lang' package.\r
   - Superinterface of 'java.util.Collection'.\r
   - Unlocks enhanced for-each loop: 'for (T x : collection)'.\r
   - 'default void forEach(Consumer<? super T> action)' since Java 8.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What capability does implementing 'java.lang.Iterable<T>' grant to a custom Java class?",shortAnswer:"Implementing 'java.lang.Iterable<T>' allows instances of your custom class to be used as the target of the enhanced for-each loop ('for (T item : myCustomClass)'). It requires overriding 'public Iterator<T> iterator()' and automatically inherits the functional 'forEach(Consumer)' default method introduced in Java 8.",explanation:"The root gateway to all collection iteration in the Java language.",hint:"Enables using instances directly in enhanced for-each loops and grants the forEach() method.",level:"Beginner",codeExample:"public class CustomBatch implements Iterable<Student> { public Iterator<Student> iterator() { ... } }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Root Interface"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Root Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Iterable<T>"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"forEach()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master collection iteration roots: understanding how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Iterable<T>"})," powers enhanced for-each loops, iterator cursors, and Java 8 functional consumers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"IterableInterfaceAndForEachDemo.java",highlightLines:[7,10,18,19,20,25,26,27,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Iterable FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_001 Topic 2: java.lang.Iterable",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic2_iterable_interface_note.txt"})}),e.jsx(a,{note:"Any time you write 'for (String s : list)', Java is quietly calling 'list.iterator()' behind the scenes! By implementing 'Iterable<T>', you can make your own custom classes work in for-each loops too! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 3: The Core Collection Interface: java.util.Collection<E> Contract\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collection;\r
import java.util.HashSet;\r
\r
public class CoreCollectionInterfaceContractDemo {\r
\r
    // Polymorphic method operating on the universal 'Collection<E>' interface:\r
    public static <E> void displayCollectionStats(String label, Collection<E> collection) {\r
        System.out.println(">>> Collection: " + label);\r
        System.out.println("  Concrete Type : " + collection.getClass().getSimpleName());\r
        System.out.println("  Size (count)  : " + collection.size());\r
        System.out.println("  Is Empty?     : " + collection.isEmpty());\r
        System.out.println("  Elements      : " + collection);\r
        System.out.println("  ---------------------------------------------");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.util.Collection<E> CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Collection<String> listCollection = new ArrayList<>();\r
        listCollection.add("Swadeep Paul (Barrackpore)");\r
        listCollection.add("Tuhina Das (Naihati)");\r
        listCollection.add("Swadeep Paul (Barrackpore)"); // List permits duplicate!\r
\r
        Collection<String> setCollection = new HashSet<>(listCollection); // Set deduplicates!\r
\r
        displayCollectionStats("ArrayList as Collection", listCollection);\r
        displayCollectionStats("HashSet as Collection", setCollection);\r
\r
        System.out.println("\\n>>> WHY CODE TO THE 'Collection<E>' INTERFACE?");\r
        System.out.println("  1. High Reusability: Methods accepting 'Collection<E>' work on Lists, Sets, and Queues interchangeably.");\r
        System.out.println("  2. Loose Coupling: Callers can change concrete implementations (e.g. ArrayList -> TreeSet) without breaking downstream code.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 3: java.util.Collection Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COLLECTION INTERFACE CONTRACT:\r
   - Root of List, Set, and Queue hierarchies.\r
   - Extends 'Iterable<E>'.\r
   - Common API: size(), isEmpty(), contains(), add(), remove().\r
   - Principle: Program to 'Collection<E>' for maximum polymorphism.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why should utility methods accept 'Collection<E>' rather than specific concrete types like 'ArrayList<E>'?",shortAnswer:"Following the OOP principle 'Program to an interface, not an implementation'. Accepting 'Collection<E>' allows the method to operate polymorphically on ANY collection type (ArrayList, LinkedList, HashSet, TreeSet, PriorityQueue) without requiring overloaded methods or restrictive type constraints.",explanation:"Standard design pattern found throughout Java libraries and Spring Framework.",hint:"Enables polymorphic interoperability across Lists, Sets, and Queues without tight coupling.",level:"Beginner",codeExample:"public static <E> void print(Collection<E> c) { ... } // Accepts Lists, Sets, Queues"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Collection Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Core Collection Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Collection<E>"})," Contract"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply loose coupling principles: programming to the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.Collection"})," interface to build generic utilities that operate seamlessly across Lists, Sets, and Queues."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"CoreCollectionInterfaceContractDemo.java",highlightLines:[7,10,13,14,15,27,28,32,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collection Interface FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 007_001 Topic 3: java.util.Collection Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic3_collection_interface_note.txt"})}),e.jsx(a,{note:"Always program to the interface! If you write 'void print(Collection<String> c)', your method can print an ArrayList today and a HashSet tomorrow without changing a single line of code! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 4: Fundamental Collection Methods: Comprehensive API Suite & removeIf()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collection;\r
import java.util.List;\r
\r
public class FundamentalCollectionMethodsSuiteDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: FUNDAMENTAL Collection<E> METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Collection<String> trainees = new ArrayList<>();\r
\r
        // 1. add() and addAll():\r
        trainees.add("Swadeep Paul (Barrackpore)");\r
        trainees.add("Tuhina Das (Naihati)");\r
        trainees.addAll(List.of("Abhronila Das (Shyamnagar)", "Debangshu Mukherjee (Ichapur)", "Dummy Tester"));\r
\r
        System.out.println(">>> 1. After add() and addAll():");\r
        System.out.println("  Size     : " + trainees.size());\r
        System.out.println("  Elements : " + trainees);\r
\r
        // 2. contains() and containsAll():\r
        System.out.println("\\n>>> 2. Querying Elements (contains / containsAll):");\r
        System.out.println("  Contains 'Tuhina Das (Naihati)'? : " + trainees.contains("Tuhina Das (Naihati)"));\r
        System.out.println("  Contains All Sub-List?           : " + trainees.containsAll(List.of("Swadeep Paul (Barrackpore)", "Dummy Tester")));\r
\r
        // 3. removeIf() (Java 8 Predicate In-Place Filter):\r
        System.out.println("\\n>>> 3. Predicate In-Place Removal (removeIf):");\r
        boolean removedAny = trainees.removeIf(name -> name.contains("Dummy"));\r
        System.out.println("  Removed Dummy entries? : " + removedAny);\r
        System.out.println("  Trainees Remaining     : " + trainees);\r
\r
        // 4. toArray(T[] a) Conversion:\r
        System.out.println("\\n>>> 4. Converting to Typed Array (toArray(T[] a)):");\r
        String[] traineeArray = trainees.toArray(new String[0]); // Recommended zero-length array pattern\r
        System.out.println("  Array Length : " + traineeArray.length);\r
        System.out.println("  First Array Element : " + traineeArray[0]);\r
\r
        // 5. clear() and isEmpty():\r
        trainees.clear();\r
        System.out.println("\\n>>> 5. After clear():");\r
        System.out.println("  Is Empty? : " + trainees.isEmpty() + " (Size=" + trainees.size() + ")");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 4: Fundamental Collection Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE COLLECTION METHODS:\r
   - 'add(E)' / 'addAll(Collection)'.\r
   - 'remove(Object)' / 'removeAll(Collection)'.\r
   - 'removeIf(Predicate)' → in-place lambda deletion.\r
   - 'contains(Object)' / 'containsAll(Collection)'.\r
   - 'toArray(new T[0])' → typed array conversion.\r
   - 'size()', 'isEmpty()', 'clear()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"Why is 'collection.toArray(new String[0])' the recommended modern idiom over 'collection.toArray(new String[collection.size()])' in Java?",shortAnswer:"In modern JVM versions, passing an empty pre-sized array ('new String[0]') is faster and more memory-efficient. The JVM's HotSpot JIT compiler heavily optimizes zero-length array allocation via internal intrinsics, avoiding the overhead of sizing and allocating a large throwaway array before passing it to toArray.",explanation:"Standard optimization benchmarked by Aleksey Shipilëv (Oracle JVM performance architect).",hint:"toArray(new String[0]) is heavily optimized by HotSpot JIT intrinsics over pre-sized arrays.",level:"Intermediate",codeExample:"String[] arr = list.toArray(new String[0]); // Modern idiomatic pattern"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Methods Suite"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Fundamental Collection Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"add()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"removeIf()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"contains()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"toArray()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collection<E>"})," API: performing bulk operations, lambda-driven in-place filtering (",e.jsx("code",{className:"text-sky-300 font-mono",children:"removeIf"}),"), and optimized typed array conversions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"FundamentalCollectionMethodsSuiteDemo.java",highlightLines:[7,10,17,18,19,26,27,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collection Methods FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 007_001 Topic 4: Fundamental Collection Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic4_fundamental_collection_methods_note.txt"})}),e.jsx(a,{note:"Use 'list.removeIf(x → condition)' instead of iterating and removing elements manually! It avoids ConcurrentModificationException and executes in a single clean pass! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{w as T,k as a,N as b,O as c,M as d};
