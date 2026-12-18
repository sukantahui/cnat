import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 006_002: Generic Methods, Constructors & Type Inference\r
 * Topic 5: Generic Constructors: Parameterizing Constructors Independently\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
// Non-generic class containing a GENERIC CONSTRUCTOR:\r
class StudentEntryRecord {\r
    private final String description;\r
\r
    // Generic Constructor: Declares '<T>' independently for constructor arguments:\r
    public <T> StudentEntryRecord(T inputData) {\r
        this.description = "Entry [" + inputData.getClass().getSimpleName() + "]: " + inputData.toString();\r
    }\r
\r
    public String getDescription() { return description; }\r
}\r
\r
public class GenericConstructorIndependenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: GENERIC CONSTRUCTORS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Initializing using String:\r
        StudentEntryRecord rec1 = new StudentEntryRecord("Swadeep Paul (Barrackpore)");\r
\r
        // 2. Initializing using Integer:\r
        StudentEntryRecord rec2 = new StudentEntryRecord(101);\r
\r
        // 3. Initializing using Double:\r
        StudentEntryRecord rec3 = new StudentEntryRecord(9850.75);\r
\r
        System.out.println(">>> Initialized Records via Generic Constructor:");\r
        System.out.println("  Record 1: " + rec1.getDescription());\r
        System.out.println("  Record 2: " + rec2.getDescription());\r
        System.out.println("  Record 3: " + rec3.getDescription());\r
