import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 0: What is Java Reflection? Runtime Metaprogramming\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.Method;\r
import java.lang.reflect.Modifier;\r
\r
public class WhatIsReflectionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS JAVA REFLECTION? - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Dynamic inspection of a class at runtime without compile-time direct coupling\r
        Class<?> clazz = StudentProfile.class;\r
\r
        System.out.println(">>> 1. BASIC RUNTIME INTROSPECTION:");\r
        System.out.println("  - Full Class Name   : " + clazz.getName());\r
        System.out.println("  - Simple Class Name : " + clazz.getSimpleName());\r
        System.out.println("  - Package Name      : " + clazz.getPackageName());\r
        System.out.println("  - Superclass        : " + clazz.getSuperclass().getSimpleName());\r
        System.out.println("  - Is Public?        : " + Modifier.isPublic(clazz.getModifiers()));\r
\r
        System.out.println("\\n>>> 2. DISCOVERING DECLARED METHODS DYNAMICALLY:");\r
        Method[] methods = clazz.getDeclaredMethods();\r
        for (Method m : methods) {\r
            System.out.println("  - Method: " + m.getName() + "() -> Return Type: " + m.getReturnType().getSimpleName());\r
        }\r
\r
        System.out.println("\\n>>> WHAT REFLECTION ENABLES:");\r
        System.out.println("  1. Dependency Injection (Spring Framework)");\r
        System.out.println("  2. Object-Relational Mapping (Hibernate / JPA)");\r
        System.out.println("  3. JSON Serialization (Jackson / Gson)");\r
        System.out.println("  4. Automated Testing Runners (JUnit 5)");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    public static class StudentProfile {\r
        private String name;\r
        private String center;\r
        private double score;\r
\r
        public String getName() { return name; }\r
        public String getCenter() { return center; }\r
        public double getScore() { return score; }\r
        public void setScore(double score) { this.score = score; }\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 0: What is Java Reflection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEFINITION OF REFLECTION:\r
   - The ability of a running program to examine and inspect its own internal metadata\r
     (classes, interfaces, constructors, methods, fields, annotations) and instantiate\r
     objects or invoke methods dynamically at runtime.\r
   - Core packages: 'java.lang.Class', 'java.lang.reflect.*'.\r
\r
2. METAPROGRAMMING USE CASES:\r
   - Frameworks (Spring DI, Hibernate ORM, Jackson JSON).\r
   - Dynamic Proxies and Aspect-Oriented Programming (AOP).\r
   - Test runners (JUnit discovering '@Test' methods).\r
   - Plugin architectures.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is the primary capability provided by the Java Reflection API?",shortAnswer:"The Reflection API allows a running Java application to dynamically inspect class metadata, access internal fields, invoke methods, and instantiate objects without knowing their concrete types at compile time.",explanation:"Forms the foundational backbone of all modern Java frameworks.",hint:"Dynamic runtime introspection and execution without compile-time binding.",level:"Beginner",codeExample:"Class<?> clazz = Class.forName('com.example.Service'); Object instance = clazz.getDeclaredConstructor().newInstance();"},{question:"Why do frameworks like Spring and Hibernate rely heavily on Java Reflection?",shortAnswer:"Because user classes (Controllers, Services, JPA Entities) do not exist when the framework is compiled. Reflection allows the framework to dynamically discover user annotations, instantiate beans, and inject dependencies at application startup.",explanation:"Enables loose coupling and inversion of control.",hint:"Frameworks can discover and wire user classes dynamically without compile-time knowledge.",level:"Intermediate",codeExample:"@Autowired and @Entity scanning via Reflection"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java Reflection"}),"? Runtime Inspection & Metaprogramming"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Looking into the JVM mirror: examining, introspecting, and modifying classes, interfaces, constructors, methods, and fields dynamically at runtime."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"WhatIsReflectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Reflection FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 010_001 Topic 0: What is Reflection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic0_what_is_reflection_note.txt"})}),e.jsx(a,{note:"Reflection allows Java programs to inspect themselves at runtime! Without reflection, Spring cannot inject @Autowired dependencies, Hibernate cannot map database tables, and Jackson cannot serialize JSON! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 1: How Frameworks Use Reflection - Mini Dependency Injection Engine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.reflect.Field;\r
