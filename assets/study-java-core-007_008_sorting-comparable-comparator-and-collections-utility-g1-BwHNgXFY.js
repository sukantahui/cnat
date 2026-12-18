import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 5: When to Choose Comparable vs Comparator: Comprehensive Comparison Matrix\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class ComparableVsComparatorComparisonMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: Comparable vs Comparator MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE COMPARISON MATRIX:");\r
        System.out.println("+--------------------+---------------------------+---------------------------+");\r
        System.out.println("| Feature            | java.lang.Comparable<T>   | java.util.Comparator<T>   |");\r
        System.out.println("+--------------------+---------------------------+---------------------------+");\r
        System.out.println("| Package            | java.lang (Auto-imported) | java.util (Requires import|");\r
        System.out.println("| Method Signature   | int compareTo(T o)        | int compare(T o1, T o2)   |");\r
        System.out.println("| Arguments Count    | 1 argument ('this' vs 'o')| 2 arguments ('o1' vs 'o2')|");\r
        System.out.println("| Sorting Type       | Natural / Default Sorting | Custom / Strategy Sorting |");\r
        System.out.println("| Number of Sorts    | Only 1 sort per class     | Unlimited sorting logic   |");\r
        System.out.println("| Source Code Needed?| YES (Must modify class)   | NO (Works on any class)   |");\r
        System.out.println("| Lambda Support?    | NO (Class implements it)  | YES (Functional Interface)|");\r
        System.out.println("| Collection Method  | Collections.sort(list)    | list.sort(comparator)     |");\r
        System.out.println("+--------------------+---------------------------+---------------------------+");\r
