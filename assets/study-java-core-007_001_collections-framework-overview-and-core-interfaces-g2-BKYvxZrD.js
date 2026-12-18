import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 10: Unmodifiable / Immutable Collection Factories: List.of(), Set.of() & Map.of()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.Set;\r
\r
public class ImmutableCollectionFactoriesJava9Demo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: JAVA 9+ IMMUTABLE COLLECTION FACTORIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Immutable List via List.of():\r
        List<String> branches = List.of("Barrackpore", "Naihati", "Shyamnagar");\r
        System.out.println(">>> 1. Immutable List (List.of()): " + branches);\r
\r
        // 2. Immutable Set via Set.of():\r
        Set<Integer> pinCodes = Set.of(700120, 743165, 743127);\r
        System.out.println(">>> 2. Immutable Set (Set.of())  : " + pinCodes);\r
\r
        // 3. Immutable Map via Map.of() and Map.ofEntries():\r
        Map<String, String> branchTeachers = Map.of(\r
                "Barrackpore", "Sukanta Hui",\r
                "Naihati", "Swadeep Paul",\r
                "Shyamnagar", "Tuhina Das"\r
        );\r
        System.out.println(">>> 3. Immutable Map (Map.of())  : " + branchTeachers);\r
\r
        // 4. Mutation Attempts Trigger UnsupportedOperationException:\r
        System.out.println("\\n>>> 4. Mutation Protection In Action:");\r
        try {\r
            branches.add("Ichapur");\r
        } catch (UnsupportedOperationException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] branches.add() threw UnsupportedOperationException!");\r
        }\r