\r
public class HowFrameworksUseReflectionDemo {\r
\r
    // Custom Annotation: Simulating Spring's @Autowired\r
    @Retention(RetentionPolicy.RUNTIME)\r
    public @interface MiniAutowired {}\r
\r
    // Service Dependency\r
    public static class PaymentGateway {\r
        public void processFee(String studentName, double amount) {\r
            System.out.println("   💳 [PAYMENT GATEWAY]: Processing ₹" + amount + " for " + studentName);\r
        }\r
    }\r
\r
    // Client Component with Injected Dependency\r
    public static class AcademyEnrollmentService {\r
        @MiniAutowired\r
        private PaymentGateway paymentGateway; // Injected via Reflection!\r
\r
        public void enrollStudent(String name, double fee) {\r
            System.out.println("1. Enrolling student: " + name);\r
            paymentGateway.processFee(name, fee);\r
            System.out.println("2. Enrollment completed successfully at Barrackpore!");\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: HOW FRAMEWORKS USE REFLECTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Simulating Spring IoC Container Initialization:\r
        AcademyEnrollmentService service = new AcademyEnrollmentService();\r
        PaymentGateway gatewayInstance = new PaymentGateway();\r
\r
        System.out.println(">>> SIMULATING SPRING IOC CONTAINER DEPENDENCY INJECTION:");\r
\r
        // Scan all fields for @MiniAutowired and inject instance via Reflection:\r
        for (Field field : service.getClass().getDeclaredFields()) {\r
            if (field.isAnnotationPresent(MiniAutowired.class)) {\r
                System.out.println("  - Discovered @MiniAutowired on field: " + field.getName());\r
                field.setAccessible(true); // Bypass private encapsulation\r
                field.set(service, gatewayInstance); // Inject dependency bean!\r
                System.out.println("  - Successfully injected PaymentGateway bean into " + field.getName());\r
            }\r
        }\r
\r
        // Running service with injected dependency:\r
        System.out.println("\\n>>> RUNNING SERVICE WITH INJECTED DEPENDENCY:");\r
        service.enrollStudent("Swadeep Paul", 4500.0);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 1: How Frameworks Use Reflection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FRAMEWORK ARCHITECTURE POWERED BY REFLECTION:\r
   - Spring Framework:\r
     * Scans for '@Component', '@Service', '@Repository'.\r
     * Instantiates beans via 'constructor.newInstance()'.\r
     * Injects dependencies into fields annotated with '@Autowired'.\r
   - Hibernate / JPA:\r
     * Scans for '@Entity', '@Table', '@Column'.\r
     * Maps database table rows into private entity fields via 'field.set()'.\r
   - Jackson / Gson:\r
     * Scans getters/fields to serialize objects to JSON strings and deserialize back.\r
   - JUnit 5:\r
     * Discovers and invokes all methods annotated with '@Test'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"How does an Inversion of Control (IoC) container inject private fields annotated with @Autowired?",shortAnswer:"The IoC container scans declared fields using class.getDeclaredFields(), checks for the @Autowired annotation via field.isAnnotationPresent(), calls field.setAccessible(true) to bypass access modifiers, and calls field.set(targetInstance, beanInstance).",explanation:"Enables field-based dependency injection without requiring boilerplate setters.",hint:"Scans fields, enables access with setAccessible(true), and sets the bean via field.set().",level:"Intermediate",codeExample:"field.setAccessible(true); field.set(service, dependency);"},{question:"What annotation retention policy is required for annotations processed via Reflection?",shortAnswer:"RetentionPolicy.RUNTIME, which instructs the compiler to retain the annotation bytecode in the .class file and keep it accessible to the JVM Reflection runtime.",explanation:"SOURCE and CLASS retentions are not visible via Reflection at runtime.",hint:"@Retention(RetentionPolicy.RUNTIME)",level:"Beginner",codeExample:"@Retention(RetentionPolicy.RUNTIME) public @interface MyAnnotation {}"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How Frameworks Use Reflection: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Spring DI, Hibernate ORM & Jackson JSON"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Under the hood of enterprise frameworks: building a miniature Dependency Injection engine and JSON parser using Reflection."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"HowFrameworksUseReflectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Reflection FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_001 Topic 1: How Frameworks Use Reflection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic1_how_frameworks_use_reflection_note.txt"})}),e.jsx(a,{note:"When you write @Autowired in Spring, Spring uses Reflection to find that field, sets field.setAccessible(true), and injects the dependency bean! Let's build a mini-Spring engine to see exactly how it works! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 2: Obtaining java.lang.Class Instances - The 3 Primary Techniques\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
public class ObtainingClassInstancesDemo {\r
\r
    public static void main(String[] args) throws ClassNotFoundException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: OBTAINING CLASS INSTANCES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --- TECHNIQUE 1: Class Literal (.class syntax - Compile-Time Known) ---\r
        Class<Student> c1 = Student.class;\r
        System.out.println("1. Via Class Literal (Student.class)     : " + c1.getName());\r
\r
        // --- TECHNIQUE 2: Object.getClass() (Runtime Instance Available) ---\r
        Student studentInstance = new Student(101, "Swadeep Paul");\r
        Class<? extends Student> c2 = studentInstance.getClass();\r
        System.out.println("2. Via object.getClass()                 : " + c2.getName());\r
\r
        // --- TECHNIQUE 3: Class.forName(String fullyQualifiedName) (Dynamic Plugin Loading) ---\r
        Class<?> c3 = Class.forName("com.coderaccotax.javatutorial.reflection.ObtainingClassInstancesDemo$Student");\r
        System.out.println("3. Via Class.forName('...Student')       : " + c3.getName());\r
\r
        // Verifying that ALL 3 techniques reference the EXACT SAME Metaspace Class Singleton:\r
        System.out.println("\\n>>> SINGLETON VERIFICATION:");\r
        System.out.println("  - c1 == c2 : " + (c1 == c2) + " (Exact same Class instance!)");\r
        System.out.println("  - c2 == c3 : " + (c2 == c3) + " (Exact same Class instance!)");\r
\r
        // --- SPECIAL CASES: Primitives & Arrays ---\r
        Class<?> intPrimitiveClass = int.class; // Or Integer.TYPE\r
        Class<?> stringArrayClass = String[].class;\r
        System.out.println("\\n>>> SPECIAL CLASS OBJECTS:");\r
        System.out.println("  - int.class name          : " + intPrimitiveClass.getName());\r
        System.out.println("  - String[].class name     : " + stringArrayClass.getName());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    public static class Student {\r
        private final int id;\r
        private final String name;\r
        public Student(int id, String name) { this.id = id; this.name = name; }\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 2: Obtaining java.lang.Class Instances\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 WAYS TO OBTAIN A CLASS OBJECT:\r
   1. Class Literal: 'ClassName.class'\r
      - Compile-time safe, zero runtime overhead, throws no exceptions.\r
   2. Instance Method: 'object.getClass()'\r
      - Inherited from 'java.lang.Object'. Returns the runtime concrete type of polymorphic objects.\r
   3. Dynamic Lookup: 'Class.forName("com.pkg.ClassName")'\r
      - Loads class dynamically by string name.\r
      - Throws 'ClassNotFoundException' if class is missing.\r
      - Essential for JDBC driver loading and plugin systems.\r
\r
2. CLASS SINGLETON GUARANTEE:\r
   - For any loaded class in a ClassLoader, exactly ONE 'java.lang.Class' instance exists in Metaspace.\r
   - 'c1 == c2' evaluates to true.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What exception must be handled when using Class.forName('com.example.MyClass')?",shortAnswer:"java.lang.ClassNotFoundException (a checked exception), which is thrown if the specified class cannot be located by the ClassLoader.",explanation:"Standard checked exception for dynamic reflection loading.",hint:"ClassNotFoundException",level:"Beginner",codeExample:"try { Class.forName('com.mysql.cj.jdbc.Driver'); } catch (ClassNotFoundException e) { ... }"},{question:"What is the difference between int.class and Integer.class?",shortAnswer:"int.class represents the primitive 32-bit integer type (equivalent to Integer.TYPE), whereas Integer.class represents the reference wrapper object class java.lang.Integer.",explanation:"int.class != Integer.class.",hint:"int.class is primitive type; Integer.class is the wrapper class.",level:"Intermediate",codeExample:"int.class == Integer.TYPE // true; int.class == Integer.class // false"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Obtaining ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Class Instances"}),": The 3 Primary Techniques"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:'Accessing class descriptors: ClassName.class literal, object.getClass(), Class.forName("..."), primitive types, and array classes.'})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"ObtainingClassInstancesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Reflection FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 010_001 Topic 2: Obtaining Class Instances",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic2_obtaining_class_instances_note.txt"})}),e.jsx(a,{note:"There are 3 ways to get a Class object: 1) Class literal (Student.class), 2) Runtime object (obj.getClass()), and 3) Dynamic string name (Class.forName('com.pkg.Student'))! All three point to the exact same singleton Class object in memory! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 3: Inspecting Class Metadata - Superclasses, Interfaces & Modifiers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.io.Serializable;\r
import java.lang.reflect.Modifier;\r
import java.util.Arrays;\r
\r
public class InspectingClassMetadataDemo {\r
\r
    public interface Identifiable { int getId(); }\r
    public interface Evaluated { double getScore(); }\r
\r
    public static abstract class BaseEntity {\r
        protected long createdEpoch = System.currentTimeMillis();\r
    }\r
\r
    public static final class AcademyStudentRecord extends BaseEntity implements Identifiable, Evaluated, Serializable {\r
        private final int id = 101;\r
        private final String name = "Swadeep Paul";\r
        private final double score = 94.0;\r
\r
        @Override public int getId() { return id; }\r
        @Override public double getScore() { return score; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: INSPECTING CLASS METADATA - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> clazz = AcademyStudentRecord.class;\r
\r
        // 1. Inspecting Modifiers\r
        int modifiers = clazz.getModifiers();\r
        System.out.println("1. Class Modifiers (Bitmask: " + modifiers + "):");\r
        System.out.println("   - Modifier String : " + Modifier.toString(modifiers));\r
        System.out.println("   - Is Public?      : " + Modifier.isPublic(modifiers));\r
        System.out.println("   - Is Final?       : " + Modifier.isFinal(modifiers));\r
        System.out.println("   - Is Abstract?    : " + Modifier.isAbstract(modifiers));\r
\r
        // 2. Superclass Hierarchy Navigation\r
        System.out.println("\\n2. Superclass Hierarchy:");\r
        Class<?> current = clazz;\r
        while (current != null) {\r
            System.out.println("   --> " + current.getName());\r
            current = current.getSuperclass();\r
        }\r
\r
        // 3. Implemented Interfaces\r
        System.out.println("\\n3. Implemented Interfaces:");\r
        Class<?>[] interfaces = clazz.getInterfaces();\r
        for (Class<?> iface : interfaces) {\r
            System.out.println("   - Interface: " + iface.getSimpleName());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 3: Inspecting Class Metadata\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METADATA INSPECTION METHODS:\r
   - 'getSuperclass()': Returns Class representing the superclass (returns null for Object & interfaces).\r
   - 'getInterfaces()': Returns 'Class<?>[]' of directly implemented interfaces.\r
   - 'getModifiers()': Returns an integer bitmask of modifiers.\r
   - 'isInterface()', 'isArray()', 'isPrimitive()', 'isEnum()', 'isRecord()', 'isAnnotation()'.\r
\r
2. MODIFIER UTILITY CLASS ('java.lang.reflect.Modifier'):\r
   - Helper methods: 'Modifier.isPublic(mod)', 'Modifier.isStatic(mod)', 'Modifier.isFinal(mod)'.\r
   - 'Modifier.toString(mod)': Formats bitmask into a clean modifier string.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"What does clazz.getSuperclass() return when invoked on java.lang.Object or an interface?",shortAnswer:"It returns null. java.lang.Object has no superclass, and interfaces have no superclass according to the Reflection API specification.",explanation:"To inspect interface inheritance, use getInterfaces() instead.",hint:"Returns null for Object and interfaces.",level:"Beginner",codeExample:"Object.class.getSuperclass(); // null\\nRunnable.class.getSuperclass(); // null"},{question:"How are class modifiers represented internally in the JVM and decoded by Reflection?",shortAnswer:"Modifiers are stored as an integer bitmask where specific bits represent flags (e.g. public=1, private=2, final=16). The java.lang.reflect.Modifier class provides static helper methods (isPublic, isFinal) and Modifier.toString() to decode them.",explanation:"Bitwise AND operations test individual modifier flags.",hint:"Stored as an integer bitmask and decoded via Modifier static methods.",level:"Intermediate",codeExample:"int mods = clazz.getModifiers(); String s = Modifier.toString(mods);"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inspecting ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Class Metadata"}),": Superclasses, Interfaces & Modifiers"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extracting structural blueprint: traversing inheritance hierarchies, discovering implemented interfaces, and decoding bitmask modifiers with Modifier."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:h,title:"InspectingClassMetadataDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Reflection FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 010_001 Topic 3: Inspecting Class Metadata",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic3_inspecting_class_metadata_note.txt"})}),e.jsx(a,{note:"The Modifier class uses bitwise integer flags to decode class modifiers! Modifier.toString(clazz.getModifiers()) turns bitmask flags into readable keywords like 'public abstract final'! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 010_001: Java Reflection API & Dynamic Member Inspection\r
 * Topic 4: Constructors & Dynamic Instantiation via getDeclaredConstructor().newInstance()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.reflection;\r
\r
import java.lang.reflect.Constructor;\r
import java.util.Arrays;\r
\r
public class ConstructorsDynamicInstantiationDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: DYNAMIC INSTANTIATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<StudentProfile> clazz = StudentProfile.class;\r
\r
        // 1. Inspecting All Constructors: getConstructors() [public only] vs getDeclaredConstructors() [all]\r
        System.out.println(">>> 1. Inspecting Declared Constructors:");\r
        Constructor<?>[] constructors = clazz.getDeclaredConstructors();\r
        for (Constructor<?> c : constructors) {\r
            System.out.println("   - Constructor: " + c.getName() + "(" + Arrays.toString(c.getParameterTypes()) + ")");\r
        }\r
\r
        // 2. Dynamic Instantiation via Default No-Arg Constructor:\r
        System.out.println("\\n>>> 2. Instantiating via No-Arg Constructor:");\r
        Constructor<StudentProfile> noArgConstructor = clazz.getDeclaredConstructor();\r
        StudentProfile student1 = noArgConstructor.newInstance();\r
        System.out.println("   Created Object 1: " + student1);\r
\r
        // 3. Dynamic Instantiation via Parameterized Constructor (String, String, double):\r
        System.out.println("\\n>>> 3. Instantiating via Parameterized Constructor (String, String, double):");\r
        Constructor<StudentProfile> paramConstructor = clazz.getDeclaredConstructor(String.class, String.class, double.class);\r
        StudentProfile student2 = paramConstructor.newInstance("Swadeep Paul", "Barrackpore", 94.5);\r
        System.out.println("   Created Object 2: " + student2);\r
\r
        System.out.println("\\n>>> WHY clazz.newInstance() WAS DEPRECATED IN JAVA 9:");\r
        System.out.println("  1. clazz.newInstance() bypassed compile-time checked exception checks.");\r
        System.out.println("  2. clazz.getDeclaredConstructor().newInstance() properly wraps target exceptions inside InvocationTargetException.");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    public static class StudentProfile {\r
        private String name;\r
        private String center;\r
        private double score;\r
\r
        // No-arg constructor\r
        public StudentProfile() {\r
            this.name = "Guest Student";\r
            this.center = "Barrackpore";\r
            this.score = 0.0;\r
        }\r
\r
        // Parameterized constructor\r
        public StudentProfile(String name, String center, double score) {\r
            this.name = name;\r
            this.center = center;\r
            this.score = score;\r
        }\r
\r
        @Override\r
        public String toString() {\r
            return "StudentProfile[name=" + name + ", center=" + center + ", score=" + score + "%]";\r
        }\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_001: Java Reflection API & Dynamic Member Inspection\r
Topic 4: Constructors & Dynamic Instantiation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GETCONSTRUCTORS VS GETDECLAREDCONSTRUCTORS:\r
   - 'clazz.getConstructors()': Returns ONLY public constructors.\r
   - 'clazz.getDeclaredConstructors()': Returns ALL constructors (public, protected, package-private, private).\r
\r
2. MODERN DYNAMIC INSTANTIATION IDIOM:\r
   - 'clazz.getDeclaredConstructor(Class<?>... parameterTypes).newInstance(Object... initargs)'\r
\r
3. WHY 'Class.newInstance()' IS DEPRECATED (Java 9+):\r
   - Only worked for no-arg constructors.\r
   - Propagated any checked exception thrown by the constructor without declaring it.\r
   - Modern 'Constructor.newInstance()' cleanly wraps constructor failures in 'InvocationTargetException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"Why was Class.newInstance() deprecated in Java 9 in favor of clazz.getDeclaredConstructor().newInstance()?",shortAnswer:"Class.newInstance() bypassed checked exception handling and could only invoke public zero-argument constructors. Constructor.newInstance() supports any parameter list and wraps constructor exceptions safely in InvocationTargetException.",explanation:"Promotes safer exception transparency and uniform constructor selection.",hint:"Deprecated due to checked exception bypassing and limitation to public no-arg constructors.",level:"Intermediate",codeExample:"clazz.getDeclaredConstructor(String.class).newInstance('Swadeep');"},{question:"What exception is thrown when an invoked constructor itself throws an exception during Reflection?",shortAnswer:"java.lang.reflect.InvocationTargetException, a checked wrapper exception whose getCause() method provides the actual underlying exception thrown by the constructor body.",explanation:"Always inspect getCause() when catching InvocationTargetException.",hint:"InvocationTargetException wraps the underlying thrown exception.",level:"Intermediate",codeExample:"try { c.newInstance(); } catch (InvocationTargetException e) { Throwable cause = e.getCause(); }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reflection API & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Dynamic Instantiation & Constructors: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"clazz.getDeclaredConstructor().newInstance()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Creating objects dynamically: getConstructors() vs getDeclaredConstructors(), constructor parameter matching, and why clazz.newInstance() is deprecated."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:I,title:"ConstructorsDynamicInstantiationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java Reflection FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 010_001 Topic 4: Constructors & Dynamic Instantiation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_001_topic4_constructors_dynamic_instantiation_note.txt"})}),e.jsx(a,{note:"Never call clazz.newInstance()! It was deprecated in Java 9 because it hides constructor exceptions! Always use clazz.getDeclaredConstructor(paramTypes).newInstance(args) instead! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{j as T,T as a,R as b,M as c,k as d};
