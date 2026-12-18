import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 10: Java 9 Evolution: 'private' & 'private static' Methods in Interfaces\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class PrivateInterfaceMethodsDemo {\r
\r
    public interface DatabaseAuditor {\r
\r
        default void auditInsert(String table) {\r
            logInternal("INSERT", table); // Reusing private helper\r
        }\r
\r
        default void auditUpdate(String table) {\r
            logInternal("UPDATE", table); // Reusing private helper\r
        }\r
\r
        // JAVA 9 PRIVATE METHOD: Encapsulates shared helper logic for default methods!\r
        private void logInternal(String action, String table) {\r
            System.out.printf("  [INTERNAL PRIVATE AUDIT] Executed %s on table '%s' @ Barrackpore DB Node\\n",\r
                    action, table);\r
        }\r
\r
        // JAVA 9 PRIVATE STATIC METHOD: Helper for static interface methods\r
        static void printSecurityNotice() {\r
            formatNoticeHeader("GDPR & DPDP ACT COMPLIANT");\r
        }\r
\r
        private static void formatNoticeHeader(String title) {\r
            System.out.println("  *** [SECURITY NOTICE] " + title + " ***");\r
        }\r
    }\r
\r
    public static class ProductionDbAuditor implements DatabaseAuditor {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: JAVA 9 PRIVATE INTERFACE METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        DatabaseAuditor auditor = new ProductionDbAuditor();\r
        auditor.auditInsert("student_records");\r
        auditor.auditUpdate("fee_receipts");\r
\r
        System.out.println();\r
        DatabaseAuditor.printSecurityNotice();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 10: Private Interface Methods (Java 9)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRIVATE INTERFACE METHODS (JAVA 9):\r
   - 'private void helper()': Shared logic for 'default' methods.\r
   - 'private static void helper()': Shared logic for 'static' methods.\r
   - Completely invisible to implementing classes and external callers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why were 'private' and 'private static' methods added to interfaces in Java 9?",shortAnswer:"To prevent code duplication across multiple default methods and static methods within the interface by encapsulating shared helper code privately without exposing internal implementation details to implementing classes or callers.",explanation:"Provides clean encapsulation and DRY (Don't Repeat Yourself) principle inside interfaces.",hint:"Encapsulates shared helper code for default and static methods without exposing it.",level:"Intermediate",codeExample:"private void helper() {} private static void staticHelper() {}"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Java 9 Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 9 Evolution: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"private"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"private static"})," Methods in Interfaces"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how Java 9 enables DRY code reuse inside interfaces: encapsulating shared boilerplate logic privately without polluting public API contracts."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PrivateInterfaceMethodsDemo.java",highlightLines:[12,16,20,26,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Private Interface Methods FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 002_008 Topic 10: Private Interface Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic10_private_methods_note.txt"})}),e.jsx(r,{note:"If multiple default methods share the same logging or validation boilerplate, put it in a private helper method inside the interface. It keeps your interface clean! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 11: Marker / Tagging Interfaces: Concept and JVM Metadata Flags\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
import java.io.Serializable;\r
\r
public class MarkerInterfacesConceptDemo {\r
\r
    // CUSTOM MARKER INTERFACE: Completely EMPTY (0 fields, 0 methods)!\r
    // Purpose: Acts as a TYPE TAG / PERMISSION BADGE for runtime reflection / JVM checks.\r
    public interface SensitiveAuditRecord {}\r
\r
    public static class PublicNotice {\r
        public String title = "Barrackpore Lab Timings";\r
    }\r
\r
    // Tagged with Marker Interface\r
    public static class ConfidentialFinancialReport implements SensitiveAuditRecord, Serializable {\r
        private static final long serialVersionUID = 1L;\r
        public double quarterlyRevenue = 4500000.0;\r
    }\r
\r
    public static void auditObjectSecurity(Object obj) {\r
        // Runtime type inspection using 'instanceof':\r
        if (obj instanceof SensitiveAuditRecord) {\r
            System.out.println("  [CONFIDENTIAL ALERT] Object is tagged with SensitiveAuditRecord! Applying AES-256 encryption.");\r
        } else {\r
            System.out.println("  [STANDARD NOTICE] Public record. No special encryption needed.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: MARKER (TAGGING) INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PublicNotice notice = new PublicNotice();\r
        ConfidentialFinancialReport report = new ConfidentialFinancialReport();\r
\r
        System.out.println(">>> 1. Auditing PublicNotice:");\r
        auditObjectSecurity(notice);\r
\r
        System.out.println("\\n>>> 2. Auditing ConfidentialFinancialReport:");\r
        auditObjectSecurity(report);\r
\r
        System.out.println("\\n>>> Classic Java Built-in Marker Interfaces:");\r
        System.out.println("  - java.lang.Cloneable       -> Authorizes Object.clone()");\r
        System.out.println("  - java.io.Serializable      -> Authorizes ObjectOutputStream serialization");\r
        System.out.println("  - java.rmi.Remote           -> Tags RMI distributed remote services");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 11: Marker / Tagging Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MARKER INTERFACE CHARACTERISTICS:\r
   - 0 methods, 0 fields.\r
   - Used as a type tag checked via 'if (obj instanceof Marker)'.\r
   - Built-in examples: Cloneable, Serializable, Remote, RandomAccess.\r
   - In modern Java, Annotations (@Tag) are often preferred for custom metadata.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is a Marker (or Tagging) Interface in Java?",shortAnswer:"An interface that contains ZERO methods and ZERO constants (completely empty). It exists purely to deliver runtime type metadata to the JVM or frameworks (e.g. 'Cloneable', 'Serializable').",explanation:"Classes implement marker interfaces to 'tag' themselves as having special permissions or capabilities.",hint:"An empty interface (0 methods) used to tag classes for JVM / framework checks.",level:"Intermediate",codeExample:"public interface Serializable { /* empty */ }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Type Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Marker / Tagging Interfaces: ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"Cloneable"})," & ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"Serializable"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover how empty marker interfaces act as runtime capability badges for the JVM and enterprise frameworks: inspecting type tags without method overhead."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MarkerInterfacesConceptDemo.java",highlightLines:[13,19,26,36,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Marker Interfaces FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_008 Topic 11: Marker Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic11_marker_interfaces_note.txt"})}),e.jsx(r,{note:"A marker interface doesn't tell a class what methods to write—it gives the class a VIP passport so the JVM knows it has permission to clone or serialize! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 12: Functional Interfaces (SAM) & the @FunctionalInterface Annotation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class FunctionalInterfaceFoundationsDemo {\r
\r
    // FUNCTIONAL INTERFACE: Contains EXACTLY ONE abstract method (Single Abstract Method - SAM)\r
    // @FunctionalInterface annotation enforces SAM rule at compile-time!\r
    @FunctionalInterface\r
    public interface PerformanceEvaluator {\r
        // The SINGLE Abstract Method:\r
        int evaluateCandidate(int problemSolved, int speedBonus);\r
\r
        // Can have any number of default or static methods:\r
        default void logEvaluation(int score) {\r
            System.out.println("  [EVALUATION RECORDED] Score: " + score + "/100");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: FUNCTIONAL INTERFACES (SAM) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Implementation via Modern Lambda Expression:\r
        PerformanceEvaluator fullStackEvaluator = (solved, bonus) -> (solved * 10) + bonus;\r
\r
        int swadeepScore = fullStackEvaluator.evaluateCandidate(8, 15);\r
        System.out.println(">>> Swadeep Paul Evaluation:");\r
        fullStackEvaluator.logEvaluation(swadeepScore);\r
\r
        System.out.println("\\n>>> Core Functional Interface Requirements:");\r
        System.out.println("  1. Exactly ONE abstract method.");\r
        System.out.println("  2. Can have multiple default and static methods.");\r
        System.out.println("  3. Serves as target type for Lambda Expressions & Method References.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 12: Functional Interfaces & SAM\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTIONAL INTERFACE CRITERIA:\r
   - Exactly ONE abstract method.\r
   - Unlimited default and static methods allowed.\r
   - Target for Lambda expressions: '(x, y) → x + y'.\r
   - @FunctionalInterface triggers compiler error if >1 abstract method exists.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What defines a Functional Interface in Java and what does '@FunctionalInterface' do?",shortAnswer:"A Functional Interface contains EXACTLY ONE abstract method (SAM). The '@FunctionalInterface' annotation is an optional compiler check ensuring no additional abstract methods are added.",explanation:"Functional interfaces serve as target types for Lambda expressions (e.g. Runnable, Callable, Comparator).",hint:"Contains exactly ONE abstract method; target for lambda expressions.",level:"Beginner",codeExample:"@FunctionalInterface interface Action { void execute(); }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Functional Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Functional Interfaces (SAM) & the ",e.jsx("code",{className:"text-purple-400 font-mono",children:"@FunctionalInterface"})," Annotation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the foundation of Java functional programming: Single Abstract Method (SAM) contracts, lambda target types, and compiler verification with ",e.jsx("code",{className:"text-purple-400 font-mono",children:"@FunctionalInterface"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"FunctionalInterfaceFoundationsDemo.java",highlightLines:[11,12,14,27,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Functional Interfaces FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_008 Topic 12: Functional Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic12_functional_interface_note.txt"})}),e.jsx(r,{note:"If an interface has only ONE abstract method, it is a Functional Interface! That single method is what enables lightning-fast Lambda expressions in modern Java. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 13: Abstract Class vs Interface: Comprehensive Comparison\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class AbstractClassVsInterfaceComparisonDemo {\r
\r
    // 1. ABSTRACT CLASS: Encapsulates mutable instance state + constructors\r
    public abstract static class BaseDevice {\r
        protected String serialNumber; // Mutable instance field\r
        public BaseDevice(String serial) { this.serialNumber = serial; } // Constructor!\r
        public abstract void powerOn();\r
    }\r
\r
    // 2. INTERFACE: Pure behavioral contract + multiple inheritance of type\r
    public interface NetworkConnectable {\r
        String DEFAULT_PROTOCOL = "TLS 1.3"; // Strictly public static final constant!\r
        void connectToWifi(String ssid); // Abstract contract\r
    }\r
\r
    // 3. Child Class combining both:\r
    public static class SmartWorkstation extends BaseDevice implements NetworkConnectable {\r
        public SmartWorkstation(String serial) { super(serial); }\r
\r
        @Override\r
        public void powerOn() {\r
            System.out.println("  [HARDWARE] Smart Workstation booted: " + serialNumber);\r
        }\r
\r
        @Override\r
        public void connectToWifi(String ssid) {\r
            System.out.printf("  [WIFI] Connected to '%s' using %s\\n", ssid, DEFAULT_PROTOCOL);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: ABSTRACT CLASS VS INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SmartWorkstation ws = new SmartWorkstation("BKP-WS-NODE-99");\r
        ws.powerOn();\r
        ws.connectToWifi("Barrackpore-Academy-Gigabit");\r
\r
        System.out.println("\\n>>> Deciding Factor Guide:");\r
        System.out.println("  - Choose Abstract Class when: Sharing state (fields) & constructors across related classes.");\r
        System.out.println("  - Choose Interface when     : Defining a contract/capability across unrelated classes or need multiple inheritance.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 13: Abstract Class vs Interface Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
FEATURE MATRIX:\r
+-------------------+----------------------------+-----------------------------+\r
| Feature           | Abstract Class             | Interface                   |\r
+-------------------+----------------------------+-----------------------------+\r
| Inheritance       | Single ('extends')         | Multiple ('implements')     |\r
| Instance Fields   | Yes (private, protected)   | No (public static final)    |\r
| Constructors      | Yes (invoked via super())  | No (Never instantiated)     |\r
| Methods           | Abstract + Concrete        | Abstract, default, static   |\r
| Speed             | Slightly faster vtable     | Interface table lookup      |\r
+-------------------+----------------------------+-----------------------------+\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What are the primary structural differences between an Abstract Class and an Interface in Java?",shortAnswer:"1. State: Abstract classes have instance fields; interfaces have only 'public static final' constants. 2. Constructors: Abstract classes have constructors; interfaces do not. 3. Inheritance: A class can extend only 1 abstract class, but can implement MULTIPLE interfaces.",explanation:"Use abstract classes for closely related hierarchies sharing state; use interfaces for flexible role capabilities.",hint:"Abstract classes have constructors/fields; interfaces support multiple implementation and constants only.",level:"Intermediate",codeExample:`// Abstract Class: State + Single Inheritance
// Interface: Contract + Multiple Inheritance`}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Architectural Showdown"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Abstract Class vs Interface: Comprehensive Comparison Matrix"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the architectural decision matrix: instance state vs pure constants, constructors vs no constructors, and single inheritance vs multi-interface fulfillment."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"AbstractClassVsInterfaceComparisonDemo.java",highlightLines:[11,12,18,19,24,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Abstract Class vs Interface FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 002_008 Topic 13: Abstract Class vs Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic13_abstract_vs_interface_note.txt"})}),e.jsx(r,{note:"If your classes share mutable variables and a common family identity, use an Abstract Class. If you just want to declare a capability that totally unrelated classes can adopt, use an Interface! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 14: Loose Coupling: Programming to an Interface, Not an Implementation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class LooseCouplingPrincipleDemo {\r
\r
    // 1. ABSTRACT CONTRACT\r
    public interface MessageSender {\r
        void deliver(String to, String msg);\r
    }\r
\r
    // 2. Concrete Provider 1\r
    public static class TwilioSmsSender implements MessageSender {\r
        public void deliver(String to, String msg) {\r
            System.out.printf("  [TWILIO SMS] Dispatched to %s: "%s"\\n", to, msg);\r
        }\r
    }\r
\r
    // 3. Concrete Provider 2\r
    public static class SendGridEmailSender implements MessageSender {\r
        public void deliver(String to, String msg) {\r
            System.out.printf("  [SENDGRID EMAIL] Sent TLS email to %s: "%s"\\n", to, msg);\r
        }\r
    }\r
\r
    // 4. LOOSELY COUPLED HIGH-LEVEL SERVICE (Depends ONLY on MessageSender interface!)\r
    public static class TraineeAdmissionAlertService {\r
        private MessageSender sender; // Decoupled interface reference!\r
\r
        // Dependency Injection via constructor:\r
        public TraineeAdmissionAlertService(MessageSender sender) {\r
            this.sender = sender;\r
        }\r
\r
        public void alertTrainee(String recipient, String message) {\r
            this.sender.deliver(recipient, message); // Polymorphic dispatch\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: PROGRAMMING TO AN INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Injecting Twilio SMS Provider:");\r
        TraineeAdmissionAlertService service1 = new TraineeAdmissionAlertService(new TwilioSmsSender());\r
        service1.alertTrainee("Swadeep Paul (9830000000)", "Your batch starts Monday @ Barrackpore!");\r
\r
        System.out.println("\\n>>> 2. Swapping to SendGrid Email Provider (Zero client code changes!):");\r
        TraineeAdmissionAlertService service2 = new TraineeAdmissionAlertService(new SendGridEmailSender());\r
        service2.alertTrainee("swadeep@example.com", "Your course syllabus is attached.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 14: Loose Coupling & Interface Design\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOOSE COUPLING PRINCIPLE:\r
   - Always declare variable references as the Interface type (e.g. 'List<T>' not 'ArrayList<T>').\r
   - High-level classes depend on abstractions (interfaces), not concrete details.\r
   - Foundation for Dependency Injection and Unit Testing (Mocking).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"What does the software design rule 'Program to an interface, not an implementation' mean?",shortAnswer:"It means high-level business logic should declare its dependencies as abstract interfaces rather than concrete classes, allowing implementations to be swapped, mocked, or upgraded without modifying the calling code.",explanation:"This is the fundamental principle behind Dependency Injection and Spring Framework.",hint:"Declare variables and dependencies as interface types to decouple caller from provider.",level:"Advanced",codeExample:"List<String> list = new ArrayList<>(); // Programming to interface"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Design Principle"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Loose Coupling: Programming to an Interface, Not an Implementation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why Gang of Four and modern enterprise architecture demand programming to interfaces: enabling zero-friction provider swapping and frictionless unit test mocking."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"LooseCouplingPrincipleDemo.java",highlightLines:[11,26,29,44,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Loose Coupling FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:I,title:"Module 002_008 Topic 14: Loose Coupling Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic14_loose_coupling_note.txt"})}),e.jsx(r,{note:"Always declare 'List<String> trainees = new ArrayList<>();' rather than 'ArrayList<String> trainees'! Programming to the List interface lets you swap to LinkedList or Vector without changing the rest of your app. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{j as T,M as a,k as b,w as c,R as d};
