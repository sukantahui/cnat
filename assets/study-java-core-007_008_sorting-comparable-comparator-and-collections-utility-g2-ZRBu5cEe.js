import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 10: The java.util.Collections Utility Class: Static Powerhouse Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class CollectionsUtilityClassOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: java.util.Collections UTILITY POWERHOUSE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 PILLARS OF java.util.Collections:");\r
        System.out.println("  1. Polymorphic Algorithms  : 'sort()', 'binarySearch()', 'reverse()', 'shuffle()', 'swap()'.");\r
        System.out.println("  2. Statistical Analysis    : 'min()', 'max()', 'frequency()', 'disjoint()'.");\r
        System.out.println("  3. Synchronized Wrappers   : 'synchronizedList()', 'synchronizedSet()', 'synchronizedMap()'.");\r
        System.out.println("  4. Immutability Wrappers   : 'unmodifiableList()', 'unmodifiableSet()', 'unmodifiableMap()'.");\r
        System.out.println("  5. Empty & Singleton Factory: 'emptyList()', 'singletonList()', 'emptyMap()'.");\r
\r
        System.out.println("\\n>>> ARCHITECTURAL DESIGN OF java.util.Collections:");\r
        System.out.println("  - It is a non-instantiable utility class (private constructor: 'private Collections() {}').");\r
        System.out.println("  - Consists exclusively of static polymorphic methods that operate on or return Collections.");\r
        System.out.println("  - DO NOT CONFUSE: 'Collection' (Interface) vs 'Collections' (Utility Class)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 10: Collections Utility Class Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COLLECTIONS UTILITY CLASS:\r
   - 'java.util.Collections' (plural).\r
   - Non-instantiable static utility class.\r
   - Distinct from 'Collection' (interface).\r
   - Contains algorithms, wrappers, and singleton factories.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,a=[{question:"What is the crucial difference between 'java.util.Collection' and 'java.util.Collections' in Java?",shortAnswer:"'java.util.Collection' is the root generic INTERFACE for list, set, and queue data structures in the Java Collections Framework hierarchy. In contrast, 'java.util.Collections' (plural) is a non-instantiable static UTILITY CLASS consisting entirely of static polymorphic algorithms, wrappers, and factory methods (such as 'sort()', 'unmodifiableList()', 'synchronizedMap()').",explanation:"Fundamental Java vocabulary question in interviews.",hint:"Collection is the root interface; Collections is the static utility class containing helper algorithms.",level:"Beginner",codeExample:"Collection<String> c = new ArrayList<>(); Collections.sort((List<String>) c);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Collections Utility"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Collections"})," Utility Class: Static Powerhouse Architecture"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Explore the standard utility toolkit: understanding the 5 functional pillars of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.Collections"})," and contrasting ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Collection"})," (interface) with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Collections"})," (utility class)."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"CollectionsUtilityClassOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17,21,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collections Utility FAQs",questions:a})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 007_008 Topic 10: Collections Utility Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic10_collections_utility_overview_note.txt"})}),e.jsx(o,{note:"Never confuse 'Collection' with 'Collections'! Collection is an interface that classes like ArrayList implement; Collections is a helper class full of static tools like sort(), reverse(), and shuffle()! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 11: Core Algorithms: sort(), binarySearch(), reverse(), shuffle(), and swap()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
\r
public class CollectionsAlgorithmsSuiteDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: Collections ALGORITHMS SUITE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRolls = new ArrayList<>(List.of(\r
                "Swadeep", "Tuhina", "Abhronila", "Debangshu", "Sourav"\r
        ));\r
\r
        // 1. sort() & reverse():\r
        Collections.sort(studentRolls);\r
        System.out.println(">>> 1. Sorted Alphabetically: " + studentRolls);\r
\r
        Collections.reverse(studentRolls);\r
        System.out.println(">>> 2. Reversed Sequence    : " + studentRolls);\r
\r
        // 2. binarySearch() (Pre-condition: list MUST be sorted in ascending order!):\r
        Collections.sort(studentRolls); // Re-sorting ascending\r
        int foundIndex = Collections.binarySearch(studentRolls, "Swadeep");\r
        int missingIndex = Collections.binarySearch(studentRolls, "Priyanka");\r
\r
        System.out.println("\\n>>> 3. binarySearch() Execution:");\r
        System.out.println("  'Swadeep' found at index   : " + foundIndex);\r
        System.out.println("  'Priyanka' missing result  : " + missingIndex + " (Negative insertion point: -1)");\r
