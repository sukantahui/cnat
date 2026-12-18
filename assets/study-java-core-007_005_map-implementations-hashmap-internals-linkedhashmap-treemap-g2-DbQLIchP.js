import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 10: Java 8 Treeification: TREEIFY_THRESHOLD (8) & MIN_TREEIFY_CAPACITY (64)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
\r
class HardCollidingKey implements Comparable<HardCollidingKey> {\r
    private final int id;\r
\r
    public HardCollidingKey(int id) { this.id = id; }\r
\r
    @Override\r
    public int hashCode() { return 100; } // Same hash forces single bucket\r
\r
    @Override\r
    public boolean equals(Object obj) {\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        HardCollidingKey other = (HardCollidingKey) obj;\r
        return this.id == other.id;\r
    }\r
\r
    @Override\r
    public int compareTo(HardCollidingKey other) {\r
        return Integer.compare(this.id, other.id);\r
    }\r
\r
    @Override\r
    public String toString() { return "Key#" + id; }\r
}\r
\r
public class HashMapTreeificationOptimizationDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: JAVA 8 TREEIFICATION OPTIMIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // We pre-set capacity to 64 to satisfy MIN_TREEIFY_CAPACITY:\r
        HashMap<HardCollidingKey, String> map = new HashMap<>(64);\r
\r
        // Add 8 colliding keys to trigger treeification:\r
        for (int i = 1; i <= 8; i++) {\r
            map.put(new HardCollidingKey(i), "Student Record #" + i);\r
        }\r
\r
        Field tableField = HashMap.class.getDeclaredField("table");\r
        tableField.setAccessible(true);\r
        Object[] table = (Object[]) tableField.get(map);\r
\r
        int bucketIdx = (64 - 1) & (100 ^ (100 >>> 16));\r
        Object bucketNode = table[bucketIdx];\r
\r
        System.out.println(">>> 1. Inspecting Bucket Node Type after 8 Collisions:");\r
        System.out.println("  Bucket Index : " + bucketIdx);\r
        System.out.println("  Node Class   : " + bucketNode.getClass().getName());\r
\r
        boolean isTree = bucketNode.getClass().getName().contains("TreeNode");\r
        System.out.println("  Is Red-Black TreeNode? : " + isTree + " (Successfully Treeified into Red-Black Tree!)");\r
