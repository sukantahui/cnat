import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 5: The Mutability Hazard: Why Elements Placed in HashSet MUST Have Immutable Hash Fields\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.Objects;\r
import java.util.Set;\r
\r
class MutableStudentKey {\r
    private int id; // MUTABLE FIELD!\r
    private String name;\r
\r
    public MutableStudentKey(int id, String name) {\r
        this.id = id;\r
        this.name = name;\r
    }\r
\r
    public void setId(int id) { this.id = id; } // DANGEROUS MUTATOR!\r
\r
    @Override\r
    public int hashCode() { return Objects.hash(id); }\r
\r
    @Override\r
    public boolean equals(Object obj) {\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        MutableStudentKey other = (MutableStudentKey) obj;\r
        return this.id == other.id;\r
    }\r
\r
    @Override\r
    public String toString() { return "Student[id=" + id + ", name=" + name + "]"; }\r
}\r
\r
public class HashSetElementMutabilityHazardDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: MUTABILITY HAZARD IN HASH-BASED SETS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<MutableStudentKey> studentSet = new HashSet<>();\r
        MutableStudentKey student = new MutableStudentKey(101, "Swadeep Paul");\r
\r
        studentSet.add(student);\r
        System.out.println(">>> 1. Added student with ID 101:");\r
        System.out.println("  Contains student? : " + studentSet.contains(student) + " (Found in bucket for 101)");\r
\r
        // DANGEROUS MUTATION: Mutating the key AFTER storing it in the Set:\r
        student.setId(999);\r
        System.out.println("\\n>>> 2. Mutated Student ID from 101 -> 999:");\r
        System.out.println("  Contains student? : " + studentSet.contains(student) + " (LOST IN THE SET!)");\r
        System.out.println("  Set size          : " + studentSet.size() + " (Still contains 1 element, but unreachable!)");\r
