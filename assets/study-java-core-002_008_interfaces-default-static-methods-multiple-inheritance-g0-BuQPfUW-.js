import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 0: What is an Interface: 100% Abstract Contract and Blueprint of Behavior\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class InterfaceContractFoundationsDemo {\r
\r
    // INTERFACE: 100% abstract contract specifying capabilities\r
    public interface AcademicExaminer {\r
        // Method contract: WHAT to do, completely decoupled from HOW\r
        void conductPracticalAssessment(String traineeName, String projectModule);\r
        int calculateScore(int rawMarks, int attendanceBonus);\r
    }\r
\r
    // Concrete class fulfilling the contract\r
    public static class JavaSpecialistExaminer implements AcademicExaminer {\r
        @Override\r
        public void conductPracticalAssessment(String traineeName, String projectModule) {\r
            System.out.printf("  [EXAM LAB] Assessing %s on '%s' in Barrackpore terminal sandbox.\\n",\r
                    traineeName, projectModule);\r
        }\r
\r
        @Override\r
        public int calculateScore(int rawMarks, int attendanceBonus) {\r
            return rawMarks + attendanceBonus;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS AN INTERFACE IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicExaminer examiner = new JavaSpecialistExaminer();\r
        examiner.conductPracticalAssessment("Swadeep Paul", "Spring Boot Cloud Architecture");\r
        int finalScore = examiner.calculateScore(90, 5);\r
\r
        System.out.println("  -> Final Assessed Score: " + finalScore + "/100");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 0: What is an Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERFACE FUNDAMENTALS:\r
   - Keyword: 'interface InterfaceName { ... }'\r
   - Pure contract: All traditional methods are implicitly 'public abstract'.\r
   - Establishes loose coupling between callers and service providers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What is an Interface in Java and what does it represent?",shortAnswer:"An interface is a reference type in Java that acts as a pure contract and behavioral blueprint, specifying WHAT a class should do without specifying HOW it is done.",explanation:"Interfaces achieve total abstraction, loose coupling, and enable multiple inheritance of type in Java.",hint:"Pure behavioral blueprint and contract specifying what methods a class must implement.",level:"Beginner",codeExample:"public interface Flyable { void fly(); }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Contract-Based Design"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What is an Interface: A 100% Abstract Contract & Blueprint"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover the primary mechanism for decoupling in Java: pure behavioral interfaces that define architectural contracts without implementation baggage."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"InterfaceContractFoundationsDemo.java",highlightLines:[11,13,14,18,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Interface Foundations FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 002_008 Topic 0: What is an Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic0_interface_note.txt"})}),e.jsx(r,{note:"An interface is a signed legal contract. It says: 'Any class that implements me guarantees to provide these exact capabilities!' — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),o=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 1: Declaring Interfaces Using the 'interface' Keyword\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class DeclaringInterfacesSyntaxDemo {\r
\r
    // Interface declaration syntax:\r
    // 'public interface InterfaceName { ... }'\r
    public interface CloudStorageService {\r
        // Constant (Implicitly: public static final)\r
        String DEFAULT_REGION = "ap-south-1 (Mumbai / Kolkata DC)";\r
\r
        // Abstract method (Implicitly: public abstract)\r
        void uploadFile(String bucketName, String fileName, byte[] data);\r
        byte[] downloadFile(String bucketName, String fileName);\r
    }\r
\r
    public static class LocalAwsStorage implements CloudStorageService {\r
        @Override\r
        public void uploadFile(String bucket, String file, byte[] data) {\r
            System.out.printf("  [UPLOAD] Uploaded %s (%d bytes) to bucket '%s' in %s\\n",\r
                    file, data.length, bucket, DEFAULT_REGION);\r
        }\r
\r
        @Override\r
        public byte[] downloadFile(String bucket, String file) {\r
            System.out.printf("  [DOWNLOAD] Fetched %s from bucket '%s'\\n", file, bucket);\r
            return new byte[]{1, 2, 3};\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: DECLARING INTERFACES IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CloudStorageService storage = new LocalAwsStorage();\r
        storage.uploadFile("barrackpore-trainee-vault", "swadeep_project.zip", new byte[1024]);\r
        storage.downloadFile("barrackpore-trainee-vault", "swadeep_project.zip");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 1: Declaring Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERFACE SYNTAX & IMPLICIT MODIFIERS:\r
   - 'public interface Name { ... }'\r
   - Variables → Implicitly 'public static final'.\r
   - Methods → Implicitly 'public abstract'.\r
   - Stored in its own '.java' / '.class' file.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What are the default implicit modifiers for variables and methods declared inside an interface in Java?",shortAnswer:"Variables are implicitly 'public static final' (constants). Methods without bodies are implicitly 'public abstract'.",explanation:"Even if you omit the keywords 'public', 'static', 'final', or 'abstract', the compiler automatically adds them.",hint:"Variables = public static final; Methods = public abstract.",level:"Beginner",codeExample:"interface Test { int X = 10; void run(); }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Syntax & Modifiers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Declaring Interfaces Using the ",e.jsx("code",{className:"text-amber-400 font-mono",children:"interface"})," Keyword"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn the formal declaration syntax of interfaces: implicit ",e.jsx("code",{className:"text-amber-300 font-mono",children:"public static final"})," constant rules and implicit ",e.jsx("code",{className:"text-amber-300 font-mono",children:"public abstract"})," method modifiers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"DeclaringInterfacesSyntaxDemo.java",highlightLines:[12,14,17,18,21,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Declaring Interfaces FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_008 Topic 1: Declaring Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic1_declaring_interfaces_note.txt"})}),e.jsx(r,{note:"You don't need to type 'public abstract' on every interface method—Java puts them there automatically! Keep your interfaces clean and uncluttered. — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 2: Implementing Interfaces Using the 'implements' Keyword\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class ImplementingInterfacesDemo {\r
\r
    public interface SecurityAuthenticator {\r
        boolean authenticate(String user, String password);\r
        void logAccess(String user, boolean status);\r
    }\r
\r
    // Implementing class using 'implements'\r
    public static class AcademyPortalAuth implements SecurityAuthenticator {\r
\r
        // CRITICAL RULE: Overriding method MUST be declared 'public' because\r
        // interface methods are implicitly public and Java forbids narrowing access!\r
        @Override\r
        public boolean authenticate(String user, String password) {\r
            return "swadeep".equalsIgnoreCase(user) && "java2026".equals(password);\r
        }\r
\r
        @Override\r
        public void logAccess(String user, boolean status) {\r
            System.out.printf("  [SECURITY AUDIT] User '%s' login attempt: %s @ Barrackpore Hub\\n",\r
                    user, (status ? "SUCCESS (Access Granted)" : "FAILED (Access Denied)"));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: IMPLEMENTING INTERFACES IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SecurityAuthenticator auth = new AcademyPortalAuth();\r
        boolean ok = auth.authenticate("swadeep", "java2026");\r
        auth.logAccess("swadeep", ok);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 2: Implementing Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'implements' KEYWORD RULES:\r
   - Syntax: 'class MyClass implements MyInterface { ... }'\r
   - ALL interface methods MUST be overridden with 'public' access modifier.\r
   - Forgetting 'public' causes: 'attempting to assign weaker access privileges'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why MUST an overriding method in an implementing class be explicitly declared 'public'?",shortAnswer:"Because interface methods are implicitly 'public'. If the implementing class omits 'public', it receives default (package-private) access, which narrows the access privileges and triggers a compile-time error.",explanation:"'cannot assign weaker access privileges; was public' is a very common beginner compilation error in Java.",hint:"Interface methods are public; child cannot reduce access to default/package.",level:"Beginner",codeExample:"// Mandatory: public void methodName() { ... }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Implementation Rules"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implementing Interfaces Using the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"implements"})," Keyword"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the rules of interface fulfillment: why overriding methods must be explicitly declared ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"public"})," and how to satisfy compiler contract requirements."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ImplementingInterfacesDemo.java",highlightLines:[10,15,19,24,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Implementing Interfaces FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 002_008 Topic 2: Implementing Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic2_implementing_interfaces_note.txt"})}),e.jsx(r,{note:"Always make your overriding methods 'public'! If you forget 'public', Java gives default access, which narrows the visibility and causes a compilation error. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 3: Implementing Multiple Interfaces: Safe Multiple Inheritance in Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class MultipleInterfacesImplementationDemo {\r
\r
    // Capability 1: Printable Badge\r
    public interface PrintableBadge {\r
        void printBadge();\r
    }\r
\r
    // Capability 2: Cloud Access\r
    public interface CloudSandboxAccess {\r
        void grantAwsSandbox(String labId);\r
    }\r
\r
    // Capability 3: Placement Eligible\r
    public interface PlacementEligible {\r
        void registerPlacementDrive(String company);\r
    }\r
\r
    // Class implementing MULTIPLE interfaces (Comma-separated list):\r
    public static class FullStackTrainee implements PrintableBadge, CloudSandboxAccess, PlacementEligible {\r
        private String name;\r
\r
        public FullStackTrainee(String name) { this.name = name; }\r
\r
        @Override\r
        public void printBadge() {\r
            System.out.printf("  [BADGE] Trainee: %s | Coder & AccoTax Barrackpore\\n", name);\r
        }\r
\r
        @Override\r
        public void grantAwsSandbox(String labId) {\r
            System.out.printf("  [AWS CLOUD] Sandbox allocated: %s for %s\\n", labId, name);\r
        }\r
\r
        @Override\r
        public void registerPlacementDrive(String company) {\r
            System.out.printf("  [PLACEMENT] %s registered for %s campus drive!\\n", name, company);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: MULTIPLE INTERFACES IMPLEMENTATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FullStackTrainee swadeep = new FullStackTrainee("Swadeep Paul");\r
\r
        // Fulfilling all 3 independent capabilities:\r
        swadeep.printBadge();\r
        swadeep.grantAwsSandbox("AWS-LAB-NODE-77");\r
        swadeep.registerPlacementDrive("TCS Digital");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 3: Multiple Interfaces Implementation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE INTERFACE IMPLEMENTATION:\r
   - Syntax: 'class C extends ParentClass implements InterfaceA, InterfaceB, InterfaceC { ... }'\r
   - Safe: No multiple inheritance state conflicts because interfaces hold zero instance fields.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How does Java solve multiple inheritance safely through interfaces?",shortAnswer:"A Java class can implement multiple interfaces simultaneously ('implements A, B, C'). Since traditional interfaces contain no instance state and only method signatures, there is no memory layout ambiguity or field collision.",explanation:"Allows a class to assume multiple behavioral roles across different subsystems.",hint:"A single class implements multiple comma-separated interfaces.",level:"Beginner",codeExample:"class Student implements Printable, Serializable, Comparable {}"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Multiple Inheritance"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Implementing Multiple Interfaces in a Single Class: Safe Multiple Inheritance"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how Java achieves rich polymorphic roles without the Diamond Problem: implementing multiple comma-separated interfaces in a single class."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"MultipleInterfacesImplementationDemo.java",highlightLines:[11,16,21,25,43,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Multiple Interfaces FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 002_008 Topic 3: Multiple Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic3_multiple_interfaces_note.txt"})}),e.jsx(r,{note:"While Java forbids extending multiple classes, you can implement as many interfaces as you like! Swadeep can be a Trainee, a CloudDeveloper, and a PlacementCandidate all at once! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 4: Interface Fields: Implicitly 'public static final' Constants\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class InterfaceConstantsRulesDemo {\r
\r
    public interface AcademyConstants {\r
        // All 3 declarations below are 100% IDENTICAL in bytecode!\r
        String HUB_NAME = "Coder & AccoTax Barrackpore";\r
        public static final int PASSING_PERCENTAGE = 75;\r
        public final double GST_RATE = 18.0; // Compiler silently adds 'static'\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: INTERFACE CONSTANTS (public static final) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Accessed directly via Interface Name (since they are static):\r
        System.out.println("  Academy Hub: " + AcademyConstants.HUB_NAME);\r
        System.out.println("  Passing Threshold: " + AcademyConstants.PASSING_PERCENTAGE + "%");\r
        System.out.println("  Standard GST Rate: " + AcademyConstants.GST_RATE + "%");\r
\r
        // 2. Reassignment Attempt:\r
        // AcademyConstants.PASSING_PERCENTAGE = 80; // COMPILE ERROR: cannot assign a value to final variable!\r
\r
        System.out.println("\\n>>> Interface Field Invariants:");\r
        System.out.println("  - 'public': Accessible anywhere.");\r
        System.out.println("  - 'static': Belongs to Interface, loaded once.");\r
        System.out.println("  - 'final' : Immutable constant value.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 4: Interface Fields & Constants\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERFACE CONSTANTS:\r
   - Implicitly: 'public static final'.\r
   - Must be initialized at declaration.\r
   - Access directly via 'InterfaceName.CONSTANT_NAME'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"Why are all variables declared in an interface implicitly 'public static final'?",shortAnswer:"Because interfaces cannot hold instance state or be instantiated, any fields declared in an interface must belong to the interface itself as immutable, globally accessible constants.",explanation:"Any attempt to modify an interface field causes a compilation failure.",hint:"Implicitly public, static, and final constants.",level:"Beginner",codeExample:"interface MathConstants { double PI = 3.14159; }"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Constant Invariants"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Interface Fields: Implicitly ",e.jsx("code",{className:"text-amber-400 font-mono",children:"public static final"})," Constants"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why every field declared inside an interface is an immutable constant, why instance state is impossible in interfaces, and how the compiler inserts modifiers automatically."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"InterfaceConstantsRulesDemo.java",highlightLines:[12,13,14,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Interface Fields FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:A,title:"Module 002_008 Topic 4: Interface Fields",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic4_interface_fields_note.txt"})}),e.jsx(r,{note:"Never write 'public static final int X = 10;' inside an interface—just write 'int X = 10;'. Java makes it public, static, and final for you automatically! — Sukanta Hui"})]})}const _=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{E as T,C as a,M as b,k as c,_ as d};