\r
        // 5. Null Prohibition in Java 9 factories:\r
        System.out.println("\\n>>> 5. Null Safety Guard:");\r
        try {\r
            List.of("Barrackpore", null); // Fails immediately with NullPointerException!\r
        } catch (NullPointerException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] List.of() forbids null elements (throws NPE)!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 10: Immutable Collection Factories\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 9+ FACTORIES:\r
   - 'List.of()', 'Set.of()', 'Map.of()', 'Map.ofEntries()'.\r
   - Structurally immutable (throws UnsupportedOperationException).\r
   - Null-hostile: throws NullPointerException on nulls.\r
   - High memory efficiency (no array buffers or wrappers).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the 3 major characteristics of collections created via Java 9 factory methods ('List.of()', 'Set.of()', 'Map.of()')?",shortAnswer:"1. 'Truly Immutable': Any modification call (add, remove, clear, set) throws 'UnsupportedOperationException'. 2. 'Null Hostile': Attempting to pass or store 'null' immediately throws 'NullPointerException'. 3. 'Space Efficient': They do not use wrapper overhead or resize buffers, saving substantial heap memory.",explanation:"Introduced in JEP 269 (Convenience Factory Methods for Collections).",hint:"Immutable (throws UnsupportedOperationException), null-hostile (throws NPE), and space-efficient.",level:"Intermediate",codeExample:'List<String> list = List.of("A", "B"); // Immutable and null-free'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Immutable Factories"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unmodifiable Collection Factories (Java 9+): ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List.of()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Set.of()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Map.of()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply modern Java 9 convenience factories: constructing unmodifiable, null-hostile, memory-optimized collections with concise declarative syntax."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ImmutableCollectionFactoriesJava9Demo.java",highlightLines:[7,10,16,20,24,25,33,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Immutable Factories FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 007_001 Topic 10: Immutable Collection Factories",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic10_immutable_collection_factories_note.txt"})}),e.jsx(a,{note:"'List.of()' and 'Map.of()' are the modern standard in Java! They are 100% thread-safe and protect your collections from accidental bugs because nobody can modify them after creation! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 11: Comparing Arrays.asList(), List.of(), and Collections.unmodifiableList()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Arrays;\r
import java.util.Collections;\r
import java.util.List;\r
\r
public class ListCreationComparisonMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: Arrays.asList() vs List.of() vs unmodifiableList() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Arrays.asList(): Fixed-size array wrapper (MUTABLE IN-PLACE via set(), backed by original array):\r
        String[] originalArray = new String[]{"Swadeep", "Tuhina"};\r
        List<String> asList = Arrays.asList(originalArray);\r
        asList.set(0, "Swadeep Paul"); // LEGAL: Modifies backing array!\r
        System.out.println(">>> 1. Arrays.asList():");\r
        System.out.println("  List Content        : " + asList);\r
        System.out.println("  Backing Array Index 0: " + originalArray[0] + " (Backing array MUTATED!)");\r
        // asList.add("Abhronila"); // Fails with UnsupportedOperationException (fixed size!)\r
\r
        // 2. Collections.unmodifiableList(): Unmodifiable VIEW over an underlying mutable list:\r
        List<String> mutableBackingList = new ArrayList<>(List.of("Naihati", "Barrackpore"));\r
        List<String> unmodifiableView = Collections.unmodifiableList(mutableBackingList);\r
        mutableBackingList.add("Shyamnagar"); // LEGAL: Modifying original list reflects in the view!\r
        System.out.println("\\n>>> 2. Collections.unmodifiableList() (View Wrapper):");\r
        System.out.println("  View Content after modifying backing list: " + unmodifiableView);\r
\r
        // 3. List.of() (Java 9+): TRULY IMMUTABLE (No backing array/list leaks):\r
        List<String> trulyImmutable = List.of("Ichapur", "Kankinara");\r
        System.out.println("\\n>>> 3. List.of() (Truly Immutable): " + trulyImmutable);\r
\r
        System.out.println("\\n>>> COMPARISON MATRIX:");\r
        System.out.println("+-----------------------------+-------------+------------+-------------+-------------------------+");\r
        System.out.println("| Feature                     | Arrays.asList| List.of()  | unmodList() | Description             |");\r
        System.out.println("+-----------------------------+-------------+------------+-------------+-------------------------+");\r
        System.out.println("| Allows add() / remove()     | No (Fixed)  | No         | No          | Resizing disallowed     |");\r
        System.out.println("| Allows set(index, val)      | YES         | No         | No          | In-place element write  |");\r
        System.out.println("| Allows null elements        | YES         | No (NPE)   | Depends on backing list|");\r
        System.out.println("| Backing mutations visible?  | YES (Array) | N/A (Copy) | YES (View)  | Leak potential          |");\r
        System.out.println("+-----------------------------+-------------+------------+-------------+-------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 11: List Creation Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION MATRIX SUMMARY:\r
   - 'Arrays.asList()': Fixed-size, permits set(), backed by array, allows null.\r
   - 'Collections.unmodifiableList()': Read-only view, backing list mutations leak through.\r
   - 'List.of()': Truly immutable, standalone, forbids nulls, no set().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the critical distinction between 'Arrays.asList()', 'List.of()', and 'Collections.unmodifiableList()' regarding mutability and backing arrays?",shortAnswer:"1. 'Arrays.asList()': A fixed-size wrapper backed directly by an array; you CANNOT add/remove elements, but you CAN modify elements in-place ('list.set(i, val)') which mutates the original array. 2. 'Collections.unmodifiableList()': An unmodifiable view wrapper; the view itself cannot be modified, but mutations to the underlying backing list are visible through the view. 3. 'List.of()': A standalone, truly immutable collection with no backing array/list leaks and zero null tolerance.",explanation:"One of the most frequently asked senior Java interview questions.",hint:"Arrays.asList allows set(); unmodifiableList reflects underlying list changes; List.of is truly standalone immutable.",level:"Intermediate",codeExample:'Arrays.asList(arr).set(0, "New"); // Mutates arr! List.of("A").set(0, "New"); // Throws exception!'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"List Creation Comparison"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Differences: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Arrays.asList()"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"List.of()"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"unmodifiableList()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect list factories: comparing fixed-size array wrappers (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Arrays.asList"}),"), unmodifiable view delegates, and standalone immutable collections (",e.jsx("code",{className:"text-sky-300 font-mono",children:"List.of"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ListCreationComparisonMatrixDemo.java",highlightLines:[7,10,16,17,18,25,26,27,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"List Comparison FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_001 Topic 11: List Creation Comparison",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic11_list_creation_comparison_note.txt"})}),e.jsx(a,{note:"Be careful with 'Arrays.asList()'! Calling 'list.set(0, value)' will silently change the elements in your original array! If you want a truly independent immutable list with no side effects, always use 'List.of()' in modern Java! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_001: Collections Framework Overview & Core Interfaces\r
 * Topic 12: Decision Tree: Choosing the Optimal Collection Archetype (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class CollectionSelectionDecisionTreeCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: COLLECTION SELECTION DECISION TREE (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE ENTERPRISE JAVA COLLECTION DECISION TREE:");\r
        System.out.println("  1. Do you need KEY-VALUE pair mapping?");\r
        System.out.println("     ├── YES -> Use Map<K, V>");\r
        System.out.println("     │     ├── Need fast O(1) unordered?              -> HashMap");\r
        System.out.println("     │     ├── Need insertion or access ordering?    -> LinkedHashMap");\r
        System.out.println("     │     ├── Need sorted natural/comparator order? -> TreeMap");\r
        System.out.println("     │     └── Need thread-safe concurrent access?   -> ConcurrentHashMap");\r
        System.out.println("     │");\r
        System.out.println("     └── NO -> Collection<E>");\r
        System.out.println("           │");\r
        System.out.println("           ├── 2. Do you need strictly UNIQUE elements (No duplicates)?");\r
        System.out.println("           │     ├── YES -> Use Set<E>");\r
        System.out.println("           │     │     ├── Fast O(1) unordered?        -> HashSet");\r
        System.out.println("           │     │     ├── Insertion ordered?          -> LinkedHashSet");\r
        System.out.println("           │     │     └── Sorted natural order?       -> TreeSet");\r
        System.out.println("           │     │");\r
        System.out.println("           │     └── NO");\r
        System.out.println("           │           ├── 3. Do you need FIFO/LIFO Task Buffering?");\r
        System.out.println("           │           │     ├── YES (FIFO Queue / LIFO Stack) -> ArrayDeque");\r
        System.out.println("           │           │     └── YES (Priority dispatching)   -> PriorityQueue");\r
        System.out.println("           │           │");\r
        System.out.println("           │           └── NO -> Use List<E>");\r
        System.out.println("           │                 ├── Fast index reads / rare inserts -> ArrayList (DEFAULT)");\r
        System.out.println("           │                 └── Frequent head/tail node inserts -> LinkedList");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 007_001 COLLECTIONS OVERVIEW & CORE INTERFACES 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_001: Collections Framework Overview\r
Topic 12: Collection Selection Decision Tree\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 007_001 GRAND SUMMARY:\r
   - JCF provides unified architecture across Interfaces, Classes, Utilities.\r
   - Root: 'Iterable' → 'Collection' (List, Set, Queue) + independent 'Map'.\r
   - List: Ordered, indexed, permits duplicates (Default: ArrayList).\r
   - Set: Strict uniqueness (Default: HashSet, LinkedHashSet, TreeSet).\r
   - Queue/Deque: FIFO queue and LIFO stack (Default: ArrayDeque).\r
   - Map: Key-Value dictionary (Default: HashMap).\r
   - Immutable: 'List.of()', 'Set.of()', 'Map.of()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the recommended default collection implementation for linear data in Java when no special requirements are specified, and why?",shortAnswer:"'ArrayList<E>' is the recommended default for linear collections. It offers contiguous memory locality (cache-friendly), blazing fast O(1) random index access, minimal memory overhead per element (raw pointer array), and highly optimized bulk array copying intrinsics.",explanation:"Effective Java Item 64: Strive to use standard collection idioms.",hint:"ArrayList is the universal default due to CPU cache locality and O(1) index access.",level:"Beginner",codeExample:"List<Student> students = new ArrayList<>(); // Default choice for linear data"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_001 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Selection Decision Tree"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Decision Tree: Choosing the Optimal Collection Archetype (Capstone)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize collection architecture: following a structured decision tree based on ordering, uniqueness, indexing, and access patterns to pick the perfect data structure."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CollectionSelectionDecisionTreeCapstoneDemo.java",highlightLines:[7,10,13,14,15,20,21,26,27,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collection Decision Tree FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 007_001 Topic 12: Decision Tree Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_001_topic12_decision_tree_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 007_001! You now have a crystal-clear roadmap of the entire Java Collections Framework—from Iterable to List, Set, Queue, and Map—and you know exactly which data structure to choose for any project! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{g as T,L as a,C as b};
