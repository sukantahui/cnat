import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 0: How Spring Works Under The Hood - IoC & DI Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
public class IoCDIMechanicsUnderTheHoodDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" CAPSTONE 3: CUSTOM DEPENDENCY INJECTION & ANNOTATION FRAMEWORK");\r
        System.out.println(" EDUCATOR: SUKANTA HUI | ACADEMIC HUB: BARRACKPORE, WB");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. TRADITIONAL TIGHTLY-COUPLED CODE (BAD):");\r
        System.out.println("  class OrderService {");\r
        System.out.println("      private PaymentDao dao = new PaymentDaoImpl(); // Hardcoded dependency!");\r
        System.out.println("  }\\n");\r
\r
        System.out.println(">>> 2. INVERSION OF CONTROL (IoC) WITH OUR MINI-SPRING (CLEAN):");\r
        System.out.println("  @Component");\r
        System.out.println("  class OrderService {");\r
        System.out.println("      @Autowired");\r
        System.out.println("      private PaymentDao dao; // Framework injects singleton automatically!");\r
        System.out.println("  }\\n");\r
\r
        System.out.println(">>> 3. INTERNAL 4-STEP FRAMEWORK PIPELINE:");\r
        System.out.println("  1. Package Scan  : Discover all classes with @Component / @Service.");\r
        System.out.println("  2. Bean Registry : Instantiate singletons via Reflection Constructor.newInstance().");\r
        System.out.println("  3. Dependency Graph: Resolve @Autowired fields and inject references.");\r
        System.out.println("  4. AOP Proxies   : Wrap @Transactional methods in java.lang.reflect.Proxy.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 0: IoC & DI Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOLLYWOOD PRINCIPLE:\r
   - "Don't call us, we'll call you."\r
   - Application code no longer calls 'new MyService()'; the IoC container creates,\r
     configures, wires, and manages the entire bean lifecycle.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the difference between Inversion of Control (IoC) and Dependency Injection (DI)?",shortAnswer:"IoC is the overarching architectural principle where control over object lifecycle and program flow is inverted to a framework; Dependency Injection is the specific design pattern used by the framework to supply required dependencies into dependent objects.",explanation:"IoC is the principle; DI is the implementation mechanism.",hint:"IoC is the broad architectural principle; DI is the concrete delivery mechanism.",level:"Beginner",codeExample:"@Autowired private UserRepository repo;"},{question:"What major advantages does an IoC container provide to enterprise software?",shortAnswer:"Loose coupling, testability (easy mocking in unit tests), centralized configuration, and automated lifecycle/aspect management (security, caching, transactions).",explanation:"Core value proposition of modern frameworks.",hint:"Loose coupling, easy mock testing, and centralized lifecycle management.",level:"Beginner",codeExample:"container.getBean(OrderService.class);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["IoC & DI Mechanics: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"How Spring Works Under The Hood"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:`Demystifying enterprise magic: understanding Inversion of Control containers, Dependency Injection, and the Hollywood Principle ("Don't call us, we'll call you").`})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"IoCDIMechanicsUnderTheHoodDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Custom DI Framework FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 012_004 Topic 0: IoC & DI Mechanics Under The Hood",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic0_ioc_di_mechanics_under_the_hood_note.txt"})}),e.jsx(a,{note:"Welcome to Capstone 3! Have you ever wondered how Spring Boot magically injects services with @Autowired? In this capstone, we will build our own mini Spring Framework from scratch using Reflection, Annotations, Dynamic Proxies, and ClassLoaders! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 1: Custom Annotations - @Component, @Autowired & @Transactional\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
\r
public class CustomFrameworkAnnotationsDemo {\r
\r
    // 1. Core Component Marker:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.TYPE)\r
    public @interface Component {\r
        String value() default "";\r
    }\r
\r
    // 2. Service Stereotype:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.TYPE)\r
    public @interface Service {}\r
\r
    // 3. Autowire Dependency Injection Marker:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target({ElementType.FIELD, ElementType.CONSTRUCTOR})\r
    public @interface Autowired {}\r
\r
    // 4. Declarative Transaction Boundary:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.METHOD)\r
    public @interface Transactional {}\r
\r
    // 5. Config Value Injection:\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.FIELD)\r
    public @interface Value {\r
        String value();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: CUSTOM FRAMEWORK ANNOTATIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("Successfully declared Custom Framework Annotations:");\r
        System.out.println("  - @Component     : Targets TYPE with RUNTIME retention.");\r
        System.out.println("  - @Service       : Stereotype for business services.");\r
        System.out.println("  - @Autowired     : Targets FIELD and CONSTRUCTOR for DI.");\r
        System.out.println("  - @Transactional : Targets METHOD for dynamic proxy interceptors.");\r
        System.out.println("  - @Value         : Injects external property strings.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 1: Custom Annotations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANNOTATION TARGETS:\r
   - 'ElementType.TYPE'        : For class definitions (@Component, @Service).\r
   - 'ElementType.FIELD'       : For field injection (@Autowired, @Value).\r
   - 'ElementType.METHOD'      : For method interception (@Transactional).\r
\r
2. RETENTION POLICY:\r
   - Must strictly be 'RetentionPolicy.RUNTIME' for reflection inspection.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"Why is @Retention(RetentionPolicy.RUNTIME) mandatory for custom Dependency Injection annotations?",shortAnswer:"Because without RUNTIME retention, the compiler discards annotations or stores them in class files without loading them into JVM memory, making them completely invisible to reflection APIs (Class.getAnnotations(), Field.isAnnotationPresent()).",explanation:"Essential for runtime metadata inspection.",hint:"Makes annotations visible to JVM reflection at runtime.",level:"Beginner",codeExample:"@Retention(RetentionPolicy.RUNTIME)"},{question:"Why are stereotype annotations like @Service and @Repository useful even if they behave identically to @Component?",shortAnswer:"They convey explicit architectural intent (domain layering), enable layer-specific exception translation, and allow AOP pointcuts to target specific layers (e.g. apply caching only to @Repository beans).",explanation:"Domain clarity and specialized aspect targeting.",hint:"Communicates domain intent and allows layer-specific AOP targeting.",level:"Intermediate",codeExample:"@Service public class PaymentService { ... }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Custom Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Component, @Autowired & @Transactional"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Declarative metadata: building custom runtime annotations (@Component, @Service, @Repository, @Autowired, @Transactional, @Value) with RetentionPolicy.RUNTIME."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"CustomFrameworkAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Custom DI Framework FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_004 Topic 1: Custom Framework Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic1_custom_framework_annotations_note.txt"})}),e.jsx(a,{note:"Notice that all framework annotations MUST use @Retention(RetentionPolicy.RUNTIME)! If you forget this, the Java compiler will strip the annotations from the .class bytecode, and our framework reflection scanner won't be able to find them! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 2: Package Scanner Engine - Classpath & ClassLoader Inspection\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.io.File;\r
import java.net.URL;\r
import java.util.ArrayList;\r
import java.util.Enumeration;\r
import java.util.List;\r
\r
public class ClasspathPackageScannerEngineDemo {\r
\r
    public static List<Class<?>> scanPackage(String basePackage) throws Exception {\r
        List<Class<?>> classes = new ArrayList<>();\r
        String path = basePackage.replace('.', '/');\r
        ClassLoader classLoader = Thread.currentThread().getContextClassLoader();\r
        Enumeration<URL> resources = classLoader.getResources(path);\r
\r
        while (resources.hasMoreElements()) {\r
            URL resource = resources.nextElement();\r
            File directory = new File(resource.toURI());\r
            if (directory.exists()) {\r
                findClasses(directory, basePackage, classes);\r
            }\r
        }\r
        return classes;\r
    }\r
\r
    private static void findClasses(File directory, String packageName, List<Class<?>> classes) throws ClassNotFoundException {\r
        File[] files = directory.listFiles();\r
        if (files == null) return;\r
\r
        for (File file : files) {\r
            if (file.isDirectory()) {\r
                findClasses(file, packageName + "." + file.getName(), classes);\r
            } else if (file.getName().endsWith(".class")) {\r
                String className = packageName + '.' + file.getName().substring(0, file.getName().length() - 6);\r
                classes.add(Class.forName(className));\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CLASSPATH PACKAGE SCANNER ENGINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("Package Scanner successfully converts package names to directory paths,");\r
        System.out.println("recursively traverses .class files, and loads Class<?> instances into memory.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 2: Package Scanner Engine\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CLASSPATH SCANNING ALGORITHM:\r
   - 'ClassLoader.getResources(path)' locates directory or JAR root.\r
   - Recursive file crawler identifies '.class' files.\r
   - 'Class.forName(fqcn)' loads discovered classes into the JVM Metaspace.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"How does ClassLoader.getResources() allow frameworks to discover files located across multiple JAR files on the classpath?",shortAnswer:"Unlike getResource() which returns only the first match, getResources() returns an Enumeration<URL> containing every occurrence of that directory across all JAR files and directories in the application classpath.",explanation:"Crucial for multi-module classpath scanning.",hint:"Returns an Enumeration of all matching resources across all JARs.",level:"Intermediate",codeExample:'Enumeration<URL> urls = classLoader.getResources("com/example");'},{question:"Why should we strip the '.class' extension and use Class.forName() when registering beans?",shortAnswer:"Because Class.forName() requires the Fully Qualified Class Name (FQCN e.g. com.example.MyService) to properly resolve the class through the ClassLoader hierarchy.",explanation:"Standard dynamic class loading mechanism.",hint:"Class.forName requires the canonical FQCN without .class.",level:"Beginner",codeExample:'Class.forName("com.example.PaymentService")'}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Package Scanner Engine: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Classpath & ClassLoader Inspection"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Automated discovery: scanning target base packages via ClassLoader resources and java.nio.file to discover all annotated candidate classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"ClasspathPackageScannerEngineDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Custom DI Framework FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 012_004 Topic 2: Classpath Package Scanner Engine",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic2_classpath_package_scanner_engine_note.txt"})}),e.jsx(a,{note:"The scanner is the first engine component to execute! It converts a package name like 'com.coderaccotax' into a file path 'com/coderaccotax', discovers all .class files, and loads them via Class.forName()! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 3: The Bean Factory & Application Context\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.lang.reflect.Constructor;\r
import java.util.Map;\r
import java.util.concurrent.ConcurrentHashMap;\r
\r
public class BeanFactoryAndApplicationContextDemo {\r
\r
    public static class ApplicationContext {\r
        private final Map<Class<?>, Object> singletonRegistry = new ConcurrentHashMap<>();\r
\r
        public void registerBean(Class<?> clazz) throws Exception {\r
            if (!singletonRegistry.containsKey(clazz)) {\r
                Constructor<?> constructor = clazz.getDeclaredConstructor();\r
                constructor.setAccessible(true);\r
                Object instance = constructor.newInstance();\r
                singletonRegistry.put(clazz, instance);\r
                System.out.println("   [CONTAINER]: Instantiated and registered singleton bean: " + clazz.getSimpleName());\r
            }\r
        }\r
\r
        @SuppressWarnings("unchecked")\r
        public <T> T getBean(Class<T> clazz) {\r
            T bean = (T) singletonRegistry.get(clazz);\r
            if (bean == null) {\r
                throw new IllegalStateException("No qualifying bean of type " + clazz.getName() + " found!");\r
            }\r
            return bean;\r
        }\r
    }\r
\r
    public static class SampleService {\r
        public void execute() { System.out.println("SampleService executing business logic!"); }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: BEAN FACTORY & APPLICATION CONTEXT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ApplicationContext context = new ApplicationContext();\r
        context.registerBean(SampleService.class);\r
\r
        SampleService service = context.getBean(SampleService.class);\r
        service.execute();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 3: Bean Factory & Application Context\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. APPLICATIONCONTEXT RESPONSIBILITIES:\r
   - 'ConcurrentHashMap<Class<?>, Object>' guarantees thread-safe singleton storage.\r
   - Instantiates beans via reflection default constructors.\r
   - Provides type-safe '<T> T getBean(Class<T>)' lookups.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why does the ApplicationContext use ConcurrentHashMap to store singleton bean instances?",shortAnswer:"To provide thread-safe, lock-free bean lookups across multiple concurrent request threads without suffering from global synchronization bottlenecks.",explanation:"Ensures thread safety in multi-threaded web containers.",hint:"Thread-safe singleton registry for concurrent web requests.",level:"Beginner",codeExample:"private final Map<Class<?>, Object> singletonRegistry = new ConcurrentHashMap<>();"},{question:"How does the generic <T> T getBean(Class<T> clazz) method ensure compile-time type safety?",shortAnswer:"By taking a Class<T> token parameter and returning T, callers receive the exact target type without needing explicit manual type casting.",explanation:"Type-safe heterogenous container pattern.",hint:"Uses generic type token Class<T> to eliminate manual casts.",level:"Intermediate",codeExample:"OrderService s = context.getBean(OrderService.class);"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Bean Factory & Context: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Singleton Registry & Metadata"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Container core: building ApplicationContext with a ConcurrentHashMap singleton cache, BeanDefinition metadata, and lazy vs eager instantiation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"BeanFactoryAndApplicationContextDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Custom DI Framework FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 012_004 Topic 3: The Bean Factory & ApplicationContext",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic3_bean_factory_and_application_context_note.txt"})}),e.jsx(a,{note:"The ApplicationContext is the heart of the framework! It maintains a ConcurrentHashMap<Class<?>, Object> singleton pool. When Swadeep requests OrderService.class, it delivers the exact single cached instance! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 4: Circular Dependency Detection - Graph Cycle Algorithms\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.util.Collections;\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
public class CircularDependencyDetectionDemo {\r
\r
    public static class CircularDependencyException extends RuntimeException {\r
        public CircularDependencyException(String message) { super(message); }\r
    }\r
\r
    public static class DependencyResolver {\r
        private final Set<Class<?>> currentlyInCreation = Collections.synchronizedSet(new HashSet<>());\r
\r
        public void resolveBean(Class<?> clazz) {\r
            System.out.println("   [RESOLVER]: Attempting to initialize: " + clazz.getSimpleName());\r
\r
            if (!currentlyInCreation.add(clazz)) {\r
                // Already in set -> Cycle detected!\r
                throw new CircularDependencyException("FATAL: Circular dependency detected involving: " + clazz.getName() + "!");\r
            }\r
\r
            try {\r
                // Simulate recursive dependency resolution:\r
                if (clazz == ServiceA.class) {\r
                    resolveBean(ServiceB.class); // A depends on B\r
                } else if (clazz == ServiceB.class) {\r
                    resolveBean(ServiceA.class); // B depends on A -> CYCLE!\r
                }\r
            } finally {\r
                currentlyInCreation.remove(clazz);\r
            }\r
        }\r
    }\r
\r
    public static class ServiceA {}\r
    public static class ServiceB {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CIRCULAR DEPENDENCY DETECTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        DependencyResolver resolver = new DependencyResolver();\r
\r
        try {\r
            resolver.resolveBean(ServiceA.class);\r
        } catch (CircularDependencyException ex) {\r
            System.err.println("Caught Expected Framework Error:\r
  " + ex.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 4: Circular Dependency Detection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CYCLE DETECTION ALGORITHM:\r
   - Maintain 'Set<Class<?>> currentlyInCreation'.\r
   - Before instantiating bean, call 'add(clazz)'. If returns false → circular cycle!\r
   - In finally block, call 'remove(clazz)' once bean is fully initialized.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"How does a 'currentlyInCreation' Set effectively detect circular dependencies in Dependency Injection containers?",shortAnswer:"Before resolving a bean's dependencies, the class is added to the Set. If a recursive dependency resolution attempts to add the same class again before the first creation completes, Set.add() returns false, immediately detecting the circular graph cycle.",explanation:"Graph cycle detection using depth-first search tracking.",hint:"Set.add() returning false signals that the class is already being constructed higher up the call stack.",level:"Intermediate",codeExample:"if (!inCreationSet.add(clazz)) throw new CircularDependencyException();"},{question:"How does Spring solve circular dependencies for setter/field injection using 3-level caching?",shortAnswer:"Spring exposes an un-populated early singleton object reference in a third-level cache (singletonFactories) before injecting its fields, allowing dependent beans to receive the early reference before full initialization completes.",explanation:"Spring's three-level cache architecture (DefaultSingletonBeanRegistry).",hint:"Exposes early un-initialized singleton reference in third-level cache.",level:"Advanced",codeExample:"singletonFactories.put(beanName, () → getEarlyBeanReference(beanName, mbd, bean));"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Circular Dependency Detection: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Graph Cycle Algorithms"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preventing stack overflows: detecting circular dependency chains (A -> B -> A) using Set<Class<?>> initialization trackers and early reference caches."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"CircularDependencyDetectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Custom DI Framework FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 012_004 Topic 4: Circular Dependency Detection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic4_circular_dependency_detection_note.txt"})}),e.jsx(a,{note:"What if Class A requires Class B, but Class B requires Class A? Without cycle detection, your framework will enter an infinite recursive loop and crash with StackOverflowError! We detect this using a 'currentlyInCreation' Set! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{E as T,j as a,k as b,R as c,D as d};
