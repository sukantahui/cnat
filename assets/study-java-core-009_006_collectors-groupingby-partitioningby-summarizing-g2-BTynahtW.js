import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 10: groupingBy(classifier, mapping(mapper, downstream))\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.Set;\r
import java.util.TreeSet;\r
import java.util.stream.Collectors;\r
\r
public class GroupingByMappingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: GROUPINGBY WITH MAPPING() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentRosterEntry> entries = List.of(\r
            new StudentRosterEntry("Swadeep Paul", "Barrackpore", "Java Core"),\r
            new StudentRosterEntry("Priya Sharma", "Barrackpore", "Java Core"),\r
            new StudentRosterEntry("Tuhina Das", "Naihati", "Spring Boot"),\r
            new StudentRosterEntry("Debangshu Mukherjee", "Naihati", "Java Core"),\r
            new StudentRosterEntry("Abhronila Das", "Shyamnagar", "Java Core")\r
        );\r
\r
        // 1. Group by Center -> Extract only Student Names (Map<String, List<String>>):\r
        System.out.println(">>> 1. Group by Center -> Extract List of Names:");\r
        Map<String, List<String>> namesByCenter = entries.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentRosterEntry::center,\r
                Collectors.mapping(StudentRosterEntry::studentName, Collectors.toList())\r
            ));\r
\r
        namesByCenter.forEach((center, names) -> {\r
            System.out.println("   📍 " + center + " : " + names);\r
        });\r
\r
        // 2. Group by Course -> Extract Sorted Unique Center Names (Map<String, Set<String>>):\r
        System.out.println("\\n>>> 2. Group by Course -> Extract Sorted Centers (TreeSet):");\r
        Map<String, Set<String>> centersByCourse = entries.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentRosterEntry::courseTitle,\r
                Collectors.mapping(\r
                    StudentRosterEntry::center,\r
                    Collectors.toCollection(TreeSet::new)\r
                )\r
            ));\r
\r
        centersByCourse.forEach((course, centers) -> {\r
            System.out.println("   📚 " + course + " : " + centers);\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentRosterEntry(String studentName, String center, String courseTitle) {}\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 10: groupingBy with mapping()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COLLECTORS.MAPPING() METHOD CONTRACT:\r
   - Signature: '<T, U, A, R> Collector<T, ?, R> mapping(Function<? super T, ? extends U> mapper, Collector<? super U, A, R> downstream)'.\r
   - Adapts a Collector accepting elements of type U to one accepting elements of type T\r
     by applying a mapping function before accumulation.\r
\r
2. VALUE PROPOSITION:\r
   - Avoids creating intermediate DTOs or collections before grouping.\r
   - Extracts only the needed fields into the final grouped value collection.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What is the purpose of Collectors.mapping() inside a groupingBy collector?",shortAnswer:"Collectors.mapping() transforms each element in a group (e.g. extracting a specific property like getName()) before feeding the transformed value into another downstream collector (like toList() or toSet()).",explanation:"This changes the value collection from List<Object> to List<FieldType>.",hint:"Transforms elements inside each group before downstream collection.",level:"Intermediate",codeExample:"groupingBy(Employee::getDept, mapping(Employee::getSalary, toList()))"},{question:"Can Collectors.mapping() be chained with joining()?",shortAnswer:"Yes! For example: groupingBy(Student::getCenter, mapping(Student::getName, joining(', '))) produces Map<String, String> where each center maps to a comma-separated string of student names.",explanation:"Collectors are fully composable building blocks.",hint:"mapping(Student::getName, joining(', ')) produces a joined string per group.",level:"Intermediate",codeExample:"stream.collect(groupingBy(Student::getCenter, mapping(Student::getName, joining(', '))));"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"groupingBy(classifier, mapping())"}),": Field Extraction in Groups"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Transforming group elements: extracting specific object fields, formatting strings, and collecting into custom collections per group."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"GroupingByMappingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collectors Framework FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 009_006 Topic 10: groupingBy with mapping()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic10_groupingby_mapping_note.txt"})}),e.jsx(o,{note:"Notice how groupingBy(center, mapping(Student::getName, toList())) creates Map<String, List<String>> (Center → List of Names) instead of Map<String, List<Student>>! It extracts the name field directly inside the grouping bucket! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 11: groupingBy(classifier, maxBy()/minBy()) - Finding Group Extremes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.Comparator;\r
import java.util.List;\r
import java.util.Map;\r
import java.util.Optional;\r
import java.util.stream.Collectors;\r
\r
public class GroupingByMaxByDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: GROUPINGBY WITH MAXBY() / MINBY() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentScoreMetric> metrics = List.of(\r
            new StudentScoreMetric("Swadeep Paul", "Barrackpore", 94.0),\r
            new StudentScoreMetric("Priya Sharma", "Barrackpore", 88.0),\r
            new StudentScoreMetric("Tuhina Das", "Naihati", 96.5),\r
            new StudentScoreMetric("Debangshu Mukherjee", "Naihati", 91.0),\r
            new StudentScoreMetric("Abhronila Das", "Shyamnagar", 89.5),\r
            new StudentScoreMetric("Rohan Sen", "Shyamnagar", 75.0)\r
        );\r
\r
        // 1. Finding Top Scorer in EACH Center via maxBy():\r
        // Output type: Map<String, Optional<StudentScoreMetric>>\r
        System.out.println(">>> 1. Top Performer in Each Academic Center (Map<String, Optional<Student>>):");\r
        Map<String, Optional<StudentScoreMetric>> topPerCenter = metrics.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentScoreMetric::center,\r
                Collectors.maxBy(Comparator.comparingDouble(StudentScoreMetric::score))\r
            ));\r
