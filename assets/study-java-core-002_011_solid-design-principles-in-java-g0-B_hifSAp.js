import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as i,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 0: Why Design Principles Matter: Maintainability, Extensibility & Scalability\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class WhyDesignPrinciplesMatterDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY DESIGN PRINCIPLES MATTER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Pillars of Clean Software Engineering:");\r
        System.out.println("  1. MAINTAINABILITY: Clean code reduces bug fix times from days to minutes.");\r
        System.out.println("  2. EXTENSIBILITY  : Add new business requirements without breaking existing systems.");\r
        System.out.println("  3. TESTABILITY    : Modular, decoupled components can be easily unit-tested with mocks.");\r
        System.out.println("  4. SCALABILITY    : Clean boundaries enable microservices and high-throughput scaling.");\r
        System.out.println();\r
        System.out.println(">>> The SOLID Acronym Introduced by Robert C. Martin (Uncle Bob):");\r
        System.out.println("  [S] -> Single Responsibility Principle (SRP)");\r
        System.out.println("  [O] -> Open / Closed Principle (OCP)");\r
        System.out.println("  [L] -> Liskov Substitution Principle (LSP)");\r
        System.out.println("  [I] -> Interface Segregation Principle (ISP)");\r
        System.out.println("  [D] -> Dependency Inversion Principle (DIP)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 0: Why Design Principles Matter\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SOLID ACRONYM:\r
   - S: Single Responsibility Principle (1 reason to change)\r
   - O: Open/Closed Principle (Open for extension, closed for modification)\r
   - L: Liskov Substitution Principle (Subtypes substitutable for base types)\r
   - I: Interface Segregation Principle (No client forced to depend on unused methods)\r
   - D: Dependency Inversion Principle (Depend on abstractions, not concretions)\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What does the SOLID acronym stand for in Object-Oriented Software Design?",shortAnswer:"S: Single Responsibility Principle, O: Open/Closed Principle, L: Liskov Substitution Principle, I: Interface Segregation Principle, D: Dependency Inversion Principle.",explanation:"Introduced by Robert C. Martin (Uncle Bob) to create robust, maintainable object-oriented architectures.",hint:"Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",level:"Beginner",codeExample:"// SOLID: S-O-L-I-D architecture pillars"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Software Craftsmanship"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Design Principles Matter: Maintainability, Extensibility & Scalability"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why SOLID principles separate amateur coding from enterprise engineering: eliminating spaghetti dependencies and enabling painless software evolution."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:r,title:"WhyDesignPrinciplesMatterDemo.java",highlightLines:[7,13,14,15,16,20,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"SOLID Principles FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{content:s,title:"Module 002_011 Topic 0: Why Design Principles Matter",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic0_why_solid_note.txt"})}),e.jsx(a,{note:"Writing code that works is easy; writing code that your teammates can read, test, and expand 3 years later without breaking everything is true craftsmanship. That is why we learn SOLID! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 1: S - Single Responsibility Principle (SRP): 'One Reason to Change'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class SingleResponsibilityPrincipleDemo {\r
\r
    // ANTI-PATTERN: 'God Class' violating SRP (Mixes Model + DB persistence + Email notifications + PDF export!)\r
    public static class MonolithicStudentManager {\r
        public void calculateGpa() { /* Reason 1: Academic Grading change */ }\r
        public void saveToDatabase() { /* Reason 2: Database schema change */ }\r
        public void sendWelcomeEmail() { /* Reason 3: SMTP provider change */ }\r
    }\r
\r
    // SRP COMPLIANT: Each class has EXACTLY ONE reason to change!\r
    // 1. Domain Model: State only\r
    public static class Trainee {\r
        private String name;\r
        private double score;\r
        public Trainee(String name, double score) { this.name = name; this.score = score; }\r
        public String getName() { return name; }\r
        public double getScore() { return score; }\r
    }\r
\r
    // 2. Persistence Layer: Database operations only\r
    public static class TraineeRepository {\r
        public void save(Trainee t) {\r
            System.out.printf("  [DATABASE] Saved trainee '%s' to MySQL (Barrackpore DB).\\n", t.getName());\r
        }\r
    }\r
\r
    // 3. Notification Layer: Communication only\r
    public static class TraineeEmailService {\r
        public void sendWelcomeMail(Trainee t) {\r
            System.out.printf("  [EMAIL] Dispatched welcome email to: %s\\n", t.getName());\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: SINGLE RESPONSIBILITY PRINCIPLE (SRP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Trainee swadeep = new Trainee("Swadeep Paul", 95.5);\r
        TraineeRepository repo = new TraineeRepository();\r
        TraineeEmailService emailService = new TraineeEmailService();\r
\r
        repo.save(swadeep);\r
        emailService.sendWelcomeMail(swadeep);\r
\r
        System.out.println("\\n>>> SRP Rule: A class should have one, and only one, reason to change.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 1: Single Responsibility Principle (SRP)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SRP RULE (Uncle Bob):\r
   - 'A class should have only one reason to change.'\r
   - Separate concerns: Domain Models, Repositories, Services, Controllers.\r
   - Prevents bloated 'God Classes'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is the core definition and benefit of the Single Responsibility Principle (SRP)?",shortAnswer:"SRP states that 'A class should have one, and only one, reason to change.' By separating business logic, database persistence, and external notifications into distinct classes, modifying one subsystem never breaks another.",explanation:"High cohesion and low coupling are direct results of SRP.",hint:"Every class should have a single focused responsibility and only one reason to change.",level:"Beginner",codeExample:"// Separate: User (model), UserRepository (DB), UserNotifier (email)"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SOLID: S"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["S — Single Responsibility Principle (SRP): ",e.jsx("span",{className:"text-emerald-400",children:'"One Reason to Change"'})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deconstruct bloated God classes into clean, cohesive single-purpose components: separating domain data, database persistence, and external communication channels."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"SingleResponsibilityPrincipleDemo.java",highlightLines:[11,18,26,33,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"SRP FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{content:d,title:"Module 002_011 Topic 1: Single Responsibility Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic1_srp_note.txt"})}),e.jsx(a,{note:"If changing your MySQL password forces you to edit the same class that formats your invoice HTML, you have violated SRP! Give each class a single job. — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 2: Refactoring Monolithic Classes into Cohesive Single-Purpose Services\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class MonolithicRefactoringCaseStudyDemo {\r
\r
    // 1. DTO / Model Layer\r
    public static class Invoice {\r
        public String invoiceNumber;\r
        public double rawAmount;\r
        public Invoice(String num, double amount) { this.invoiceNumber = num; this.rawAmount = amount; }\r
    }\r
\r
    // 2. Calculation Service (Financial Business Logic)\r
    public static class TaxCalculatorService {\r
        public double computeGst(double amount) {\r
            return amount * 0.18; // 18% GST in Barrackpore\r
        }\r
    }\r
\r
    // 3. Document Generator Service (Rendering Engine)\r
    public static class InvoicePdfGenerator {\r
        public void generatePdf(Invoice inv, double tax) {\r
            System.out.printf("  [PDF ENGINE] Generated PDF for %s: Total = ₹%.2f (Base ₹%.2f + GST ₹%.2f)\\n",\r
                    inv.invoiceNumber, (inv.rawAmount + tax), inv.rawAmount, tax);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: REFACTORING MONOLITHIC CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Invoice inv = new Invoice("INV-BKP-2026-001", 10000.0);\r
        TaxCalculatorService taxService = new TaxCalculatorService();\r
        InvoicePdfGenerator pdfService = new InvoicePdfGenerator();\r
\r
        double gst = taxService.computeGst(inv.rawAmount);\r
        pdfService.generatePdf(inv, gst);\r
\r
        System.out.println("\\n>>> Benefits of Refactoring:");\r
        System.out.println("  - Changing GST tax brackets only touches TaxCalculatorService.");\r
        System.out.println("  - Changing PDF layout formatting only touches InvoicePdfGenerator.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 2: Refactoring Monolithic Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REFACTORING WORKFLOW:\r
   - Identify disparate responsibilities (Compute, Format, Persist).\r
   - Extract into dedicated stateless service classes.\r
   - Compose services together in an orchestration coordinator.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does decomposing a monolithic invoice class into TaxCalculatorService and InvoicePdfGenerator protect against regressions?",shortAnswer:"Because modifications to tax law regulations are completely isolated inside TaxCalculatorService without risking formatting bugs in InvoicePdfGenerator, and vice versa.",explanation:"Isolating concerns minimizes the blast radius of code changes.",hint:"Separates tax computation changes from PDF layout rendering changes.",level:"Intermediate",codeExample:"TaxCalculatorService calc = new TaxCalculatorService();"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Refactoring Case Study"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Refactoring Monolithic Classes into Cohesive Single-Purpose Services"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Walk through an end-to-end enterprise refactoring case study: carving a monstrous 1000-line invoice class into cohesive, testable, and isolated micro-services."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"MonolithicRefactoringCaseStudyDemo.java",highlightLines:[11,17,24,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Refactoring FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{content:g,title:"Module 002_011 Topic 2: Refactoring Monolithic Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic2_refactoring_note.txt"})}),e.jsx(a,{note:"When a class has more than 300 lines, start looking for hidden services trying to get out! Break calculation, validation, and printing into small, happy classes. — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 3: O - Open/Closed Principle (OCP): 'Open for Extension, Closed for Modification'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class OpenClosedPrincipleDemo {\r
\r
    // ANTI-PATTERN: Every time a new discount is introduced, we must MODIFY this existing class!\r
    // public double calculateDiscount(String type, double amount) {\r
    //     if (type.equals("STUDENT")) return amount * 0.20;\r
    //     else if (type.equals("EARLY_BIRD")) return amount * 0.10;\r
    //     // Modifying existing tested production code violates OCP!\r
    // }\r
\r
    // OCP COMPLIANT: 1. Stable Abstraction (Closed for Modification)\r
    public interface DiscountStrategy {\r
        double applyDiscount(double baseFee);\r
    }\r
\r
    // 2. Extensions (Open for Extension)\r
    public static class StudentDiscount implements DiscountStrategy {\r
        public double applyDiscount(double baseFee) { return baseFee * 0.80; } // 20% off\r
    }\r
\r
    public static class EarlyBirdDiscount implements DiscountStrategy {\r
        public double applyDiscount(double baseFee) { return baseFee * 0.90; } // 10% off\r
    }\r
\r
    // Adding NEW Corporate Discount requires ZERO modifications to existing code!\r
    public static class CorporateDiscount implements DiscountStrategy {\r
        public double applyDiscount(double baseFee) { return baseFee * 0.70; } // 30% off\r
    }\r
\r
    public static class AcademyFeeCalculator {\r
        public double calculateFinalFee(double baseFee, DiscountStrategy strategy) {\r
            return strategy.applyDiscount(baseFee); // Polymorphic dispatch!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: OPEN / CLOSED PRINCIPLE (OCP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyFeeCalculator calculator = new AcademyFeeCalculator();\r
        double baseFee = 20000.0;\r
\r
        System.out.println("  Student Fee   : ₹" + calculator.calculateFinalFee(baseFee, new StudentDiscount()));\r
        System.out.println("  Corporate Fee : ₹" + calculator.calculateFinalFee(baseFee, new CorporateDiscount()));\r
\r
        System.out.println("\\n>>> OCP Rule: You should be able to add new behavior without editing existing tested classes.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 3: Open/Closed Principle (OCP)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OCP RULE (Bertrand Meyer & Uncle Bob):\r
   - 'Open for extension, closed for modification.'\r
   - Replace brittle 'if-else' / 'switch' chains with polymorphic interface strategies.\r
   - New features = New classes added to classpath without editing existing code.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What does the Open/Closed Principle (OCP) state and how is it achieved in Java?",shortAnswer:"OCP states: 'Software entities should be open for extension, but closed for modification.' It is achieved using polymorphism, abstract classes, and interfaces—enabling new behaviors by adding new classes rather than editing existing tested code.",explanation:"Prevents breaking existing, working production code when new features are added.",hint:"Open for extension (new classes/plugins), closed for modification (don't edit tested classes).",level:"Beginner",codeExample:"interface Strategy { void execute(); } // New classes implement Strategy"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SOLID: O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["O — Open/Closed Principle (OCP): ",e.jsx("span",{className:"text-emerald-400",children:'"Open for Extension, Closed for Modification"'})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how polymorphic strategies and interfaces eliminate fragile ",e.jsx("code",{className:"text-amber-400 font-mono",children:"if-else"})," ladders: adding new business features without altering a single line of existing tested code."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:b,title:"OpenClosedPrincipleDemo.java",highlightLines:[18,23,27,32,36,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"OCP FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{content:f,title:"Module 002_011 Topic 3: Open/Closed Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic3_ocp_note.txt"})}),e.jsx(a,{note:"If your boss asks for a new 'Festive Discount' and you have to modify 5 existing classes, your code violates OCP! Use an interface so you can just add a new FestiveDiscount class without touching existing code. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),P=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 4: Implementing OCP Using Interfaces & Polymorphism Instead of If-Else Ladders\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class OcpStrategyPipelineDemo {\r
\r
    // 1. Extensible Notification Plugin Interface\r
    public interface NotificationChannel {\r
        void sendAlert(String recipient, String message);\r
    }\r
\r
    public static class SmsNotificationChannel implements NotificationChannel {\r
        public void sendAlert(String recipient, String message) {\r
            System.out.printf("  [SMS CHANNEL] SMS to %s: %s\\n", recipient, message);\r
        }\r
    }\r
\r
    public static class WhatsAppNotificationChannel implements NotificationChannel {\r
        public void sendAlert(String recipient, String message) {\r
            System.out.printf("  [WHATSAPP CHANNEL] WhatsApp message to %s: %s\\n", recipient, message);\r
        }\r
    }\r
\r
    // 2. Broadcast Engine (Closed for modification - Open to new channels)\r
    public static class BroadcastNotificationEngine {\r
        private final List<NotificationChannel> channels = new ArrayList<>();\r
\r
        public void registerChannel(NotificationChannel channel) {\r
            channels.add(channel);\r
        }\r
\r
        public void broadcast(String trainee, String announcement) {\r
            System.out.println(">>> Broadcasting Announcement to: " + trainee);\r
            for (NotificationChannel channel : channels) {\r
                channel.sendAlert(trainee, announcement); // Polymorphic dispatch!\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: OCP NOTIFICATION PIPELINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BroadcastNotificationEngine engine = new BroadcastNotificationEngine();\r
        engine.registerChannel(new SmsNotificationChannel());\r
        engine.registerChannel(new WhatsAppNotificationChannel());\r
\r
        engine.broadcast("Swadeep Paul", "Classes resume 10 AM at Barrackpore Central Hub!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 4: OCP Plugin Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OCP PLUGIN PIPELINE:\r
   - Engine depends only on 'Channel' interface.\r
   - New channels registered dynamically at runtime.\r
   - Zero 'instanceof' or 'if-else' ladders.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"How does the Strategy Pattern demonstrate the Open/Closed Principle in notification engines?",shortAnswer:"The engine maintains a list of 'NotificationChannel' interfaces and broadcasts polymorphically. Adding support for Telegram, Discord, or Slack requires writing new channel implementations without modifying the Broadcast engine code.",explanation:"This is the architecture powering modern plugin systems and event pipelines.",hint:"Registers interface plugins and loops polymorphically without if-else checks.",level:"Intermediate",codeExample:"engine.registerChannel(new SlackChannel()); // Zero engine code modification"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Plugin Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Implementing OCP: Notification Pipeline Architecture"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build an enterprise notification pipeline utilizing OCP and Strategy Patterns: dynamically registering SMS, WhatsApp, and Slack drivers with zero engine modification."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:P,title:"OcpStrategyPipelineDemo.java",highlightLines:[14,18,24,30,38,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"OCP Pipeline FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{content:v,title:"Module 002_011 Topic 4: OCP Pipeline Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic4_ocp_pipeline_note.txt"})}),e.jsx(a,{note:"Notice how the Broadcast engine doesn't care whether you have 2 channels or 20 channels. It simply calls .sendAlert() on each interface plugin. That is the beauty of OCP! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{w as T,D as a,j as b,A as c,E as d};