\r
        // 3. swap() & shuffle():\r
        Collections.swap(studentRolls, 0, studentRolls.size() - 1);\r
        System.out.println("\\n>>> 4. Swapped First & Last : " + studentRolls);\r
\r
        Collections.shuffle(studentRolls); // Pseudo-random permutation\r
        System.out.println(">>> 5. Shuffled Randomly    : " + studentRolls);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 11: Collections Algorithms Suite\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE ALGORITHMS:\r
   - 'Collections.sort(list)' → sorts list in-place (TimSort).\r
   - 'Collections.reverse(list)' → reverses list in-place.\r
   - 'Collections.binarySearch(list, key)' → O(log n) lookup (must be sorted!).\r
   - 'Collections.swap(list, i, j)' → swaps elements at indices i and j.\r
   - 'Collections.shuffle(list)' → pseudo-random permutation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the mandatory prerequisite before calling 'Collections.binarySearch(list, key)', and what does a negative return value indicate?",shortAnswer:"1. 'Prerequisite': the list MUST be sorted in ascending order according to natural ordering or the specified Comparator prior to calling 'binarySearch()'. If unsorted, the result is undefined. 2. 'Negative Return Value': if the element is not found, binarySearch returns '(-(insertion point) - 1)', indicating the exact index where the key would be inserted while preserving sort order.",explanation:"Classic binary search algorithm contract in java.util.Collections.",hint:"Must be sorted first; returns negative index '(-(insertion point) - 1)' if key is absent.",level:"Intermediate",codeExample:'Collections.sort(list); int idx = Collections.binarySearch(list, "Target");'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Collections Algorithms"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Algorithms: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"sort()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"binarySearch()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"reverse()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"shuffle()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply polymorphic collection algorithms: mastering ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(log n)"})," binary search prerequisite rules, in-place sequence reversals, element swaps, and random permutations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CollectionsAlgorithmsSuiteDemo.java",highlightLines:[7,10,16,17,21,22,28,29,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collections Algorithms FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 007_008 Topic 11: Collections Algorithms",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic11_collections_algorithms_note.txt"})}),e.jsx(o,{note:"Remember: You MUST sort a list before calling 'Collections.binarySearch()'! If the list is unsorted, binarySearch will return random, incorrect results! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 12: Statistical Analysis: Collections.min(), max(), frequency(), and disjoint()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.Set;\r
\r
public class CollectionsStatisticalAnalysisDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: Collections STATISTICAL ANALYSIS METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> feeReceipts = List.of(5000, 8500, 5000, 12000, 5000, 9500);\r
\r
        // 1. min() and max():\r
        int lowestFee = Collections.min(feeReceipts);\r
        int highestFee = Collections.max(feeReceipts);\r
\r
        System.out.println(">>> 1. Extremes (min & max):");\r
        System.out.println("  Lowest Fee Receipt  : ₹" + lowestFee);\r
        System.out.println("  Highest Fee Receipt : ₹" + highestFee);\r
\r
        // 2. frequency(): Counting Occurrences of a Target Value:\r
        int count5000 = Collections.frequency(feeReceipts, 5000);\r
        System.out.println("\\n>>> 2. Frequency Analysis:");\r
        System.out.println("  Number of ₹5,000 receipts : " + count5000 + " occurrences");\r
\r
        // 3. disjoint(): Testing if Two Collections Share Zero Common Elements:\r
        Set<String> barrackporeCourses = Set.of("Java Core", "Spring Boot", "GST & Taxation");\r
        Set<String> medicalCourses = Set.of("Anatomy", "Pharmacology");\r
        Set<String> commerceCourses = Set.of("GST & Taxation", "Auditing");\r
\r
        boolean isDisjointMedical = Collections.disjoint(barrackporeCourses, medicalCourses);\r
        boolean isDisjointCommerce = Collections.disjoint(barrackporeCourses, commerceCourses);\r