\r
        System.out.println("\\n>>> THE 2 MANDATORY CONDITIONS FOR TREEIFICATION:");\r
        System.out.println("  1. Bucket Collision Chain Length >= TREEIFY_THRESHOLD (8).");\r
        System.out.println("  2. Total Table Capacity >= MIN_TREEIFY_CAPACITY (64).");\r
        System.out.println("  * If chain length >= 8 but capacity < 64: HashMap resizes table instead of treeifying!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 10: Java 8 Treeification Optimization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TREEIFICATION RULES:\r
   - Trigger: 8 collisions in a single bucket.\r
   - Pre-condition: Table capacity >= 64 ('MIN_TREEIFY_CAPACITY').\r
   - Replaces 'Node<K, V>' with 'TreeNode<K, V>' (Red-Black Tree).\r
   - Improves worst-case search from O(n) to O(log n).\r
   - Defends against HashDoS security vulnerabilities.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What are the TWO mandatory conditions required for a HashMap bucket to convert from a linked list into a Red-Black Tree in Java 8+?",shortAnswer:"1. 'Bucket Chain Length': the number of colliding elements in that single bucket must reach or exceed 'TREEIFY_THRESHOLD' (8). 2. 'Total Table Capacity': the total capacity of the HashMap table must be at least 'MIN_TREEIFY_CAPACITY' (64). If the bucket reaches 8 nodes but total capacity is under 64, HashMap resizes (doubles) the table instead of treeifying.",explanation:"Crucial Java 8 HashMap performance enhancement.",hint:"1. Bucket nodes >= 8 (TREEIFY_THRESHOLD) AND 2. Table capacity >= 64 (MIN_TREEIFY_CAPACITY).",level:"Advanced",codeExample:"if (binCount >= TREEIFY_THRESHOLD - 1) { if (tab.length < MIN_TREEIFY_CAPACITY) resize(); else treeifyBin(tab, hash); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Treeification Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 8 Treeification: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"TREEIFY_THRESHOLD (8)"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"TreeNode"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze Java 8 performance upgrades: observing how buckets transform from linear linked lists into self-balancing Red-Black trees when collisions reach 8 nodes with capacity ≥ 64."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"HashMapTreeificationOptimizationDemo.java",highlightLines:[7,10,16,17,36,37,43,44,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Treeification FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 007_005 Topic 10: Java 8 Treeification",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic10_java8_treeification_note.txt"})}),e.jsx(s,{note:"Before Java 8, if a malicious hacker sent thousands of keys with the exact same hash code, HashMap lookups slowed down to O(n) crawling speed (HashDoS attack)! Java 8 fixed this forever by turning long chains into Red-Black trees (O(log n))! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 11: Untreeification: UNTREEIFY_THRESHOLD (6) & Memory Reclamation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapUntreeificationThresholdDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: UNTREEIFICATION THRESHOLD (6) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE HYSTERESIS BUFFER (TREEIFY 8 vs UNTREEIFY 6):");\r
        System.out.println("  1. Treeification Threshold  : 8 (Converts Linked List -> Red-Black Tree)");\r
        System.out.println("  2. Untreeification Threshold: 6 (Converts Red-Black Tree -> Linked List upon deletions / resizing)");\r
        System.out.println();\r
        System.out.println(">>> WHY UNTREEIFY_THRESHOLD IS 6 (AND NOT 7 OR 8):");\r
        System.out.println("  - Imagine if Treeify was 8 and Untreeify was 7:");\r
        System.out.println("  - Adding an 8th element would convert list -> tree.");\r
        System.out.println("  - Deleting 1 element would convert tree -> list.");\r
        System.out.println("  - Repeated add/remove in a tight loop would cause violent 'Thrashing' (constant tree rebuilding)!");\r
        System.out.println("  - The gap of 2 (8 vs 6) acts as a mathematical Hysteresis Damping Buffer to prevent thrashing.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 11: Untreeification Threshold (6)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNTREEIFICATION:\r
   - 'UNTREEIFY_THRESHOLD = 6'.\r
   - Occurs during deletions ('remove()') or table resizing split.\r
   - Hysteresis gap (8 vs 6) prevents representation thrashing.\r
   - Converts 'TreeNode<K,V>' back into lightweight 'Node<K,V>'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why is 'UNTREEIFY_THRESHOLD' set to 6 instead of 7 or 8 in HashMap?",shortAnswer:"To prevent 'tree thrashing' (rapid oscillation between list and tree representation). If untreeification occurred at 7 or 8, adding and removing a single element in a tight loop would force the JVM to continuously convert nodes between 'Node' and 'TreeNode', causing severe CPU overhead. Setting the untreeify threshold to 6 introduces a 'hysteresis gap' of 2, stabilizing performance.",explanation:"Classic engineering concept of hysteresis applied to algorithmic data structures.",hint:"Prevents thrashing (rapid conversion oscillation) when adding/removing elements near the threshold.",level:"Advanced",codeExample:"static final int TREEIFY_THRESHOLD = 8; static final int UNTREEIFY_THRESHOLD = 6;"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Untreeification & Hysteresis"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Untreeification: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"UNTREEIFY_THRESHOLD (6)"})," & Hysteresis Stabilization"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand algorithmic hysteresis: exploring why HashMap requires a 2-element gap between treeification (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"8"}),") and untreeification (",e.jsx("code",{className:"text-amber-300 font-mono",children:"6"}),") to eliminate thrashing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"HashMapUntreeificationThresholdDemo.java",highlightLines:[7,10,13,14,15,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Untreeification FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_005 Topic 11: Untreeification Threshold",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic11_untreeification_threshold_note.txt"})}),e.jsx(s,{note:"In electronics and computer science, 'hysteresis' means leaving a buffer zone to prevent rapid toggling! The gap between 8 and 6 ensures Java doesn't convert a tree to a list and back to a tree on every single add and remove! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 12: Search Complexity Evolution: From Java 7 O(n) to Java 8 O(log n) Treeification\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapComplexityEvolutionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: HashMap COMPLEXITY EVOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> COMPARATIVE COMPLEXITY MATRIX (JAVA 7 vs JAVA 8):");\r
        System.out.println("+-------------------+-------------------+-------------------+");\r
        System.out.println("| Scenario          | Java 7 (LinkedList| Java 8+ (TreeBin) |");\r
        System.out.println("+-------------------+-------------------+-------------------+");\r
        System.out.println("| Best Case         | O(1)              | O(1)              |");\r
        System.out.println("| Average Case      | O(1)              | O(1)              |");\r
        System.out.println("| Worst Case (DoS)  | O(n) (Linear Crawl| O(log n) (Balanced|");\r
        System.out.println("+-------------------+-------------------+-------------------+");\r
