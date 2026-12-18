import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 10: Instance Initialization Blocks (IIB): Syntax, Purpose & Execution Order\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
import java.util.UUID;\r
\r
public class InstanceInitBlockBasicsDemo {\r
\r
    public static class LabTerminalSession {\r
        private String sessionToken;\r
        private long sessionStartTime;\r
        private String assignedTrainee;\r
        private String hubLocation;\r
\r
        // ====================================================================\r
        // INSTANCE INITIALIZATION BLOCK (IIB) 1: Security & Token Generation\r
        // Executes for EVERY constructor before the constructor body runs!\r
        // ====================================================================\r
        {\r
            this.sessionToken = "SEC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();\r
            this.sessionStartTime = System.currentTimeMillis();\r
            System.out.println("  [IIB-1] Generated security session token: " + this.sessionToken);\r
        }\r
\r
        // ====================================================================\r
        // INSTANCE INITIALIZATION BLOCK (IIB) 2: Diagnostics & Tracking\r
        // IIBs execute in top-to-bottom textual order\r
        // ====================================================================\r
        {\r
            System.out.println("  [IIB-2] System diagnostics check passed. Ready for constructor binding.");\r
        }\r
\r
        // Constructor 1: Fast allocation\r
        public LabTerminalSession(String assignedTrainee) {\r
            this.assignedTrainee = assignedTrainee;\r
            this.hubLocation = "Barrackpore Hub";\r
            System.out.println("  [CONSTRUCTOR 1] Bound session to trainee: " + assignedTrainee);\r
        }\r
\r
        // Constructor 2: Custom Regional Hub allocation\r
        public LabTerminalSession(String assignedTrainee, String hubLocation) {\r
            this.assignedTrainee = assignedTrainee;\r
            this.hubLocation = hubLocation;\r
            System.out.printf("  [CONSTRUCTOR 2] Bound session to: %s at %s\\n", assignedTrainee, hubLocation);\r
        }\r
\r
        public void printSession() {\r
            System.out.printf("  -> Token: %s | Trainee: %s | Hub: %s | Started: %d\\n",\r
                    sessionToken, assignedTrainee, hubLocation, sessionStartTime);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: INSTANCE INITIALIZATION BLOCKS (IIB) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Instantiating Terminal for Swadeep (Constructor 1):");\r
        LabTerminalSession s1 = new LabTerminalSession("Swadeep Paul");\r
        s1.printSession();\r
\r
        System.out.println("\\n>>> 2. Instantiating Terminal for Tuhina at Naihati (Constructor 2):");\r
        LabTerminalSession s2 = new LabTerminalSession("Tuhina Das", "Naihati Hub");\r
        s2.printSession();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 10: Instance Initialization Blocks (IIB): Syntax & Execution Order\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IIB SYNTAX & EXECUTION:\r
   -----------------------------------------------------------------------------\r
   - Syntax: An unnamed block '{ ... }' in the class body.\r
   - Executes ONCE per object creation immediately AFTER 'super()' returns\r
     and BEFORE the constructor body runs!\r
   - Multiple IIBs execute in top-to-bottom textual order.\r
\r
2. COMPILER INLINING:\r
   - The compiler copies all IIBs directly into the start of every constructor\r
     right after the 'super()' invocation.\r
\r
3. USE CASES:\r
   - Universal initialization shared across all constructors.\r
   - Anonymous inner classes (which cannot declare named constructors).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is an Instance Initialization Block (IIB) in Java?",shortAnswer:"An unnamed block of code enclosed in curly braces '{ ... }' placed directly inside a class body, executed every time an instance of the class is created.",explanation:"IIBs execute before the constructor body runs, allowing developers to share common initialization logic across all constructors.",hint:"Unnamed block { ... } in class body executed on each object creation.",level:"Beginner",codeExample:`class Student {
    { System.out.println("IIB runs!"); }
}`},{question:"When does an Instance Initialization Block execute relative to the Constructor?",shortAnswer:"An IIB executes on every object instantiation immediately after the superclass constructor ('super()') returns and immediately before the constructor body executes.",explanation:"The compiler copies all IIB code directly into the beginning of every constructor, right after the call to 'super()'.",hint:"super() → IIB → Constructor body.",level:"Beginner",codeExample:"// Order: super() → IIB → Constructor Body"},{question:"How does the Java compiler handle multiple IIBs in the same class?",shortAnswer:"Multiple IIBs execute in exact top-to-bottom textual order as they appear in the source code.",explanation:"The compiler concatenates their bytecode sequentially into each compiled constructor '<init>'.",hint:"Executes in top-to-bottom textual order.",level:"Intermediate",codeExample:`{ System.out.println("First IIB"); }
{ System.out.println("Second IIB"); }`},{question:"Why use an IIB instead of placing common logic in a Master Constructor?",shortAnswer:"IIBs are useful when initializations must execute for ALL constructors without forcing constructor chaining, and for anonymous inner classes which cannot declare constructors.",explanation:"Anonymous inner classes cannot have named constructors, making IIBs the only way to execute instance initialization logic.",hint:"Useful for anonymous inner classes and universal constructor logic.",level:"Intermediate",codeExample:'List<String> list = new ArrayList<>() {{ add("Java"); }}; // Double brace uses IIB'},{question:"Can an Instance Initialization Block throw checked exceptions?",shortAnswer:"Yes, but ONLY if ALL constructors in the class explicitly declare that checked exception in their 'throws' clauses.",explanation:"Because the compiler inlines the IIB into every constructor, unhandled checked exceptions in an IIB cause compile errors unless declared by every constructor.",hint:"All constructors must declare the checked exception.",level:"Advanced",codeExample:`class Demo {
    { if (true) throw new IOException(); }
    Demo() throws IOException {} // Required!
}`},{question:"Can an IIB access 'this' and instance variables?",shortAnswer:"Yes! IIBs execute in instance context on the newly allocated Heap object and can freely access 'this' and instance fields.",explanation:"Unlike static blocks, IIBs have full access to instance state.",hint:"Full access to this and instance fields.",level:"Beginner",codeExample:"{ this.id = generateId(); }"},{question:"Can an IIB contain a 'return' statement?",shortAnswer:"No! Writing 'return;' inside an IIB causes a compile-time error: 'cannot return a value from initializer block'.",explanation:"IIBs are blocks, not methods; return statements are syntactically prohibited.",hint:"return statement is prohibited inside IIBs.",level:"Intermediate",codeExample:"// Compile Error: { return; }"},{question:"How does the Java compiler inline IIBs into bytecode?",shortAnswer:"The compiler copies the bytecode of all IIBs into every constructor '<init>' immediately following 'invokespecial super.<init>'.",explanation:"In compiled bytecode, IIBs do not exist as separate methods; they are inlined into constructors.",hint:"Inlined directly into <init> after invokespecial super.<init>.",level:"Advanced",codeExample:"// javap shows IIB code inside every <init> method"},{question:"What is the 'Double Brace Initialization' anti-pattern in Java?",shortAnswer:`Creating an anonymous subclass with an IIB to populate collections (e.g. 'new ArrayList<>() {{ add("A"); }}').`,explanation:"It creates hidden anonymous class files and memory leaks (retaining references to enclosing instances).",hint:"Anonymous inner class with IIB; creates memory leaks.",level:"Advanced",codeExample:'Set<String> set = new HashSet<>() {{ add("Barrackpore"); }}; // Avoid in production'},{question:"What is the classroom story by Sukanta Hui for IIBs in Barrackpore?",shortAnswer:"The Lab Terminal Security Clearance: Every time a student (Swadeep or Tuhina) logs in, the IIB generates a security UUID and runs hardware diagnostics automatically before any constructor assigns the seat!",explanation:"Universal security checks run automatically regardless of which constructor was selected.",hint:"Automatic security UUID generation on every terminal login.",level:"Beginner",codeExample:'LabTerminalSession s = new LabTerminalSession("Swadeep");'},{question:"Do IIBs execute when a constructor delegates to another constructor via 'this()'?",shortAnswer:"No! IIBs execute only ONCE per object creation, inside the constructor that invokes 'super()'.",explanation:"Because IIBs are inlined after 'super()', chaining via 'this()' does not duplicate IIB execution.",hint:"IIBs execute only once per object creation.",level:"Advanced",codeExample:"// Chain: C1 → this() → C2 → super() → IIB → C2 body → C1 body"},{question:"Can an IIB be declared 'static'?",shortAnswer:"Adding 'static' turns it into a Static Initialization Block (SIB), which executes once when the class is loaded, not per instance.",explanation:"Without 'static', it is an instance block; with 'static', it is a class-level block.",hint:"Adding static converts it into a class-level SIB.",level:"Beginner",codeExample:`static { /* SIB runs once at class load */ }
{ /* IIB runs on every new */ }`},{question:"Can an IIB have an access modifier (public, private)?",shortAnswer:"No! Access modifiers are strictly illegal on initialization blocks: 'modifier public not allowed here'.",explanation:"Initialization blocks are not member declarations and cannot have visibility modifiers.",hint:"Access modifiers are prohibited on IIBs.",level:"Beginner",codeExample:"// Compile Error: public { System.out.println(); }"},{question:"In what order do inline field initializers and IIBs execute?",shortAnswer:"In the exact textual order in which they appear in the class source code.",explanation:"If 'int x = 10;' appears before '{ x = 20; }', x becomes 10 then 20.",hint:"Textual order from top to bottom.",level:"Intermediate",codeExample:`int a = 5;
{ a = 10; } // a is 10`},{question:"Can an IIB access a field declared below it (forward reference)?",shortAnswer:"You can assign to a forward-declared field ('x = 10;'), but you cannot read from it ('int y = x;') without a compile error: 'illegal forward reference'.",explanation:"Java restricts reading fields before their textual declaration.",hint:"Writing is allowed; reading causes illegal forward reference.",level:"Advanced",codeExample:"{ x = 10; /* Legal */ /* int y = x; */ /* Illegal! */ } int x;"},{question:"Can an IIB be overloaded or overridden?",shortAnswer:"No! IIBs have no names, take no parameters, and are inlined into bytecode, so overloading and overriding are impossible.",explanation:"Only methods and constructors can be overloaded; blocks are anonymous code segments.",hint:"IIBs cannot be overloaded or overridden.",level:"Beginner",codeExample:"// IIBs have no names or parameters"},{question:"Does deserialization execute Instance Initialization Blocks?",shortAnswer:"No. Standard Java serialization/deserialization does NOT invoke IIBs for Serializable classes.",explanation:"Deserialization restores fields directly from bytes without constructor/IIB execution.",hint:"Deserialization bypasses IIBs.",level:"Expert",codeExample:"// IIBs are skipped during deserialization"},{question:"Can an abstract class declare an IIB?",shortAnswer:"Yes! The abstract class's IIB executes when concrete subclass constructors invoke 'super()'.",explanation:"Abstract parent IIBs run during parent initialization.",hint:"Abstract classes can declare IIBs executed via super().",level:"Intermediate",codeExample:'abstract class Base { { System.out.println("Base IIB"); } }'},{question:"Can an interface declare an Instance Initialization Block?",shortAnswer:"No! Interfaces cannot have instance state or instance initializers; only static nested structures are permitted.",explanation:"Interfaces lack instance fields and instance lifecycle.",hint:"Interfaces cannot contain IIBs.",level:"Beginner",codeExample:"// Compile Error if IIB is placed in interface"},{question:"Summarize the primary purpose of Instance Initialization Blocks.",shortAnswer:"IIBs provide universal pre-constructor initialization logic that executes automatically on every object creation immediately following superclass constructor completion.",explanation:"They are indispensable for anonymous inner classes and unified security/logging routines.",hint:"Universal pre-constructor initialization logic.",level:"Beginner",codeExample:"// Universal initialization before constructor body"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Instance Initialization"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Instance Initialization Blocks (IIB): Syntax, Purpose & Execution Order"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the mechanics of Instance Initialization Blocks ",e.jsx("code",{className:"text-amber-300 font-mono",children:"{ ... }"}),": how javac inlines them into constructor bytecode, how they execute before constructor bodies, and why they empower anonymous inner classes."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," What is an Instance Initialization Block?"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["An ",e.jsx("strong",{children:"Instance Initialization Block (IIB)"})," is an unnamed block of code written directly inside a class body without the ",e.jsx("code",{className:"text-amber-300 font-mono",children:"static"})," keyword. It executes automatically on every object creation immediately following ",e.jsx("code",{className:"text-sky-300 font-mono",children:"super()"})," and before any constructor body executes."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-amber-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-amber-300",children:"Barrackpore Lab Terminal Security (Analogy):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," or ",e.jsx("strong",{children:"Tuhina Das"})," log into any terminal at the Barrackpore center, the IIB automatically generates a cryptographic session UUID and runs security diagnostics before the constructor assigns their seat number!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," IIB Execution Sequence in Object Genesis"]}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 220",className:"w-full h-auto",children:[e.jsx("rect",{x:"30",y:"30",width:"240",height:"160",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"150",y:"60",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"STEP 1: SUPER CONSTRUCTOR"}),e.jsx("rect",{x:"45",y:"85",width:"210",height:"85",rx:"6",fill:"#1e293b"}),e.jsx("text",{x:"55",y:"115",fill:"#fde047",fontSize:"10",fontFamily:"monospace",children:"super();"}),e.jsx("text",{x:"55",y:"140",fill:"#94a3b8",fontSize:"9",children:"Parent class state initialized"}),e.jsx("path",{d:"M 280 110 L 330 110",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"340",y:"30",width:"240",height:"160",rx:"8",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"60",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"STEP 2: IIB EXECUTION"}),e.jsx("rect",{x:"355",y:"85",width:"210",height:"85",rx:"6",fill:"#451a03",fillOpacity:"0.3",stroke:"#f59e0b",strokeWidth:"1"}),e.jsx("text",{x:"365",y:"115",fill:"#fde047",fontSize:"10",fontFamily:"monospace",children:"{ initSecurityToken(); }"}),e.jsx("text",{x:"365",y:"140",fill:"#fef3c7",fontSize:"9",children:"Universal pre-constructor logic"}),e.jsx("path",{d:"M 590 110 L 640 110",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"650",y:"30",width:"240",height:"160",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"770",y:"60",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"STEP 3: CONSTRUCTOR BODY"}),e.jsx("rect",{x:"665",y:"85",width:"210",height:"85",rx:"6",fill:"#064e3b",fillOpacity:"0.3",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"675",y:"115",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:'this.trainee = "Swadeep";'}),e.jsx("text",{x:"675",y:"140",fill:"#a7f3d0",fontSize:"9",children:"Custom constructor statements"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"InstanceInitBlockBasicsDemo.java",highlightLines:[20,29,34,41,56,60]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Instance Initialization Blocks FAQs (20 Technical Q&As)",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 002_002 Topic 10: Instance Initialization Blocks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic10_iib_basics_note.txt"})}),e.jsx(s,{note:"Remember: IIBs execute before the constructor body runs. If you have 5 constructors and need a universal security audit or UUID generated on every creation, put it in an IIB! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 11: Execution Sequence: IIB Execution Before Constructor Body\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class IIBBeforeConstructorExecutionSequenceDemo {\r
\r
    // Parent Class\r
    public static class AcademyMember {\r
        {\r
            System.out.println("  [2] Parent IIB: Initializing AcademyMember security badge...");\r
        }\r
\r
        public AcademyMember() {\r
            System.out.println("  [3] Parent Constructor: AcademyMember() completed.");\r
        }\r
    }\r
\r
    // Child Class\r
    public static class TraineeDeveloper extends AcademyMember {\r
        private String traineeName;\r
        private int rollNumber;\r
\r
        // IIB 1\r
        {\r
            System.out.println("  [4] Child IIB 1: Allocating workspace sandbox in Eden space...");\r
        }\r
\r
        // Inline Field Initialization (runs in order with IIBs)\r
        private String hubCenter = initHub();\r
\r
        private String initHub() {\r
            System.out.println("  [5] Child Field Initializer: hubCenter assigned to Barrackpore.");\r
            return "Barrackpore Hub";\r
        }\r
\r
        // IIB 2\r
        {\r
            System.out.println("  [6] Child IIB 2: Validating biometric trainee signature...");\r
        }\r
\r
        // Child Constructor\r
        public TraineeDeveloper(String traineeName, int rollNumber) {\r
            // Implicit super() runs first (Triggering Steps 2 & 3)\r
            // Then Child IIB 1, Field Init, and Child IIB 2 execute (Steps 4, 5, 6)\r
            this.traineeName = traineeName;\r
            this.rollNumber = rollNumber;\r
            System.out.printf("  [7] Child Constructor Body: Trainee %s (Roll %d) initialized successfully!\\n",\r
                    this.traineeName, this.rollNumber);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: IIB BEFORE CONSTRUCTOR EXECUTION SEQUENCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Step 1: Initiating 'new TraineeDeveloper(\\"Swadeep Paul\\", 101)':\\n");\r
        TraineeDeveloper swadeep = new TraineeDeveloper("Swadeep Paul", 101);\r
\r
        System.out.println("\\n>>> Full Execution Lifecycle Summary:");\r
        System.out.println("  1. Memory allocated on Heap (raw 0/null bytes)");\r
        System.out.println("  2. Parent super() constructor invoked");\r
        System.out.println("  3. Parent IIB executes");\r
        System.out.println("  4. Parent Constructor body executes");\r
        System.out.println("  5. Child IIBs and Field Initializers execute (top-to-bottom)");\r
        System.out.println("  6. Child Constructor body executes");\r
        System.out.println("  7. Live object pointer returned to stack");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 11: Execution Sequence: IIB Execution Before Constructor Body\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPLETE INITIALIZATION LIFECYCLE ORDER:\r
   -----------------------------------------------------------------------------\r
   Step 1: Raw Heap Memory Allocation (all bytes zeroed/null)\r
   Step 2: Subclass Constructor called (delegates via super())\r
   Step 3: Parent Class IIBs and Field Initializers (in textual order)\r
   Step 4: Parent Class Constructor Body executes\r
   Step 5: Child Class IIBs and Field Initializers (in textual order)\r
   Step 6: Child Class Constructor Body executes\r
   Step 7: Reference address returned to caller\r
\r
2. GOLDEN RULE:\r
   - Parent state is ALWAYS fully constructed before Child IIBs and Constructor\r
     bodies begin execution!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is the exact execution sequence when a subclass object is instantiated in Java?",shortAnswer:"1. Parent IIBs & field initializers, 2. Parent constructor body, 3. Child IIBs & field initializers, 4. Child constructor body.",explanation:"Parent state is established first from top-to-bottom, followed by child state.",hint:"Parent IIB → Parent Constructor → Child IIB → Child Constructor.",level:"Intermediate",codeExample:"// Hierarchy execution flow"},{question:"Why does the Java compiler place IIB execution before the constructor body?",shortAnswer:"To guarantee that all default field values and initializers are in place before custom constructor statements execute.",explanation:"If the constructor body references fields initialized by IIBs, those fields must be populated beforehand.",hint:"Ensures fields are populated before custom constructor logic runs.",level:"Intermediate",codeExample:`{ this.status = "ACTIVE"; }
Student() { System.out.println(this.status); }`},{question:"In what order do field initializers and IIBs execute within the same class?",shortAnswer:"In the exact top-to-bottom textual order in which they appear in the source code.",explanation:"Field initializers and IIBs are treated identically by javac during bytecode assembly.",hint:"Exact top-to-bottom source code order.",level:"Intermediate",codeExample:`int a = 1;
{ a = 2; }
int b = a + 5; // b is 7`},{question:"What happens if an IIB throws a RuntimeException?",shortAnswer:"The exception aborts constructor execution immediately, the parent/child hierarchy unwinds, and the object is discarded.",explanation:"Partially created objects are never returned to the caller.",hint:"Aborts creation immediately and discards object.",level:"Beginner",codeExample:'{ if (true) throw new RuntimeException("Failed"); }'},{question:"Can an IIB call methods of the parent class?",shortAnswer:"Yes, because the parent class constructor and parent state have already completed before the child IIB executes.",explanation:"Parent methods are safely callable from child IIBs.",hint:"Parent methods are accessible because parent is already initialized.",level:"Advanced",codeExample:"{ super.validateSecurity(); }"},{question:"What is the classroom takeaway by Sukanta Hui for Topic 11?",shortAnswer:"Building a house: You lay the ground floor (Parent IIB + Constructor) before you install the upper floor wiring (Child IIB) and arrange the furniture (Child Constructor Body)!",explanation:"Foundation and parent infrastructure always precede child customization.",hint:"Ground floor before upper floor furniture.",level:"Beginner",codeExample:"// Orderly construction from ground floor upward"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"JVM Execution Lifecycle"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Execution Sequence: IIB Execution Before Constructor Body"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace the exact micro-step execution order of the JVM during object instantiation: from parent constructor dispatch to child IIBs, inline field initializers, and final constructor bodies."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The 7-Step Genesis Order"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["When ",e.jsx("code",{className:"text-sky-300 font-mono",children:"new TraineeDeveloper(...)"})," is invoked, Java coordinates a strict multi-tier initialization sequence ensuring parent state is established before child state is configured."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-purple-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-purple-300",children:"Building Construction Analogy (Barrackpore):"}),e.jsx("p",{className:"text-sm leading-relaxed",children:"You cannot install furniture on the top floor (Child Constructor) until the foundation and ground floor walls (Parent IIB + Constructor) are solidly cured!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Complete Step-by-Step Execution Sequence"]}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 220",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"160",height:"150",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"55",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"1. PARENT IIB"}),e.jsx("text",{x:"100",y:"80",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Badge Init"}),e.jsx("path",{d:"M 185 105 L 235 105",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"240",y:"30",width:"160",height:"150",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"320",y:"55",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"2. PARENT BODY"}),e.jsx("text",{x:"320",y:"80",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"super() Completes"}),e.jsx("path",{d:"M 405 105 L 455 105",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"460",y:"30",width:"180",height:"150",rx:"8",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"550",y:"55",fill:"#fbbf24",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"3. CHILD IIB & FIELDS"}),e.jsx("text",{x:"550",y:"80",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Workspace & Hub Init"}),e.jsx("path",{d:"M 645 105 L 695 105",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"700",y:"30",width:"190",height:"150",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"795",y:"55",fill:"#34d399",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"4. CHILD BODY"}),e.jsx("text",{x:"795",y:"80",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Trainee Name & Roll Set"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"IIBBeforeConstructorExecutionSequenceDemo.java",highlightLines:[12,16,26,31,38,43,56]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Execution Sequence FAQs (Technical Q&As)",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_002 Topic 11: IIB Execution Sequence",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic11_execution_sequence_note.txt"})}),e.jsx(s,{note:"Master the sequence: Parent IIB → Parent Constructor → Child IIB → Child Constructor. Once you visualize this cascade, you will never have a bug with uninitialized fields! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 12: Static Initialization Blocks (SIB) vs Instance Initialization Blocks (IIB)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class SIBvsIIBExecutionHierarchyDemo {\r
\r
    public static class DatabaseConnector {\r
\r
        // Static variable\r
        private static String databaseUrl;\r
\r
        // STATIC INITIALIZATION BLOCK (SIB):\r
        // Executes ONCE when class is loaded into Metaspace by ClassLoader\r
        static {\r
            databaseUrl = "jdbc:mysql://localhost:3306/coderaccotax_barrackpore";\r
            System.out.println("  [SIB] Static Block Executed: Database Driver Loaded & URL Configured (ONCE)");\r
        }\r
\r
        // Instance variable\r
        private String connectionId;\r
\r
        // INSTANCE INITIALIZATION BLOCK (IIB):\r
        // Executes ON EVERY 'new' object instantiation\r
        {\r
            this.connectionId = "CONN-" + System.nanoTime() % 10000;\r
            System.out.println("  [IIB] Instance Block Executed: Allocated Connection ID: " + this.connectionId);\r
        }\r
\r
        // Constructor\r
        public DatabaseConnector(String clientName) {\r
            System.out.printf("  [CONSTRUCTOR] Client '%s' bound to connection %s\\n", clientName, this.connectionId);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: SIB VS IIB EXECUTION HIERARCHY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. First Object Creation (Triggers Class Loading -> SIB, then IIB, then Constructor):");\r
        DatabaseConnector c1 = new DatabaseConnector("Swadeep Paul");\r
\r
        System.out.println("\\n>>> 2. Second Object Creation (SIB does NOT re-run; only IIB + Constructor run):");\r
        DatabaseConnector c2 = new DatabaseConnector("Tuhina Das");\r
\r
        System.out.println("\\n>>> 3. Third Object Creation (Only IIB + Constructor run):");\r
        DatabaseConnector c3 = new DatabaseConnector("Abhronila Das");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 12: Static Initialization Blocks (SIB) vs Instance Initialization Blocks (IIB)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARISON MATRIX:\r
   -----------------------------------------------------------------------------\r
   FEATURE             SIB (Static Block)              IIB (Instance Block)\r
   -----------------------------------------------------------------------------\r
   Syntax              static { ... }                  { ... }\r
   Execution Trigger   Class loading (once per JVM)    Every 'new' instantiation\r
   Context             Class / Metaspace               Heap instance ('this')\r
   Access              Static members ONLY             Both Static & Instance\r
   Parent-Child Order  Parent SIB → Child SIB         Parent IIB → Child IIB\r
   -----------------------------------------------------------------------------\r
\r
2. COMPLETE ORDER OF EXECUTION:\r
   1. Parent SIB\r
   2. Child SIB\r
   3. Parent IIB\r
   4. Parent Constructor Body\r
   5. Child IIB\r
   6. Child Constructor Body\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the key architectural difference between a Static Initialization Block (SIB) and an Instance Initialization Block (IIB)?",shortAnswer:"A SIB executes ONCE when the class is loaded into Metaspace by the JVM ClassLoader, while an IIB executes ON EVERY object instantiation ('new').",explanation:"SIBs configure class-level state (drivers, configuration files, static constants). IIBs configure per-instance state before constructors run.",hint:"Once at class loading (SIB) vs on every new instantiation (IIB).",level:"Beginner",codeExample:`static { /* SIB: runs once */ }
{ /* IIB: runs on every new */ }`},{question:"In what order do SIBs and IIBs execute in a parent-child inheritance hierarchy?",shortAnswer:"1. Parent SIB → 2. Child SIB → 3. Parent IIB → 4. Parent Constructor → 5. Child IIB → 6. Child Constructor.",explanation:"Class loading must complete for the entire hierarchy before any instance allocation begins.",hint:"Parent SIB → Child SIB → Parent IIB → Parent Const → Child IIB → Child Const.",level:"Intermediate",codeExample:"// Full JVM hierarchy order"},{question:"Can an SIB access instance variables or the 'this' keyword?",shortAnswer:"No! SIBs execute at class level when zero objects exist in the Heap. Accessing 'this' or instance fields causes a compile error.",explanation:"Static context has no 'this' receiver pointer.",hint:"No instance context in SIB; 'this' is inaccessible.",level:"Beginner",codeExample:"// Compile Error: static { this.x = 10; }"},{question:"Can an IIB access static variables?",shortAnswer:"Yes! IIBs have full access to both static (class-level) and instance variables.",explanation:"Instance contexts can freely read and mutate static state.",hint:"IIBs can access both static and instance variables.",level:"Beginner",codeExample:"{ staticCounter++; this.instanceId = staticCounter; }"},{question:"What is the classroom analogy by Sukanta Hui for SIB vs IIB?",shortAnswer:"SIB is turning on the main electrical transformer and building the Barrackpore campus (done ONCE at inauguration); IIB is turning on a trainee's computer each time Swadeep or Tuhina sits at a desk!",explanation:"Campus building = SIB; individual student workstation = IIB.",hint:"Campus building (SIB) vs student workstation power-on (IIB).",level:"Beginner",codeExample:"// SIB = Campus Setup; IIB = Student Seat Init"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Initialization Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Static Initialization Blocks (SIB) vs Instance Initialization Blocks (IIB)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Demystify class-level vs instance-level lifecycle execution. Understand when the ClassLoader fires SIBs once into Metaspace and how IIBs execute on every Heap object birth."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Class vs Instance Genesis Divide"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Java divides initialization into two distinct lifecycle planes: ",e.jsx("strong",{children:"Static Blocks (SIB)"})," run once per class loading, while ",e.jsx("strong",{children:"Instance Blocks (IIB)"})," run once per object instantiation."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-indigo-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-indigo-300",children:"Barrackpore Hub Campus vs Workstation Analogy:"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["Setting up the central database and building the Barrackpore center happens ",e.jsx("strong",{children:"once"})," (SIB). Powering on individual trainee terminals for Swadeep, Tuhina, and Abhronila happens ",e.jsx("strong",{children:"on every session"})," (IIB)!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Complete JVM Hierarchy Order (Parent to Child)"]}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 220",className:"w-full h-auto",children:[e.jsx("rect",{x:"30",y:"30",width:"260",height:"160",rx:"8",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"160",y:"55",fill:"#a5b4fc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"1. STATIC LOADING (ONCE)"}),e.jsx("rect",{x:"45",y:"75",width:"230",height:"45",rx:"4",fill:"#1e1b4b"}),e.jsx("text",{x:"55",y:"100",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"Parent SIB → Child SIB"}),e.jsx("text",{x:"160",y:"150",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Class Loaded in Metaspace"}),e.jsx("path",{d:"M 300 110 L 350 110",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("rect",{x:"360",y:"30",width:"260",height:"160",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"490",y:"55",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"2. PARENT INSTANCE"}),e.jsx("rect",{x:"375",y:"75",width:"230",height:"45",rx:"4",fill:"#0c4a6e"}),e.jsx("text",{x:"385",y:"100",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"Parent IIB → Parent Const"}),e.jsx("text",{x:"490",y:"150",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Base Object Constructed"}),e.jsx("path",{d:"M 630 110 L 680 110",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("rect",{x:"690",y:"30",width:"210",height:"160",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"795",y:"55",fill:"#34d399",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"3. CHILD INSTANCE"}),e.jsx("rect",{x:"700",y:"75",width:"190",height:"45",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"710",y:"100",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Child IIB → Child Const"}),e.jsx("text",{x:"795",y:"150",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Child Object Ready"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"SIBvsIIBExecutionHierarchyDemo.java",highlightLines:[16,26,33,45,48,51]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SIB vs IIB FAQs (Technical Q&As)",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 002_002 Topic 12: SIB vs IIB",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic12_sib_vs_iib_note.txt"})}),e.jsx(s,{note:"Remember: SIB runs once at class loading, IIB runs on every new object creation. If it's class configuration, use static; if it's per-trainee preparation, use instance! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 13: Private Constructors: Preventing Instantiation & Singleton/Utility Pattern\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class PrivateConstructorSingletonUtilityDemo {\r
\r
    // 1. Utility Class (Zero Instantiation Allowed)\r
    public static final class AcademyMathUtil {\r
        // Private Constructor suppresses default constructor & blocks 'new'\r
        private AcademyMathUtil() {\r
            throw new UnsupportedOperationException("Utility class cannot be instantiated!");\r
        }\r
\r
        public static double calculateGst(double grossAmount) {\r
            return grossAmount * 0.18;\r
        }\r
\r
        public static double calculateScholarship(double marks, double maxAward) {\r
            return marks >= 90.0 ? maxAward : (marks >= 75.0 ? maxAward * 0.5 : 0.0);\r
        }\r
    }\r
\r
    // 2. Thread-Safe Singleton Class (Bill Pugh Singleton Pattern)\r
    public static class CentralAcademicRegistry {\r
\r
        // Private Constructor prevents external instantiation\r
        private CentralAcademicRegistry() {\r
            System.out.println("  [SINGLETON <init>] Central Academic Registry Instance Born (ONCE on Heap)!");\r
        }\r
\r
        // Static Inner Helper Class (Loaded only when getInstance() is called)\r
        private static class SingletonHelper {\r
            private static final CentralAcademicRegistry INSTANCE = new CentralAcademicRegistry();\r
        }\r
\r
        // Global Access Point\r
        public static CentralAcademicRegistry getInstance() {\r
            return SingletonHelper.INSTANCE;\r
        }\r
\r
        public void logRegistration(String traineeName, String hub) {\r
            System.out.printf("  [REGISTRY] Registered: %s at %s\\n", traineeName, hub);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: PRIVATE CONSTRUCTORS (UTILITY & SINGLETON) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Using Utility Class via Static Methods (No 'new' needed):");\r
        double gst = AcademyMathUtil.calculateGst(10000.0);\r
        double schol = AcademyMathUtil.calculateScholarship(92.0, 5000.0);\r
        System.out.printf("  GST on ₹10,000: ₹%.2f | Scholarship for 92%%: ₹%.2f\\n", gst, schol);\r
\r
        System.out.println("\\n>>> 2. Accessing Singleton Registry from Multiple References:");\r
        CentralAcademicRegistry reg1 = CentralAcademicRegistry.getInstance();\r
        reg1.logRegistration("Swadeep Paul", "Barrackpore Hub");\r
\r
        CentralAcademicRegistry reg2 = CentralAcademicRegistry.getInstance();\r
        reg2.logRegistration("Tuhina Das", "Naihati Hub");\r
\r
        System.out.println("\\n>>> 3. Verifying Singleton Identity (Both references point to exact same memory):");\r
        System.out.println("  Is reg1 == reg2? " + (reg1 == reg2) + " (HashCode: " + System.identityHashCode(reg1) + ")");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 13: Private Constructors: Restricting Instantiation & Singletons\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRIVATE CONSTRUCTOR RULES:\r
   -----------------------------------------------------------------------------\r
   - Marking a constructor 'private' prevents any external class from calling 'new'.\r
   - Prevents subclassing (child cannot invoke private 'super()').\r
   - Halts default compiler constructor generation.\r
\r
2. CORE USE CASES:\r
   - Utility Classes: java.lang.Math, Collections (pure static routines).\r
   - Singleton Pattern: Bill Pugh Singleton (1 global shared instance).\r
   - Factory Enforcement: Forcing creation through static factory methods.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is a Private Constructor in Java?",shortAnswer:"A constructor marked with the 'private' access modifier, restricting object instantiation strictly to within the declaring class itself.",explanation:"Private constructors prevent external callers from executing 'new ClassName()', enabling the Singleton pattern and Utility classes.",hint:"Restricts instantiation exclusively to within the class.",level:"Beginner",codeExample:"public class MyClass { private MyClass() {} }"},{question:"What are the two primary use cases for Private Constructors in professional Java development?",shortAnswer:"1. Utility / Helper classes (like java.lang.Math, java.util.Collections) containing only static methods. 2. Singleton classes guaranteeing a single shared instance.",explanation:"Utility classes should never be instantiated; Singletons must control instance count strictly.",hint:"Utility classes and Singleton design pattern.",level:"Beginner",codeExample:"// MathUtils (Utility) & DatabasePool (Singleton)"},{question:"Can a class with only a private constructor be subclassed?",shortAnswer:"No! Subclass constructors must invoke 'super()', which cannot access the private parent constructor, causing a compile error.",explanation:"Private constructors effectively make the class non-inheritable without even needing the 'final' keyword.",hint:"Subclasses cannot call private super() constructor.",level:"Intermediate",codeExample:`class Parent { private Parent() {} }
class Child extends Parent {} // COMPILE ERROR!`},{question:"Why should you throw an 'UnsupportedOperationException' inside a private utility constructor?",shortAnswer:"To prevent instantiation via Java Reflection ('constructor.setAccessible(true); constructor.newInstance()').",explanation:"Throwing an exception inside the constructor guarantees reflection hacks will fail.",hint:"Shields against Java Reflection instantiation attacks.",level:"Advanced",codeExample:'private MathUtil() { throw new UnsupportedOperationException("No instantiation"); }'},{question:"What is the Bill Pugh Singleton Pattern and why is it preferred in Java?",shortAnswer:"It uses a private static inner class to hold the singleton instance, achieving lazy initialization and complete thread safety without synchronization overhead.",explanation:"The inner class is loaded only when 'getInstance()' is called, utilizing the JVM ClassLoader's native thread-safety.",hint:"Private static inner class holding instance loaded lazily.",level:"Advanced",codeExample:"private static class Holder { static final Singleton INSTANCE = new Singleton(); }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Restricted Instantiation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Private Constructors: Preventing Instantiation & Singletons"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to lock down object creation using ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private"})," constructors. Build non-instantiable static utility toolkits and implement thread-safe Bill Pugh Singleton architectures."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Power of the Private Constructor"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Declaring a constructor ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private"})," ensures that no outside class can instantiate it using ",e.jsx("code",{className:"text-sky-300 font-mono",children:"new"}),". This enables two indispensable design patterns:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"1. Static Utility Class"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Prevents useless allocation of stateless helper classes (e.g. ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Math"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Collections"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"2. Singleton Registry"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Guarantees exactly ONE instance lives in Heap memory, shared globally via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"getInstance()"}),"."]})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Singleton Memory Architecture"]}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 220",className:"w-full h-auto",children:[e.jsx("rect",{x:"30",y:"30",width:"280",height:"160",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"170",y:"60",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"CALLERS (STACK)"}),e.jsx("rect",{x:"45",y:"80",width:"250",height:"95",rx:"6",fill:"#1e293b"}),e.jsx("text",{x:"55",y:"105",fill:"#fde047",fontSize:"10",fontFamily:"monospace",children:"reg1 = getInstance();"}),e.jsx("text",{x:"55",y:"130",fill:"#fde047",fontSize:"10",fontFamily:"monospace",children:"reg2 = getInstance();"}),e.jsx("text",{x:"55",y:"155",fill:"#a7f3d0",fontSize:"9",children:"Both hold address: 0xCAFE"}),e.jsx("path",{d:"M 320 110 L 460 110",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"470",y:"30",width:"420",height:"160",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"680",y:"60",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"SINGLETON INSTANCE (HEAP @ 0xCAFE)"}),e.jsx("rect",{x:"490",y:"80",width:"380",height:"95",rx:"6",fill:"#064e3b",fillOpacity:"0.3",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"105",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"CentralAcademicRegistry instance (SINGLETON)"}),e.jsx("text",{x:"505",y:"130",fill:"#fde047",fontSize:"9",children:"Private Constructor ran ONCE on first call"}),e.jsx("text",{x:"505",y:"155",fill:"#a7f3d0",fontSize:"9",children:"reg1 == reg2 → true"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"PrivateConstructorSingletonUtilityDemo.java",highlightLines:[13,27,33,38,54,57,61]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Private Constructor FAQs (Technical Q&As)",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_002 Topic 13: Private Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic13_private_constructors_note.txt"})}),e.jsx(s,{note:"If your class is a pure utility toolkit (like MathUtils), make its constructor private and throw UnsupportedOperationException. If you need one shared central manager, use the Bill Pugh Singleton pattern! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 14: Constructor Access Modifiers: public, protected, package-private, private\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class ConstructorAccessModifiersScopeDemo {\r
\r
    public static class AdmissionPackage {\r
        private String packageName;\r
        private String visibilityScope;\r
\r
        // 1. PUBLIC: Anywhere in any package\r
        public AdmissionPackage(String packageName) {\r
            this.packageName = packageName;\r
            this.visibilityScope = "GLOBAL (public)";\r
        }\r
\r
        // 2. PROTECTED: Same package + Subclasses in other packages\r
        protected AdmissionPackage(String packageName, int discountTier) {\r
            this.packageName = packageName + " [Tier " + discountTier + "]";\r
            this.visibilityScope = "SUBCLASS + PACKAGE (protected)";\r
        }\r
\r
        // 3. PACKAGE-PRIVATE (Default): Same package only\r
        AdmissionPackage(String packageName, String internalCode) {\r
            this.packageName = packageName + " (" + internalCode + ")";\r
            this.visibilityScope = "PACKAGE ONLY (default)";\r
        }\r
\r
        // 4. PRIVATE: Within this class only (Factory use)\r
        private AdmissionPackage(String packageName, boolean isSpecialVip) {\r
            this.packageName = packageName + " [VIP SPECIAL]";\r
            this.visibilityScope = "CLASS ONLY (private)";\r
        }\r
\r
        // Static Factory Method to expose private constructor\r
        public static AdmissionPackage createVipPackage(String name) {\r
            return new AdmissionPackage(name, true);\r
        }\r
\r
        public void printInfo() {\r
            System.out.printf("  -> Package: %-30s | Scope: %s\\n", packageName, visibilityScope);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: CONSTRUCTOR ACCESS MODIFIERS SCOPE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AdmissionPackage p1 = new AdmissionPackage("Full Stack Java 2026");\r
        p1.printInfo();\r
\r
        AdmissionPackage p2 = new AdmissionPackage("Java Core FastTrack", 2);\r
        p2.printInfo();\r
\r
        AdmissionPackage p3 = new AdmissionPackage("DBMS Special Batch", "INT-99");\r
        p3.printInfo();\r
\r
        AdmissionPackage p4 = AdmissionPackage.createVipPackage("Barrackpore Mentorship Pro");\r
        p4.printInfo();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 14: Constructor Access Modifiers: Scope Matrix\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VISIBILITY SCOPE MATRIX:\r
   -----------------------------------------------------------------------------\r
   MODIFIER         SAME CLASS   SAME PACKAGE   SUBCLASS (DIFF PKG)   WORLD\r
   -----------------------------------------------------------------------------\r
   public           YES          YES            YES                   YES\r
   protected        YES          YES            YES (via super())     NO\r
   default (none)   YES          YES            NO                    NO\r
   private          YES          NO             NO                    NO\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,B=[{question:"Which four Access Modifiers can be applied to constructors in Java?",shortAnswer:"1. public (universal access), 2. protected (package + subclasses), 3. package-private / default (same package only), 4. private (declaring class only).",explanation:"Constructor access modifiers govern who is permitted to instantiate the class from different package locations.",hint:"public, protected, package-private, private.",level:"Beginner",codeExample:`public A() {}
protected A(int x) {}
A(String s) {}
private A(double d) {}`},{question:"What is the access modifier of the default constructor generated by the compiler?",shortAnswer:"The default constructor has the EXACT same access modifier as the class declaration (public if class is public, package-private if class is package-private).",explanation:"A public class gets a public default constructor; a package-private class gets a package-private default constructor.",hint:"Inherits class visibility.",level:"Intermediate",codeExample:`public class Trainee {} // Constructor is public
class Trainee {} // Constructor is package-private`},{question:"Can a constructor be declared with 'protected' visibility?",shortAnswer:"Yes. Protected constructors allow instantiation from within the same package, and allow subclasses in other packages to invoke 'super()' on it.",explanation:"Protected constructors are common in framework base classes (e.g. Spring, Hibernate template classes).",hint:"Allows subclass super() calls and same package instantiation.",level:"Intermediate",codeExample:"protected BaseService() {}"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Encapsulation & Access Control"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Constructor Access Modifiers: Public, Protected, Package-Private & Private"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete visibility matrix for constructors. Control instantiation scope across packages, framework subclassing boundaries, and factory-exclusive models."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The 4 Scopes of Object Instantiation"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Applying access modifiers to constructors controls exactly ",e.jsx("em",{children:"who"})," is allowed to create instances of your class across package and inheritance boundaries:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"public"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Any class in any package can call ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"new"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"protected"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Same package + child classes in other packages via ",e.jsx("code",{className:"text-sky-300 font-mono",children:"super()"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30",children:[e.jsx("h3",{className:"text-amber-400 font-bold text-sm mb-1",children:"package-private"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Only classes in the exact same package."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-sm mb-1",children:"private"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Only methods/inner classes inside this class (Singleton/Factory)."})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"ConstructorAccessModifiersScopeDemo.java",highlightLines:[15,21,27,33,39,50,53,56,59]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Constructor Access Modifiers FAQs (Technical Q&As)",questions:B})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 002_002 Topic 14: Constructor Access Modifiers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic14_access_modifiers_note.txt"})}),e.jsx(s,{note:"Choose constructor visibility deliberately: public for client APIs, protected for framework base classes, package-private for modular internal tools, and private for Singletons! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{A as T,N as a,T as b,E as c,O as d};
