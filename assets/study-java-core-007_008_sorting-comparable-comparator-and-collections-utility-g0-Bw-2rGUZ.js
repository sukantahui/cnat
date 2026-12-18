import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 0: Sorting Objects in Java: Natural Ordering vs Custom Strategy Ordering\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.Comparator;\r
import java.util.List;\r
\r
class TraineeRecord implements Comparable<TraineeRecord> {\r
    private final int roll;\r
    private final String name;\r
    private final double gpa;\r
\r
    public TraineeRecord(int roll, String name, double gpa) {\r
        this.roll = roll;\r
        this.name = name;\r
        this.gpa = gpa;\r
    }\r
\r
    public int getRoll() { return roll; }\r
    public String getName() { return name; }\r
    public double getGpa() { return gpa; }\r
\r
    // 1. NATURAL ORDERING: Ascending Roll Number\r
    @Override\r
    public int compareTo(TraineeRecord other) {\r
        return Integer.compare(this.roll, other.roll);\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("[Roll=%d, Name=%-9s, GPA=%.2f]", roll, name, gpa);\r
    }\r
}\r
\r
public class SortingParadigmOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: SORTING PARADIGMS (NATURAL vs CUSTOM) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<TraineeRecord> trainees = new ArrayList<>(List.of(\r
                new TraineeRecord(104, "Swadeep", 9.85),\r
                new TraineeRecord(101, "Tuhina", 9.95),\r
                new TraineeRecord(103, "Abhronila", 9.75),\r
                new TraineeRecord(102, "Debangshu", 9.60)\r
        ));\r
\r
        // 1. Natural Ordering (Comparable):\r
        Collections.sort(trainees);\r
        System.out.println(">>> 1. Sorted by Natural Ordering (Comparable -> Roll Ascending):");\r
        trainees.forEach(t -> System.out.println("  " + t));\r
\r
        // 2. Custom Strategy Ordering (Comparator):\r
        trainees.sort(Comparator.comparingDouble(TraineeRecord::getGpa).reversed());\r
        System.out.println("\\n>>> 2. Sorted by Custom Strategy (Comparator -> Highest GPA First):");\r
        trainees.forEach(t -> System.out.println("  " + t));\r