\r
        System.out.println("\\n>>> MATHEMATICAL IMPACT OF O(log n) TREEIFICATION:");\r
        System.out.println("  - Suppose an attacker injects 10,000 keys with identical hashCodes:");\r
        System.out.println("  - In Java 7: 'get(key)' performs up to 10,000 node equals() checks (Server CPU spikes to 100%!).");\r
        System.out.println("  - In Java 8+: 'get(key)' performs at most ~14 Red-Black tree comparisons (log2(10000) ~ 13.3)!");\r
        System.out.println("  - Improvement Factor: 10,000 / 14 = Over 700x faster under catastrophic worst-case collisions!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 12: Search Complexity Evolution\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPLEXITY MATRIX:\r
   - Average: O(1) for put, get, containsKey.\r
   - Worst-case Java 7: O(n) linear list scan.\r
   - Worst-case Java 8+: O(log n) balanced Red-Black tree.\r
   - Defeats Algorithmic Complexity / HashDoS attacks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How did Java 8 revolutionize the worst-case search complexity of HashMap?",shortAnswer:"In Java 7 and earlier, severe hash collisions chained elements into a linear linked list, causing lookup time to degrade to O(n) worst-case (vulnerable to HashDoS attacks). Java 8 introduced bucket treeification, converting collision chains &ge; 8 nodes into Red-Black trees. This guaranteed a worst-case lookup complexity of O(log n), reducing 10,000 comparisons down to at most ~14 comparisons.",explanation:"Major security and algorithmic milestone in Java 8.",hint:"Worst-case improved from O(n) linear scan to O(log n) Red-Black tree search.",level:"Intermediate",codeExample:"get(key); // Average O(1); Worst-case O(log n) in Java 8+"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"O(log n) Worst-Case"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Worst-Case Search Complexity: From ",e.jsx("code",{className:"text-rose-400 font-mono",children:"O(n)"})," to ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(log n)"})," Treeification"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze algorithmic complexity evolution: comparing Java 7 linear collision lists against Java 8+ balanced Red-Black trees under deliberate HashDoS collision workloads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"HashMapComplexityEvolutionDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Complexity Evolution FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:u,title:"Module 007_005 Topic 12: Search Complexity Evolution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic12_search_complexity_evolution_note.txt"})}),e.jsx(s,{note:"If you are asked in an interview: 'What is the worst-case time complexity of HashMap.get()?', answer: 'In Java 7 it was O(n), but in Java 8+ it is O(log n) because buckets convert into Red-Black trees!' Interviewers love this answer! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 13: Rehashing & Resizing: Doubling (2x) & Bitwise Node Redistribution ((e.hash & oldCap) == 0)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapRehashingBitwiseRedistributionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: HashMap REHASHING & (e.hash & oldCap) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int oldCap = 16; // Binary: 0001 0000 (Bit 4 is the new distinguishing bit)\r
        int newCap = 32; // Binary: 0010 0000\r
\r
        // Suppose we have two keys that collided in Bucket 5 of the old table (oldCap 16):\r
        int hash1 = 5;  // Binary: 0000 0101 (Bit 4 is 0)\r
        int hash2 = 21; // Binary: 0001 0101 (Bit 4 is 1)\r
\r
        System.out.println(">>> 1. Old Table (Capacity 16, Bitmask 15 = 0000 1111):");\r
        System.out.printf("  Hash %2d: (15 & %2d) -> Old Bucket %d%n", hash1, hash1, (15 & hash1));\r
        System.out.printf("  Hash %2d: (15 & %2d) -> Old Bucket %d (Collided in same bucket!)%n", hash2, hash2, (15 & hash2));\r
\r
        System.out.println("\\n>>> 2. Java 8+ Resizing Bitwise Test '(e.hash & oldCap)':");\r
        boolean staysInLowBucket = (hash1 & oldCap) == 0;\r
        boolean movesToHighBucket = (hash2 & oldCap) != 0;\r
\r
        System.out.printf("  Hash %2d & 16: %d -> Stays in same index? %b (New Index: %d)%n",\r
                hash1, (hash1 & oldCap), staysInLowBucket, (staysInLowBucket ? 5 : 5 + oldCap));\r
        System.out.printf("  Hash %2d & 16: %d -> Moves to high index? %b (New Index: %d)%n",\r
                hash2, (hash2 & oldCap), movesToHighBucket, (movesToHighBucket ? 5 + oldCap : 5));\r
\r
        System.out.println("\\n>>> ELEGANT JAVA 8 RESIZE ALGORITHM (NO RE-HASHING!):");\r
        System.out.println("  1. In Java 7: Every node had its hash re-computed and re-moduloed (slow & reversed list order causing infinite loops in multi-threading).");\r
        System.out.println("  2. In Java 8: Nodes are split into two sub-lists (loHead/loTail and hiHead/hiTail) using '(e.hash & oldCap) == 0'.");\r
        System.out.println("  3. If (hash & oldCap) == 0 -> node stays at 'index' in new table.");\r
        System.out.println("  4. If (hash & oldCap) != 0 -> node moves to 'index + oldCap' in new table (Zero re-hashing math!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 13: Rehashing & Resizing Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESIZING MECHANICS:\r
   - Capacity doubles (oldCap &times; 2).\r
   - Bit test: '(e.hash & oldCap) == 0'.\r
   - If 0 → stays at original bucket 'j'.\r
   - If != 0 → moves to high bucket 'j + oldCap'.\r
   - Preserves original node order (prevents Java 7 circular loop bugs).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How does Java 8+ redistribute bucket elements during HashMap resizing without recomputing hash codes?",shortAnswer:"When capacity doubles (e.g. from 16 to 32), the bitmask expands by exactly 1 higher bit (bit 4, representing 16). Java tests this single bit using '(e.hash & oldCap)'. If the bit is 0 ('(hash & oldCap) == 0'), the node remains at its original bucket index ('j'). If the bit is 1, the node moves to 'j + oldCap' (e.g. 5 + 16 = 21). This splits the bucket into two clean lists without recomputing any hash arithmetic.",explanation:"Masterpiece bitwise algorithm inside java.util.HashMap.resize().",hint:"If (e.hash & oldCap) == 0 → stays at index j; otherwise → moves to index j + oldCap.",level:"Advanced",codeExample:"if ((e.hash & oldCap) == 0) { /* stays at j */ } else { /* moves to j + oldCap */ }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Bitwise Resizing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rehashing & Resizing: Doubling (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"2x"}),") & Bitwise Node Redistribution (",e.jsx("code",{className:"text-sky-400 font-mono",children:"e.hash & oldCap"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect table expansion algorithms: analyzing how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(e.hash & oldCap) == 0"})," splits bucket chains into low and high partitions with zero re-hashing computation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"HashMapRehashingBitwiseRedistributionDemo.java",highlightLines:[7,10,13,14,21,22,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Resizing FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 007_005 Topic 13: Rehashing & Resizing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic13_rehashing_and_resizing_note.txt"})}),e.jsx(s,{note:"Java 8's resizing algorithm is pure mathematical genius! When the table doubles from 16 to 32, Java checks just 1 single bit with '(hash & 16)'. If it's 0, the node stays in bucket 5; if it's 1, it moves to bucket 21! No re-hashing required! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 14: Why String and Integer Are Ideal HashMap Keys: Immutability & Cached Hash\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class IdealHashMapKeysAnalysisDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: WHY String & Integer ARE IDEAL MAP KEYS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String studentKey = "Swadeep-Paul-101";\r
\r
        // Inspecting private int hash field inside String (Cached Hash Code):\r
        Field hashField = String.class.getDeclaredField("hash");\r
        hashField.setAccessible(true);\r
\r
        System.out.println(">>> 1. String Cached Hash Code Optimization:");\r
        System.out.println("  Hash field before hashCode() call: " + hashField.getInt(studentKey));\r
        int computedHash = studentKey.hashCode(); // Computes once and caches in private int hash!\r
        System.out.println("  Computed hashCode()              : " + computedHash);\r
        System.out.println("  Hash field after hashCode() call : " + hashField.getInt(studentKey) + " (Cached forever!)");\r
\r
        Map<String, String> cacheMap = new HashMap<>();\r
        cacheMap.put(studentKey, "Barrackpore Academy");\r
\r
        System.out.println("\\n>>> 2. 4 REASONS WHY String & Integer ARE THE BEST KEYS IN JAVA:");\r
        System.out.println("  1. Strict Immutability   : String and Integer are declared 'final' with all private final fields. Their state can NEVER change after creation.");\r
        System.out.println("  2. Cached Hash Code      : String caches its hash in a private field. Repeated 'map.get(str)' calls execute in O(1) without recalculating character math!");\r
        System.out.println("  3. Flawless hashCode/equals: Implements rigorous mathematical equals and uniform hash distribution.");\r
        System.out.println("  4. Zero Memory Corruption: Impossible to encounter the 'lost key' memory leak problem.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 14: String & Integer as Ideal Keys\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IDEAL KEY PROPERTIES:\r
   - Immutability: State never mutates after creation.\r
   - Cached Hash: String caches 'hash' field to avoid re-computation.\r
   - Guaranteed consistency between 'equals()' and 'hashCode()'.\r
   - Prevents lost key / memory leak hazards.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What makes 'java.lang.String' the single most popular and optimal key type for HashMaps in Java?",shortAnswer:"1. 'Immutability': String is immutable, guaranteeing that its internal state and hash code never change after map insertion. 2. 'Cached Hash Code': String caches its computed 32-bit hash code in a private field ('private int hash;'). During subsequent 'map.get(key)' calls, the hash is read directly from cache without re-iterating over characters, delivering maximum CPU efficiency.",explanation:"Classic Java interview design question on String caching and immutability.",hint:"Immutability guarantees key stability; cached hash code eliminates character traversal on subsequent lookups.",level:"Intermediate",codeExample:"public int hashCode() { int h = hash; if (h == 0 && !value.isEmpty()) { ... hash = h; } return h; }"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Ideal Map Keys"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"String"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Integer"})," Are Ideal Keys: Immutability & Cached Hash"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze key architectural requirements: inspecting String's private cached ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"hash"})," field and evaluating immutability guarantees."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"IdealHashMapKeysAnalysisDemo.java",highlightLines:[7,10,16,17,21,22,23,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Ideal Keys FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 007_005 Topic 14: String & Integer as Ideal Keys",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic14_ideal_map_keys_note.txt"})}),e.jsx(s,{note:"String is the king of Map keys! Because String is immutable, it calculates its hashCode only ONCE and caches it in memory. Every subsequent get() call uses the cached hash instantly with zero computation! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{N as T,j as a,R as b,O as c,w as d};
