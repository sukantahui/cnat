import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 0: The java.util.Set Interface: Mathematical Set Concept & Duplicate Rejection\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
public class SetInterfaceFundamentalsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.Set MATHEMATICAL CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<String> branchSet = new HashSet<>();\r
\r
        // 1. Adding Elements and Receiving Boolean Status:\r
        boolean added1 = branchSet.add("Barrackpore Central");\r
        boolean added2 = branchSet.add("Naihati Center");\r
        boolean added3 = branchSet.add("Shyamnagar Hub");\r
        boolean addedDuplicate = branchSet.add("Barrackpore Central"); // Duplicate!\r
\r
        System.out.println(">>> 1. Set Ingestion Results:");\r
        System.out.println("  Added 'Barrackpore Central' 1st time : " + added1);\r
        System.out.println("  Added 'Naihati Center'               : " + added2);\r
        System.out.println("  Added 'Shyamnagar Hub'              : " + added3);\r
        System.out.println("  Added 'Barrackpore Central' duplicate: " + addedDuplicate + " (Rejected!)");\r
        System.out.println("  Current Set Size : " + branchSet.size());\r
\r
        // 2. Single Null Element Permissibility:\r
        boolean addedNull1 = branchSet.add(null);\r
        boolean addedNull2 = branchSet.add(null); // Duplicate null rejected!\r
\r
        System.out.println("\\n>>> 2. Null Permissibility (At most 1 null allowed):");\r
        System.out.println("  First null added?     : " + addedNull1);\r
        System.out.println("  Duplicate null added? : " + addedNull2);\r
        System.out.println("  Set Elements          : " + branchSet);\r
\r
        System.out.println("\\n>>> MATHEMATICAL CONTRACT OF java.util.Set<E>:");\r
        System.out.println("  1. No Duplicates : Set enforces (e1.equals(e2) == false) for all element pairs.");\r
        System.out.println("  2. At Most 1 Null: Allows at most one null reference (HashSet/LinkedHashSet).");\r
        System.out.println("  3. Non-Positional: No index-based access (no 'get(int index)').");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 0: Set Interface Contract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SET CONTRACT:\r
   - Mathematical uniqueness: no duplicates.\r
   - 'add(e)' returns false if already present.\r
   - At most 1 null element permitted in HashSet/LinkedHashSet.\r
   - Non-indexed: no 'get(index)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What is the fundamental mathematical contract guaranteed by the 'java.util.Set<E>' interface in Java?",shortAnswer:"The 'java.util.Set<E>' interface guarantees mathematical set semantics: it contains no duplicate elements (no two elements 'e1' and 'e2' exist such that 'e1.equals(e2)'), permits at most one null element, and models collection membership rather than positional index sequences.",explanation:"Core contract defined in JLS and JCF specification.",hint:"Forbids duplicate elements based on equals() and permits at most one null element.",level:"Beginner",codeExample:'Set<String> set = new HashSet<>(); set.add("A"); set.add("A"); // size is 1'}];function o(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Mathematical Set"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Set"})," Interface: Mathematical Set Concept & Duplicate Rejection"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master mathematical collection uniqueness: exploring duplicate rejection mechanics, single null element permissibility, and the non-indexed contract of java.util.Set."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"SetInterfaceFundamentalsDemo.java",highlightLines:[7,10,16,17,18,19,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Set Contract FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 007_003 Topic 0: Set Interface Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic0_set_interface_contract_note.txt"})}),e.jsx(s,{note:"A Set is like an exclusive club entry register! If someone's name is already on the list, 'set.add()' simply says 'false' and does not add them again! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 1: java.util.HashSet Internal Mechanics: Backed Internally by a HashMap Instance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
import java.util.HashSet;\r
\r
public class HashSetHashMapBackingInternalsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: HashSet BACKED BY HashMap INTERNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HashSet<String> studentSet = new HashSet<>();\r
        studentSet.add("Swadeep Paul (Barrackpore)");\r
        studentSet.add("Tuhina Das (Naihati)");\r
\r
        // Inspecting private transient HashMap<E,Object> map field inside HashSet:\r
        Field mapField = HashSet.class.getDeclaredField("map");\r
        mapField.setAccessible(true);\r
        HashMap<?, ?> internalMap = (HashMap<?, ?>) mapField.get(studentSet);\r
\r
        System.out.println(">>> 1. Reflecting Inside HashSet's Private State:");\r
        System.out.println("  HashSet Class          : " + studentSet.getClass().getName());\r
        System.out.println("  Internal Backing Object: " + internalMap.getClass().getName());\r
        System.out.println("  Internal Map Size      : " + internalMap.size());\r
        System.out.println("  Internal Map Entries   : " + internalMap);\r
