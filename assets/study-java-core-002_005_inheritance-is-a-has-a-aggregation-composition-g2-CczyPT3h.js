import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 10: Aggregation (Weak Association): Lifecycle Independence\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class AggregationWeakAssociationDemo {\r
\r
    // Independent Entity: FacultyInstructor\r
    public static class FacultyInstructor {\r
        private String name;\r
        private String subject;\r
\r
        public FacultyInstructor(String name, String subject) {\r
            this.name = name;\r
            this.subject = subject;\r
        }\r
\r
        public String getName() { return name; }\r
        public String getSubject() { return subject; }\r
    }\r
\r
    // AGGREGATION: AcademyDepartment HAS-A FacultyInstructors\r
    // Lifecycle Independence: If AcademyDepartment is destroyed, FacultyInstructor still exists!\r
    public static class AcademyDepartment {\r
        private String deptName;\r
        private List<FacultyInstructor> instructors;\r
\r
        public AcademyDepartment(String deptName) {\r
            this.deptName = deptName;\r
            this.instructors = new ArrayList<>();\r
        }\r
\r
        public void assignInstructor(FacultyInstructor instructor) {\r
            this.instructors.add(instructor);\r
        }\r
\r
        public void printFacultyRoster() {\r
            System.out.println("  [DEPARTMENT] " + deptName + " Faculty Roster:");\r
            for (FacultyInstructor f : instructors) {\r
                System.out.printf("    -> %s (%s)\\n", f.getName(), f.getSubject());\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: AGGREGATION (WEAK ASSOCIATION) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Create Instructor independently (Lives on Heap outside Department)\r
        FacultyInstructor sukantaSir = new FacultyInstructor("Sukanta Hui", "Java Core & Spring Boot");\r
\r
        // 2. Associate with Software Department\r
        AcademyDepartment csDept = new AcademyDepartment("Computer Science & IT");\r
        csDept.assignInstructor(sukantaSir);\r
        csDept.printFacultyRoster();\r
\r
        // 3. Destroy Department reference\r
        System.out.println("\\n>>> Closing Department (Setting csDept = null)...");\r
        csDept = null;\r
\r
        // 4. Sukanta Hui instructor object STILL LIVES independently in memory!\r
        System.out.println(">>> Verifying Independent Lifecycle of FacultyInstructor:");\r
        System.out.println("  Instructor still exists independently: " + sukantaSir.getName());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 10: Aggregation (Weak Association)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AGGREGATION CHARACTERISTICS:\r
   - Weak HAS-A relationship.\r
   - Contained object created OUTSIDE and passed into container.\r
   - Independent lifecycle: Container deletion does NOT destroy contained object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is Aggregation in Java OOP and how is lifecycle independence defined?",shortAnswer:"Aggregation is a weak HAS-A relationship where the child/contained object can exist independently of the parent container object (e.g. Department and Teacher).",explanation:"If the parent container is deleted or garbage collected, the contained object remains alive and unaffected in memory.",hint:"Weak association where contained objects have independent lifecycles.",level:"Intermediate",codeExample:"// Teacher created outside Department and passed in"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Weak Association"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Aggregation (Weak Association): Lifecycle Independence"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how Aggregation models loose coupling between entities where parts exist independently of their containing parent."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"AggregationWeakAssociationDemo.java",highlightLines:[13,27,47,51,57]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Aggregation FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 002_005 Topic 10: Aggregation Weak Association",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic10_aggregation_note.txt"})}),e.jsx(a,{note:"If Sukanta Hui teaches in the IT Department, and the IT Department is closed down, Sukanta Hui still exists! That is Aggregation: lifecycle independence. — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 11: Composition (Strong Association): Ownership and Shared Lifecycle\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class CompositionStrongAssociationDemo {\r
\r
    // Tightly Bound Component: MicroprocessorEngine\r
    public static class MicroprocessorEngine {\r
        private String cpuModel;\r
\r
        public MicroprocessorEngine(String cpuModel) {\r
            this.cpuModel = cpuModel;\r
            System.out.println("  [ENGINE BORN] Microprocessor instantiated: " + cpuModel);\r
        }\r
\r
        public void process() {\r
            System.out.println("  [ENGINE PROCESSING] " + cpuModel + " executing instructions...");\r
        }\r
    }\r
\r
    // COMPOSITION: LabComputer OWNS MicroprocessorEngine\r
    // Shared Lifecycle: LabComputer creates its own engine inside its constructor;\r
    // If LabComputer is destroyed, its internal Engine is destroyed with it!\r
    public static class LabComputer {\r
        private String stationId;\r
        private MicroprocessorEngine internalEngine; // Owned exclusively\r
\r
        public LabComputer(String stationId, String cpuModel) {\r
            this.stationId = stationId;\r
            // STRONG OWNERSHIP: Component is born with parent!\r
            this.internalEngine = new MicroprocessorEngine(cpuModel);\r
        }\r
\r
        public void operate() {\r
            System.out.println("  [WORKSTATION OPERATING] " + stationId);\r
            this.internalEngine.process();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: COMPOSITION (STRONG ASSOCIATION) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating LabComputer (Instantiates internal Engine automatically):");\r
        LabComputer pc = new LabComputer("BKP-LAB-NODE-01", "Intel Core i9-14900K");\r
        pc.operate();\r
\r
        System.out.println("\\n>>> 2. Architectural Rule of Composition:");\r
        System.out.println("  - Strong 'Part-Whole' ownership relationship.");\r
        System.out.println("  - The part CANNOT exist meaningfully without its whole container.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 11: Composition (Strong Association)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPOSITION RULES:\r
   - Strong Part-Whole relationship.\r
   - Contained object is instantiated inside the container's constructor.\r
   - Shared lifecycle: Container destruction destroys the contained parts.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is Composition in Java OOP and how does it differ from Aggregation?",shortAnswer:"Composition is a strong HAS-A relationship where the contained object cannot exist independently of the owner; the owner strictly manages and shares its lifecycle (e.g. Car and Engine, Computer and CPU).",explanation:"In Composition, the component is created and destroyed with the container.",hint:"Strong association with shared lifecycle ownership.",level:"Intermediate",codeExample:"public Car() { this.engine = new Engine(); }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Strong Association"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Composition (Strong Association): Ownership & Shared Lifecycle"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master strong part-whole modeling: life-and-death coupling, internal component lifecycle management, and enterprise component architecture."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"CompositionStrongAssociationDemo.java",highlightLines:[12,25,29,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Composition FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_005 Topic 11: Composition Strong Association",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic11_composition_note.txt"})}),e.jsx(a,{note:"If a Computer is destroyed, its motherboard and CPU are destroyed with it. That is Composition: strong ownership and shared lifecycle! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 12: Why 'Favor Composition Over Inheritance' Is a Premier Principle\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class FavorCompositionOverInheritanceDemo {\r
\r
    // Service 1: Payment Gateway Strategy\r
    public interface PaymentStrategy {\r
        void pay(double amount);\r
    }\r
\r
    public static class UpiPayment implements PaymentStrategy {\r
        public void pay(double amount) {\r
            System.out.printf("  [UPI PAYMENT] Paid ₹%.2f via GPay/PhonePe to Barrackpore Hub.\\n", amount);\r
        }\r
    }\r
\r
    public static class NetBankingPayment implements PaymentStrategy {\r
        public void pay(double amount) {\r
            System.out.printf("  [NETBANKING] Paid ₹%.2f via HDFC/SBI Gateway.\\n", amount);\r
        }\r
    }\r
\r
    // Flexible Composed Class (Can swap payment strategy at runtime dynamically!)\r
    public static class StudentFeeCollector {\r
        private String studentName;\r
        private PaymentStrategy paymentStrategy; // HAS-A Composition!\r
\r
        public StudentFeeCollector(String studentName, PaymentStrategy initialStrategy) {\r
            this.studentName = studentName;\r
            this.paymentStrategy = initialStrategy;\r
        }\r
\r
        // Dynamic strategy swap at runtime! (Impossible with rigid compile-time inheritance)\r
        public void setPaymentStrategy(PaymentStrategy newStrategy) {\r
            this.paymentStrategy = newStrategy;\r
        }\r
\r
        public void collectFee(double amount) {\r
            System.out.println("  Processing fee for: " + studentName);\r
            this.paymentStrategy.pay(amount);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: FAVOR COMPOSITION OVER INHERITANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Swadeep paying via UPI initially:");\r
        StudentFeeCollector collector = new StudentFeeCollector("Swadeep Paul", new UpiPayment());\r
        collector.collectFee(5000.0);\r
\r
        System.out.println("\\n>>> 2. Swapping strategy dynamically to NetBanking (Zero subclass changes!):");\r
        collector.setPaymentStrategy(new NetBankingPayment());\r
        collector.collectFee(10000.0);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 12: Favor Composition Over Inheritance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY FAVOR COMPOSITION:\r
   - Dynamic Runtime Polymorphism: Can swap internal strategies on the fly.\r
   - Encapsulation Protection: Superclass changes do not break child code.\r
   - Loose Coupling: Classes depend on interfaces, not rigid concrete hierarchies.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why is 'Favor Composition over Inheritance' (Effective Java Item 18 / GoF) a premier software engineering principle?",shortAnswer:"Composition provides loose coupling, allows dynamic runtime behavior swapping, prevents the Fragile Base Class problem, and avoids exposing unnecessary superclass methods.",explanation:"Inheritance is rigid and breaks encapsulation (subclasses depend on superclass implementation details). Composition wraps behaviors flexibly.",hint:"Enables loose coupling, runtime strategy swapping, and avoids fragile base class issues.",level:"Advanced",codeExample:"// Flexible Strategy Pattern using Composition"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Architecture Principle"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:'Why "Favor Composition over Inheritance" is a Premier Design Principle'}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why Gang of Four and Joshua Bloch advocate Composition over rigid class inheritance: loose coupling, runtime strategy swapping, and encapsulation safety."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"FavorCompositionOverInheritanceDemo.java",highlightLines:[25,27,34,46,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Favor Composition FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 002_005 Topic 12: Favor Composition Over Inheritance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic12_favor_composition_note.txt"})}),e.jsx(a,{note:"Inheritance locks you in at compile time. Composition gives you superpower flexibility at runtime by allowing you to swap strategies like changing batteries! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 13: The Fragile Base Class Problem Explained\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class FragileBaseClassProblemDemo {\r
\r
    // Base Class (Vendor / Parent Library)\r
    public static class BaseEnrollmentRepository {\r
        public void addStudent(String name) {\r
            System.out.println("  [BASE] Added student: " + name);\r
        }\r
\r
        public void addAllStudents(String[] names) {\r
            // Version 1 of Base Class calls addStudent() internally in loop\r
            for (String name : names) {\r
                addStudent(name);\r
            }\r
        }\r
    }\r
\r
    // Subclass (Attempting to count additions)\r
    public static class AuditedEnrollmentRepository extends BaseEnrollmentRepository {\r
        private int addCount = 0;\r
\r
        @Override\r
        public void addStudent(String name) {\r
            addCount++;\r
            super.addStudent(name);\r
        }\r
\r
        @Override\r
        public void addAllStudents(String[] names) {\r
            // BUG RISK (Fragile Base Class):\r
            // If we increment by names.length AND call super.addAllStudents(),\r
            // and super internally calls addStudent(), addCount is DOUBLED!\r
            addCount += names.length;\r
            super.addAllStudents(names);\r
        }\r
\r
        public int getAddCount() { return addCount; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: THE FRAGILE BASE CLASS PROBLEM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AuditedEnrollmentRepository repo = new AuditedEnrollmentRepository();\r
        String[] batch = {"Swadeep Paul", "Tuhina Das", "Debangshu Mukherjee"};\r
\r
        System.out.println(">>> Adding batch of 3 students:");\r
        repo.addAllStudents(batch);\r
\r
        System.out.println("\\n>>> Observe the Double Counting Bug:");\r
        System.out.println("  Expected Count: 3");\r
        System.out.println("  Actual Count  : " + repo.getAddCount() + " (Double Counted due to Superclass Coupling!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 13: Fragile Base Class Problem\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FRAGILE BASE CLASS VULNERABILITY:\r
   - Subclasses are tightly coupled to superclass internal implementations.\r
   - Changes in superclass logic cause silent runtime bugs in child classes.\r
   - Solution: Use Composition with Forwarding (Decorator / Wrapper pattern).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the Fragile Base Class problem in object-oriented programming?",shortAnswer:"An architectural vulnerability where seemingly harmless modifications or internal method invocations in a superclass inadvertently break the functionality of subclasses that depend on those implementation details.",explanation:"Inheritance creates tight white-box coupling, making base classes fragile.",hint:"Superclass implementation changes break child subclass behavior.",level:"Advanced",codeExample:"// AddCount doubled when super.addAll() internally calls add()"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Architectural Pitfalls"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Fragile Base Class Problem Explained"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand how superclass implementation changes can silently introduce catastrophic double-counting and behavioral bugs into subclasses."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"FragileBaseClassProblemDemo.java",highlightLines:[12,16,26,32,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Fragile Base Class FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 002_005 Topic 13: Fragile Base Class Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic13_fragile_base_class_note.txt"})}),e.jsx(a,{note:"The Fragile Base Class problem shows why inheritance can be dangerous: a simple internal change in the parent class can break all child classes silently! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 14: Real-World Modeling: Employee -> Manager Hierarchy vs Employee HAS-A Address\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class RealWorldEnterpriseModelingDemo {\r
\r
    // Value Object (HAS-A Component)\r
    public static class PostalAddress {\r
        private String street;\r
        private String city;\r
        private String pinCode;\r
\r
        public PostalAddress(String street, String city, String pinCode) {\r
            this.street = street;\r
            this.city = city;\r
            this.pinCode = pinCode;\r
        }\r
\r
        public String getFullAddress() {\r
            return String.format("%s, %s - %s", street, city, pinCode);\r
        }\r
    }\r
\r
    // Base Entity\r
    public static class StaffMember {\r
        protected int empId;\r
        protected String fullName;\r
        protected double baseSalary;\r
        protected PostalAddress address; // HAS-A Association!\r
\r
        public StaffMember(int id, String name, double salary, PostalAddress address) {\r
            this.empId = id;\r
            this.fullName = name;\r
            this.baseSalary = salary;\r
            this.address = address;\r
        }\r
\r
        public void printSummary() {\r
            System.out.printf("  [STAFF #%d] %s | Salary: ₹%.2f | Address: %s\\n",\r
                    empId, fullName, baseSalary, address.getFullAddress());\r
        }\r
    }\r
\r
    // IS-A Specialization: AcademicManager IS-A StaffMember\r
    public static class AcademicManager extends StaffMember {\r
        private double leadershipBonus;\r
        private String managedHub;\r
\r
        public AcademicManager(int id, String name, double salary, PostalAddress address, double bonus, String hub) {\r
            super(id, name, salary, address); // IS-A relationship\r
            this.leadershipBonus = bonus;\r
            this.managedHub = hub;\r
        }\r
\r
        @Override\r
        public void printSummary() {\r
            super.printSummary();\r
            System.out.printf("    -> Role: Academic Hub Director @ %s (Total Comp: ₹%.2f)\\n",\r
                    managedHub, (baseSalary + leadershipBonus));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: REAL-WORLD DOMAIN MODELING CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PostalAddress bkpAddress = new PostalAddress("Station Road, Riverside", "Barrackpore", "700120");\r
\r
        System.out.println(">>> 1. Creating Staff Member (Demonstrating HAS-A Address):");\r
        StaffMember staff = new StaffMember(101, "Swadeep Paul", 45000.0, bkpAddress);\r
        staff.printSummary();\r
\r
        System.out.println("\\n>>> 2. Creating Academic Manager (Demonstrating IS-A StaffMember + HAS-A Address):");\r
        AcademicManager mgr = new AcademicManager(1001, "Sukanta Hui", 95000.0, bkpAddress, 25000.0, "Barrackpore Central Hub");\r
        mgr.printSummary();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 002_005 INHERITANCE & COMPOSITION 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 14: Real-World Enterprise Modeling Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENTERPRISE MODELING SUMMARY:\r
   - Use IS-A when true subtyping polymorphism is required (Manager IS-A Employee).\r
   - Use HAS-A for data parts and modular services (Employee HAS-A Address).\r
   - Keep inheritance hierarchies shallow and favor composition.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"Summarize how IS-A and HAS-A work together in enterprise domain architectures.",shortAnswer:"IS-A (Inheritance) models behavioral hierarchies and subtyping (Manager IS-A StaffMember), while HAS-A (Composition/Aggregation) models modular attributes and state components (StaffMember HAS-A Address).",explanation:"A robust architecture balances shallow inheritance trees with rich object composition.",hint:"Inheritance for subtyping, Composition for modular components.",level:"Intermediate",codeExample:"// Complete capstone demo in Topic 14"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Real-World Modeling: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"IS-A"})," Hierarchy vs ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"HAS-A"})," Association"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize all inheritance, aggregation, and composition principles into an enterprise Employee-Manager hierarchy composed with Address value objects."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"RealWorldEnterpriseModelingDemo.java",highlightLines:[12,27,43,58,62]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Enterprise Modeling FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 002_005 Topic 14: Enterprise Domain Modeling",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic14_enterprise_modeling_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 002_005! You now know exactly when to inherit (IS-A) and when to compose (HAS-A). Keep building clean, modular architectures! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,T as a,k as b,O as c,P as d};