\r
        System.out.println("\\n>>> WHY DID THE ELEMENT DISAPPEAR?");\r
        System.out.println("  1. When added, hashCode was calculated using id=101 -> placed in Bucket A.");\r
        System.out.println("  2. When id was mutated to 999, contains() recalculates hashCode using id=999 -> looks in Bucket B!");\r
        System.out.println("  3. Bucket B is EMPTY! The element is trapped in Bucket A forever (Memory Leak & Unreachable Object)!");\r
        System.out.println("  4. GOLDEN RULE: Fields used in equals/hashCode MUST be declared 'final' and immutable!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 5: Mutability Hazard in HashSets\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MUTABILITY HAZARD:\r
   - Never mutate fields used in 'hashCode()' or 'equals()'.\r
   - Mutating hash causes 'contains()' to look in the wrong bucket.\r
   - Object becomes trapped and unremovable (Memory Leak).\r
   - Solution: Declare all hash fields as 'final' (Immutable).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What catastrophic bug occurs if an object's fields used in 'hashCode()' are mutated after the object is inserted into a 'HashSet'?",shortAnswer:"The object becomes 'lost' (unreachable) inside the HashSet. When inserted, the object is placed into a bucket determined by its original hash code. When mutated, its new hash code points to a completely different bucket. Subsequent calls to 'contains(obj)' or 'remove(obj)' look in the new (wrong) bucket and return 'false', causing the element to be permanently trapped in the old bucket, creating a memory leak and phantom state.",explanation:"Effective Java Item 11 & Item 17: Minimize mutability.",hint:"The mutated hash points to a different bucket, making the object unfindable while still occupying memory.",level:"Advanced",codeExample:"student.setId(999); set.contains(student); // returns FALSE! Object is lost!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Mutability Hazard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Mutability Hazard: Why Elements Placed in HashSet ",e.jsx("code",{className:"text-rose-400 font-mono",children:"MUST"})," Be Immutable"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Examine dangerous memory leaks: observing how mutating key fields after insertion traps objects in obsolete hash buckets, making them unfindable and unremovable."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"HashSetElementMutabilityHazardDemo.java",highlightLines:[7,10,16,17,36,37,42,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Mutability Hazard FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 007_003 Topic 5: Mutability Hazard in HashSets",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic5_mutability_hazard_note.txt"})}),e.jsx(a,{note:"Never use a mutable object as a Set element or Map key! If someone changes the student ID later, the hash code changes, and Java will look in the wrong bucket, making your object completely lost inside memory! Always make key fields final! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 6: java.util.LinkedHashSet: Maintaining Insertion Order via Doubly Linked Bucket Pointers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.LinkedHashSet;\r
import java.util.Set;\r
\r
public class LinkedHashSetDoublyLinkedBucketDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: LinkedHashSet DOUBLY LINKED POINTERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. STANDARD HashSet (Unordered Hash Distribution):\r
        Set<String> unorderedHashSet = new HashSet<>();\r
        unorderedHashSet.add("Barrackpore (Admission 1)");\r
        unorderedHashSet.add("Naihati (Admission 2)");\r
        unorderedHashSet.add("Shyamnagar (Admission 3)");\r
        unorderedHashSet.add("Ichapur (Admission 4)");\r
\r
        System.out.println(">>> 1. Standard HashSet (Random Hash Table Bucket Order):");\r
        System.out.println("  " + unorderedHashSet);\r
\r
        // 2. LinkedHashSet (Maintains Strict Insertion Order):\r
        Set<String> orderedLinkedHashSet = new LinkedHashSet<>();\r
        orderedLinkedHashSet.add("Barrackpore (Admission 1)");\r
        orderedLinkedHashSet.add("Naihati (Admission 2)");\r
        orderedLinkedHashSet.add("Shyamnagar (Admission 3)");\r
        orderedLinkedHashSet.add("Ichapur (Admission 4)");\r
\r
        System.out.println("\\n>>> 2. LinkedHashSet (Insertion Order 100% Guaranteed):");\r
        System.out.println("  " + orderedLinkedHashSet);\r
\r
        System.out.println("\\n>>> HOW LinkedHashSet MAINTAINS INSERTION ORDER:");\r
        System.out.println("  1. Backed by 'LinkedHashMap' (which extends HashMap).");\r
        System.out.println("  2. Every entry is an 'Entry<K,V>' that contains two extra pointers: 'Entry before, after'.");\r
        System.out.println("  3. A global doubly-linked list threads through all entries across buckets, making iteration order strictly chronological!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 6: LinkedHashSet Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINKEDHASHSET ARCHITECTURE:\r
   - Backed by 'LinkedHashMap'.\r
   - Nodes contain 'before' and 'after' pointers.\r
   - Threads a doubly-linked list through hash buckets.\r
   - O(1) lookup speed + 100% guaranteed insertion ordering.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does 'java.util.LinkedHashSet' maintain strict insertion order while still providing O(1) hash performance?",shortAnswer:"'LinkedHashSet' is backed by an internal 'LinkedHashMap'. In addition to placing nodes into standard hash table buckets for O(1) lookup, each node contains two additional pointers ('before' and 'after'). These pointers link all elements into a global doubly-linked list reflecting insertion sequence. Iteration traverses this linked list in chronological order, while lookups jump directly to hash buckets.",explanation:"Hybrid data structure combining hash buckets with a doubly-linked list.",hint:"Uses a global doubly-linked list (before/after pointers) threading through all hash bucket nodes.",level:"Intermediate",codeExample:"Set<String> set = new LinkedHashSet<>(); // O(1) + predictable insertion order"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"LinkedHashSet Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.LinkedHashSet"}),": Doubly Linked Bucket Pointers & Insertion Ordering"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover hybrid hash architectures: analyzing how LinkedHashSet embeds a global doubly-linked list (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"before"})," / ",e.jsx("code",{className:"text-sky-300 font-mono",children:"after"}),") across hash buckets to maintain insertion sequence."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"LinkedHashSetDoublyLinkedBucketDemo.java",highlightLines:[7,10,16,17,24,25,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LinkedHashSet FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 007_003 Topic 6: LinkedHashSet Internals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic6_linkedhashset_internals_note.txt"})}),e.jsx(a,{note:"If you want the O(1) speed and uniqueness of a HashSet, but you need elements to stay in the exact order they arrived (like an audit trail), LinkedHashSet is the perfect data structure! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 7: When to Use LinkedHashSet: Deduplicating Lists While Preserving Original Sequence\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.LinkedHashSet;\r
import java.util.List;\r
\r
public class DeduplicatePreservingOrderDemo {\r
\r
    // High-performance one-liner to deduplicate a List while keeping original order:\r
    public static <T> List<T> removeDuplicatesPreservingOrder(List<T> originalList) {\r
        // LinkedHashSet strips duplicates in O(n) while preserving exact first-seen order:\r
        return new ArrayList<>(new LinkedHashSet<>(originalList));\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: DEDUPLICATING WITH LinkedHashSet - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> rawSubmissions = List.of(\r
                "Swadeep Paul (Barrackpore)",\r
                "Tuhina Das (Naihati)",\r
                "Swadeep Paul (Barrackpore)", // Duplicate\r
                "Abhronila Das (Shyamnagar)",\r
                "Tuhina Das (Naihati)",       // Duplicate\r
                "Debangshu Mukherjee (Ichapur)"\r
        );\r
\r
        System.out.println(">>> 1. Raw Input List with Duplicates:");\r
        for (int i = 0; i < rawSubmissions.size(); i++) {\r
            System.out.printf("  Pos %d: %s%n", i, rawSubmissions.get(i));\r
        }\r
\r
        List<String> cleanedList = removeDuplicatesPreservingOrder(rawSubmissions);\r
\r
        System.out.println("\\n>>> 2. Cleaned List (Deduplicated & Original Sequence Preserved):");\r
        for (int i = 0; i < cleanedList.size(); i++) {\r
            System.out.printf("  Pos %d: %s%n", i, cleanedList.get(i));\r
        }\r
\r
        System.out.println("\\n>>> 3 IDEAL USE CASES FOR LinkedHashSet:");\r
        System.out.println("  1. Deduplicating Input Streams: Removing duplicates while keeping user's chronological submission order.");\r
        System.out.println("  2. LRU Caches                 : LinkedHashSet/LinkedHashMap access-order mode for cache eviction.");\r
        System.out.println("  3. Deterministic Testing       : Test assertions that require predictable iteration output.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 7: Deduplicating with LinkedHashSet\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEDUPLICATION IDIOM:\r
   - 'new ArrayList<>(new LinkedHashSet<>(list))'.\r
   - O(n) time complexity.\r
   - Eliminates duplicate entries.\r
   - Guarantees original first-seen chronological order.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is the most idiomatic O(n) one-liner in Java to remove duplicates from a 'List<T>' while strictly preserving element arrival order?",shortAnswer:"The canonical one-liner is: 'new ArrayList<>(new LinkedHashSet<>(list))'. Passing the list into 'LinkedHashSet' removes duplicates in O(n) time while maintaining the first-seen insertion order. Passing that set back into 'new ArrayList<>()' returns a clean indexed list.",explanation:"Classic Java interview and enterprise coding pattern.",hint:"'new ArrayList<>(new LinkedHashSet<>(list))' removes duplicates and preserves order in O(n) time.",level:"Beginner",codeExample:"List<String> unique = new ArrayList<>(new LinkedHashSet<>(duplicates));"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Deduplication Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When to Use ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LinkedHashSet"}),": Deduplicating Lists While Preserving Sequence"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply production design idioms: constructing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(n)"})," list deduplication pipelines that remove duplicates while strictly preserving first-seen chronological order."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"DeduplicatePreservingOrderDemo.java",highlightLines:[7,10,11,12,13,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Deduplication FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_003 Topic 7: Deduplicating with LinkedHashSet",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic7_deduplicate_linkedhashset_note.txt"})}),e.jsx(a,{note:"If an interviewer asks: 'How do you remove duplicates from a List while keeping the exact same order?', write 'new ArrayList<>(new LinkedHashSet<>(list))'! It is clean, elegant, and executes in linear O(n) time! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 8: The java.util.SortedSet & java.util.NavigableSet Interface Contracts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.NavigableSet;\r
import java.util.SortedSet;\r
import java.util.TreeSet;\r
\r
public class SortedSetAndNavigableSetContractsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SortedSet & NavigableSet INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NavigableSet<Integer> studentScores = new TreeSet<>();\r
        studentScores.addAll(Set.of(45, 62, 78, 85, 92, 98));\r
\r
        // 1. SortedSet Methods (first, last, subSet, headSet, tailSet):\r
        SortedSet<Integer> sortedView = studentScores;\r
        System.out.println(">>> 1. SortedSet Core Queries:");\r
        System.out.println("  Lowest Score (first())  : " + sortedView.first());\r
        System.out.println("  Highest Score (last())  : " + sortedView.last());\r
        System.out.println("  SubSet [62 to 92)       : " + sortedView.subSet(62, 92)); // 62 inclusive, 92 exclusive\r
\r
        // 2. NavigableSet Navigation Methods (closest match queries):\r
        System.out.println("\\n>>> 2. NavigableSet Proximity Lookups:");\r
        System.out.println("  Scores: " + studentScores);\r
        System.out.println("  lower(85)   (strictly < 85) : " + studentScores.lower(85));\r
        System.out.println("  floor(85)   (<= 85)         : " + studentScores.floor(85));\r
        System.out.println("  ceiling(80) (>= 80)         : " + studentScores.ceiling(80));\r
        System.out.println("  higher(85)  (strictly > 85) : " + studentScores.higher(85));\r
\r
        // 3. Descending Reversal:\r
        System.out.println("\\n>>> 3. Reverse View (descendingSet()):");\r
        System.out.println("  Descending Scores : " + studentScores.descendingSet());\r
\r
        System.out.println("\\n>>> INTERFACE INHERITANCE HIERARCHY:");\r
        System.out.println("  java.util.Collection<E>");\r
        System.out.println("    └── java.util.Set<E>");\r
        System.out.println("          └── java.util.SortedSet<E>     (first, last, headSet, tailSet)");\r
        System.out.println("                └── java.util.NavigableSet<E> (lower, floor, ceiling, higher, pollFirst, descendingSet)");\r
        System.out.println("                      └── java.util.TreeSet<E>");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 8: SortedSet & NavigableSet Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NAVIGABLESET CONTRACT:\r
   - Extends 'SortedSet'.\r
   - 'lower(e)' / 'higher(e)': strictly less/greater.\r
   - 'floor(e)' / 'ceiling(e)': less-or-equal / greater-or-equal.\r
   - 'pollFirst()' / 'pollLast()': retrieve & remove extremes.\r
   - 'descendingSet()': reverse view in O(1) time.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What capabilities did 'java.util.NavigableSet' add to Java 6 on top of the older 'SortedSet' interface?",shortAnswer:"'NavigableSet' added closest-match search methods: 'lower(e)' (< e), 'floor(e)' (<= e), 'ceiling(e)' (>= e), and 'higher(e)' (> e). It also added retrieval and removal methods: 'pollFirst()' and 'pollLast()', as well as reverse traversal views: 'descendingSet()' and 'descendingIterator()'.",explanation:"Introduced in Java 6 to complete the sorted collections API.",hint:"Adds lower, floor, ceiling, higher, pollFirst/pollLast, and descendingSet views.",level:"Intermediate",codeExample:"set.floor(80); // <= 80 | set.ceiling(80); // >= 80 | set.descendingSet();"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"NavigableSet Interface"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"SortedSet"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"NavigableSet"})," Interfaces: Proximity & Range Queries"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master sorted collection navigation: utilizing proximity queries (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"floor"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ceiling"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"lower"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"higher"}),") and descending set views."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"SortedSetAndNavigableSetContractsDemo.java",highlightLines:[7,10,19,20,21,27,28,29,30,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"NavigableSet FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 007_003 Topic 8: SortedSet & NavigableSet",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic8_sortedset_and_navigableset_note.txt"})}),e.jsx(a,{note:"If you need to find the closest number, nearest date, or score threshold, NavigableSet's 'floor()' and 'ceiling()' methods are like magic! They do binary search in O(log n) time! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 9: java.util.TreeSet Internal Mechanics: Backed by a Red-Black Binary Search Tree (TreeMap)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.NavigableMap;\r
import java.util.TreeSet;\r
\r
public class TreeSetRedBlackTreeInternalsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: TreeSet RED-BLACK TREE (TreeMap) INTERNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TreeSet<Integer> rollTree = new TreeSet<>();\r
        rollTree.add(104);\r
        rollTree.add(101);\r
        rollTree.add(108);\r
        rollTree.add(102);\r
\r
        // Inspecting private transient NavigableMap<E,Object> m field in TreeSet:\r
        Field mapField = TreeSet.class.getDeclaredField("m");\r
        mapField.setAccessible(true);\r
        NavigableMap<?, ?> internalTreeMap = (NavigableMap<?, ?>) mapField.get(rollTree);\r
\r
        System.out.println(">>> 1. Reflecting Inside TreeSet's Internal State:");\r
        System.out.println("  TreeSet Class            : " + rollTree.getClass().getName());\r
        System.out.println("  Internal Backing Map     : " + internalTreeMap.getClass().getName());\r
        System.out.println("  Internal TreeMap Entries : " + internalTreeMap);\r
\r
        System.out.println("\\n>>> HOW TreeSet WORKS INTERNALLY:");\r
        System.out.println("  1. Backed by TreeMap: Just like HashSet uses HashMap, TreeSet is backed by 'java.util.TreeMap'!");\r
        System.out.println("  2. Red-Black Tree Data Structure: TreeMap is a self-balancing binary search tree.");\r
        System.out.println("  3. Guaranteed Height Balance   : The tree never degenerates into a linear linked list.");\r
        System.out.println("  4. Automatic Sorting           : In-order traversal naturally yields elements in sorted ascending order.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 9: TreeSet Red-Black Tree Internals\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TREESET INTERNALS:\r
   - Backed by 'private transient NavigableMap<E, Object> m;' (TreeMap).\r
   - Red-Black self-balancing Binary Search Tree.\r
   - Guaranteed O(log n) performance for add, remove, contains.\r
   - In-order tree traversal provides automatic sorted sequence.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What exact data structure powers 'java.util.TreeSet' internally, and what algorithmic guarantees does it provide?",shortAnswer:"'java.util.TreeSet' is backed internally by a 'java.util.TreeMap', which is a self-balancing Red-Black Binary Search Tree. This guarantees O(log n) time complexity for basic operations ('add', 'remove', 'contains') and ensures that elements remain perpetually sorted according to natural ordering or a custom Comparator.",explanation:"Core architecture of Java's sorted set implementation.",hint:"Backed by TreeMap, which is a self-balancing Red-Black Binary Search Tree providing O(log n) operations.",level:"Intermediate",codeExample:"private transient NavigableMap<E,Object> m; // Backed by TreeMap"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Red-Black Tree Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.TreeSet"})," Internal Mechanics: Backed by a Red-Black Tree (",e.jsx("code",{className:"text-purple-400 font-mono",children:"TreeMap"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace Red-Black binary search tree mechanics: inspecting TreeSet's internal ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"TreeMap"})," backing instance and exploring self-balancing node rotations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"TreeSetRedBlackTreeInternalsDemo.java",highlightLines:[7,10,16,17,20,21,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"TreeSet Internals FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 007_003 Topic 9: TreeSet Red-Black Tree Internals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic9_treeset_red_black_tree_note.txt"})}),e.jsx(a,{note:"Just like HashSet delegates to HashMap, TreeSet delegates to TreeMap! The Red-Black tree keeps itself balanced so tree searches never slow down! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{w as T,A as a,L as b,E as c,M as d};
