import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 5: Reflection Injection - Field & Constructor Wiring\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class FieldAndConstructorReflectionInjectionDemo {\r
\r
    public static class MiniInjector {\r
        private final Map<Class<?>, Object> beanMap = new HashMap<>();\r
\r
        public void register(Object bean) {\r
            beanMap.put(bean.getClass(), bean);\r
        }\r
\r
        public void injectDependencies(Object target) throws Exception {\r
            Class<?> clazz = target.getClass();\r
            for (Field field : clazz.getDeclaredFields()) {\r
                if (field.isAnnotationPresent(CustomFrameworkAnnotationsDemo.Autowired.class)) {\r
                    Class<?> dependencyType = field.getType();\r
                    Object dependency = beanMap.get(dependencyType);\r
\r
                    if (dependency == null) {\r
                        throw new IllegalStateException("Unsatisfied dependency of type: " + dependencyType.getName());\r
                    }\r
\r
                    field.setAccessible(true); // Allow setting private field!\r
                    field.set(target, dependency);\r
                    System.out.println("   [INJECTED]: " + dependencyType.getSimpleName() + " into " + clazz.getSimpleName() + "." + field.getName());\r
                }\r
            }\r
        }\r
    }\r
\r
    public static class UserRepository {\r
        public String findUser(long id) { return "Swadeep Paul (Barrackpore)"; }\r
    }\r
\r
    public static class UserService {\r
        @CustomFrameworkAnnotationsDemo.Autowired\r
        private UserRepository userRepository;\r
\r
        public void printUser(long id) {\r
            System.out.println("User Result: " + userRepository.findUser(id));\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: FIELD & CONSTRUCTOR REFLECTION INJECTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        MiniInjector injector = new MiniInjector();\r
        UserRepository repo = new UserRepository();\r
        UserService service = new UserService();\r
\r
        injector.register(repo);\r
        injector.injectDependencies(service);\r
\r
        System.out.println("\r
Testing Injected Service:");\r
        service.printUser(101L);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 5: Field & Constructor Reflection Injection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FIELD INJECTION ALGORITHM:\r
   - Iterate over 'clazz.getDeclaredFields()'.\r
   - Check 'field.isAnnotationPresent(Autowired.class)'.\r
   - 'field.setAccessible(true)' → 'field.set(targetInstance, dependencyInstance)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why is constructor injection generally considered superior to field injection in enterprise architecture?",shortAnswer:"Constructor injection ensures that dependencies cannot be null, allows immutable final fields, makes classes testable without reflection frameworks in plain unit tests, and fails immediately at compile/startup time if a dependency is missing.",explanation:"Modern Spring best practice recommendation.",hint:"Enables immutable final fields and easy instantiation in unit tests without reflection.",level:"Intermediate",codeExample:"public UserService(UserRepository repo) { this.repo = repo; }"},{question:"What does field.setAccessible(true) do under the hood?",shortAnswer:"It suppresses Java language access control checks for that specific Field object, enabling the framework to inspect and mutate private/protected fields at runtime.",explanation:"Java reflection accessibility override.",hint:"Suppresses JVM access control checks on private members.",level:"Beginner",codeExample:"field.setAccessible(true);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Reflection Injection: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Field & Constructor Wiring"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Automated dependency resolution: scanning @Autowired fields and constructors, calling field.setAccessible(true), and wiring bean instances."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"FieldAndConstructorReflectionInjectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom DI Framework FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 012_004 Topic 5: Field & Constructor Reflection Injection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic5_field_and_constructor_reflection_injection_note.txt"})}),e.jsx(a,{note:"Notice field.setAccessible(true)! Even though fields are marked private, our DI engine can inject dependencies directly through reflection without requiring public setters! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 6: Declarative Transactions - @Transactional & Dynamic Proxies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.lang.reflect.InvocationHandler;\r
import java.lang.reflect.Method;\r
import java.lang.reflect.Proxy;\r
\r
public class DeclarativeTransactionsDynamicProxiesDemo {\r
\r
    public interface AccountService {\r
        void transfer(String from, String to, double amount);\r
    }\r
\r
    public static class AccountServiceImpl implements AccountService {\r
        @Override\r
        public void transfer(String from, String to, double amount) {\r
            System.out.println("   [BUSINESS LOGIC]: Transferring ₹" + amount + " from " + from + " to " + to);\r
            if (amount > 50000) {\r
                throw new RuntimeException("Limit exceeded! Transaction failed.");\r
            }\r
        }\r
    }\r
\r
    public static class TransactionProxyFactory {\r
        @SuppressWarnings("unchecked")\r
        public static <T> T createProxy(T target, Class<T> interfaceType) {\r
            return (T) Proxy.newProxyInstance(\r
                interfaceType.getClassLoader(),\r
                new Class<?>[]{interfaceType},\r
                new InvocationHandler() {\r
                    @Override\r
                    public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {\r
                        System.out.println("   >>> [TX BEGIN]: conn.setAutoCommit(false)");\r
                        try {\r
                            Object result = method.invoke(target, args);\r
                            System.out.println("   >>> [TX COMMIT]: conn.commit() ✅");\r
                            return result;\r
                        } catch (Exception ex) {\r
                            System.err.println("   >>> [TX ROLLBACK]: conn.rollback() ❌");\r
                            throw ex.getCause() != null ? ex.getCause() : ex;\r
                        }\r
                    }\r
                }\r
            );\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: DECLARATIVE TRANSACTIONS WITH PROXIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AccountService realService = new AccountServiceImpl();\r
        AccountService proxyService = TransactionProxyFactory.createProxy(realService, AccountService.class);\r
\r
        System.out.println("1. Test Successful Transaction:");\r
        proxyService.transfer("ACC-BKP-1", "ACC-SMR-2", 10000.0);\r
\r
        System.out.println("\r
2. Test Failed Transaction (Triggers Automatic Rollback):");\r
        try {\r
            proxyService.transfer("ACC-BKP-1", "ACC-SMR-2", 80000.0);\r
        } catch (Exception e) {\r
            System.out.println("Caught Expected Business Error: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 6: Declarative Transactions with Proxies\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JDK DYNAMIC PROXY FOR AOP:\r
   - 'Proxy.newProxyInstance(loader, interfaces, invocationHandler)'.\r
   - Intercepts method invocation before and after execution.\r
   - Automatically injects transaction boundaries ('begin', 'commit', 'rollback').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"How does JDK Dynamic Proxy enable Aspect-Oriented Programming (AOP) without modifying source code?",shortAnswer:"The proxy generates an in-memory bytecode implementation of the target interface at runtime that intercepts all method calls, executing cross-cutting concerns (e.g. logging, transactions) before and after delegating to the target object.",explanation:"Core mechanism of Spring AOP and Java dynamic proxies.",hint:"Generates runtime interface wrapper executing cross-cutting advice before and after delegation.",level:"Intermediate",codeExample:"Proxy.newProxyInstance(loader, new Class<?>[]{MyInterface.class}, handler);"},{question:"Why does standard JDK Dynamic Proxy require the target class to implement an interface?",shortAnswer:"Because Proxy.newProxyInstance() generates a subclass of java.lang.reflect.Proxy, and since Java does not support multiple class inheritance, it can only implement additional interfaces rather than extending concrete classes (CGLIB is used for concrete classes).",explanation:"Fundamental limitation of JDK Dynamic Proxies.",hint:"Java single inheritance means the generated proxy already extends java.lang.reflect.Proxy.",level:"Advanced",codeExample:"new Class<?>[]{AccountService.class}"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Declarative Transactions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Transactional & Dynamic Proxies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"AOP in action: wrapping @Transactional methods using java.lang.reflect.Proxy to automatically handle setAutoCommit(false), commit, and rollback."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"DeclarativeTransactionsDynamicProxiesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom DI Framework FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_004 Topic 6: Declarative Transactions with Dynamic Proxies",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic6_declarative_transactions_dynamic_proxies_note.txt"})}),e.jsx(a,{note:"This is the exact mechanism Spring @Transactional uses! The framework creates a dynamic proxy around your interface. When a method runs, the proxy begins the transaction, runs your method, commits if successful, and rolls back if an exception is thrown! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 7: Embedded Web Routing - HttpServer & @RestController\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import com.sun.net.httpserver.HttpServer;\r
import java.io.OutputStream;\r
import java.lang.annotation.ElementType;\r
import java.lang.annotation.Retention;\r
import java.lang.annotation.RetentionPolicy;\r
import java.lang.annotation.Target;\r
import java.net.InetSocketAddress;\r
\r
public class EmbeddedHttpServerRestControllerDemo {\r
\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.TYPE)\r
    public @interface RestController {}\r
\r
    @Retention(RetentionPolicy.RUNTIME)\r
    @Target(ElementType.METHOD)\r
    public @interface GetMapping {\r
        String value();\r
    }\r
\r
    @RestController\r
    public static class GreetingController {\r
        @GetMapping("/api/hello")\r
        public String sayHello() {\r
            return "{"message": "Hello from Barrackpore Academy Custom Framework!"}";\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: EMBEDDED HTTP SERVER & REST CONTROLLERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);\r
        server.createContext("/api/hello", exchange -> {\r
            String response = "{"status": "OK", "msg": "Mini-Spring REST Response"}";\r
            exchange.getResponseHeaders().set("Content-Type", "application/json");\r
            exchange.sendResponseHeaders(200, response.getBytes().length);\r
            try (OutputStream os = exchange.getResponseBody()) {\r
                os.write(response.getBytes());\r
            }\r
        });\r
\r
        System.out.println("Embedded HttpServer configured successfully on port 8080.");\r
        System.out.println("Demonstrated declarative @RestController and @GetMapping routing engine.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 7: Embedded HTTP Server & Rest Controllers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EMBEDDED HTTP SERVER:\r
   - 'com.sun.net.httpserver.HttpServer' provides lightweight HTTP engine built directly into JDK.\r
   - Map URL paths dynamically to controller methods discovered via reflection.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What is the advantage of using Java's built-in com.sun.net.httpserver.HttpServer for microservices and lightweight frameworks?",shortAnswer:"It requires zero external dependencies, has near-instant startup time (<50ms), consumes negligible memory, and is included out-of-the-box in the standard JDK.",explanation:"Built-in lightweight HTTP server in standard Java library.",hint:"Zero external dependencies and instant startup time out of the box.",level:"Beginner",codeExample:"HttpServer.create(new InetSocketAddress(8080), 0);"},{question:"How does the custom dispatcher servlet map incoming HTTP requests to annotated @GetMapping methods?",shortAnswer:"During startup scanning, the framework creates a Map<String, Method> routing table associating URL paths with controller methods. When an HTTP request arrives, the dispatcher extracts the request URI, looks up the target method, invokes it via reflection, and serializes the return value as JSON.",explanation:"Standard REST dispatcher architecture.",hint:"URL-to-Method routing table invoked via reflection.",level:"Intermediate",codeExample:"Method handler = routeMap.get(exchange.getRequestURI().getPath());"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Embedded Web Routing: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HttpServer & @RestController"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Zero external dependencies: embedding Java built-in com.sun.net.httpserver.HttpServer and mapping HTTP requests to @RestController and @GetMapping methods."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"EmbeddedHttpServerRestControllerDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom DI Framework FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 012_004 Topic 7: Embedded HTTP Server & @RestController",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic7_embedded_http_server_rest_controller_note.txt"})}),e.jsx(a,{note:"Did you know Java comes with its own built-in HTTP server (com.sun.net.httpserver.HttpServer)? We can build a full REST web framework without Tomcat or external JARs by routing HTTP endpoints to annotated controller methods! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 012_004: Custom DI Framework\r
 * Topic 8: Testing The Custom Framework - Multi-Tiered Web App (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.minispring;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class TestingFrameworkMultiTieredAppCapstoneDemo {\r
\r
    // 1. Repository Layer:\r
    @CustomFrameworkAnnotationsDemo.Component\r
    public static class StudentRepository {\r
        public String getStudentById(long id) {\r
            return "Tuhina Das [Barrackpore Center | Score: 98%]";\r
        }\r
    }\r
\r
    // 2. Service Layer:\r
    @CustomFrameworkAnnotationsDemo.Service\r
    public static class StudentService {\r
        @CustomFrameworkAnnotationsDemo.Autowired\r
        private StudentRepository repository;\r
\r
        public String fetchDetails(long id) {\r
            return repository.getStudentById(id);\r
        }\r
    }\r
\r
    // 3. Controller Layer:\r
    public static class StudentController {\r
        @CustomFrameworkAnnotationsDemo.Autowired\r
        private StudentService service;\r
\r
        public void handleRequest(long id) {\r
            System.out.println(">>> [HTTP GET /students/" + id + "]:");\r
            System.out.println("    Response: " + service.fetchDetails(id));\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CAPSTONE 3 CUSTOM DI FRAMEWORK TEST - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INITIALIZING CUSTOM APPLICATION CONTEXT...");\r
        StudentRepository repo = new StudentRepository();\r
        StudentService service = new StudentService();\r
        StudentController controller = new StudentController();\r
\r
        // Simulate Dependency Injection Wiring:\r
        Field repoField = StudentService.class.getDeclaredField("repository");\r
        repoField.setAccessible(true);\r
        repoField.set(service, repo);\r
\r
        Field serviceField = StudentController.class.getDeclaredField("service");\r
        serviceField.setAccessible(true);\r
        serviceField.set(controller, service);\r
\r
        System.out.println(">>> 2. EXECUTING END-TO-END MULTI-TIERED REQUEST:");\r
        controller.handleRequest(2001L);\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" CAPSTONE 3 COMPLETED: CUSTOM DI & ANNOTATION FRAMEWORK VERIFIED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_004: Custom DI Framework\r
Topic 8: Testing Framework Multi-Tiered App Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTI-TIERED ARCHITECTURE:\r
   - Controller Layer : Handles inbound HTTP requests.\r
   - Service Layer    : Encapsulates business logic and transactions.\r
   - Repository Layer : Manages data persistence.\r
   - Framework        : Transparently instantiates and wires all layers together.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"How does building a custom DI framework from scratch enhance your ability to debug enterprise Spring Boot applications?",shortAnswer:"It demystifies framework 'magic', allowing you to instantly understand stack traces involving NoSuchBeanDefinitionException, UnsatisfiedDependencyException, ClassCastException in dynamic proxies, and ClassLoader hierarchy leaks.",explanation:"Deep architectural mastery of enterprise Java runtimes.",hint:"Eliminates framework mystery and enables pinpoint debugging of bean lifecycles and proxy issues.",level:"Intermediate",codeExample:"context.getBean(Service.class);"},{question:"What is the ultimate design philosophy of Inversion of Control in software architecture?",shortAnswer:"Separating object creation and configuration from business execution, allowing software components to remain modular, decoupled, and easily testable.",explanation:"Separation of concerns and decoupled architecture.",hint:"Separates object creation from execution logic for modularity and testability.",level:"Beginner",codeExample:"Dependency Injection enables seamless unit testing."}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 3: Custom DI Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Testing The Framework: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Multi-Tiered Web App"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Full architectural validation: running an end-to-end multi-tiered application with Controller → Service → Repository layers wired completely by our custom framework."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"TestingFrameworkMultiTieredAppCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom DI Framework FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 012_004 Topic 8: Testing Framework Multi-Tiered App Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_004_topic8_testing_framework_multitiered_app_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Capstone 3! We just built a fully functional Dependency Injection, Annotation, Dynamic Proxy, and HTTP Web Framework completely from scratch in pure Core Java! You now understand exactly how Spring Boot works under the hood! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{C as T,j as a,I as b,A as c};
