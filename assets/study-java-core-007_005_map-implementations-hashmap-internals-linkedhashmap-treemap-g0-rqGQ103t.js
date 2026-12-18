import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 0: The java.util.Map Interface: Key-Value Association & Unique Key Mapping\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class MapInterfaceFundamentalsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.Map<K, V> FUNDAMENTALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Map<String, String> studentBranches = new HashMap<>();\r
\r
        // 1. Associating Unique Keys with Values:\r
        studentBranches.put("STU-101", "Barrackpore Central");\r
        studentBranches.put("STU-102", "Naihati Center");\r
        studentBranches.put("STU-103", "Shyamnagar Hub");\r
\r
        System.out.println(">>> 1. Populated Student Branch Mapping:");\r
        System.out.println("  Map Size: " + studentBranches.size());\r
        System.out.println("  Entries : " + studentBranches);\r
\r
        // 2. Overwriting Value on Existing Key (Returns Previous Value):\r
        String previousBranch = studentBranches.put("STU-101", "Ichapur Extension");\r
        System.out.println("\\n>>> 2. Overwriting Key 'STU-101':");\r
        System.out.println("  Previous Branch : " + previousBranch);\r
        System.out.println("  Updated Branch  : " + studentBranches.get("STU-101"));\r
\r
        System.out.println("\\n>>> CORE PROPERTIES OF java.util.Map<K, V>:");\r
        System.out.println("  1. Key Uniqueness : Each key maps to at most one value. Duplicate keys overwrite existing values.");\r
        System.out.println("  2. Multiple Values: Distinct keys can map to the exact same value (e.g. multiple students in Barrackpore).");\r
        System.out.println("  3. Independent    : Does not extend 'java.util.Collection' because it models 2-dimensional associations.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 0: java.util.Map Fundamentals\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAP CONTRACT:\r
   - Key-Value pairs ('Map<K, V>').\r
   - Keys must be strictly unique.\r
   - Values may contain duplicates.\r
   - 'put(k, v)' overwrites existing value and returns the old value.\r
   - Independent hierarchy from 'java.util.Collection'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What happens when 'map.put(key, newValue)' is called with a key that already exists in the Map?",shortAnswer:"The Map replaces the old value associated with that key with 'newValue' and returns the PREVIOUS value that was associated with the key (or 'null' if the key was not previously present, or if the previous value was null). The total size of the Map remains unchanged.",explanation:"Core contract of java.util.Map.put().",hint:"Replaces the existing value with newValue and returns the old value.",level:"Beginner",codeExample:'String oldVal = map.put("K1", "NewVal"); // Replaces oldVal and returns it'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Map Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Map"})," Interface: Key-Value Association & Unique Keys"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master dictionary mappings: understanding key uniqueness invariants, value replacement semantics, and the fundamental separation from java.util.Collection."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"MapInterfaceFundamentalsDemo.java",highlightLines:[7,10,16,17,18,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Map Fundamentals FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 007_005 Topic 0: Map Fundamentals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic0_map_fundamentals_note.txt"})}),e.jsx(r,{note:"Welcome to Module 007_005! Maps are the most important data structure in real-world Java! Think of a Map like a roll number register: each roll number (Key) is strictly unique, and points to a student record (Value)! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 1: Core Map Methods Suite: getOrDefault(), containsKey(), and Collection Views\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class CoreMapMethodsSuiteDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: CORE Map<K, V> METHODS SUITE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Map<String, Double> courseFees = new HashMap<>();\r
        courseFees.put("Java Core", 8500.0);\r
        courseFees.put("Spring Boot", 12500.0);\r
        courseFees.put("GST & Taxation", 6000.0);\r
\r
        // 1. Safe Query with getOrDefault():\r
        double javaFee = courseFees.getOrDefault("Java Core", 0.0);\r
        double cloudFee = courseFees.getOrDefault("AWS Cloud", 15000.0); // Not in map, returns default!\r
\r
        System.out.println(">>> 1. Querying with getOrDefault():");\r
        System.out.println("  Java Core Fee (Found)       : ₹" + javaFee);\r
        System.out.println("  AWS Cloud Fee (Default Used): ₹" + cloudFee);\r
\r
        // 2. Membership Validation (containsKey vs containsValue):\r
        System.out.println("\\n>>> 2. Membership Verification:");\r
        System.out.println("  Contains Key 'Spring Boot'? : " + courseFees.containsKey("Spring Boot") + " (O(1) instant hash lookup)");\r
        System.out.println("  Contains Value 6000.0?      : " + courseFees.containsValue(6000.0) + " (O(n) linear value scan)");\r
\r
        // 3. The 3 Map Views: keySet, values, entrySet:\r
        System.out.println("\\n>>> 3. Traversing Map via entrySet() (Fastest & Most Idiomatic):");\r
        for (Map.Entry<String, Double> entry : courseFees.entrySet()) {\r
            System.out.printf("  Course: %-18s -> Fee: ₹%.2f%n", entry.getKey(), entry.getValue());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 1: Core Map Methods Suite\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE MAP METHODS:\r
   - 'getOrDefault(k, default)': avoids null checks.\r
   - 'containsKey(k)': O(1) hash bucket jump.\r
   - 'containsValue(v)': O(n) linear scan across all buckets.\r
   - 'entrySet()': iterate over key-value pairs efficiently in 1 pass.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why is 'map.containsKey(key)' an O(1) operation while 'map.containsValue(value)' is an O(n) operation in HashMap?",shortAnswer:"'containsKey(key)' is O(1) because the key is hashed to jump directly to its target bucket. In contrast, 'containsValue(value)' is O(n) because values are not indexed by hash codes; the JVM must iterate through every single bucket and traverse every linked node in the map to check 'value.equals()'.",explanation:"Fundamental complexity difference between key and value lookups in HashMaps.",hint:"Keys are indexed by hash buckets (O(1)); values require a full linear scan of all buckets (O(n)).",level:"Intermediate",codeExample:'map.containsKey("K1"); // O(1) | map.containsValue("V1"); // O(n)'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Map Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core Map Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"getOrDefault()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"containsKey()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"entrySet()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master dictionary lookups: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"getOrDefault"})," to eliminate boilerplate null checks and analyzing ",e.jsx("code",{className:"text-sky-300 font-mono",children:"O(1)"})," key vs ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(n)"})," value queries."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CoreMapMethodsSuiteDemo.java",highlightLines:[7,10,16,17,20,21,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Core Map Methods FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:u,title:"Module 007_005 Topic 1: Core Map Methods Suite",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic1_core_map_methods_note.txt"})}),e.jsx(r,{note:"Use 'getOrDefault(key, defaultValue)' instead of checking 'if (map.get(key) != null)'! It makes your code clean, elegant, and prevents NullPointerExceptions! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 2: Java 8 Functional Map Additions: computeIfAbsent(), merge(), and compute()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.HashMap;\r
import java.util.List;\r
import java.util.Map;\r
\r
public class Java8FunctionalMapMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: JAVA 8 FUNCTIONAL MAP METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. computeIfAbsent(): Building Multi-Maps (Grouping Students by Center):\r
        Map<String, List<String>> centerBatches = new HashMap<>();\r
        centerBatches.computeIfAbsent("Barrackpore", k -> new ArrayList<>()).add("Swadeep Paul");\r
        centerBatches.computeIfAbsent("Barrackpore", k -> new ArrayList<>()).add("Tuhina Das");\r
        centerBatches.computeIfAbsent("Naihati", k -> new ArrayList<>()).add("Abhronila Das");\r
\r
        System.out.println(">>> 1. Grouping via computeIfAbsent():");\r
        centerBatches.forEach((center, students) ->\r
                System.out.println("  Center: " + center + " -> Students: " + students));\r
\r
        // 2. merge(): Word / Frequency Counting in 1 Line:\r
        Map<String, Integer> feeCollectionTotals = new HashMap<>();\r
        String[] branchReceipts = {"Barrackpore", "Naihati", "Barrackpore", "Shyamnagar", "Barrackpore"};\r
\r
        for (String branch : branchReceipts) {\r
            // If absent: sets to 5000; If present: adds 5000 to existing total!\r
            feeCollectionTotals.merge(branch, 5000, Integer::sum);\r
        }\r
\r
        System.out.println("\\n>>> 2. Frequency / Financial Aggregation via merge():");\r
        feeCollectionTotals.forEach((branch, total) ->\r
                System.out.printf("  Branch: %-12s -> Total Collected: ₹%d%n", branch, total));\r
\r
        // 3. putIfAbsent():\r
        feeCollectionTotals.putIfAbsent("Ichapur", 3000);\r
        System.out.println("\\n>>> 3. After putIfAbsent('Ichapur'): " + feeCollectionTotals);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 2: Java 8 Functional Map Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 8 FUNCTIONAL MAP METHODS:\r
   - 'computeIfAbsent(k, k → new List())': initializes grouping lists lazily.\r
   - 'merge(k, val, (old, new) → old + new)': aggregates values / counts frequencies.\r
   - 'putIfAbsent(k, v)': puts value only if key is absent.\r
   - 'forEach((k, v) → ...)': functional lambda traversal.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does 'map.merge(key, value, remappingFunction)' work, and why is it ideal for counting frequencies or aggregating totals?",shortAnswer:"If the specified key is NOT present (or associated with null), 'merge()' associates it with the given 'value'. If the key IS already present, it invokes the 'remappingFunction(oldVal, newVal)' (e.g. 'Integer::sum') and stores the computed result. If the function returns null, the key is removed. This replaces 5 lines of conditional boilerplate with a single atomic-like line.",explanation:"One of the most powerful functional methods introduced in Java 8.",hint:"Inserts initial value if absent, or combines old and new values using remappingFunction if present.",level:"Intermediate",codeExample:"map.merge(word, 1, Integer::sum); // Counts word frequencies in 1 line!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java 8 Functional Maps"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 8 Functional Additions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"computeIfAbsent()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"merge()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"compute()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply modern functional Map patterns: building lazy multi-map groups with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"computeIfAbsent"})," and one-line frequency aggregations with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"merge()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"Java8FunctionalMapMethodsDemo.java",highlightLines:[7,10,18,19,20,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Functional Map FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 007_005 Topic 2: Java 8 Functional Map Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic2_java8_functional_map_methods_note.txt"})}),e.jsx(r,{note:"'map.merge(key, 1, Integer::sum)' is the single most famous Java 8 idiom for counting word frequencies! It replaces a 5-line if-else block with one clean, professional line! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 3: java.util.HashMap Internal Architecture Deep Dive: High-Level Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapInternalArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: HashMap INTERNAL ARCHITECTURE OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 FOUNDATIONAL PILLARS OF java.util.HashMap:");\r
        System.out.println("  1. Backing Bucket Array : 'Node<K,V>[] table' (Contiguous array of hash buckets).");\r
        System.out.println("  2. Hash Spread Function : 'hash = (h = key.hashCode()) ^ (h >>> 16)' (Spreads high bits into low bits).");\r
        System.out.println("  3. Bitwise Bucket Index : 'index = (table.length - 1) & hash' (Replaces slow modulo '%' with 1-cycle bitwise AND).");\r
        System.out.println("  4. Collision Handling   : Separate Chaining via Singly Linked List (Node<K,V>).");\r
        System.out.println("  5. Java 8 Treeification : When bucket chain >= 8 and table capacity >= 64, list converts to Red-Black Tree (TreeNode<K,V>)!");\r
\r
        System.out.println("\\n>>> DEFAULT TUNING CONSTANTS IN HashMap.java:");\r
        System.out.println("  - DEFAULT_INITIAL_CAPACITY = 16   (Must be a power of 2!)");\r
        System.out.println("  - MAXIMUM_CAPACITY         = 1 << 30 (1,073,741,824)");\r
        System.out.println("  - DEFAULT_LOAD_FACTOR      = 0.75f");\r
        System.out.println("  - TREEIFY_THRESHOLD        = 8");\r
        System.out.println("  - UNTREEIFY_THRESHOLD      = 6");\r
        System.out.println("  - MIN_TREEIFY_CAPACITY     = 64");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 3: HashMap Architecture Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASHMAP PILLARS:\r
   - 'Node<K, V>[] table' bucket array.\r
   - Hash function: '(h = key.hashCode()) ^ (h >>> 16)'.\r
   - Index formula: '(n - 1) & hash'.\r
   - Initial Capacity: 16 (power of 2).\r
   - Load Factor: 0.75 (Threshold = 12).\r
   - Treeify at 8 nodes (>= 64 capacity); Untreeify at 6 nodes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What are the core tuning constants defined in 'java.util.HashMap' (Initial Capacity, Load Factor, Treeify Threshold)?",shortAnswer:"1. 'DEFAULT_INITIAL_CAPACITY = 16' (1 << 4, must be a power of 2). 2. 'DEFAULT_LOAD_FACTOR = 0.75f' (balances time vs space cost). 3. 'TREEIFY_THRESHOLD = 8' (converts bucket list to Red-Black tree). 4. 'UNTREEIFY_THRESHOLD = 6' (converts tree back to list upon shrinkage). 5. 'MIN_TREEIFY_CAPACITY = 64' (minimum table capacity required for treeification).",explanation:"Fundamental constants defined in the JDK HashMap source code.",hint:"Initial Capacity: 16, Load Factor: 0.75, Treeify Threshold: 8, Untreeify Threshold: 6, Min Treeify Capacity: 64.",level:"Intermediate",codeExample:"static final int DEFAULT_INITIAL_CAPACITY = 1 << 4; static final float DEFAULT_LOAD_FACTOR = 0.75f;"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"HashMap Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.HashMap"})," Internal Architecture Deep Dive: Overview"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect HashMap internals: cataloging the 5 architectural pillars (bucket array, hash spreading, bitwise indexing, separate chaining, and Java 8 treeification)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"HashMapInternalArchitectureOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17,21,22,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"HashMap Architecture FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 007_005 Topic 3: HashMap Architecture Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic3_hashmap_architecture_overview_note.txt"})}),e.jsx(r,{note:"Every Java developer is asked about HashMap internals in technical interviews! We are going to explore all 5 pillars step by step—from bitwise hash spreading to bucket tables and Red-Black treeification! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 4: The Node<K,V>[] table Array: Hash Buckets & Linked Node Structure\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
\r
public class HashMapNodeTableBucketsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: HashMap Node<K,V>[] TABLE BUCKETS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HashMap<String, Integer> centerAccounts = new HashMap<>();\r
        centerAccounts.put("Barrackpore", 101);\r
        centerAccounts.put("Naihati", 102);\r
\r
        // Inspecting private transient Node<K,V>[] table:\r
        Field tableField = HashMap.class.getDeclaredField("table");\r
        tableField.setAccessible(true);\r
        Object[] table = (Object[]) tableField.get(centerAccounts);\r
\r
        System.out.println(">>> 1. Inspecting 'Node<K,V>[] table' Array:");\r
        System.out.println("  Table Array Object : " + table.getClass().getTypeName());\r
        System.out.println("  Table Array Length : " + table.length + " (Default capacity 16)");\r
\r
        System.out.println("\\n>>> 2. Inspecting Non-Empty Hash Buckets:");\r
        for (int i = 0; i < table.length; i++) {\r
            if (table[i] != null) {\r
                System.out.printf("  Bucket [%2d]: Node -> %s%n", i, table[i]);\r
            }\r
        }\r
\r
        System.out.println("\\n>>> THE Node<K,V> DATA STRUCTURE IN JDK SOURCE:");\r
        System.out.println("  static class Node<K,V> implements Map.Entry<K,V> {");\r
        System.out.println("      final int hash;");\r
        System.out.println("      final K key;");\r
        System.out.println("      V value;");\r
        System.out.println("      Node<K,V> next; // Singly linked list pointer for collision chaining!");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 4: HashMap Node Table Buckets\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASH TABLE BUCKETS:\r
   - Backed by 'transient Node<K, V>[] table;'.\r
   - Initialized lazily upon first 'put()' call.\r
   - Node contains: 'hash', 'key', 'value', and 'next' pointer.\r
   - Separate chaining collision: 'next' points to collided nodes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"What are the 4 fields contained inside the internal 'HashMap.Node<K,V>' class in Java?",shortAnswer:"1. 'final int hash': the cached 32-bit hash value of the key. 2. 'final K key': the key object reference (immutable). 3. 'V value': the mutable value object reference. 4. 'Node<K,V> next': the pointer to the next node in the same bucket chain (used for separate chaining collisions).",explanation:"Core static nested class inside java.util.HashMap.",hint:"Four fields: final int hash, final K key, V value, and Node<K,V> next pointer.",level:"Intermediate",codeExample:"static class Node<K,V> { final int hash; final K key; V value; Node<K,V> next; }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Bucket Array Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Node<K,V>[] table"})," Array: Hash Buckets & Linked Nodes"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace internal storage structures: inspecting the private ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"table"})," array and dissecting the 4 internal fields of ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Node<K,V>"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"HashMapNodeTableBucketsDemo.java",highlightLines:[7,10,16,17,20,21,27,28,33,34,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Bucket Table FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:M,title:"Module 007_005 Topic 4: HashMap Node Table Buckets",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic4_hashmap_node_table_note.txt"})}),e.jsx(r,{note:"When you create a HashMap, the 'table' array is actually null initially! It is created lazily on your very first 'put()' call to save memory! That table array holds all the bucket heads! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{I as T,w as a,C as b,H as c,O as d};