\r
        System.out.println("\\n>>> DECISION GUIDE: WHEN TO USE WHICH:");\r
        System.out.println("  - Choose Comparable : When there is an obvious, natural default sort order for your entity (e.g. Employee ID, Date chronological order).");\r
        System.out.println("  - Choose Comparator : When users need to sort by multiple dynamic criteria (e.g. Salary, Name, Joining Date, Department).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 5: Comparable vs Comparator Matrix\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARABLE vs COMPARATOR:\r
   - Comparable: 'java.lang', 'compareTo(o)', 1 natural sort, requires source edits.\r
   - Comparator: 'java.util', 'compare(o1, o2)', multiple custom sorts, lambda-friendly.\r
   - Rule of Thumb: Implement Comparable for default natural sort; use Comparator for ad-hoc sorts.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Summarize the 4 key differences between 'Comparable<T>' and 'Comparator<T>' in Java.",shortAnswer:"1. 'Package & Method': Comparable is in 'java.lang' with 'compareTo(T o)' (1 argument); Comparator is in 'java.util' with 'compare(T o1, T o2)' (2 arguments). 2. 'Flexibility': Comparable provides a single default natural ordering; Comparator allows multiple independent sorting strategies. 3. 'Source Modification': Comparable requires modifying the domain class; Comparator works externally without touching domain code. 4. 'Functional API': Comparator is a '@FunctionalInterface' supporting lambdas and method chaining.",explanation:"Universal Java interview comparison question.",hint:"1 arg compareTo in java.lang vs 2 args compare in java.util; single natural sort vs multiple dynamic strategies.",level:"Intermediate",codeExample:"class Student implements Comparable<Student> { ... } // vs // Comparator<Student> byGpa = ...;"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Comparison Matrix"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When to Choose ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparable"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Comparator"}),": Comprehensive Decision Matrix"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize Java sorting interfaces: evaluating packages, method signatures, source modification constraints, and lambda support across the comparison matrix."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ComparableVsComparatorComparisonMatrixDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Comparison Matrix FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 007_008 Topic 5: Comparable vs Comparator Matrix",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic5_comparable_vs_comparator_matrix_note.txt"})}),e.jsx(n,{note:"Remember this in interviews: Comparable has 1 argument ('compareTo(o)') because 'this' is the first object! Comparator has 2 arguments ('compare(o1, o2)') because it is an external referee comparing two outside objects! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 6: Java 8 Comparator Enhancements Overview: Static Factory Methods & Default Combinators\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class Java8ComparatorEnhancementsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: JAVA 8 Comparator ENHANCEMENTS OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE MODERN JAVA 8 COMPARATOR TOOLKIT (STATIC & DEFAULT METHODS):");\r
        System.out.println("  1. Factory Builders   : 'Comparator.comparing(keyExtractor)', 'comparingInt()', 'comparingDouble()'.");\r
        System.out.println("  2. Chained Multi-Sort : 'thenComparing(secondaryExtractor)', 'thenComparingInt()'.");\r
        System.out.println("  3. Direction Inversion: 'reversed()' (Flips any existing comparator instantly).");\r
        System.out.println("  4. Null-Safe Sorters  : 'Comparator.nullsFirst(c)', 'Comparator.nullsLast(c)'.");\r
        System.out.println("  5. Natural Order Keys : 'Comparator.naturalOrder()', 'Comparator.reverseOrder()'.");\r
\r
        System.out.println("\\n>>> WHY JAVA 8 COMPARATOR FACTORIES ARE REVOLUTIONARY:");\r
        System.out.println("  - Replaces 20-line boilerplate anonymous inner classes with a single declarative line.");\r
        System.out.println("  - Type-safe, readable, and perfectly suited for method references (e.g. Employee::getSalary).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 6: Java 8 Comparator Toolkit\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 8 COMPARATOR TOOLKIT:\r
   - 'Comparator.comparing(extractor)': creates comparator from getter.\r
   - 'thenComparing(secondary)': adds secondary tie-breaker sort.\r
   - 'reversed()': inverts sort order.\r
   - 'nullsFirst() / nullsLast()': null-safe handling.\r
   - Primitive specializations: 'comparingInt()', 'comparingDouble()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What static factory and default combinator methods were added to 'java.util.Comparator' in Java 8?",shortAnswer:"Java 8 added static factory methods: 'comparing()', 'comparingInt()', 'comparingLong()', 'comparingDouble()', 'naturalOrder()', 'reverseOrder()', 'nullsFirst()', and 'nullsLast()'. It also added default combinator methods: 'thenComparing()', 'thenComparingInt()', and 'reversed()', enabling declarative, multi-level fluent sorting pipelines.",explanation:"Modern functional additions to java.util.Comparator.",hint:"Factory methods (comparing, naturalOrder, nullsFirst) and combinators (thenComparing, reversed).",level:"Intermediate",codeExample:"Comparator.comparing(Person::getLastName).thenComparing(Person::getAge).reversed();"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java 8 Comparators"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 8 ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparator"})," Enhancements: Static Factories & Default Combinators"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover modern declarative sorting pipelines: cataloging factory builders (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"comparing"}),"), secondary tie-breakers (",e.jsx("code",{className:"text-sky-300 font-mono",children:"thenComparing"}),"), and null-safe wrappers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"Java8ComparatorEnhancementsOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Java 8 Comparator FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 007_008 Topic 6: Java 8 Comparator Toolkit",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic6_java8_comparator_toolkit_note.txt"})}),e.jsx(n,{note:"Java 8 transformed Comparators forever! Instead of writing messy anonymous inner classes with 15 lines of boilerplate, you can now write 'Comparator.comparing(Student::getGpa).reversed()' in one readable line! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 7: Declarative Sorting: Comparator.comparing() & Primitive comparingInt/Double\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Comparator;\r
import java.util.List;\r
\r
class AccoTaxFaculty {\r
    private final String name;\r
    private final double salary;\r
    private final int experienceYears;\r
\r
    public AccoTaxFaculty(String name, double salary, int experienceYears) {\r
        this.name = name;\r
        this.salary = salary;\r
        this.experienceYears = experienceYears;\r
    }\r
\r
    public String getName() { return name; }\r
    public double getSalary() { return salary; }\r
    public int getExperienceYears() { return experienceYears; }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("[Faculty: %-10s | Salary: ₹%,.2f | Exp: %2d yrs]", name, salary, experienceYears);\r
    }\r
}\r
\r
public class ComparatorComparingMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: Comparator.comparing() & PRIMITIVE SPECIALIZATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<AccoTaxFaculty> facultyList = new ArrayList<>(List.of(\r
                new AccoTaxFaculty("Swadeep", 45000.0, 5),\r
                new AccoTaxFaculty("Tuhina", 55000.0, 8),\r
                new AccoTaxFaculty("Abhronila", 42000.0, 3),\r
                new AccoTaxFaculty("Debangshu", 60000.0, 10)\r
        ));\r
\r
        // 1. Comparator.comparing() with Method Reference:\r
        facultyList.sort(Comparator.comparing(AccoTaxFaculty::getName));\r
        System.out.println(">>> 1. Sorted by Name (Comparator.comparing(AccoTaxFaculty::getName)):");\r
        facultyList.forEach(f -> System.out.println("  " + f));\r
\r
        // 2. Primitive Specialization: comparingDouble() (Zero Auto-Boxing Overhead!):\r
        facultyList.sort(Comparator.comparingDouble(AccoTaxFaculty::getSalary).reversed());\r
        System.out.println("\\n>>> 2. Sorted by Salary Descending (comparingDouble().reversed()):");\r
        facultyList.forEach(f -> System.out.println("  " + f));\r
\r
        // 3. Primitive Specialization: comparingInt():\r
        facultyList.sort(Comparator.comparingInt(AccoTaxFaculty::getExperienceYears));\r
        System.out.println("\\n>>> 3. Sorted by Experience Ascending (comparingInt()):");\r
        facultyList.forEach(f -> System.out.println("  " + f));\r
\r
        System.out.println("\\n>>> PERFORMANCE BENEFIT OF comparingInt / comparingDouble:");\r
        System.out.println("  - 'Comparator.comparing(f -> f.getSalary())' auto-boxes double -> Double, allocating thousands of wrapper objects.");\r
        System.out.println("  - 'Comparator.comparingDouble(AccoTaxFaculty::getSalary)' uses raw primitive double comparisons (ZERO heap allocations!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 7: Comparator.comparing & Primitive Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARATOR FACTORIES:\r
   - 'Comparator.comparing(Getter)': for object keys (e.g. String).\r
   - 'Comparator.comparingInt(Getter)': for primitive int.\r
   - 'Comparator.comparingDouble(Getter)': for primitive double.\r
   - 'reversed()': inverts sort direction.\r
   - Primitive specializations prevent auto-boxing GC churn.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why should you prefer 'Comparator.comparingDouble()' over 'Comparator.comparing()' when comparing primitive double fields?",shortAnswer:"'Comparator.comparing(keyExtractor)' requires the keyExtractor to return an Object reference (or uses Comparable), forcing the JVM to auto-box primitive 'double' values into heap-allocated 'Double' wrapper objects on every comparison. In contrast, 'Comparator.comparingDouble()' takes a 'ToDoubleFunction' primitive lambda and compares raw primitives directly via 'Double.compare()', eliminating all auto-boxing and heap garbage collection overhead.",explanation:"Standard Java performance tuning guideline for stream and collection sorting.",hint:"comparingDouble avoids auto-boxing primitive double to Double, eliminating heap allocation.",level:"Intermediate",codeExample:"list.sort(Comparator.comparingDouble(Employee::getSalary)); // Zero auto-boxing"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Comparator.comparing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Declarative Sorting: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparator.comparing()"})," & Primitive Specializations"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct fluent sorting pipelines: utilizing method references (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Employee::getSalary"}),") and primitive specializations (",e.jsx("code",{className:"text-sky-300 font-mono",children:"comparingInt"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"comparingDouble"}),") to eliminate auto-boxing overhead."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ComparatorComparingMethodsDemo.java",highlightLines:[7,10,27,28,32,33,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Comparator.comparing FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 007_008 Topic 7: Comparator.comparing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic7_comparator_comparing_note.txt"})}),e.jsx(n,{note:"Whenever you are sorting by a primitive field like salary, price, or age, always use 'comparingDouble()' or 'comparingInt()'! That avoids allocating millions of temporary wrapper objects in memory! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 8: Multi-Level Chained Sorting: thenComparing() & Multi-Column SQL-Like Ordering\r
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
class StudentPlacementCandidate {\r
    private final String department;\r
    private final double gpa;\r
    private final String name;\r
\r
    public StudentPlacementCandidate(String department, double gpa, String name) {\r
        this.department = department;\r
        this.gpa = gpa;\r
        this.name = name;\r
    }\r
\r
    public String getDepartment() { return department; }\r
    public double getGpa() { return gpa; }\r
    public String getName() { return name; }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("[Dept: %-12s | GPA: %.2f | Name: %-10s]", department, gpa, name);\r
    }\r
}\r
\r
public class MultiLevelChainedSortingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: MULTI-LEVEL CHAINED SORTING (thenComparing) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentPlacementCandidate> candidateList = new ArrayList<>(List.of(\r
                new StudentPlacementCandidate("Accounting", 9.85, "Swadeep"),\r
                new StudentPlacementCandidate("IT", 9.95, "Tuhina"),\r
                new StudentPlacementCandidate("Accounting", 9.85, "Abhronila"), // Same Dept, Same GPA!\r
                new StudentPlacementCandidate("IT", 9.70, "Debangshu"),\r
                new StudentPlacementCandidate("Accounting", 9.60, "Sourav")\r
        ));\r
\r
        // Multi-level chained comparator (Like SQL: ORDER BY department ASC, gpa DESC, name ASC):\r
        Comparator<StudentPlacementCandidate> multiLevelSort = Comparator\r
                .comparing(StudentPlacementCandidate::getDepartment)                   // 1. Primary: Dept Ascending\r
                .thenComparing(StudentPlacementCandidate::getGpa, Collections.reverseOrder()) // 2. Secondary: GPA Descending\r
                .thenComparing(StudentPlacementCandidate::getName);                    // 3. Tertiary: Name Alphabetical\r
\r
        candidateList.sort(multiLevelSort);\r
\r
        System.out.println(">>> Multi-Level Chained Sort (Dept ASC -> GPA DESC -> Name ASC):");\r
        candidateList.forEach(c -> System.out.println("  " + c));\r
\r
        System.out.println("\\n>>> HOW thenComparing() WORKS AS A TIE-BREAKER:");\r
        System.out.println("  1. Primary comparator compares elements. If result != 0, it returns the result immediately.");\r
        System.out.println("  2. If primary comparator produces a TIE (result == 0), execution cascades down to 'thenComparing()'.");\r
        System.out.println("  3. You can chain unlimited tie-breakers seamlessly!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 8: Multi-Level Chained Sorting\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTI-LEVEL CHAINING:\r
   - Equivalent to SQL 'ORDER BY col1, col2 DESC, col3'.\r
   - 'Comparator.comparing(...).thenComparing(...)'.\r
   - Cascades down the chain only when previous level returns 0 (tie).\r
   - Highly readable and declarative.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"How does 'thenComparing()' resolve sorting ties in a multi-level Comparator chain?",shortAnswer:"'thenComparing()' acts as a secondary tie-breaker. When the primary comparator evaluates two elements, if 'compare()' returns non-zero (< 0 or > 0), that order is used immediately. If the primary comparison returns 0 (a tie), the algorithm cascades to the secondary comparator passed into 'thenComparing()'. Multiple 'thenComparing()' calls can be chained sequentially to replicate multi-column SQL 'ORDER BY' behavior.",explanation:"Default combinator method on java.util.Comparator.",hint:"Cascades to secondary comparison only when the primary comparison returns 0 (a tie).",level:"Intermediate",codeExample:"Comparator.comparing(Emp::getDept).thenComparing(Emp::getSalary, reverseOrder()).thenComparing(Emp::getName);"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"thenComparing Chaining"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Multi-Level Chained Sorting: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thenComparing()"})," & SQL-Like Ordering"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct complex multi-criteria tie-breakers: chaining primary, secondary, and tertiary sorting stages using fluent ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"thenComparing()"})," combinators."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"MultiLevelChainedSortingDemo.java",highlightLines:[7,10,27,28,38,39,40,41,42,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"thenComparing Chaining FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 007_008 Topic 8: Multi-Level Chained Sorting",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic8_multi_level_chained_sorting_note.txt"})}),e.jsx(n,{note:"'thenComparing()' is just like SQL 'ORDER BY Department ASC, Salary DESC, Name ASC'! If the department matches, it checks salary; if salaries match, it checks names! It makes complex sorting look like plain English! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 007_008: Sorting, Comparable, Comparator & Collections\r
 * Topic 9: Null-Safe Sorting: Comparator.nullsFirst() & Comparator.nullsLast()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.Arrays;\r
import java.util.Comparator;\r
import java.util.List;\r
\r
public class NullSafeComparatorWrappersDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: NULL-SAFE COMPARATORS (nullsFirst & nullsLast) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> branchCodes = new ArrayList<>(Arrays.asList(\r
                "BRK-101", null, "NAI-102", null, "SHY-103", "ICH-104"\r
        ));\r
\r
        System.out.println(">>> 1. Original List with Nulls: " + branchCodes);\r
\r
        // 1. Sorting with nullsFirst():\r
        branchCodes.sort(Comparator.nullsFirst(Comparator.naturalOrder()));\r
        System.out.println("\\n>>> 2. Sorted with Comparator.nullsFirst():");\r
        System.out.println("  " + branchCodes + " (All nulls placed safely at FRONT!)");\r
\r
        // 2. Sorting with nullsLast():\r
        branchCodes.sort(Comparator.nullsLast(Comparator.naturalOrder()));\r
        System.out.println("\\n>>> 3. Sorted with Comparator.nullsLast():");\r
        System.out.println("  " + branchCodes + " (All nulls placed safely at END!)");\r
\r
        System.out.println("\\n>>> WHY NULL-SAFE WRAPPERS PREVENT PRODUCTION OUTAGES:");\r
        System.out.println("  - Without nullsFirst/Last: A single null in a 1,000,000-row list will crash the sorting thread with NullPointerException!");\r
        System.out.println("  - With nullsFirst/Last: Java intercepts null references before calling compareTo(), positioning nulls safely without exceptions.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_008: Sorting, Comparable, Comparator & Collections\r
Topic 9: Null-Safe Comparators\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NULL-SAFE COMPARATORS:\r
   - Standard sorting crashes on 'null' with NPE.\r
   - 'Comparator.nullsFirst(c)': places all nulls at the beginning.\r
   - 'Comparator.nullsLast(c)': places all nulls at the end.\r
   - Essential for real-world enterprise databases with nullable columns.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What happens if a collection containing 'null' elements is sorted with a standard Comparator, and how do 'nullsFirst()' and 'nullsLast()' solve this?",shortAnswer:"Sorting a collection containing 'null' elements with standard 'Collections.sort()' or standard Comparators immediately throws a runtime 'NullPointerException' because Java attempts to call 'e.compareTo(null)' or 'null.compareTo(e)'. 'Comparator.nullsFirst(c)' and 'Comparator.nullsLast(c)' wrap the comparator, intercepting nulls and placing them safely at the beginning or end of the sorted sequence with zero exceptions.",explanation:"Crucial null-safety enhancement added in Java 8.",hint:"Standard sorting crashes with NPE on nulls; nullsFirst/nullsLast position nulls at the start or end safely.",level:"Intermediate",codeExample:"list.sort(Comparator.nullsLast(Comparator.comparing(User::getEmail)));"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_008 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Null-Safe Sorting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Handling Nulls: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparator.nullsFirst()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Comparator.nullsLast()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Prevent production sorting crashes: wrapping comparators with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"nullsFirst()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"nullsLast()"})," to safely manage nullable database records."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"NullSafeComparatorWrappersDemo.java",highlightLines:[7,10,16,17,21,22,26,27,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Null-Safe Sorting FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 007_008 Topic 9: Null-Safe Comparators",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_008_topic9_null_safe_comparators_note.txt"})}),e.jsx(n,{note:"In real-world databases, some columns contain null values! If you sort without null protection, Java will crash with a NullPointerException! Always wrap your comparator with 'Comparator.nullsLast()' to keep your application bulletproof! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{w as T,O as a,k as b,I as c,D as d};
