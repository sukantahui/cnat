import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 5: Kind 3: Unbound Instance Method Reference (ClassName::instanceMethodName)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Function;\r
\r
class StudentProfile {\r
    private final String fullName;\r
    private final int marks;\r
\r
    public StudentProfile(String fullName, int marks) {\r
        this.fullName = fullName;\r
        this.marks = marks;\r
    }\r
\r
    public String getFullName() {\r
        return fullName;\r
    }\r
\r
    public int getMarks() {\r
        return marks;\r
    }\r
}\r
\r
public class UnboundInstanceMethodReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: UNBOUND INSTANCE METHOD REFERENCE (ClassName::method) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentProfile> students = List.of(\r
                new StudentProfile("swadeep paul", 88),\r
                new StudentProfile("tuhina das", 95),\r
                new StudentProfile("abhronila das", 79)\r
        );\r
\r
        // 1. Unbound Method Reference on Custom Class (StudentProfile::getFullName):\r
        // Lambda: (StudentProfile s) -> s.getFullName()\r
        // The first argument passed to the SAM BECOMES THE CALLER OBJECT!\r
        Function<StudentProfile, String> nameExtractor = StudentProfile::getFullName;\r
\r
        List<String> names = students.stream()\r
                .map(nameExtractor)\r
                // 2. Unbound Method Reference on JDK Class (String::toUpperCase):\r
                // Lambda: (String s) -> s.toUpperCase()\r
                .map(String::toUpperCase)\r
                .toList();\r
\r
        System.out.println(">>> Transformed Upper Case Names: " + names);\r
