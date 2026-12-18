import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 5: The 7 Core Restrictions & Limitations of Java Generics (Architectural Overview)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
public class GenericsSevenRestrictionsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE 7 CORE RESTRICTIONS OF JAVA GENERICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 7 RESTRICTIONS RESULTING DIRECTLY FROM TYPE ERASURE:");\r
        System.out.println("  1. No Primitives           : Cannot instantiate generic types with primitives (List<int> is illegal).");\r
        System.out.println("  2. No 'new T()'            : Cannot create instances of type parameters directly.");\r
        System.out.println("  3. No Static Type Fields   : Cannot declare static fields of generic type 'T'.");\r
        System.out.println("  4. No Casts / Instanceof   : Cannot check 'instanceof List<String>' (erased to raw List).");\r
        System.out.println("  5. No Generic Arrays       : Cannot create generic array instances (new List<String>[10]).");\r
        System.out.println("  6. No Generic Exceptions   : Cannot create, catch, or throw parameterized exception classes.");\r
        System.out.println("  7. No Overload Clashes     : Cannot overload methods that erase to identical parameter types.");\r
\r
        System.out.println("\\n>>> WHY DO THESE RESTRICTIONS EXIST?");\r
        System.out.println("  - Because at runtime, the JVM has NO idea what 'T' represents!");\r
        System.out.println("  - Without runtime type information, the JVM cannot allocate memory for 'new T()' or 'new T[]'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,a=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 5: 7 Core Restrictions Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 7 GENERICS RESTRICTIONS:\r
   1. No primitive types ('List<int>').\r
   2. No instance creation ('new T()').\r
   3. No static fields of type T.\r
   4. No 'instanceof' with parameterized types.\r
   5. No generic arrays ('new List<String>[10]').\r
   6. No generic exceptions (cannot catch/throw T).\r
   7. No overload clashes after erasure.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why do all 7 fundamental restrictions of Java Generics exist?",shortAnswer:"All 7 restrictions stem directly from 'Type Erasure'. Because generic type arguments are stripped during compilation, the JVM runtime bytecode has no information about the concrete type represented by 'T'. Therefore, runtime operations requiring exact type descriptors (like allocating memory for 'new T()', creating generic arrays, or catching generic exceptions) cannot be performed.",explanation:"Comprehensive summary of generic limitations in the Java language.",hint:"Because generic type information is erased at compile time and unavailable to the JVM runtime.",level:"Intermediate",codeExample:"// 'new T()', 'new T[10]', 'List<int>', 'catch(T e)' are all prohibited due to type erasure"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"7 Core Restrictions"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The 7 Core Restrictions & Limitations of Java Generics: Overview"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master architectural boundaries: cataloging the 7 fundamental language constraints imposed on Java Generics by compile-time type erasure."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"GenericsSevenRestrictionsOverviewDemo.java",highlightLines:[7,10,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"7 Restrictions FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:a,title:"Module 006_005 Topic 5: 7 Generics Restrictions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic5_seven_generics_restrictions_note.txt"})}),e.jsx(s,{note:"Every restriction in Java Generics (why you can't write 'new T()' or 'List<int>') comes from one single reason: Type Erasure! At runtime, the JVM simply doesn't know what T is! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 6: Restriction 1: No Primitive Type Arguments (Why List<int> is Illegal)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class Restriction1NoPrimitiveGenericsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: RESTRICTION 1 - NO PRIMITIVE GENERICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // ILLEGAL SYNTAX (Will NOT compile):\r
        // List<int> primitiveList = new ArrayList<int>(); // COMPILE ERROR: Unexpected type, found int, required reference!\r
        // List<double> doubleList = new ArrayList<double>(); // COMPILE ERROR!\r
\r
        // LEGAL SYNTAX: Using Boxed Wrapper Classes:\r
        List<Integer> boxedIntegerList = new ArrayList<>();\r
        boxedIntegerList.add(101); // Auto-boxed to Integer.valueOf(101)\r
        boxedIntegerList.add(102);\r
\r
        List<Double> boxedDoubleList = new ArrayList<>();\r
        boxedDoubleList.add(8500.50); // Auto-boxed to Double.valueOf(8500.50)\r
\r
        System.out.println(">>> 1. Populated Boxed Generic Lists:");\r
        System.out.println("  Boxed Integer List : " + boxedIntegerList);\r
        System.out.println("  Boxed Double List  : " + boxedDoubleList);\r
\r
        System.out.println("\\n>>> WHY PRIMITIVES ARE DISALLOWED:");\r
        System.out.println("  1. Type Erasure erases type parameters to 'java.lang.Object'.");\r
        System.out.println("  2. Primitive types (int, double, boolean) DO NOT inherit from java.lang.Object and cannot be converted to Object reference pointers.");\r
        System.out.println("  3. Modern Project Valhalla is working on Value Types to allow primitive generics in future Java releases!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 6: Restriction 1 - No Primitive Generics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 1: NO PRIMITIVE GENERICS:\r
   - 'List<int>' is ILLEGAL.\r
   - Primitives do not extend 'java.lang.Object'.\r
   - Type erasure requires Object reference compatibility.\r
   - Solution: Use wrapper classes ('Integer', 'Double', 'Boolean').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why does Java prohibit generic type parameterization with primitive types like 'List<int>' or 'Map<char, boolean>'?",shortAnswer:"Because type erasure converts type parameters to 'java.lang.Object' in bytecode. In Java's memory model, primitive types (int, boolean, double) are raw bits stored on the stack/fields, not heap reference pointers extending 'java.lang.Object'. Since a primitive cannot substitute for an Object reference pointer, wrapper classes ('Integer', 'Double') must be used.",explanation:"A fundamental distinction between Java reference types and primitive value types.",hint:"Primitives do not inherit from java.lang.Object and cannot be assigned to erased Object pointers.",level:"Beginner",codeExample:"List<Integer> list = new ArrayList<>(); // Use boxed wrapper instead of List<int>"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 1"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restriction 1: Cannot Instantiate Generic Types with Primitives (",e.jsx("code",{className:"text-rose-400 font-mono",children:"List<int>"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze type hierarchy boundaries: discovering why primitive types cannot parameterize generic classes and applying autoboxed wrapper classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"Restriction1NoPrimitiveGenericsDemo.java",highlightLines:[7,10,16,17,20,21,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Primitive Generics FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 006_005 Topic 6: Restriction 1 - No Primitives",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic6_restriction1_no_primitives_note.txt"})}),e.jsx(s,{note:"You cannot write 'List<int>' in Java because int is not an Object! Always write 'List<Integer>' instead, and Java's autoboxing will handle the numbers for you automatically! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 7: Restriction 2: Cannot Create Instances of Type Parameters (Why 'new T()' Fails)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
class FactoryContainer<T> {\r
    private T instance;\r
\r
    // ILLEGAL CONSTRUCTOR (Will NOT compile):\r
    // public FactoryContainer() {\r
    //     this.instance = new T(); // COMPILE ERROR: Cannot instantiate the type T!\r
    // }\r
\r
    // LEGAL WORKAROUND: Pass Class<T> token and use Reflection:\r
    public FactoryContainer(Class<T> clazz) throws Exception {\r
        this.instance = clazz.getDeclaredConstructor().newInstance();\r
    }\r
\r
    public T getInstance() { return instance; }\r
}\r
\r
class StudentBadge {\r
    public void display() { System.out.println("  [STUDENT BADGE INSTANTIATED] Barrackpore Central Hub"); }\r
}\r
\r
public class Restriction2CannotInstantiateTypeParamDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: RESTRICTION 2 - NO 'new T()' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Instantiating generic instance via Class<T> token workaround:\r
        FactoryContainer<StudentBadge> container = new FactoryContainer<>(StudentBadge.class);\r
        container.getInstance().display();\r
\r
        System.out.println("\\n>>> WHY 'new T()' IS FORBIDDEN:");\r
        System.out.println("  1. 'T' is erased to 'Object' during compilation.");\r
        System.out.println("  2. 'new T()' would translate to 'new Object()', which is completely wrong and useless.");\r
        System.out.println("  3. The compiler cannot know if 'T' has a no-arg constructor or is an interface/abstract class!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 7: Restriction 2 - No 'new T()'\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 2: NO 'new T()':\r
   - 'new T()' is illegal (erased to new Object()).\r
   - Compiler cannot guarantee accessible constructor exists.\r
   - Workaround: Pass 'Class<T> clazz' token.\r
   - Instantiate via: 'clazz.getDeclaredConstructor().newInstance()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why does writing 'T item = new T();' inside a generic class fail compilation, and what is the standard workaround?",shortAnswer:"Because type erasure erases 'T' to 'Object' in bytecode, so 'new T()' would generate 'new Object()'. Furthermore, the compiler cannot guarantee that 'T' is a concrete class with an accessible no-argument constructor. The standard workaround is to pass a 'Class<T>' type token and invoke 'clazz.getDeclaredConstructor().newInstance()'.",explanation:"Classic generic instantiation limitation and the reflection token solution.",hint:"Type erasure converts T to Object, making 'new T()' impossible; pass Class<T> token instead.",level:"Intermediate",codeExample:"public <T> T create(Class<T> c) throws Exception { return c.getDeclaredConstructor().newInstance(); }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 2"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restriction 2: Cannot Create Instances of Type Parameters (",e.jsx("code",{className:"text-rose-400 font-mono",children:"new T()"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Overcome instantiation roadblocks: understanding why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"new T()"})," is impossible under type erasure and passing Class type tokens (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Class<T>"}),") as factory workarounds."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"Restriction2CannotInstantiateTypeParamDemo.java",highlightLines:[7,10,16,17,18,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Instantiation FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 006_005 Topic 7: Restriction 2 - No new T()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic7_restriction2_no_new_t_note.txt"})}),e.jsx(s,{note:"You cannot write 'new T()' in Java because at runtime T is gone! To instantiate a generic object dynamically, always pass 'Class<T> clazz' into your constructor and call 'clazz.getDeclaredConstructor().newInstance()'! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 8: Restriction 3: No Static Fields of Generic Type Parameter T\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
class SharedRepository<T> {\r
    // ILLEGAL DECLARATION (Will NOT compile):\r
    // private static T sharedItem; // COMPILE ERROR: Cannot make a static reference to the non-static type T!\r
\r
    // LEGAL: Instance fields can use type parameter T:\r
    private T instanceItem;\r
\r
    public SharedRepository(T item) { this.instanceItem = item; }\r
    public T getItem() { return instanceItem; }\r
}\r
\r
public class Restriction3NoStaticGenericFieldsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: RESTRICTION 3 - NO STATIC FIELDS OF TYPE T - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SharedRepository<String> stringRepo = new SharedRepository<>("Swadeep Paul");\r
        SharedRepository<Integer> intRepo = new SharedRepository<>(101);\r
\r
        System.out.println(">>> 1. Independent Instance Repositories:");\r
        System.out.println("  String Repo: " + stringRepo.getItem());\r
        System.out.println("  Int Repo   : " + intRepo.getItem());\r
\r
        System.out.println("\\n>>> WHY STATIC FIELDS CANNOT USE TYPE PARAMETER <T>:");\r
        System.out.println("  1. Single Shared Metaspace Slot: Only ONE copy of a static variable exists for the entire class.");\r
        System.out.println("  2. Type Conflict: If 'static T sharedItem' existed, what type would it hold?");\r
        System.out.println("     - 'new SharedRepository<String>()' expects it to be String.");\r
        System.out.println("     - 'new SharedRepository<Integer>()' expects it to be Integer!");\r
        System.out.println("  3. Because there is only ONE static variable shared by all instances, having multiple types is impossible.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 8: Restriction 3 - No Static Type Fields\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 3: NO STATIC FIELDS OF TYPE T:\r
   - 'private static T field;' is ILLEGAL.\r
   - Static fields are shared across all instances.\r
   - Type arguments differ per instance.\r
   - Prohibits memory and type conflicts in Metaspace.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does Java disallow declaring static fields of a generic type parameter (e.g. 'private static T sharedValue;')?",shortAnswer:"A static field is shared across ALL instances of the class regardless of their type arguments. If 'static T' were allowed, creating 'new Box<String>()' and 'new Box<Integer>()' would result in conflicting expectations for that single shared memory slot (is it a String or an Integer?). Since the JVM loads only one class definition, static generic fields are strictly prohibited.",explanation:"Core consequence of static memory layout in Java Metaspace.",hint:"Static fields are shared across all instances; multiple parameterized instances would conflict over its type.",level:"Intermediate",codeExample:"// private static T item; // Compilation Error: Non-static type T cannot be referenced"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 3"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restriction 3: Cannot Declare Static Fields of Type Parameter ",e.jsx("code",{className:"text-rose-400 font-mono",children:"T"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze Metaspace class architecture: understanding why single static class slots cannot hold instance-parameterized generic type variables."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"Restriction3NoStaticGenericFieldsDemo.java",highlightLines:[7,10,11,14,15,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Fields FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 006_005 Topic 8: Restriction 3 - No Static Fields",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic8_restriction3_no_static_fields_note.txt"})}),e.jsx(s,{note:"Static variables belong to the Class, not to instances! If you had a 'static T', what would it be when Student creates Box<String> and Faculty creates Box<Integer>? It cannot be both, so Java bans static T! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 9: Restriction 4: Cannot Use 'instanceof' or Casts with Parameterized Types\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class Restriction4NoInstanceofParameterizedTypesDemo {\r
\r
    public static void inspectUnknownObject(Object obj) {\r
        // ILLEGAL SYNTAX (Will NOT compile):\r
        // if (obj instanceof List<String>) { } // COMPILE ERROR: Cannot perform instanceof check against parameterized type List<String>!\r
\r
        // LEGAL SYNTAX 1: Check against unbounded wildcard List<?> (Reifiable):\r
        if (obj instanceof List<?> list) {\r
            System.out.println("  [VALIDATED] Object is an instance of List (checked via List<?>): Size=" + list.size());\r
        }\r
\r
        // LEGAL SYNTAX 2: Raw type check:\r
        if (obj instanceof List) {\r
            System.out.println("  [VALIDATED] Object is an instance of raw List.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: RESTRICTION 4 - NO instanceof List<String> - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentList = new ArrayList<>(List.of("Swadeep", "Tuhina"));\r
        inspectUnknownObject(studentList);\r
\r
        System.out.println("\\n>>> WHY 'instanceof List<String>' IS IMPOSSIBLE:");\r
        System.out.println("  1. Non-Reifiable Types: Types with erased parameters are 'non-reifiable' (not completely available at runtime).");\r
        System.out.println("  2. Erasure: At runtime, both 'List<String>' and 'List<Integer>' are just 'ArrayList'.");\r
        System.out.println("  3. The JVM bytecode instruction 'instanceof' has no way to check if the elements inside are Strings!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 9: Restriction 4 - No Parameterized instanceof\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 4: NO PARAMETERIZED INSTANCEOF:\r
   - 'instanceof List<String>' is ILLEGAL.\r
   - Generic types are non-reifiable.\r
   - JVM cannot inspect element types at runtime.\r
   - Valid checks: 'instanceof List<?>' or 'instanceof List'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"Why does 'if (obj instanceof List<String>)' fail compilation in Java, and what is the valid wildcard alternative?",shortAnswer:"'List<String>' is a 'non-reifiable' type whose type argument '<String>' is erased at compile time. At runtime, the JVM only knows the object is a 'List' and cannot verify whether its elements are Strings. Therefore, 'instanceof List<String>' is illegal. The valid alternative is checking against the unbounded wildcard 'if (obj instanceof List<?>)' or raw 'if (obj instanceof List)'.",explanation:"Reifiable vs Non-Reifiable type rules in Java.",hint:"Type information is erased at runtime; check against 'List<?>' or raw 'List' instead.",level:"Intermediate",codeExample:"if (obj instanceof List<?> list) { ... } // Legal pattern matching check"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 4"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restriction 4: Cannot Use ",e.jsx("code",{className:"text-rose-400 font-mono",children:"instanceof"})," with Parameterized Types (",e.jsx("code",{className:"text-rose-400 font-mono",children:"List<String>"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master reifiability constraints: understanding why non-reifiable parameterized types cannot be tested with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"instanceof"})," and applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"List<?>"})," checks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"Restriction4NoInstanceofParameterizedTypesDemo.java",highlightLines:[7,10,14,15,16,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Instanceof FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:w,title:"Module 006_005 Topic 9: Restriction 4 - No Instanceof",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic9_restriction4_no_instanceof_note.txt"})}),e.jsx(s,{note:"At runtime, the JVM has no idea if a list was created as List<String> or List<Integer>! That's why 'obj instanceof List<String>' is illegal! Always write 'obj instanceof List<?>' instead! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{v as T,E as a,C as b,O as c,A as d};
