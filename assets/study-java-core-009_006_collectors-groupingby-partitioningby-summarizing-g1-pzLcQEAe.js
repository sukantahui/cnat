import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 5: Collectors.groupingBy() - Overview of Classification Pipelines\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class GroupingByOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: COLLECTORS.GROUPINGBY() OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentProfile> students = List.of(\r
            new StudentProfile("Swadeep Paul", "Barrackpore", "Java Core"),\r
            new StudentProfile("Tuhina Das", "Naihati", "Spring Boot"),\r
            new StudentProfile("Abhronila Das", "Barrackpore", "Python"),\r
            new StudentProfile("Debangshu Mukherjee", "Naihati", "Java Core"),\r
            new StudentProfile("Priya Sharma", "Barrackpore", "Java Core")\r
        );\r
\r
        // 1. Grouping Students by Center: Map<String, List<StudentProfile>>\r
        System.out.println(">>> 1. Grouping Students by Academic Center:");\r
        Map<String, List<StudentProfile>> byCenter = students.stream()\r
            .collect(Collectors.groupingBy(StudentProfile::center));\r
\r
        byCenter.forEach((center, list) -> {\r
            System.out.println("   📍 Center: " + center + " (" + list.size() + " students)");\r
            list.forEach(s -> System.out.println("      - " + s.name() + " [" + s.course() + "]"));\r
        });\r
\r
        // 2. Grouping Students by Course: Map<String, List<StudentProfile>>\r
        System.out.println("\\n>>> 2. Grouping Students by Course Title:");\r
        Map<String, List<StudentProfile>> byCourse = students.stream()\r
            .collect(Collectors.groupingBy(StudentProfile::course));\r