\r
        System.out.println("\\n>>> THE 2 SORTING PARADIGMS IN JAVA:");\r
        System.out.println("  1. Natural Ordering (Comparable<T>) : Intrinsic to the class. Implements single 'compareTo()'. Represents default sorting.");\r
        System.out.println("  2. Strategy Ordering (Comparator<T>): External strategy. Implements 'compare(o1, o2)'. Allows infinite dynamic sorting criteria.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 0: Sorting Paradigms in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SORTING PARADIGMS:\r
   - Natural Order: 'Comparable<T>' ('compareTo(o)').\r
   - Custom Strategy: 'Comparator<T>' ('compare(o1, o2)').\r
   - Collections.sort(list) → uses Comparable.\r
   - list.sort(comparator) → uses custom strategy.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is the primary difference between 'Natural Ordering' (Comparable) and 'Custom Strategy Ordering' (Comparator) in Java?",shortAnswer:"'Natural Ordering' is intrinsic to a domain class by implementing 'java.lang.Comparable<T>' with a single 'compareTo(T o)' method (defining its default sort sequence). 'Custom Strategy Ordering' is defined externally using 'java.util.Comparator<T>' via 'compare(T o1, T o2)', allowing developers to sort the same objects by multiple dynamic criteria (e.g. by salary descending, by name, by hire date) without modifying the original class source code.",explanation:"Core sorting taxonomy in Java Collections.",hint:"Comparable is internal single default sorting; Comparator is external dynamic strategy sorting.",level:"Beginner",codeExample:"Collections.sort(list); // Comparable natural sort | list.sort(comparator); // Custom sort"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Sorting Paradigms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Sorting Objects in Java: Natural Ordering vs Custom Strategy Ordering"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master object sequencing paradigms: comparing intrinsic default ordering (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Comparable"}),") against dynamic external sorting strategies (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Comparator"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"SortingParadigmOverviewDemo.java",highlightLines:[7,10,26,27,43,44,48,49]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Sorting Paradigms FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 007_008 Topic 0: Sorting Paradigms",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic0_sorting_paradigms_note.txt"})}),e.jsx(n,{note:"Welcome to Module 007_008! Think of Comparable as a person's natural default sorting (like sorting students by roll number), while Comparator is an external judge sorting them by GPA, height, or name! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 1: The java.lang.Comparable<T> Interface: Single Method 'int compareTo(T o)'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
\r
class BranchOffice implements Comparable<BranchOffice> {\r
    private final int branchCode;\r
    private final String location;\r
\r
    public BranchOffice(int branchCode, String location) {\r
        this.branchCode = branchCode;\r
        this.location = location;\r
    }\r
\r
    public int getBranchCode() { return branchCode; }\r
    public String getLocation() { return location; }\r
\r
    // Implementing single contract method of java.lang.Comparable<T>:\r
    @Override\r
    public int compareTo(BranchOffice other) {\r
        // Compares 'this' against 'other':\r
        return Integer.compare(this.branchCode, other.branchCode);\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("Branch[Code=%d, Location=%s]", branchCode, location);\r
    }\r
}\r
\r
public class ComparableInterfaceContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: java.lang.Comparable<T> CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<BranchOffice> branches = new ArrayList<>();\r
        branches.add(new BranchOffice(700120, "Barrackpore Central"));\r
        branches.add(new BranchOffice(700123, "Shyamnagar Hub"));\r
        branches.add(new BranchOffice(700121, "Ichapur Extension"));\r
        branches.add(new BranchOffice(700122, "Naihati Center"));\r
\r
        System.out.println(">>> 1. Unsorted Branches:");\r
        branches.forEach(b -> System.out.println("  " + b));\r
\r
        // Collections.sort() uses Comparable.compareTo() automatically:\r
        Collections.sort(branches);\r
\r
        System.out.println("\\n>>> 2. Sorted Branches by Postal Branch Code (Comparable.compareTo):");\r
        branches.forEach(b -> System.out.println("  " + b));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 1: java.lang.Comparable Contract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARABLE INTERFACE:\r
   - Package: 'java.lang' (auto-imported).\r
   - Single method: 'int compareTo(T o)'.\r
   - Compares 'this' (current object) with 'o' (other object).\r
   - Enables 'Collections.sort(list)' and 'Arrays.sort(arr)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Where is 'Comparable<T>' located in the Java standard library, and how many abstract methods does it define?",shortAnswer:"'Comparable<T>' is located in the core 'java.lang' package (meaning it is automatically imported without any import statement). It defines exactly ONE abstract method: 'public int compareTo(T o)'.",explanation:"Fundamental standard library interface for natural comparison.",hint:"Located in java.lang (no import needed); defines single method: int compareTo(T o).",level:"Beginner",codeExample:"public class Employee implements Comparable<Employee> { public int compareTo(Employee o) { ... } }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Comparable Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Comparable<T>"})," Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"int compareTo(T o)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Implement natural ordering contracts: declaring ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Comparable<T>"})," on domain classes to enable seamless sorting via ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Collections.sort()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ComparableInterfaceContractDemo.java",highlightLines:[7,10,22,23,24,25,41,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Comparable Contract FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_008 Topic 1: Comparable Interface Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic1_comparable_interface_contract_note.txt"})}),e.jsx(n,{note:"Notice that Comparable belongs to 'java.lang', which means you don't even need to import it! When your class implements Comparable, it gains a permanent default sorting behavior! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 2: The Contract of compareTo(): Negative (< 0), Zero (== 0) & Positive (> 0)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class CompareToReturnContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 3-WAY RETURN CONTRACT OF compareTo() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Integer a = 10;\r
        Integer b = 20;\r
        Integer c = 10;\r
\r
        int result1 = a.compareTo(b); // 10 vs 20 -> Negative (< 0)\r
        int result2 = a.compareTo(c); // 10 vs 10 -> Zero (== 0)\r
        int result3 = b.compareTo(a); // 20 vs 10 -> Positive (> 0)\r
\r
        System.out.println(">>> 1. Mathematical Sign Results:");\r
        System.out.println("  10.compareTo(20) : " + result1 + " (Negative: 'this' comes BEFORE 'other')");\r
        System.out.println("  10.compareTo(10) : " + result2 + " (Zero    : 'this' EQUALS 'other')");\r
        System.out.println("  20.compareTo(10) : " + result3 + " (Positive: 'this' comes AFTER 'other')");\r
\r
        System.out.println("\\n>>> CRITICAL WARNING ON INTEGER SUBTRACTION IN compareTo():");\r
        System.out.println("  - BAD CODE : 'return this.id - other.id;'");\r
        System.out.println("  - DANGER   : If this.id is negative and other.id is large positive, Integer Overflow will reverse the sign!");\r
        System.out.println("  - SAFE CODE: Always use 'Integer.compare(this.id, other.id)' or 'Double.compare()'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 2: The Contract of compareTo()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARETO CONTRACT:\r
   - Return < 0 : 'this' precedes 'other'.\r
   - Return == 0: 'this' equals 'other'.\r
   - Return > 0 : 'this' follows 'other'.\r
   - Subtraction Trap: Never use 'a - b' due to 32-bit integer overflow.\r
   - Safe idiom: 'Integer.compare(a, b)', 'Double.compare(a, b)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the return contract of 'compareTo(T o)' and why is 'return this.id - other.id' considered a dangerous bug?",shortAnswer:"1. 'Contract': Returns a negative integer if 'this < o', zero if 'this == o', and a positive integer if 'this > o'. 2. 'Integer Overflow Hazard': Writing 'this.id - other.id' causes catastrophic sign-inversion bugs if '(this.id - other.id)' underflows or overflows the 32-bit signed integer boundary (e.g. 'Integer.MIN_VALUE - 1'). Developers should ALWAYS use 'Integer.compare(this.id, other.id)' instead.",explanation:"Effective Java Item 14: Consider implementing Comparable.",hint:"Negative (< 0), Zero (== 0), Positive (> 0); direct subtraction risks 32-bit integer overflow.",level:"Intermediate",codeExample:"return Integer.compare(this.score, other.score); // Safe overflow-free comparison"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"compareTo Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Contract of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compareTo()"}),": Negative (",e.jsx("code",{className:"text-sky-400 font-mono",children:"< 0"}),"), Zero (",e.jsx("code",{className:"text-amber-400 font-mono",children:"== 0"}),") & Positive (",e.jsx("code",{className:"text-purple-400 font-mono",children:"> 0"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master mathematical comparison invariants: understanding the 3-way sign contract and avoiding dangerous integer overflow bugs in subtraction idioms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"CompareToReturnContractDemo.java",highlightLines:[7,10,15,16,17,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"compareTo Contract FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 007_008 Topic 2: Contract of compareTo",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic2_contract_of_compareto_note.txt"})}),e.jsx(n,{note:"Never write 'return this.id - other.id' inside compareTo()! If the numbers are negative or large, integer overflow will turn a positive number into negative and break your entire sort order! Always use 'Integer.compare(a, b)'! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 3: Consistency Between compareTo() and equals(): (x.compareTo(y) == 0) == (x.equals(y))\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.math.BigDecimal;\r
import java.util.HashSet;\r
import java.util.Set;\r
import java.util.TreeSet;\r
\r
public class ConsistencyCompareToEqualsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: CONSISTENCY BETWEEN compareTo() & equals() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // BigDecimal: The Classic Standard Library Inconsistency Example:\r
        BigDecimal val1 = new BigDecimal("1.0");\r
        BigDecimal val2 = new BigDecimal("1.00");\r
\r
        System.out.println(">>> 1. Comparing '1.0' vs '1.00':");\r
        System.out.println("  equals() evaluation    : " + val1.equals(val2) + " (FALSE! Scale 1 != Scale 2)");\r
        System.out.println("  compareTo() evaluation : " + val1.compareTo(val2) + " (ZERO! Numerically equal!)");\r
\r
        // In HashSet (Uses equals):\r
        Set<BigDecimal> hashSet = new HashSet<>();\r
        hashSet.add(val1);\r
        hashSet.add(val2);\r
        System.out.println("\\n>>> 2. Behavior in HashSet (Uses equals):");\r
        System.out.println("  HashSet Size: " + hashSet.size() + " (Both admitted because equals() returned false!)");\r
\r
        // In TreeSet (Uses compareTo == 0):\r
        Set<BigDecimal> treeSet = new TreeSet<>();\r
        treeSet.add(val1);\r
        treeSet.add(val2);\r
        System.out.println("\\n>>> 3. Behavior in TreeSet (Uses compareTo):");\r
        System.out.println("  TreeSet Size: " + treeSet.size() + " (Duplicate rejected because compareTo returned 0!)");\r
\r
        System.out.println("\\n>>> THE GOLDEN RULE OF COMPARABLE (Effective Java Item 14):");\r
        System.out.println("  - Strongly recommended: '(x.compareTo(y) == 0) == (x.equals(y))'.");\r
        System.out.println("  - If your class violates consistency, clearly document it in Javadoc to prevent silent bugs in sorted sets/maps!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 3: Consistency: compareTo vs equals\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSISTENCY RULE:\r
   - '(x.compareTo(y) == 0) == (x.equals(y))'.\r
   - Inconsistent: 'BigDecimal("1.0")' vs 'BigDecimal("1.00")'.\r
   - HashSet treats them as distinct (size 2).\r
   - TreeSet treats them as duplicates (size 1).\r
   - Always ensure compareTo reflects equals fields!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What does it mean for 'compareTo()' to be 'consistent with equals()', and what happens if a class violates this recommendation?",shortAnswer:"'compareTo()' is 'consistent with equals()' if and only if '(x.compareTo(y) == 0) == (x.equals(y))' for all instances. If violated (such as in 'java.math.BigDecimal' where '1.0.equals(1.00)' is false but '1.0.compareTo(1.00)' is 0), collections that use 'equals()' (like 'HashSet') will retain both elements, whereas sorted collections that use 'compareTo()' (like 'TreeSet') will treat them as duplicates and discard one, causing inconsistent behavior.",explanation:"Effective Java Item 14 and java.lang.Comparable Javadoc specification.",hint:"(x.compareTo(y) == 0) == (x.equals(y)); inconsistency causes divergent behavior between HashSet and TreeSet.",level:"Advanced",codeExample:'BigDecimal a = new BigDecimal("1.0"); BigDecimal b = new BigDecimal("1.00"); a.equals(b); // false; a.compareTo(b); // 0'}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Consistency with equals()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Consistency: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(x.compareTo(y) == 0) == (x.equals(y))"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace collection behavioral divergence: analyzing how classes like ",e.jsx("code",{className:"text-amber-300 font-mono",children:"BigDecimal"})," behave differently in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"HashSet"})," vs ",e.jsx("code",{className:"text-purple-300 font-mono",children:"TreeSet"})," due to equals inconsistency."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ConsistencyCompareToEqualsDemo.java",highlightLines:[7,10,16,17,20,21,26,27,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Consistency FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 007_008 Topic 3: Consistency: compareTo vs equals",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic3_consistency_compareto_equals_note.txt"})}),e.jsx(n,{note:"If your compareTo() returns 0 for two objects, make sure equals() also returns true! Otherwise, HashSet will store both items, but TreeSet will throw away the second item as a duplicate! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 4: The java.util.Comparator<T> Interface: Strategy Pattern via 'int compare(T o1, T o2)'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Comparator;\r
import java.util.List;\r
\r
class StudentCandidate {\r
    private final String name;\r
    private final double gpa;\r
    private final int experienceMonths;\r
\r
    public StudentCandidate(String name, double gpa, int experienceMonths) {\r
        this.name = name;\r
        this.gpa = gpa;\r
        this.experienceMonths = experienceMonths;\r
    }\r
\r
    public String getName() { return name; }\r
    public double getGpa() { return gpa; }\r
    public int getExperienceMonths() { return experienceMonths; }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("[Name=%-10s, GPA=%.2f, Exp=%2d mo]", name, gpa, experienceMonths);\r
    }\r
}\r
\r
// 1. Classical Explicit Strategy Comparator Class (by Experience Descending):\r
class ExperienceComparator implements Comparator<StudentCandidate> {\r
    @Override\r
    public int compare(StudentCandidate o1, StudentCandidate o2) {\r
        // Descending comparison: o2 vs o1:\r
        return Integer.compare(o2.getExperienceMonths(), o1.getExperienceMonths());\r
    }\r
}\r
\r
public class ComparatorStrategyPatternDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: java.util.Comparator<T> STRATEGY PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentCandidate> candidates = new ArrayList<>(List.of(\r
                new StudentCandidate("Swadeep", 9.85, 24),\r
                new StudentCandidate("Tuhina", 9.95, 12),\r
                new StudentCandidate("Abhronila", 9.75, 36),\r
                new StudentCandidate("Debangshu", 9.60, 6)\r
        ));\r