\r
        topPerCenter.forEach((center, optStudent) -> {\r
            optStudent.ifPresent(s -> \r
                System.out.println("   🏆 " + center + " Topper: " + s.name() + " (" + s.score() + "%)")\r
            );\r
        });\r
\r
        // 2. Clean Unwrapping with collectingAndThen: Map<String, StudentScoreMetric> (NO Optional wrapper!)\r
        System.out.println("\\n>>> 2. Unwrapped Topper Map using collectingAndThen(maxBy, Optional::orElseThrow):");\r
        Map<String, StudentScoreMetric> unwrappedToppers = metrics.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentScoreMetric::center,\r
                Collectors.collectingAndThen(\r
                    Collectors.maxBy(Comparator.comparingDouble(StudentScoreMetric::score)),\r
                    Optional::orElseThrow\r
                )\r
            ));\r
\r
        unwrappedToppers.forEach((center, s) -> {\r
            System.out.println("   🥇 " + center + ": " + s.name() + " [" + s.score() + "%]");\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentScoreMetric(String name, String center, double score) {}\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 11: groupingBy with maxBy() / minBy()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAXBY & MINBY COLLECTORS:\r
   - 'Collectors.maxBy(Comparator<? super T> comp)' → Collector<T, ?, Optional<T>>.\r
   - 'Collectors.minBy(Comparator<? super T> comp)' → Collector<T, ?, Optional<T>>.\r
\r
2. UNWRAPPING OPTIONAL PATTERN:\r
   - By default, 'groupingBy(k, maxBy(comp))' returns 'Map<K, Optional<T>>'.\r
   - To unwrap the Optional into 'Map<K, T>', wrap with 'collectingAndThen()':\r
     * 'Collectors.collectingAndThen(Collectors.maxBy(comp), Optional::orElseThrow)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Why does groupingBy(classifier, maxBy(comp)) return Map<K, Optional<T>> instead of Map<K, T>?",shortAnswer:"Because maxBy() is a general reduction collector that must return Optional<T> to safely handle the possibility of an empty stream in its group.",explanation:"Even though groupingBy only creates groups for present elements, the collector's signature statically returns Optional<T>.",hint:"maxBy() statically returns an Optional<T> type.",level:"Intermediate",codeExample:"Map<String, Optional<Employee>> topByDept = list.stream().collect(groupingBy(Employee::getDept, maxBy(comp)));"},{question:"How do you eliminate the Optional<T> wrapper to get Map<K, T> directly?",shortAnswer:"By wrapping maxBy inside Collectors.collectingAndThen(maxBy(comp), Optional::get) or Optional::orElseThrow.",explanation:"collectingAndThen applies an immediate post-processing finisher function.",hint:"Use Collectors.collectingAndThen(maxBy(comp), Optional::orElseThrow).",level:"Advanced",codeExample:"groupingBy(E::getDept, collectingAndThen(maxBy(comp), Optional::orElseThrow))"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"groupingBy(classifier, maxBy()/minBy())"}),": Extreme Per-Group Extractions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extracting group champions: finding top performers, highest earners, or most recent records in each category using Comparators."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"GroupingByMaxByDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collectors Framework FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 009_006 Topic 11: groupingBy with maxBy() / minBy()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic11_groupingby_maxby_minby_note.txt"})}),e.jsx(o,{note:"maxBy() inside groupingBy() produces Map<K, Optional<T>>. If you want to unwrap the Optional directly to get Map<K, T>, combine it with Collectors.collectingAndThen(maxBy(...), Optional::get)! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 12: Collectors.filtering() (Java 9) - Retaining Empty Groups\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class CollectorsFilteringGroupsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: COLLECTORS.FILTERING() (JAVA 9) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentEntry> students = List.of(\r
            new StudentEntry("Swadeep Paul", "Barrackpore", 94.0),\r
            new StudentEntry("Tuhina Das", "Naihati", 96.5),\r
            new StudentEntry("Abhronila Das", "Shyamnagar", 78.0),\r
            new StudentEntry("Debangshu Mukherjee", "Ichapur", 65.0)\r
        );\r
\r
        // Problem: We want a Map of ALL centers to their Distinction students (score >= 90).\r
        // If Ichapur or Shyamnagar have NO distinction students, we still want the keys present with []!\r
\r
        // Approach 1 (WRONG): Upstream stream.filter() drops Shyamnagar & Ichapur entirely!\r
        Map<String, List<StudentEntry>> upstreamFiltered = students.stream()\r
            .filter(s -> s.score() >= 90.0)\r
            .collect(Collectors.groupingBy(StudentEntry::center));\r
        System.out.println("1. Upstream filter (MISSING Shyamnagar & Ichapur keys!):\\n   " + upstreamFiltered.keySet());\r
\r
        // Approach 2 (CORRECT): Java 9 Collectors.filtering() preserves ALL group keys!\r
        Map<String, List<String>> downstreamFiltered = students.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentEntry::center,\r
                Collectors.filtering(\r
                    s -> s.score() >= 90.0,\r
                    Collectors.mapping(StudentEntry::name, Collectors.toList())\r
                )\r
            ));\r