\r
        byCourse.forEach((course, list) -> {\r
            System.out.println("   📚 Course: " + course + " -> " + list.stream().map(StudentProfile::name).toList());\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentProfile(String name, String center, String course) {}\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 5: Collectors.groupingBy() Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS GROUPINGBY:\r
   - Groups elements according to a classification function and returns a 'Map<K, List<T>>' (by default).\r
   - Equivalent to SQL 'GROUP BY' clause.\r
\r
2. THE THREE OVERLOADS OF GROUPINGBY:\r
   1. 'groupingBy(classifier)'\r
      - Produces 'Map<K, List<T>>' (Standard HashMap).\r
   2. 'groupingBy(classifier, downstreamCollector)'\r
      - Produces 'Map<K, D>' (Applies downstream reduction to grouped values).\r
   3. 'groupingBy(classifier, mapFactorySupplier, downstreamCollector)'\r
      - Produces custom Map type (e.g. 'TreeMap::new') with downstream reduction.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the default Map and Collection type returned by the 1-argument Collectors.groupingBy(classifier)?",shortAnswer:"It returns a java.util.HashMap containing keys of classifier type K and values of java.util.ArrayList containing elements of type T (Map<K, List<T>>).",explanation:"If a different Map or Collection type is needed, the 2-arg or 3-arg overloads must be used.",hint:"Returns HashMap<K, List<T>>.",level:"Beginner",codeExample:"Map<String, List<Student>> map = list.stream().collect(Collectors.groupingBy(Student::getCenter));"},{question:"Can the classification function in groupingBy() return null?",shortAnswer:"In standard HashMap implementations, null keys are permitted by HashMap, but using null keys is considered an anti-pattern. If a TreeMap supplier is passed, returning null will throw a NullPointerException.",explanation:"Prefer using Optional or sentinel default values instead of null keys.",hint:"Avoid null classifier keys to prevent TreeMap exceptions and maintain clean design.",level:"Intermediate",codeExample:"s → s.getCenter() != null ? s.getCenter() : 'Unassigned'"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Classification with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collectors.groupingBy()"}),": Overview & Taxonomy"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Mastering SQL GROUP BY in pure Java: classifying streams into Maps based on classifier functions, Map suppliers, and downstream reductions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"GroupingByOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 009_006 Topic 5: Collectors.groupingBy() Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic5_groupingby_overview_note.txt"})}),e.jsx(o,{note:"Collectors.groupingBy() is the crown jewel of the Stream API! It brings the full expressive power of relational SQL GROUP BY into strongly typed Java memory! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 6: Single-Level groupingBy() - Custom Range & Tier Classification\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class SingleLevelGroupingByDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: SINGLE-LEVEL GROUPINGBY() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentScoreItem> students = List.of(\r
            new StudentScoreItem("Swadeep Paul", 94.0),\r
            new StudentScoreItem("Tuhina Das", 96.5),\r
            new StudentScoreItem("Abhronila Das", 78.0),\r
            new StudentScoreItem("Debangshu Mukherjee", 88.5),\r
            new StudentScoreItem("Priya Sharma", 62.0),\r
            new StudentScoreItem("Anish Dey", 45.0)\r
        );\r
\r
        // Classifying students into Grade Tiers via custom lambda classifier:\r
        // Tier 1: Distinction (>= 85)\r
        // Tier 2: First Division (>= 60 and < 85)\r
        // Tier 3: Pass (>= 40 and < 60)\r
        Map<String, List<StudentScoreItem>> gradeTierMap = students.stream()\r
            .collect(Collectors.groupingBy(s -> {\r
                if (s.score() >= 85.0) return "DISTINCTION (>= 85%)";\r
                if (s.score() >= 60.0) return "FIRST DIVISION (60-84%)";\r
                return "PASS CLASS (40-59%)";\r
            }));\r
\r
        System.out.println(">>> CLASSIFICATION BY PERFORMANCE TIER:");\r
        gradeTierMap.forEach((tier, list) -> {\r
            System.out.println("   🏅 " + tier + ":");\r
            list.forEach(s -> System.out.println("      - " + s.name() + " (" + s.score() + "%)"));\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentScoreItem(String name, double score) {}\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 6: Single-Level groupingBy()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CLASSIFIER FUNCTION FLEXIBILITY:\r
   - The classifier function 'Function<? super T, ? extends K>' maps an element to its grouping key.\r
   - Types of Classifiers:\r
     1. Property Extractor: 'Student::getCenter' → Groups by center.\r
     2. Computed Classification: 's → s.getScore() >= 85 ? "A" : "B"' → Groups by conditional tier.\r
     3. Compound Key Object: 's → new CenterCourseKey(s.getCenter(), s.getCourse())'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Can a grouping classifier categorize elements into keys that are not fields on the original object?",shortAnswer:"Yes! The classifier is a general Function<T, K> that can compute any arbitrary key value (such as age brackets, string lengths, ranges, or custom enum values) dynamically for each element.",explanation:"This allows dynamic classification without modifying domain models.",hint:"The classifier can be any function calculating dynamic keys.",level:"Beginner",codeExample:"words.stream().collect(Collectors.groupingBy(String::length)); // Groups by word length"},{question:"How do you group by multiple fields (e.g. Center AND Course) in single-level grouping?",shortAnswer:"By creating and returning a Java Record (or composite key class) with value-based equals and hashCode from the classifier function: groupingBy(s → new CenterCourse(s.center(), s.course())).",explanation:"Java records provide automatic value equality, making them perfect composite grouping keys.",hint:"Use a Java record as a composite key in the classifier function.",level:"Intermediate",codeExample:"record BranchCourse(String branch, String course) {}\\nstream.collect(groupingBy(s → new BranchCourse(s.getBranch(), s.getCourse())));"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Single-Level Grouping: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Map<K, List<V>>"})," Deep Dive"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Classifying domain models into keyed lists: custom classifier lambdas, grouping by calculated ranges, and processing grouped entries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"SingleLevelGroupingByDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 009_006 Topic 6: Single-Level groupingBy()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic6_single_level_groupingby_note.txt"})}),e.jsx(o,{note:"Your classifier function does not have to be a simple getter! You can pass any complex lambda to calculate age brackets, salary tiers, or grade levels on the fly! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 7: Multi-Level Nested groupingBy() Pipelines\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class MultiLevelGroupingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: MULTI-LEVEL NESTED GROUPINGBY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<EnrollmentRecord> enrollments = List.of(\r
            new EnrollmentRecord("Swadeep Paul", "Barrackpore", "Java Core"),\r
            new EnrollmentRecord("Priya Sharma", "Barrackpore", "Java Core"),\r
            new EnrollmentRecord("Rohan Sen", "Barrackpore", "Spring Boot"),\r
            new EnrollmentRecord("Tuhina Das", "Naihati", "Spring Boot"),\r
            new EnrollmentRecord("Debangshu Mukherjee", "Naihati", "Java Core"),\r
            new EnrollmentRecord("Abhronila Das", "Shyamnagar", "Java Core")\r
        );\r
\r
        // 2-Level Multi-Grouping:\r
        // Outer Key: Center (String)\r
        // Inner Key: Course (String)\r
        // Value: List<EnrollmentRecord>\r
        // Result Type: Map<String, Map<String, List<EnrollmentRecord>>>\r
        Map<String, Map<String, List<EnrollmentRecord>>> hierarchy = enrollments.stream()\r
            .collect(Collectors.groupingBy(\r
                EnrollmentRecord::center,                                    // Level 1: Group by Center\r
                Collectors.groupingBy(EnrollmentRecord::course)             // Level 2: Group by Course\r
            ));\r
\r
        System.out.println(">>> 2-TIER NESTED HIERARCHY (Center -> Course -> Students):");\r
        hierarchy.forEach((center, courseMap) -> {\r
            System.out.println("📍 CENTER: " + center);\r
            courseMap.forEach((course, studentList) -> {\r
                System.out.println("   📚 " + course + " (" + studentList.size() + " students):");\r
                studentList.forEach(s -> System.out.println("      - " + s.studentName()));\r
            });\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record EnrollmentRecord(String studentName, String center, String course) {}\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 7: Multi-Level Nested groupingBy()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NESTED GROUPING MECHANICS:\r
   - The 2-argument 'Collectors.groupingBy(classifier, downstreamCollector)' accepts ANY Collector as its downstream argument.\r
   - By passing another 'groupingBy()' as the downstream collector, a multi-tier nested Map structure is formed:\r
     * 'Map<K1, Map<K2, List<T>>>' (2-Level).\r
     * 'Map<K1, Map<K2, Map<K3, List<T>>>>' (3-Level).\r
\r
2. PATTERN FORMULA:\r
   - 'collect(groupingBy(Entity::getPrimary, groupingBy(Entity::getSecondary)))'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What is the return type of nesting 3 groupingBy collectors inside each other?",shortAnswer:"Map<K1, Map<K2, Map<K3, List<T>>>>, where K1, K2, and K3 are the key types produced by the outer, middle, and innermost classifiers respectively.",explanation:"Each nested groupingBy adds another layer of Map hierarchy.",hint:"Map<K1, Map<K2, Map<K3, List<T>>>>",level:"Intermediate",codeExample:"stream.collect(groupingBy(T::getK1, groupingBy(T::getK2, groupingBy(T::getK3))));"},{question:"Can you pass a downstream reduction collector (like counting or toSet) into the innermost groupingBy in multi-level grouping?",shortAnswer:"Yes! The innermost groupingBy can take any downstream collector, producing structures like Map<K1, Map<K2, Long>> (counting) or Map<K1, Map<K2, Set<String>>> (mapping to sets).",explanation:"This provides extreme flexibility for complex multi-dimensional analytics.",hint:"The innermost groupingBy accepts any standard downstream reducer.",level:"Advanced",codeExample:"stream.collect(groupingBy(E::getCenter, groupingBy(E::getCourse, counting())));"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Multi-Level Grouping: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Map<K1, Map<K2, List<V>>>"})," Nested Pipelines"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Constructing multi-dimensional hierarchy maps: nesting groupingBy() inside groupingBy() for complex enterprise classification trees."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"MultiLevelGroupingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 009_006 Topic 7: Multi-Level Nested Grouping",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic7_multilevel_nested_grouping_note.txt"})}),e.jsx(o,{note:"Multi-level grouping is achieved by passing another groupingBy() collector as the downstream argument to the outer groupingBy()! This creates a nested hierarchy like Center → Course → List of Students! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 8: Downstream Collectors in groupingBy() - Architectural Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.Map;\r
import java.util.Set;\r
import java.util.stream.Collectors;\r
\r
public class DownstreamCollectorsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: DOWNSTREAM COLLECTORS IN GROUPINGBY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentData> students = List.of(\r
            new StudentData("Swadeep Paul", "Barrackpore", 94.0),\r
            new StudentData("Priya Sharma", "Barrackpore", 82.0),\r
            new StudentData("Tuhina Das", "Naihati", 96.5),\r
            new StudentData("Abhronila Das", "Shyamnagar", 88.0),\r
            new StudentData("Debangshu Mukherjee", "Naihati", 91.0)\r
        );\r
\r
        // 1. Downstream counting(): Map<String, Long> (Student count per center)\r
        Map<String, Long> countPerCenter = students.stream()\r
            .collect(Collectors.groupingBy(StudentData::center, Collectors.counting()));\r
        System.out.println("1. Student Count per Center: " + countPerCenter);\r
\r
        // 2. Downstream toSet(): Map<String, Set<String>> (Unique student names per center)\r
        Map<String, Set<String>> namesPerCenter = students.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentData::center,\r
                Collectors.mapping(StudentData::name, Collectors.toSet())\r
            ));\r
        System.out.println("2. Unique Names per Center: " + namesPerCenter);\r
