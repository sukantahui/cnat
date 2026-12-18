import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 5: Inspecting & Invoking Methods Dynamically via method.invoke()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.Method;\r
\r
public class InspectingInvokingMethodsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: DYNAMIC METHOD INVOCATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyStudent student = new AcademyStudent("Swadeep Paul", 88.0);\r
        Class<?> clazz = student.getClass();\r
\r
        // 1. Invoking a Public Instance Method with Arguments: updateScore(double)\r
        System.out.println(">>> 1. Invoking Instance Method 'updateScore(double)':");\r
        Method updateScoreMethod = clazz.getDeclaredMethod("updateScore", double.class);\r
        updateScoreMethod.invoke(student, 94.5); // Invoked dynamically!\r
        System.out.println("   - Student score updated dynamically to: " + student.getScore());\r
\r
        // 2. Invoking a Method that returns a value: generateReport()\r
        System.out.println("\\n>>> 2. Invoking Instance Method 'generateReport()':");\r
        Method reportMethod = clazz.getDeclaredMethod("generateReport");\r
        Object reportResult = reportMethod.invoke(student);\r
        System.out.println("   - Result: " + reportResult);\r
\r
        // 3. Invoking a STATIC Method (Pass 'null' as target object!):\r
        System.out.println("\\n>>> 3. Invoking Static Method 'getAcademyLocation()':");\r
        Method staticMethod = clazz.getDeclaredMethod("getAcademyLocation");\r
        Object locationResult = staticMethod.invoke(null); // Target object is null for static!\r
        System.out.println("   - Static Location: " + locationResult);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    public static class AcademyStudent {\r
        private final String name;\r
        private double score;\r
\r
        public AcademyStudent(String name, double score) {\r
            this.name = name;\r
            this.score = score;\r
        }\r
\r
        public void updateScore(double newScore) {\r
            this.score = newScore;\r
        }\r
\r
        public String generateReport() {\r
            return "Student: " + name + " | Final Score: " + score + "%";\r
        }\r
\r
        public double getScore() { return score; }\r
\r
        public static String getAcademyLocation() {\r
            return "Barrackpore, West Bengal (Coder & AccoTax Hub)";\r
        }\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 5: Inspecting & Invoking Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD DISCOVERY:\r
   - 'clazz.getMethods()': Returns all public methods (including those inherited from superclasses).\r
   - 'clazz.getDeclaredMethods()': Returns all methods declared directly in this class\r
     (private, protected, default, public), excluding inherited methods.\r
\r
2. METHOD INVOCATION SYNTAX:\r
   - 'public Object invoke(Object obj, Object... args)'\r
   - Instance Method: First argument is the target object instance ('method.invoke(instance, arg1, arg2)').\r
   - Static Method: First argument is ignored and can be passed as 'null' ('method.invoke(null, arg1)').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What is the difference between clazz.getMethods() and clazz.getDeclaredMethods()?",shortAnswer:"getMethods() returns all public methods of the class including those inherited from superclasses/interfaces, while getDeclaredMethods() returns all methods declared in the class itself regardless of access level (public, private, protected), but excludes inherited methods.",explanation:"Declared methods inspect the immediate class body.",hint:"getMethods() is public + inherited; getDeclaredMethods() is all access levels of immediate class only.",level:"Beginner",codeExample:"clazz.getMethods() vs clazz.getDeclaredMethods()"},{question:"What should be passed as the first argument to method.invoke() when invoking a static method?",shortAnswer:"Pass null (or any object reference, which is ignored) because static methods belong to the class rather than any individual heap instance.",explanation:"Static methods execute in a class context.",hint:"Pass null as the target object.",level:"Beginner",codeExample:"staticMethod.invoke(null, 'arg1', 'arg2');"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inspecting & Invoking Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"method.invoke(target, args...)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dynamic method execution: getMethods() vs getDeclaredMethods(), invoking static vs instance methods, and handling InvocationTargetException."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"InspectingInvokingMethodsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Java Reflection FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 010_001 Topic 5: Inspecting & Invoking Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic5_inspecting_invoking_methods_note.txt"})}),e.jsx(r,{note:"When invoking an instance method dynamically, pass the target object as the first argument: method.invoke(studentInstance, 'Barrackpore'). For static methods, pass null as the target object! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_009: Modern Java Features\r
 * Topic 6: Inspecting & Modifying Fields Dynamically via field.get() and field.set()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.Field;\r
import java.lang.reflect.Modifier;\r
\r
public class InspectingModifyingFieldsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: DYNAMIC FIELD INSPECTION & MUTATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentEntity student = new StudentEntity(101, "Swadeep Paul", 85.0);\r
        Class<?> clazz = student.getClass();\r
\r
        System.out.println(">>> 1. Inspecting All Declared Fields on StudentEntity:");\r
        for (Field f : clazz.getDeclaredFields()) {\r
            System.out.println("   - Field: " + f.getName() + " [Type: " + f.getType().getSimpleName() + ", Modifiers: " + Modifier.toString(f.getModifiers()) + "]");\r
        }\r
\r
        // 2. Reading Field Value dynamically: field.get(instance)\r
        Field nameField = clazz.getDeclaredField("name");\r
        nameField.setAccessible(true); // Enable access to private field\r
        Object currentValue = nameField.get(student);\r
        System.out.println("\\n2. Read private field 'name' via field.get(): " + currentValue);\r
\r
        // 3. Mutating Field Value dynamically: field.set(instance, newValue)\r
        Field scoreField = clazz.getDeclaredField("score");\r
        scoreField.setAccessible(true);\r
        scoreField.set(student, 96.5); // Mutated dynamically!\r
\r
        System.out.println("3. Mutated private field 'score' to 96.5 via field.set(). New Entity State:");\r
        System.out.println("   " + student);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    public static class StudentEntity {\r
        private final int id;\r
        private String name;\r
        private double score;\r
\r
        public StudentEntity(int id, String name, double score) {\r
            this.id = id;\r
            this.name = name;\r
            this.score = score;\r
        }\r
\r
        @Override\r
        public String toString() {\r
            return "StudentEntity[id=" + id + ", name=" + name + ", score=" + score + "%]";\r
        }\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 6: Inspecting & Modifying Fields\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FIELD INSPECTION METHODS:\r
   - 'clazz.getFields()': Returns all public fields (including inherited public fields).\r
   - 'clazz.getDeclaredFields()': Returns all fields declared in the class (private, protected, public).\r
\r
2. FIELD ACCESS & MUTATION:\r
   - Read: 'field.get(Object obj)' → Returns field value as 'Object' (auto-boxes primitives).\r
   - Write: 'field.set(Object obj, Object value)' → Mutates the field value.\r
   - Primitive getters/setters: 'getInt()', 'setInt()', 'getDouble()', 'setDouble()' (zero boxing).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Can Reflection modify a field marked as private?",shortAnswer:"Yes. By calling field.setAccessible(true) prior to field.set(), the standard Java access control checks are suppressed for that field, allowing dynamic modification of private state.",explanation:"This mechanism is how Hibernate populates private entity fields from database rows.",hint:"Yes, by calling field.setAccessible(true) first.",level:"Beginner",codeExample:"field.setAccessible(true); field.set(obj, 'newValue');"},{question:"What happens if you attempt to modify a final field via Reflection in modern Java versions?",shortAnswer:"In modern Java (Java 12+), mutating final fields via Reflection produces an IllegalAccessException, as the JVM has restricted tampering with final fields to protect memory safety and JIT compiler optimizations.",explanation:"Reflection on final fields is strictly locked down in modern JDKs.",hint:"Throws IllegalAccessException in modern JDKs.",level:"Advanced",codeExample:"Field finalField = ...; finalField.set(obj, val); // Throws IllegalAccessException"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inspecting & Modifying Fields: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"field.get() & field.set()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dynamic field manipulation: getFields() vs getDeclaredFields(), reading instance state, mutating fields, and handling static fields."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"InspectingModifyingFieldsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Java Reflection FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_001 Topic 6: Inspecting & Modifying Fields",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic6_inspecting_modifying_fields_note.txt"})}),e.jsx(r,{note:"field.get(obj) reads the field value from obj, and field.set(obj, value) writes the new value into obj! For static fields, just pass null as the target object! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 7: Breaking Encapsulation - setAccessible(true) & Java 9+ Module Boundaries\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.Field;\r
import java.lang.reflect.InaccessibleObjectException;\r
\r
public class SetAccessibleModuleBoundariesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: SETACCESSIBLE & MODULE BOUNDARIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Legal setAccessible within the application's own classes:\r
        PrivateStudent secret = new PrivateStudent("SECRET_TOKEN_7749");\r
        try {\r
            Field tokenField = PrivateStudent.class.getDeclaredField("secretToken");\r
            tokenField.setAccessible(true); // Suppress access check on our own class\r
            System.out.println("1. Successfully accessed private token: " + tokenField.get(secret));\r
        } catch (Exception ex) {\r
            System.err.println("1. Error: " + ex.getMessage());\r
        }\r
\r
        // 2. Attempting setAccessible on JDK Internal Modules (Java 9+ Strong Encapsulation):\r
        System.out.println("\\n>>> 2. ATTEMPTING DEEP REFLECTION ON JDK INTERNALS (e.g. String.value):");\r
        try {\r
            Field stringValueField = String.class.getDeclaredField("value");\r
            stringValueField.setAccessible(true); // Illegal in Java 17+ without --add-opens!\r
            System.out.println("   Accessed String.value byte array!");\r
        } catch (InaccessibleObjectException ex) {\r
            System.err.println("   [JPMS STRONG ENCAPSULATION ENFORCED]:");\r
            System.err.println("   " + ex.getClass().getSimpleName() + ": " + ex.getMessage());\r
            System.out.println("   --> Java Platform Module System (JPMS) prevents illegal reflective access to JDK internals!");\r
        } catch (NoSuchFieldException ex) {\r
            System.err.println("   Field not found: " + ex.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static class PrivateStudent {\r
        private final String secretToken;\r
        public PrivateStudent(String token) { this.secretToken = token; }\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 7: setAccessible(true) & Module Boundaries\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT SETACCESSIBLE(TRUE) DOES:\r
   - Inherited from 'java.lang.reflect.AccessibleObject'.\r
   - Suppresses Java language access control checks (private, protected, package-private)\r
     for the single reflective operation.\r
\r
2. JAVA 9+ JPMS STRONG ENCAPSULATION:\r
   - Java 9+ introduced the Java Platform Module System (JPMS).\r
   - In Java 17+, 'Strong Encapsulation' is enabled by default.\r
   - Calling 'setAccessible(true)' on an internal JDK package (e.g. 'java.lang', 'java.util')\r
     throws 'java.lang.reflect.InaccessibleObjectException'.\r
   - Fix: Must explicitly pass JVM flag '--add-opens java.base/java.lang=ALL-UNNAMED'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What exception is thrown in Java 17+ when setAccessible(true) is invoked on an un-exported JDK internal class?",shortAnswer:"java.lang.reflect.InaccessibleObjectException (an unchecked exception introduced in Java 9 to enforce JPMS module boundary encapsulation).",explanation:"Java 17 finalized strong encapsulation of JDK internals by default.",hint:"InaccessibleObjectException",level:"Advanced",codeExample:"String.class.getDeclaredField('value').setAccessible(true); // Throws InaccessibleObjectException"},{question:"What JVM command-line argument allows legacy reflection on closed internal module packages?",shortAnswer:"--add-opens <module>/<package>=<target-module>, such as '--add-opens java.base/java.lang=ALL-UNNAMED'.",explanation:"Opens the specific package for deep reflection to the target module.",hint:"--add-opens <module>/<package>=<target>",level:"Intermediate",codeExample:"java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Breaking Encapsulation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"setAccessible(true) & Java 9 Module Boundaries"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Access suppression and module barriers: IllegalAccessException, InaccessibleObjectException, and the JPMS --add-opens command-line flag."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"SetAccessibleModuleBoundariesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Java Reflection FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 010_001 Topic 7: setAccessible & Module Boundaries",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic7_setaccessible_module_boundaries_note.txt"})}),e.jsx(r,{note:"In Java 8, setAccessible(true) let you hack anything! But Java 9 JPMS introduced Strong Encapsulation: if a package in a named module is not opened to you, setAccessible(true) crashes with an InaccessibleObjectException! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 8: Dynamic Proxies - Proxy.newProxyInstance & InvocationHandler\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.InvocationHandler;\r
import java.lang.reflect.Method;\r
import java.lang.reflect.Proxy;\r
\r
public class DynamicProxiesInvocationHandlerDemo {\r
\r
    // 1. Target Interface (Dynamic Proxies require interfaces!)\r
    public interface StudentFeeService {\r
        void collectFee(String studentName, double amount);\r
        double checkBalance(String studentName);\r
    }\r
\r
    // 2. Real Implementation\r
    public static class StudentFeeServiceImpl implements StudentFeeService {\r
        @Override\r
        public void collectFee(String studentName, double amount) {\r
            System.out.println("   [DB EXECUTION]: ₹" + amount + " fee recorded for " + studentName);\r
        }\r
\r
        @Override\r
        public double checkBalance(String studentName) {\r
            return 0.0; // Clear balance\r
        }\r
    }\r
\r
    // 3. Dynamic InvocationHandler: Intercepts all method calls (AOP Logging & Timing)\r
    public static class LoggingInvocationHandler implements InvocationHandler {\r
        private final Object target;\r
\r
        public LoggingInvocationHandler(Object target) {\r
            this.target = target;\r
        }\r
\r
        @Override\r
        public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {\r
            System.out.println("   ⏱️ [AOP PROXY INTERCEPTOR - BEFORE]: Invoking method: " + method.getName() + "()");\r
            long start = System.currentTimeMillis();\r
\r
            // Delegate to real target object:\r
            Object result = method.invoke(target, args);\r
\r
            long duration = System.currentTimeMillis() - start;\r
            System.out.println("   ⏱️ [AOP PROXY INTERCEPTOR - AFTER]: Method " + method.getName() + "() completed in " + duration + " ms\\n");\r
            return result;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: DYNAMIC PROXIES & INVOCATIONHANDLER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentFeeService realService = new StudentFeeServiceImpl();\r
\r
        // 4. Creating Dynamic Proxy Instance at Runtime:\r
        StudentFeeService proxyService = (StudentFeeService) Proxy.newProxyInstance(\r
            StudentFeeService.class.getClassLoader(),\r
            new Class<?>[]{StudentFeeService.class},\r
            new LoggingInvocationHandler(realService)\r
        );\r
\r
        System.out.println(">>> 1. Proxy Class Name: " + proxyService.getClass().getName() + " ($Proxy0)\\n");\r
\r
        // Executing methods through the Dynamic Proxy:\r
        proxyService.collectFee("Swadeep Paul", 4500.0);\r
        proxyService.checkBalance("Tuhina Das");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 8: Dynamic Proxies & InvocationHandler\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A DYNAMIC PROXY:\r
   - A class created at runtime that implements one or more specified interfaces.\r
   - Every method call on the proxy instance is routed to a single method:\r
     'InvocationHandler.invoke(Object proxy, Method method, Object[] args)'.\r
\r
2. KEY METHOD:\r
   - 'Proxy.newProxyInstance(ClassLoader loader, Class<?>[] interfaces, InvocationHandler h)'\r
\r
3. ENTERPRISE USE CASES:\r
   - Aspect-Oriented Programming (Spring AOP, '@Transactional', logging, security).\r
   - RPC / REST Client generators (Feign, Retrofit, RMI).\r
   - Mocking frameworks (Mockito creating dynamic test mocks).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the key limitation of JDK Dynamic Proxies (java.lang.reflect.Proxy)?",shortAnswer:"JDK Dynamic Proxies can ONLY proxy interfaces, not concrete classes. To proxy concrete classes without interfaces, libraries use bytecode manipulation tools like CGLIB or ByteBuddy.",explanation:"Spring uses JDK Dynamic Proxies for interfaces and CGLIB for class proxies.",hint:"JDK Dynamic Proxies only support interface proxying, not concrete classes.",level:"Intermediate",codeExample:"Proxy.newProxyInstance(loader, new Class<?>[]{MyInterface.class}, handler);"},{question:"What are the 3 arguments passed into InvocationHandler.invoke()?",shortAnswer:"1. Object proxy (the dynamic proxy instance itself), 2. Method method (the java.lang.reflect.Method being called), 3. Object[] args (an array of arguments passed to the method).",explanation:"Allows pre-processing, delegation to the target object, and post-processing.",hint:"proxy, method, and args.",level:"Intermediate",codeExample:"public Object invoke(Object proxy, Method method, Object[] args)"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Dynamic Proxies in Java: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Proxy.newProxyInstance() & InvocationHandler"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Runtime AOP and method interception: creating dynamic proxy instances, intercepting interface calls, and building logging & transaction decorators."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"DynamicProxiesInvocationHandlerDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Java Reflection FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 010_001 Topic 8: Dynamic Proxies & InvocationHandler",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic8_dynamic_proxies_invocationhandler_note.txt"})}),e.jsx(r,{note:"Dynamic Proxies are how Spring handles @Transactional and @Cacheable! Java creates a proxy wrapper object in memory that intercepts every method call, starts a transaction, calls your method, and commits! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 9: Reflection Performance, Security & MethodHandles - Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.invoke.MethodHandle;\r
import java.lang.invoke.MethodHandles;\r
import java.lang.invoke.MethodType;\r
import java.lang.reflect.Method;\r
\r
public class PerformanceMethodHandlesCapstoneDemo {\r
\r
    public static class Calculator {\r
        public int square(int x) { return x * x; }\r
    }\r
\r
    public static void main(String[] args) throws Throwable {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: REFLECTION PERFORMANCE & METHODHANDLES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Calculator calc = new Calculator();\r
        int iterations = 10_000_000;\r
\r
        // 1. Direct Method Invocation (Baseline - JIT Inlined)\r
        long start = System.currentTimeMillis();\r
        long sumDirect = 0;\r
        for (int i = 0; i < iterations; i++) {\r
            sumDirect += calc.square(i % 100);\r
        }\r
        long directTime = System.currentTimeMillis() - start;\r
        System.out.println("1. Direct Call (10,000,000 runs)       : " + directTime + " ms");\r
\r
        // 2. Reflection Method.invoke() (Boxing + Access Checks + JIT barriers)\r
        Method reflectionMethod = Calculator.class.getMethod("square", int.class);\r
        start = System.currentTimeMillis();\r
        long sumReflection = 0;\r
        for (int i = 0; i < iterations; i++) {\r
            sumReflection += (Integer) reflectionMethod.invoke(calc, i % 100);\r
        }\r
        long reflectionTime = System.currentTimeMillis() - start;\r
        System.out.println("2. Reflection invoke() (10,000,000 runs): " + reflectionTime + " ms (Slow due to boxing & checks)");\r
\r
        // 3. MethodHandle (Java 7+ High-Performance Bytecode Invocation)\r
        MethodHandles.Lookup lookup = MethodHandles.lookup();\r
        MethodType methodType = MethodType.methodType(int.class, int.class);\r
        MethodHandle methodHandle = lookup.findVirtual(Calculator.class, "square", methodType);\r
\r
        start = System.currentTimeMillis();\r
        long sumHandle = 0;\r
        for (int i = 0; i < iterations; i++) {\r
            sumHandle += (int) methodHandle.invokeExact(calc, i % 100);\r
        }\r
        long handleTime = System.currentTimeMillis() - start;\r
        System.out.println("3. MethodHandle invokeExact()           : " + handleTime + " ms (Near direct speed!)");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 010_001 COMPLETE: JAVA REFLECTION API FULLY MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 9: Reflection Performance & MethodHandles Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY REFLECTION IS SLOWER THAN DIRECT CALLS:\r
   - Dynamic Resolution: Type checking happens at runtime instead of compile time.\r
   - Boxing / Unboxing: Primitive arguments and return types are boxed in heap wrappers.\r
   - Array Allocation: Varargs 'args' array is instantiated on each invoke() call.\r
   - JIT Inlining Barriers: JIT compiler cannot inline polymorphic reflective calls.\r
\r
2. MODERN ALTERNATIVE: METHODHANDLES (java.lang.invoke):\r
   - Introduced to support dynamic JVM languages (invokedynamic).\r
   - Provides strongly-typed, direct bytecode method handles.\r
   - 'invokeExact()' compiles down to direct machine instructions without boxing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,I=[{question:"Why is MethodHandle.invokeExact() faster than Method.invoke()?",shortAnswer:"MethodHandle operates directly with the JVM's invokedynamic bytecode instructions, performs type checks once at lookup time, avoids primitive boxing/unboxing, and allows full JIT compiler method inlining.",explanation:"Method.invoke creates Object[] arrays and boxes primitives on every call.",hint:"Avoids boxing, eliminates array allocation, and enables JIT inlining.",level:"Advanced",codeExample:"MethodHandle mh = lookup.findVirtual(Target.class, 'method', methodType);"},{question:"How can enterprise frameworks mitigate the performance cost of Reflection on application startup?",shortAnswer:"By caching Method and Field objects in static lookup maps, using bytecode generation (ByteBuddy/ASM), or adopting Ahead-Of-Time (AOT) compile-time reflection indexing (GraalVM, Micronaut, Quarkus).",explanation:"AOT frameworks eliminate runtime reflection entirely.",hint:"Cache reflection metadata or use compile-time AOT code generation.",level:"Intermediate",codeExample:"private static final Map<String, Method> METHOD_CACHE = new ConcurrentHashMap<>();"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Reflection Performance & Security: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"MethodHandles & Modern Metaprogramming"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Production considerations: why Reflection is slower than direct calls, JIT optimization barriers, and high-speed MethodHandle alternatives (JEP 412)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"PerformanceMethodHandlesCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Java Reflection FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:M,title:"Module 010_001 Topic 9: Performance & MethodHandles Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic9_performance_methodhandles_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on mastering Module 1 of Segment 10! You have decoded the inner workings of Java Reflection, Dynamic Proxies, and Framework Metaprogramming! Next up: Custom Annotations & Processors! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,N as a,O as b,D as c,P as d};
