import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 10: Implementing DIP in Pure Java Using Constructor Dependency Injection\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class ConstructorDependencyInjectionDemo {\r
\r
    // 1. Dependency Contract\r
    public interface PaymentProcessor {\r
        boolean charge(String trainee, double amount);\r
    }\r
\r
    // 2. Production Implementation\r
    public static class ProductionRazorpayProcessor implements PaymentProcessor {\r
        public boolean charge(String trainee, double amount) {\r
            System.out.printf("  [LIVE GATEWAY] Charged ₹%.2f to %s via Razorpay Gateway.\\n", amount, trainee);\r
            return true;\r
        }\r
    }\r
\r
    // 3. Mock Test Implementation (For Instant Unit Testing with Zero Network Calls!)\r
    public static class MockTestPaymentProcessor implements PaymentProcessor {\r
        public boolean charge(String trainee, double amount) {\r
            System.out.printf("  [MOCK TEST] Simulated ₹%.2f charge for %s (Success: True)\\n", amount, trainee);\r
            return true;\r
        }\r
    }\r
\r
    // 4. Client Service utilizing Constructor Dependency Injection\r
    public static class CourseCheckoutService {\r
        private final PaymentProcessor processor; // Immutable injected dependency\r
\r
        // PURE JAVA CONSTRUCTOR DEPENDENCY INJECTION:\r
        public CourseCheckoutService(PaymentProcessor processor) {\r
            if (processor == null) throw new IllegalArgumentException("Processor cannot be null!");\r
            this.processor = processor;\r
        }\r
\r
        public void enrollInCourse(String student, double fee) {\r
            System.out.println(">>> Processing Enrollment for: " + student);\r
            boolean success = processor.charge(student, fee);\r
            if (success) System.out.println("  [ACADEMY] Enrollment Confirmed @ Barrackpore Hub!\r
");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: CONSTRUCTOR DEPENDENCY INJECTION IN PURE JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Executing Unit Test with Mock Dependency:");\r
        CourseCheckoutService testService = new CourseCheckoutService(new MockTestPaymentProcessor());\r
        testService.enrollInCourse("Swadeep Paul", 12000.0);\r
\r
        System.out.println(">>> 2. Executing Production App with Real Razorpay Dependency:");\r
        CourseCheckoutService prodService = new CourseCheckoutService(new ProductionRazorpayProcessor());\r
        prodService.enrollInCourse("Tuhina Das", 15000.0);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 10: Constructor Dependency Injection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSTRUCTOR INJECTION BEST PRACTICES:\r
   - Mark injected dependencies as 'private final'.\r
   - Validate nullability in constructor ('Objects.requireNonNull').\r
   - Pass Mock implementations in JUnit tests for sub-millisecond execution.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why is Constructor Dependency Injection (CDI) considered superior to Field Injection in Java?",shortAnswer:"Constructor Injection makes all dependencies explicit and immutable ('final'), prevents creating partially initialized objects, and allows fast, lightweight unit testing by passing mock implementations without needing reflection frameworks.",explanation:"Recommended as the gold standard by Spring Framework and Google Guice.",hint:"Guarantees immutable dependencies and enables effortless unit test mocking.",level:"Intermediate",codeExample:"public Service(PaymentProcessor p) { this.p = Objects.requireNonNull(p); }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Dependency Injection"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Implementing DIP with Constructor Dependency Injection"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to implement Dependency Injection in pure Java without third-party frameworks: creating immutable dependencies, enabling fast mock testing, and achieving total inversion of control."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:a,title:"ConstructorDependencyInjectionDemo.java",highlightLines:[11,16,24,32,35,50,54]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Constructor Injection FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 002_011 Topic 10: Constructor Dependency Injection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic10_constructor_di_note.txt"})}),e.jsx(i,{note:"Constructor Injection lets you test your service in 1 millisecond by injecting a MockPaymentProcessor without connecting to a real payment gateway or database! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 11: Code Smells & Anti-Patterns: God Object, Spaghetti Code & Tight Coupling\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class CodeSmellsAndAntiPatternsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: MAJOR OOP CODE SMELLS & ANTI-PATTERNS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Deadliest Code Smells in Enterprise Java:");\r
        System.out.println();\r
        System.out.println("  1. THE GOD OBJECT (Bloated Class Anti-Pattern):");\r
        System.out.println("     - A single class that knows too much or does too much (1000+ lines).");\r
        System.out.println("     - Violates SRP. Hard to test, maintain, or understand.");\r
        System.out.println();\r
        System.out.println("  2. SPAGHETTI CODE:");\r
        System.out.println("     - Unstructured, tangled control flows with complex nested if-else ladders.");\r
        System.out.println("     - Violates OCP.");\r
        System.out.println();\r
        System.out.println("  3. TIGHT COUPLING (Concretions over Abstractions):");\r
        System.out.println("     - Classes instantiate concrete dependencies directly using 'new'.");\r
        System.out.println("     - Violates DIP.");\r
        System.out.println();\r
        System.out.println("  4. SHOTGUN SURGERY:");\r
        System.out.println("     - Making a single small business change requires modifying 15 different files.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 11: Code Smells & Anti-Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANTI-PATTERNS CATALOG:\r
   - God Object     → Cured by SRP.\r
   - Hardcoded 'new' → Cured by DIP & Dependency Injection.\r
   - Giant Switches → Cured by OCP & Strategy Pattern.\r
   - Fat Interfaces → Cured by ISP.\r
   - Fragile Child  → Cured by LSP.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is the 'God Object' anti-pattern and how do SOLID principles eliminate it?",shortAnswer:"A God Object is an oversized class that aggregates unrelated responsibilities (UI, database, calculations, email). Applying the Single Responsibility Principle (SRP) decomposes the God Object into cohesive, focused services.",explanation:"God Objects lead to severe merge conflicts and regression bugs.",hint:"A giant class doing everything; cured by applying SRP to split responsibilities.",level:"Beginner",codeExample:"// Anti-pattern: class ApplicationManager { void doEverything(); }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Anti-Pattern Diagnostics"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Code Smells & Anti-Patterns: God Object, Spaghetti Code & Tight Coupling"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Diagnose and eliminate the most destructive design flaws in enterprise software: identifying God Objects, tangled spaghetti logic, tight coupling, and shotgun surgery."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"CodeSmellsAndAntiPatternsDemo.java",highlightLines:[7,13,17,21,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Code Smells FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_011 Topic 11: Code Smells & Anti-Patterns",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic11_code_smells_note.txt"})}),e.jsx(i,{note:"If changing a button color requires editing 10 different files, you are suffering from 'Shotgun Surgery'! SOLID principles keep related code together and unrelated code separate. — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 12: Refactoring Legacy Spaghetti Code into Pristine SOLID Architecture (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class SolidCapstoneArchitectureDemo {\r
\r
    // S: Model Layer (State only)\r
    public static class TraineeAdmissionRequest {\r
        public String traineeName;\r
        public String courseName;\r
        public double feeAmount;\r
        public TraineeAdmissionRequest(String name, String course, double fee) {\r
            this.traineeName = name;\r
            this.courseName = course;\r
            this.feeAmount = fee;\r
        }\r
    }\r
\r
    // O: Extensible Payment Interface\r
    public interface PaymentGatewayDriver {\r
        void processPayment(String name, double amount);\r
    }\r
\r
    public static class UpiPaymentDriver implements PaymentGatewayDriver {\r
        public void processPayment(String name, double amount) {\r
            System.out.printf("  [UPI DRIVER] Received ₹%.2f from %s via QR Scan.\\n", amount, name);\r
        }\r
    }\r
\r
    // I: Segregated Communication Interface\r
    public interface NotificationSender {\r
        void notifyTrainee(String name, String message);\r
    }\r
\r
    public static class SmsNotificationSender implements NotificationSender {\r
        public void notifyTrainee(String name, String message) {\r
            System.out.printf("  [SMS NOTIFICATION] Sent to %s: "%s"\\n", name, message);\r
        }\r
    }\r
\r
    // D & L: High-level Orchestrator depending on Abstractions (Pure SOLID Architecture!)\r
    public static class AcademyEnrollmentOrchestrator {\r
        private final PaymentGatewayDriver paymentDriver;\r
        private final NotificationSender notificationSender;\r
\r
        public AcademyEnrollmentOrchestrator(PaymentGatewayDriver payment, NotificationSender notification) {\r
            this.paymentDriver = payment;\r
            this.notificationSender = notification;\r
        }\r
\r
        public void processAdmission(TraineeAdmissionRequest req) {\r
            System.out.println(">>> Initiating Admission Pipeline for: " + req.traineeName);\r
            paymentDriver.processPayment(req.traineeName, req.feeAmount);\r
            notificationSender.notifyTrainee(req.traineeName, "Welcome to Coder & AccoTax Barrackpore Academy!");\r
            System.out.println("  [ORCHESTRATOR] Admission Pipeline Completed Successfully!\r
");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: SOLID ARCHITECTURE CAPSTONE PIPELINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyEnrollmentOrchestrator orchestrator = new AcademyEnrollmentOrchestrator(\r
                new UpiPaymentDriver(),\r
                new SmsNotificationSender()\r
        );\r
\r
        TraineeAdmissionRequest req = new TraineeAdmissionRequest(\r
                "Swadeep Paul",\r
                "Full Stack Java Core",\r
                25000.0\r
        );\r
\r
        orchestrator.processAdmission(req);\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" MODULE 002_011 SOLID PRINCIPLES 100% COMPLETE!");\r
        System.out.println(" SEGMENT 2 OBJECT-ORIENTED PROGRAMMING 100% COMPLETE (11/11 MODULES)!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 12: SOLID Architecture Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE SOLID MASTER MATRIX:\r
   - S (Single Responsibility) : 1 reason to change.\r
   - O (Open/Closed)          : Open for extension, closed for modification.\r
   - L (Liskov Substitution)   : Subtypes must preserve parent contracts.\r
   - I (Interface Segregation) : Fine-grained, role-specific interfaces.\r
   - D (Dependency Inversion)  : Depend on abstractions via constructor DI.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How does the AcademyEnrollmentOrchestrator capstone demonstrate all 5 SOLID principles working together?",shortAnswer:"1. SRP: Payment, notification, data, and orchestration are distinct classes. 2. OCP: New payment gateways and notification drivers can be added without modifying the orchestrator. 3. LSP: Any driver subtype can be substituted without crashes. 4. ISP: NotificationSender and PaymentGatewayDriver are segregated. 5. DIP: Orchestrator depends only on interfaces via constructor injection.",explanation:"This creates a production-grade enterprise design pattern.",hint:"Combines SRP, OCP, LSP, ISP, and DIP into a single clean architecture pipeline.",level:"Advanced",codeExample:"// Complete 5-principle pipeline in Topic 12"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Segment 2 Grand Finale Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Refactoring Legacy Spaghetti Code into Pristine SOLID Architecture"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize all 5 SOLID design principles (SRP, OCP, LSP, ISP, DIP) into an enterprise admission orchestrator: achieving supreme testability, zero tight coupling, and limitless extensibility."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"SolidCapstoneArchitectureDemo.java",highlightLines:[10,20,31,41,45,59]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"SOLID Capstone FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 002_011 Topic 12: SOLID Capstone Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic12_solid_capstone_note.txt"})}),e.jsx(i,{note:"CONGRATULATIONS! By completing Module 002_011, you have conquered the entire Segment 2: Object-Oriented Programming (all 11 modules and 188 topics)! You now possess the architectural foundation of a senior Java software engineer! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));export{f as T,C as a,P as b};