\r
        // 3. Downstream averagingDouble(): Map<String, Double> (Average score per center)\r
        Map<String, Double> avgScorePerCenter = students.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentData::center,\r
                Collectors.averagingDouble(StudentData::score)\r
            ));\r
        System.out.println("3. Average Score per Center: " + avgScorePerCenter);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentData(String name, String center, double score) {}\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 8: Downstream Collectors Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A DOWNSTREAM COLLECTOR:\r
   - When elements are classified into buckets by 'groupingBy()', the downstream collector\r
     is responsible for processing and accumulating the elements in each individual bucket.\r
   - Default downstream: 'Collectors.toList()'.\r
\r
2. POPULAR DOWNSTREAM COLLECTORS:\r
   - 'counting()': Counts items in each group → 'Map<K, Long>'.\r
   - 'mapping(fn, downstream)': Maps element fields before collecting → 'Map<K, List<R>>'.\r
   - 'summingInt() / averagingDouble()': Calculates metrics per group → 'Map<K, Double>'.\r
   - 'maxBy(comp) / minBy(comp)': Finds extremes per group → 'Map<K, Optional<T>>'.\r
   - 'filtering(pred, downstream)' [Java 9]: Filters within groups.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,C=[{question:"What does the downstream collector in groupingBy(classifier, downstream) operate on?",shortAnswer:"The downstream collector operates independently on the sub-stream of elements that belong to each specific classification group/bucket.",explanation:"This enables per-group aggregations without manual iteration.",hint:"Operates on the elements assigned to each group bucket.",level:"Intermediate",codeExample:"stream.collect(groupingBy(Student::getCenter, counting()));"},{question:"What is the return type of groupingBy(Student::getCenter, toSet())?",shortAnswer:"Map<String, Set<Student>>, where each key maps to a Set rather than the default List.",explanation:"Passing toSet() as downstream changes the value container from List to Set.",hint:"Map<String, Set<Student>>",level:"Beginner",codeExample:"Map<String, Set<Student>> map = stream.collect(groupingBy(Student::getCenter, toSet()));"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Downstream Collectors in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"groupingBy()"}),": Architecture & Composition"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Composing collectors: transforming grouped lists into custom aggregations, counts, transformed collections, and statistical summaries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"DownstreamCollectorsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 009_006 Topic 8: Downstream Collectors Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic8_downstream_collectors_overview_note.txt"})}),e.jsx(o,{note:"By default, groupingBy() puts grouped items into a List. But when you pass a downstream collector, you can replace that List with a Count (Long), a Set, an Average (Double), or the highest scorer! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 9: groupingBy(classifier, counting()) - Frequency Tables & Distribution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
\r
public class GroupingByCountingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: GROUPINGBY WITH COUNTING() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentCourseEnrollment> enrollments = List.of(\r
            new StudentCourseEnrollment("Swadeep Paul", "Java Core"),\r
            new StudentCourseEnrollment("Priya Sharma", "Java Core"),\r
            new StudentCourseEnrollment("Tuhina Das", "Spring Boot"),\r
            new StudentCourseEnrollment("Abhronila Das", "Java Core"),\r
            new StudentCourseEnrollment("Debangshu Mukherjee", "DevOps"),\r
            new StudentCourseEnrollment("Anish Dey", "Spring Boot"),\r
            new StudentCourseEnrollment("Rohan Sen", "Java Core")\r
        );\r
\r
        // 1. Enrollment Count by Course (Histogram)\r
        System.out.println(">>> 1. Course Enrollment Frequency Histogram:");\r
        Map<String, Long> courseCounts = enrollments.stream()\r
            .collect(Collectors.groupingBy(\r
                StudentCourseEnrollment::courseTitle,\r
                Collectors.counting()\r
            ));\r
\r
        courseCounts.forEach((course, count) -> {\r
            System.out.println("   📊 " + course + ": " + count + " students enrolled");\r
        });\r
\r
        // 2. Word Frequency Counter in a Sentence\r
        String text = "java streams are fast and java streams are declarative and clean";\r
        Map<String, Long> wordFrequencies = Arrays.stream(text.split(" "))\r
            .collect(Collectors.groupingBy(\r
                word -> word,\r
                Collectors.counting()\r
            ));\r
\r
        System.out.println("\\n>>> 2. Word Frequency Distribution:");\r
        wordFrequencies.forEach((word, freq) -> {\r
            System.out.println("   - '" + word + "': " + freq + " times");\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentCourseEnrollment(String studentName, String courseTitle) {}\r
}\r
`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 9: groupingBy with counting()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FREQUENCY PATTERN:\r
   - 'Collectors.groupingBy(classifier, Collectors.counting())'\r
   - Produces 'Map<K, Long>' representing counts of elements in each classification group.\r
\r
2. EQUIVALENT SQL:\r
   - 'SELECT courseTitle, COUNT(*) FROM enrollments GROUP BY courseTitle;'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"What is the return type of Collectors.groupingBy(Function, Collectors.counting())?",shortAnswer:"Map<K, Long>, where K is the key type returned by the classifier function and values are 64-bit Long counts.",explanation:"Collectors.counting() always produces a Long count.",hint:"Map<K, Long>",level:"Beginner",codeExample:"Map<String, Long> map = stream.collect(groupingBy(Word::text, counting()));"},{question:"How can you sort the resulting frequency map by count descending?",shortAnswer:"By streaming the map.entrySet(), sorting with Map.Entry.comparingByValue(Comparator.reverseOrder()), and collecting into a LinkedHashMap.",explanation:"Preserves the sorted order in a newly collected map.",hint:"Stream entrySet, sort by comparingByValue().reversed(), collect to LinkedHashMap.",level:"Intermediate",codeExample:"map.entrySet().stream().sorted(Map.Entry.<String, Long>comparingByValue().reversed()).collect(toMap(Entry::getKey, Entry::getValue, (e1, e2) → e1, LinkedHashMap::new));"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"groupingBy(classifier, counting())"}),": Item Frequencies & Analytics"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Calculating group frequencies: building occurrence histograms, counting entity distributions, and ranking categories."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"GroupingByCountingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:w,title:"Module 009_006 Topic 9: groupingBy with counting()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic9_groupingby_counting_note.txt"})}),e.jsx(o,{note:"This is the cleanest way in Java to create a frequency table or histogram! Just group by the key and pass counting() as downstream! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{j as T,N as a,k as b,L as c,D as d};
