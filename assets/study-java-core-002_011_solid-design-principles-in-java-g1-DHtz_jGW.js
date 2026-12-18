import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 5: L - Liskov Substitution Principle (LSP): Behavioral Subtyping\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class LiskovSubstitutionPrincipleDemo {\r
\r
    // BASE CONTRACT: Guarantees deposit and withdraw semantics\r
    public static class BankAccount {\r
        protected double balance;\r
        public BankAccount(double initial) { this.balance = initial; }\r
\r
        public void deposit(double amount) { balance += amount; }\r
        public void withdraw(double amount) {\r
            if (amount <= balance) balance -= amount;\r
        }\r
        public double getBalance() { return balance; }\r
    }\r
\r
    // LSP COMPLIANT SUBTYPE: Fulfills all base expectations\r
    public static class SavingsAccount extends BankAccount {\r
        public SavingsAccount(double initial) { super(initial); }\r
        // Inherits valid withdraw without altering preconditions or throwing unexpected exceptions!\r
    }\r
\r
    // LSP VIOLATION EXAMPLE: Subclass throwing UnsupportedOperationException breaks callers!\r
    public static class FixedDepositAccount extends BankAccount {\r
        public FixedDepositAccount(double initial) { super(initial); }\r
\r
        @Override\r
        public void withdraw(double amount) {\r
            // VIOLATION: Caller expecting BankAccount cannot safely substitute FixedDepositAccount!\r
            throw new UnsupportedOperationException("Fixed Deposits cannot be withdrawn before maturity!");\r
        }\r
    }\r
\r
    public static void executeBankingWorkflow(BankAccount acc) {\r
        System.out.println("  Initial Balance: ₹" + acc.getBalance());\r
        acc.deposit(5000.0);\r
        acc.withdraw(2000.0); // If acc is FixedDepositAccount, this CRASHES!\r
        System.out.println("  Final Balance  : ₹" + acc.getBalance());\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: LISKOV SUBSTITUTION PRINCIPLE (LSP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Testing Valid LSP Subtype (SavingsAccount):");\r
        executeBankingWorkflow(new SavingsAccount(10000.0));\r
\r
        System.out.println("\\n>>> 2. LSP Rule (Barbara Liskov):");\r
        System.out.println("  - Subtypes must be substitutable for their base types without altering correctness.");\r
        System.out.println("  - Never throw unexpected runtime exceptions for inherited methods!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 5: Liskov Substitution Principle (LSP)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LSP RULES (Barbara Liskov):\r
   - 'If S is a subtype of T, then objects of type T may be replaced with objects of type S.'\r
   - Subclasses must not strengthen preconditions.\r
   - Subclasses must not weaken postconditions.\r
   - Subclasses must not throw unexpected exceptions for base methods.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the core rule of the Liskov Substitution Principle (LSP)?",shortAnswer:"LSP states that objects of a superclass should be replaceable with objects of its subclasses without breaking application correctness, altering expected behavior, or throwing unexpected UnsupportedOperationExceptions.",explanation:"Named after Turing Award winner Barbara Liskov.",hint:"Subclasses must behave correctly in place of their parent classes without throwing unexpected exceptions.",level:"Intermediate",codeExample:"void process(Parent p) { p.doWork(); /* Works with any valid child! */ }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SOLID: L"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["L — Liskov Substitution Principle (LSP): ",e.jsx("span",{className:"text-emerald-400",children:"Behavioral Subtyping"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand why inheritance must preserve behavioral contracts: preventing subclass overrides from throwing unexpected exceptions and corrupting calling pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"LiskovSubstitutionPrincipleDemo.java",highlightLines:[11,20,26,31,36,47]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"LSP FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 002_011 Topic 5: Liskov Substitution Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic5_lsp_note.txt"})}),e.jsx(a,{note:"If a subclass overrides a parent method by throwing 'UnsupportedOperationException', it is not a true subtype! It violates LSP and breaks callers who rely on polymorphism. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 6: The Classic Rectangle vs Square LSP Violation & Proper Architectural Remedy\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class RectangleSquareLspViolationDemo {\r
\r
    // 1. Base Class\r
    public static class Rectangle {\r
        protected int width;\r
        protected int height;\r
\r
        public void setWidth(int w) { this.width = w; }\r
        public void setHeight(int h) { this.height = h; }\r
        public int getWidth() { return width; }\r
        public int getHeight() { return height; }\r
        public int getArea() { return width * height; }\r
    }\r
\r
    // 2. Subclass attempting to model 'Square IS-A Rectangle'\r
    public static class Square extends Rectangle {\r
        @Override\r
        public void setWidth(int w) {\r
            this.width = w;\r
            this.height = w; // Enforcing square property mutates height unexpectedly!\r
        }\r
\r
        @Override\r
        public void setHeight(int h) {\r
            this.width = h;\r
            this.height = h; // Enforcing square property mutates width unexpectedly!\r
        }\r
    }\r
\r
    // CLIENT FUNCTION EXPECTING RECTANGLE INVARIANTS:\r
    public static void verifyRectangleArea(Rectangle r) {\r
        r.setWidth(10);\r
        r.setHeight(5);\r
        // Client expects Area == 10 * 5 = 50:\r
        System.out.printf("  Expected Area: 50 | Actual Area: %d | (Passed: %b)\\n",\r
                r.getArea(), (r.getArea() == 50));\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: RECTANGLE VS SQUARE LSP VIOLATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Testing with genuine Rectangle:");\r
        verifyRectangleArea(new Rectangle()); // Works perfectly: Area = 50\r
\r
        System.out.println("\\n>>> 2. Testing with Square substituted for Rectangle (LSP FAILURE):");\r
        verifyRectangleArea(new Square()); // Fails! Area = 5 * 5 = 25!\r
\r
        System.out.println("\\n>>> ARCHITECTURAL LESSON:");\r
        System.out.println("  - In mathematics, a Square is a Rectangle.");\r
        System.out.println("  - In Software Engineering, a mutable Square is NOT substitutable for a mutable Rectangle!");\r
        System.out.println("  - SOLUTION: Make both inherit from an abstract 'Shape' interface (with getArea()) instead.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 6: Rectangle vs Square LSP Violation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE SQUARE-RECTANGLE LESSON:\r
   - Behavior defines subtype validity, not real-world taxonomy.\r
   - Mutable Square breaks Rectangle width/height independence invariants.\r
   - Remedy: Use a common 'Shape' interface with 'int getArea()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why does having 'class Square extends Rectangle' violate the Liskov Substitution Principle (LSP)?",shortAnswer:"Because a Rectangle assumes its width and height can be mutated independently. Overriding setters in Square to keep sides equal unexpectedly couples width and height, causing clients expecting Rectangle invariants (e.g. Area = 10 * 5 = 50) to fail.",explanation:"Mathematical relationships do not always translate to mutable software class hierarchies.",hint:"Mutating square width unexpectedly alters height, breaking rectangular area expectations.",level:"Intermediate",codeExample:"// Solution: interface Shape { int getArea(); }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Classic Anti-Pattern"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Classic Rectangle vs Square LSP Violation & Remedy"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover why mathematical intuition fails in mutable OOP hierarchies: exploring the infamous Square-Rectangle trap and how to design clean behavioral models with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Shape"})," interfaces."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"RectangleSquareLspViolationDemo.java",highlightLines:[11,21,24,30,35,47,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Square-Rectangle FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_011 Topic 6: Rectangle vs Square LSP Trap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic6_square_lsp_note.txt"})}),e.jsx(a,{note:"In math class, every square is a rectangle. But in Java, if setting width also silently mutates height, you break the caller's trust! Make them both implement Shape instead. — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 7: I - Interface Segregation Principle (ISP): 'No Client Forced to Depend on Unused Methods'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class InterfaceSegregationPrincipleDemo {\r
\r
    // ANTI-PATTERN: 'Fat / Bloated Interface'\r
    // public interface BloatedMultiFunctionDevice {\r
    //     void print(String doc);\r
    //     void scan(String doc);\r
    //     void fax(String doc); // A simple laser printer cannot fax!\r
    // }\r
\r
    // ISP COMPLIANT: Fine-grained, role-specific interfaces!\r
    public interface Printer {\r
        void printDocument(String content);\r
    }\r
\r
    public interface Scanner {\r
        void scanDocument(String content);\r
    }\r
\r
    public interface FaxMachine {\r
        void sendFax(String content);\r
    }\r
\r
    // 1. Simple Budget Printer implements ONLY what it actually supports:\r
    public static class SimpleLaserPrinter implements Printer {\r
        public void printDocument(String content) {\r
            System.out.println("  [LASER PRINTER] Printed: " + content);\r
        }\r
    }\r
\r
    // 2. High-End Office All-In-One implements multiple interfaces:\r
    public static class EnterpriseWorkstation implements Printer, Scanner, FaxMachine {\r
        public void printDocument(String c) { System.out.println("  [ENTERPRISE] Printing: " + c); }\r
        public void scanDocument(String c)  { System.out.println("  [ENTERPRISE] Scanning: " + c); }\r
        public void sendFax(String c)       { System.out.println("  [ENTERPRISE] Faxing: " + c); }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: INTERFACE SEGREGATION PRINCIPLE (ISP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Printer budget = new SimpleLaserPrinter();\r
        budget.printDocument("Swadeep Paul's Java Certificate");\r
\r
        EnterpriseWorkstation office = new EnterpriseWorkstation();\r
        office.scanDocument("Admissions Form");\r
        office.printDocument("Receipt BKP-2026");\r
\r
        System.out.println("\\n>>> ISP Rule: Clients should never be forced to implement methods they do not need.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 7: Interface Segregation Principle (ISP)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ISP RULE (Uncle Bob):\r
   - 'No client should be forced to depend on methods it does not use.'\r
   - Break fat interfaces into single-purpose role interfaces.\r
   - Classes can implement multiple small interfaces as needed.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the core premise of the Interface Segregation Principle (ISP)?",shortAnswer:"ISP states that 'Clients should not be forced to depend on interfaces they do not use.' Fat interfaces should be split into smaller, cohesive, role-specific interfaces so implementing classes only fulfill relevant methods.",explanation:"Prevents empty or exception-throwing stub method implementations.",hint:"Split fat interfaces into small, focused, role-specific interfaces.",level:"Beginner",codeExample:`interface Printer { void print(); }
interface Scanner { void scan(); }`}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SOLID: I"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["I — Interface Segregation Principle (ISP): ",e.jsx("span",{className:"text-emerald-400",children:"Lean Role Interfaces"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Eliminate bloated, fat interfaces: decomposing monolithic contracts into lean, modular, and role-specific interfaces that clients can adopt without empty stub methods."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"InterfaceSegregationPrincipleDemo.java",highlightLines:[18,22,26,30,36,46]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"ISP FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 002_011 Topic 7: Interface Segregation Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic7_isp_note.txt"})}),e.jsx(a,{note:"If an interface has 20 methods and a class only needs 2 of them, do not force the class to implement 18 empty dummy methods! Split the interface into small, focused contracts. — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 8: Decomposing Fat Interfaces into Focused Role-Specific Interfaces (Case Study)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class DecomposingFatInterfacesDemo {\r
\r
    // Segregated Worker Interfaces:\r
    public interface Workable {\r
        void performTask();\r
    }\r
\r
    public interface Feedable {\r
        void takeLunchBreak();\r
    }\r
\r
    public interface Rechargeable {\r
        void rechargeBattery();\r
    }\r
\r
    // 1. Human Trainee Developer needs work + lunch:\r
    public static class HumanTrainee implements Workable, Feedable {\r
        public void performTask() {\r
            System.out.println("  [HUMAN TRAINEE] Writing Java Core code @ Barrackpore Hub.");\r
        }\r
        public void takeLunchBreak() {\r
            System.out.println("  [HUMAN TRAINEE] Having lunch break.");\r
        }\r
    }\r
\r
    // 2. Automated AI / Robotic Server needs work + recharge (No lunch!):\r
    public static class AiBuildBot implements Workable, Rechargeable {\r
        public void performTask() {\r
            System.out.println("  [AI BOT] Running automated Gradle unit tests.");\r
        }\r
        public void rechargeBattery() {\r
            System.out.println("  [AI BOT] Connected to 240V power station.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: ROLE INTERFACE DECOMPOSITION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Workable human = new HumanTrainee();\r
        Workable robot = new AiBuildBot();\r
\r
        human.performTask();\r
        robot.performTask();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 8: Interface Decomposition Case Study\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DECOMPOSITION RECIPE:\r
   - Identify distinct client roles and capabilities.\r
   - Split large interfaces into single-behavior contracts.\r
   - Compose interfaces with 'implements RoleA, RoleB' as required.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why is decomposing a monolithic Worker interface into Workable, Feedable, and Rechargeable an example of ISP?",shortAnswer:"Because automated AI bots or automated server scripts should never be forced to implement human-specific methods like 'takeLunchBreak()'. Decomposing interfaces ensures each implementer only declares capabilities it genuinely supports.",explanation:"Eliminates empty stub implementations and avoids confusing runtime contracts.",hint:"Allows human workers and robot workers to implement only relevant capabilities.",level:"Intermediate",codeExample:"class Robot implements Workable, Rechargeable { /* No lunch method needed! */ }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interface Decomposition"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Decomposing Fat Interfaces into Focused Role-Specific Interfaces"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Walk through an enterprise role decomposition pattern: separating work, nourishment, and recharge capabilities across humans, automation bots, and server daemons."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"DecomposingFatInterfacesDemo.java",highlightLines:[11,15,19,23,33,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Interface Decomposition FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 002_011 Topic 8: Role Interface Decomposition",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic8_decomp_interfaces_note.txt"})}),e.jsx(a,{note:"Designing lean interfaces makes your Java code modular and clean. Look at the JDK: Comparable, Runnable, AutoCloseable all have just 1 method each! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 002_011: SOLID Object-Oriented Design Principles in Java\r
 * Topic 9: D - Dependency Inversion Principle (DIP): Inverting Architectural Dependencies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.solid;\r
\r
public class DependencyInversionPrincipleDemo {\r
\r
    // 1. ABSTRACTION (Both High-Level & Low-Level Modules Depend on this!):\r
    public interface DatabaseDriver {\r
        void executeQuery(String sql);\r
    }\r
\r
    // 2. LOW-LEVEL MODULE (Implements Abstraction)\r
    public static class MySqlDatabaseDriver implements DatabaseDriver {\r
        public void executeQuery(String sql) {\r
            System.out.println("  [MYSQL DRIVER] Executing on Port 3306: " + sql);\r
        }\r
    }\r
\r
    // 3. LOW-LEVEL MODULE (Alternative)\r
    public static class PostgresDatabaseDriver implements DatabaseDriver {\r
        public void executeQuery(String sql) {\r
            System.out.println("  [POSTGRES DRIVER] Executing on Port 5432: " + sql);\r
        }\r
    }\r
\r
    // 4. HIGH-LEVEL MODULE (Depends ONLY on DatabaseDriver abstraction via Constructor Injection!):\r
    public static class TraineeRecordService {\r
        private final DatabaseDriver db; // Abstraction, not concrete MySqlDatabaseDriver!\r
\r
        public TraineeRecordService(DatabaseDriver driver) {\r
            this.db = driver;\r
        }\r
\r
        public void enrollTrainee(String name) {\r
            System.out.println(">>> Enrolling Trainee: " + name);\r
            db.executeQuery("INSERT INTO trainees(name, hub) VALUES('" + name + "', 'Barrackpore');");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: DEPENDENCY INVERSION PRINCIPLE (DIP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Injected MySQL Provider into High-Level Service:");\r
        TraineeRecordService svc1 = new TraineeRecordService(new MySqlDatabaseDriver());\r
        svc1.enrollTrainee("Swadeep Paul");\r
\r
        System.out.println("\\n>>> 2. Swapped to Postgres Provider without modifying Service code:");\r
        TraineeRecordService svc2 = new TraineeRecordService(new PostgresDatabaseDriver());\r
        svc2.enrollTrainee("Tuhina Das");\r
\r
        System.out.println("\\n>>> DIP Rule: High-level business logic must not depend on low-level database details.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_011: SOLID Design Principles\r
Topic 9: Dependency Inversion Principle (DIP)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DIP LAWS (Uncle Bob):\r
   - High-level business policies must NOT depend on low-level I/O / DB classes.\r
   - Both layers must depend on abstract interfaces.\r
   - Enables swapping databases, network clients, and unit test mocks with 0 friction.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"What is the Dependency Inversion Principle (DIP) in SOLID design?",shortAnswer:"DIP states: 1. High-level modules should not depend on low-level modules; both should depend on abstractions. 2. Abstractions should not depend on details; details should depend on abstractions.",explanation:"DIP is the architectural foundation of Dependency Injection and Spring Framework.",hint:"Both high-level and low-level code must depend on shared interfaces/abstractions.",level:"Intermediate",codeExample:"class Service { private final Database db; public Service(Database db) { this.db = db; } }"}];function D(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_011 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SOLID: D"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["D — Dependency Inversion Principle (DIP): ",e.jsx("span",{className:"text-emerald-400",children:"Inverting Dependencies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the fifth and final pillar of SOLID: decoupling core enterprise business logic from database, caching, and network implementation details using abstractions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:v,title:"DependencyInversionPrincipleDemo.java",highlightLines:[11,16,23,30,33,47,51]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"DIP FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:I,title:"Module 002_011 Topic 9: Dependency Inversion Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_011_topic9_dip_note.txt"})}),e.jsx(a,{note:"Never use 'new MySqlDatabase()' inside your service class! Pass the DatabaseDriver interface through the constructor. This is how Spring Framework works under the hood. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));export{A as T,E as a,N as b,j as c,R as d};
