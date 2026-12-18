import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 10: TreeSet Ordering: Natural Ordering (Comparable) vs Custom (Comparator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Comparator;\r
import java.util.TreeSet;\r
\r
class TraineeProfile implements Comparable<TraineeProfile> {\r
    private final int roll;\r
    private final String name;\r
    private final double gpa;\r
\r
    public TraineeProfile(int roll, String name, double gpa) {\r
        this.roll = roll;\r
        this.name = name;\r
        this.gpa = gpa;\r
    }\r
\r
    public int getRoll() { return roll; }\r
    public String getName() { return name; }\r
    public double getGpa() { return gpa; }\r
\r
    // NATURAL ORDERING: Ascending Roll Number\r
    @Override\r
    public int compareTo(TraineeProfile other) {\r
        return Integer.compare(this.roll, other.roll);\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("[Roll=%d, Name=%-8s, GPA=%.2f]", roll, name, gpa);\r
    }\r
}\r
\r
public class TreeSetNaturalVsCustomOrderingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: TreeSet NATURAL vs CUSTOM ORDERING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeProfile t1 = new TraineeProfile(104, "Swadeep", 9.85);\r
        TraineeProfile t2 = new TraineeProfile(101, "Tuhina", 9.95);\r
        TraineeProfile t3 = new TraineeProfile(103, "Abhronila", 9.75);\r
\r
        // 1. NATURAL ORDERING (Comparable: by Roll Ascending):\r
        TreeSet<TraineeProfile> naturalSet = new TreeSet<>();\r
        naturalSet.add(t1);\r
        naturalSet.add(t2);\r
        naturalSet.add(t3);\r
\r
        System.out.println(">>> 1. Natural Ordering (Comparable - by Roll Number):");\r
        naturalSet.forEach(t -> System.out.println("  " + t));\r
\r
        // 2. CUSTOM ORDERING (Comparator: by GPA Descending):\r
        Comparator<TraineeProfile> gpaDescComparator = Comparator.comparingDouble(TraineeProfile::getGpa).reversed();\r
        TreeSet<TraineeProfile> customSet = new TreeSet<>(gpaDescComparator);\r
        customSet.addAll(naturalSet);\r
\r
        System.out.println("\\n>>> 2. Custom Ordering (Comparator - by Highest GPA First):");\r
        customSet.forEach(t -> System.out.println("  " + t));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 10: TreeSet Ordering\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TREESET ORDERING RULES:\r
   - Natural Ordering: Elements must implement 'Comparable<T>'.\r
   - Custom Ordering: Pass 'Comparator<T>' into 'new TreeSet<>(comparator)'.\r
   - Missing Comparable & Comparator → runtime 'ClassCastException'.\r
   - Lambda Comparators: 'Comparator.comparingDouble(...).reversed()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What happens if you insert an object that does NOT implement 'Comparable' into a 'TreeSet' created without a 'Comparator'?",shortAnswer:"The first element may be inserted without issue (in some JDK versions), but adding the second element will immediately throw a runtime 'ClassCastException' ('MyClass cannot be cast to java.lang.Comparable') because TreeSet cannot compare nodes to position them in the Red-Black tree.",explanation:"Mandatory requirement for TreeSet elements.",hint:"Throws runtime ClassCastException because elements must implement Comparable or use a Comparator.",level:"Beginner",codeExample:"TreeSet<Person> set = new TreeSet<>(); set.add(new Person()); // Throws ClassCastException if not Comparable"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Comparable vs Comparator"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TreeSet Ordering: Natural (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparable"}),") vs Custom (",e.jsx("code",{className:"text-sky-400 font-mono",children:"Comparator"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Control sorting behavior: implementing natural ordering via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Comparable.compareTo()"})," and dynamic custom ordering using modern Java lambda Comparators."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"TreeSetNaturalVsCustomOrderingDemo.java",highlightLines:[7,10,21,22,38,39,47,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"TreeSet Ordering FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 007_003 Topic 10: TreeSet Ordering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic10_treeset_ordering_note.txt"})}),e.jsx(a,{note:"Remember: Natural sorting belongs to the class itself using Comparable.compareTo(), but if you want custom sorting (like sorting students by GPA descending), pass a Comparator into the TreeSet constructor! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 11: TreeSet Does NOT Use equals/hashCode: compareTo() / compare() == 0 Dictates Uniqueness\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.Set;\r
import java.util.TreeSet;\r
\r
class StudentFeeAccount implements Comparable<StudentFeeAccount> {\r
    private final int studentId;\r
    private final String name;\r
    private final double feeAmount;\r
\r
    public StudentFeeAccount(int studentId, String name, double feeAmount) {\r
        this.studentId = studentId;\r
        this.name = name;\r
        this.feeAmount = feeAmount;\r
    }\r
\r
    // equals() compares ONLY studentId:\r
    @Override\r
    public boolean equals(Object obj) {\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        StudentFeeAccount other = (StudentFeeAccount) obj;\r
        return this.studentId == other.studentId;\r
    }\r
\r
    @Override\r
    public int hashCode() { return Integer.hashCode(studentId); }\r
\r
    // compareTo() compares ONLY feeAmount (Inconsistent with equals!):\r
    @Override\r
    public int compareTo(StudentFeeAccount other) {\r
        return Double.compare(this.feeAmount, other.feeAmount);\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("Account[ID=%d, Name=%s, Fee=₹%.0f]", studentId, name, feeAmount);\r
    }\r
}\r
\r
public class TreeSetCompareToUniquenessTrapDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: TreeSet compareTo() == 0 UNIQUENESS TRAP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentFeeAccount acc1 = new StudentFeeAccount(101, "Swadeep Paul", 5000);\r
        StudentFeeAccount acc2 = new StudentFeeAccount(102, "Tuhina Das", 5000); // DIFFERENT ID, SAME FEE!\r
\r
        // 1. In HashSet (Uses equals & hashCode):\r
        Set<StudentFeeAccount> hashSet = new HashSet<>();\r
        hashSet.add(acc1);\r
        hashSet.add(acc2); // Admitted because studentId 101 != 102!\r
        System.out.println(">>> 1. HashSet Evaluation (Uses equals):");\r
        System.out.println("  HashSet Size : " + hashSet.size() + " (Both admitted because IDs are different!)");\r
\r
        // 2. In TreeSet (Uses compareTo == 0, IGNORES equals/hashCode!):\r
        Set<StudentFeeAccount> treeSet = new TreeSet<>();\r
        treeSet.add(acc1);\r
        boolean addedAcc2 = treeSet.add(acc2); // REJECTED because compareTo returned 0 (same fee ₹5000)!\r
        System.out.println("\\n>>> 2. TreeSet Evaluation (Uses compareTo):");\r
        System.out.println("  Was acc2 admitted into TreeSet? : " + addedAcc2 + " (REJECTED!)");\r
        System.out.println("  TreeSet Size                    : " + treeSet.size() + " (Tuhina was dropped!)");\r
\r
        System.out.println("\\n>>> THE CRITICAL ARCHITECTURAL DIFFERENCE:");\r
        System.out.println("  1. HashSet/LinkedHashSet enforce uniqueness via 'equals()' and 'hashCode()'.");\r
        System.out.println("  2. TreeSet enforces uniqueness SOLELY via 'compareTo() == 0' or 'compare() == 0'.");\r
        System.out.println("  3. Effective Java Warning: Always ensure compareTo() is CONSISTENT WITH equals() to avoid silent data loss!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 11: TreeSet compareTo Uniqueness Trap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TREESET UNIQUENESS RULE:\r
   - Ignores 'equals()' and 'hashCode()'.\r
   - Uniqueness determined SOLELY by: 'compareTo(other) == 0'.\r
   - If compareTo is inconsistent with equals, silent data loss occurs.\r
   - Golden Rule: Ensure '(x.compareTo(y) == 0) == (x.equals(y))'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why does 'TreeSet' completely ignore an object's 'equals()' and 'hashCode()' methods when checking for duplicates?",shortAnswer:"Because TreeSet is backed by a Red-Black binary search tree (TreeMap). To maintain sorted tree invariants, tree traversal and node placement are driven entirely by 'Comparable.compareTo()' or 'Comparator.compare()'. If 'compareTo()' returns 0, the tree treats the two nodes as duplicate keys and skips insertion, completely ignoring whether 'equals()' returns true or false.",explanation:"Effective Java Item 14: Consider implementing Comparable (consistency with equals).",hint:"TreeSet uses compareTo()/compare() == 0 for both ordering and uniqueness, completely ignoring equals().",level:"Advanced",codeExample:"if (c.compare(key, t.key) == 0) return t.setValue(value); // TreeSet duplicate check"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"compareTo vs equals Trap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TreeSet Does ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NOT"})," Use ",e.jsx("code",{className:"text-rose-400 font-mono",children:"equals/hashCode"}),": ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compareTo() == 0"})," Dictates Uniqueness"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Avoid silent data loss: discovering why TreeSet ignores ",e.jsx("code",{className:"text-rose-400 font-mono",children:"equals()"})," and relies exclusively on ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"compareTo() == 0"})," to evaluate duplicate membership."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TreeSetCompareToUniquenessTrapDemo.java",highlightLines:[7,10,20,21,28,29,44,45,52,53]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"TreeSet Uniqueness Trap FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_003 Topic 11: TreeSet compareTo vs equals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic11_treeset_compareto_vs_equals_note.txt"})}),e.jsx(a,{note:"This is one of the biggest gotchas in Java! If two different students have the exact same fee of ₹5000, and your compareTo() only compares fees, TreeSet will think they are duplicates and DROP the second student completely! Always include unique IDs in compareTo()! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 12: NavigableSet Complete Query Method Suite: Proximity, Sub-Ranges & Polls\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.NavigableSet;\r
import java.util.TreeSet;\r
\r
public class NavigableSetQueryMethodsSuiteDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: NavigableSet COMPLETE QUERY METHODS SUITE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NavigableSet<Integer> taxThresholds = new TreeSet<>();\r
        taxThresholds.addAll(Set.of(10000, 25000, 50000, 75000, 100000, 150000));\r
\r
        System.out.println(">>> Base Sorted Thresholds: " + taxThresholds);\r
\r
        // 1. Proximity Lookups:\r
        System.out.println("\\n>>> 1. Proximity Navigation around 50,000:");\r
        System.out.println("  lower(50000)   (< 50000)  : ₹" + taxThresholds.lower(50000));\r
        System.out.println("  floor(50000)   (<= 50000) : ₹" + taxThresholds.floor(50000));\r
        System.out.println("  ceiling(50000) (>= 50000) : ₹" + taxThresholds.ceiling(50000));\r
        System.out.println("  higher(50000)  (> 50000)  : ₹" + taxThresholds.higher(50000));\r
\r
        // 2. Sub-Range Views with Inclusive/Exclusive Flags:\r
        System.out.println("\\n>>> 2. Sub-Range Views (subSet, headSet, tailSet):");\r
        System.out.println("  subSet(25000, true, 75000, true) : " + taxThresholds.subSet(25000, true, 75000, true));\r
        System.out.println("  headSet(50000, false) (strictly < 50k) : " + taxThresholds.headSet(50000, false));\r
        System.out.println("  tailSet(75000, true)  (>= 75k)         : " + taxThresholds.tailSet(75000, true));\r
\r
        // 3. Extreme Extraction via pollFirst() and pollLast():\r
        System.out.println("\\n>>> 3. Extreme Extraction (pollFirst & pollLast):");\r
        System.out.println("  Lowest Polled & Removed  : ₹" + taxThresholds.pollFirst());\r
        System.out.println("  Highest Polled & Removed : ₹" + taxThresholds.pollLast());\r
        System.out.println("  Remaining Set Elements   : " + taxThresholds);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 12: NavigableSet Query Suite\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. QUERY METHOD SUITE:\r
   - lower(e) / higher(e) → strictly < / >.\r
   - floor(e) / ceiling(e) → <= / >=.\r
   - subSet(from, fInc, to, tInc) → configurable range view.\r
   - headSet(to, inc) & tailSet(from, inc).\r
   - pollFirst() / pollLast() → retrieve & remove extremes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is the difference between 'subSet(from, to)' from SortedSet and 'subSet(from, fromInclusive, to, toInclusive)' from NavigableSet?",shortAnswer:"The older 'SortedSet.subSet(from, to)' is strictly fixed to 'half-open' intervals (from is inclusive, to is exclusive). In contrast, 'NavigableSet.subSet(from, fromInc, to, toInc)' allows explicit boolean configuration for whether the start and end boundaries are inclusive or exclusive, offering full mathematical flexibility.",explanation:"Enhanced range view APIs introduced with java.util.NavigableSet.",hint:"NavigableSet allows explicit boolean flags to specify whether from and to bounds are inclusive.",level:"Intermediate",codeExample:"set.subSet(10, true, 50, true); // Fully closed interval [10, 50]"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Query Suite"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"NavigableSet"})," Complete Query Suite: Proximity, Ranges & Polls"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Execute advanced range queries: mastering boundary-inclusive interval slicing (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"subSet"}),"), threshold lookups, and atomic extreme element extraction (",e.jsx("code",{className:"text-sky-300 font-mono",children:"pollFirst"})," / ",e.jsx("code",{className:"text-purple-300 font-mono",children:"pollLast"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"NavigableSetQueryMethodsSuiteDemo.java",highlightLines:[7,10,18,19,20,21,26,27,28,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Query Suite FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_003 Topic 12: NavigableSet Query Suite",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic12_navigableset_query_suite_note.txt"})}),e.jsx(a,{note:"With NavigableSet, you can pull sub-ranges with exact inclusive/exclusive control (like fetching all students between marks 60 and 90 inclusive) with zero manual loop filtering! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 13: TreeSet Performance: O(log n) Time Complexity & Self-Balancing Tree Invariants\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.TreeSet;\r
\r
public class TreeSetLogNPerformanceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: TreeSet O(log n) PERFORMANCE PROFILE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TreeSet<Integer> scoreTree = new TreeSet<>();\r
        int elementCount = 100_000;\r
        for (int i = 0; i < elementCount; i++) scoreTree.add(i);\r
\r
        // 1. O(log n) MEMBERSHIP LOOKUP:\r
        long t1 = System.nanoTime();\r
        boolean found = scoreTree.contains(88888); // Tree height <= 2 * log2(100,000) ~ 33 node visits maximum!\r
        long t2 = System.nanoTime();\r
\r
        System.out.printf(">>> 1. O(log n) Tree Lookup: Element found=%b (Time: %d ns)%n", found, (t2 - t1));\r
\r
        System.out.println("\\n>>> MATHEMATICAL COMPLEXITY OF RED-BLACK TREES:");\r
        System.out.println("  - Element Count (n) : 100,000");\r
        System.out.println("  - Binary log2(n)    : ~17 levels");\r
        System.out.println("  - Max Tree Height   : 2 * log2(n + 1) = ~34 comparisons maximum!");\r
        System.out.println("  - While HashSet is O(1) average, TreeSet guarantees O(log n) in BOTH average AND worst cases!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 13: TreeSet O(log n) Performance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TREESET PERFORMANCE:\r
   - add(), remove(), contains() → O(log n).\r
   - Driven by Red-Black tree height.\r
   - For 100,000 elements: at most ~34 node visits.\r
   - Continuous sorted order maintained at all times.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why does 'TreeSet' provide O(log n) time complexity for basic operations instead of O(1)?",shortAnswer:"Because 'TreeSet' is a balanced binary search tree rather than a hash table. To find, insert, or delete an element, the algorithm starts at the root node and compares keys, traversing down the tree height. In a self-balancing Red-Black tree with 'n' elements, the tree height is mathematically capped at 2 * log2(n + 1), guaranteeing O(log n) time for both average and worst cases while maintaining continuous sorted order.",explanation:"Fundamental trade-off between hash-based and tree-based data structures.",hint:"Tree traversal steps down the balanced tree height, which is mathematically bounded by O(log n).",level:"Intermediate",codeExample:"treeSet.contains(key); // Maximum ~34 node comparisons for 100,000 elements"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"O(log n) Complexity"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TreeSet Performance: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"O(log n)"})," Time Complexity & Tree Height Guarantees"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze logarithmic tree bounds: calculating maximum Red-Black tree heights and evaluating the trade-off between O(1) hash lookups and O(log n) continuous sorting."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"TreeSetLogNPerformanceDemo.java",highlightLines:[7,10,16,17,18,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"O(log n) Performance FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 007_003 Topic 13: TreeSet O(log n) Performance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic13_treeset_logn_performance_note.txt"})}),e.jsx(a,{note:"While HashSet is O(1), TreeSet is O(log n). For 1 million items, log₂(1,000,000) is only about 20 comparisons! That is still blazingly fast, and you get continuous sorted order for free! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 14: Comprehensive Set Matrix: HashSet vs LinkedHashSet vs TreeSet (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class SetImplementationsComparisonCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: HashSet vs LinkedHashSet vs TreeSet MATRIX (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE JAVA SET IMPLEMENTATION MATRIX:");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Feature           | HashSet           | LinkedHashSet     | TreeSet           |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Underlying Engine | HashMap (Array)   | LinkedHashMap     | TreeMap (RedBlack)|");\r
        System.out.println("| Iteration Order   | Unordered/Random  | Insertion Order   | Sorted Order      |");\r
        System.out.println("| Time Complexity   | O(1) Average      | O(1) Average      | O(log n) Absolute |");\r
        System.out.println("| Uniqueness Basis  | hashCode & equals | hashCode & equals | compareTo/compare |");\r
        System.out.println("| Null Permitted?   | YES (At most 1)   | YES (At most 1)   | NO (Throws NPE)   |");\r
        System.out.println("| Memory Footprint  | Low               | Medium (Pointers) | High (Tree Nodes) |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
\r
        System.out.println("\\n>>> 3 GOLDEN ARCHITECTURAL RULES FOR SETS:");\r
        System.out.println("  1. Default Choice   : Use 'HashSet' for maximum speed whenever ordering is irrelevant.");\r
        System.out.println("  2. Chronological Set: Use 'LinkedHashSet' when deduplicating streams or audit trails.");\r
        System.out.println("  3. Range/Sorted Set : Use 'TreeSet' when you need proximity queries (floor/ceiling) or sorted reports.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 007_003 SET IMPLEMENTATIONS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 14: Set Matrix Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 007_003 GRAND SUMMARY:\r
   - HashSet: O(1) hash bucket lookup; backed by HashMap + PRESENT.\r
   - Element Mutability Hazard: Never mutate hash fields after insertion.\r
   - LinkedHashSet: O(1) + guaranteed insertion ordering via before/after pointers.\r
   - TreeSet: O(log n) sorted Red-Black tree; backed by TreeMap.\r
   - compareTo() == 0 dictates TreeSet uniqueness (ignores equals).\r
   - Nulls: HashSet & LinkedHashSet permit 1 null; TreeSet prohibits null (NPE).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"Why does 'TreeSet' throw a 'NullPointerException' when attempting to insert 'null', whereas 'HashSet' and 'LinkedHashSet' permit at most one 'null'?",shortAnswer:"'HashSet' and 'LinkedHashSet' handle 'null' by assigning it a designated hash code of 0 (storing it in bucket 0 of the backing HashMap). In contrast, 'TreeSet' relies on 'compareTo()' or 'Comparator.compare()'. Invoking 'e.compareTo(null)' or 'null.compareTo(e)' causes a 'NullPointerException' because null cannot be compared against other elements.",explanation:"Fundamental null-safety design difference among Java Set implementations.",hint:"Null cannot be compared with compareTo()/compare(), triggering a NullPointerException in TreeSet.",level:"Intermediate",codeExample:"hashSet.add(null); // OK (size=1) | treeSet.add(null); // Throws NullPointerException!"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Set Matrix Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Comprehensive Set Matrix: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HashSet"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"LinkedHashSet"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"TreeSet"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize Java Set architectures: comparing ordering guarantees, time complexities, uniqueness mechanisms, and null support across the entire Set hierarchy."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"SetImplementationsComparisonCapstoneDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Set Capstone FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 007_003 Topic 14: Set Matrix Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic14_set_matrix_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 007_003! You now possess expert mastery of Java Sets—from HashSet's HashMap internals and PRESENT dummy value, to LinkedHashSet's chronological pointers and TreeSet's Red-Black binary search tree! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{A as T,I as a,w as b,k as c,R as d};
