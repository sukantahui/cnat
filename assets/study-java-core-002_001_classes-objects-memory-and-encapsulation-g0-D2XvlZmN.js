import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * File: OopVsProceduralFoundationsDemo.java\r
 * Module: 002_001_classes-objects-memory-and-encapsulation (Topic 0)\r
 * Description: Demonstrates the architectural shift from Procedural (C/Pascal style) to Object-Oriented Programming (OOP):\r
 *              1. Procedural approach: Unprotected global parallel arrays & decoupled functions\r
 *              2. Object-Oriented approach: Encapsulated entities bundling State (fields) & Behavior (methods)\r
 *              3. Domain modeling of Student & BankAccount accounts with deposit/withdrawal invariants\r
 *              for student tuition fee management at Coder & AccoTax Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.util.Objects;\r
\r
public class OopVsProceduralFoundationsDemo {\r
\r
    // =========================================================================\r
    // 1. PROCEDURAL PARADIGM (Vulnerable, Decoupled, Prone to State Corruption)\r
    // =========================================================================\r
    public static class ProceduralBanking {\r
        // Global parallel arrays: Data is separated from behavior and globally exposed\r
        public static int[] accountNumbers = {1001, 1002, 1003};\r
        public static String[] accountHolders = {"Swadeep", "Tuhina", "Abhronila"};\r
        public static double[] balances = {25000.0, 35000.0, 18000.0};\r
\r
        // Decoupled function modifying raw array state without encapsulation\r
        public static void deposit(int accountIndex, double amount) {\r
            if (amount > 0) {\r
                balances[accountIndex] += amount;\r
            }\r
        }\r
\r
        // Flaw: Any external function can maliciously or accidentally corrupt state:\r
        // balances[0] = -999999.0; // Allowed! No encapsulation!\r
    }\r
\r
    // =========================================================================\r
    // 2. OBJECT-ORIENTED PARADIGM (Encapsulated, Self-Protecting, Cohesive)\r
    // =========================================================================\r
    public static class BankAccount {\r
        // State (Fields) are private: Data Hiding\r
        private final int accountNumber;\r
        private final String accountHolderName;\r
        private double balanceInr;\r
\r
        public BankAccount(int accountNumber, String accountHolderName, double initialBalance) {\r
            if (accountNumber <= 0) {\r
                throw new IllegalArgumentException("Account number must be positive");\r
            }\r
            this.accountNumber = accountNumber;\r
            this.accountHolderName = Objects.requireNonNull(accountHolderName, "Holder name cannot be null");\r
            if (initialBalance < 0.0) {\r
                throw new IllegalArgumentException("Initial balance cannot be negative");\r
            }\r
            this.balanceInr = initialBalance;\r
        }\r
\r
        // Behavior (Methods) operate directly on encapsulated state:\r
        public void deposit(double amount) {\r
            if (amount <= 0.0) {\r
                throw new IllegalArgumentException("Deposit amount must be positive: ₹" + amount);\r
            }\r
            this.balanceInr += amount;\r
            System.out.printf("  [DEPOSIT] Deposited ₹%,.2f into Account #%d | New Balance: ₹%,.2f%n",\r
                    amount, this.accountNumber, this.balanceInr);\r
        }\r
\r
        public boolean withdraw(double amount) {\r
            if (amount <= 0.0) {\r
                throw new IllegalArgumentException("Withdrawal amount must be positive: ₹" + amount);\r
            }\r
            if (amount > this.balanceInr) {\r
                System.out.printf("  [WITHDRAW FAILED] Insufficient balance for Account #%d (Requested: ₹%,.2f, Available: ₹%,.2f)%n",\r
                        this.accountNumber, amount, this.balanceInr);\r
                return false;\r
            }\r
            this.balanceInr -= amount;\r
            System.out.printf("  [WITHDRAW SUCCESS] Withdrew ₹%,.2f from Account #%d | Remaining Balance: ₹%,.2f%n",\r
                    amount, this.accountNumber, this.balanceInr);\r
            return true;\r
        }\r
\r
        public int getAccountNumber() { return accountNumber; }\r
        public String getAccountHolderName() { return accountHolderName; }\r
        public double getBalanceInr() { return balanceInr; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE SEGMENT 2: TOPIC 0 OOP VS PROCEDURAL");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        System.out.println("1. PROCEDURAL BANKING DEMONSTRATION:");\r
        System.out.printf("   Holder: %s | Account: #%d | Initial Balance: ₹%,.2f%n",\r
                ProceduralBanking.accountHolders[0],\r
                ProceduralBanking.accountNumbers[0],\r
                ProceduralBanking.balances[0]);\r
        ProceduralBanking.deposit(0, 5000.0);\r
        System.out.printf("   After Deposit -> Balance: ₹%,.2f%n", ProceduralBanking.balances[0]);\r
        System.out.println("   [RISK] Any external code can set 'balances[0] = -50000.0' corrupting state!\\n");\r
\r
        System.out.println("2. OBJECT-ORIENTED BANKING (ENCAPSULATED ENTITY):");\r
        BankAccount swadeepAccount = new BankAccount(1001, "Swadeep", 25000.0);\r
        BankAccount tuhinaAccount  = new BankAccount(1002, "Tuhina", 35000.0);\r
\r
        swadeepAccount.deposit(5000.0);\r
        swadeepAccount.withdraw(12000.0);\r
        swadeepAccount.withdraw(50000.0); // Safe rejection!\r
\r
        System.out.println("\\n3. SUMMARY OF ENCAPSULATED ACCOUNTS:");\r
        System.out.printf("   • Account #%d (%s) : ₹%,.2f%n",\r
                swadeepAccount.getAccountNumber(), swadeepAccount.getAccountHolderName(), swadeepAccount.getBalanceInr());\r
        System.out.printf("   • Account #%d (%s) : ₹%,.2f%n%n",\r
                tuhinaAccount.getAccountNumber(), tuhinaAccount.getAccountHolderName(), tuhinaAccount.getBalanceInr());\r
\r
        System.out.println("================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. Procedural programming separates data from functions, exposing state to corruption.");\r
        System.out.println("2. OOP bundles State (fields) and Behavior (methods) into cohesive Class blueprints.");\r
        System.out.println("3. Private fields + public methods safeguard domain invariants (Data Hiding).");\r
        System.out.println("4. Welcome to Segment 2: Object-Oriented Programming Deep Dive!");\r
        System.out.println("================================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
TOPIC 0: Introduction to Object-Oriented Programming (OOP) vs Procedural Programming\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. PROCEDURAL VS OBJECT-ORIENTED PARADIGM\r
--------------------------------------------------------------------------------\r
- Procedural Paradigm (C / Pascal style):\r
  * Code is organized into step-by-step procedures/functions.\r
  * Data (global variables/arrays) is DECOUPLED from functions.\r
  * Major Flaw: State is globally exposed and prone to corruption (no data hiding!).\r
\r
- Object-Oriented Paradigm (Java OOP):\r
  * Code is organized around OBJECTS that bundle State (fields) and Behavior (methods).\r
  * Encapsulation: Fields are private; access is strictly controlled via public methods.\r
  * Invariant Protection: Business rules (e.g. balance >= 0) are validated inside methods.\r
\r
- The 4 Pillars of OOP:\r
  1. Encapsulation : Bundling data & methods; Data Hiding (private fields).\r
  2. Inheritance   : Code reuse and hierarchical specialization (extends).\r
  3. Polymorphism   : Dynamic method dispatch and flexible interfaces.\r
  4. Abstraction   : Hiding internal complexity via abstract classes & interfaces.\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Welcome to Segment 2: Object-Oriented Programming Deep Dive!\r
[✓] Stack holds reference variables (memory addresses); Heap holds actual Object instances.\r
[✓] Private fields + validating methods protect domain invariants.\r
[✓] In Topic 1, we master Real-World Modeling: Mapping Entities to State & Behavior!\r
================================================================================\r
`,o=[{question:"What is the primary difference between Procedural Programming and Object-Oriented Programming (OOP)?",shortAnswer:"Procedural programming organizes code around step-by-step procedures/functions acting on separate, unprotected global data; OOP organizes software around **Objects** that bundle data (**State**) and methods (**Behavior**) into self-protecting units.",explanation:"Core paradigm distinction.",hint:"Procedural decouples data from functions; OOP bundles State and Behavior into Objects.",level:"basic",codeExample:"// Procedural: deposit(accounts, balances, id, amt) vs OOP: account.deposit(amt)"},{question:"What are the 4 fundamental pillars of Object-Oriented Programming?",shortAnswer:"1. **Encapsulation** (Data Hiding), 2. **Inheritance** (Code Reuse & Hierarchy), 3. **Polymorphism** (Dynamic Dispatch), and 4. **Abstraction** (Complexity Hiding via Interfaces/Abstract Classes).",explanation:"The 4 core OOP pillars.",hint:"Encapsulation, Inheritance, Polymorphism, Abstraction.",level:"basic",codeExample:"// The 4 Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction"},{question:"What is a 'Class' in Java?",shortAnswer:"A user-defined **blueprint** or template that defines the structure (fields/state) and capabilities (methods/behavior) that instantiated objects will possess.",explanation:"Definition of a Class in Java.",hint:"A blueprint or template defining state and behavior.",level:"basic",codeExample:"public class BankAccount { private double balance; public void deposit() {} }"},{question:"What is an 'Object' in Java?",shortAnswer:"A concrete **runtime instance** of a class created in JVM Heap memory, possessing distinct state values and identity.",explanation:"Definition of an Object in Java.",hint:"A concrete runtime instance residing in Heap memory.",level:"basic",codeExample:'BankAccount swadeepAccount = new BankAccount(1001, "Swadeep", 25000.0);'},{question:"Why is Procedural programming vulnerable to state corruption?",shortAnswer:"Because data (like global arrays or struct fields) is exposed globally; any function can modify or invalidate data without validation (e.g. setting balance to `-999999`).",explanation:"Vulnerabilities of decoupled procedural data.",hint:"Global data lacks access control and validation invariants.",level:"basic",codeExample:"ProceduralBanking.balances[0] = -50000.0; // Unchecked corruption"},{question:"What is 'Encapsulation' and 'Data Hiding'?",shortAnswer:"Restricting direct external access to an object's internal fields by marking them `private`, forcing all interactions through public validated methods (`deposit()`, `withdraw()`).",explanation:"Encapsulation and data hiding mechanism.",hint:"Private fields with public validating accessors/mutators.",level:"basic",codeExample:"private double balanceInr; public void deposit(double amount) { ... }"},{question:"In the Coder & AccoTax Barrackpore lab, what happened when Swadeep attempted to withdraw ₹50,000 from an account with ₹18,000 balance?",shortAnswer:"The encapsulated `withdraw()` method safely rejected the transaction with an `Insufficient balance` alert, preserving account integrity.",explanation:"Invariant protection verification.",hint:"Safely rejected due to balance invariant check.",level:"basic",codeExample:"swadeepAccount.withdraw(50000.0) → false (Insufficient balance)"},{question:"What is an 'Invariant' in software architecture?",shortAnswer:"A condition or rule that must always hold true for an object throughout its entire lifecycle (e.g. `balance >= 0`, `accountNumber > 0`).",explanation:"Class invariant architectural concept.",hint:"A business rule that must always remain true for an object.",level:"intermediate",codeExample:"if (initialBalance < 0) throw new IllegalArgumentException();"},{question:"How does OOP improve software maintainability over Procedural code?",shortAnswer:"By localizing changes: modifying a class's internal implementation details does not break external caller code as long as the public method contracts remain unchanged.",explanation:"Maintainability and loose coupling in OOP.",hint:"Localizes changes within class boundaries without breaking client code.",level:"basic",codeExample:"// Changing balance storage internally doesn't alter getBalanceInr() API"},{question:"What are 'State' and 'Behavior' in domain modeling?",shortAnswer:"**State** represents the data or attributes an entity holds (fields); **Behavior** represents the operations or actions an entity can perform (methods).",explanation:"State vs Behavior.",hint:"State = data/fields; Behavior = actions/methods.",level:"basic",codeExample:"State: balanceInr | Behavior: deposit(), withdraw()"},{question:"In the Coder & AccoTax Barrackpore lab, what was Tuhina's initial account balance?",shortAnswer:"**₹35,000.00** (Account `#1002`).",explanation:"Tuhina account record verification.",hint:"₹35,000.00.",level:"basic",codeExample:'new BankAccount(1002, "Tuhina", 35000.0)'},{question:"Can an Object exist without a Class in Java?",shortAnswer:"NO! In Java, every object must be instantiated from a defined Class or Array type.",explanation:"Class requirement for instantiation in Java.",hint:"No, a Class blueprint is mandatory to create an Object.",level:"basic",codeExample:"// Object instantiation requires class blueprint: new ClassName()"},{question:"What role does the `new` keyword play in Java?",shortAnswer:"It dynamically allocates memory for the new object instance on the JVM Heap, initializes instance fields with defaults, executes the constructor, and returns a reference address pointer.",explanation:"new keyword execution lifecycle.",hint:"Allocates memory on Heap, runs constructor, and returns reference address.",level:"basic",codeExample:"BankAccount acc = new BankAccount(...);"},{question:"Where is the reference variable stored vs the actual Object instance?",shortAnswer:"The reference variable (e.g. `swadeepAccount`) resides on the thread's **Stack**, holding a memory address pointer that points to the actual `BankAccount` object residing on the **Heap**.",explanation:"Stack vs Heap object memory layout.",hint:"Reference variable on Stack; Object instance on Heap.",level:"basic",codeExample:"// Stack [swadeepAccount: 0x4A2B] → Heap [BankAccount instance at 0x4A2B]"},{question:"What is 'Coupling' and how does OOP promote Loose Coupling?",shortAnswer:"**Coupling** measures how closely connected two modules are; OOP promotes loose coupling by hiding implementation details behind clean public interfaces, preventing callers from depending on internal field representations.",explanation:"Loose coupling principles.",hint:"Loose coupling minimizes dependencies between components via clean interfaces.",level:"intermediate",codeExample:"// Callers interact via public methods, not internal private fields"},{question:"What is 'Cohesion' in OOP class design?",shortAnswer:"The degree to which all elements inside a class belong together and focus on a single, well-defined domain responsibility (High Cohesion is best practice).",explanation:"Cohesion principle in OOP.",hint:"High cohesion means a class focuses strictly on one single responsibility.",level:"intermediate",codeExample:"// BankAccount only handles banking state; does not handle database IO"},{question:"Why should fields in a class almost always be `private`?",shortAnswer:"To prevent external direct access, enforce business validation invariants in mutators, and prevent unintended side-effects across the application.",explanation:"Private field encapsulation rationale.",hint:"Prevents direct mutation and guarantees invariant validation.",level:"basic",codeExample:"private double balanceInr;"},{question:"In the Coder & AccoTax Barrackpore lab, what was Swadeep's balance after depositing ₹5,000 and withdrawing ₹12,000 from ₹25,000 initial?",shortAnswer:"₹25,000 + ₹5,000 - ₹12,000 = **₹18,000.00** remaining balance.",explanation:"Account transaction balance verification.",hint:"₹18,000.00.",level:"basic",codeExample:"25000 + 5000 - 12000 = 18000.00"},{question:"What is the difference between an Instance Method and a Static Method?",shortAnswer:"**Instance Methods** operate on the specific state of an instantiated object (`this` reference); **Static Methods** belong to the class itself and have no `this` context.",explanation:"Instance vs Static method context.",hint:"Instance methods operate on object instances; static methods belong to the class.",level:"basic",codeExample:"public void deposit(double amt) // Instance method"},{question:"What is 'Spaghetti Code' in procedural programming?",shortAnswer:"A convoluted, tangled software structure with global variable sharing and unstructured jumps, making it impossible to trace, test, or modify safely.",explanation:"Procedural spaghetti code anti-pattern.",hint:"Tangled code with global variables and lack of structure.",level:"basic",codeExample:"// Modifying global arrays across dozens of decoupled functions"},{question:"How do Access Modifiers control visibility in Java?",shortAnswer:"`private` (class only), `default` (package-private), `protected` (package + subclasses), and `public` (accessible everywhere).",explanation:"The 4 Java access modifiers.",hint:"private, default (package), protected, public.",level:"basic",codeExample:"private int id; protected String name; public void run() {}"},{question:"Can multiple reference variables point to the exact same Object in Heap memory?",shortAnswer:"YES! If `BankAccount acc2 = swadeepAccount;`, both `acc2` and `swadeepAccount` reference variables on the Stack contain the identical Heap memory address pointer.",explanation:"Multiple references to single object instance.",hint:"Yes, multiple stack references can point to the same heap object.",level:"basic",codeExample:"BankAccount b1 = new BankAccount(...); BankAccount b2 = b1; // Same object"},{question:"What happens when an object on the Heap has ZERO active reference variables pointing to it?",shortAnswer:"It becomes eligible for **Garbage Collection (GC)**, and its Heap memory will eventually be reclaimed automatically by the JVM.",explanation:"Garbage collection eligibility.",hint:"Becomes eligible for Garbage Collection and automatic memory reclamation.",level:"basic",codeExample:"acc = null; // Previous object becomes eligible for GC"},{question:"What is 'Defensive Copying' in encapsulation?",shortAnswer:"Returning or storing a clone / new copy of a mutable object (e.g. `Date`, `int[]`) rather than the original reference, preventing callers from mutating internal class state externally.",explanation:"Defensive copying for mutable fields.",hint:"Returns copies of mutable objects to prevent external state tampering.",level:"intermediate",codeExample:"public int[] getScores() { return scores.clone(); }"},{question:"In the Coder & AccoTax Barrackpore lab, why did `Objects.requireNonNull()` check `accountHolderName` in the constructor?",shortAnswer:"To prevent creating accounts with `null` holder names, ensuring the object enters memory in a strictly valid, non-corrupted state.",explanation:"Constructor fail-fast null check.",hint:"Guarantees object is created in a valid non-null state.",level:"basic",codeExample:'Objects.requireNonNull(accountHolderName, "Holder name cannot be null");'},{question:"What is 'Domain-Driven Design' (DDD) in modern OOP?",shortAnswer:"An architectural approach that models software directly around the real-world business domain terms, entities, and business rules (e.g. `BankAccount`, `TuitionLedger`, `StudentRegistration`).",explanation:"Domain-driven design modeling.",hint:"Structuring software directly around real-world business entities and domain rules.",level:"intermediate",codeExample:"// Real-world business domain entities: Account, Invoice, Customer"},{question:"How does OOP facilitate Code Reusability?",shortAnswer:"Through **Inheritance** (subclasses inheriting common parent attributes/behaviors) and **Composition** (classes containing instances of other classes).",explanation:"Code reuse through inheritance and composition.",hint:"Inheritance and Composition enable reusing existing verified components.",level:"basic",codeExample:"// Composition: Customer has-a BankAccount"},{question:"What is the ultimate takeaway of Module 002_001 Topic 0 for Java developers?",shortAnswer:"OOP shifts programming from raw procedural data manipulation to encapsulated, self-protecting domain entities bundling State (fields) and Behavior (methods), guaranteeing data integrity, maintainability, and scalability.",explanation:"Mastery of OOP vs Procedural paradigm shift.",hint:"OOP bundles State and Behavior into self-protecting entities, guaranteeing domain invariants.",level:"basic",codeExample:"// Summary: Procedural (Decoupled & Fragile) vs OOP (Encapsulated & Robust)"},{question:"What is the next topic (Topic 1) in Module 002_001?",shortAnswer:"Real-world modeling: mapping entities to State (fields) and Behavior (methods).",explanation:"Topic 1 dives into domain modeling mapping real-world physical and conceptual entities.",hint:"Real-world modeling: mapping entities to State (fields) and Behavior (methods).",level:"basic",codeExample:"// Topic 1: Real-World Modeling: State & Behavior"},{question:"How does Java 21 Pattern Matching with Records enhance OOP domain modeling?",shortAnswer:"It allows safe, type-exhaustive decomposition of domain entities inside switch expressions without manual casting or brittle `instanceof` cascades.",explanation:"Modern pattern matching in OOP.",hint:"Enables declarative deconstruction of domain objects in switch expressions.",level:"advanced",codeExample:"if (entity instanceof BankAccount(int id, String name, double bal)) { ... }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowOop {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-op {
            animation: glowOop 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Segment 2 · OOP Core Mechanics"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Introduction to Object-Oriented Programming (OOP) vs. Procedural Programming"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Welcome to Segment 2! Transition from procedural step-by-step function routines to the enterprise standard of Object-Oriented Programming: understanding why procedural global data leads to state corruption, how OOP bundles ",e.jsx("code",{className:"text-sky-300 font-mono",children:"State (fields)"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Behavior (methods)"})," into cohesive classes, and enforcing domain invariants via Data Hiding."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," The Fundamental Paradigm Shift"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"In procedural programming (like C), data structures and functions live apart. In Object-Oriented Programming (OOP), objects represent self-protecting entities that control their own state:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-sm mb-2",children:"1. Procedural Paradigm (Decoupled Data)"}),e.jsx("p",{className:"text-rose-300 mb-1",children:"int[] balances; void deposit(int id, double amt);"}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["Data is stored in global parallel arrays or structs. Any external code can maliciously or accidentally set ",e.jsx("code",{className:"text-rose-300 font-mono",children:"balances[0] = -50000.0"})," without validation."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-2",children:"2. OOP Paradigm (Encapsulated Entity)"}),e.jsx("p",{className:"text-emerald-300 mb-1",children:"class BankAccount { private double balance; }"}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["State is marked ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"private"}),". All interactions occur through validated methods (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"deposit()"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"withdraw()"}),"), making state corruption impossible."]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Barrackpore Account Ledger):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," created an account with ₹25,000. When he attempted to withdraw ₹50,000, the encapsulated ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"withdraw()"})," method rejected the transaction safely, keeping his remaining balance at ",e.jsx("code",{className:"text-emerald-400 font-semibold",children:"₹18,000.00"})," after valid ₹12,000 withdrawal!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Procedural Vulnerability vs. OOP Encapsulation Architecture"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing how OOP wraps private data within an impenetrable validated method barrier:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"OOP vs Procedural Architecture Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradProc",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#ef4444"}),e.jsx("stop",{offset:"100%",stopColor:"#991b1b"})]}),e.jsxs("linearGradient",{id:"gradOop",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]})]}),e.jsx("rect",{x:"30",y:"30",width:"390",height:"215",rx:"10",fill:"#0f172a",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("text",{x:"225",y:"55",fill:"#f87171",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"1. PROCEDURAL: DECOUPLED & VULNERABLE"}),e.jsx("rect",{x:"45",y:"70",width:"360",height:"40",rx:"4",fill:"#450a0a"}),e.jsx("text",{x:"55",y:"90",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:"Global Arrays : accountNumbers[], balances[]"}),e.jsx("text",{x:"55",y:"103",fill:"#fecaca",fontSize:"9",children:"Data is exposed globally with zero access protection"}),e.jsx("rect",{x:"45",y:"120",width:"360",height:"40",rx:"4",fill:"#450a0a"}),e.jsx("text",{x:"55",y:"140",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:"Functions     : deposit(), withdraw()"}),e.jsx("text",{x:"55",y:"153",fill:"#fecaca",fontSize:"9",children:"Functions operate externally on raw array slots"}),e.jsx("text",{x:"225",y:"215",fill:"#f87171",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"❌ Any code can corrupt balances[i] = -99999.0"}),e.jsx("rect",{x:"450",y:"30",width:"400",height:"215",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"650",y:"55",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"2. OOP: ENCAPSULATED SELF-PROTECTING ENTITY"}),e.jsx("rect",{x:"465",y:"70",width:"370",height:"50",rx:"6",fill:"#022c22"}),e.jsx("text",{x:"475",y:"92",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"PRIVATE STATE (Hidden from External World)"}),e.jsx("text",{x:"475",y:"108",fill:"#6ee7b7",fontSize:"9",fontFamily:"monospace",children:"private int accountNumber; private double balanceInr;"}),e.jsx("rect",{x:"465",y:"130",width:"370",height:"50",rx:"6",fill:"#064e3b"}),e.jsx("text",{x:"475",y:"152",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"PUBLIC VALIDATED BEHAVIOR (Guarded Gateway)"}),e.jsx("text",{x:"475",y:"168",fill:"#6ee7b7",fontSize:"9",fontFamily:"monospace",children:"public void deposit(amt); public boolean withdraw(amt);"}),e.jsx("text",{x:"650",y:"225",fill:"#fef08a",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"✓ Invariants Guaranteed: Balance never negative!"}),e.jsx("text",{x:"440",y:"265",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"OOP protects business rules by encapsulating private state behind public validating method gateways."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Procedural vs. Object-Oriented Architecture Matrix"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Architectural Dimension"}),e.jsx("th",{className:"p-3 font-semibold text-rose-400",children:"Procedural Paradigm (C / Pascal)"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Object-Oriented Paradigm (Java)"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Core Advantage in OOP"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Organization Unit"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Functions / Procedures"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Classes & Objects"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Direct mapping to real-world domain models"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Data Security"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Global & Unprotected"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Encapsulated via `private`"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Eliminates accidental state corruption"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Coupling & Cohesion"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Tight coupling, low cohesion"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Loose coupling, high cohesion"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Easy to maintain, test, and scale"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Code Reusability"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Function copying / libraries"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Inheritance & Polymorphism"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Extensible without modifying existing code"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"OopVsProceduralFoundationsDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program contrasts the procedural banking model with an encapsulated OOP BankAccount entity."}),e.jsx(t,{fileModule:r,title:"OopVsProceduralFoundationsDemo.java",highlightLines:[18,24,34,38,41,51,60,78,86,95]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Making Fields Public (Bags of Data Anti-Pattern)"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"public class Account { public double balance; }"})," destroys encapsulation. External callers can bypass all business rules and set negative balances. Always keep fields ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"private"}),"!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Validate Domain Invariants at Ingress"]}),e.jsx("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:"Enforce all business invariants (non-negative amounts, positive account IDs, non-null names) inside constructors and mutator methods before modifying object state."})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why is an Object described as having an Identity, State, and Behavior?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Memory Architecture! Two different BankAccount objects can have the exact same state (e.g. ₹25,000 balance and holder name “Swadeep”), but they reside at ",e.jsx("strong",{children:"different Heap memory addresses"}),", giving each object its own distinct Identity!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"OOP vs Procedural FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 002_001 Topic 0: OOP vs Procedural Programming",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_001_topic0_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{note:"Welcome Swadeep, Tuhina, Abhronila, and Debangshu to Segment 2: Object-Oriented Programming Deep Dive! You are now stepping into professional enterprise software design. In Topic 1, we master Real-World Domain Modeling: Mapping Entities to State and Behavior! — Sukanta Hui"})})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * File: RealWorldDomainModelingDemo.java\r
 * Module: 002_001_classes-objects-memory-and-encapsulation (Topic 1)\r
 * Description: Demonstrates Real-World Domain Modeling in Java:\r
 *              1. Mapping real-world physical/conceptual entities to State (fields) & Behavior (methods)\r
 *              2. Entity 1: Student (Roll, name, GPA, attendance, honors eligibility)\r
 *              3. Entity 2: Course (Course code, title, max capacity, enrollment validation)\r
 *              4. Entity 3: FacultyMentor (Mentor ID, name, assigned students, payout in ₹)\r
 *              for campus academic administration at Coder & AccoTax Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class RealWorldDomainModelingDemo {\r
\r
    // =========================================================================\r
    // ENTITY 1: Student (State & Behavior Mapping)\r
    // =========================================================================\r
    public static class Student {\r
        // STATE (Attributes / Fields)\r
        private final int rollNumber;\r
        private final String studentName;\r
        private double attendancePercentage;\r
        private double gradePointAverage; // GPA on 10.0 scale\r
\r
        public Student(int rollNumber, String studentName, double attendance, double gpa) {\r
            if (rollNumber <= 0) throw new IllegalArgumentException("Roll number must be positive");\r
            this.rollNumber = rollNumber;\r
            this.studentName = Objects.requireNonNull(studentName, "Student name cannot be null");\r
            setAttendancePercentage(attendance);\r
            setGradePointAverage(gpa);\r
        }\r
\r
        // BEHAVIOR (Operations / Methods)\r
        public boolean isEligibleForHonors() {\r
            return this.gradePointAverage >= 9.0 && this.attendancePercentage >= 85.0;\r
        }\r
\r
        public void recordAttendance(boolean present) {\r
            // Adjust attendance percentage\r
            if (present && this.attendancePercentage < 100.0) {\r
                this.attendancePercentage = Math.min(100.0, this.attendancePercentage + 1.0);\r
            } else if (!present && this.attendancePercentage > 0.0) {\r
                this.attendancePercentage = Math.max(0.0, this.attendancePercentage - 1.0);\r
            }\r
        }\r
\r
        public void setAttendancePercentage(double attendance) {\r
            if (attendance < 0.0 || attendance > 100.0) {\r
                throw new IllegalArgumentException("Attendance must be between 0 and 100: " + attendance);\r
            }\r
            this.attendancePercentage = attendance;\r
        }\r
\r
        public void setGradePointAverage(double gpa) {\r
            if (gpa < 0.0 || gpa > 10.0) {\r
                throw new IllegalArgumentException("GPA must be between 0.0 and 10.0: " + gpa);\r
            }\r
            this.gradePointAverage = gpa;\r
        }\r
\r
        public int getRollNumber() { return rollNumber; }\r
        public String getStudentName() { return studentName; }\r
        public double getAttendancePercentage() { return attendancePercentage; }\r
        public double getGradePointAverage() { return gradePointAverage; }\r
\r
        @Override\r
        public String toString() {\r
            return String.format("Student #%03d (%s) | Attendance: %.1f%% | GPA: %.2f/10.0 | Honors: %s",\r
                    rollNumber, studentName, attendancePercentage, gradePointAverage,\r
                    isEligibleForHonors() ? "YES ✓" : "NO");\r
        }\r
    }\r
\r
    // =========================================================================\r
    // ENTITY 2: Course (Capacity Invariant & Enrollment Behavior)\r
    // =========================================================================\r
    public static class Course {\r
        // STATE\r
        private final String courseCode;\r
        private final String courseTitle;\r
        private final double tuitionFeeInr;\r
        private final int maxCapacity;\r
        private final List<Student> enrolledStudents;\r
\r
        public Course(String courseCode, String courseTitle, double fee, int maxCapacity) {\r
            this.courseCode = Objects.requireNonNull(courseCode, "courseCode cannot be null");\r
            this.courseTitle = Objects.requireNonNull(courseTitle, "courseTitle cannot be null");\r
            if (fee < 0.0) throw new IllegalArgumentException("Fee cannot be negative");\r
            if (maxCapacity <= 0) throw new IllegalArgumentException("Capacity must be positive");\r
            this.tuitionFeeInr = fee;\r
            this.maxCapacity = maxCapacity;\r
            this.enrolledStudents = new ArrayList<>();\r
        }\r
\r
        // BEHAVIOR\r
        public boolean enrollStudent(Student student) {\r
            Objects.requireNonNull(student, "student cannot be null");\r
            if (isFull()) {\r
                System.out.printf("  [ENROLLMENT FAILED] %s is at full capacity (%d/%d seats filled)%n",\r
                        this.courseTitle, enrolledStudents.size(), maxCapacity);\r
                return false;\r
            }\r
            enrolledStudents.add(student);\r
            System.out.printf("  [ENROLLMENT SUCCESS] Enrolled %s into %s (#%03d)%n",\r
                    student.getStudentName(), this.courseTitle, student.getRollNumber());\r
            return true;\r
        }\r
\r
        public boolean isFull() {\r
            return enrolledStudents.size() >= maxCapacity;\r
        }\r
\r
        public int getRemainingSeats() {\r
            return maxCapacity - enrolledStudents.size();\r
        }\r
\r
        public double calculateTotalCollectedTuitionInr() {\r
            return enrolledStudents.size() * tuitionFeeInr;\r
        }\r
\r
        public String getCourseTitle() { return courseTitle; }\r
        public List<Student> getEnrolledStudents() { return List.copyOf(enrolledStudents); }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 1 REAL-WORLD DOMAIN MODELING");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        System.out.println("--- 1. MODELING STUDENT ENTITIES (STATE & BEHAVIOR) ---\\n");\r
        Student s1 = new Student(101, "Swadeep", 92.0, 9.4);\r
        Student s2 = new Student(102, "Tuhina", 95.0, 9.8);\r
        Student s3 = new Student(103, "Abhronila", 88.0, 8.7);\r
        Student s4 = new Student(104, "Debangshu", 82.0, 7.9);\r
\r
        List<Student> batch = List.of(s1, s2, s3, s4);\r
        for (Student s : batch) {\r
            System.out.println("  " + s);\r
        }\r
\r
        System.out.println("\\n--- 2. MODELING COURSE ENTITY & ENROLLMENT BEHAVIOR ---\\n");\r
        Course javaCourse = new Course("CS-301", "Full Stack Java & Microservices", 25000.0, 3);\r
\r
        javaCourse.enrollStudent(s1);\r
        javaCourse.enrollStudent(s2);\r
        javaCourse.enrollStudent(s3);\r
        javaCourse.enrollStudent(s4); // Should fail: max capacity is 3!\r
\r
        System.out.printf("%n  Course Status : %s | Remaining Seats: %d | Total Tuition: ₹%,.2f%n%n",\r
                javaCourse.getCourseTitle(),\r
                javaCourse.getRemainingSeats(),\r
                javaCourse.calculateTotalCollectedTuitionInr());\r
\r
        System.out.println("================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. Real-world modeling expresses entities as State (fields) and Behavior (methods).");\r
        System.out.println("2. Validate state transitions (e.g. GPA range 0..10, attendance 0..100) in mutators.");\r
        System.out.println("3. Behavior methods enforce domain business rules (e.g. course capacity limits).");\r
        System.out.println("4. Return unmodifiable defensive copies (List.copyOf) to protect internal lists.");\r
        System.out.println("================================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
TOPIC 1: Real-World Domain Modeling: Mapping Entities to State & Behavior\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. REAL-WORLD DOMAIN MODELING CONCEPTS\r
--------------------------------------------------------------------------------\r
- Real-World Entity → Software Class Blueprint:\r
  * STATE (Attributes / Fields)   : What the entity holds (e.g. roll, name, gpa, balance).\r
  * BEHAVIOR (Operations / Methods): What the entity does / computes (e.g. enroll(), withdraw()).\r
\r
- Rich Domain Model vs Anemic Model:\r
  * Rich Domain Model (Best Practice): Class contains both data and validating business methods.\r
  * Anemic Model (Anti-pattern)      : Class has only dumb getters/setters with zero business logic.\r
\r
- Modeling Relationships:\r
  * IS-A  : Inheritance / Specialization (GraduateStudent IS-A Student).\r
  * HAS-A : Composition / Aggregation (Course HAS-A List<Student>).\r
\r
- Defensive State Protection:\r
  * Return unmodifiable defensive copies (List.copyOf) to prevent external tampering.\r
  * Enforce domain bounds (e.g. GPA 0.0..10.0, Attendance 0..100) inside mutators.\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] State = private instance fields; Behavior = public methods.\r
[✓] Command-Query Separation: Query computes; Command mutates.\r
[✓] In Topic 2, we master Class Definition: Syntax, Anatomy & Naming Conventions!\r
================================================================================\r
`,h=[{question:"What is Real-World Domain Modeling in Object-Oriented Programming?",shortAnswer:"The process of identifying real-world business entities (e.g. Student, Course, BankAccount) and translating their attributes into **State (Fields)** and their capabilities into **Behavior (Methods)**.",explanation:"Core definition of domain modeling.",hint:"Mapping real-world entities to State (fields) and Behavior (methods).",level:"basic",codeExample:"// Student → State: roll, name, gpa | Behavior: isEligibleForHonors()"},{question:"What constitutes the 'State' of an object in Java?",shortAnswer:"The collection of instance variables (fields) stored inside the object's Heap memory at any given point in time.",explanation:"Object state definition.",hint:"The values stored in an object's instance fields.",level:"basic",codeExample:"private double gradePointAverage; private double attendancePercentage;"},{question:"What constitutes the 'Behavior' of an object in Java?",shortAnswer:"The set of instance methods that operate on and modify the object's internal state or compute results based on that state.",explanation:"Object behavior definition.",hint:"The methods that execute actions or compute results using object state.",level:"basic",codeExample:"public boolean isEligibleForHonors() { return gpa >= 9.0; }"},{question:"In the Coder & AccoTax Barrackpore lab, what criteria defined honors eligibility for a Student?",shortAnswer:"A GPA of at least **9.0/10.0** AND attendance of at least **85.0%**.",explanation:"Honors eligibility business rule.",hint:"GPA >= 9.0 and Attendance >= 85.0%.",level:"basic",codeExample:"return this.gradePointAverage >= 9.0 && this.attendancePercentage >= 85.0;"},{question:"In the Coder & AccoTax Barrackpore lab, which students qualified for Honors?",shortAnswer:"**Swadeep** (GPA 9.4, 92% attendance) and **Tuhina** (GPA 9.8, 95% attendance).",explanation:"Student honors verification.",hint:"Swadeep and Tuhina.",level:"basic",codeExample:"s1.isEligibleForHonors() → true | s2.isEligibleForHonors() → true"},{question:"Why did Abhronila (GPA 8.7) and Debangshu (GPA 7.9) NOT qualify for Honors?",shortAnswer:"Because their GPAs were below the required 9.0 minimum threshold.",explanation:"Honors disqualification verification.",hint:"GPA was below 9.0.",level:"basic",codeExample:"s3.isEligibleForHonors() → false (GPA 8.7 < 9.0)"},{question:"In the Coder & AccoTax Barrackpore lab, what happened when attempting to enroll student 4 (Debangshu) into a course with max capacity 3?",shortAnswer:"The enrollment method rejected the request with an `[ENROLLMENT FAILED]` message because `enrolledStudents.size() >= maxCapacity`.",explanation:"Capacity constraint domain invariant.",hint:"Rejected safely because the course reached its maximum capacity of 3 seats.",level:"basic",codeExample:"javaCourse.enrollStudent(s4) → false (Capacity full)"},{question:"What is an 'Anemic Domain Model' anti-pattern?",shortAnswer:"A class that contains only public fields or getters/setters with ZERO business logic or behavior, reducing objects to dumb data holders while logic is scattered in external service classes.",explanation:"Anemic domain model anti-pattern.",hint:"Classes containing only data fields without business behavior methods.",level:"intermediate",codeExample:"// Anti-pattern: Student with only getters/setters and zero domain methods"},{question:"What is a 'Rich Domain Model' in OOP?",shortAnswer:"A class that encapsulates both its data and its business logic, containing self-validating behavior methods (`enrollStudent()`, `isEligibleForHonors()`).",explanation:"Rich domain model definition.",hint:"Classes bundling data with business behavior and domain rules.",level:"intermediate",codeExample:"// Rich Model: Course validates capacity directly inside enrollStudent()"},{question:"Why should `getEnrolledStudents()` return `List.copyOf(enrolledStudents)` instead of the raw list?",shortAnswer:"Returning `List.copyOf()` creates an unmodifiable **defensive copy**, preventing external callers from clearing or modifying the course enrollment list without going through `enrollStudent()`.",explanation:"Defensive copying for collection fields.",hint:"Prevents external callers from modifying internal list state directly.",level:"intermediate",codeExample:"public List<Student> getEnrolledStudents() { return List.copyOf(enrolledStudents); }"},{question:"In the Coder & AccoTax Barrackpore lab, what was the total collected tuition for 3 enrolled students at ₹25,000 fee?",shortAnswer:"$3 \\times ₹25,000 =$ **₹75,000.00**.",explanation:"Tuition collection calculation.",hint:"₹75,000.00.",level:"basic",codeExample:"3 * 25000 = 75,000.00"},{question:"What is the difference between an Attribute and a Property in Java?",shortAnswer:"An **Attribute** is an internal instance field; a **Property** is a characteristic exposed externally via getter/setter accessor methods (following JavaBeans convention).",explanation:"Attribute vs Property distinction.",hint:"Attribute is the internal field; Property is exposed via getter/setter.",level:"basic",codeExample:"private double gpa; // Attribute | public double getGpa() // Property"},{question:"How does domain modeling help identify whether a relationship is 'IS-A' or 'HAS-A'?",shortAnswer:"**IS-A** represents Inheritance / Specialization (e.g. `GraduateStudent IS-A Student`); **HAS-A** represents Composition / Aggregation (e.g. `Course HAS-A List<Student>`).",explanation:"IS-A vs HAS-A modeling relationships.",hint:"IS-A = Inheritance; HAS-A = Composition.",level:"basic",codeExample:"Course has-a List<Student> (Composition)"},{question:"Why should setters enforce boundary constraints (e.g. GPA between 0.0 and 10.0)?",shortAnswer:"To guarantee that the object's internal state remains valid and mathematically consistent, throwing `IllegalArgumentException` on invalid inputs.",explanation:"Mutator validation best practice.",hint:"Guarantees domain state validity by rejecting invalid numbers.",level:"basic",codeExample:"if (gpa < 0.0 || gpa > 10.0) throw new IllegalArgumentException();"},{question:"What is the `@Override` annotation on `toString()` used for?",shortAnswer:"It informs the compiler that the method is overriding `Object.toString()`, providing a human-readable text representation of the object's state.",explanation:"toString override purpose.",hint:"Provides custom human-readable text representation of object state.",level:"basic",codeExample:"@Override public String toString() { return ...; }"},{question:"Can an entity have behavior methods that do NOT mutate state?",shortAnswer:"YES! (e.g. `isEligibleForHonors()`, `isFull()`, `getRemainingSeats()`) are read-only query methods that compute conclusions based on current state.",explanation:"Query vs Command methods (CQS principle).",hint:"Yes, query methods compute results without modifying state.",level:"basic",codeExample:"public boolean isFull() { return enrolledStudents.size() >= maxCapacity; }"},{question:"In the Coder & AccoTax Barrackpore lab, what was the remaining seat count after 3 enrollments in a capacity-3 course?",shortAnswer:"`0` remaining seats.",explanation:"Seat count verification.",hint:"0.",level:"basic",codeExample:"javaCourse.getRemainingSeats() → 0"},{question:"What is the 'Command-Query Separation' (CQS) principle in OOP method design?",shortAnswer:"A method should either be a **Command** (performs an action and mutates state) OR a **Query** (computes and returns a value without mutating state), but never both.",explanation:"CQS architectural design principle.",hint:"Methods should either mutate state or return a query result, not both.",level:"intermediate",codeExample:"// Query: isFull() | Command: recordAttendance(present)"},{question:"Why is `studentName` marked `final` in the Student class?",shortAnswer:"To make the identity attribute immutable after object creation, preventing accidental reassignment of the student's name.",explanation:"Field immutability using final.",hint:"Prevents accidental reassignment after construction.",level:"basic",codeExample:"private final String studentName;"},{question:"What happens if you pass `null` as the student name to the `Student` constructor?",shortAnswer:'`Objects.requireNonNull(studentName, "...")` immediately throws a `NullPointerException` before creating an invalid object.',explanation:"Constructor null defense verification.",hint:"Throws NullPointerException with descriptive error message.",level:"basic",codeExample:"new Student(101, null, 90, 8.5) // Throws NPE"},{question:"How do you model a real-world Car entity in OOP?",shortAnswer:"State: `make`, `model`, `currentSpeedKmph`, `fuelLevelPercentage`; Behavior: `accelerate()`, `brake()`, `refuel()`, `getEngineStatus()`.",explanation:"Car entity domain mapping example.",hint:"State: make, model, speed; Behavior: accelerate, brake, refuel.",level:"basic",codeExample:"class Car { private double speed; public void accelerate() {} }"},{question:"How do you model an Employee entity in an HR Payroll system?",shortAnswer:"State: `empId`, `name`, `baseSalaryInr`, `department`, `leaveBalanceDays`; Behavior: `calculateNetMonthlySalary()`, `applyForLeave()`, `promote()`.",explanation:"Employee domain entity mapping.",hint:"State: empId, baseSalary; Behavior: calculateSalary, applyForLeave.",level:"basic",codeExample:"class Employee { private double baseSalary; public double calculateSalary() {} }"},{question:"In the Coder & AccoTax Barrackpore lab, what was Swadeep's GPA and attendance?",shortAnswer:"GPA: `9.4/10.0` | Attendance: `92.0%`.",explanation:"Swadeep student record verification.",hint:"GPA: 9.4, Attendance: 92.0%.",level:"basic",codeExample:'Student s1 = new Student(101, "Swadeep", 92.0, 9.4);'},{question:"What is 'Encapsulating What Varies' in OOP design?",shortAnswer:"Isolating parts of the system that are subject to change behind stable method interfaces so modifications do not ripple across the codebase.",explanation:"Encapsulating what varies design heuristic.",hint:"Isolating changing requirements behind stable interfaces.",level:"intermediate",codeExample:"// Business discount rules encapsulated inside computeDiscount() method"},{question:"Why should domain entity classes avoid holding UI rendering or SQL database queries directly?",shortAnswer:"To uphold the **Single Responsibility Principle (SRP)**; domain entities should only model business logic and state, leaving persistence to Repositories and UI to Views/Controllers.",explanation:"Separation of concerns in domain modeling.",hint:"Upholds Single Responsibility: entities model business rules, not SQL or UI.",level:"intermediate",codeExample:"// Repository handles database; Student handles GPA & honors logic"},{question:"In the Coder & AccoTax Barrackpore lab, what course code was assigned to Full Stack Java?",shortAnswer:'`"CS-301"`.',explanation:"Course code identifier verification.",hint:"CS-301.",level:"basic",codeExample:'new Course("CS-301", "Full Stack Java & Microservices", 25000.0, 3)'},{question:"How does `recordAttendance(boolean present)` adjust attendance percentage safely?",shortAnswer:"It increments attendance up to a maximum of 100.0% if present (`Math.min(100.0, ...)`), or decrements down to a minimum of 0.0% if absent (`Math.max(0.0, ...)`).",explanation:"Bounded arithmetic transition.",hint:"Uses Math.min(100) and Math.max(0) to keep attendance strictly within bounds.",level:"basic",codeExample:"this.attendancePercentage = Math.min(100.0, this.attendancePercentage + 1.0);"},{question:"What is the ultimate takeaway of Module 002_001 Topic 1 for Java developers?",shortAnswer:"Real-world modeling transforms business concepts into cohesive software classes: State is represented by private validated fields, and Behavior is represented by methods enforcing domain invariants.",explanation:"Mastery of real-world domain entity modeling.",hint:"State = private validated fields; Behavior = methods enforcing business invariants.",level:"basic",codeExample:"// Summary: Entity = Private State + Public Validating Behavior"},{question:"What is the next topic (Topic 2) in Module 002_001?",shortAnswer:"Class definition: syntax, anatomy, and naming conventions.",explanation:"Topic 2 breaks down class anatomy, structure, and naming rules in depth.",hint:"Class definition: syntax, anatomy, and naming conventions.",level:"basic",codeExample:"// Topic 2: Class Definition Syntax & Anatomy"},{question:"How does Java 21 Sealed Interfaces assist in domain modeling?",shortAnswer:"Sealed interfaces restrict which classes can implement or extend domain types (`permits FullTimeStudent, PartTimeStudent`), creating exhaustive domain hierarchies.",explanation:"Sealed types in domain modeling.",hint:"Restricts subtyping to an explicit, exhaustive set of domain models.",level:"advanced",codeExample:"public sealed interface AcademicEntity permits Student, Course {}"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowDomain {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-dm {
            animation: glowDomain 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Domain Modeling & Entities"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Real-World Modeling: Mapping Entities to State & Behavior"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the foundation of Object-Oriented system design: transforming real-world business concepts into cohesive software classes, mapping attributes to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"State (fields)"}),", mapping capabilities to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Behavior (methods)"}),", and maintaining domain invariants."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," State vs. Behavior in Domain Modeling"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["In software architecture, every business entity is defined by what it ",e.jsx("em",{children:"holds"})," (State) and what it ",e.jsx("em",{children:"does"})," (Behavior):"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-2",children:"1. State (Instance Attributes)"}),e.jsx("p",{className:"text-sky-300 mb-1",children:"private int roll; private double gpa;"}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["Represents the stored data values residing inside Heap memory. Kept ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"private"})," to protect domain consistency."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-2",children:"2. Behavior (Domain Operations)"}),e.jsx("p",{className:"text-emerald-300 mb-1",children:"public boolean isEligibleForHonors()"}),e.jsx("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:"Methods that execute business rules, validate state transitions, and enforce invariant boundaries (e.g. course capacity limits)."})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Barrackpore Academic Domain):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," (GPA 9.4) and ",e.jsx("strong",{children:"Tuhina"})," (GPA 9.8) qualified for Honors, while our ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Course"})," entity enrolled 3 students and safely rejected excess registration when maximum capacity was reached, collecting ",e.jsx("code",{className:"text-emerald-400 font-semibold",children:"₹75,000.00 Total Tuition"}),"!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Domain Entity Mapping & Composition Architecture"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing how real-world entities decompose into state and behavior, and aggregate into higher-order domain models:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Real World Domain Modeling Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradStud",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradCourse",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]})]}),e.jsx("rect",{x:"30",y:"30",width:"390",height:"215",rx:"10",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"225",y:"55",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"1. STUDENT ENTITY (State & Behavior)"}),e.jsx("rect",{x:"45",y:"70",width:"360",height:"40",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"90",fill:"#bae6fd",fontSize:"10",fontWeight:"bold",children:"STATE (Private Fields):"}),e.jsx("text",{x:"55",y:"103",fill:"#7dd3fc",fontSize:"9",fontFamily:"monospace",children:"rollNumber, studentName, attendance, GPA"}),e.jsx("rect",{x:"45",y:"120",width:"360",height:"40",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"140",fill:"#bae6fd",fontSize:"10",fontWeight:"bold",children:"BEHAVIOR (Public Methods):"}),e.jsx("text",{x:"55",y:"153",fill:"#7dd3fc",fontSize:"9",fontFamily:"monospace",children:"isEligibleForHonors(), recordAttendance(present)"}),e.jsx("text",{x:"225",y:"215",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Self-Contained Domain Rules & Validations"}),e.jsx("rect",{x:"450",y:"30",width:"400",height:"215",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"650",y:"55",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"2. COURSE ENTITY (Composition HAS-A)"}),e.jsx("rect",{x:"465",y:"70",width:"370",height:"40",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"475",y:"90",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"COMPOSITION (Course HAS-A List<Student>):"}),e.jsx("text",{x:"475",y:"103",fill:"#6ee7b7",fontSize:"9",fontFamily:"monospace",children:"courseCode, courseTitle, maxCapacity, tuitionFee"}),e.jsx("rect",{x:"465",y:"120",width:"370",height:"40",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"475",y:"140",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"CAPACITY INVARIANT BEHAVIOR:"}),e.jsx("text",{x:"475",y:"153",fill:"#6ee7b7",fontSize:"9",fontFamily:"monospace",children:"enrollStudent() → Rejects if enrolled >= capacity"}),e.jsx("text",{x:"650",y:"215",fill:"#fef08a",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Defensive Copying: List.copyOf(enrolledStudents)"}),e.jsx("text",{x:"440",y:"265",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Entities encapsulate state and behavior, composing complex multi-entity domain models with strict invariant rules."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Domain Modeling Patterns Matrix"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Model Pattern"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Characteristics"}),e.jsx("th",{className:"p-3 font-semibold text-purple-400",children:"Key Advantage"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Industry Verdict"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Rich Domain Model"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"State + Business Methods in Entity"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans font-bold",children:"Self-protecting invariants & high cohesion"}),e.jsx("td",{className:"p-3 text-emerald-300 font-sans font-bold",children:"Industry Best Practice (DDD)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Anemic Domain Model"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Only getters/setters; logic in services"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Simple data structure mapping"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Anti-pattern (Procedural in disguise)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Immutable Value Object"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"All fields `final`; zero mutators"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans font-bold",children:"Thread-safe, hash-safe, zero side-effects"}),e.jsx("td",{className:"p-3 text-emerald-300 font-sans font-bold",children:"Preferred for identity & money"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"RealWorldDomainModelingDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program implements rich domain modeling for Student and Course entities with capacity constraints."}),e.jsx(t,{fileModule:c,title:"RealWorldDomainModelingDemo.java",highlightLines:[21,26,33,44,52,65,75,87,98,110]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Leaking Mutable Collection References from Getters"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Returning ",e.jsx("code",{className:"text-rose-300 font-mono",children:"return this.enrolledStudents;"})," allows external callers to call ",e.jsx("code",{className:"text-rose-300 font-mono",children:"list.clear()"}),", corrupting internal state. Always return ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List.copyOf(enrolledStudents)"}),"!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Build Rich Domain Models with Cohesive Methods"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Give your entities domain methods that express real-world actions (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"enrollStudent()"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isEligibleForHonors()"}),") rather than exposing dumb setters."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“What is the difference between Command methods and Query methods?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Command-Query Separation (CQS)! A ",e.jsx("strong",{children:"Query"})," method (like ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isFull()"})," or ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"getRemainingSeats()"}),") answers a question without modifying state. A ",e.jsx("strong",{children:"Command"})," method (like ",e.jsx("code",{className:"text-sky-300 font-mono",children:"enrollStudent()"}),") mutates state. Keeping them distinct prevents unexpected side-effects!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Real-World Domain Modeling FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_001 Topic 1: Real-World Domain Modeling",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_001_topic1_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Rich domain modeling is what turns programmers into software architects. In Topic 2, we dive into Class Definition: Syntax, Anatomy, and Naming Conventions! — Sukanta Hui"})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * File: ClassDefinitionSyntaxAndAnatomyDemo.java\r
 * Module: 002_001_classes-objects-memory-and-encapsulation (Topic 2)\r
 * Description: Demonstrates the complete anatomy, syntax, and naming conventions of a Java Class:\r
 *              1. Package declaration & explicit imports\r
 *              2. Class header modifiers (access modifiers: public/package-private, non-access: final)\r
 *              3. Static class constants vs instance member fields\r
 *              4. Constructors, instance methods, and static factory methods\r
 *              5. Overridden Object methods (toString, equals, hashCode)\r
 *              for student profile management at Coder & AccoTax Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.util.Objects;\r
\r
/**\r
 * Represents the complete architectural anatomy of a standard, production-ready Java class.\r
 */\r
public final class ClassDefinitionSyntaxAndAnatomyDemo {\r
\r
    // =========================================================================\r
    // 1. STATIC CONSTANTS (Class-Level Shared State, UPPER_SNAKE_CASE)\r
    // =========================================================================\r
    public static final String ACADEMY_NAME = "Coder & AccoTax";\r
    public static final String CAMPUS_CITY = "Barrackpore";\r
    public static final double DEFAULT_MINIMUM_PASS_MARKS = 40.0;\r
\r
    // =========================================================================\r
    // 2. INNER DOMAIN ENTITY: StudentProfile (Class Anatomy Demonstration)\r
    // =========================================================================\r
    public static final class StudentProfile {\r
\r
        // --- INSTANCE FIELDS (Object State, lowerCamelCase, Private) ---\r
        private final int rollNumber;\r
        private String fullName;\r
        private String enrolledCourse;\r
        private double theoryMarks;\r
        private double practicalMarks;\r
\r
        // --- CONSTRUCTORS (Object Initialization) ---\r
        public StudentProfile(int rollNumber, String fullName, String enrolledCourse, double theory, double practical) {\r
            if (rollNumber <= 0) {\r
                throw new IllegalArgumentException("rollNumber must be positive: " + rollNumber);\r
            }\r
            this.rollNumber = rollNumber;\r
            this.fullName = Objects.requireNonNull(fullName, "fullName cannot be null");\r
            this.enrolledCourse = Objects.requireNonNull(enrolledCourse, "enrolledCourse cannot be null");\r
            setMarks(theory, practical);\r
        }\r
\r
        // --- STATIC FACTORY METHOD (Alternative Clean Instantiation) ---\r
        public static StudentProfile createFullMarksStudent(int roll, String name, String course) {\r
            return new StudentProfile(roll, name, course, 100.0, 100.0);\r
        }\r
\r
        // --- INSTANCE METHODS (Object Behavior) ---\r
        public double computeTotalMarks() {\r
            return this.theoryMarks + this.practicalMarks;\r
        }\r
\r
        public double computePercentage() {\r
            return (computeTotalMarks() / 200.0) * 100.0;\r
        }\r
\r
        public boolean hasPassed() {\r
            return this.theoryMarks >= DEFAULT_MINIMUM_PASS_MARKS\r
                    && this.practicalMarks >= DEFAULT_MINIMUM_PASS_MARKS;\r
        }\r
\r
        // --- ACCESSORS & MUTATORS (Getters & Setters with Invariants) ---\r
        public void setMarks(double theory, double practical) {\r
            if (theory < 0.0 || theory > 100.0) {\r
                throw new IllegalArgumentException("theory marks must be in [0..100]: " + theory);\r
            }\r
            if (practical < 0.0 || practical > 100.0) {\r
                throw new IllegalArgumentException("practical marks must be in [0..100]: " + practical);\r
            }\r
            this.theoryMarks = theory;\r
            this.practicalMarks = practical;\r
        }\r
\r
        public int getRollNumber() { return rollNumber; }\r
        public String getFullName() { return fullName; }\r
        public String getEnrolledCourse() { return enrolledCourse; }\r
        public double getTheoryMarks() { return theoryMarks; }\r
        public double getPracticalMarks() { return practicalMarks; }\r
\r
        // --- OVERRIDDEN OBJECT METHODS ---\r
        @Override\r
        public String toString() {\r
            return String.format("StudentProfile[#%03d | %s | %s | Theory: %.1f, Practical: %.1f | Total: %.1f (%.1f%%) | Passed: %s]",\r
                    rollNumber, fullName, enrolledCourse, theoryMarks, practicalMarks,\r
                    computeTotalMarks(), computePercentage(), hasPassed() ? "YES" : "NO");\r
        }\r
\r
        @Override\r
        public boolean equals(Object o) {\r
            if (this == o) return true;\r
            if (o == null || getClass() != o.getClass()) return false;\r
            StudentProfile that = (StudentProfile) o;\r
            return rollNumber == that.rollNumber;\r
        }\r
\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(rollNumber);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 2 CLASS DEFINITION SYNTAX & ANATOMY");\r
        System.out.println("Educator: Sukanta Hui | Location: " + CAMPUS_CITY + ", West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        System.out.println("--- 1. INSTANTIATING OBJECTS USING STANDARD CONSTRUCTOR ---\\n");\r
        StudentProfile swadeep = new StudentProfile(101, "Swadeep", "Full Stack Java", 92.0, 96.0);\r
        StudentProfile tuhina  = new StudentProfile(102, "Tuhina", "Data Structures & Java", 98.0, 95.0);\r
        StudentProfile debangshu = new StudentProfile(104, "Debangshu", "Java Microservices", 78.0, 84.0);\r
\r
        System.out.println("  " + swadeep);\r
        System.out.println("  " + tuhina);\r
        System.out.println("  " + debangshu);\r
\r
        System.out.println("\\n--- 2. STATIC FACTORY METHOD CREATION ---\\n");\r
        StudentProfile perfectStudent = StudentProfile.createFullMarksStudent(103, "Abhronila", "Java Core Pro");\r
        System.out.println("  Factory Created: " + perfectStudent);\r
\r
        System.out.println("\\n--- 3. EQUALITY & HASHCODE VERIFICATION ---\\n");\r
        StudentProfile swadeepDuplicate = new StudentProfile(101, "Swadeep Hui", "Full Stack Java", 90.0, 90.0);\r
        System.out.printf("  swadeep.equals(swadeepDuplicate) [Same Roll #101] : %s%n",\r
                swadeep.equals(swadeepDuplicate) ? "✓ EQUAL (true)" : "❌ NOT EQUAL");\r
        System.out.printf("  swadeep == swadeepDuplicate [Memory Address Check]   : %s%n%n",\r
                (swadeep == swadeepDuplicate) ? "SAME ADDRESS" : "❌ DIFFERENT HEAP ADDRESSES (false)");\r
\r
        System.out.println("================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. A Java Class consists of 8 anatomical sections from package to overridden Object methods.");\r
        System.out.println("2. Types use UpperCamelCase; methods & fields use lowerCamelCase; constants use UPPER_SNAKE_CASE.");\r
        System.out.println("3. Static factory methods provide readable, self-documenting object construction.");\r
        System.out.println("4. Override equals() & hashCode() together to ensure correct behavior in Collections.");\r
        System.out.println("================================================================================");\r
    }\r
}\r
`,u=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
TOPIC 2: Class Definition: Syntax, Anatomy, and Naming Conventions\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPLETE ANATOMY OF A JAVA CLASS\r
--------------------------------------------------------------------------------\r
- Section 1: Package declaration (e.g. package com.coderaccotax.javatutorial.oop;)\r
- Section 2: Explicit specific imports (e.g. import java.util.Objects;)\r
- Section 3: Class Header & Modifiers ([public/package-private] [final/abstract] class Name)\r
- Section 4: Static Constants (UPPER_SNAKE_CASE e.g. DEFAULT_MINIMUM_PASS_MARKS = 40.0)\r
- Section 5: Instance Fields (private state: rollNumber, fullName, marks)\r
- Section 6: Constructors & Static Factory Methods (Object initialization with guards)\r
- Section 7: Instance Methods (Domain behavior: computeTotalMarks(), hasPassed())\r
- Section 8: Accessors/Mutators & Object Overrides (toString(), equals(), hashCode())\r
\r
2. KEY INVARIANTS\r
--------------------------------------------------------------------------------\r
[✓] Top-level classes can ONLY be 'public' or 'package-private' (never private/protected).\r
[✓] Public class name MUST match the .java file name exactly.\r
[✓] '==' checks memory addresses; '.equals()' checks logical field equality.\r
[✓] Always override 'hashCode()' whenever you override 'equals()'!\r
[✓] In Topic 3, we master Object Instantiation using the 'new' Keyword!\r
================================================================================\r
`,x=[{question:"What is the complete syntax anatomy of a standard Java Class declaration?",shortAnswer:"`[Access Modifier] [Non-Access Modifiers] class ClassName [extends Superclass] [implements Interface1, Interface2] { ... }`",explanation:"Class header syntax grammar.",hint:"Modifiers + class + ClassName + extends + implements + { body }.",level:"basic",codeExample:"public final class StudentProfile extends Person implements Serializable { ... }"},{question:"What are the 8 standard architectural sections inside a well-structured Java class?",shortAnswer:"1. Package declaration, 2. Import statements, 3. Class header/modifiers, 4. Static constants, 5. Instance fields, 6. Constructors, 7. Instance & static methods, 8. Overridden Object methods (`toString`, `equals`, `hashCode`).",explanation:"The 8 architectural sections of a Java class.",hint:"Package, Imports, Class Header, Constants, Fields, Constructors, Methods, Object overrides.",level:"basic",codeExample:"// Package → Imports → Class → Constants → Fields → Constructors → Methods → Overrides"},{question:"What are the allowed Top-Level Class Access Modifiers in Java?",shortAnswer:"Only **`public`** or **default (package-private)**. (Top-level classes CANNOT be `private` or `protected`).",explanation:"Top-level class visibility constraints.",hint:"Only public and package-private (no modifier) are allowed for top-level classes.",level:"basic",codeExample:"public class PublicClass {} | class PackagePrivateClass {}"},{question:"What happens if a `.java` file contains a `public class Foo`?",shortAnswer:"The source file MUST be named identically as `Foo.java`; otherwise, the Java compiler raises an error (`error: class Foo is public, should be declared in a file named Foo.java`).",explanation:"Public class file naming invariant.",hint:"Source file name must match the public class name exactly.",level:"basic",codeExample:"public class StudentProfile {} // File MUST be StudentProfile.java"},{question:"Can a single Java source file contain MULTIPLE top-level classes?",shortAnswer:"YES! But **at most ONE class can be declared `public`**; all other top-level classes must be package-private (default visibility).",explanation:"Multiple top-level classes in a single file rule.",hint:"Yes, but at most one class can be public.",level:"basic",codeExample:"public class MainClass {} class HelperClass {} // Legal in MainClass.java"},{question:"What is the naming convention for Class and Record identifiers?",shortAnswer:"**UpperCamelCase** (PascalCase), using descriptive nouns (e.g. `StudentProfile`, `PaymentGateway`, `CourseEnrollmentManager`).",explanation:"Class identifier naming standard.",hint:"UpperCamelCase with initial capital letters for each word.",level:"basic",codeExample:"public class StudentProfile { ... }"},{question:"What does the `final` non-access modifier do when applied to a Class header?",shortAnswer:"It prevents the class from being **subclassed or inherited** by any other class (e.g. `java.lang.String` and `java.lang.Math` are `final`).",explanation:"Final class semantics.",hint:"Prevents inheritance; the class cannot be extended.",level:"basic",codeExample:"public final class ImmutableRecord {}"},{question:"What is a 'Static Factory Method' and why is it useful?",shortAnswer:"A static method that returns an instance of the class (e.g. `createFullMarksStudent(...)`); unlike constructors, they have descriptive names and can return cached instances or subtypes.",explanation:"Static factory methods (Effective Java Item 1).",hint:"Named static method returning an object instance with clear intent.",level:"intermediate",codeExample:"public static StudentProfile createFullMarksStudent(int roll, String name, String course)"},{question:"In the Coder & AccoTax Barrackpore lab, what was the result of comparing `swadeep.equals(swadeepDuplicate)`?",shortAnswer:"`true` (because both objects shared the same roll number `#101` as defined in `equals()`).",explanation:"Overridden equals() method verification.",hint:"true (logical equality based on rollNumber).",level:"basic",codeExample:"swadeep.equals(swadeepDuplicate) → true"},{question:"In the Coder & AccoTax Barrackpore lab, what was the result of `swadeep == swadeepDuplicate`?",shortAnswer:"`false` (because `swadeep` and `swadeepDuplicate` were created with `new` and reside at **different Heap memory addresses**).",explanation:"Reference address vs logical equality.",hint:"false (different memory addresses in Heap).",level:"basic",codeExample:"swadeep == swadeepDuplicate → false"},{question:"Why must `hashCode()` ALWAYS be overridden whenever `equals()` is overridden?",shortAnswer:"To uphold the **General Contract of hashCode**: If two objects are equal according to `equals()`, they **MUST produce the exact same integer hash code**; otherwise, hash collections (`HashMap`, `HashSet`) will lose elements.",explanation:"equals and hashCode contract.",hint:"Equal objects must have equal hash codes to work correctly in HashMaps/HashSets.",level:"intermediate",codeExample:"@Override public int hashCode() { return Objects.hash(rollNumber); }"},{question:"What is the difference between a Member Field and a Local Variable?",shortAnswer:"**Member Fields** belong to the class/object and reside in Heap memory with default initial values; **Local Variables** belong to a method frame, reside on the Stack, and have NO default values.",explanation:"Field vs Local variable lifecycle.",hint:"Fields live on Heap with default values; Local variables live on Stack without defaults.",level:"basic",codeExample:"private double theoryMarks; // Field | int temp = 0; // Local"},{question:"In the Coder & AccoTax Barrackpore lab, what was Swadeep's total percentage across theory (92.0) and practical (96.0)?",shortAnswer:"$(92.0 + 96.0) / 200 \\times 100 = 188.0 / 200 \\times 100 =$ **94.0%**.",explanation:"Student profile calculation verification.",hint:"94.0%.",level:"basic",codeExample:"computePercentage() → 94.0%"},{question:"What is the purpose of the `this` keyword inside instance methods and constructors?",shortAnswer:"`this` is a reference to the **current object instance** executing the method or constructor, used to resolve variable shadowing or invoke constructors.",explanation:"this keyword definition.",hint:"Reference to the current object instance.",level:"basic",codeExample:"this.rollNumber = rollNumber;"},{question:"Can an `abstract` class be declared `final` in Java?",shortAnswer:"NO! `abstract` requires subclasses to implement it, while `final` prohibits subclassing; combining them is a direct contradiction and triggers a compile-time error.",explanation:"Illegal modifier combination.",hint:"No, abstract and final are mutually exclusive.",level:"basic",codeExample:"// Compile error: illegal combination of modifiers: abstract and final"},{question:"What are 'Nested Classes' in Java?",shortAnswer:"Classes defined within the body of another enclosing class: can be **Static Nested Classes** or **Non-Static Inner Classes**.",explanation:"Nested class definition.",hint:"Classes defined inside another enclosing class.",level:"intermediate",codeExample:"public static final class StudentProfile { ... }"},{question:"In the Coder & AccoTax Barrackpore lab, what was the minimum pass marks defined by the static constant?",shortAnswer:"**40.0 marks** (`DEFAULT_MINIMUM_PASS_MARKS = 40.0`).",explanation:"Static constant value verification.",hint:"40.0 marks.",level:"basic",codeExample:"public static final double DEFAULT_MINIMUM_PASS_MARKS = 40.0;"},{question:"What is the return type of a Constructor in Java?",shortAnswer:"Constructors have **NO return type** (not even `void`). If you add `void Foo()`, Java treats it as a standard method, NOT a constructor.",explanation:"Constructor signature rules.",hint:"Constructors have no return type, not even void.",level:"basic",codeExample:"public StudentProfile(...) // No return type"},{question:"What is a 'POJO' (Plain Old Java Object)?",shortAnswer:"A standard Java class unencumbered by framework-specific annotations, interfaces, or inheritance hierarchies, typically having private fields and getters/setters.",explanation:"POJO definition.",hint:"Plain Old Java Object with private fields and standard accessors.",level:"basic",codeExample:"// Simple POJO representing domain state"},{question:"Why should `Objects.hash()` be used to implement `hashCode()`?",shortAnswer:"`Objects.hash(field1, field2)` generates a robust, well-distributed 31-multiplier hash code handling nulls safely in a single clean call.",explanation:"Objects.hash utility benefits.",hint:"Computes robust well-distributed hash codes handling nulls automatically.",level:"basic",codeExample:"return Objects.hash(rollNumber, fullName);"},{question:"In the Coder & AccoTax Barrackpore lab, what were Abhronila's marks when created via the factory method?",shortAnswer:"Theory: `100.0`, Practical: `100.0` (Total: 200.0, 100.0%).",explanation:"Factory method marks verification.",hint:"100.0 Theory, 100.0 Practical.",level:"basic",codeExample:'StudentProfile.createFullMarksStudent(103, "Abhronila", "Java Core Pro")'},{question:"What is the JavaBean naming convention for boolean getters?",shortAnswer:"Prefix with **`is`** or **`has`** instead of `get` (e.g. `public boolean hasPassed()`, `public boolean isEnrolled()`).",explanation:"Boolean accessor naming convention.",hint:"Prefix boolean getters with 'is' or 'has' (e.g. hasPassed()).",level:"basic",codeExample:"public boolean hasPassed() { return ...; }"},{question:"What is 'Self-Assignment' in a constructor and how does `this` prevent it?",shortAnswer:"Writing `fullName = fullName;` assigns the parameter to itself, leaving the instance field uninitialized (`null`); `this.fullName = fullName;` assigns the parameter to the instance field.",explanation:"Self-assignment prevention with this keyword.",hint:"this.field = param distinguishes instance field from local parameter.",level:"basic",codeExample:"this.fullName = fullName; // Correct"},{question:"What happens if an invalid theory mark of `150.0` is passed to `setMarks`?",shortAnswer:"The method throws `IllegalArgumentException: theory marks must be in [0..100]: 150.0`.",explanation:"Validation exception behavior.",hint:"Throws IllegalArgumentException.",level:"basic",codeExample:"if (theory < 0.0 || theory > 100.0) throw new IllegalArgumentException(...);"},{question:"In `equals(Object o)`, why do we check `if (this == o) return true;` first?",shortAnswer:"As a fast performance optimization: if both references point to the exact same Heap memory address, they are reflexively equal, skipping field-by-field comparisons.",explanation:"Reflexive identity check optimization in equals().",hint:"Fast performance check: identical memory address means reflexive equality.",level:"intermediate",codeExample:"if (this == o) return true;"},{question:"Can a constructor be declared `private`?",shortAnswer:"YES! Private constructors prevent external instantiation, commonly used in Singleton classes, Utility classes, or classes exposing static factory methods exclusively.",explanation:"Private constructor use cases.",hint:"Yes, private constructors enforce factory methods or singleton patterns.",level:"basic",codeExample:"private StudentProfile(...) {}"},{question:"In the Coder & AccoTax Barrackpore lab, what was Debangshu's total marks (78.0 theory, 84.0 practical)?",shortAnswer:"$78.0 + 84.0 =$ **162.0 marks** (81.0%).",explanation:"Debangshu marks computation.",hint:"162.0 marks (81.0%).",level:"basic",codeExample:"78.0 + 84.0 = 162.0"},{question:"What is the ultimate takeaway of Module 002_001 Topic 2 for Java developers?",shortAnswer:"A production Java class is a structured blueprint consisting of 8 clear sections: static constants, private instance fields, robust constructors with invariant guards, domain behavior methods, validating accessors, and overridden `toString`/`equals`/`hashCode` methods.",explanation:"Mastery of class definition syntax and anatomy.",hint:"A clean class structure: constants → private fields → constructors → domain methods → equals/hashCode.",level:"basic",codeExample:"// Summary: Complete 8-part Java Class Architecture"},{question:"What is the next topic (Topic 3) in Module 002_001?",shortAnswer:"Object instantiation using the 'new' keyword.",explanation:"Topic 3 explores the low-level lifecycle and mechanics of the new keyword.",hint:"Object instantiation using the 'new' keyword.",level:"basic",codeExample:"// Topic 3: Object Instantiation using 'new' Keyword"},{question:"How does the Java 21 Record syntax compare to standard Class anatomy?",shortAnswer:"Records automatically generate private final fields, canonical constructor, accessors, `equals()`, `hashCode()`, and `toString()`, replacing 50 lines of boilerplate with a single line.",explanation:"Java Records vs standard Class comparison.",hint:"Records generate fields, constructors, accessors, and equals/hashCode automatically.",level:"intermediate",codeExample:"public record StudentProfile(int roll, String name, double gpa) {}"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowClass {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-cl {
            animation: glowClass 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Class Structure & Syntax"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Class Definition: Syntax, Anatomy, and Naming Conventions"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete architectural anatomy of a production-ready Java class: dissecting the 8 structural sections from package headers and class modifiers to static constants, private instance fields, guarded constructors, static factory methods, validating accessors, and overridden ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equals()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"hashCode()"})," contracts."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," The 8 Structural Sections of a Complete Java Class"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"A production Java class is an organized blueprint partitioned into 8 standardized sections:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"1. Header & Imports"}),e.jsx("p",{className:"text-slate-300 font-sans leading-relaxed text-xs",children:"Package declaration, specific imports, and class access modifiers."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"2. Constants & Fields"}),e.jsx("p",{className:"text-slate-300 font-sans leading-relaxed text-xs",children:"`static final` constants and `private` encapsulated instance variables."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"3. Constructors & Factory"}),e.jsx("p",{className:"text-slate-300 font-sans leading-relaxed text-xs",children:"Guarded object initialization and clean static factory methods."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30",children:[e.jsx("h3",{className:"text-amber-400 font-bold text-sm mb-1",children:"4. Methods & Overrides"}),e.jsx("p",{className:"text-slate-300 font-sans leading-relaxed text-xs",children:"Domain business methods, getters/setters, and `equals()`/`hashCode()`."})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Barrackpore Academic Records):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," created a complete student profile with 94.0% marks, ",e.jsx("strong",{children:"Abhronila"})," was instantiated via a static factory method with 100.0% marks, and our ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equals()"})," test proved that two distinct objects with Roll #101 are logically equal while residing at different Heap addresses!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Class Architecture Anatomy & Memory Equality Dissection"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Comparing the 8 class anatomy tiers with the reference equality (`==`) vs logical equality (`equals()`) memory layout:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Class Anatomy and Memory Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradAnatLeft",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradAnatRight",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]})]}),e.jsx("rect",{x:"30",y:"30",width:"390",height:"215",rx:"10",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"225",y:"55",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"1. CLASS ANATOMY (8 Sections)"}),e.jsx("rect",{x:"45",y:"70",width:"360",height:"25",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"87",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"1. package & specific imports"}),e.jsx("rect",{x:"45",y:"98",width:"360",height:"25",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"115",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"2. public final class StudentProfile"}),e.jsx("rect",{x:"45",y:"126",width:"360",height:"25",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"143",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"3. public static final String ACADEMY_NAME"}),e.jsx("rect",{x:"45",y:"154",width:"360",height:"25",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"55",y:"171",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"4. private int rollNumber; private String fullName;"}),e.jsx("text",{x:"225",y:"215",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Constructors → Domain Methods → equals/hashCode"}),e.jsx("rect",{x:"450",y:"30",width:"400",height:"215",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"650",y:"55",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"2. EQUALITY DISSECTION (== vs .equals())"}),e.jsx("rect",{x:"465",y:"70",width:"370",height:"40",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"475",y:"90",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"Stack Reference A → Heap Address 0x100 [Roll: 101]"}),e.jsx("text",{x:"475",y:"103",fill:"#6ee7b7",fontSize:"9",children:"Stack Reference B → Heap Address 0x200 [Roll: 101]"}),e.jsx("rect",{x:"465",y:"120",width:"370",height:"35",rx:"4",fill:"#450a0a"}),e.jsx("text",{x:"475",y:"142",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:"refA == refB       : FALSE (0x100 != 0x200)"}),e.jsx("rect",{x:"465",y:"165",width:"370",height:"40",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"475",y:"185",fill:"#fef08a",fontSize:"10",fontFamily:"monospace",fontWeight:"bold",children:"refA.equals(refB)  : TRUE (Both have Roll #101 ✓)"}),e.jsx("text",{x:"650",y:"225",fill:"#a7f3d0",fontSize:"9",textAnchor:"middle",children:"Logical Field Equality vs Memory Identity"}),e.jsx("text",{x:"440",y:"265",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Standard class structure ensures maintainability; overriding equals() & hashCode() guarantees correct collection behavior."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Class Modifier & Element Visibility Rules"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Class Element"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Recommended Modifier"}),e.jsx("th",{className:"p-3 font-semibold text-purple-400",children:"Naming Convention"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Core Invariant Rule"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Top-Level Class"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"`public` or default"}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:"`UpperCamelCase`"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Public class name must match `.java` file name"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Static Constants"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"`public static final`"}),e.jsx("td",{className:"p-3 text-amber-300 font-bold",children:"`UPPER_SNAKE_CASE`"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Immutable shared constants (no magic numbers)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Instance Fields"}),e.jsx("td",{className:"p-3 text-rose-300 font-bold",children:"`private`"}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:"`lowerCamelCase`"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Encapsulated state accessed only via methods"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Constructors"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"`public` (or `private`)"}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:"Matches Class Name"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"NO return type (not even `void`)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 text-sky-300 font-bold",children:"Domain Methods"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"`public`"}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:"`lowerCamelCase` verbs"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Operate on encapsulated state with validation"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"ClassDefinitionSyntaxAndAnatomyDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program defines a complete student profile class adhering to the 8 structural anatomy sections."}),e.jsx(t,{fileModule:p,title:"ClassDefinitionSyntaxAndAnatomyDemo.java",highlightLines:[20,26,32,40,48,55,62,70,83,91,100]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Overriding `equals()` Without Overriding `hashCode()`"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["If you override ",e.jsx("code",{className:"text-rose-300 font-mono",children:"equals()"})," but omit ",e.jsx("code",{className:"text-rose-300 font-mono",children:"hashCode()"}),", two logically equal objects will produce different hash buckets, breaking ",e.jsx("code",{className:"text-slate-300 font-mono",children:"HashSet"})," and ",e.jsx("code",{className:"text-slate-300 font-mono",children:"HashMap"})," lookups. Always override both together!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Use Static Factory Methods for Named Construction"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Static factory methods like ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"StudentProfile.createFullMarksStudent(...)"})," provide descriptive names and prevent constructor overloading confusion."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why can't a top-level class in Java be marked `private` or `protected`?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Accessibility Scope! A top-level class marked `private` would be accessible to no other code, rendering it completely useless to the JVM ClassLoader. Only nested inner classes can be marked `private` or `protected`!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Class Definition Anatomy FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 002_001 Topic 2: Class Definition Syntax & Anatomy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_001_topic2_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Master this 8-section blueprint structure. Every professional Java codebase in the world follows this exact anatomical layout. In Topic 3, we dive into Object Instantiation using the 'new' Keyword! — Sukanta Hui"})})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 3: Object Instantiation using the 'new' Keyword\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: The 5 Phases of Object Instantiation in Java\r
 * ----------------------------------------------------------------------------\r
 * When a statement like:\r
 *     CourseEnrollment enrollment = new CourseEnrollment(101, "Java Fullstack", 6500.00);\r
 * is executed by the JVM, the following precise sequential phases take place:\r
 *\r
 * Phase 1: Class Loading & Verification (if not already loaded)\r
 *   - The JVM ClassLoader locates CourseEnrollment.class, loads it into Metaspace,\r
 *     verifies bytecode integrity, prepares static variables with default values,\r
 *     and runs static initializer blocks <clinit>() once per classloader.\r
 *\r
 * Phase 2: Heap Memory Allocation\r
 *   - The JVM calculates the exact memory size needed in Heap (Young Generation / Eden space):\r
 *       * Object Header:\r
 *           - Mark Word (64-bit on 64-bit JVM): hash code, GC age, locking state, biased locking metadata.\r
 *           - Klass Word (32-bit with Compressed Oops, or 64-bit): pointer to Metaspace class metadata.\r
 *       * Instance Fields: storage for primitive fields and reference pointers.\r
 *       * Padding / Alignment: byte padding to ensure the object size is a multiple of 8 bytes.\r
 *\r
 * Phase 3: Default Zero-Initialization\r
 *   - The allocated Heap memory block is zero-initialized:\r
 *       * byte, short, int, long -> 0\r
 *       * float, double          -> 0.0\r
 *       * boolean                -> false\r
 *       * char                   -> '\\u0000'\r
 *       * object references      -> null\r
 *\r
 * Phase 4: Explicit Field Initializers & Instance Initializer Blocks\r
 *   - Instance variable default assignments (e.g. status = "ACTIVE") and instance initializer\r
 *     blocks { ... } execute in textual declaration order.\r
 *\r
 * Phase 5: Constructor Invocation (<init>() Method)\r
 *   - The compiler-generated <init>() method executes:\r
 *       1. super() call to parent constructor (Object constructor).\r
 *       2. Constructor parameter validation and explicit field assignments.\r
 *   - Finally, the 'new' operator produces the 64-bit/32-bit Heap memory address reference,\r
 *     which is pushed onto the current Stack frame and assigned to the reference variable.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.time.LocalDateTime;\r
import java.time.format.DateTimeFormatter;\r
\r
public class ObjectInstantiationNewKeywordDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Nested Class: CourseEnrollment (Domain Entity)\r
    // ------------------------------------------------------------------------\r
    public static class CourseEnrollment {\r
\r
        // --- Class-Level Constant (Metaspace / Class Area) ---\r
        public static final String ACADEMY_BRANCH = "Barrackpore Learning Centre";\r
        private static int totalEnrollmentsCounter = 0;\r
\r
        // Static Initializer Block (Phase 1)\r
        static {\r
            System.out.println("  [Phase 1 - Class Loading] CourseEnrollment class metadata loaded into Metaspace.");\r
            System.out.println("  [Phase 1 - Class Loading] Static initialization complete. Branch: " + ACADEMY_BRANCH);\r
        }\r
\r
        // --- Instance Fields (Heap Storage) ---\r
        // Phase 3 sets: enrollmentId=0, studentName=null, courseTitle=null, feePaid=0.0, ...\r
        // Phase 4 sets explicit initializers below:\r
        private int enrollmentId;\r
        private String studentName;\r
        private String courseTitle;\r
        private double courseFeeInr;\r
        private String enrollmentStatus = "REGISTERED"; // Phase 4 explicit field initializer\r
        private final LocalDateTime registrationTimestamp; // Must be initialized before constructor finishes\r
\r
        // Instance Initializer Block (Phase 4)\r
        {\r
            totalEnrollmentsCounter++;\r
            this.registrationTimestamp = LocalDateTime.now();\r
            System.out.println("  [Phase 4 - Instance Initializer] Instance block running for Object #" + totalEnrollmentsCounter);\r
            System.out.println("  [Phase 4 - Instance Initializer] Pre-constructor status = '" + this.enrollmentStatus + "'");\r
        }\r
\r
        // --- Constructor (Phase 5 - <init>() method execution) ---\r
        public CourseEnrollment(int enrollmentId, String studentName, String courseTitle, double courseFeeInr) {\r
            System.out.println("  [Phase 5 - Constructor] super() completed. Executing constructor body...");\r
\r
            // Defensive Validation\r
            if (enrollmentId <= 0) {\r
                throw new IllegalArgumentException("Enrollment ID must be strictly positive.");\r
            }\r
            if (studentName == null || studentName.trim().isEmpty()) {\r
                throw new IllegalArgumentException("Student name cannot be blank.");\r
            }\r
            if (courseTitle == null || courseTitle.trim().isEmpty()) {\r
                throw new IllegalArgumentException("Course title cannot be blank.");\r
            }\r
            if (courseFeeInr < 0.0) {\r
                throw new IllegalArgumentException("Course fee cannot be negative.");\r
            }\r
\r
            this.enrollmentId = enrollmentId;\r
            this.studentName = studentName.trim();\r
            this.courseTitle = courseTitle.trim();\r
            this.courseFeeInr = courseFeeInr;\r
            this.enrollmentStatus = "CONFIRMED"; // Mutate status during constructor\r
\r
            System.out.println("  [Phase 5 - Constructor] Field assignment complete for: " + this.studentName);\r
        }\r
\r
        // --- Business Behavior Methods ---\r
        public void displayEnrollmentCard() {\r
            DateTimeFormatter dtf = DateTimeFormatter.ofPattern("dd-MMM-yyyy HH:mm:ss");\r
            System.out.println("  +-----------------------------------------------------------+");\r
            System.out.printf("  | Enrollment ID  : ENR-%05d                                |\\n", enrollmentId);\r
            System.out.printf("  | Student Name   : %-39s |\\n", studentName);\r
            System.out.printf("  | Course Title   : %-39s |\\n", courseTitle);\r
            System.out.printf("  | Course Fee     : ₹%-38.2f |\\n", courseFeeInr);\r
            System.out.printf("  | Status         : %-39s |\\n", enrollmentStatus);\r
            System.out.printf("  | Branch         : %-39s |\\n", ACADEMY_BRANCH);\r
            System.out.printf("  | Registered At  : %-39s |\\n", registrationTimestamp.format(dtf));\r
            System.out.printf("  | Identity Hash  : 0x%08X (JVM Heap Identity)        |\\n", System.identityHashCode(this));\r
            System.out.println("  +-----------------------------------------------------------+");\r
        }\r
\r
        public void applyScholarshipDiscount(double percentage) {\r
            if (percentage <= 0.0 || percentage > 100.0) {\r
                System.out.println("  [Warning] Invalid scholarship percentage: " + percentage + "%");\r
                return;\r
            }\r
            double discountAmount = (this.courseFeeInr * percentage) / 100.0;\r
            this.courseFeeInr -= discountAmount;\r
            System.out.printf("  [Scholarship Applied] %s received %.1f%% discount (-₹%.2f). New Fee: ₹%.2f\\n",\r
                    this.studentName, percentage, discountAmount, this.courseFeeInr);\r
        }\r
\r
        // Accessors\r
        public int getEnrollmentId() { return enrollmentId; }\r
        public String getStudentName() { return studentName; }\r
        public String getCourseTitle() { return courseTitle; }\r
        public double getCourseFeeInr() { return courseFeeInr; }\r
        public String getEnrollmentStatus() { return enrollmentStatus; }\r
        public static int getTotalEnrollmentsCounter() { return totalEnrollmentsCounter; }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Complete Step-by-Step Instantiation Lifecycle Demonstrations\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP FOUNDATIONS: OBJECT INSTANTIATION VIA 'new' KEYWORD");\r
        System.out.println(" Educator: Sukanta Hui | Locations: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Step-by-Step 5-Phase Instantiation of Object 1 (Swadeep)\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Instantiating Object 1 (Swadeep - Barrackpore Lab)");\r
        System.out.println("Executing: CourseEnrollment swadeepEnrollment = new CourseEnrollment(1001, \\"Swadeep Paul\\", \\"Java Fullstack Enterprise\\", 8500.00);");\r
        System.out.println("Tracing 5 JVM internal lifecycle phases:\\n");\r
\r
        CourseEnrollment swadeepEnrollment = new CourseEnrollment(\r
                1001,\r
                "Swadeep Paul",\r
                "Java Fullstack Enterprise",\r
                8500.00\r
        );\r
\r
        System.out.println("\\n[Stack Reference Created]: 'swadeepEnrollment' contains Heap pointer -> 0x"\r
                + Integer.toHexString(System.identityHashCode(swadeepEnrollment)).toUpperCase());\r
        swadeepEnrollment.displayEnrollmentCard();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Instantiating Object 2 (Tuhina) - Distinct Heap Identity\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 2: Instantiating Object 2 (Tuhina - Naihati Centre)");\r
        System.out.println("Note: Class is already loaded. Phase 1 static loading is SKIPPED!\\n");\r
\r
        CourseEnrollment tuhinaEnrollment = new CourseEnrollment(\r
                1002,\r
                "Tuhina Das",\r
                "Spring Boot & Microservices",\r
                9500.00\r
        );\r
\r
        tuhinaEnrollment.applyScholarshipDiscount(15.0); // 15% Merit scholarship\r
        tuhinaEnrollment.displayEnrollmentCard();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Instantiating Object 3 (Abhronila) - Shyamnagar Centre\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Instantiating Object 3 (Abhronila - Shyamnagar Lab)");\r
\r
        CourseEnrollment abhronilaEnrollment = new CourseEnrollment(\r
                1003,\r
                "Abhronila Ray",\r
                "Advanced Data Structures & Algorithms",\r
                7500.00\r
        );\r
        abhronilaEnrollment.displayEnrollmentCard();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 4: Demonstrating Identity Separation (Memory Addresses)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 4: Memory Identity Comparison (Reference vs State)");\r
        System.out.println("Comparing Stack references using == operator (Heap memory addresses):");\r
        boolean isSameReference = (swadeepEnrollment == tuhinaEnrollment);\r
        System.out.println("  swadeepEnrollment == tuhinaEnrollment : " + isSameReference + " (Distinct Heap memory addresses)");\r
        System.out.printf("  Swadeep Heap Address Hash : 0x%08X\\n", System.identityHashCode(swadeepEnrollment));\r
        System.out.printf("  Tuhina Heap Address Hash  : 0x%08X\\n", System.identityHashCode(tuhinaEnrollment));\r
        System.out.printf("  Abhronila Heap Address Hash: 0x%08X\\n", System.identityHashCode(abhronilaEnrollment));\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 5: Anonymous Object Instantiation (Fire-and-Forget)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 5: Anonymous Object Instantiation via 'new' (No Stack Reference)");\r
        System.out.println("Executing: new CourseEnrollment(1004, \\"Debangshu Ghosh\\", \\"Python AI\\", 6000.00).displayEnrollmentCard();");\r
        System.out.println("Note: No reference variable holds this object; it becomes immediately eligible for Garbage Collection after method return.\\n");\r
\r
        new CourseEnrollment(\r
                1004,\r
                "Debangshu Ghosh",\r
                "Python AI & Data Engineering",\r
                6000.00\r
        ).displayEnrollmentCard();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 6: Total Cumulative Object Count via Static Metadata\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 6: Aggregated Class Metadata");\r
        System.out.println("Total CourseEnrollment instances created across all labs: "\r
                + CourseEnrollment.getTotalEnrollmentsCounter());\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" OBJECT INSTANTIATION DEMONSTRATION COMPLETE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 3: Object Instantiation using the 'new' Keyword\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPT: THE 'new' KEYWORD\r
   - Operator in Java used to dynamically allocate memory on the JVM Heap.\r
   - Creates a new instance of a class, executes the constructor, and returns\r
     the reference (Heap memory address) to the caller.\r
   - Syntax:\r
       ClassName refVar = new ClassName(arguments);\r
       ^-------^ ^----^   ^-^ ^------------------^\r
        Type      Stack   Operator Constructor Invocation\r
\r
2. THE 5-PHASE OBJECT INSTANTIATION LIFECYCLE:\r
   -----------------------------------------------------------------------------\r
   Phase 1: Class Loading & Static Initialization (if not already loaded)\r
            - ClassLoader loads .class into Metaspace.\r
            - Static variables initialized; static blocks <clinit>() run once.\r
   Phase 2: Heap Memory Allocation\r
            - Eden space contiguous block allocated.\r
            - Object Header: Mark Word (64-bit) + Klass Word (32/64-bit).\r
            - Space reserved for all primitive fields and reference pointers.\r
            - Memory alignment padding (8-byte boundary).\r
   Phase 3: Default Zero-Initialization\r
            - All primitive fields set to zero/false (0, 0.0, false, '\\u0000').\r
            - All reference fields set to null.\r
   Phase 4: Explicit Field Initializers & Instance Initializer Blocks\r
            - Field defaults and { ... } instance blocks execute in code order.\r
   Phase 5: Constructor Body Execution (<init> Method)\r
            - super() parent constructor runs.\r
            - Constructor parameter validation and explicit assignments occur.\r
            - Heap memory reference returned to Stack variable.\r
   -----------------------------------------------------------------------------\r
\r
3. OBJECT HEADER IN HOTSPOT JVM (64-bit):\r
   +-------------------------------------------------------------+\r
   | Mark Word (8 Bytes)   : HashCode, Age, Lock State, Biased ID |\r
   +-------------------------------------------------------------+\r
   | Klass Word (4/8 Bytes): Pointer to Metaspace Class Metadata |\r
   +-------------------------------------------------------------+\r
   | Instance Fields Data  : Primitives + References             |\r
   +-------------------------------------------------------------+\r
   | Padding (0-7 Bytes)   : 8-byte word alignment               |\r
   +-------------------------------------------------------------+\r
\r
4. STACK VS HEAP ROLES:\r
   - Stack Frame : Holds local reference variable (stores 4-byte/8-byte pointer).\r
   - Heap Memory : Holds the actual Object instance (Header + Fields).\r
   - Identity    : \`ref1 == ref2\` checks if both Stack variables point to the\r
                   EXACT same Heap memory address.\r
\r
5. ANONYMOUS OBJECTS:\r
   - Created without assigning to a reference variable.\r
   - Example: \`new CourseEnrollment(1004, "Debangshu", "AI", 6000.0).displayCard();\`\r
   - Use Case: Fire-and-forget method execution or passing as single-use parameter.\r
   - Lifecycle: Eligible for Garbage Collection immediately after statement execution.\r
\r
6. COMMON PITFALLS:\r
   - Confusing variable declaration (\`Student s;\`) with instantiation (\`new Student();\`).\r
   - Allowing \`this\` reference to escape inside a constructor before completion.\r
   - Unnecessary object creation in high-frequency loops causing Eden space churn.\r
   - Forgetting that multidimensional arrays instantiate multiple array objects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What is the primary role of the 'new' keyword in Java?",shortAnswer:"It dynamically allocates memory on the JVM Heap for an object instance and triggers constructor initialization.",explanation:"The 'new' keyword is an operator in Java responsible for requesting Heap memory from the JVM, zero-initializing instance fields, triggering constructor execution (<init> method), and returning the 32/64-bit reference address of the newly allocated object to the caller.",hint:"Think about where objects live in memory (Heap) and how their lifecycle begins.",level:"Beginner",codeExample:'CourseEnrollment student = new CourseEnrollment(101, "Swadeep Paul", "Java", 6500.0);'},{question:"What are the 5 sequential phases that occur when 'new ClassName()' is executed?",shortAnswer:"1. Class loading/verification, 2. Heap memory allocation, 3. Default zero-initialization, 4. Explicit initializers & instance blocks, 5. Constructor execution.",explanation:"If the class is not yet loaded, the JVM ClassLoader loads it into Metaspace. Then the JVM allocates Heap bytes for object header + fields, zero-fills fields (0, null, false), executes explicit field initializers and instance initializer blocks in order, and finally executes the constructor body (<init>).",hint:"Trace from disk loading down to constructor execution.",level:"Intermediate",codeExample:`// Bytecode invokes 'new', 'dup', and 'invokespecial <init>'
CourseEnrollment s = new CourseEnrollment(102, "Tuhina Das", "Spring", 8500.0);`},{question:"What does the 'new' operator actually return in Java?",shortAnswer:"A reference (memory address pointer) to the allocated object on the Heap, not the object itself.",explanation:"In Java, object variables do not hold the object's composite data. Instead, 'new' returns a 32-bit or 64-bit reference value (an address in the Heap) which is stored in the reference variable on the Thread's execution Stack frame.",hint:"Variables on the Stack hold pointers, while the actual object state lives in Heap memory.",level:"Beginner",codeExample:`CourseEnrollment ref = new CourseEnrollment(...);
// 'ref' stores 0x7FFF1234 (Heap address), not the raw fields.`},{question:"What is the structure of an Object Header in JVM HotSpot memory?",shortAnswer:"Mark Word (metadata, lock state, GC age, hash) + Klass Word (pointer to Metaspace class metadata).",explanation:"In HotSpot 64-bit JVM, the object header typically consists of an 8-byte Mark Word (storing hashcode, GC age, locking flags, biased locking thread ID) and a Klass Word (4 bytes with Compressed OOPs or 8 bytes without) pointing to the class metadata in Metaspace.",hint:"Every object has overhead bytes before its actual fields begin.",level:"Advanced",codeExample:`// Object layout in memory:
// [Mark Word: 8 bytes] [Klass Word: 4/8 bytes] [Instance Fields] [Alignment Padding]`},{question:"Can an object exist in Java without using the 'new' keyword?",shortAnswer:"Yes, via reflection (newInstance), deserialization, clone(), Unsafe, or string literals.",explanation:"While 'new' is the standard way, objects can also be instantiated via Reflection (Constructor.newInstance()), Object Deserialization (ObjectInputStream.readObject()), the clone() method, sun.misc.Unsafe.allocateInstance(), or String literal pooling by the JVM.",hint:"Think about frameworks, serialization, and prototype copying.",level:"Intermediate",codeExample:`// Reflection instantiation:
CourseEnrollment c = CourseEnrollment.class.getDeclaredConstructor().newInstance();`},{question:"What happens if JVM Heap memory is completely exhausted when 'new' is called?",shortAnswer:"The JVM triggers Garbage Collection, and if still insufficient, throws java.lang.OutOfMemoryError (OOM).",explanation:"When Heap allocation fails, the JVM initiates a synchronous Stop-the-World Garbage Collection to reclaim dead objects. If available contiguous space is still insufficient to satisfy the allocation request, the JVM throws an OutOfMemoryError: Java heap space.",hint:"It is an Error, not an Exception, representing fatal resource exhaustion.",level:"Intermediate",codeExample:`try {
    byte[] hugeArray = new byte[Integer.MAX_VALUE - 2];
} catch (OutOfMemoryError e) {
    System.err.println("Heap exhausted: " + e.getMessage());
}`},{question:"What is default zero-initialization during object instantiation?",shortAnswer:"The JVM sets all primitive fields to zero/false and reference fields to null before any user code runs.",explanation:"During Phase 3 of instantiation, right after memory allocation, the memory page is wiped. Numeric primitives become 0 (or 0.0), booleans become false, chars become '\\u0000', and all object reference variables become null.",hint:"This prevents reading uninitialized garbage memory, ensuring type safety.",level:"Beginner",codeExample:`class Student {
    int age;         // 0
    boolean isPaid;  // false
    String name;     // null
}`},{question:"In what order do static blocks, instance blocks, and constructors execute when creating the first instance?",shortAnswer:"1. Static blocks (once) → 2. Instance initializers/fields → 3. Constructor body.",explanation:"When the first object of a class is created, static initializers and static fields execute first during class loading. Then, for each instance created, instance field initializers and instance blocks execute in textual order, followed immediately by the constructor body.",hint:"Static belongs to the Class; instance blocks belong to each individual Object.",level:"Intermediate",codeExample:`class Demo {
    static { System.out.println("1. Static"); }
    { System.out.println("2. Instance"); }
    Demo() { System.out.println("3. Constructor"); }
}`},{question:"What is an 'anonymous object' in Java?",shortAnswer:"An object created using 'new' without storing its reference in a named variable.",explanation:"An anonymous object is instantiated purely to invoke a single method or pass as an immediate method argument. Because no named reference variable keeps it reachable on the Stack, it becomes eligible for Garbage Collection right after the invoking statement completes.",hint:"Fire-and-forget object instantiation.",level:"Beginner",codeExample:'new CourseEnrollment(104, "Debangshu", "Python", 6000.0).displayEnrollmentCard();'},{question:"What are the 3 key bytecode instructions generated by javac for 'new CourseEnrollment()'?",shortAnswer:"'new', 'dup', and 'invokespecial <init>'.",explanation:"1. 'new #index' allocates uninitialized Heap memory and pushes the reference onto the operand stack. 2. 'dup' duplicates that reference on the stack (one for <init>, one to assign to the variable). 3. 'invokespecial' invokes the <init> constructor to initialize the object.",hint:"Check Java disassembler (javap -c) output.",level:"Advanced",codeExample:`// javap -c snippet:
// 0: new           #2 // class CourseEnrollment
// 3: dup
// 4: invokespecial #3 // Method <init>:()V
// 7: astore_1`},{question:"What is Memory Alignment/Padding in the JVM Object Layout?",shortAnswer:"Adding padding bytes so that total object size is always an exact multiple of 8 bytes.",explanation:"64-bit CPUs fetch data from memory most efficiently in 64-bit (8-byte) words. HotSpot JVM enforces 8-byte address alignment. If an object's header + fields total 21 bytes, the JVM adds 3 bytes of padding to round it up to 24 bytes.",hint:"Hardware architecture optimization for 64-bit bus alignment.",level:"Advanced",codeExample:`// Header (12B) + int id (4B) + boolean (1B) = 17 bytes
// JVM adds 7 bytes padding → Total 24 bytes.`},{question:"Does the declaration 'CourseEnrollment swadeep;' allocate memory for an object on the Heap?",shortAnswer:"No. It only allocates 4 or 8 bytes on the Stack for a reference variable, initialized to null or unassigned.",explanation:"Variable declaration alone reserves a slot in the Stack frame's local variable table. No Heap memory is allocated, and no constructor is called until the 'new' keyword is evaluated.",hint:"Declaration is a Stack slot; instantiation is Heap allocation.",level:"Beginner",codeExample:`CourseEnrollment swadeep; // Only Stack slot created. swadeep == null
swadeep = new CourseEnrollment(...); // Heap memory allocated now!`},{question:"Can 'new' be used with abstract classes or interfaces?",shortAnswer:"No, abstract classes and interfaces cannot be instantiated directly with 'new'.",explanation:"Attempting 'new AbstractClass()' or 'new InterfaceName()' triggers a compile-time error ('is abstract; cannot be instantiated'). However, 'new' can be used with an anonymous inner class syntax that implements all abstract methods on the fly.",hint:"Incomplete contracts cannot be turned into standalone objects.",level:"Beginner",codeExample:`// Compile Error: List list = new List();
// Valid: List<String> list = new ArrayList<>();`},{question:`What is the difference between 'new String("Barrackpore")' and '"Barrackpore"'?`,shortAnswer:"'new String()' always creates a distinct object in Heap; string literal uses the String Constant Pool.",explanation:`A string literal '"Barrackpore"' is stored in the String Constant Pool (inside Heap) and reused. Using 'new String("Barrackpore")' forces the JVM to allocate a brand new String object on the standard Heap outside the pool, referencing the pooled char array.`,hint:"Literal enables caching/interning; 'new' forces a distinct Heap allocation.",level:"Intermediate",codeExample:`String s1 = "Barrackpore";
String s2 = "Barrackpore";      // s1 == s2 is true
String s3 = new String("Barrackpore"); // s1 == s3 is false`},{question:"What role does the 'super()' statement play during object instantiation?",shortAnswer:"It initializes the parent class state before the subclass constructor executes its own body.",explanation:"Every constructor in Java (except java.lang.Object) must invoke its parent class constructor as its first statement (either explicitly or via compiler-inserted default super()). This ensures parent fields and invariants are established from top of inheritance down to the child.",hint:"Inherited state must be initialized before child specializations.",level:"Intermediate",codeExample:`class Student extends Person {
    Student(String name) {
        super(name); // Person state initialized first
    }
}`},{question:"What happens if a constructor throws an unhandled RuntimeException during 'new' execution?",shortAnswer:"Object creation fails, no reference is assigned, and partially created state becomes eligible for GC.",explanation:"If an exception is thrown inside the constructor, the assignment to the reference variable is aborted. The partially initialized memory on the Heap becomes orphaned and will be reclaimed during future Garbage Collection cycles.",hint:"Atomicity of reference assignment: assignment only happens if constructor finishes cleanly.",level:"Intermediate",codeExample:`CourseEnrollment s = null;
try {
    s = new CourseEnrollment(-5, "Tuhina", "Java", 5000.0); // Throws IllegalArgumentException
} catch (Exception e) {
    // 's' remains null!
}`},{question:"What is 'Escape Analysis' and can the JIT compiler eliminate 'new' Heap allocation?",shortAnswer:"Yes. JIT uses Escape Analysis to allocate non-escaping objects on the Stack instead of the Heap (Scalar Replacement).",explanation:"If the JIT compiler determines that an object created with 'new' does not escape the current method (never returned, not stored in a static/instance field, not passed across threads), it can perform Scalar Replacement, breaking the object into primitive local variables on the Stack, avoiding Heap GC overhead.",hint:"High-performance JVM optimization for local short-lived objects.",level:"Advanced",codeExample:`void calculate() {
    Point p = new Point(10, 20); // If 'p' never escapes, JIT allocates on Stack!
    int sum = p.x + p.y;
}`},{question:"Why should we avoid allowing the 'this' reference to escape during constructor execution?",shortAnswer:"Because other threads or callbacks might observe an incompletely constructed object in inconsistent state.",explanation:"If a constructor passes 'this' to an event listener, static registry, or starts a Thread in its body, another thread can access fields before the constructor finishes assigning default/validated values, violating thread-safety and object invariants.",hint:"Never publish 'this' before the closing brace of the constructor.",level:"Advanced",codeExample:`// UNSAFE Constructor:
class EventSource {
    public EventSource(EventListener listener) {
        listener.register(this); // BAD: 'this' escapes before construction finishes!
    }
}`},{question:"What is Compressed OOPs (Compressed Ordinary Object Pointers) in 64-bit JVMs?",shortAnswer:"A JVM feature that compresses 64-bit pointers down to 32 bits on heaps up to 32 GB.",explanation:"On 64-bit JVMs with heaps < 32 GB, HotSpot uses 3-bit shifted 32-bit integer offsets (since objects are 8-byte aligned, the lowest 3 bits are always 0). This cuts reference size from 8 bytes to 4 bytes, saving up to 40% memory cache footprint.",hint:"-XX:+UseCompressedOops is enabled by default on 64-bit Java.",level:"Advanced",codeExample:`// 64-bit reference uncompressed: 8 bytes
// 64-bit reference with Compressed OOPs: 4 bytes`},{question:"What is the difference between 'System.identityHashCode(obj)' and 'obj.hashCode()'?",shortAnswer:"identityHashCode returns the default JVM-assigned memory hash regardless of method overrides; hashCode() can be overridden.",explanation:"System.identityHashCode(obj) computes the default hash code generated from the object's original identity (stored in the Mark Word). In contrast, obj.hashCode() calls whatever overridden logic the class developer defined.",hint:"Use identityHashCode when you want pure reference identity.",level:"Intermediate",codeExample:`CourseEnrollment c = new CourseEnrollment(...);
System.out.println(System.identityHashCode(c)); // Raw JVM identity hash
System.out.println(c.hashCode());              // Class-defined hash code`},{question:"Can you invoke a method on an object directly after 'new' without saving it in a variable?",shortAnswer:"Yes, this creates an anonymous object and immediately invokes the method.",explanation:"Syntax such as 'new Scanner(System.in).nextLine()' or 'new CourseEnrollment(...).displayEnrollmentCard()' is completely valid. The object is created, the method is invoked, and the object reference is discarded.",hint:"Chaining method call immediately on the instantiation expression.",level:"Beginner",codeExample:'new CourseEnrollment(105, "Abhronila", "DSA", 7500.0).displayEnrollmentCard();'},{question:"What is the difference between shallow copy and creating a new object via 'new'?",shortAnswer:"Shallow copy shares nested object references; creating with 'new' allocates independent instances.",explanation:"A shallow copy duplicates primitive fields and copies reference addresses (meaning both outer objects share the same internal nested objects). Instantiating deeply with 'new' allocates brand new distinct internal objects.",hint:"Beware of shared mutable references in cloned structures.",level:"Intermediate",codeExample:`// Deep copy instantiates new internal objects with 'new':
Student copy = new Student(original.getName(), new Address(original.getAddress()));`},{question:"Why does Java not support stack allocation for objects directly like C++ does?",shortAnswer:"Java guarantees memory safety, automatic garbage collection, and unified reference semantics via Heap allocation.",explanation:"In C++, objects can be declared directly on the stack (`Student s;`), causing dangling pointer bugs if a pointer escapes the stack frame. Java eliminates manual memory corruption by forcing dynamic allocations onto the managed Heap, leaving Stack optimization to the JIT compiler (Escape Analysis).",hint:"Safety and garbage collection manageability over manual memory risks.",level:"Intermediate",codeExample:`// C++ (Stack): Student s; // destroyed on scope exit
// Java: Student s = new Student(); // managed on Heap by JVM GC`},{question:"What is the TLAB (Thread-Local Allocation Buffer) in JVM Heap?",shortAnswer:"A private memory region in Eden space allocated to each thread to allow lock-free 'new' instantiations.",explanation:"To prevent multi-threaded lock contention when thousands of threads allocate objects simultaneously, the JVM gives each thread a small chunk of Eden space called a TLAB. 'new' allocations within the TLAB require only updating a thread-local pointer (bump-the-pointer) with zero synchronization locks.",hint:"Massive performance optimization for multi-threaded object allocation.",level:"Advanced",codeExample:"// TLAB enables ultra-fast O(1) lock-free allocation for 'new Object()'"},{question:"Does 'new' call a static method or an instance method when executing the constructor?",shortAnswer:"It executes a special instance initialization method named '<init>' via the 'invokespecial' bytecode.",explanation:"In JVM bytecode, constructors do not exist as standard methods. The javac compiler translates every constructor into a private instance method named '<init>'. The 'new' operator prepares the memory and then 'invokespecial' runs '<init>' on that uninitialized memory block.",hint:"<init> is instance initialization; <clinit> is static class initialization.",level:"Advanced",codeExample:"// Bytecode: invokespecial #1 // Method <init>:(ILjava/lang/String;)V"},{question:"Can a constructor have a return type like 'void' or 'CourseEnrollment'?",shortAnswer:"No. If you specify a return type, Java treats it as a regular instance method, not a constructor.",explanation:"Constructors must have the exact same name as the class and must NOT declare any return type (not even void). If you write 'public void Student()', the compiler interprets it as a normal method named Student, which won't be called by 'new Student()'.",hint:"Adding 'void' silently turns your constructor into a ordinary method.",level:"Beginner",codeExample:`class Student {
    public void Student() {} // WARNING: Normal method, NOT a constructor!
    public Student() {}      // Valid constructor
}`},{question:"What is the lifecycle of an object created via 'new' from creation to reclamation?",shortAnswer:"1. Created & Initialized → 2. In Use (Reachable) → 3. Unreachable → 4. Finalized (deprecated) → 5. Reclaimed by GC.",explanation:"An object is born when 'new' allocates it. It remains in-use as long as a GC Root holds a reference. When all references are cleared (nullified or out of scope), it enters the unreachable state and the Garbage Collector reclaims its Heap space during minor/major GC.",hint:"Root reachability determines when JVM Garbage Collector recycles the bytes.",level:"Intermediate",codeExample:`CourseEnrollment s = new CourseEnrollment(...); // Created & In Use
s = null; // Unreachable → GC Reclaims memory`},{question:"What is the danger of repeatedly creating large numbers of short-lived objects in a tight loop?",shortAnswer:"High GC pressure, Eden space churn, frequent minor GC pauses, and CPU overhead.",explanation:"Creating millions of temporary objects inside loops fills Eden space rapidly, triggering frequent Minor Garbage Collections. While modern JVMs optimize short-lived allocations, excessive churn reduces throughput and causes latency spikes.",hint:"Object pooling or reusing mutable builders/buffers can alleviate GC pressure.",level:"Intermediate",codeExample:`// Inefficient:
for (int i = 0; i < 1_000_000; i++) {
    String s = new String("Item: " + i); // 1M objects created
}
// Better: StringBuilder or primitive structures`},{question:"How does the 'new' keyword handle multidimensional arrays like 'int[][] matrix = new int[3][4]'?",shortAnswer:"It allocates an array of array references in the Heap, where each row is a separate 1D array object.",explanation:"In Java, multidimensional arrays are 'arrays of arrays'. 'new int[3][4]' creates 1 parent array holding 3 reference pointers, and 3 distinct child array objects of size 4 on the Heap.",hint:"Java arrays are non-contiguous in multidimensional layouts (ragged array support).",level:"Intermediate",codeExample:"int[][] matrix = new int[3][4]; // 4 distinct array objects allocated on Heap!"},{question:"What is the Golden Rule of Object Creation taught by Sukanta Hui at the Barrackpore Academy?",shortAnswer:"Construct valid, fully initialized objects with guaranteed invariants from the moment 'new' returns.",explanation:"Never allow an object to escape constructor initialization in a half-baked, invalid, or corrupted state. Every constructor called by 'new' must validate arguments, assign immutable baselines, and guarantee domain invariants before handing the reference to the caller.",hint:"Invariants must be established at birth so that all downstream methods can trust object state.",level:"Beginner",codeExample:`// Sukanta Hui's Invariant Pattern:
public CourseEnrollment(int id, String name, double fee) {
    if (id <= 0 || name == null || fee < 0) throw new IllegalArgumentException("Invalid enrollment state!");
    this.id = id; this.name = name; this.fee = fee;
}`}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulseGlow {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.35)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.75)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-pulse-glow {
            animation: pulseGlow 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Object Creation & Runtime Lifecycle"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Object Instantiation using the ",e.jsx("code",{className:"text-sky-400 font-mono",children:"'new'"})," Keyword"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Unveil the precise 5-phase JVM lifecycle triggered when the ",e.jsx("code",{className:"text-sky-400 font-mono",children:"new"})," operator executes: exploring dynamic Heap allocation in Eden space, the HotSpot 64-bit Object Header (Mark Word & Klass Word), default zero-initialization, instance blocks, and constructor binding."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," The 5 Sequential Phases of ",e.jsx("code",{className:"font-mono",children:"new ClassName()"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["When a Java statement like ",e.jsx("code",{className:"text-emerald-400 font-mono",children:'CourseEnrollment student = new CourseEnrollment(1001, "Swadeep", "Java", 8500.0);'})," executes, the JVM carries out 5 rigorous internal operations:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3 font-mono text-xs",children:[e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Phase 1"}),e.jsx("h3",{className:"text-white font-bold text-xs mb-1",children:"Class Loading"}),e.jsxs("p",{className:"text-slate-400 font-sans text-xs",children:["Locates ",e.jsx("code",{className:"text-sky-300",children:".class"}),", loads to Metaspace, runs static initializers once."]})]})}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-indigo-500/30 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsx("span",{className:"text-indigo-400 font-bold block mb-1",children:"Phase 2"}),e.jsx("h3",{className:"text-white font-bold text-xs mb-1",children:"Heap Allocation"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"Calculates size (Header + Fields + 8B Padding) & claims Eden memory."})]})}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsx("span",{className:"text-purple-400 font-bold block mb-1",children:"Phase 3"}),e.jsx("h3",{className:"text-white font-bold text-xs mb-1",children:"Zero Init"}),e.jsxs("p",{className:"text-slate-400 font-sans text-xs",children:["Fills memory with type defaults: ",e.jsx("code",{className:"text-purple-300",children:"0, 0.0, false, null"}),"."]})]})}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsx("span",{className:"text-amber-400 font-bold block mb-1",children:"Phase 4"}),e.jsx("h3",{className:"text-white font-bold text-xs mb-1",children:"Instance Inits"}),e.jsxs("p",{className:"text-slate-400 font-sans text-xs",children:["Executes field defaults & ",e.jsx("code",{className:"text-amber-300",children:"{ ... }"})," instance initializer blocks."]})]})}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"Phase 5"}),e.jsx("h3",{className:"text-white font-bold text-xs mb-1",children:"Constructor"}),e.jsxs("p",{className:"text-slate-400 font-sans text-xs",children:["Runs ",e.jsx("code",{className:"text-emerald-300",children:"<init>()"}),", validates invariants, and returns Heap pointer to Stack."]})]})})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Classroom Case Study (Barrackpore & Naihati Labs):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," was registered in our Barrackpore lab, Phase 1 loaded the academy static metadata into Metaspace. When ",e.jsx("strong",{children:"Tuhina Das"})," registered next in Naihati, Phase 1 was completely bypassed because the class definition was already compiled in memory!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Architectural Memory Model: Stack Pointer & Heap Object Anatomy"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing the JVM Stack frame holding the 64-bit reference address pointing to the Eden Heap Object Layout (Mark Word, Klass Word, Instance Fields, and 8-byte Alignment Padding):"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 900 320",className:"w-full h-auto","aria-label":"Object Instantiation Stack and Heap Memory Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"stackGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#0284c7"}),e.jsx("stop",{offset:"100%",stopColor:"#0369a1"})]}),e.jsxs("linearGradient",{id:"heapGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]}),e.jsx("marker",{id:"arrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#38bdf8"})})]}),e.jsx("rect",{x:"30",y:"30",width:"260",height:"260",rx:"10",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"160",y:"60",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"Thread Call Stack"}),e.jsx("text",{x:"160",y:"78",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"main() Stack Frame"}),e.jsx("rect",{x:"45",y:"100",width:"230",height:"60",rx:"6",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"55",y:"122",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"swadeepEnrollment"}),e.jsx("text",{x:"55",y:"142",fill:"#fef08a",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"Value: 0x7BA4F24F"}),e.jsx("rect",{x:"45",y:"175",width:"230",height:"60",rx:"6",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"55",y:"197",fill:"#94a3b8",fontSize:"11",fontFamily:"monospace",children:"tuhinaEnrollment"}),e.jsx("text",{x:"55",y:"217",fill:"#86efac",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"Value: 0x5D099F62"}),e.jsx("text",{x:"160",y:"270",fill:"#64748b",fontSize:"10",textAnchor:"middle",children:"Holds 32/64-bit Reference Pointers"}),e.jsx("path",{d:"M 275 130 C 350 130, 390 100, 445 100",fill:"none",stroke:"#38bdf8",strokeWidth:"2.5",strokeDasharray:"4 2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"450",y:"30",width:"420",height:"260",rx:"10",fill:"#0f172a",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"660",y:"55",fill:"#34d399",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"JVM Heap (Eden Generation)"}),e.jsx("text",{x:"660",y:"72",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Memory Address: 0x7BA4F24F"}),e.jsx("rect",{x:"465",y:"85",width:"390",height:"32",rx:"4",fill:"#042f2e",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"105",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"Mark Word (8B) : HashCode, GC Age, Lock State"}),e.jsx("rect",{x:"465",y:"122",width:"390",height:"32",rx:"4",fill:"#042f2e",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"142",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"Klass Word (4/8B) : Pointer to Metaspace Class Metadata"}),e.jsx("rect",{x:"465",y:"160",width:"390",height:"70",rx:"4",fill:"#134e4a",stroke:"#14b8a6",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"180",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:"int enrollmentId = 1001 (4 Bytes)"}),e.jsx("text",{x:"475",y:"196",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:'String studentName = "Swadeep Paul" (Reference Pointer)'}),e.jsx("text",{x:"475",y:"212",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:"double courseFeeInr = 8500.00 (8 Bytes)"}),e.jsx("rect",{x:"465",y:"235",width:"390",height:"25",rx:"4",fill:"#1e293b",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"252",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"Alignment Padding (0-7 Bytes to round to 8-byte boundary)"}),e.jsx("text",{x:"660",y:"280",fill:"#6ee7b7",fontSize:"10",textAnchor:"middle",children:"Physical Object Size = Header + Fields + Padding"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"ObjectInstantiationNewKeywordDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The complete runnable source code below traces the 5 JVM instantiation phases in real-time, validates domain parameters, and demonstrates anonymous object garbage-collection eligibility:"}),e.jsx(t,{fileName:"ObjectInstantiationNewKeywordDemo.java",code:f})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & JVM Technical Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Reference vs Object Identity"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-sky-300 font-mono",children:"new"})," keyword produces a reference memory address. The variable on the Stack only holds this pointer. Two distinct objects created with identical parameters will have distinct Heap memory addresses (",e.jsx("code",{className:"text-red-400 font-mono",children:"objA == objB"})," is ",e.jsx("code",{className:"text-red-400 font-mono",children:"false"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," HotSpot Object Header Structure"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Every Java object in memory has an overhead of 12 to 16 bytes: an 8-byte ",e.jsx("strong",{children:"Mark Word"})," (hash, GC age, lock state) and a 4/8-byte ",e.jsx("strong",{children:"Klass Word"})," (Metaspace type pointer)."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Bytecode Triad: ",e.jsx("code",{className:"font-mono",children:"new"}),", ",e.jsx("code",{className:"font-mono",children:"dup"}),", ",e.jsx("code",{className:"font-mono",children:"invokespecial"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["The Java compiler emits 3 consecutive bytecode instructions: ",e.jsx("code",{className:"text-purple-300 font-mono",children:"new"})," to allocate uninitialized Heap space, ",e.jsx("code",{className:"text-purple-300 font-mono",children:"dup"})," to duplicate the pointer, and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"invokespecial <init>"})," to run the constructor."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Anonymous Object Lifecycle"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"new CourseEnrollment(...).displayCard();"})," creates an object without storing it in a named reference variable. It is immediately eligible for Garbage Collection once the statement completes."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Anti-Pattern: Allowing 'this' to Escape during Construction"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Publishing the object reference to an event listener or starting a thread inside a constructor exposes partially initialized, invalid state to other threads."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// UNSAFE: 'this' escapes before fields are set!
public CourseManager(EventListener listener) {
    listener.register(this); // Dangerous race condition!
    this.academyId = 101;
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Safe Construction & Guarded Invariants"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Perform all validation and field initialization first. Only register or publish the object via a static factory method after the constructor returns cleanly."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Static Factory Method pattern
public static CourseManager createAndRegister(EventListener listener) {
    CourseManager mgr = new CourseManager(101);
    listener.register(mgr); // Fully constructed!
    return mgr;
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-sky-500/10 p-6 md:p-8 rounded-2xl border border-amber-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Can the JVM allocate objects without Heap memory?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Through a JIT compiler optimization known as ",e.jsx("strong",{children:"Escape Analysis"})," (Scalar Replacement), if the JVM proves that an object created via ",e.jsx("code",{className:"text-amber-300 font-mono",children:"new Point(x, y)"})," never escapes the method scope (never returned, never stored in a field, never shared across threads), the JVM can deconstruct the object and allocate its primitive fields directly onto the CPU registers or Stack frame, eliminating Heap allocation and Garbage Collection overhead entirely!"]})]}),e.jsx(s,{quote:"When you type 'new', you are not just allocating bytes in RAM—you are ushering a new autonomous entity into existence. Guard its creation with rigorous validations so that no invalid object ever walks the memory of your application.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(a,{questions:y})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(n,{content:g,fileName:"Topic3_Object_Instantiation_New_Keyword_Note.txt"})]})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 4: Memory Model: Reference Variables on Stack Pointing to Object Instances on Heap\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Architecture: JVM Runtime Data Areas (Stack vs Heap)\r
 * ----------------------------------------------------------------------------\r
 * 1. Thread Call Stack (Thread-Private, Fast, LIFO Lifecycle):\r
 *    - Each thread has its own private execution Stack.\r
 *    - Whenever a method is invoked, a new 'Stack Frame' is pushed onto the stack.\r
 *    - Stack Frame contains:\r
 *        a) Local Variable Table (primitives like int, double, boolean + reference pointers).\r
 *        b) Operand Stack (temporary computation evaluation).\r
 *        c) Frame Data (return values, exception dispatch tables).\r
 *    - When the method finishes execution, the Stack Frame is popped immediately,\r
 *      reclaiming memory with zero Garbage Collector overhead!\r
 *\r
 * 2. JVM Heap Memory (Thread-Shared, Dynamic, GC Managed):\r
 *    - Shared globally across all application threads.\r
 *    - All object instances, arrays, and instance variables live on the Heap.\r
 *    - Divided into Young Generation (Eden, Survivor S0, Survivor S1) and\r
 *      Old/Tenured Generation.\r
 *    - Objects remain on the Heap until no reachable reference paths exist from GC Roots,\r
 *      at which point the Garbage Collector recycles the memory.\r
 *\r
 * 3. Reference Semantics in Java:\r
 *    - Java is STRICTLY PASS-BY-VALUE.\r
 *    - For primitive variables: the actual numeric/boolean literal value is copied.\r
 *    - For object references: the 64-bit/32-bit MEMORY ADDRESS POINTER is copied by value.\r
 *    - Modifying state via \`ref.field = val\` mutates the shared Heap object!\r
 *    - Reassigning \`ref = new Object()\` merely changes the local pointer on the current Stack Frame.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
public class StackHeapMemoryModelDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Domain Class: StudentScholarshipRecord (Lives on Heap)\r
    // ------------------------------------------------------------------------\r
    public static class StudentScholarshipRecord {\r
        private int studentId;\r
        private String studentName;\r
        private String campusBranch;\r
        private double scholarshipAmountInr;\r
\r
        public StudentScholarshipRecord(int studentId, String studentName, String campusBranch, double scholarshipAmountInr) {\r
            this.studentId = studentId;\r
            this.studentName = studentName;\r
            this.campusBranch = campusBranch;\r
            this.scholarshipAmountInr = scholarshipAmountInr;\r
        }\r
\r
        // State Mutation Behavior\r
        public void awardBonus(double bonusInr) {\r
            this.scholarshipAmountInr += bonusInr;\r
        }\r
\r
        public void relocateBranch(String newBranch) {\r
            this.campusBranch = newBranch;\r
        }\r
\r
        public void printState(String label) {\r
            System.out.printf("  [%-18s] ID: %d | Name: %-15s | Campus: %-12s | Scholarship: ₹%,9.2f | Heap Hash: 0x%08X\\n",\r
                    label, studentId, studentName, campusBranch, scholarshipAmountInr, System.identityHashCode(this));\r
        }\r
\r
        public int getStudentId() { return studentId; }\r
        public String getStudentName() { return studentName; }\r
        public String getCampusBranch() { return campusBranch; }\r
        public double getScholarshipAmountInr() { return scholarshipAmountInr; }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Method 1: Demonstrating Pass-by-Value on Object References (Mutating State)\r
    // ------------------------------------------------------------------------\r
    public static void upgradeScholarship(StudentScholarshipRecord recordParam, double bonusInr) {\r
        System.out.println("  --> [Entering upgradeScholarship() Stack Frame]");\r
        System.out.printf("      recordParam Stack pointer value: 0x%08X (Copied Reference Value)\\n",\r
                System.identityHashCode(recordParam));\r
\r
        // Mutating the object on the shared Heap\r
        recordParam.awardBonus(bonusInr);\r
        recordParam.relocateBranch("Barrackpore Central");\r
\r
        System.out.println("      State modified via recordParam on shared Heap!");\r
        System.out.println("  <-- [Exiting upgradeScholarship() Stack Frame Popped]\\n");\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Method 2: Demonstrating Reference Reassignment inside a Method (No External Effect)\r
    // ------------------------------------------------------------------------\r
    public static void attemptReferenceReassignment(StudentScholarshipRecord recordParam) {\r
        System.out.println("  --> [Entering attemptReferenceReassignment() Stack Frame]");\r
        System.out.printf("      Initial recordParam pointer: 0x%08X\\n", System.identityHashCode(recordParam));\r
\r
        // Reassigning local parameter to point to a BRAND NEW Heap object\r
        recordParam = new StudentScholarshipRecord(9999, "Temp Student", "Naihati Lab", 1000.0);\r
        System.out.printf("      Reassigned recordParam to new Heap Object: 0x%08X\\n",\r
                System.identityHashCode(recordParam));\r
        recordParam.printState("Inside Method After Reassign");\r
\r
        System.out.println("      Local pointer changed; original caller Stack reference remains untouched!");\r
        System.out.println("  <-- [Exiting attemptReferenceReassignment() Stack Frame Popped]\\n");\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Method 3: Recursive Stack Frame Depth Demonstration\r
    // ------------------------------------------------------------------------\r
    public static void traceStackDepth(int currentDepth, int maxDepth, StudentScholarshipRecord sharedRef) {\r
        if (currentDepth > maxDepth) {\r
            System.out.printf("      [Max Depth %d Reached] Stack contains %d active frames all pointing to Heap 0x%08X\\n",\r
                    maxDepth, maxDepth, System.identityHashCode(sharedRef));\r
            return;\r
        }\r
        traceStackDepth(currentDepth + 1, maxDepth, sharedRef);\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Complete Stack vs Heap Lifetime & Pass-by-Value Visualizer\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA JVM MEMORY MODEL: STACK VS HEAP ARCHITECTURE");\r
        System.out.println(" Mentor: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // SCENARIO 1: Stack Frame Allocation for Primitives vs Heap References\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> SCENARIO 1: Local Variables on main() Stack Frame");\r
        int baseBatchYear = 2026;                       // Primitive: value 2026 stored directly on Stack\r
        double minimumStipend = 5000.00;                 // Primitive: 8-byte IEEE 754 value on Stack\r
\r
        // Heap Object Allocation: 'swadeep' holds 64-bit Heap address pointer\r
        StudentScholarshipRecord swadeep = new StudentScholarshipRecord(\r
                101, "Swadeep Paul", "Barrackpore", 12000.00\r
        );\r
\r
        // Another Heap Object: 'tuhina' holds distinct Heap pointer\r
        StudentScholarshipRecord tuhina = new StudentScholarshipRecord(\r
                102, "Tuhina Das", "Naihati", 14500.00\r
        );\r
\r
        System.out.println("  Stack Local Variable 'baseBatchYear'   : " + baseBatchYear + " (Direct Value on Stack)");\r
        System.out.println("  Stack Local Variable 'minimumStipend' : ₹" + minimumStipend + " (Direct Value on Stack)");\r
        System.out.printf("  Stack Reference Var  'swadeep'        : Points to Heap 0x%08X\\n", System.identityHashCode(swadeep));\r
        System.out.printf("  Stack Reference Var  'tuhina'         : Points to Heap 0x%08X\\n", System.identityHashCode(tuhina));\r
\r
        System.out.println("\\nInitial State on Heap:");\r
        swadeep.printState("Swadeep Initial");\r
        tuhina.printState("Tuhina Initial");\r
\r
        // --------------------------------------------------------------------\r
        // SCENARIO 2: Pass-by-Value Reference Passing & Heap State Mutation\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> SCENARIO 2: Passing Reference to Method upgradeScholarship(swadeep, 3000.0)");\r
        System.out.println("Calling upgradeScholarship()...");\r
        upgradeScholarship(swadeep, 3000.00);\r
\r
        System.out.println("State in main() after upgradeScholarship() returned:");\r
        swadeep.printState("Swadeep Post-Upgrade");\r
\r
        // --------------------------------------------------------------------\r
        // SCENARIO 3: Pass-by-Value Reference Reassignment Test\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> SCENARIO 3: Attempting Reference Reassignment inside attemptReferenceReassignment(tuhina)");\r
        System.out.println("Calling attemptReferenceReassignment()...");\r
        attemptReferenceReassignment(tuhina);\r
\r
        System.out.println("State in main() after attemptReferenceReassignment() returned:");\r
        tuhina.printState("Tuhina Unaffected");\r
\r
        // --------------------------------------------------------------------\r
        // SCENARIO 4: Stack Frame Push & Pop Recursion Visualization\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> SCENARIO 4: Tracing Deep Stack Frames with Shared Heap Reference");\r
        System.out.println("Invoking recursive method to build 5 Stack Frames holding the same Heap pointer:");\r
        traceStackDepth(1, 5, swadeep);\r
\r
        // --------------------------------------------------------------------\r
        // SCENARIO 5: Demonstrating Null Reference on Stack\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> SCENARIO 5: Nullifying Reference on Stack");\r
        StudentScholarshipRecord temporaryStudent = new StudentScholarshipRecord(\r
                103, "Abhronila Ray", "Shyamnagar", 16000.00\r
        );\r
        temporaryStudent.printState("Abhronila Active");\r
\r
        System.out.println("Executing: temporaryStudent = null; (Stack variable pointer wiped to 0x00000000)");\r
        temporaryStudent = null;\r
        System.out.println("  temporaryStudent is now null. The Abhronila object in Heap is orphaned and eligible for GC.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" STACK VS HEAP MEMORY MODEL DEMONSTRATION COMPLETE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 4: Memory Model: Stack Reference Variables vs Heap Object Instances\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JVM RUNTIME DATA AREAS: STACK VS HEAP\r
   -----------------------------------------------------------------------------\r
   FEATURE               STACK MEMORY                  HEAP MEMORY\r
   -----------------------------------------------------------------------------\r
   Scope & Sharing       Thread-Private (per thread)   Shared globally (all threads)\r
   Contents              Stack Frames (LVT, Operands)  Objects, Arrays, Fields\r
   Storage Units         Primitives & 64-bit pointers  Mark Word + Klass Word + Data\r
   Lifecycle             LIFO (pushed/popped on call)  Dynamic (reclaimed by GC)\r
   Speed                 Ultra-fast (CPU Stack Pointer) Managed, dynamic allocation\r
   Error Thrown          java.lang.StackOverflowError  java.lang.OutOfMemoryError\r
   Configuration Flag    -Xss (e.g. -Xss1m)            -Xms, -Xmx (e.g. -Xmx4g)\r
   -----------------------------------------------------------------------------\r
\r
2. ANATOMY OF A STACK FRAME:\r
   +-------------------------------------------------------------------+\r
   | Local Variable Table (LVT) : 'this' pointer, parameters, locals   |\r
   +-------------------------------------------------------------------+\r
   | Operand Stack              : Intermediate CPU computation stack   |\r
   +-------------------------------------------------------------------+\r
   | Frame Data                 : Runtime constant pool, return values |\r
   +-------------------------------------------------------------------+\r
\r
3. JAVA REFERENCE PASSING SEMANTICS:\r
   - Java is ALWAYS PASS-BY-VALUE.\r
   - For Primitives : The actual literal bits (e.g. 100, true) are copied.\r
   - For References : The 64-bit/32-bit HEAP ADDRESS POINTER is copied by value.\r
   - Mutation       : \`refParam.setField(x)\` mutates the shared Heap object!\r
   - Reassignment   : \`refParam = new Object()\` only updates the local Stack slot;\r
                      the caller's reference variable remains unchanged.\r
\r
4. OBJECT REACHABILITY & GARBAGE COLLECTION:\r
   - Reachable   : At least one active reference chain from a GC Root exists.\r
   - Unreachable : All Stack references have gone out of scope or set to null.\r
   - GC Action   : Periodically sweeps unreachable Heap memory.\r
\r
5. ADVANCED JVM OPTIMIZATIONS:\r
   - Escape Analysis: JIT determines if an object leaves the method scope.\r
   - Scalar Replacement: Non-escaping objects are dismantled into local variables\r
     on the Stack / CPU registers, avoiding Heap allocation entirely.\r
   - Compressed OOPs: Reduces 64-bit references to 32 bits on heaps < 32GB.\r
\r
6. GOLDEN RULE BY SUKANTA HUI:\r
   - "The Stack represents the verbs (action, execution trajectory, methods),\r
      while the Heap represents the nouns (entities, state, domain records)."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,w=[{question:"What is the key architectural difference between Stack Memory and Heap Memory in the JVM?",shortAnswer:"Stack memory is thread-private and holds method call frames/local variables with LIFO lifecycle; Heap memory is thread-shared and holds all objects and arrays managed by Garbage Collection.",explanation:"Each thread gets its own Stack containing frames for active method calls (storing primitives and reference handles). When a method returns, its frame is popped instantly. The Heap is a unified, shared memory pool where all object instances reside until garbage-collected.",hint:"Think about scope/lifecycle (LIFO vs dynamic allocation) and thread sharing.",level:"Beginner",codeExample:`int count = 10;                     // Primitive on Stack frame
Student s = new Student("Swadeep"); // 's' is reference on Stack; Student data is on Heap`},{question:"Is Java pass-by-value or pass-by-reference?",shortAnswer:"Java is strictly PASS-BY-VALUE for everything, including object references.",explanation:"When you pass an object reference to a method, Java makes a copy of the reference pointer (the memory address value) and places it into the method's parameter slot on the new Stack frame. The address itself is copied by value.",hint:"The bits of the reference pointer are copied, not the object itself.",level:"Beginner",codeExample:`void modify(Student s) {
    s.setName("Tuhina"); // Mutates shared object on Heap
    s = new Student("New"); // Only reassigns local copied pointer on Stack!
}`},{question:"What happens in memory when you assign one reference variable to another (e.g., 'Student b = a;')?",shortAnswer:"The memory address stored in 'a' on the Stack is copied into 'b' on the Stack, so both variables point to the same Heap object.",explanation:"Assigning reference variables performs a shallow pointer copy on the Stack. No new Heap object is allocated. Any modification made through variable 'b' immediately reflects when accessed via variable 'a'.",hint:"Two remote controls pointing to the exact same television.",level:"Beginner",codeExample:`Student a = new Student("Swadeep");
Student b = a; // 'b' points to the same Heap instance as 'a'
b.setMarks(95.0);
System.out.println(a.getMarks()); // Prints 95.0`},{question:"What are the components of a Stack Frame in the JVM?",shortAnswer:"1. Local Variable Table (LVT), 2. Operand Stack, 3. Frame Data (constant pool resolution & exception dispatch).",explanation:"A Stack Frame is pushed onto the thread stack when a method is called. The LVT stores method arguments and local variables. The Operand Stack handles intermediate byte-code evaluation. Frame Data holds runtime constant pool references and exception handlers.",hint:"Every executing method receives one dedicated Stack Frame.",level:"Intermediate",codeExample:"// Bytecode frame stores: this (slot 0), int param (slot 1), double local (slot 2-3)"},{question:"What error is thrown when Stack memory overflows vs when Heap memory is exhausted?",shortAnswer:"Stack exhaustion causes java.lang.StackOverflowError; Heap exhaustion causes java.lang.OutOfMemoryError (OOM).",explanation:"StackOverflowError occurs when method call depth exceeds stack capacity (e.g. infinite recursion). OutOfMemoryError: Java heap space occurs when the JVM cannot allocate memory for new objects despite Garbage Collection.",hint:"One is depth-related (Stack); the other is capacity-related (Heap).",level:"Beginner",codeExample:`// StackOverflow: void infinite() { infinite(); }
// OutOfMemory: List<byte[]> list = new ArrayList<>(); while(true) list.add(new byte[1000000]);`},{question:"Why is Stack memory allocation and deallocation significantly faster than Heap memory?",shortAnswer:"Stack operations only adjust the CPU Stack Pointer (LIFO); Heap operations require finding free memory blocks, handling fragmentation, and GC cycles.",explanation:"Stack allocation is a simple pointer decrement/increment on the CPU stack register (O(1)). Heap memory management involves concurrent thread synchronization, free-list searches, memory compaction, and background GC tracing.",hint:"Hardware stack pointer movement vs dynamic heap fragmentation management.",level:"Intermediate",codeExample:`// Method entry: Stack pointer adjusts in nanoseconds
// Method exit: Stack pointer pops instantly with zero GC overhead`},{question:"Where are instance variables of primitive types stored in memory?",shortAnswer:"On the Heap, inside the memory block allocated for the enclosing object instance.",explanation:"Even though primitive variables declared inside methods reside on the Stack, primitive fields (instance variables like 'int rollNumber') declared inside a class live on the Heap as part of the object's contiguous payload.",hint:"Where an object lives, all its embedded instance fields live.",level:"Intermediate",codeExample:`class Student {
    int roll = 101; // Resides on HEAP inside the Student object memory
}`},{question:"Where are static variables stored in modern Java (Java 8+)?",shortAnswer:"In the JVM Heap, specifically associated with the Class object in Metaspace/Heap.",explanation:"Prior to Java 8, static variables lived in PermGen. In Java 8 and newer, PermGen was replaced with Metaspace (native memory for bytecode metadata), and static variables were moved directly into the Java Heap associated with the java.lang.Class object instance.",hint:"PermGen is gone; class metadata is in Metaspace, static variables are on Heap.",level:"Advanced",codeExample:`class Academy {
    public static String branch = "Barrackpore"; // Stored on Heap with Academy.class object
}`},{question:"What is a 'GC Root' in JVM Garbage Collection?",shortAnswer:"An active reference outside the Heap (such as local variables on Stack, JNI pointers, static references) from which reachability is traced.",explanation:"The JVM Garbage Collector determines whether an object is alive by tracing reference chains starting from GC Roots. If an object cannot be reached through any active reference chain starting from a GC Root, it is unreachable and candidate for collection.",hint:"The starting anchors of the object reachability graph.",level:"Advanced",codeExample:`// Active local reference 's' in main() is a GC Root:
Student s = new Student("Abhronila");`},{question:"What happens to the Heap object when the method creating it returns, but does NOT return the reference?",shortAnswer:"The Stack Frame is popped, the reference is destroyed, and the Heap object becomes orphaned and eligible for Garbage Collection.",explanation:"If a method allocates an object on the Heap but neither returns it nor assigns it to an outer field, the only reference to it disappears when the method's Stack frame is popped. The object becomes unreachable immediately.",hint:"No reference paths remain from any active Stack frame.",level:"Intermediate",codeExample:`void generateReport() {
    Student temp = new Student("Debangshu"); // 'temp' on Stack
    temp.print();
} // 'temp' popped! Heap Student object is now eligible for GC`},{question:"How does the '==' operator behave on reference variables vs primitive variables?",shortAnswer:"'==' on primitives compares actual literal values; '==' on reference variables compares Heap memory addresses.",explanation:"For primitives (int, double, char), '==' evaluates whether the values are identical. For object reference variables, '==' checks whether both variables point to the exact same physical memory address in Heap (identity equality).",hint:"Value equality vs Address identity equality.",level:"Beginner",codeExample:`int a = 10, b = 10;
System.out.println(a == b); // true (value)
Student s1 = new Student("Swadeep");
Student s2 = new Student("Swadeep");
System.out.println(s1 == s2); // false (different Heap addresses)`},{question:"Can two different threads access the same object on the Heap?",shortAnswer:"Yes, Heap memory is shared across all threads, which is why synchronization is required for mutable state.",explanation:"While each thread has its own private Stack, any thread with a reference pointer to a Heap object can read and mutate its fields. Concurrent modifications by multiple threads without synchronization lead to race conditions.",hint:"Shared Heap is the foundation of multi-threaded shared-memory concurrency.",level:"Intermediate",codeExample:"// Thread 1 & Thread 2 can both hold reference to the same 'bankAccount' on Heap"},{question:"What is the difference between a Local Variable and an Instance Variable in terms of memory?",shortAnswer:"Local variables live on the Stack frame and have no default values; instance variables live on the Heap and receive default zero-initialization.",explanation:"Local variables are created when a method/block executes and destroyed on exit. They MUST be explicitly initialized before reading. Instance variables are created when 'new' is called on Heap and are automatically zero-initialized by the JVM.",hint:"Stack vs Heap, mandatory initialization vs automatic default values.",level:"Beginner",codeExample:`class Demo {
    int instVar; // On Heap, initialized to 0
    void test() {
        int localVar; // On Stack, uninitialized! Compilation error if read without assignment
    }
}`},{question:"What is the Young Generation vs Old (Tenured) Generation in the JVM Heap?",shortAnswer:"Young Gen (Eden + S0 + S1) holds newly allocated, short-lived objects; Old Gen holds long-lived objects that survived multiple GC cycles.",explanation:"HotSpot Heap is partitioned based on the 'Weak Generational Hypothesis' (most objects die young). New objects are born in Eden. Survivors of Minor GCs move between Survivor spaces (S0/S1) and are eventually tenured/promoted to Old Generation after reaching a tenuring threshold.",hint:"Eden → Survivor S0/S1 → Old Generation.",level:"Advanced",codeExample:"// Minor GC collects dead Eden objects in milliseconds without scanning Old Gen"},{question:"What is an 'orphaned object' in the JVM Heap?",shortAnswer:"An allocated object on the Heap that no longer has any active references pointing to it.",explanation:"When reference variables pointing to an object are reassigned, set to null, or go out of scope, the object becomes orphaned. It occupies Heap memory until the Garbage Collector sweeps it.",hint:"An unreachable island in Heap memory.",level:"Beginner",codeExample:`Student s = new Student("Tuhina");
s = null; // The Student("Tuhina") object is now orphaned on Heap`},{question:"What does 'Compressed OOPs' mean in the context of 64-bit JVM reference pointers?",shortAnswer:"It allows 64-bit JVMs to store Heap object references in 32 bits by utilizing 8-byte object alignment.",explanation:"Since objects are aligned to 8-byte boundaries, the last 3 bits of every object address are 000. HotSpot shifts 32-bit pointers by 3 bits to address up to 32 GB of Heap, reducing pointer memory footprint on Stack and Heap from 8 bytes to 4 bytes.",hint:"Enables 32-bit pointer speed and compactness on 64-bit JVM architectures.",level:"Advanced",codeExample:"// With -XX:+UseCompressedOops (default on <32GB heaps), references occupy 4 bytes"},{question:"Why does reassigning a method parameter inside a method not affect the caller's variable?",shortAnswer:"Because the parameter is a local copy of the reference address on the callee's Stack frame.",explanation:"When method 'foo(Student param)' is called, 'param' is a separate slot on foo's Stack frame containing a copy of the caller's address. Changing 'param = new Student()' only updates foo's local slot, leaving the caller's Stack slot untouched.",hint:"Local variable reassignment never escapes the local Stack Frame.",level:"Intermediate",codeExample:`void reassign(Student s) {
    s = new Student("Abhronila"); // Caller's variable is NOT changed!
}`},{question:"What is Scalar Replacement in JVM JIT Compilation?",shortAnswer:"An optimization where the JIT compiler decomposes an unescaped object into its individual primitive fields on the Stack/registers.",explanation:"If Escape Analysis proves an object never leaves a method, the JIT avoids Heap allocation altogether by representing the object's fields as simple local variables in CPU registers or Stack slots, eliminating GC overhead.",hint:"Deconstructing an object into scalar primitives on the Stack.",level:"Advanced",codeExample:"// JIT turns 'Point p = new Point(10, 20); int sum = p.x + p.y;' into 'int x = 10, y = 20; int sum = x + y;'"},{question:"What is the memory size of a reference variable on a 64-bit JVM without Compressed OOPs?",shortAnswer:"8 bytes (64 bits).",explanation:"Without pointer compression, every reference variable on the Stack or in object fields requires a full 64-bit (8-byte) native pointer to address modern large memory spaces.",hint:"Native 64-bit architecture address bus width.",level:"Intermediate",codeExample:"// Size of reference variable on Stack = 8 bytes (or 4 bytes if compressed)"},{question:"How does the JVM handle memory when an array of objects is created (e.g., 'Student[] arr = new Student[5];')?",shortAnswer:"It allocates one array object on the Heap containing 5 null reference pointers; no Student instances are created yet.",explanation:"'new Student[5]' allocates memory for an array object with 5 slots, each initialized to default 'null'. You must instantiate individual Student objects ('arr[0] = new Student(...)') separately.",hint:"An array of references is just a container of pointers.",level:"Beginner",codeExample:`Student[] batch = new Student[3]; // batch on Heap holds [null, null, null]
batch[0] = new Student("Swadeep"); // Now slot 0 points to Student instance`},{question:"What is the effect of the 'final' keyword on a reference variable?",shortAnswer:"The reference variable cannot be reassigned to point to another Heap address, but the internal state of the object it points to can still be mutated.",explanation:`A 'final' reference variable freezes the pointer value on the Stack frame. You cannot execute 'ref = new Student()', but you CAN invoke mutating methods like 'ref.setName("Tuhina")' unless the object itself is immutable.`,hint:"Final reference != Immutable object.",level:"Intermediate",codeExample:`final Student s = new Student("Swadeep");
s.setMarks(98.0); // Allowed: modifying Heap object state
// s = new Student("Debangshu"); // Compile Error: cannot reassign final reference`},{question:"What is Memory Leak in Java despite having an automatic Garbage Collector?",shortAnswer:"When unused objects remain reachable from active GC Roots (e.g., uncleaned static collections, unclosed listeners), preventing GC reclamation.",explanation:"Java GC can only collect unreachable objects. If an application holds unused object references in static maps, event registries, or thread locals, the JVM assumes they are still needed, resulting in gradual Heap exhaustion and eventual OutOfMemoryError.",hint:"Unintentional retention of references prevents garbage collection.",level:"Intermediate",codeExample:`class Cache {
    private static List<Student> history = new ArrayList<>(); // Grows forever, never cleared!
}`},{question:"Can an object in Java be allocated partially on Stack and partially on Heap?",shortAnswer:"No, a single Java object instance is always stored contiguously on the Heap (unless Scalar Replacement completely decomposes it).",explanation:"Java objects maintain strict contiguous layout in Heap memory with their Object Header, primitive fields, and reference pointers in a single allocated chunk.",hint:"Atomic contiguous memory chunk on the Heap.",level:"Intermediate",codeExample:"// The entire Student object (header + fields) is contiguous in Heap memory"},{question:"What is the Metaspace in Java 8+ and how does it relate to Stack and Heap?",shortAnswer:"Metaspace is native off-heap memory that stores class metadata, bytecode, method tables, and constant pools.",explanation:"In Java 8+, class metadata was moved from PermGen (Heap) to Metaspace (out-of-heap native memory). Metaspace auto-resizes based on OS memory availability unless constrained with -XX:MaxMetaspaceSize.",hint:"Native OS memory for class definitions, separate from JVM Heap.",level:"Advanced",codeExample:"// Class metadata in Metaspace → Object instances on Heap → References on Stack"},{question:"What happens when a reference variable goes out of block scope (e.g. inside an 'if' or 'for' block)?",shortAnswer:"Its slot on the Stack Frame becomes inactive or eligible for reuse by other local variables.",explanation:"The JVM local variable table reuses slots for variables with non-overlapping scopes. Once a variable goes out of scope, its reference is no longer a valid GC Root, making unreferenced Heap objects eligible for collection.",hint:"Stack slot recycling during method execution.",level:"Intermediate",codeExample:`{
    Student temp = new Student("Swadeep");
    temp.print();
} // 'temp' goes out of scope; slot can be recycled by JVM`},{question:"How do primitive wrappers like Integer and Double behave in Stack vs Heap?",shortAnswer:"Primitive wrapper variables on the Stack hold references pointing to wrapper objects on the Heap (or in Integer cache).",explanation:"While primitive 'int x = 10' stores 10 directly on the Stack, 'Integer x = 10' causes autoboxing, allocating an Integer object on the Heap (or referencing the -128 to 127 cached Integer instance).",hint:"Primitives are raw values on Stack; Wrappers are objects on Heap.",level:"Beginner",codeExample:`int p = 500;        // 4 bytes direct on Stack
Integer w = 500;    // Reference on Stack → Integer object on Heap (16-24 bytes)`},{question:"Why does returning an object from a method not destroy it when the method's Stack Frame is popped?",shortAnswer:"Because the object lives on the Heap, and its reference address is copied to the caller's Stack Frame before pop.",explanation:"Heap memory exists independently of Stack frame lifecycles. When a method returns an object, the reference pointer is placed in the return register/operand stack and assigned to the caller's variable before the frame is popped.",hint:"Stack frames die; Heap objects survive as long as a reference is maintained.",level:"Intermediate",codeExample:`Student createStudent() {
    return new Student("Tuhina"); // Created on Heap, pointer returned to caller
}`},{question:"What is 'Escape' in the context of method execution?",shortAnswer:"An object escapes when its reference is made accessible outside the creating method (returned, stored in a field, passed across threads).",explanation:"Escape Analysis classifies object lifetimes into GlobalEscape (accessible anywhere), ArgEscape (passed as parameter but not stored), and NoEscape (strictly contained inside the method). NoEscape objects are candidates for Stack scalar replacement.",hint:"Visibility boundary of an object pointer.",level:"Advanced",codeExample:`// NoEscape:
void helper() { Student s = new Student(); s.calc(); }
// GlobalEscape:
Student helper() { return new Student(); }`},{question:"What is the primary difference between Stack memory sizing (-Xss) and Heap memory sizing (-Xmx)?",shortAnswer:"-Xss configures the stack size per individual thread; -Xmx configures the maximum total heap size for the entire JVM process.",explanation:"-Xss1m assigns 1 MB of stack memory to every created thread. -Xmx4g sets the upper limit of the shared JVM Heap to 4 Gigabytes. High -Xss allows deeper recursion but reduces total thread capacity.",hint:"Per-thread stack depth vs global heap capacity.",level:"Intermediate",codeExample:"java -Xms2g -Xmx4g -Xss512k -jar academy-app.jar"},{question:"What is Sukanta Hui's Core Architectural Rule regarding Stack and Heap memory visualization?",shortAnswer:"Always visualize the Stack as the active execution trajectory of verbs, and the Heap as the persistent reservoir of nouns (entities).",explanation:"At the Barrackpore academy, Sukanta Hui teaches that methods, computations, and transient pointers live on the rapid, fleeting Stack (the 'verbs' of the program), while objects, domain models, and business state reside securely on the managed Heap (the 'nouns' of the program).",hint:"Stack is the flow of action; Heap is the ground of existence.",level:"Beginner",codeExample:`// Stack (Verb/Action): calculateFinalScore(studentRef)
// Heap (Noun/Entity): StudentRecord { name: "Abhronila", marks: 98.5 }`}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulsePointer {
            0%, 100% { stroke-dashoffset: 0; }
            50% { stroke-dashoffset: 12; }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-pointer-flow {
            stroke-dasharray: 6 3;
            animation: pulsePointer 2.5s linear infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Memory Model: Reference Variables on Stack Pointing to Object Instances on Heap"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dive deep into the dual-engine JVM memory runtime: understanding how thread-private LIFO Stack Frames manage local execution contexts and 64-bit reference pointers, while the globally shared JVM Heap manages object graphs, generational collections, and pass-by-value pointer mutations."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🧠"})," Stack vs Heap: Dual-Engine JVM Runtime Architecture"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"The Java Virtual Machine organizes application memory into two primary runtime data areas with vastly different responsibilities:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-5 bg-slate-950 rounded-xl border border-sky-500/30 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm",children:"Thread Call Stack (LIFO)"}),e.jsx("span",{className:"px-2 py-0.5 bg-sky-500/20 text-sky-300 rounded text-[10px]",children:"Thread-Private"})]}),e.jsxs("ul",{className:"space-y-1.5 text-slate-300 font-sans text-xs",children:[e.jsxs("li",{children:["• Stores method ",e.jsx("strong",{children:"Stack Frames"})," (LVT, Operand Stack, Frame Data)."]}),e.jsxs("li",{children:["• Holds primitive local variables directly (e.g. ",e.jsx("code",{className:"text-sky-300",children:"int, double, boolean"}),")."]}),e.jsx("li",{children:"• Holds 64-bit/32-bit reference handles pointing to Heap memory addresses."}),e.jsx("li",{children:"• Ultra-fast allocation/deallocation (adjusts CPU stack pointer on frame exit)."}),e.jsxs("li",{children:["• Throws ",e.jsx("code",{className:"text-rose-400 font-mono",children:"StackOverflowError"})," on runaway recursion."]})]})]}),e.jsxs("div",{className:"p-5 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm",children:"JVM Heap Memory (Dynamic)"}),e.jsx("span",{className:"px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded text-[10px]",children:"Thread-Shared"})]}),e.jsxs("ul",{className:"space-y-1.5 text-slate-300 font-sans text-xs",children:[e.jsxs("li",{children:["• Stores all ",e.jsx("strong",{children:"Class Instances (Objects)"})," and Array structures."]}),e.jsx("li",{children:"• Holds all instance variables (primitives and references) inside object memory."}),e.jsx("li",{children:"• Partitioned into Young Gen (Eden, S0, S1) and Old / Tenured Generation."}),e.jsx("li",{children:"• Managed automatically by the Garbage Collector tracing GC Roots."}),e.jsxs("li",{children:["• Throws ",e.jsx("code",{className:"text-rose-400 font-mono",children:"OutOfMemoryError: Java heap space"})," on exhaustion."]})]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Pass-by-Value Reference Semantics):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," was passed into ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"upgradeScholarship(swadeep, 3000.0)"}),", Java copied the 64-bit address ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0x31BEFD9F"})," into the parameter slot. Mutating the object modified the shared Heap record. However, when ",e.jsx("strong",{children:"Tuhina Das"})," was passed to ",e.jsx("code",{className:"text-purple-400 font-mono",children:"attemptReferenceReassignment(tuhina)"}),", reassigning the parameter only modified the callee's local Stack slot, leaving Tuhina's original record completely untouched!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," JVM Memory Anatomy: Stack Frames, Pointers & Generational Heap"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Interactive visual tracing of Stack Frame execution and Heap object allocation:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 340",className:"w-full h-auto","aria-label":"Stack Frames and Heap Generational Memory Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"stackGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#0284c7"}),e.jsx("stop",{offset:"100%",stopColor:"#0369a1"})]}),e.jsxs("linearGradient",{id:"heapGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]}),e.jsx("marker",{id:"ptrArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#38bdf8"})}),e.jsx("marker",{id:"ptrArrow2",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#a855f7"})})]}),e.jsx("rect",{x:"25",y:"25",width:"310",height:"290",rx:"10",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"180",y:"52",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"THREAD CALL STACK (LIFO)"}),e.jsx("text",{x:"180",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Thread-1 Stack (-Xss1m)"}),e.jsx("rect",{x:"40",y:"85",width:"280",height:"100",rx:"6",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"103",fill:"#bae6fd",fontSize:"10",fontWeight:"bold",children:"Stack Frame: main()"}),e.jsx("rect",{x:"50",y:"112",width:"260",height:"22",rx:"3",fill:"#0f172a"}),e.jsx("text",{x:"58",y:"127",fill:"#fef08a",fontSize:"9",fontFamily:"monospace",children:"int baseYear = 2026 (Primitive)"}),e.jsx("rect",{x:"50",y:"138",width:"260",height:"22",rx:"3",fill:"#0f172a"}),e.jsx("text",{x:"58",y:"153",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"swadeepRef = 0x31BEFD9F (Pointer)"}),e.jsx("rect",{x:"50",y:"164",width:"260",height:"16",rx:"3",fill:"#0f172a"}),e.jsx("text",{x:"58",y:"176",fill:"#a855f7",fontSize:"9",fontFamily:"monospace",children:"tuhinaRef  = 0x0EED1F14 (Pointer)"}),e.jsx("rect",{x:"40",y:"195",width:"280",height:"95",rx:"6",fill:"#1e293b",stroke:"#06b6d4",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"213",fill:"#67e8f9",fontSize:"10",fontWeight:"bold",children:"Stack Frame: upgradeScholarship()"}),e.jsx("rect",{x:"50",y:"222",width:"260",height:"25",rx:"3",fill:"#0f172a"}),e.jsx("text",{x:"58",y:"238",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"recordParam = 0x31BEFD9F [Copy]"}),e.jsx("rect",{x:"50",y:"252",width:"260",height:"25",rx:"3",fill:"#0f172a"}),e.jsx("text",{x:"58",y:"268",fill:"#fef08a",fontSize:"9",fontFamily:"monospace",children:"double bonusInr = 3000.00"}),e.jsx("text",{x:"180",y:"306",fill:"#64748b",fontSize:"8",textAnchor:"middle",children:"Stack Frames pushed on call, popped on return"}),e.jsx("path",{d:"M 320 150 C 400 150, 420 120, 500 120",fill:"none",stroke:"#38bdf8",strokeWidth:"2",className:"animate-pointer-flow",markerEnd:"url(#ptrArrow)"}),e.jsx("path",{d:"M 320 235 C 400 235, 420 135, 500 135",fill:"none",stroke:"#38bdf8",strokeWidth:"2",strokeDasharray:"4 2",markerEnd:"url(#ptrArrow)"}),e.jsx("path",{d:"M 320 172 C 400 172, 420 230, 500 230",fill:"none",stroke:"#a855f7",strokeWidth:"2",className:"animate-pointer-flow",markerEnd:"url(#ptrArrow2)"}),e.jsx("rect",{x:"470",y:"25",width:"425",height:"290",rx:"10",fill:"#0f172a",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"682",y:"52",fill:"#34d399",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"JVM HEAP MEMORY (Shared, Managed by GC)"}),e.jsx("text",{x:"682",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Young Generation (Eden) & Tenured Old Gen"}),e.jsx("rect",{x:"490",y:"85",width:"385",height:"95",rx:"6",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("div",{className:"flex items-center justify-between",children:e.jsx("text",{x:"500",y:"103",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"Object @ 0x31BEFD9F (StudentScholarshipRecord)"})}),e.jsx("rect",{x:"500",y:"110",width:"365",height:"20",rx:"3",fill:"#022c22"}),e.jsx("text",{x:"510",y:"124",fill:"#6ee7b7",fontSize:"9",fontFamily:"monospace",children:"Header: [Mark Word: 8B] [Klass Word: 4B]"}),e.jsx("rect",{x:"500",y:"134",width:"365",height:"40",rx:"3",fill:"#022c22"}),e.jsx("text",{x:"510",y:"148",fill:"#ecfdf5",fontSize:"9",fontFamily:"monospace",children:'studentId=101 | studentName="Swadeep Paul"'}),e.jsx("text",{x:"510",y:"164",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:'campus="Barrackpore Central" | fee=₹15,000.00'}),e.jsx("rect",{x:"490",y:"195",width:"385",height:"95",rx:"6",fill:"#3b0764",stroke:"#a855f7",strokeWidth:"1.5"}),e.jsx("text",{x:"500",y:"213",fill:"#e9d5ff",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"Object @ 0x0EED1F14 (StudentScholarshipRecord)"}),e.jsx("rect",{x:"500",y:"220",width:"365",height:"20",rx:"3",fill:"#1e1b4b"}),e.jsx("text",{x:"510",y:"234",fill:"#c084fc",fontSize:"9",fontFamily:"monospace",children:"Header: [Mark Word: 8B] [Klass Word: 4B]"}),e.jsx("rect",{x:"500",y:"244",width:"365",height:"40",rx:"3",fill:"#1e1b4b"}),e.jsx("text",{x:"510",y:"258",fill:"#faf5ff",fontSize:"9",fontFamily:"monospace",children:'studentId=102 | studentName="Tuhina Das"'}),e.jsx("text",{x:"510",y:"274",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:'campus="Naihati" | fee=₹14,500.00'}),e.jsx("text",{x:"682",y:"306",fill:"#6ee7b7",fontSize:"8",textAnchor:"middle",children:"All instances dynamically allocated; collected when GC Roots are severed"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"StackHeapMemoryModelDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The code below traces Stack Frame allocations, reference pointer passing, pass-by-value mutations, reference reassignments, and GC eligibility in real-time:"}),e.jsx(t,{fileName:"StackHeapMemoryModelDemo.java",code:S})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & JVM Memory Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Java is Purely Pass-by-Value"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"When passing an object reference to a method, the 64-bit memory pointer value is copied to the parameter slot on the callee's Stack Frame. Mutating fields alters the shared Heap object, but reassigning the parameter variable only updates the local Stack slot."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Stack Frame Zero-GC Reclamation"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"When a method completes, the JVM CPU Stack Pointer simply decrements/increments to pop the frame. All local variables and pointers are reclaimed in nanoseconds with zero Garbage Collector workload!"})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," GC Roots & Reachability Graph"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"The JVM Garbage Collector traces live objects starting from active Stack variables, JNI pointers, and static class references (GC Roots). When all references to a Heap object are removed, it is marked as unreachable and recycled."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Reference Size & Compressed OOPs"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["On 64-bit HotSpot JVMs with heaps under 32 GB, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"-XX:+UseCompressedOops"})," is enabled by default, compressing 64-bit pointers down to 32 bits (4 bytes) by taking advantage of 8-byte object alignment."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Assuming Parameter Reassignment Modifies Caller"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Beginners often believe that reassigning a method parameter ",e.jsx("code",{className:"text-rose-300 font-mono",children:"param = new Student()"})," swaps the caller's object. Because Java passes copies of reference pointers, the caller's variable remains completely unchanged."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// BUGGY ASSUMPTION:
void replaceStudent(Student s) {
    s = new Student("New Student"); // Caller's variable NEVER changes!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Return New Instance or Mutate via Invariants"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Either return the newly created instance from the method, or mutate fields through guarded domain methods on the existing reference."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// CLEAN DESIGN: Return the new object
Student replaceStudent(Student existing) {
    return new Student("New Student"); // Caller receives new pointer explicitly
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-sky-500/10 p-6 md:p-8 rounded-2xl border border-indigo-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why does Java avoid manual pointer arithmetic?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["In languages like C/C++, raw memory pointers allow arithmetic (",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ptr++"}),"), leading to buffer overflows, dangling pointers, and memory corruption. In Java, reference variables on the Stack are strictly opaque handles managed by the JVM. You can dereference behaviors via the dot (",e.jsx("code",{className:"text-indigo-300 font-mono",children:"."}),") operator, but you can never perform address math, guaranteeing memory safety and thread integrity!"]})]}),e.jsx(s,{quote:"Think of the Stack as the active stream of your thoughts—fleeting, fast, and organized in strict sequence. The Heap is the library of your permanent knowledge. Keep your Stack lightweight, and protect your Heap with disciplined encapsulation.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(a,{questions:w})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(n,{content:j,fileName:"Topic4_Stack_Heap_Memory_Model_Note.txt"})]})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{k as T,O as a,I as b,T as c,P as d};