\r
        System.out.println("\\n>>> HOW UNBOUND REFERENCES WORK:");\r
        System.out.println("  - Syntax looks like a static reference ('ClassName::method'), but the method is an INSTANCE method!");\r
        System.out.println("  - The first parameter passed into the lambda BECOMES the target receiver: '(obj) -> obj.method()'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 5: Unbound Instance References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNBOUND INSTANCE REFERENCES:\r
   - Syntax: 'ClassName::instanceMethodName'.\r
   - Equivalence: '(obj, args) → obj.instanceMethodName(args)'.\r
   - First parameter of SAM becomes the target receiver object.\r
   - Examples: 'String::toLowerCase', 'String::length', 'Employee::getSalary'.\r
   - Most commonly used method reference type in 'Stream.map()'!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is an 'Unbound Instance Method Reference' ('ClassName::instanceMethodName') and how does the compiler route the target receiver object?",shortAnswer:"In an 'Unbound Instance Method Reference', the method is an instance method, but the left side specifies the Class Name (e.g. 'String::toUpperCase' or 'Student::getName'), NOT an instance variable. The Java compiler resolves this by treating the FIRST argument supplied by the functional interface SAM as the target receiver object on which the instance method is invoked ('(target, args...) → target.method(args...)').",explanation:"Unbound instance method reference mechanics and parameter routing.",hint:"First parameter of the functional interface becomes the target object on which the instance method is called.",level:"Intermediate",codeExample:"Function<String, Integer> length = String::length; // (s) → s.length()"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Unbound References"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Kind 3: Reference to an ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Instance Method"})," of an Arbitrary Object (",e.jsx("code",{className:"text-sky-400 font-mono",children:"ClassName::instanceMethod"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Demystify unbound receiver mechanics: learning how the compiler converts the first SAM argument into the instance method invocation target in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"String::toUpperCase"})," and getter getters."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"UnboundInstanceMethodReferenceDemo.java",highlightLines:[7,10,16,17,36,37,39,40,41,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Unbound References FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 009_003 Topic 5: Unbound Instance References",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic5_unbound_instance_references_note.txt"})}),e.jsx(a,{note:"This is the most common method reference you will see in Stream pipelines! When you write 'stream.map(Student::getName)', Java takes each student passing through the stream and calls student.getName() on it automatically! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 6: Kind 4: Constructor References (ClassName::new)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.function.BiFunction;\r
import java.util.function.Function;\r
import java.util.function.Supplier;\r
\r
class StudentInvoice {\r
    final String studentName;\r
    final double amount;\r
\r
    // 1. Default No-Arg Constructor:\r
    public StudentInvoice() {\r
        this.studentName = "Anonymous Guest";\r
        this.amount = 0.0;\r
    }\r
\r
    // 2. Single-Arg Constructor:\r
    public StudentInvoice(String studentName) {\r
        this.studentName = studentName;\r
        this.amount = 5000.0; // Default registration fee\r
    }\r
\r
    // 3. Two-Arg Constructor:\r
    public StudentInvoice(String studentName, double amount) {\r
        this.studentName = studentName;\r
        this.amount = amount;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("StudentInvoice[name='%s', fee=₹%,.2f]", studentName, amount);\r
    }\r
}\r
\r
public class ConstructorReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: CONSTRUCTOR REFERENCES (ClassName::new) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. No-arg constructor binds to Supplier<T>:\r
        Supplier<StudentInvoice> defaultSupplier = StudentInvoice::new;\r
        System.out.println(">>> 1. No-arg (Supplier)    : " + defaultSupplier.get());\r
\r
        // 2. Single-arg constructor binds to Function<T, R>:\r
        Function<String, StudentInvoice> nameConstructor = StudentInvoice::new;\r
        System.out.println(">>> 2. Single-arg (Function): " + nameConstructor.apply("Swadeep Paul"));\r
\r
        // 3. Two-arg constructor binds to BiFunction<T, U, R>:\r
        BiFunction<String, Double, StudentInvoice> fullConstructor = StudentInvoice::new;\r
        System.out.println(">>> 3. Two-arg (BiFunction) : " + fullConstructor.apply("Tuhina Das", 18500.0));\r
\r
        // 4. Collection Factory Supplier (ArrayList::new):\r
        Supplier<List<String>> listFactory = ArrayList::new;\r
        List<String> dynamicList = listFactory.get();\r
        dynamicList.add("Barrackpore Hub");\r
        System.out.println("\\n>>> 4. ArrayList::new Factory : " + dynamicList);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 6: Constructor References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSTRUCTOR REFERENCES:\r
   - Syntax: 'ClassName::new'.\r
   - Automatically selects constructor matching SAM parameters:\r
     * 0 args → 'Supplier<T>' calls no-arg constructor.\r
     * 1 arg  → 'Function<T, R>' calls 1-arg constructor.\r
     * 2 args → 'BiFunction<T, U, R>' calls 2-arg constructor.\r
   - Used for factories: 'ArrayList::new', 'HashSet::new'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does the Java compiler determine which overloaded constructor to call when using a Constructor Reference ('ClassName::new')?",shortAnswer:"The compiler selects the matching constructor based on the parameter types and argument count of the target Functional Interface SAM. If the target is 'Supplier<T>' (0 args), the no-arg constructor is invoked. If the target is 'Function<A, T>' (1 arg), the single-arg constructor accepting type A is invoked. If the target is 'BiFunction<A, B, T>' (2 args), the two-arg constructor accepting types (A, B) is invoked.",explanation:"Overloaded constructor reference resolution mechanics in Java 8.",hint:"Selected automatically based on the parameter list of the target Functional Interface SAM (Supplier=0, Function=1, BiFunction=2).",level:"Intermediate",codeExample:"Supplier<User> s = User::new; Function<String, User> f = User::new;"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Constructor References"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Kind 4: Reference to a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Constructor"})," (",e.jsx("code",{className:"text-sky-400 font-mono",children:"ClassName::new"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Instantiate objects declaratively: exploring constructor reference resolution across ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Supplier"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Function"}),", and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"BiFunction"})," SAM parameter signatures."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"ConstructorReferenceDemo.java",highlightLines:[7,8,9,10,39,40,43,44,47,48,51,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Constructor References FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 009_003 Topic 6: Constructor References",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic6_constructor_references_note.txt"})}),e.jsx(a,{note:"Constructor references are the ultimate factory shortcuts! Instead of writing '() → new ArrayList<>()', just write 'ArrayList::new'! Java inspects the constructor arguments and calls the right one automatically! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 7: Array Constructor References: String[]::new & Stream.toArray()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
import java.util.function.IntFunction;\r
\r
public class ArrayConstructorReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ARRAY CONSTRUCTOR REFERENCES (Type[]::new) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Array Constructor functional handle: IntFunction<T[]>\r
        // Lambda equivalent: size -> new String[size]\r
        IntFunction<String[]> stringArrayFactory = String[]::new;\r
\r
        String[] emptyArray = stringArrayFactory.apply(5);\r
        System.out.println(">>> 1. Created empty String array of length: " + emptyArray.length);\r
\r
        // 2. THE PRODUCTION USE CASE: Stream.toArray(Type[]::new):\r
        List<String> studentList = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee");\r
\r
        // Without Array Constructor Reference, stream.toArray() returns Object[]:\r
        Object[] legacyObjectArray = studentList.stream().toArray();\r
\r
        // WITH Array Constructor Reference, stream.toArray(String[]::new) returns TYPE-SAFE String[]:\r
        String[] typedStudentArray = studentList.stream()\r
                .filter(name -> name.startsWith("S") || name.startsWith("T"))\r
                .toArray(String[]::new); // Type-safe array allocation!\r
\r
        System.out.println("\\n>>> 2. Converted Stream to Type-Safe String[] array:");\r
        System.out.println("  Array Contents : " + Arrays.toString(typedStudentArray));\r
        System.out.println("  Array Component: " + typedStudentArray.getClass().getComponentType().getSimpleName());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 7: Array Constructor References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAY CONSTRUCTOR REFERENCES:\r
   - Syntax: 'Type[]::new'.\r
   - Represents: 'size → new Type[size]'.\r
   - SAM Target: 'IntFunction<T[]>'.\r
   - Primary Use Case: 'stream.toArray(String[]::new)' for type-safe arrays.\r
   - Solves Generic Type Erasure in Stream-to-Array conversions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why is 'String[]::new' used with 'Stream.toArray()' instead of calling the parameterless 'Stream.toArray()'?",shortAnswer:"Due to Java Generics type erasure, the parameterless 'stream.toArray()' does not know the runtime element type and is forced to return a raw 'Object[]', requiring unsafe downcasting ('(String[]) array') which fails at runtime. Passing the Array Constructor Reference 'stream.toArray(String[]::new)' supplies an 'IntFunction<String[]>' factory (size → new String[size]), allowing the Stream runtime to allocate a perfectly sized, 100% type-safe 'String[]' array without unchecked cast warnings.",explanation:"Type-safe array extraction from Streams using array constructor references.",hint:"stream.toArray() returns raw Object[]; stream.toArray(String[]::new) returns type-safe String[] array.",level:"Intermediate",codeExample:"String[] arr = stream.toArray(String[]::new);"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Array Constructors"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Array Constructor References: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"String[]::new"})," & Type-Safe Streams"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Overcome generic type erasure: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Type[]::new"})," array constructor references to extract strongly typed arrays from stream pipelines via ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Stream.toArray(String[]::new)"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ArrayConstructorReferenceDemo.java",highlightLines:[7,10,18,19,28,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Array Constructors FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 009_003 Topic 7: Array Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic7_array_constructors_note.txt"})}),e.jsx(a,{note:"If you ever write 'stream.toArray()', Java returns an Object[] and you'll get ClassCastException when casting it to String[]! Always pass the array constructor 'stream.toArray(String[]::new)' for 100% type-safe array generation! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 8: How the Compiler Resolves Parameters in Unbound Instance Method References\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.BiFunction;\r
import java.util.function.BiPredicate;\r
\r
public class UnboundParameterResolutionMechanicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: UNBOUND METHOD PARAMETER ROUTING MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Example 1: String.startsWith(prefix)\r
        // Method signature: boolean startsWith(String prefix) [Instance method on String]\r
        // Functional SAM: boolean test(String s1, String s2) [BiPredicate<String, String>]\r
        //\r
        // Compiler Resolution:\r
        // Parameter 1 ('s1') -> TARGET OBJECT (s1.)\r
        // Parameter 2 ('s2') -> METHOD ARGUMENT (.startsWith(s2))\r
        // Equivalent Lambda : (s1, s2) -> s1.startsWith(s2)\r
        BiPredicate<String, String> startsWithChecker = String::startsWith;\r
\r
        System.out.println(">>> 1. String::startsWith resolved as (s1, s2) -> s1.startsWith(s2):");\r
        System.out.println("  'Barrackpore'.startsWith('Bar')? " + startsWithChecker.test("Barrackpore", "Bar"));\r
\r
        // Example 2: String.indexOf(subString)\r
        // Method signature: int indexOf(String str)\r
        // Functional SAM: Integer apply(String str, String subStr) [BiFunction<String, String, Integer>]\r
        // Equivalent Lambda: (str, subStr) -> str.indexOf(subStr)\r
        BiFunction<String, String, Integer> indexFinder = String::indexOf;\r
\r
        System.out.println("\\n>>> 2. String::indexOf resolved as (s1, s2) -> s1.indexOf(s2):");\r
        System.out.println("  'AccoTax'.indexOf('Tax') = " + indexFinder.apply("AccoTax", "Tax"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 8: Unbound Parameter Routing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNBOUND PARAMETER ROUTING:\r
   - Target Interface: '(Arg1, Arg2) → ReturnType'.\r
   - Referenced Method: 'Class1.method(Arg2)'.\r
   - Resolution Formula: 'Arg1.method(Arg2)'.\r
   - 'String::startsWith' = '(s1, s2) → s1.startsWith(s2)'.\r
   - 'String::indexOf'    = '(s1, s2) → s1.indexOf(s2)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How does the Java compiler resolve two-parameter functional interfaces (like 'BiPredicate<String, String>') when assigned an unbound method reference ('String::startsWith')?",shortAnswer:"When an unbound instance method reference ('ClassName::method') is assigned to a multi-parameter functional interface SAM (e.g. 'BiPredicate<T, U>'), the compiler designates the FIRST parameter ('T') as the TARGET INSTANCE on which the method is invoked, and routes the remaining parameters ('U, ...') as the ARGUMENTS passed into that method. Thus, 'String::startsWith' is automatically transformed into '(s1, s2) → s1.startsWith(s2)'.",explanation:"Internal compiler routing mechanics for unbound instance method references.",hint:"First parameter becomes the invocation receiver object, and subsequent parameters become the method arguments.",level:"Advanced",codeExample:"BiPredicate<String, String> p = String::startsWith; // Equivalent: (s1, s2) → s1.startsWith(s2)"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Parameter Resolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compiler Resolution in ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Unbound Method References"}),": Dual Parameter Routing"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect compiler dispatch mechanics: analyzing how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"String::startsWith"})," maps the first SAM argument to the invocation receiver and subsequent arguments to method parameters."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"UnboundParameterResolutionMechanicsDemo.java",highlightLines:[7,8,20,21,24,25,30,31,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parameter Resolution FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 009_003 Topic 8: Parameter Resolution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic8_parameter_resolution_note.txt"})}),e.jsx(a,{note:"When you write 'BiPredicate<String, String> p = String::startsWith', Java is smart: it takes the first String as the caller ('s1.') and the second String as the input argument ('.startsWith(s2)')! Elegant compiler magic! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),N=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 9: Refactoring Complex Lambdas into Elegant Method References\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.Objects;\r
\r
class StudentLedgerRecord {\r
    final String name;\r
    final Double feesPaid;\r
\r
    public StudentLedgerRecord(String name, Double feesPaid) {\r
        this.name = name;\r
        this.feesPaid = feesPaid;\r
    }\r
\r
    public String getName() {\r
        return name;\r
    }\r
\r
    public Double getFeesPaid() {\r
        return feesPaid;\r
    }\r
\r
    public boolean isFeePaidComplete() {\r
        return feesPaid != null && feesPaid >= 15000.0;\r
    }\r
}\r
\r
public class RefactoringLambdasToMethodReferencesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: REFACTORING LAMBDAS TO METHOD REFERENCES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentLedgerRecord> roster = List.of(\r
                new StudentLedgerRecord("Swadeep Paul", 15000.0),\r
                new StudentLedgerRecord("Tuhina Das", 20000.0),\r
                new StudentLedgerRecord(null, 5000.0),\r
                new StudentLedgerRecord("Abhronila Das", 18000.0)\r
        );\r
\r
        // BEFORE (Verbose lambda expressions):\r
        List<String> feePaidStudentsVerbose = roster.stream()\r
                .filter(record -> record != null)\r
                .filter(record -> record.isFeePaidComplete())\r
                .map(record -> record.getName())\r
                .filter(name -> Objects.nonNull(name))\r
                .map(name -> name.toUpperCase())\r
                .toList();\r
\r
        // AFTER (Clean, declarative method references):\r
        List<String> feePaidStudentsRefactored = roster.stream()\r
                .filter(Objects::nonNull)\r
                .filter(StudentLedgerRecord::isFeePaidComplete)\r
                .map(StudentLedgerRecord::getName)\r
                .filter(Objects::nonNull)\r
                .map(String::toUpperCase)\r
                .toList();\r
\r
        System.out.println(">>> 1. Verbose Lambda Result      : " + feePaidStudentsVerbose);\r
        System.out.println(">>> 2. Refactored MethodRef Result: " + feePaidStudentsRefactored);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,R=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 9: Refactoring Lambdas to Method References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REFACTORING PATTERNS:\r
   - 'x → Objects.nonNull(x)'     → 'Objects::nonNull'\r
   - 's → s.getName()'            → 'Student::getName'\r
   - 's → s.toUpperCase()'        → 'String::toUpperCase'\r
   - 'x → System.out.println(x)'  → 'System.out::println'\r
   - '() → new ArrayList<>()'     → 'ArrayList::new'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"How does refactoring verbose lambda pipelines to Method References improve code quality and maintainability?",shortAnswer:"Refactoring verbose parameter declarations (e.g. 'record → record.getName()' to 'StudentLedgerRecord::getName', and 'x → Objects.nonNull(x)' to 'Objects::nonNull') removes distracting syntactic boilerplate and eliminates arbitrary parameter naming clutter. It elevates code to a high-level declarative state where each stream operation clearly describes WHAT method is invoked on domain models rather than HOW parameters are passed.",explanation:"Best practices for refactoring lambdas into method references.",hint:"Replaces boilerplate parameter names with clear declarative method handles like Objects::nonNull and String::toUpperCase.",level:"Intermediate",codeExample:".filter(record → record.isPaid()) → .filter(Record::isPaid)"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Refactoring Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Refactoring ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Complex Lambdas"})," into Declarative ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Method References"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Clean production pipelines: refactoring noisy lambda forwarding statements into elegant ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Objects::nonNull"})," and domain getter method references."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:N,title:"RefactoringLambdasToMethodReferencesDemo.java",highlightLines:[7,8,38,39,40,41,42,47,48,49,50,51]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Refactoring Pipelines FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:R,title:"Module 009_003 Topic 9: Refactoring Pipelines",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic9_refactoring_pipelines_note.txt"})}),e.jsx(a,{note:"Compare the two pipelines in this demo: the verbose lambda version is full of noisy 'record → record...' clutter, while the method reference version reads like a clean executive summary! That is the power of modern Java! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{w as T,E as a,O as b,M as c,k as d};