\r
        System.out.println("\\n>>> SYNTAX RULES FOR GENERIC CONSTRUCTORS:");\r
        System.out.println("  1. The type parameter '<T>' appears immediately before the constructor name.");\r
        System.out.println("  2. Allowed in both generic and non-generic classes.");\r
        System.out.println("  3. Explicit witness syntax: 'new <String>StudentEntryRecord("Data")'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_002: Generic Methods, Constructors & Type Inference\r
Topic 5: Generic Constructors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERIC CONSTRUCTORS:\r
   - 'public <T> ClassName(T arg)'.\r
   - '<T>' placed before constructor name.\r
   - Can exist in non-generic classes.\r
   - Flexible polymorphic constructor ingestion.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Can a non-generic class have a generic constructor, and what is its declaration syntax?",shortAnswer:"YES. A non-generic class can define a generic constructor by declaring the type parameter '<T>' immediately before the constructor name: 'public <T> MyClass(T input)'. This allows the constructor to accept and process polymorphic arguments independently while the class itself remains non-generic.",explanation:"Useful for converting heterogeneous inputs into standard internal representations.",hint:"Yes; declared as 'public <T> ClassName(T arg)' immediately before the constructor name.",level:"Intermediate",codeExample:"public class Entry { public <T> Entry(T value) { ... } }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Generic Constructors"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Generic Constructors: Parameterizing Constructors Independently"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Construct polymorphic objects: defining generic constructors in standard classes to ingest heterogeneous data types with compile-time verification."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:s,title:"GenericConstructorIndependenceDemo.java",highlightLines:[7,10,11,12,13,22,25,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Generic Constructors FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 006_002 Topic 5: Generic Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_002_topic5_generic_constructors_note.txt"})}),e.jsx(a,{note:"Generic constructors allow an ordinary class to accept any type during object creation! Writing '<T>' before the constructor name gives you maximum flexibility! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 006_002: Generic Methods, Constructors & Type Inference\r
 * Topic 6: Generic Methods with Array Parameters (printArray, arrayInspection)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
public class GenericMethodArrayProcessingDemo {\r
\r
    // Generic Method accepting generic array argument:\r
    public static <T> void printArray(String label, T[] array) {\r
        System.out.print("  " + label + " [" + array.length + " elements]: ");\r
        for (int i = 0; i < array.length; i++) {\r
            System.out.print(array[i]);\r
            if (i < array.length - 1) System.out.print(", ");\r
        }\r
        System.out.println();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: GENERIC ARRAY METHOD PROCESSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String[] students = {"Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"};\r
        Integer[] rollNumbers = {101, 102, 103, 104};\r
        Double[] scores = {98.5, 96.0, 99.2, 94.8};\r
        Character[] grades = {'A', 'A', 'O', 'A'};\r
\r
        System.out.println(">>> Printing Heterogeneous Arrays using Single Generic Method:");\r
        printArray("Students", students);\r
        printArray("Rolls", rollNumbers);\r
        printArray("Scores", scores);\r
        printArray("Grades", grades);\r
\r
        System.out.println("\\n>>> CRITICAL JAVA RULE: PRIMITIVE ARRAYS CANNOT BE PASSED DIRECTLY:");\r
        System.out.println("  - 'int[]' cannot be passed as 'T[]' because 'int' is a primitive and cannot substitute for Object 'T'.");\r
        System.out.println("  - Always use wrapper arrays ('Integer[]', 'Double[]', etc.) with generic methods!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_002: Generic Methods, Constructors & Type Inference\r
Topic 6: Generic Array Processing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERIC ARRAYS METHOD RULES:\r
   - 'public static <T> void printArray(T[] array)'.\r
   - Works seamlessly with any reference array (String[], Integer[]).\r
   - Incompatible with primitive arrays (int[], double[]).\r
   - Boxed wrapper arrays must be used.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why can you NOT pass a primitive array (e.g. 'int[]') to a generic method defined as '<T> void printArray(T[] arr)'?",shortAnswer:"In Java Generics, type parameter 'T' can only be instantiated with reference types extending 'java.lang.Object'. A primitive 'int' is not an Object. While 'int[]' is an Object, it is NOT an array of Objects ('Object[]' or 'T[]'). To pass numeric arrays to generic methods, you must use boxed wrapper arrays like 'Integer[]' or 'Double[]'.",explanation:"Generics in Java operate exclusively on reference types due to type erasure.",hint:"Primitive 'int' is not an Object; wrapper arrays ('Integer[]') must be used.",level:"Intermediate",codeExample:"Integer[] arr = {1, 2, 3}; printArray(arr); // Valid (int[] fails compilation)"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Generic Arrays"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Generic Methods with Array Arguments: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"<T> void printArray(T[] array)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Process polymorphic arrays: designing generic array iteration utilities and understanding why boxed wrapper arrays are mandatory over primitives."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:l,title:"GenericMethodArrayProcessingDemo.java",highlightLines:[7,10,11,12,13,23,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Generic Arrays FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 006_002 Topic 6: Generic Arrays",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_002_topic6_generic_arrays_note.txt"})}),e.jsx(a,{note:"Remember: Generics only work with Objects! You cannot pass a primitive 'int[]' to '<T> void print(T[] a)'. You must use 'Integer[]' instead! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_002: Generic Methods, Constructors & Type Inference\r
 * Topic 7: Generic Algorithms: Swapping Elements, Finding Extremes & Merging Lists\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.Arrays;\r
import java.util.List;\r
\r
public class GenericAlgorithmsToolkitDemo {\r
\r
    // 1. Generic Swap Algorithm:\r
    public static <T> void swap(T[] array, int i, int j) {\r
        T temp = array[i];\r
        array[i] = array[j];\r
        array[j] = temp;\r
    }\r
\r
    // 2. Generic Maximum Finder (Bounded to Comparable):\r
    public static <T extends Comparable<T>> T findMax(T[] array) {\r
        if (array == null || array.length == 0) return null;\r
        T max = array[0];\r
        for (int i = 1; i < array.length; i++) {\r
            if (array[i].compareTo(max) > 0) {\r
                max = array[i];\r
            }\r
        }\r
        return max;\r
    }\r
\r
    // 3. Generic List Merger:\r
    public static <T> List<T> mergeLists(List<T> list1, List<T> list2) {\r
        List<T> merged = new ArrayList<>(list1.size() + list2.size());\r
        merged.addAll(list1);\r
        merged.addAll(list2);\r
        return merged;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: GENERIC ALGORITHMS TOOLKIT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Testing Swap:\r
        String[] branches = {"Naihati", "Barrackpore", "Shyamnagar"};\r
        System.out.println(">>> 1. Array Before Swap: " + Arrays.toString(branches));\r
        swap(branches, 0, 1);\r
        System.out.println("  Array After Swap  : " + Arrays.toString(branches));\r
\r
        // 2. Testing Find Max:\r
        Integer[] scores = {88, 99, 74, 100, 92};\r
        Integer topScore = findMax(scores);\r
        String topBranch = findMax(branches);\r
        System.out.println("\\n>>> 2. Generic Find Max:");\r
        System.out.println("  Top Score : " + topScore);\r
        System.out.println("  Top Lexicographical Branch : " + topBranch);\r
\r
        // 3. Testing Merge Lists:\r
        List<String> batchA = List.of("Swadeep Paul", "Tuhina Das");\r
        List<String> batchB = List.of("Abhronila Das", "Debangshu Mukherjee");\r
        List<String> allStudents = mergeLists(batchA, batchB);\r
        System.out.println("\\n>>> 3. Generic List Merger:");\r
        System.out.println("  Combined Batch: " + allStudents);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_002: Generic Methods, Constructors & Type Inference\r
Topic 7: Generic Algorithms Toolkit\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERIC ALGORITHM PATTERNS:\r
   - 'swap(T[] arr, int i, int j)': in-place array swap.\r
   - 'findMax(T[] arr)': bounded to '<T extends Comparable<T>>'.\r
   - 'mergeLists(List<T>, List<T>)': type-safe collection merge.\r
   - Reusable across any domain models.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why must the type parameter in 'public static <T extends Comparable<T>> T findMax(T[] array)' have a bounded type?",shortAnswer:"Without the bound '<T extends Comparable<T>>', the compiler only knows that 'T' is an Object, and Object does not possess the 'compareTo()' method. Bounding 'T' to Comparable guarantees at compile-time that any type passed to 'findMax' supports comparison operators ('compareTo() > 0').",explanation:"Standard pattern for generic sorting, searching, and tree structures.",hint:"Guarantees that T implements compareTo() for element comparison at compile time.",level:"Intermediate",codeExample:"public static <T extends Comparable<T>> T max(T a, T b) { return a.compareTo(b) > 0 ? a : b; }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Generic Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Generic Methods: Swapping Elements, Finding Extremes & Merging"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Implement canonical data algorithms: constructing generic swap utilities, comparable-bounded extreme finders, and type-safe collection mergers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:m,title:"GenericAlgorithmsToolkitDemo.java",highlightLines:[7,10,13,14,15,19,20,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Generic Algorithms FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 006_002 Topic 7: Generic Algorithms",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_002_topic7_generic_algorithms_note.txt"})}),e.jsx(a,{note:"Generic algorithms form the backbone of the Java Collections Framework (like Collections.swap and Collections.max)! Once you write an algorithm generically with '<T>', you can reuse it across every class in your project! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 006_002: Generic Methods, Constructors & Type Inference\r
 * Topic 8: Varargs with Generics: public static <T> List<T> asList(T... elements)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class GenericVarargsCreationDemo {\r
\r
    // Generic Varargs Factory Method:\r
    @SafeVarargs\r
    public static <T> List<T> createList(T... elements) {\r
        List<T> list = new ArrayList<>(elements.length);\r
        for (T item : elements) {\r
            list.add(item);\r
        }\r
        return list;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: GENERIC VARARGS METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Invoking with Strings:\r
        List<String> trainees = createList("Swadeep Paul", "Tuhina Das", "Abhronila Das");\r
\r
        // 2. Invoking with Integers:\r
        List<Integer> rollNumbers = createList(101, 102, 103, 104, 105);\r
\r
        // 3. Invoking with Doubles:\r
        List<Double> fees = createList(8500.0, 9200.0, 9800.0);\r
\r
        System.out.println(">>> 1. Generic Varargs Generated Lists:");\r
        System.out.println("  Trainees List : " + trainees);\r
        System.out.println("  Rolls List    : " + rollNumbers);\r
        System.out.println("  Fees List     : " + fees);\r
\r
        System.out.println("\\n>>> HOW VARARGS WORK INTERNALLY IN THE JVM:");\r
        System.out.println("  1. Syntactic Sugar: 'T... elements' is translated by the compiler into an array 'T[] elements'.");\r
        System.out.println("  2. Array Creation: The calling code automatically wraps comma-separated arguments into a newly allocated array.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_002: Generic Methods, Constructors & Type Inference\r
Topic 8: Generic Varargs\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERIC VARARGS:\r
   - 'public static <T> List<T> createList(T... elements)'.\r
   - Syntactic sugar for 'T[]' array.\r
   - Accepts 0, 1, or many comma-separated arguments.\r
   - Foundation for 'List.of()' and 'Arrays.asList()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"How does the Java compiler transform generic varargs parameter 'T... elements' behind the scenes?",shortAnswer:"The Java compiler converts 'T... elements' into an array of type 'T[] elements'. When calling code passes comma-separated arguments ('createList(1, 2, 3)'), the compiler generates bytecode that allocates a new array, populates it with the arguments, and passes the array reference into the method.",explanation:"Effective Java Item 53 & 32: Understanding the compiler's underlying array creation mechanism.",hint:"Translates 'T...' into an array 'T[]', allocating an array to hold the passed arguments.",level:"Intermediate",codeExample:"public static <T> List<T> of(T... items) { ... }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Generic Varargs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Varargs with Generics: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"<T> List<T> asList(T... elements)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build variable-arity factories: mastering generic varargs methods (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"T..."}),") and analyzing compiler array allocation behind the scenes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:x,title:"GenericVarargsCreationDemo.java",highlightLines:[7,10,13,14,15,23,26,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Generic Varargs FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 006_002 Topic 8: Generic Varargs",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_002_topic8_generic_varargs_note.txt"})}),e.jsx(a,{note:"Generic varargs methods like 'Arrays.asList(T...)' or 'List.of(E...)' make initializing collections effortless! But be careful: mixing generics with varargs creates underlying array allocations that can cause heap pollution! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 006_002: Generic Methods, Constructors & Type Inference\r
 * Topic 9: Heap Pollution Warnings & The @SafeVarargs Annotation Contract (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class HeapPollutionSafeVarargsCapstoneDemo {\r
\r
    // SAFE VARARGS METHOD:\r
    // 1. It only reads from the varargs array (does NOT store anything into it).\r
    // 2. It does NOT let the varargs array reference escape to external code.\r
    // 3. Decorated with @SafeVarargs to suppress compiler warnings:\r
    @SafeVarargs\r
    public static <T> List<T> safeMerge(List<T>... lists) {\r
        List<T> result = new ArrayList<>();\r
        for (List<T> list : lists) {\r
            result.addAll(list);\r
        }\r
        return result;\r
    }\r
\r
    // UNSAFE ANTI-PATTERN (Causes Heap Pollution & ClassCastException):\r
    public static void dangerousHeapPollution(List<String>... stringLists) {\r
        Object[] rawArray = stringLists; // Array covariance allows this!\r
        List<Integer> intList = List.of(101, 102);\r
        rawArray[0] = intList; // HEAP POLLUTION: Injected List<Integer> into List<String>[]!\r
\r
        // When client tries to read a String from stringLists[0], JVM explodes!\r
        // String s = stringLists[0].get(0); -> ClassCastException: Integer cannot be cast to String!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: HEAP POLLUTION & @SafeVarargs CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> bkpBranch = List.of("Swadeep Paul", "Tuhina Das");\r
        List<String> naihatiBranch = List.of("Abhronila Das", "Debangshu Mukherjee");\r
\r
        // Invoking Safe Varargs Generic Method:\r
        List<String> unifiedStudents = safeMerge(bkpBranch, naihatiBranch);\r
        System.out.println(">>> 1. Unified Students (Safe Varargs Ingestion):");\r
        System.out.println("  " + unifiedStudents);\r
\r
        System.out.println("\\n>>> 3 MANDATORY RULES FOR @SafeVarargs (Effective Java Item 32):");\r
        System.out.println("  1. Only apply to 'static', 'final', or 'private' (Java 9+) methods.");\r
        System.out.println("  2. The method must NEVER write/store anything into the varargs array parameter.");\r
        System.out.println("  3. The method must NEVER allow the varargs array reference to escape to outside code.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 006_002 GENERIC METHODS, CONSTRUCTORS & TYPE INFERENCE COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_002: Generic Methods, Constructors & Type Inference\r
Topic 9: Heap Pollution & @SafeVarargs Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 006_002 SUMMARY:\r
   - Generic methods scoped at method level: '<T> returnType method(T param)'.\r
   - '<T>' placed immediately before return type.\r
   - Compiler type inference vs explicit type witness ('MyClass.<String>m()').\r
   - Static methods CANNOT use class '<T>'; must declare independent '<E>'.\r
   - Generic constructors allow independent constructor type arguments.\r
   - Generic arrays require boxed wrapper types (Integer[], String[]).\r
   - Varargs 'T...' creates underlying array 'T[]'.\r
   - @SafeVarargs: must be static/final/private, read-only, no escaping.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What is 'Heap Pollution' in Java Generics, and what are the 3 strict rules for using the '@SafeVarargs' annotation?",shortAnswer:"Heap Pollution occurs when a variable of a parameterized type (e.g. List<String>) refers to an object that is not of that type (e.g. List<Integer>), causing hidden ClassCastExceptions at runtime. '@SafeVarargs' asserts that a generic varargs method is safe. Rules (Effective Java Item 32): 1. Method must be static, final, or private. 2. Must never write elements into the varargs array. 3. Must never allow the varargs array reference to escape.",explanation:"Crucial contract to ensure type safety when combining arrays and generic varargs.",hint:"Heap pollution is storing wrong generic types into arrays; @SafeVarargs requires static/final, no writes to varargs, and no escaping.",level:"Advanced",codeExample:"@SafeVarargs public static <T> List<T> of(T... items) { ... }"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Safety Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Heap Pollution Warnings & The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@SafeVarargs"})," Annotation (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply Effective Java Item 32: diagnosing heap pollution risks from generic array reification and enforcing strict ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"@SafeVarargs"})," safety contracts."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:f,title:"HeapPollutionSafeVarargsCapstoneDemo.java",highlightLines:[7,10,15,16,17,24,25,26,27,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"SafeVarargs FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:A,title:"Module 006_002 Topic 9: Heap Pollution & @SafeVarargs",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_002_topic9_heap_pollution_safe_varargs_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 006_002! You now master Generic Methods, Generic Constructors, static scoping boundaries, type witnesses, and @SafeVarargs best practices! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{N as T,I as a,L as b,R as c,M as d};