\r
        // 1. Sort by Strategy 1 (Experience Descending via Class):\r
        candidates.sort(new ExperienceComparator());\r
        System.out.println(">>> 1. Strategy 1: Highest Experience First (Explicit Comparator Class):");\r
        candidates.forEach(c -> System.out.println("  " + c));\r
\r
        // 2. Sort by Strategy 2 (GPA Descending via Lambda Expression):\r
        candidates.sort((c1, c2) -> Double.compare(c2.getGpa(), c1.getGpa()));\r
        System.out.println("\\n>>> 2. Strategy 2: Highest GPA First (Modern Lambda Comparator):");\r
        candidates.forEach(c -> System.out.println("  " + c));\r
\r
        System.out.println("\\n>>> HOW COMPARATOR IMPLEMENTS THE STRATEGY PATTERN (GoF):");\r
        System.out.println("  1. 'StudentCandidate' class remains completely untouched (Open-Closed Principle).");\r
        System.out.println("  2. Client algorithms inject sorting strategies dynamically into 'list.sort(comparator)'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 4: Comparator Strategy Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARATOR CONTRACT:\r
   - Package: 'java.util.Comparator'.\r
   - Method: 'int compare(T o1, T o2)'.\r
   - Strategy pattern: external, dynamic, interchangeable.\r
   - Functional Interface: allows concise lambda expressions.\r
   - Can sort third-party classes that cannot be modified.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"How does the 'java.util.Comparator<T>' interface embody the Gang of Four (GoF) Strategy Pattern in Java?",shortAnswer:"The Strategy Pattern defines a family of algorithms and encapsulates each one inside an object. 'Comparator<T>' encapsulates comparison logic ('compare(o1, o2)') into standalone strategy objects or lambdas. The client collection ('list.sort(strategy)') can swap sorting behaviors at runtime without modifying the source code of the target data class, strictly adhering to the Open-Closed Principle.",explanation:"Core OOP design pattern realization in Java Collections.",hint:"Encapsulates sorting algorithms into interchangeable strategy objects/lambdas without modifying the domain class.",level:"Intermediate",codeExample:"candidates.sort(new ExperienceComparator()); // Injects sorting strategy"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Comparator Strategy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Comparator<T>"})," Interface: Strategy Pattern via ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compare()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply the Gang of Four Strategy Pattern: decoupling domain models from sorting logic using interchangeable ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Comparator"})," strategy classes and lambda expressions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"ComparatorStrategyPatternDemo.java",highlightLines:[7,10,27,28,29,30,48,49,53,54]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Comparator Strategy FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 007_008 Topic 4: Comparator Strategy Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic4_comparator_strategy_pattern_note.txt"})}),e.jsx(n,{note:"If you are sorting a third-party class that you cannot edit (like String, Date, or a library class), you cannot add Comparable to it! But with Comparator, you can write external sorting strategies to sort anything in the universe! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,O as a,I as b,R as c,k as d};
