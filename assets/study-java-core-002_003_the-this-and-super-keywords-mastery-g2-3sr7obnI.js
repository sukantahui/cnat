import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 10: Using 'super' to Invoke Overridden Parent Class Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class SuperMethodInvocationDemo {\r
\r
    // Parent Class\r
    public static class TraineePortal {\r
        public void login(String username) {\r
            System.out.println("  [BASE PORTAL] Validating credentials for: " + username);\r
            System.out.println("  [BASE PORTAL] Establishing encrypted session...");\r
        }\r
    }\r
\r
    // Child Class (Extends behavior by calling parent method via super.login())\r
    public static class SecureTwoFactorPortal extends TraineePortal {\r
        @Override\r
        public void login(String username) {\r
            // 1. Reuse and execute standard parent login logic\r
            super.login(username);\r
\r
            // 2. Add specialized 2FA OTP verification\r
            System.out.println("  [SECURE 2FA] Sending 6-digit OTP to registered mobile for: " + username);\r
            System.out.println("  [SECURE 2FA] OTP verified successfully! Access granted.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: INVOKING OVERRIDDEN METHODS VIA 'super' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SecureTwoFactorPortal portal = new SecureTwoFactorPortal();\r
        portal.login("Swadeep_Barrackpore");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 10: Using 'super' to Invoke Overridden Parent Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD EXTENSION VIA 'super':\r
   - Calling 'super.methodName()' invokes the parent's version of an overridden method.\r
   - Bypasses dynamic virtual dispatch to execute the base implementation directly.\r
   - Essential for decorating / augmenting base behavior (e.g. adding 2FA after standard login).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why would a subclass method call 'super.methodName()' when overriding a parent method?",shortAnswer:"To reuse and extend the existing superclass implementation without rewriting boilerplate base functionality.",explanation:"This is the primary inheritance reuse pattern in Java (extending behavior rather than replacing it entirely).",hint:"Reuses and extends parent behavior without rewriting base logic.",level:"Beginner",codeExample:"@Override public void save() { super.save(); auditLog(); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Behavior Extension"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super"})," to Invoke Overridden Parent Class Methods"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to decorate and augment base functionality by invoking overridden superclass methods via ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super.method()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"SuperMethodInvocationDemo.java",highlightLines:[12,19,21,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Overridden Methods & 'super' FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 002_003 Topic 10: Invoking Overridden Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic10_super_methods_note.txt"})}),e.jsx(a,{note:"Don't reinvent the wheel: Call super.login() to run standard verification, then add your custom 2FA or security audit right below it! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 11: Using 'super()' to Invoke Parent Class Constructors\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class SuperConstructorInvocationDemo {\r
\r
    // Parent Class (Parameterized Constructor Only)\r
    public static class Person {\r
        private final String fullName;\r
        private final String residentialCity;\r
\r
        public Person(String fullName, String residentialCity) {\r
            this.fullName = fullName;\r
            this.residentialCity = residentialCity;\r
            System.out.printf("  [PARENT Person <init>] Name: %s | City: %s\\n", fullName, residentialCity);\r
        }\r
\r
        public String getFullName() { return fullName; }\r
        public String getCity() { return residentialCity; }\r
    }\r
\r
    // Subclass (Must explicitly invoke super(name, city))\r
    public static class TraineeCandidate extends Person {\r
        private final int rollId;\r
        private final String courseTrack;\r
\r
        public TraineeCandidate(String fullName, String city, int rollId, String courseTrack) {\r
            // Explicit call to parent parameterized constructor on LINE 1\r
            super(fullName, city);\r
\r
            this.rollId = rollId;\r
            this.courseTrack = courseTrack;\r
            System.out.printf("  [CHILD TraineeCandidate <init>] Roll: %d | Track: %s\\n", rollId, courseTrack);\r
        }\r
\r
        public void printBadge() {\r
            System.out.printf("  -> [%d] %s (%s) enrolled in %s\\n", rollId, getFullName(), getCity(), courseTrack);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: USING 'super()' TO INVOKE PARENT CONSTRUCTOR - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeCandidate swadeep = new TraineeCandidate("Swadeep Paul", "Barrackpore", 101, "Core Java Pro");\r
        swadeep.printBadge();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 11: Using 'super()' to Invoke Parent Class Constructors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'super()' CONSTRUCTOR RULES:\r
   - Must be the FIRST statement in the child constructor body.\r
   - Passes arguments up to the parent constructor ('super(name, city);').\r
   - Parent constructor executes BEFORE child constructor body.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why must a child class constructor invoke 'super()'?",shortAnswer:"To initialize the inherited fields and establish invariants of the parent superclass before child class initialization begins.",explanation:"Because an object is a single unified entity containing both parent and child state, the parent portion must be initialized first.",hint:"Initializes inherited parent fields before child fields.",level:"Beginner",codeExample:"public Child(int id, String name) { super(name); this.id = id; }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Parent Genesis"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super()"})," to Invoke Parent Class Constructors"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master parent constructor invocation in Java inheritance hierarchies. Understand how ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super(...)"})," establishes inherited state before child initializers execute."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"SuperConstructorInvocationDemo.java",highlightLines:[15,27,29,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Parent Constructor 'super()' FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_003 Topic 11: Using super() Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic11_super_constructor_note.txt"})}),e.jsx(a,{note:"When a TraineeCandidate is born, its Person foundation must be initialized first! super(fullName, city) passes data to the parent constructor on Line 1. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 12: Implicit super() Insertion by Compiler When No super() Is Written\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class ImplicitSuperInsertionDemo {\r
\r
    // Parent Class with No-Arg Constructor\r
    public static class BaseAcademyMember {\r
        public BaseAcademyMember() {\r
            System.out.println("  [PARENT] BaseAcademyMember() no-arg constructor executed automatically!");\r
        }\r
    }\r
\r
    // Child Class with No Explicit super() written\r
    public static class Trainee extends BaseAcademyMember {\r
        private String traineeName;\r
\r
        public Trainee(String traineeName) {\r
            // COMPILER INJECTS 'super();' HERE AUTOMATICALLY ON LINE 1!\r
            this.traineeName = traineeName;\r
            System.out.println("  [CHILD] Trainee constructor completed for: " + this.traineeName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: IMPLICIT super() INSERTION BY COMPILER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Creating Trainee (Observe Parent constructor running automatically):");\r
        Trainee t = new Trainee("Swadeep Paul");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 12: Implicit super() Insertion by Compiler\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IMPLICIT super() RULES:\r
   - If you write neither 'this()' nor 'super()' on Line 1, javac automatically\r
     injects 'super();' at compile time.\r
   - TRAP: If the parent class does NOT have an accessible no-arg constructor,\r
     this implicit 'super()' fails with a compile error!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"When does the Java compiler automatically insert 'super()' into a constructor?",shortAnswer:"Whenever a constructor contains neither an explicit 'this(...)' call nor an explicit 'super(...)' call as its first statement.",explanation:"The compiler injects a zero-argument 'super();' call on line 1 to initialize the superclass.",hint:"Automatically injected when neither this() nor super() is written on line 1.",level:"Beginner",codeExample:"public Child() { /* Compiler injects super(); here */ }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Compiler Automation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implicit ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super()"})," Insertion by Compiler"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand how javac automatically guarantees parent initialization by synthesizing ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super();"})," on line 1 when no constructor chaining call is explicitly authored."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ImplicitSuperInsertionDemo.java",highlightLines:[12,20,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Implicit super() FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 002_003 Topic 12: Implicit super() Insertion",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic12_implicit_super_note.txt"})}),e.jsx(a,{note:"Even if you don't write super(), the compiler writes it for you. Java always ensures parent classes are initialized first! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 13: Rules of super(): Must Be the First Statement in Child Constructor\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class SuperCallFirstStatementRulesDemo {\r
\r
    public static class SmartParent {\r
        protected String centerCode;\r
\r
        public SmartParent(String centerCode) {\r
            this.centerCode = centerCode;\r
        }\r
    }\r
\r
    public static class SmartChild extends SmartParent {\r
        private String candidateName;\r
\r
        // Static helper function is PERMITTED in super(...) argument\r
        public static String sanitizeHub(String rawHub) {\r
            return "HUB-" + rawHub.trim().toUpperCase();\r
        }\r
\r
        // VALID: super() as strict statement 1\r
        public SmartChild(String rawHub, String candidateName) {\r
            super(sanitizeHub(rawHub)); // Line 1: VALID!\r
            this.candidateName = candidateName;\r
            System.out.printf("  [INITIALIZED] Candidate: %s at %s\\n", candidateName, this.centerCode);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: RULES OF super() CALL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SmartChild child = new SmartChild("barrackpore north", "Swadeep Paul");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 13: Rules of super(): First Statement Mandate\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'super()' FIRST STATEMENT RULE:\r
   - 'super(...)' MUST be statement #1 in the child constructor.\r
   - You cannot access child instance variables in super(...) arguments.\r
   - Static methods and expressions CAN be passed into super(...).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the primary syntax rule for 'super()' constructor invocation in Java?",shortAnswer:"'super(...)' MUST be the very first executable statement in the subclass constructor body.",explanation:"Any code before 'super()' causes a compile error: 'call to super must be first statement in constructor'.",hint:"super() must be on line 1.",level:"Beginner",codeExample:"public Child(int id) { super(id); this.flag = true; }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Compiler Syntax Constraints"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rules of ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super()"}),": The First Statement Mandate"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the exact compiler laws governing ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super(...)"}),": line 1 placement, permitted static expressions in arguments, and parent-first memory guarantees."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"SuperCallFirstStatementRulesDemo.java",highlightLines:[22,23,24,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Rules of super() FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 002_003 Topic 13: Rules of super() Call",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic13_super_rules_note.txt"})}),e.jsx(a,{note:"Just like this(), super() must sit on Line 1. The parent must be born before the child can add its own state! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 14: Why this() and super() Cannot Both Be Written in Same Constructor Body\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class ThisAndSuperMutualExclusionDemo {\r
\r
    public static class BasePerson {\r
        public BasePerson() {\r
            System.out.println("  [PARENT] BasePerson initialized ONCE on Heap.");\r
        }\r
    }\r
\r
    public static class Trainee extends BasePerson {\r
        private int id;\r
        private String name;\r
\r
        // Constructor 1: Uses this() to chain to Constructor 2\r
        public Trainee(int id) {\r
            this(id, "Provisional"); // Delegates to Constructor 2\r
            // super(); // CANNOT be written here! Both this() and super() require Line 1!\r
        }\r
\r
        // Constructor 2: Uses implicit super() to initialize parent\r
        public Trainee(int id, String name) {\r
            super(); // Line 1: Parent initialized here!\r
            this.id = id;\r
            this.name = name;\r
            System.out.printf("  [CHILD] Trainee #%d (%s) initialized.\\n", this.id, this.name);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: this() & super() MUTUAL EXCLUSION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Instantiating Trainee via 1-arg constructor (which chains via this()):");\r
        Trainee t = new Trainee(101);\r
\r
        System.out.println("\\n>>> Architectural Reason for Mutual Exclusion:");\r
        System.out.println("  1. If both were allowed, the parent constructor would execute TWICE for 1 object!");\r
        System.out.println("  2. Both 'this()' and 'super()' demand to be the FIRST statement on Line 1.");\r
        System.out.println("  3. Therefore, they are mutually exclusive in any single constructor body.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 14: Mutual Exclusion of this() and super()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY MUTUALLY EXCLUSIVE:\r
   - Line 1 Conflict: Both commands must be the first instruction.\r
   - Lifecycle Integrity: Chaining via 'this()' routes to a peer constructor\r
     which executes 'super()', ensuring the parent is created exactly ONCE.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"Why can 'this()' and 'super()' NOT both be written in the same constructor body?",shortAnswer:"1. Both require being the very first statement on line 1 (syntactic conflict). 2. Allowing both would cause parent constructors to execute multiple times for a single object (semantic error).",explanation:"When Constructor A calls 'this()', it delegates to Constructor B, which in turn calls 'super()'. The parent is initialized exactly once.",hint:"Syntactic line 1 conflict and prevents duplicate parent initialization.",level:"Intermediate",codeExample:"// Illegal: cannot have this() and super() in same body"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Constructor Mutual Exclusion"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this()"})," and ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super()"})," Cannot Both Be Written in the Same Constructor"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand the syntactic and JVM architectural reasons why ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this()"})," and ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super()"})," are strictly mutually exclusive in any constructor body."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"ThisAndSuperMutualExclusionDemo.java",highlightLines:[19,25,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"this() and super() Mutual Exclusion FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 002_003 Topic 14: Mutual Exclusion of this() and super()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic14_mutual_exclusion_note.txt"})}),e.jsx(a,{note:"Either you delegate to a peer constructor using this(), or you initialize the parent using super(). You can never do both in the same body because parent initialization must happen only once! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,A as a,k as b,M as c,P as d};
