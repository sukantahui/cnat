import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 10: Restriction 5: Cannot Create Arrays of Parameterized Types (Why new List<String>[10] Fails)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class Restriction5NoGenericArraysDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: RESTRICTION 5 - NO GENERIC ARRAYS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // ILLEGAL SYNTAX (Will NOT compile):\r
        // List<String>[] genericArray = new List<String>[10]; // COMPILE ERROR: Cannot create a generic array of List<String>!\r
\r
        // LEGAL WORKAROUND 1: Use a List of Lists (Prefer Lists to Arrays - Effective Java Item 28):\r
        List<List<String>> listOfLists = new ArrayList<>();\r
        listOfLists.add(List.of("Swadeep", "Tuhina"));\r
        listOfLists.add(List.of("Abhronila", "Debangshu"));\r
\r
        System.out.println(">>> 1. Legal Alternative: List of Lists (List<List<String>>):");\r
        System.out.println("  " + listOfLists);\r
\r
        System.out.println("\\n>>> WHY GENERIC ARRAYS ARE PROHIBITED (ARRAY COVARIANCE VS GENERICS):");\r
        System.out.println("  1. Arrays are REIFIED (enforce types at runtime) and COVARIANT (Object[] can point to String[]).");\r
        System.out.println("  2. Generics are NON-REIFIED (erased at compile-time) and INVARIANT.");\r
        System.out.println("  3. If 'new List<String>[10]' was allowed, you could assign it to 'Object[]', inject a 'List<Integer>', and cause runtime corruption with no ArrayStoreException!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 10: Restriction 5 - No Generic Arrays\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 5: NO GENERIC ARRAYS:\r
   - 'new List<String>[10]' is ILLEGAL.\r
   - Array reification conflicts with generic erasure.\r
   - Prevents fatal heap pollution bypassing ArrayStoreException.\r
   - Solution: Use 'List<List<T>>' (Effective Java Item 28).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does Java forbid creating arrays of parameterized types like 'new List<String>[10]' (Effective Java Item 28)?",shortAnswer:"Arrays are 'covariant and reified' (knowing and enforcing their element types at runtime). Generics are 'invariant and non-reified' (erasing type arguments at compile time). If generic arrays were allowed, an array of 'List<String>[]' could be assigned to 'Object[]', allowing code to insert a 'List<Integer>' into it without triggering 'ArrayStoreException', completely breaking Java's type safety guarantees.",explanation:"Effective Java Item 28: Prefer lists to arrays.",hint:"Array covariance combined with generic type erasure would cause untyped heap corruption.",level:"Advanced",codeExample:"// List<String>[] a = new List<String>[10]; // Compile Error! Use List<List<String>>"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 5"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Restriction 5: Cannot Create Arrays of Parameterized Types (",e.jsx("code",{className:"text-rose-400 font-mono",children:"new List<String>[10]"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Apply Effective Java Item 28: analyzing why array covariance fundamentally clashes with generic type erasure and replacing generic arrays with nested collection lists."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"Restriction5NoGenericArraysDemo.java",highlightLines:[7,10,16,17,18,19]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Generic Arrays FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 006_005 Topic 10: Restriction 5 - No Generic Arrays",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic10_restriction5_no_generic_arrays_note.txt"})}),e.jsx(a,{note:"Joshua Bloch wrote in Effective Java Item 28: 'Prefer lists to arrays'! Because arrays and generics have opposite type rules (arrays are covariant, generics are invariant), creating generic arrays is illegal! Always use 'List<List<String>>' instead! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 11: Restriction 6: No Parameterized Exception Classes (Cannot Catch/Throw T)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
// ILLEGAL SYNTAX (Will NOT compile):\r
// class GenericCustomException<T> extends Exception { } // COMPILE ERROR: A generic class may not extend java.lang.Throwable!\r
\r
public class Restriction6NoGenericExceptionsDemo {\r
\r
    // LEGAL: Type variable in throws clause (Type Erasure replaces T with Exception bound):\r
    public static <T extends Exception> void executeWithPossibleException(boolean trigger, T ex) throws T {\r
        if (trigger) {\r
            throw ex; // LEGAL: Can throw an instance of a generic exception parameter!\r
        }\r
        System.out.println("  Execution successful, no exception thrown.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: RESTRICTION 6 - NO GENERIC EXCEPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHY GENERIC EXCEPTION CLASSES ARE PROHIBITED:");\r
        System.out.println("  - 'class MyException<T> extends Exception' is illegal.");\r
        System.out.println("  - Catch clauses: 'catch (MyException<String> e)' is impossible because the JVM catch mechanism operates entirely at runtime.");\r
        System.out.println("  - At runtime, type erasure strips <String>, so 'catch (MyException<String>)' and 'catch (MyException<Integer>)' would be identical!");\r
\r
        System.out.println("\\n>>> 2. WHAT IS PERMITTED (Generic throws clause):");\r
        try {\r
            executeWithPossibleException(false, new IllegalArgumentException("Invalid data!"));\r
        } catch (Exception e) {\r
            System.out.println("  Caught: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 11: Restriction 6 - No Generic Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 6: NO GENERIC EXCEPTIONS:\r
   - 'class MyEx<T> extends Exception' is ILLEGAL.\r
   - Cannot catch parameterized exceptions: 'catch (MyEx<T> e)'.\r
   - JVM exception table requires concrete runtime types.\r
   - 'throws T' in generic method signatures is permitted.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Why cannot a generic class extend 'java.lang.Throwable' or be caught in a 'catch' block (e.g. 'catch(MyException<T> e)')?",shortAnswer:"Exception handling is managed at runtime by the JVM's exception table. Because type arguments are erased at compile time, the JVM cannot distinguish between 'catch (MyException<String>)' and 'catch (MyException<Integer>)'. Allowing generic exceptions would make runtime exception dispatch ambiguous and corrupt JVM stack unwinding.",explanation:"JVM exception dispatch requires reifiable, non-generic class definitions.",hint:"JVM exception table operates at runtime where generic parameters are erased and indistinguishable.",level:"Intermediate",codeExample:"// class MyException<T> extends Exception {} // Compilation Error!"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 6"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Restriction 6: Cannot Create, Catch, or Throw Parameterized Exceptions"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze JVM exception table mechanics: understanding why generic exception classes are prohibited while parameterized ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"throws T"})," signatures remain permissible."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"Restriction6NoGenericExceptionsDemo.java",highlightLines:[7,10,13,14,15,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Generic Exceptions FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 006_005 Topic 11: Restriction 6 - No Generic Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic11_restriction6_no_generic_exceptions_note.txt"})}),e.jsx(a,{note:"Exception handling happens at runtime using the JVM's internal exception table! Because generic types are erased at compile time, Java cannot distinguish between catch(MyEx<String>) and catch(MyEx<Integer>), so generic exception classes are banned! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 12: Restriction 7: No Overloading Methods That Erase to Identical Signatures\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class Restriction7NoOverloadClashDemo {\r
\r
    // 1. VALID METHOD:\r
    public static void printStringList(List<String> list) {\r
        System.out.println("  String List: " + list);\r
    }\r
\r
    // 2. ILLEGAL OVERLOAD (Will NOT compile):\r
    // public static void print(List<String> list) { }\r
    // public static void print(List<Integer> list) { }\r
    // COMPILE ERROR: 'name clash: print(List<Integer>) and print(List<String>) have the same erasure'!\r
\r
    // 3. LEGAL WORKAROUND: Use distinct method names:\r
    public static void printIntegerList(List<Integer> list) {\r
        System.out.println("  Integer List: " + list);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: RESTRICTION 7 - NO OVERLOAD ERASURE CLASH - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> trainees = List.of("Swadeep", "Tuhina");\r
        List<Integer> rolls = List.of(101, 102);\r
\r
        printStringList(trainees);\r
        printIntegerList(rolls);\r
\r
        System.out.println("\\n>>> WHY THIS OVERLOAD IS ILLEGAL:");\r
        System.out.println("  1. 'List<String>' erases to raw 'List'.");\r
        System.out.println("  2. 'List<Integer>' also erases to raw 'List'.");\r
        System.out.println("  3. Both methods would have the exact same bytecode signature: 'public static void print(java.util.List)'!");\r
        System.out.println("  4. A class cannot contain two methods with identical name and parameter types.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 12: Restriction 7 - No Overload Clashes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTRICTION 7: NO OVERLOAD CLASHES:\r
   - Cannot overload methods where parameters erase to same raw type.\r
   - 'method(List<String>)' and 'method(List<Integer>)' → both erase to 'method(List)'.\r
   - Triggers compiler 'name clash' error.\r
   - Solution: Use distinct method names.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does declaring 'public void print(List<String> l)' and 'public void print(List<Integer> l)' in the same class trigger a compilation error?",shortAnswer:"Because type erasure strips the generic parameters '<String>' and '<Integer>', causing both methods to erase to the exact same bytecode signature: 'public void print(java.util.List)'. In the JVM classfile specification, having two methods with the identical name and parameter descriptors within the same class is illegal.",explanation:"Standard compiler name clash diagnostic under type erasure.",hint:"Both signatures erase to 'print(List)', producing a method name/parameter clash in bytecode.",level:"Intermediate",codeExample:"// void process(List<String> a) and void process(List<Integer> b) → Compile error: name clash"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restriction 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Restriction 7: Cannot Overload Methods That Erase to Identical Raw Signatures"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Diagnose compiler name clashes: understanding why methods with parameters erasing to identical raw descriptors cannot be overloaded in the same class."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"Restriction7NoOverloadClashDemo.java",highlightLines:[7,10,14,15,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Overload Clashes FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 006_005 Topic 12: Restriction 7 - No Overload Clashes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic12_restriction7_no_overload_clashes_note.txt"})}),e.jsx(a,{note:"If you try to write 'void save(List<Student> s)' and 'void save(List<Course> c)', the compiler will complain about a 'name clash'! That's because both erase to 'void save(List)' in bytecode! Give them different names! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 13: Workarounds for Generic Instantiation: Class<T> Type Tokens & Factories\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.lang.reflect.Array;\r
import java.util.Arrays;\r
import java.util.function.Supplier;\r
\r
public class GenericInstantiationWorkaroundsDemo {\r
\r
    // WORKAROUND 1: Dynamic Array Creation via Class<T> Type Token:\r
    @SuppressWarnings("unchecked")\r
    public static <T> T[] createGenericArray(Class<T> clazz, int capacity) {\r
        // Uses java.lang.reflect.Array.newInstance to allocate reified typed array at runtime:\r
        return (T[]) Array.newInstance(clazz, capacity);\r
    }\r
\r
    // WORKAROUND 2: Object Creation via Java 8 Supplier<T> Functional Interface:\r
    public static <T> T createInstance(Supplier<T> factory) {\r
        return factory.get();\r
    }\r
\r
    public static class StudentAccount {\r
        private final String center = "Barrackpore Academy";\r
        public String getCenter() { return center; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: GENERIC INSTANTIATION WORKAROUNDS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Creating Generic Array Dynamically:\r
        String[] branchArray = createGenericArray(String.class, 3);\r
        branchArray[0] = "Barrackpore";\r
        branchArray[1] = "Naihati";\r
        branchArray[2] = "Shyamnagar";\r
        System.out.println(">>> 1. Dynamically Instantiated Generic Array via Class<T>:");\r
        System.out.println("  Array: " + Arrays.toString(branchArray));\r
        System.out.println("  Runtime Component Type: " + branchArray.getClass().getComponentType().getSimpleName());\r
\r
        // 2. Creating Generic Instance via Supplier:\r
        StudentAccount acc = createInstance(StudentAccount::new);\r
        System.out.println("\\n>>> 2. Dynamically Instantiated Object via Supplier<T>:");\r
        System.out.println("  Center: " + acc.getCenter());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 13: Generic Instantiation Workarounds\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTANTIATION WORKAROUNDS:\r
   - Type Token: 'Array.newInstance(Class<T> clazz, size)'.\r
   - Supplier Factory: 'Supplier<T> factory' with constructor reference ('MyClass::new').\r
   - Reflection: 'clazz.getDeclaredConstructor().newInstance()'.\r
   - Re-establishes runtime type creation safely.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How do 'Class<T>' type tokens and 'java.lang.reflect.Array.newInstance()' solve the generic array creation limitation?",shortAnswer:"Because 'new T[size]' cannot be instantiated due to type erasure, passing a 'Class<T>' token provides the JVM with the actual reified class type at runtime. Calling '(T[]) Array.newInstance(clazz, capacity)' dynamically allocates an array of the exact concrete type, preserving runtime array type safety.",explanation:"Standard pattern used in high-performance generic collections like ArrayList.",hint:"Array.newInstance(clazz, size) uses the Class<T> token to allocate a reified array at runtime.",level:"Intermediate",codeExample:"T[] arr = (T[]) Array.newInstance(clazz, 10);"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Instantiation Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Workarounds for Generic Instantiation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Class<T>"})," Tokens & Suppliers"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Bypass type erasure constraints: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Class<T>"})," reflection tokens, Array.newInstance, and functional ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Supplier<T>"})," factories."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"GenericInstantiationWorkaroundsDemo.java",highlightLines:[7,10,14,15,16,20,21,33,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Instantiation Workarounds FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 006_005 Topic 13: Generic Instantiation Workarounds",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic13_generic_instantiation_workarounds_note.txt"})}),e.jsx(a,{note:"When you need to create a generic array or generic object, use 'Class<T>' or 'Supplier<T>'! 'Supplier<T>' with constructor references (Student::new) is the modern, super-clean Java 8+ way! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 006_005: Type Erasure & Generics Limitations\r
 * Topic 14: Super Type Tokens & The TypeToken Pattern (Neal Gafter / Gson / Jackson) (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.lang.reflect.ParameterizedType;\r
import java.lang.reflect.Type;\r
import java.util.List;\r
\r
// NEAL GAFTER'S SUPER TYPE TOKEN PATTERN:\r
// By creating an anonymous subclass, the generic type information is preserved in the Class Signature attribute!\r
abstract class SuperTypeToken<T> {\r
    private final Type type;\r
\r
    protected SuperTypeToken() {\r
        Type superclass = getClass().getGenericSuperclass();\r
        if (superclass instanceof Class) {\r
            throw new RuntimeException("Missing type parameter.");\r
        }\r
        this.type = ((ParameterizedType) superclass).getActualTypeArguments()[0];\r
    }\r
\r
    public Type getType() { return type; }\r
}\r
\r
public class SuperTypeTokenReflectionCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: SUPER TYPE TOKENS & TypeToken PATTERN (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Capturing exact generic collection type (List<String>) at runtime:\r
        SuperTypeToken<List<String>> stringListToken = new SuperTypeToken<List<String>>() {};\r
        SuperTypeToken<List<Integer>> integerListToken = new SuperTypeToken<List<Integer>>() {};\r
\r
        System.out.println(">>> 1. Inspecting Recovered Generic Types via Super Type Tokens:");\r
        System.out.println("  Token 1 Recovered Type : " + stringListToken.getType());\r
        System.out.println("  Token 2 Recovered Type : " + integerListToken.getType());\r
\r
        System.out.println("\\n>>> HOW GSON, JACKSON & SPRING RECOVER PARAMETERIZED TYPES:");\r
        System.out.println("  1. Standard variables erase types ('List<String>' becomes raw 'List').");\r
        System.out.println("  2. HOWEVER: When a class extends a generic class (e.g. 'new TypeToken<List<String>>() {}'), the JVM preserves the generic signature in the class metadata!");\r
        System.out.println("  3. Reflection ('getGenericSuperclass()') retrieves the exact parameterized type argument!");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" CONGRATULATIONS! SEGMENT 6 (JAVA GENERICS & TYPE SAFETY)");\r
        System.out.println(" IS 100% COMPLETE AND FULLY CERTIFIED!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_005: Type Erasure & Generics Limitations\r
Topic 14: Super Type Tokens Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SEGMENT 6 GRAND CAPSTONE:\r
   - Type Erasure: Generics checked at compile time, erased at runtime.\r
   - Bridge methods maintain polymorphic method overriding.\r
   - The 7 Core Generics Restrictions thoroughly mastered.\r
   - Super Type Token pattern ('new TypeToken<T>(){}') captures generic types via reflection.\r
   - Complete mastery of Generic Classes, Methods, Bounds, Wildcards (PECS), and Erasure!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How does the 'Super Type Token' (TypeToken) pattern invented by Neal Gafter allow libraries like Google Gson and Jackson to parse generic collections like 'List<MyModel>' without losing generic type information?",shortAnswer:"While instance variables erase type arguments, the Java classfile specification PRESERVES generic superclass signatures in class metadata. By instantiating an anonymous subclass ('new TypeToken<List<MyModel>>() {}'), the library uses reflection ('getClass().getGenericSuperclass()') to cast to 'ParameterizedType' and call 'getActualTypeArguments()', recovering the full generic type at runtime.",explanation:"Foundational reflection pattern powering Jackson TypeReference and Gson TypeToken.",hint:"Anonymous subclass preserves generic superclass signature in class metadata, retrievable via getGenericSuperclass().",level:"Advanced",codeExample:"Type type = new TypeToken<List<Student>>(){}.getType();"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Segment 6 Master Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Super Type Tokens & The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"TypeToken"})," Pattern: Segment 6 Master Capstone"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Conquer advanced generic reflection: implementing Neal Gafter's super type token architecture to capture and deserialize parameterized types under runtime type erasure."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"SuperTypeTokenReflectionCapstoneDemo.java",highlightLines:[7,10,14,15,16,17,18,20,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"TypeToken FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 006_005 Topic 14: Super Type Tokens Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_005_topic14_super_type_tokens_capstone_note.txt"})}),e.jsx(a,{note:"CONGRATULATIONS! You have officially conquered Segment 6: Java Generics & Type Safety! You have mastered Generic Classes, Generic Methods, Bounded Types, the PECS Principle, Type Erasure, Bridge Methods, and Super Type Tokens! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{R as T,C as a,w as b,k as c,j as d};
