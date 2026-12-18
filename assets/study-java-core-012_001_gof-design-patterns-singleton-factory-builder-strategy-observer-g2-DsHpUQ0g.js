import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 10: The Decorator Pattern - Dynamic Behavior Attachment\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class DecoratorPatternDemo {\r
\r
    // 1. Component Interface:\r
    public interface TextData {\r
        String getContent();\r
    }\r
\r
    // 2. Concrete Base Component:\r
    public static class PlainText implements TextData {\r
        private final String text;\r
        public PlainText(String text) { this.text = text; }\r
        @Override public String getContent() { return text; }\r
    }\r
\r
    // 3. Base Decorator:\r
    public static abstract class TextDecorator implements TextData {\r
        protected final TextData wrapped;\r
        public TextDecorator(TextData wrapped) { this.wrapped = wrapped; }\r
    }\r
\r
    // Concrete Decorator 1: UpperCase\r
    public static class UpperCaseDecorator extends TextDecorator {\r
        public UpperCaseDecorator(TextData wrapped) { super(wrapped); }\r
        @Override\r
        public String getContent() {\r
            return wrapped.getContent().toUpperCase();\r
        }\r
    }\r
\r
    // Concrete Decorator 2: HTML Bold Tag\r
    public static class BoldDecorator extends TextDecorator {\r
        public BoldDecorator(TextData wrapped) { super(wrapped); }\r
        @Override\r
        public String getContent() {\r
            return "<b>" + wrapped.getContent() + "</b>";\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: DECORATOR DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Stacking decorators dynamically:\r
        TextData raw = new PlainText("Welcome to Coder & AccoTax Barrackpore");\r
        TextData upper = new UpperCaseDecorator(raw);\r
        TextData boldAndUpper = new BoldDecorator(upper);\r
\r
        System.out.println("Raw Text       : " + raw.getContent());\r
        System.out.println("Upper Text     : " + upper.getContent());\r
        System.out.println("Decorated Final: " + boldAndUpper.getContent());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 10: Decorator Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Attach additional responsibilities to an object dynamically.\r
   - Provide a flexible alternative to subclassing for extending functionality.\r
\r
2. CLASSIC JDK EXAMPLE:\r
   'new BufferedReader(new FileReader("data.txt"))'\r
   'new GZIPOutputStream(new BufferedOutputStream(new FileOutputStream("out.gz")))'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why is the Decorator pattern superior to subclass inheritance when adding multiple optional features to an object?",shortAnswer:"Because subclass inheritance leads to a combinatorial explosion of subclasses (e.g. BufferedStream, EncryptedStream, CompressedStream, BufferedAndEncryptedStream, etc.), whereas the Decorator pattern allows wrapping any combination of features dynamically at runtime.",explanation:"Avoids class explosion through dynamic wrapping.",hint:"Prevents a combinatorial explosion of subclasses.",level:"Intermediate",codeExample:"new EncryptionDecorator(new CompressionDecorator(new BaseStream()));"},{question:"What is the key structural requirement for a Decorator class?",shortAnswer:"It must implement the same interface as the target component and hold a reference to an instance of that component interface.",explanation:"Preserves transparent substitutability.",hint:"Implements the component interface and wraps a component reference.",level:"Beginner",codeExample:"public abstract class Decorator implements Component { protected Component target; }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Decorator Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Dynamic Behavior Attachment"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extending functionality without inheritance: wrapping objects dynamically with buffering, encryption, compression, and logging (Java I/O streams)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"DecoratorPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 012_001 Topic 10: Decorator Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic10_decorator_pattern_note.txt"})}),e.jsx(a,{note:"The Decorator pattern is how Java I/O works! When you write new BufferedReader(new InputStreamReader(new FileInputStream(file))), you are decorating a raw byte stream with character decoding, and then decorating that with buffering! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 11: The Facade Pattern - Simplified Subsystem Entry\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class FacadePatternDemo {\r
\r
    // 1. Complex Subsystem Components:\r
    public static class StudentRegistrationSystem {\r
        public void register(String name) { System.out.println("   [SUBSYSTEM 1]: Registered " + name); }\r
    }\r
\r
    public static class FeeBillingSystem {\r
        public void processFee(String name, double amount) { System.out.println("   [SUBSYSTEM 2]: Billed ₹" + amount + " for " + name); }\r
    }\r
\r
    public static class IdCardPrinter {\r
        public void printCard(String name) { System.out.println("   [SUBSYSTEM 3]: Printed RFID ID card for " + name); }\r
    }\r
\r
    public static class NotificationService {\r
        public void sendWelcomeSms(String name) { System.out.println("   [SUBSYSTEM 4]: Sent Welcome SMS to " + name); }\r
    }\r
\r
    // 2. The Facade (Clean, One-Click Unified API):\r
    public static class AcademyEnrollmentFacade {\r
        private final StudentRegistrationSystem reg = new StudentRegistrationSystem();\r
        private final FeeBillingSystem billing = new FeeBillingSystem();\r
        private final IdCardPrinter idCard = new IdCardPrinter();\r
        private final NotificationService notify = new NotificationService();\r
\r
        public void enrollNewStudent(String studentName, double courseFee) {\r
            System.out.println(">>> [FACADE]: Starting Automated 4-Step Student Onboarding...");\r
            reg.register(studentName);\r
            billing.processFee(studentName, courseFee);\r
            idCard.printCard(studentName);\r
            notify.sendWelcomeSms(studentName);\r
            System.out.println(">>> [FACADE]: Student " + studentName + " enrolled successfully! ✅\r
");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: FACADE DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyEnrollmentFacade enrollment = new AcademyEnrollmentFacade();\r
        enrollment.enrollNewStudent("Swadeep Paul", 5000.0);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 11: Facade Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Provide a unified interface to a set of interfaces in a subsystem.\r
   - Defines a higher-level interface that makes the subsystem easier to use.\r
\r
2. ADAPTER VS FACADE:\r
   - Adapter : Converts one incompatible interface to match another expected interface.\r
   - Facade  : Simplifies a large collection of multiple subsystem interfaces into a single entry point.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"How does the Facade pattern differ from the Adapter pattern?",shortAnswer:"An Adapter converts an existing incompatible interface into a specific target interface so two systems can communicate. A Facade defines a new, simplified high-level interface that aggregates and hides the complexity of multiple subsystem classes.",explanation:"Interface translation vs subsystem simplification.",hint:"Adapter translates interfaces; Facade simplifies multiple subsystem APIs.",level:"Intermediate",codeExample:"Facade: unified simple API over complex subsystem."},{question:"Does the Facade pattern prevent clients from accessing low-level subsystem classes directly if needed?",shortAnswer:"No, a Facade provides a convenient simplified view, but does not encapsulate or hide subsystem classes behind an impenetrable wall; power users can still access individual subsystem classes directly.",explanation:"Provides convenience without restricting granular access.",hint:"Does not restrict direct access to subsystem components.",level:"Intermediate",codeExample:"Facade provides a default high-level path without blocking lower layers."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Facade Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Simplified Subsystem Entry"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Taming subsystem complexity: providing a clean, high-level interface to hide complex subsystems, multi-step workflows, and micro-libraries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"FacadePatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_001 Topic 11: Facade Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic11_facade_pattern_note.txt"})}),e.jsx(a,{note:"The Facade pattern is like the reception desk of our academy! A student doesn't need to visit the accountant, the server admin, the classroom scheduler, and the librarian separately. The receptionist handles all 4 subsystems through one simple window! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 12: The Proxy Pattern - Virtual, Protection & Dynamic AOP\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class ProxyPatternDemo {\r
\r
    // 1. Subject Interface:\r
    public interface DatabaseServer {\r
        void executeQuery(String userRole, String sql);\r
    }\r
\r
    // 2. Real Subject (Heavy / Sensitive):\r
    public static class RealDatabaseServer implements DatabaseServer {\r
        public RealDatabaseServer() {\r
            System.out.println("   [REAL DB]: Initialized heavy database engine and connection pool.");\r
        }\r
\r
        @Override\r
        public void executeQuery(String role, String sql) {\r
            System.out.println("   [REAL DB EXEC]: Running '" + sql + "' for role: " + role);\r
        }\r
    }\r
\r
    // 3. Protection & Virtual Proxy:\r
    public static class DatabaseServerProxy implements DatabaseServer {\r
        private RealDatabaseServer realServer; // Lazy Virtual Proxy reference!\r
\r
        @Override\r
        public void executeQuery(String userRole, String sql) {\r
            // Protection Proxy check:\r
            if (sql.toUpperCase().startsWith("DROP") && !"ADMIN".equalsIgnoreCase(userRole)) {\r
                System.err.println("   [SECURITY PROXY]: ACCESS DENIED! Only ADMINs can execute DROP queries! 🛡️");\r
                return;\r
            }\r
\r
            // Virtual Proxy lazy loading:\r
            if (realServer == null) {\r
                System.out.println("   [VIRTUAL PROXY]: First query received -> Instantiating RealDatabaseServer on demand...");\r
                realServer = new RealDatabaseServer();\r
            }\r
\r
            realServer.executeQuery(userRole, sql);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: PROXY DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        DatabaseServer proxy = new DatabaseServerProxy();\r
\r
        System.out.println("1. Student attempting unauthorized DROP:");\r
        proxy.executeQuery("STUDENT", "DROP TABLE exams");\r
\r
        System.out.println("\r
2. Teacher executing SELECT (triggers lazy initialization):");\r
        proxy.executeQuery("TEACHER", "SELECT * FROM students");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 12: Proxy Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Provide a surrogate or placeholder for another object to control access to it.\r
\r
2. COMMON PROXY TYPES:\r
   - Virtual Proxy   : Lazy initialization of expensive resources.\r
   - Protection Proxy: Role-based authorization & permission validation.\r
   - Remote Proxy    : RMI / gRPC network stub representation.\r
   - Dynamic Proxy   : Spring AOP transactions ('@Transactional') and caching.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What is the primary role of a Virtual Proxy?",shortAnswer:"To defer the instantiation and resource allocation of a heavy or expensive object until the exact moment one of its methods is first invoked (lazy initialization).",explanation:"Core mechanism used by Hibernate lazy-loading entities.",hint:"Defers object creation until it is actually needed.",level:"Beginner",codeExample:"if (realSubject == null) realSubject = new ExpensiveSubject();"},{question:"How does Spring Framework use Dynamic Proxies to implement declarative transactions (@Transactional)?",shortAnswer:"Spring generates a dynamic proxy wrapping the target service bean. When a transactional method is called, the proxy opens a database transaction, invokes the real service method, and commits or rolls back based on exceptions.",explanation:"Aspect-Oriented Programming (AOP) mechanism in Spring.",hint:"Wraps target beans to intercept method calls for transaction begin/commit/rollback.",level:"Intermediate",codeExample:"Proxy intercepts method → begins tx → delegates → commits tx."}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Proxy Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Virtual, Protection & Dynamic AOP"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Access interception: controlling object access using lazy virtual proxies, role-based protection proxies, and JDK Dynamic Proxies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ProxyPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 012_001 Topic 12: Proxy Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic12_proxy_pattern_note.txt"})}),e.jsx(a,{note:"The Proxy pattern acts as a bodyguard! A Virtual Proxy delays creating heavy objects until they are actually used (Lazy Loading in Hibernate); a Protection Proxy checks if the user has ADMIN privileges before delegating! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 13: Behavioral Patterns Overview - Algorithms & Interaction\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class BehavioralPatternsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: BEHAVIORAL PATTERNS OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CORE BEHAVIORAL PATTERNS AT A GLANCE:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  PATTERN           INTENT & PRIMARY USE CASE");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  1. Strategy       Encapsulate interchangeable algorithms inside interchangeable strategy objects.");\r
        System.out.println("  2. Observer       One-to-many publish/subscribe notification mechanism (event listeners).");\r
        System.out.println("  3. Command        Encapsulate a request as an object, enabling undo/redo queues and logging.");\r
        System.out.println("  4. Chain of Resp. Pass requests along a chain of handlers until one handles it.");\r
        System.out.println("  5. Template Meth. Define algorithm skeleton in superclass, letting subclasses override steps.");\r
        System.out.println("  6. State          Allow an object to alter its behavior when its internal state changes.");\r
        System.out.println("  7. Iterator       Sequentially access elements of an aggregate without exposing underlying representation.");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 13: Behavioral Patterns Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE BEHAVIORAL PATTERNS:\r
   - Patterns that identify common communication patterns between objects and realize them.\r
\r
2. MODERN JAVA EVOLUTION:\r
   - Many behavioral patterns (Strategy, Command, Observer) have been vastly simplified\r
     using Java 8 Lambdas, Functional Interfaces, and CompletableFutures!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What is the primary focus of Behavioral design patterns?",shortAnswer:"Behavioral patterns focus on algorithms, the assignment of responsibilities among objects, and the patterns of communication between collaborating classes.",explanation:"Managing runtime interaction protocols.",hint:"Algorithms, responsibility assignment, and communication flows between objects.",level:"Beginner",codeExample:"Strategy, Observer, Command, Chain of Responsibility, Template Method."},{question:"How did Java 8 Functional Interfaces simplify classic Behavioral design patterns?",shortAnswer:"They eliminated the need for boilerplate single-method abstract classes and anonymous inner classes; patterns like Strategy and Command can now be written inline using concise lambda expressions and method references.",explanation:"Modern functional Java replaces verbose GoF boilerplate.",hint:"Replaces verbose inner classes with concise lambdas and method references.",level:"Intermediate",codeExample:"Comparator.comparing(Student::score); // Inline Strategy Pattern"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Behavioral Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Algorithms & Interaction"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Assigning responsibilities: understanding how behavioral patterns manage communication flow, distributed state, and algorithm execution between objects."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"BehavioralPatternsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 012_001 Topic 13: Behavioral Patterns Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic13_behavioral_patterns_overview_note.txt"})}),e.jsx(a,{note:"Behavioral patterns are all about dynamic conversations! How does a Button tell 10 Listeners it was clicked? How do you switch sorting algorithms on the fly? How do you implement Undo/Redo? Behavioral patterns solve all of these! — Sukanta Hui"})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 14: The Strategy Pattern - Interchangeable Algorithms\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
import java.util.function.DoubleUnaryOperator;\r
\r
public class StrategyPatternDemo {\r
\r
    // 1. Classic Strategy Interface (SAM / Functional Interface):\r
    @FunctionalInterface\r
    public interface DiscountStrategy {\r
        double applyDiscount(double rawAmount);\r
    }\r
\r
    // 2. Context Class:\r
    public static class FeeCalculatorContext {\r
        private DiscountStrategy strategy;\r
\r
        public FeeCalculatorContext(DiscountStrategy initialStrategy) {\r
            this.strategy = initialStrategy;\r
        }\r
\r
        public void setStrategy(DiscountStrategy newStrategy) {\r
            this.strategy = newStrategy; // Swap algorithm at runtime!\r
        }\r
\r
        public double calculateFinalFee(double rawFee) {\r
            return strategy.applyDiscount(rawFee);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: STRATEGY PATTERN & JAVA 8 LAMBDAS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double baseFee = 6000.0;\r
        FeeCalculatorContext context = new FeeCalculatorContext(raw -> raw); // No discount\r
\r
        System.out.println("1. Standard Fee   : ₹" + context.calculateFinalFee(baseFee));\r
\r
        // Swap to Early Bird 20% Discount Strategy:\r
        context.setStrategy(raw -> raw * 0.80);\r
        System.out.println("2. Early Bird 20% : ₹" + context.calculateFinalFee(baseFee));\r
\r
        // Swap to Merit Scholarship 50% Discount Strategy:\r
        context.setStrategy(raw -> raw * 0.50);\r
        System.out.println("3. Merit 50% Disc : ₹" + context.calculateFinalFee(baseFee));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 14: Strategy Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Define a family of algorithms, encapsulate each one, and make them interchangeable.\r
   - Strategy lets the algorithm vary independently from clients that use it.\r
\r
2. MODERN JAVA 8 INTEGRATION:\r
   - 'java.util.Comparator' is the prime example of the Strategy pattern in Java!\r
   - Lambdas allow passing strategies as first-class parameters.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"How does the Strategy pattern eliminate massive if-else or switch-case conditional ladders?",shortAnswer:"By encapsulating each branch of the conditional logic into an independent strategy object implementing a common interface, allowing the client to execute the appropriate algorithm polymorphically without branching statements.",explanation:"Adheres to the Open-Closed Principle.",hint:"Encapsulates branching algorithm variants into polymorphic strategy objects.",level:"Beginner",codeExample:"context.setStrategy(new HighDiscountStrategy());"},{question:"What is the standard example of the Strategy pattern built directly into the Java Standard Library?",shortAnswer:"java.util.Comparator<T> passed to Collections.sort() or Stream.sorted().",explanation:"Allows passing custom comparison algorithms dynamically.",hint:"java.util.Comparator interface.",level:"Beginner",codeExample:"list.sort((a, b) → Double.compare(a.score(), b.score()));"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Strategy Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Interchangeable Algorithms"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Algorithm abstraction: swapping payment calculations, sorting strategies, and compression algorithms dynamically using Java 8 Lambdas and Functions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"StrategyPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:w,title:"Module 012_001 Topic 14: Strategy Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic14_strategy_pattern_note.txt"})}),e.jsx(a,{note:"In Java 8+, the Strategy pattern became effortless! Instead of creating 5 separate strategy classes, any Functional Interface (like Function<Double, Double> or Comparator<T>) is instantly a Strategy! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{C as T,E as a,N as b,F as c,R as d};