\r
        System.out.println("\\n>>> HOW HashSet ACTUALLY WORKS UNDER THE HOOD:");\r
        System.out.println("  - A 'HashSet' is NOT a separate data structure at all!");\r
        System.out.println("  - In JDK source code: 'private transient HashMap<E,Object> map;'");\r
        System.out.println("  - When you call 'hashSet.add(e)', it literally calls: 'map.put(e, PRESENT) == null'!");\r
        System.out.println("  - Your set elements become the KEYS of the internal HashMap!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 1: HashSet Backing HashMap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASHSET INTERNALS:\r
   - Backed by 'private transient HashMap<E, Object> map;'.\r
   - 'set.add(e)' → calls 'map.put(e, PRESENT)'.\r
   - Set elements are stored as KEYS in the internal HashMap.\r
   - Reuses HashMap's hash bucket and red-black tree architecture.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What underlying data structure is used by 'java.util.HashSet' internally to store elements?",shortAnswer:"'java.util.HashSet' is backed internally by an instance of 'java.util.HashMap'. In the JDK source code, HashSet declares 'private transient HashMap<E,Object> map;'. Every element added to the HashSet is stored as a KEY in the backing HashMap.",explanation:"Classic architectural reuse pattern in the Java standard library.",hint:"HashSet is backed internally by a HashMap where set elements serve as map keys.",level:"Intermediate",codeExample:"public boolean add(E e) { return map.put(e, PRESENT) == null; }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"HashMap Backing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.HashSet"})," Internal Mechanics: Backed Internally by a ",e.jsx("code",{className:"text-purple-400 font-mono",children:"HashMap"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace internal JDK source mechanics: inspecting the private ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"map"})," field to understand how HashSet delegates all storage and uniqueness logic to HashMap."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"HashSetHashMapBackingInternalsDemo.java",highlightLines:[7,10,16,17,20,21,22,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"HashSet Backing FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_003 Topic 1: HashSet Backing HashMap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic1_hashset_backing_hashmap_note.txt"})}),e.jsx(s,{note:"Here is one of Java's best-kept secrets: HashSet is not a unique data structure! It is literally just a HashMap in disguise, where your elements are the keys and a dummy dummy object called PRESENT is the value! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 2: The PRESENT Dummy Value: How HashSet Stores Elements as Keys in HashMap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
import java.util.HashSet;\r
import java.util.Map;\r
\r
public class HashSetPresentDummyValueDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE PRESENT DUMMY VALUE IN HashSet - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Inspecting private static final Object PRESENT constant in HashSet:\r
        Field presentField = HashSet.class.getDeclaredField("PRESENT");\r
        presentField.setAccessible(true);\r
        Object presentObject = presentField.get(null);\r
\r
        System.out.println(">>> 1. Inspecting 'PRESENT' Dummy Constant:");\r
        System.out.println("  PRESENT Value Object : " + presentObject);\r
        System.out.println("  PRESENT Class Name   : " + presentObject.getClass().getName());\r
\r
        // Inspecting internal HashMap entry values:\r
        HashSet<String> courses = new HashSet<>();\r
        courses.add("Java Core (Barrackpore)");\r
        courses.add("Spring Boot (Naihati)");\r
\r
        Field mapField = HashSet.class.getDeclaredField("map");\r
        mapField.setAccessible(true);\r
        HashMap<?, ?> internalMap = (HashMap<?, ?>) mapField.get(courses);\r
\r
        System.out.println("\\n>>> 2. Inspecting Backing HashMap Key-Value Entries:");\r
        for (Map.Entry<?, ?> entry : internalMap.entrySet()) {\r
            System.out.printf("  Key (Set Element): %-25s | Value (Dummy): %s (Same PRESENT instance? %b)%n",\r
                    entry.getKey(), entry.getValue(), (entry.getValue() == presentObject));\r
        }\r
\r
        System.out.println("\\n>>> WHY JAVAC USES A SINGLE 'PRESENT' DUMMY OBJECT:");\r
        System.out.println("  1. Memory Efficiency : Only ONE static instance of 'new Object()' is created for the entire JVM life cycle.");\r
        System.out.println("  2. Map Compatibility: Every entry in the backing HashMap points its value reference to that exact same single PRESENT instance.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 2: The PRESENT Dummy Value\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE PRESENT CONSTANT:\r
   - 'private static final Object PRESENT = new Object();'.\r
   - Shared across all HashSet instances.\r
   - Serves as dummy value in 'map.put(element, PRESENT)'.\r
   - Zero memory overhead since only 1 instance exists.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is the purpose of the 'private static final Object PRESENT' constant in java.util.HashSet?",shortAnswer:"Because 'HashMap' requires both a key and a value ('put(K, V)'), but 'HashSet' only cares about elements (keys), HashSet defines a single dummy dummy object 'private static final Object PRESENT = new Object();'. Every entry stored in the backing HashMap uses the set element as the key and this shared static 'PRESENT' object as the value, minimizing heap allocation.",explanation:"Internal design of java.util.HashSet.",hint:"A static shared dummy Object used as the value for all keys in the backing HashMap.",level:"Intermediate",codeExample:"private static final Object PRESENT = new Object(); // Shared dummy value"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"PRESENT Constant"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"PRESENT"})," Dummy Value: How HashSet Stores Elements as Map Keys"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Inspect internal dummy placeholders: understanding why HashSet utilizes a static ",e.jsx("code",{className:"text-amber-300 font-mono",children:"PRESENT"})," Object singleton as dummy values in the backing HashMap."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"HashSetPresentDummyValueDemo.java",highlightLines:[7,10,16,17,18,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"PRESENT Constant FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 007_003 Topic 2: The PRESENT Dummy Value",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic2_present_dummy_value_note.txt"})}),e.jsx(s,{note:"Why does HashSet have 'PRESENT'? Because HashMap requires a Key and a Value! HashSet puts your object as the Key, and puts 'PRESENT' as the Value! All keys in the set share the exact same single dummy object! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 3: How HashSet Determines Uniqueness: hashCode() Lookup & equals() Verification\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.Objects;\r
import java.util.Set;\r
\r
class StudentRegistration {\r
    private final int rollNumber;\r
    private final String name;\r
\r
    public StudentRegistration(int rollNumber, String name) {\r
        this.rollNumber = rollNumber;\r
        this.name = name;\r
    }\r
\r
    // STEP 1: hashCode() determines which hash bucket to inspect:\r
    @Override\r
    public int hashCode() {\r
        System.out.println("    [hashCode() INVOKED] for roll: " + rollNumber);\r
        return Objects.hash(rollNumber);\r
    }\r
\r
    // STEP 2: equals() is invoked ONLY if a bucket hash collision occurs:\r
    @Override\r
    public boolean equals(Object obj) {\r
        System.out.println("    [equals() INVOKED] comparing with roll: " + rollNumber);\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        StudentRegistration other = (StudentRegistration) obj;\r
        return this.rollNumber == other.rollNumber;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "Student[Roll=" + rollNumber + ", Name=" + name + "]";\r
    }\r
}\r
\r
public class HashSetUniquenessHashCodeEqualsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: HOW HashSet DETERMINES UNIQUENESS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<StudentRegistration> register = new HashSet<>();\r
\r
        StudentRegistration s1 = new StudentRegistration(101, "Swadeep Paul");\r
        StudentRegistration s2 = new StudentRegistration(102, "Tuhina Das");\r
        StudentRegistration s3 = new StudentRegistration(101, "Swadeep Paul (Duplicate Attempt)");\r
\r
        System.out.println(">>> 1. Adding 1st Student (Roll 101):");\r
        register.add(s1);\r
\r
        System.out.println("\\n>>> 2. Adding 2nd Student (Roll 102 - Distinct Hash):");\r
        register.add(s2);\r
\r
        System.out.println("\\n>>> 3. Adding 3rd Student (Roll 101 - Hash Match Triggers equals()):");\r
        boolean duplicateAdded = register.add(s3);\r
        System.out.println("  Was duplicate admitted? : " + duplicateAdded + " (Rejected!)");\r
        System.out.println("  Final Registry Size     : " + register.size());\r
\r
        System.out.println("\\n>>> THE 2-STEP UNIQUENESS VERIFICATION ALGORITHM:");\r
        System.out.println("  Step 1: Compute 'hash = key.hashCode()'. Locate bucket index '(n - 1) & hash'.");\r
        System.out.println("  Step 2: If bucket is empty -> insert immediately.");\r
        System.out.println("  Step 3: If bucket has node -> invoke 'equals()'. If equals returns true -> REJECT as duplicate!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 3: HashSet Uniqueness Algorithm\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNIQUENESS ALGORITHM:\r
   - Step 1: 'hashCode()' calculates target bucket.\r
   - Step 2: If bucket empty → insert.\r
   - Step 3: If bucket occupied → invoke 'equals()'.\r
   - If 'equals() == true' → rejected (duplicate).\r
   - If 'equals() == false' → inserted (collision handled).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Describe the exact 2-step process used by 'HashSet' to determine if an incoming element is a duplicate.",shortAnswer:"1. 'Bucket Calculation (hashCode)': HashSet calls 'element.hashCode()' to compute the hash and identify the target bucket index. If the bucket is empty, the element is inserted immediately with zero collision. 2. 'Equality Verification (equals)': If the bucket already contains nodes with matching hash codes, HashSet calls 'existingElement.equals(newElement)'. If 'equals()' returns true, the element is rejected as a duplicate; if false, it is chained into the bucket.",explanation:"Foundational hash bucket insertion algorithm in Java Collections.",hint:"Step 1: hashCode() finds bucket. Step 2: equals() confirms if elements are identical.",level:"Intermediate",codeExample:"if (p.hash == hash && ((k = p.key) == key || (key != null && key.equals(k)))) // Duplicate!"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Uniqueness Verification"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How HashSet Determines Uniqueness: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"hashCode()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"equals()"})," Verification"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace hash bucket collisions: understanding the two-step verification workflow where ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"hashCode()"})," locates the bucket and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"equals()"})," confirms uniqueness."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"HashSetUniquenessHashCodeEqualsDemo.java",highlightLines:[7,10,19,20,26,27,28,50,56]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Uniqueness Verification FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 007_003 Topic 3: HashSet Uniqueness Verification",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic3_hashset_uniqueness_note.txt"})}),e.jsx(s,{note:"If you override equals(), you MUST override hashCode()! If two objects are equal according to equals(), they must produce the exact same hashCode, otherwise HashSet will place them in different buckets and admit duplicates! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Java Core Tutorial - Module 007_003: Set Implementations & TreeSet Internals\r
 * Topic 4: HashSet Performance: O(1) Constant Time add(), remove(), contains() Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
public class HashSetPerformanceCharacteristicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: HashSet O(1) PERFORMANCE PROFILE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<Integer> largeHashSet = new HashSet<>(150000);\r
        for (int i = 0; i < 100000; i++) largeHashSet.add(i);\r
\r
        // 1. O(1) CONTAINS CHECK (Hash Bucket Direct Jump):\r
        long t1 = System.nanoTime();\r
        boolean found = largeHashSet.contains(75000); // Directly hashes to bucket!\r
        long t2 = System.nanoTime();\r
        System.out.printf(">>> 1. O(1) Membership Lookup (contains(75000)): %b (%d ns)%n", found, (t2 - t1));\r
\r
        // 2. O(1) REMOVAL (Hash Bucket Direct Unlink):\r
        long t3 = System.nanoTime();\r
        boolean removed = largeHashSet.remove(75000);\r
        long t4 = System.nanoTime();\r
        System.out.printf(">>> 2. O(1) Removal (remove(75000))            : %b (%d ns)%n", removed, (t4 - t3));\r
\r
        System.out.println("\\n>>> WHY HashSet DELIVERS TRUE O(1) CONSTANT TIME:");\r
        System.out.println("  1. No Sequential Scanning: Does not walk through 100,000 elements like ArrayList.");\r
        System.out.println("  2. Direct Array Indexing : 'bucketIndex = (table.length - 1) & hash' jumps directly to the target memory slot!");\r
        System.out.println("  3. Load Factor & TreeBins: Rehashes at 0.75 load factor and turns long bucket chains into O(log n) Red-Black trees if collisions exceed 8!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,H=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_003: Set Implementations & TreeSet Internals\r
Topic 4: HashSet Performance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASHSET PERFORMANCE:\r
   - add(), remove(), contains() → O(1) average.\r
   - Jump to bucket via: '(length - 1) & hash'.\r
   - Load factor: 0.75 default before rehashing.\r
   - Java 8+ Treeification: bucket converts to Red-Black tree at 8 nodes (O(log n) worst-case).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Under what conditions does 'HashSet.contains()' operate in O(1) constant time, and what happens if extreme hash collisions occur?",shortAnswer:"'HashSet.contains()' operates in O(1) constant time assuming a well-distributed hash function that spreads elements uniformly across buckets. In the worst-case scenario where many elements produce the identical hash code, elements chain in the same bucket. In Java 8+, if a bucket chain exceeds 8 nodes, it transforms from a linked list into a self-balancing Red-Black tree (TreeBin), guaranteeing O(log n) worst-case performance instead of O(n).",explanation:"Java 8 HashMap/HashSet collision handling architecture.",hint:"O(1) with uniform hash distribution; converts to O(log n) Red-Black tree if bucket has > 8 collisions.",level:"Intermediate",codeExample:"set.contains(key); // O(1) hash bucket jump; O(log n) if bucket treeified"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"O(1) Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["HashSet Performance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(1)"})," Constant Time ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"add()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"remove()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"contains()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze constant-time hash mechanics: exploring direct bucket address computation, load factor thresholds (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"0.75"}),"), and Java 8 treeification worst-case guarantees."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:j,title:"HashSetPerformanceCharacteristicsDemo.java",highlightLines:[7,10,16,17,22,23,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"HashSet Performance FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:H,title:"Module 007_003 Topic 4: HashSet Performance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_003_topic4_hashset_performance_note.txt"})}),e.jsx(s,{note:"If you need to check if 100,000 voter IDs or customer codes exist, an ArrayList takes seconds, but a HashSet takes nanoseconds! Direct bucket hashing makes lookup instantaneous! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{I as T,O as a,M as b,C as c,R as d};
