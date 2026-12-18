import{j as t}from"./vendor-react-core-ChRuzK86.js";import{J as e}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 0: The Concept of Abstraction: Hiding Implementation Details\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractionConceptFoundationsDemo {\r
\r
    // Abstract Class: Hides internal complexity of biometric authentication\r
    public abstract static class BiometricTerminalAuth {\r
        protected String terminalLocation;\r
\r
        public BiometricTerminalAuth(String location) {\r
            this.terminalLocation = location;\r
        }\r
\r
        // ABSTRACT METHOD: What to do (contract), NOT how to do it\r
        public abstract boolean verifyIdentity(String traineeId, byte[] biometricSample);\r
\r
        // CONCRETE METHOD: Common interface exposed to caller\r
        public void authenticateAndAdmit(String traineeId, byte[] sample) {\r
            System.out.println("  [TERMINAL " + terminalLocation + "] Initiating identity verification for " + traineeId);\r
            boolean verified = verifyIdentity(traineeId, sample);\r
            if (verified) {\r
                System.out.println("  [ACCESS GRANTED] Door unlocked at " + terminalLocation);\r
            } else {\r
                System.out.println("  [ACCESS DENIED] Biometric mismatch at " + terminalLocation);\r
            }\r
        }\r
    }\r
\r
    // Concrete Implementation: Fingerprint Scanner\r
    public static class FingerprintScanner extends BiometricTerminalAuth {\r
        public FingerprintScanner(String location) { super(location); }\r
\r
        @Override\r
        public boolean verifyIdentity(String traineeId, byte[] sample) {\r
            System.out.println("  [FINGERPRINT HARDWARE] Optical scanning ridges & minutiae points...");\r
            return sample != null && sample.length > 0;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE CONCEPT OF ABSTRACTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BiometricTerminalAuth terminal = new FingerprintScanner("Barrackpore Hub Lab-1");\r
        byte[] dummyFingerprint = new byte[]{1, 2, 3, 4};\r
\r
        terminal.authenticateAndAdmit("Swadeep-101", dummyFingerprint);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 0: The Concept of Abstraction\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ABSTRACTION:\r
   - Focus on WHAT to do rather than HOW to do it.\r
   - Achieved in Java via:\r
     1. Abstract Classes (0% to 100% partial abstraction).\r
     2. Interfaces (100% pure abstraction).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is Abstraction in Object-Oriented Programming and Java?",shortAnswer:"Abstraction is the process of hiding internal implementation complexities and showing only the essential feature set / interface to the outside world.",explanation:"Allows software engineers to focus on WHAT an object does rather than HOW it achieves it internally.",hint:"Hiding internal complexity while exposing essential interface.",level:"Beginner",codeExample:"abstract class Vehicle { abstract void drive(); }"}];function c(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 0"}),t.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Core OOP Pillar"})]}),t.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Concept of Abstraction: Hiding Implementation Details"}),t.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the fourth pillar of OOP: separating public contract from internal machinery, reducing cognitive load, and building extensible architectural boundaries."})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:s,title:"AbstractionConceptFoundationsDemo.java",highlightLines:[11,18,21,32,45]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Abstraction Foundations FAQs",questions:i})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:o,title:"Module 002_007 Topic 0: Concept of Abstraction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic0_abstraction_note.txt"})}),t.jsx(r,{note:"When Swadeep presses the accelerator in a car, he doesn't need to know how the fuel injection valve works. That is Abstraction: essential controls exposed, complex machinery hidden! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 1: What is an Abstract Class: Definition, Syntax & 'abstract' Keyword\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractClassSyntaxDemo {\r
\r
    // ABSTRACT CLASS: Declared using 'abstract' modifier\r
    public abstract static class CourseCurriculum {\r
        protected String courseTitle;\r
        protected int durationHours;\r
\r
        public CourseCurriculum(String title, int hours) {\r
            this.courseTitle = title;\r
            this.durationHours = hours;\r
        }\r
\r
        // Abstract method: Signature only\r
        public abstract void conductFinalAssessment();\r
\r
        // Concrete method: Fully implemented logic\r
        public void printCurriculumSummary() {\r
            System.out.printf("  [CURRICULUM] %s (%d Total Hours)\\n", courseTitle, durationHours);\r
        }\r
    }\r
\r
    // Concrete Subclass\r
    public static class FullStackJavaCurriculum extends CourseCurriculum {\r
        public FullStackJavaCurriculum() {\r
            super("Full Stack Java & Spring Boot", 180);\r
        }\r
\r
        @Override\r
        public void conductFinalAssessment() {\r
            System.out.println("  [ASSESSMENT] Full Stack Capstone: Building Multi-tier Banking App with Spring & React!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: ABSTRACT CLASS SYNTAX & STRUCTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CourseCurriculum curriculum = new FullStackJavaCurriculum();\r
        curriculum.printCurriculumSummary();\r
        curriculum.conductFinalAssessment();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 1: Abstract Class Syntax & Definition\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ABSTRACT CLASS ANATOMY:\r
   - Keyword: 'abstract class ClassName { ... }'\r
   - Can hold: abstract methods, concrete methods, constructors, instance fields, static variables.\r
   - Purpose: Define common baseline state and mandate subclass implementation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is an Abstract Class in Java and how is it declared?",shortAnswer:"A class declared with the 'abstract' keyword ('public abstract class ClassName { ... }') that serves as an incomplete template for subclasses and cannot be directly instantiated.",explanation:"Can contain both abstract methods (without bodies) and concrete methods (with bodies).",hint:"Declared with 'abstract' modifier; incomplete template that cannot be instantiated directly.",level:"Beginner",codeExample:"public abstract class BaseService { public abstract void execute(); }"}];function m(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 1"}),t.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Syntax & Structure"})]}),t.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is an Abstract Class: Definition, Syntax & the ",t.jsx("code",{className:"text-amber-400 font-mono",children:"abstract"})," Keyword"]}),t.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn the structure and grammar of abstract classes: combining concrete state with abstract method declarations to establish rigid subclass blueprints."})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:l,title:"AbstractClassSyntaxDemo.java",highlightLines:[11,19,22,29,35,45]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Abstract Class Syntax FAQs",questions:u})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:d,title:"Module 002_007 Topic 1: Abstract Class Syntax",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic1_abstract_syntax_note.txt"})}),t.jsx(r,{note:"An abstract class is an architectural blueprint. It says: 'Here are the common features I provide, and here are the specific methods you MUST implement yourself!' — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 2: Why Abstract Classes CANNOT Be Directly Instantiated with 'new'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractInstantiationRestrictionsDemo {\r
\r
    public abstract static class DatabaseConnector {\r
        // Abstract method without implementation body:\r
        public abstract void establishConnection();\r
    }\r
\r
    public static class MySQLConnector extends DatabaseConnector {\r
        @Override\r
        public void establishConnection() {\r
            System.out.println("  [MYSQL] Connected via port 3306 to Barrackpore central DB.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: WHY ABSTRACT CLASSES CANNOT USE 'new' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. ATTEMPTING TO INSTANTIATE ABSTRACT CLASS DIRECTLY:\r
        // DatabaseConnector db = new DatabaseConnector(); // COMPILE ERROR!\r
        // Error: "DatabaseConnector is abstract; cannot be instantiated"\r
\r
        System.out.println(">>> Why direct 'new DatabaseConnector()' is strictly illegal:");\r
        System.out.println("  1. Incomplete Definition: DatabaseConnector has abstract methods without code bodies.");\r
        System.out.println("  2. JVM Safety: If 'new' were allowed, calling 'db.establishConnection()' would crash");\r
        System.out.println("     because the JVM would have zero bytecodes to execute!");\r
        System.out.println("  3. Solution: Must instantiate a concrete subclass (e.g. MySQLConnector)!");\r
\r
        System.out.println("\\n>>> 2. Instantiating concrete subclass via superclass reference:");\r
        DatabaseConnector db = new MySQLConnector();\r
        db.establishConnection();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 2: Why Abstract Classes Cannot Be Instantiated\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTANTIATION RULES:\r
   - 'new AbstractClass()' → COMPILE ERROR ("cannot be instantiated").\r
   - Can declare reference variables: 'AbstractClass ref;' (100% legal).\r
   - Only concrete child subclasses that implement all abstract methods can be instantiated.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why does the Java compiler prohibit creating an object of an abstract class ('new AbstractClass()')?",shortAnswer:"Because an abstract class is conceptually incomplete and may contain abstract methods with no code body; if an instance were created, calling an abstract method would have no bytecode to execute.",explanation:"To guarantee runtime reliability, Java permits instantiation only of fully concrete subclasses.",hint:"Incomplete definition with missing method bodies would cause undefined runtime behavior.",level:"Beginner",codeExample:"// Compile Error: Base b = new Base();"}];function x(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 2"}),t.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compiler Prohibitions"})]}),t.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Abstract Classes CANNOT Be Directly Instantiated with ",t.jsx("code",{className:"text-rose-400 font-mono",children:"new"})]}),t.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep-dive into the architectural reasons why Java strictly prohibits direct instantiation of abstract types, guaranteeing zero runtime undefined method crashes."})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:b,title:"AbstractInstantiationRestrictionsDemo.java",highlightLines:[10,12,16,32]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Abstract Class Instantiation FAQs",questions:h})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:p,title:"Module 002_007 Topic 2: Abstract Instantiation Restrictions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic2_instantiation_restrictions_note.txt"})}),t.jsx(r,{note:"You cannot build a 'Generic Vehicle' on a factory line—you can only build a Car, a Truck, or a Motorcycle! That is why Abstract Classes cannot be instantiated with new. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 3: Abstract Methods: Method Signature Without Body\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractMethodsSignatureRulesDemo {\r
\r
    public abstract static class SalaryPayrollProcessor {\r
\r
        // ABSTRACT METHOD:\r
        // 1. Declared with 'abstract' keyword\r
        // 2. Has NO curly braces '{ ... }'\r
        // 3. Terminated strictly by a semicolon ';'\r
        public abstract double computeNetPay(double grossSalary, double taxRate);\r
\r
        // Abstract method with multiple parameters\r
        public abstract void generatePaySlip(String employeeName, double netAmount);\r
    }\r
\r
    public static class FullTimeStaffPayroll extends SalaryPayrollProcessor {\r
        @Override\r
        public double computeNetPay(double grossSalary, double taxRate) {\r
            double taxDeduction = grossSalary * (taxRate / 100.0);\r
            return grossSalary - taxDeduction + 2500.0; // Adding full-time allowance\r
        }\r
\r
        @Override\r
        public void generatePaySlip(String employeeName, double netAmount) {\r
            System.out.printf("  [PAYSLIP] Employee: %s | Net Disbursed: ₹%.2f\\n", employeeName, netAmount);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: ABSTRACT METHOD SIGNATURE RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SalaryPayrollProcessor processor = new FullTimeStaffPayroll();\r
        double net = processor.computeNetPay(60000.0, 10.0);\r
        processor.generatePaySlip("Swadeep Paul", net);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 3: Abstract Method Signature Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ABSTRACT METHOD SYNTAX:\r
   - 'public abstract ReturnType methodName(paramList);'\r
   - NO body '{ ... }' allowed.\r
   - Semicolon ';' is mandatory.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is an Abstract Method in Java and how is its syntax structured?",shortAnswer:"An abstract method is a method declared with the 'abstract' keyword that contains ONLY a method signature and return type, with NO method body, terminated immediately by a semicolon ';'.",explanation:"Subclasses extending the abstract class are mandated by the compiler to implement the body.",hint:"Signature only without curly braces, terminated by semicolon.",level:"Beginner",codeExample:"public abstract double calculateArea(double radius);"}];function S(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 3"}),t.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Method Contracts"})]}),t.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Abstract Methods: Method Signature Without Body"}),t.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how abstract methods establish mandatory architectural contracts: defining parameter signatures, return types, and exception profiles without implementation code."})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:y,title:"AbstractMethodsSignatureRulesDemo.java",highlightLines:[15,18,22,29,40]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Abstract Methods FAQs",questions:g})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:A,title:"Module 002_007 Topic 3: Abstract Method Signatures",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic3_abstract_methods_note.txt"})}),t.jsx(r,{note:"An abstract method is a promise: it tells the compiler that every concrete child subclass will provide real executable code for this exact signature! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 4: Rules of Abstract Methods: Can ONLY Exist Inside Abstract Classes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractMethodEnclosureRulesDemo {\r
\r
    // RULE: If a class declares even ONE abstract method, the class MUST be marked 'abstract'!\r
    public abstract static class NetworkProtocol {\r
        // Abstract method\r
        public abstract void transmitPacket(byte[] payload);\r
\r
        // Concrete helper\r
        public void logTransmission(int byteCount) {\r
            System.out.printf("  [NETWORK] Dispatched %d bytes over Barrackpore Gigabit LAN.\\n", byteCount);\r
        }\r
    }\r
\r
    // Concrete implementation\r
    public static class Http3Protocol extends NetworkProtocol {\r
        @Override\r
        public void transmitPacket(byte[] payload) {\r
            System.out.println("  [HTTP/3 QUIC] Encapsulated payload in UDP frame.");\r
            super.logTransmission(payload.length);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ABSTRACT METHOD ENCLOSURE RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NetworkProtocol protocol = new Http3Protocol();\r
        protocol.transmitPacket(new byte[]{10, 20, 30, 40, 50});\r
\r
        System.out.println("\\n>>> Compiler Law:");\r
        System.out.println("  - A regular (concrete) class CANNOT contain abstract methods.");\r
        System.out.println("  - Writing 'abstract void test();' inside 'class Regular {}' triggers:");\r
        System.out.println("    'Regular is not abstract and does not override abstract method test()'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 4: Rules of Abstract Method Enclosure\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENCLOSURE RULE:\r
   - Any class containing &ge;1 abstract method MUST be declared 'abstract'.\r
   - Conversely: An abstract class can have 0 abstract methods (valid syntax).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Can an abstract method exist inside a regular (concrete) class in Java?",shortAnswer:"No! If a class declares or inherits an abstract method without implementing it, the class MUST be explicitly declared 'abstract' by the developer.",explanation:"Failure to declare the class as abstract causes a compile-time error.",hint:"Abstract methods can only live inside abstract classes or interfaces.",level:"Beginner",codeExample:"// Compile Error: class Normal { abstract void run(); }"}];function N(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 4"}),t.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compiler Constraints"})]}),t.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Rules of Abstract Methods: Can ONLY Exist Inside Abstract Classes"}),t.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why Java requires classes containing abstract methods to be explicitly declared ",t.jsx("code",{className:"text-amber-400 font-mono",children:"abstract"}),"."]})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:f,title:"AbstractMethodEnclosureRulesDemo.java",highlightLines:[11,13,20,31]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Abstract Method Enclosure FAQs",questions:T})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:C,title:"Module 002_007 Topic 4: Abstract Method Enclosure",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic4_enclosure_rules_note.txt"})}),t.jsx(r,{note:"If a class has even a single unimplemented method, the entire class is incomplete and must wear the 'abstract' badge! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{E as T,I as a,k as b,O as c,R as d};