\r
        System.out.println("\\n2. Java 9 Collectors.filtering() (ALL 4 Center Keys Retained!):");\r
        downstreamFiltered.forEach((center, distinctionList) -> {\r
            System.out.println("   📍 " + center + " : " + distinctionList);\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentEntry(String name, String center, double score) {}\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 12: Collectors.filtering() (Java 9)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE UPSTREAM VS DOWNSTREAM FILTER PROBLEM:\r
   - Upstream 'stream.filter(predicate)': Discards non-matching elements BEFORE groupingBy()\r
     ever sees them. Result: Groups with 0 matching elements are missing entirely from the Map.\r
   - Downstream 'Collectors.filtering(predicate, downstream)' [Java 9]: Elements are first\r
     classified into their group bucket; then filtering is applied to each bucket.\r
     Result: All groups are present in the Map (groups with 0 matches have empty collections '[]').\r
\r
2. METHOD SIGNATURE:\r
   - '<T, A, R> Collector<T, ?, R> filtering(Predicate<? super T> predicate, Collector<? super T, A, R> downstream)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why was Collectors.filtering() added in Java 9 when stream.filter() already existed in Java 8?",shortAnswer:"To support filtering elements inside individual grouping buckets without discarding the group keys themselves. Upstream stream.filter() drops entire groups if no elements match the predicate.",explanation:"Maintains full key sets in business reporting dashboards.",hint:"Preserves grouping keys with empty collections rather than omitting the key entirely.",level:"Intermediate",codeExample:"groupingBy(Department::getName, filtering(e → e.getSalary() > 100000, toList()))"},{question:"What will the value in the Map be for a group where no elements match the filtering predicate?",shortAnswer:"An empty collection (e.g. an empty List or empty Set), depending on the downstream collector.",explanation:"The key exists and maps to an empty container rather than null or missing.",hint:"An empty collection (e.g. empty List).",level:"Beginner",codeExample:"map.get('EmptyGroup') // returns [] (not null!)"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"groupingBy(classifier, filtering())"}),": Java 9 Selective In-Group Filtering"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preserving empty groups during filtering: why Java 9 Collectors.filtering() prevents missing keys compared to upstream stream.filter()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"CollectorsFilteringGroupsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collectors Framework FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 009_006 Topic 12: Collectors.filtering() in Groups",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic12_collectors_filtering_groups_note.txt"})}),e.jsx(o,{note:"If you use upstream stream.filter() before groupingBy(), categories with 0 matching items disappear from your Map! With Java 9 Collectors.filtering(), the key is preserved with an empty List []! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 13: Collectors.partitioningBy() - Binary Predicate Partitioning\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class CollectorsPartitioningByDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: COLLECTORS.PARTITIONINGBY() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentScoreItem> students = List.of(\r
            new StudentScoreItem("Swadeep Paul", 94.0),\r
            new StudentScoreItem("Tuhina Das", 96.5),\r
            new StudentScoreItem("Abhronila Das", 78.0),\r
            new StudentScoreItem("Debangshu Mukherjee", 88.5),\r
            new StudentScoreItem("Priya Sharma", 55.0),\r
            new StudentScoreItem("Anish Dey", 38.0)\r
        );\r
\r
        // 1. Partitioning by Passing Grade (Score >= 40.0): Map<Boolean, List<StudentScoreItem>>\r
        System.out.println(">>> 1. Partitioning by Pass (>= 40.0) vs Fail (< 40.0):");\r
        Map<Boolean, List<StudentScoreItem>> passedPartition = students.stream()\r
            .collect(Collectors.partitioningBy(s -> s.score() >= 40.0));\r
\r
        System.out.println("   Passed Students (true)  : " + passedPartition.get(true).stream().map(StudentScoreItem::name).toList());\r
        System.out.println("   Failed Students (false) : " + passedPartition.get(false).stream().map(StudentScoreItem::name).toList());\r
\r
        // 2. Partitioning with Downstream counting(): Map<Boolean, Long>\r
        System.out.println("\\n>>> 2. Distinction (>= 85%) Headcount Partition:");\r
        Map<Boolean, Long> distinctionCounts = students.stream()\r
            .collect(Collectors.partitioningBy(\r
                s -> s.score() >= 85.0,\r
                Collectors.counting()\r
            ));\r
\r
        System.out.println("   Distinction Count (true)     : " + distinctionCounts.get(true));\r
        System.out.println("   Non-Distinction Count (false): " + distinctionCounts.get(false));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentScoreItem(String name, double score) {}\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 13: Collectors.partitioningBy()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS PARTITIONING:\r
   - A special case of 'groupingBy' where the classifier is a 'Predicate<T>'.\r
   - The resulting Map is ALWAYS typed as 'Map<Boolean, D>'.\r
   - Both 'true' and 'false' keys are ALWAYS guaranteed to be present in the resulting Map,\r
     even if one of the partitions has 0 elements.\r
\r
2. OVERLOADS:\r
   - 'partitioningBy(Predicate<? super T> predicate)' → Map<Boolean, List<T>>\r
   - 'partitioningBy(Predicate<? super T> predicate, Collector downstream)' → Map<Boolean, D>\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"How does partitioningBy() differ from groupingBy()?",shortAnswer:"partitioningBy() uses a Predicate<T> to divide elements into exactly two boolean buckets (true and false), whereas groupingBy() uses a Function<T, K> to classify elements into any arbitrary number of keys.",explanation:"partitioningBy() is faster and guarantees that both Boolean.TRUE and Boolean.FALSE keys are always present in the returned Map.",hint:"partitioningBy always produces a 2-key boolean map (true and false).",level:"Beginner",codeExample:"Map<Boolean, List<User>> activeInactive = list.stream().collect(partitioningBy(User::isActive));"},{question:"If all elements in a stream evaluate to true, will the false key still exist in the returned Map from partitioningBy()?",shortAnswer:"Yes! The false key will exist and its value will be an empty collection (e.g. empty List []).",explanation:"This eliminates the need to check map.containsKey(false).",hint:"Yes, maps to an empty collection.",level:"Intermediate",codeExample:"map.get(false); // Returns [] (never null!)"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Boolean Partitioning with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collectors.partitioningBy()"}),": Binary Splitting"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Splitting streams into true/false maps: Map<Boolean, List<T>>, combining partitioning with downstream reducers, and binary partitioning performance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"CollectorsPartitioningByDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collectors Framework FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 009_006 Topic 13: Collectors.partitioningBy()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic13_collectors_partitioningby_note.txt"})}),e.jsx(o,{note:"partitioningBy() is a specialized 2-way groupingBy() where the key is ALWAYS a boolean (true or false). It is faster than groupingBy and guarantees both true and false keys exist in the Map! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 14: Collectors.collectingAndThen() - Finishing Transformations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class CollectingAndThenDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: COLLECTINGANDTHEN() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentList = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"\r
        );\r