\r
        System.out.println("\\n>>> 3. Set Intersection Analysis (Collections.disjoint):");\r
        System.out.println("  Barrackpore vs Medical  (Disjoint?): " + isDisjointMedical + " (Zero shared courses)");\r
        System.out.println("  Barrackpore vs Commerce (Disjoint?): " + isDisjointCommerce + " (Shares 'GST & Taxation'!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 12: Collections Statistical Analysis\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATISTICAL METHODS:\r
   - 'Collections.min(c)' / 'max(c)': find extreme elements in O(n).\r
   - 'Collections.frequency(c, obj)': count occurrences in 1 pass.\r
   - 'Collections.disjoint(c1, c2)': returns true if no common elements exist.\r
   - Works uniformly across all Collection types (List, Set, Queue).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What does 'Collections.disjoint(c1, c2)' do and when does it return true?",shortAnswer:"'Collections.disjoint(c1, c2)' tests whether two collections have NO elements in common (i.e. their mathematical intersection is empty). It returns 'true' if the two specified collections share zero identical elements; and returns 'false' if they contain at least one common element.",explanation:"Standard set analysis method in java.util.Collections.",hint:"Returns true if c1 and c2 have zero common elements (empty intersection).",level:"Beginner",codeExample:"boolean emptyIntersection = Collections.disjoint(listA, listB);"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Statistical Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Statistical Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"min()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"max()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"frequency()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"disjoint()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Execute fast collection metrics: extracting extremes (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"min/max"}),"), computing element occurrences (",e.jsx("code",{className:"text-amber-300 font-mono",children:"frequency"}),"), and testing disjoint set intersections."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CollectionsStatisticalAnalysisDemo.java",highlightLines:[7,10,16,17,22,23,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Statistical Analysis FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_008 Topic 12: Collections Statistical Analysis",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic12_collections_statistical_analysis_note.txt"})}),e.jsx(o,{note:"'Collections.frequency(list, item)' is a lifesaver! Instead of writing a manual for-loop to count how many times an item appears, just call frequency() in one clean line! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 13: Synchronized Wrappers: Collections.synchronizedList/Set/Map & The Iteration Mutex Trap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.Iterator;\r
import java.util.List;\r
\r
public class SynchronizedWrappersDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: Collections SYNCHRONIZED WRAPPERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Wrapping unsynchronized ArrayList with a synchronized decorator:\r
        List<String> rawList = new ArrayList<>();\r
        List<String> syncList = Collections.synchronizedList(rawList);\r
\r
        syncList.add("Barrackpore Central");\r
        syncList.add("Naihati Junction");\r
\r
        System.out.println(">>> 1. Synchronized List State: " + syncList);\r
\r
        // 2. THE CRITICAL ITERATION MUTEX TRAP:\r
        // Individual methods (add, get, remove) are synchronized internally on 'this' mutex,\r
        // BUT compound iteration MUST be explicitly synchronized by the user!\r
        System.out.println("\\n>>> 2. Mandatory Explicit Synchronization During Iteration:");\r
        synchronized (syncList) { // MUST acquire lock on syncList manually!\r
            Iterator<String> it = syncList.iterator();\r
            while (it.hasNext()) {\r
                System.out.println("  Thread-Safe Iteration Item: " + it.next());\r
            }\r
        } // Lock released\r
\r
        System.out.println("\\n>>> WHY MANUAL SYNCHRONIZATION IS REQUIRED FOR ITERATION:");\r
        System.out.println("  - The iterator returned by 'syncList.iterator()' does NOT hold the lock across multiple hasNext()/next() calls.");\r
        System.out.println("  - Without the 'synchronized(syncList)' block, another thread can mutate the list between hasNext() and next(), crashing with CME!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 13: Synchronized Wrappers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNCHRONIZED WRAPPERS:\r
   - 'Collections.synchronizedList(list)'.\r
   - 'Collections.synchronizedSet(set)'.\r
   - 'Collections.synchronizedMap(map)'.\r
   - Coarse single-mutex locking for all methods.\r
   - Iteration MUST be enclosed in 'synchronized(syncList)' block!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"Why MUST you manually synchronize on a 'Collections.synchronizedList' wrapper when iterating over it?",shortAnswer:"Although individual methods (like 'add()' and 'get()') on a synchronized wrapper are synchronized on an internal mutex, the Iterator returned by 'syncList.iterator()' is NOT automatically synchronized across the entire traversal. Between individual 'hasNext()' and 'next()' invocations, another thread can interleave and mutate the list. To prevent 'ConcurrentModificationException', the developer must enclose the iteration inside a 'synchronized (syncList) { ... }' block.",explanation:"Explicit requirement documented in java.util.Collections Javadoc.",hint:"Iterator does not lock the list across iterations; manual synchronized(syncList) block is required.",level:"Intermediate",codeExample:"synchronized(syncList) { for (String s : syncList) { ... } }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Synchronized Wrappers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Synchronized Wrappers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections.synchronizedList()"})," & The Iteration Mutex Trap"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect synchronized collection wrappers: mastering coarse mutex synchronization and uncovering why manual ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"synchronized(syncList)"})," blocks are mandatory during iteration."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"SynchronizedWrappersDeepDiveDemo.java",highlightLines:[7,10,16,17,24,25,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Synchronized Wrappers FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 007_008 Topic 13: Synchronized Wrappers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic13_synchronized_wrappers_note.txt"})}),e.jsx(o,{note:"If you wrap a list with Collections.synchronizedList, remember this rule: You MUST wrap every for-each loop inside a 'synchronized(list) { ... }' block! Otherwise, another thread can modify the list mid-loop and crash your program! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 14: Unmodifiable Wrappers: Collections.unmodifiableList() & The Backing View Trap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
\r
public class UnmodifiableWrappersDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: Collections UNMODIFIABLE WRAPPERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> mutableCourses = new ArrayList<>();\r
        mutableCourses.add("Java Core");\r
        mutableCourses.add("Spring Boot");\r
\r
        // 1. Creating an unmodifiable read-only wrapper view:\r
        List<String> readOnlyCourses = Collections.unmodifiableList(mutableCourses);\r
\r
        System.out.println(">>> 1. Read-Only Wrapper View: " + readOnlyCourses);\r
\r
        // 2. Direct mutation attempt throws UnsupportedOperationException:\r
        try {\r
            readOnlyCourses.add("Microservices"); // Mutating read-only view directly!\r
        } catch (UnsupportedOperationException e) {\r
            System.out.println("\\n>>> 2. [BLOCKED] readOnlyCourses.add() threw UnsupportedOperationException!");\r
        }\r
\r
        // 3. THE BACKING VIEW TRAP (Unmodifiable is NOT Truly Immutable!):\r
        System.out.println("\\n>>> 3. The Backing View Trap:");\r
        mutableCourses.add("Cloud AWS & Docker"); // Mutates original backing list!\r
        System.out.println("  Modified Original List : " + mutableCourses);\r
        System.out.println("  Read-Only View Updated : " + readOnlyCourses + " (CHANGED! Because it is only a VIEW!)");\r
\r
        System.out.println("\\n>>> UNMODIFIABLE VIEW vs IMMUTABLE COLLECTION (Java 9 List.of):");\r
        System.out.println("  - 'Collections.unmodifiableList(orig)' : A read-only VIEW of original list. If orig changes, view changes too.");\r
        System.out.println("  - 'List.of(...)' / 'List.copyOf(orig)' : 100% Truly Immutable snapshot with zero backing connection.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 14: Unmodifiable Wrappers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNMODIFIABLE WRAPPERS:\r
   - 'Collections.unmodifiableList(orig)'.\r
   - 'Collections.unmodifiableSet(orig)'.\r
   - 'Collections.unmodifiableMap(orig)'.\r
   - Throws 'UnsupportedOperationException' on mutation attempts.\r
   - Backing view trap: mutations to 'orig' list leak into the view.\r
   - For true immutability: use 'List.copyOf(orig)' (Java 10+).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"Why is a 'Collections.unmodifiableList' considered a 'read-only view' rather than a 'truly immutable collection'?",shortAnswer:"'Collections.unmodifiableList' wraps an existing collection: while any mutation called directly on the unmodifiable wrapper throws 'UnsupportedOperationException', changes made to the underlying original backing list are immediately reflected in the wrapper. To create a truly immutable independent copy, Java 9+ provides 'List.copyOf(original)' or 'List.of()'.",explanation:"Crucial difference between unmodifiable view decorators and true immutable snapshots.",hint:"It is only a view: modifying the original list changes the unmodifiable view too.",level:"Intermediate",codeExample:'List<String> view = Collections.unmodifiableList(orig); orig.add("x"); // view reflects "x"!'}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Unmodifiable Wrappers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unmodifiable Wrappers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections.unmodifiableList()"})," & The Backing View Trap"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Safeguard internal collection state: constructing read-only view decorators, handling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"UnsupportedOperationException"}),", and distinguishing view wrappers from immutable ",e.jsx("code",{className:"text-sky-300 font-mono",children:"List.copyOf()"})," snapshots."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"UnmodifiableWrappersDeepDiveDemo.java",highlightLines:[7,10,16,17,22,23,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Unmodifiable Wrappers FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:j,title:"Module 007_008 Topic 14: Unmodifiable Wrappers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic14_unmodifiable_wrappers_note.txt"})}),e.jsx(o,{note:"Collections.unmodifiableList() gives you a read-only pair of glasses looking at an original list! If someone modifies the original list behind the scenes, the view also changes! For a 100% immutable list that never changes, use 'List.copyOf(orig)'! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{k as T,L as a,I as b,O as c,E as d};