\r
        // 1. Collect to List AND THEN wrap in Collections.unmodifiableList:\r
        List<String> immutableList = studentList.stream()\r
            .filter(name -> name.contains("Das"))\r
            .collect(Collectors.collectingAndThen(\r
                Collectors.toList(),\r
                Collections::unmodifiableList\r
            ));\r
\r
        System.out.println("1. Immutable List collected: " + immutableList);\r
\r
        // 2. Collect to List AND THEN compute total character count:\r
        int totalChars = studentList.stream()\r
            .collect(Collectors.collectingAndThen(\r
                Collectors.toList(),\r
                list -> list.stream().mapToInt(String::length).sum()\r
            ));\r
\r
        System.out.println("2. Total characters across collected list: " + totalChars);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 14: Collectors.collectingAndThen()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - '<T, A, R, RR> Collector<T, A, RR> collectingAndThen(Collector<T, A, R> downstream, Function<R, RR> finisher)'\r
\r
2. HOW IT WORKS:\r
   - Executes the 'downstream' collector normally to produce intermediate result 'R'.\r
   - Passes 'R' to the 'finisher' function to transform it into final result 'RR'.\r
\r
3. COMMON APPLICATIONS:\r
   - Creating unmodifiable collections ('Collections::unmodifiableList', 'Set::copyOf').\r
   - Unwrapping Optional from 'maxBy' / 'minBy' ('Optional::orElseThrow').\r
   - Converting domain aggregates to customized DTO wrappers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,w=[{question:"What is the primary architectural purpose of Collectors.collectingAndThen()?",shortAnswer:"It adapts an existing Collector by applying an additional post-processing finisher function to its final result before returning it to the caller.",explanation:"Useful for converting collections into immutable views, unwrapping optionals, or applying custom decorators.",hint:"Applies a final transformation function to the collector's output.",level:"Intermediate",codeExample:"stream.collect(collectingAndThen(toList(), Collections::unmodifiableList));"},{question:"How does collectingAndThen() differ from calling .map() before collecting?",shortAnswer:".map() transforms individual stream elements one by one during streaming, whereas collectingAndThen() transforms the entire aggregated collection/result container once after all elements have been collected.",explanation:"map is an element-level intermediate step; collectingAndThen is a container-level terminal post-step.",hint:"map transforms individual elements; collectingAndThen transforms the final aggregated container.",level:"Intermediate",codeExample:"stream.map(fn) vs stream.collect(collectingAndThen(collector, finisher))"}];function B(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collectors.collectingAndThen()"}),": Post-Collection Transformations"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Applying finishing transformations: wrapping collected lists in unmodifiable views, unwrapping Optionals, and custom post-processing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"CollectingAndThenDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Collectors Framework FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 009_006 Topic 14: collectingAndThen() Post-Processing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic14_collectingandthen_post_processing_note.txt"})}),e.jsx(o,{note:"collectingAndThen() lets you attach an extra finishing function to ANY collector: collect to a List and THEN make it unmodifiable, or collect to a maxBy Optional and THEN unwrap it! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"}));export{N as T,M as a,v as b,k as c,O as d};
