import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 0: What is the 'this' keyword in Java and what does it point to in memory?\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class ThisMemoryPointerDemo {\r
\r
    public static class StudentAccount {\r
        private String studentName;\r
        private int rollNumber;\r
\r
        public StudentAccount(String studentName, int rollNumber) {\r
            // 'this' is an implicit reference pointing to the currently executing Heap instance\r
            this.studentName = studentName;\r
            this.rollNumber = rollNumber;\r
            System.out.printf("  [CONSTRUCTOR] 'this' points to Heap Address HashCode: 0x%08X (for %s)\\n",\r
                    System.identityHashCode(this), this.studentName);\r
        }\r
\r
        public void printSelfReference() {\r
            // 'this' inside an instance method refers to the caller instance\r
            System.out.printf("  [METHOD] Inside printSelfReference(): 'this' HashCode = 0x%08X | Student: %s (Roll %d)\\n",\r
                    System.identityHashCode(this), this.studentName, this.rollNumber);\r
        }\r
\r
        public boolean isSameInstance(StudentAccount other) {\r
            // Comparing 'this' with another object reference\r
            return this == other;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS 'this' IN MEMORY? - BARRACKPORE HUB");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating StudentAccount for Swadeep Paul:");\r
        StudentAccount swadeep = new StudentAccount("Swadeep Paul", 101);\r
        System.out.printf("  Caller 'swadeep' variable points to HashCode: 0x%08X\\n", System.identityHashCode(swadeep));\r
        swadeep.printSelfReference();\r
\r
        System.out.println("\\n>>> 2. Creating StudentAccount for Tuhina Das:");\r
        StudentAccount tuhina = new StudentAccount("Tuhina Das", 102);\r
        System.out.printf("  Caller 'tuhina' variable points to HashCode: 0x%08X\\n", System.identityHashCode(tuhina));\r
        tuhina.printSelfReference();\r
\r
        System.out.println("\\n>>> 3. Verifying Memory Equality:");\r
        System.out.println("  swadeep.isSameInstance(swadeep)? " + swadeep.isSameInstance(swadeep));\r
        System.out.println("  swadeep.isSameInstance(tuhina)? " + swadeep.isSameInstance(tuhina));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 0: What is the 'this' keyword in Java and Memory Pointer Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS 'this':\r
   -----------------------------------------------------------------------------\r
   - 'this' is a reserved keyword in Java representing a reference to the\r
     CURRENT object instance.\r
   - Points to the 64-bit Heap address of the active object in Eden space.\r
   - Stored in Local Variable Table Slot 0 ('aload_0' in bytecode).\r
   - Immutable: cannot reassign 'this = otherObj;'.\r
\r
2. WHERE DOES 'this' WORK:\r
   - Valid inside all non-static methods, constructors, and instance initializers (IIB).\r
   - Strictly FORBIDDEN inside static methods and static initializers (SIB).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the 'this' keyword in Java and what does it point to in memory?",shortAnswer:"'this' is an implicit reference variable available in all non-static methods and constructors that points directly to the current Heap object instance upon which the member is executing.",explanation:"Whenever an instance method or constructor is invoked, the JVM invisibly passes the 64-bit Heap address of the receiving object as the first local variable (slot 0 in bytecode), accessible as 'this'.",hint:"Implicit reference variable holding the 64-bit Heap memory address of the current instance.",level:"Beginner",codeExample:"public void display() { System.out.println(this); // Prints ClassName@HashCode }"},{question:"Where is the 'this' reference stored during method execution?",shortAnswer:"In local variable table slot 0 of the current method's execution stack frame on the JVM thread stack.",explanation:"For instance methods, bytecode parameter slot 0 is reserved for 'this'. Actual parameters occupy slots 1, 2, 3, etc.",hint:"Local Variable Table Slot 0 in current stack frame.",level:"Advanced",codeExample:"// Bytecode: aload_0 pushes 'this' onto the operand stack"},{question:"Can you assign a new object or null to 'this' ('this = null;') in Java?",shortAnswer:"No! 'this' is a final reference value managed exclusively by the JVM; attempting to reassign 'this' causes a compile-time error.",explanation:"'this' is an immutable keyword representing identity, not an assignable variable.",hint:"this is immutable and cannot be reassigned.",level:"Beginner",codeExample:"// Compile Error: cannot assign a value to final variable this"},{question:"What is the memory value of 'this' when two separate objects are created?",shortAnswer:"Each object has its own unique 'this' reference pointing to its distinct memory address in the JVM Eden/Tenured Heap space.",explanation:"Swadeep's 'this' points to Swadeep's Heap allocation, and Tuhina's 'this' points to Tuhina's Heap allocation.",hint:"Distinct 64-bit Heap addresses per instance.",level:"Beginner",codeExample:`Student s1 = new Student(); // this → 0x88AA
Student s2 = new Student(); // this → 0x99BB`},{question:"What is the classroom analogy by Sukanta Hui for 'this' in Barrackpore?",shortAnswer:"The Self-Identity Pronoun: In Bengali/English, 'I' / 'myself' refers to whoever is speaking. When Swadeep speaks, 'this' means Swadeep; when Tuhina speaks, 'this' means Tuhina!",explanation:"Contextual self-reference: 'this' always refers to the active object receiver executing the instruction.",hint:"'I' / 'myself' refers to the active speaker.",level:"Beginner",codeExample:"// 'this' is the object's self-identity pronoun"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Memory Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is the ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," Keyword in Java & Memory Pointer Mechanics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Uncover the internal memory mechanics of Java's self-reference pointer. Understand how ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," occupies Local Variable Slot 0, binds the active Heap instance, and coordinates instance execution."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Self-Reference Pointer in JVM Memory"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["The ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," keyword in Java is an implicit reference variable that holds the Heap address of the current executing object instance. Whenever an instance method or constructor is invoked, the JVM automatically passes ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," in slot 0 of the local variable table."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Barrackpore Identity Analogy (Sukanta Hui):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["Think of ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," as the pronoun ",e.jsx("em",{children:'"I / Myself"'}),". When ",e.jsx("strong",{children:"Swadeep Paul"})," is executing code, ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," points to Swadeep's account in memory. When ",e.jsx("strong",{children:"Tuhina Das"})," executes the method, ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," points to Tuhina's account!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The 'this' Reference Memory Map (Stack Frame to Heap)"]}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 220",className:"w-full h-auto",children:[e.jsx("rect",{x:"30",y:"30",width:"320",height:"160",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"60",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"JVM THREAD STACK FRAME"}),e.jsx("rect",{x:"50",y:"80",width:"280",height:"95",rx:"6",fill:"#1e293b"}),e.jsx("text",{x:"65",y:"105",fill:"#fde047",fontSize:"10",fontFamily:"monospace",children:"Slot 0 (this): 0x00FF88AA"}),e.jsx("text",{x:"65",y:"130",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:'Slot 1 (name): "Swadeep"'}),e.jsx("text",{x:"65",y:"155",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"Slot 2 (roll): 101"}),e.jsx("path",{d:"M 360 110 L 460 110",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"410",y:"100",fill:"#38bdf8",fontSize:"9",textAnchor:"middle",children:"aload_0"}),e.jsx("rect",{x:"470",y:"30",width:"420",height:"160",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"680",y:"60",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"HEAP MEMORY OBJECT (Address: 0x00FF88AA)"}),e.jsx("rect",{x:"490",y:"80",width:"380",height:"95",rx:"6",fill:"#064e3b",fillOpacity:"0.3",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"510",y:"105",fill:"#e0f2fe",fontSize:"10",fontFamily:"monospace",children:'studentName: "Swadeep Paul"'}),e.jsx("text",{x:"510",y:"130",fill:"#e0f2fe",fontSize:"10",fontFamily:"monospace",children:"rollNumber: 101"}),e.jsx("text",{x:"510",y:"155",fill:"#fde047",fontSize:"9",children:"Active Object Instance"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"ThisMemoryPointerDemo.java",highlightLines:[13,19,36,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"What is 'this' in Memory FAQs (Technical Q&As)",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 002_003 Topic 0: What is 'this' Keyword in Memory",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic0_what_is_this_note.txt"})}),e.jsx(s,{note:"Whenever you type 'this', you are holding the exact memory address of the living object on the Heap. It resides in local variable slot 0 of your stack frame! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 1: Using 'this' to Resolve Variable Shadowing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class VariableShadowingResolutionDemo {\r
\r
    public static class TraineeRecord {\r
        // Instance Variables (State residing on Heap)\r
        private String studentName;\r
        private int rollNumber;\r
        private double feeDue;\r
\r
        // Parameter names are IDENTICAL to instance variables (Shadowing occurs)\r
        public TraineeRecord(String studentName, int rollNumber, double feeDue) {\r
            // Without 'this', 'studentName = studentName' assigns parameter to itself (no effect on Heap)!\r
            // With 'this', we explicitly target the Heap instance variable:\r
            this.studentName = studentName;\r
            this.rollNumber = rollNumber;\r
            this.feeDue = feeDue;\r
\r
            System.out.printf("  [SHADOWING RESOLVED] Initialized %s (Roll: %d) with Fee: ₹%.2f\\n",\r
                    this.studentName, this.rollNumber, this.feeDue);\r
        }\r
\r
        // Setter method with shadowing\r
        public void setFeeDue(double feeDue) {\r
            this.feeDue = feeDue; // Resolves shadowing\r
        }\r
\r
        public void printState() {\r
            System.out.printf("  -> Student: %s | Roll: %d | Fee Due: ₹%.2f\\n", studentName, rollNumber, feeDue);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: VARIABLE SHADOWING RESOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating Trainee with identical parameter & field names:");\r
        TraineeRecord swadeep = new TraineeRecord("Swadeep Paul", 101, 2500.0);\r
        swadeep.printState();\r
\r
        System.out.println("\\n>>> 2. Updating fee via setter using 'this.feeDue = feeDue':");\r
        swadeep.setFeeDue(1000.0);\r
        swadeep.printState();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 1: Using 'this' to Resolve Variable Shadowing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VARIABLE SHADOWING DEFINITION:\r
   -----------------------------------------------------------------------------\r
   - Occurs when parameter names match instance variable names.\r
   - Inside the method/constructor, unqualified variable names resolve to the\r
     LOCAL parameter!\r
\r
2. THE 'this.' SOLUTION:\r
   - 'this.fieldName' → Targets instance variable on Heap.\r
   - 'fieldName' → Targets local parameter in stack frame.\r
   - Syntax: 'this.fieldName = fieldName;'\r
\r
3. THE 'name = name' BUG:\r
   - Writing 'name = name;' assigns parameter to parameter (no-op).\r
   - Leaves Heap field uninitialized (null or 0)!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is Variable Shadowing in Java?",shortAnswer:"When a local variable or constructor/method parameter declares the exact same identifier name as an instance variable, hiding (shadowing) the instance variable in that scope.",explanation:"Inside that method body, unqualified references to the name resolve to the closest local scope (the parameter) rather than the instance variable.",hint:"Local parameter hides instance variable with identical name.",level:"Beginner",codeExample:"class Student { int age; Student(int age) { this.age = age; } }"},{question:"What happens if you write 'name = name;' in a constructor when parameter and field share the name 'name'?",shortAnswer:"It assigns the local parameter to itself (a no-op); the instance variable on the Heap remains at its default value (null or 0).",explanation:"This is the classic beginner bug: field remains uninitialized because the parameter was assigned to itself.",hint:"Parameter assigns to itself; field remains default null/0.",level:"Beginner",codeExample:"public Student(String name) { name = name; // BUG! Field remains null }"},{question:"How does the 'this' keyword resolve variable shadowing?",shortAnswer:"By qualifying the instance variable with 'this.' (e.g. 'this.name = name;'), directing the compiler to target the Heap instance field.",explanation:"'this.name' unambiguously references the instance field, while 'name' references the local parameter.",hint:"this.fieldName = parameterName.",level:"Beginner",codeExample:"public Student(String name) { this.name = name; // Correct! }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Scope Resolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," to Resolve Variable Shadowing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the most common idiom in Java OOP: resolving variable shadowing when constructor and setter parameter names are identical to instance fields."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Shadowing Trap and the ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this."})," Shield"]}),e.jsx("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:e.jsxs("p",{children:["When a parameter shares the exact identifier as an instance variable, the local parameter shadows the field. Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"studentName = studentName;"})," assigns the local variable to itself, leaving the Heap field as ",e.jsx("code",{className:"text-rose-300 font-mono",children:"null"}),". Qualifying the field with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"this.studentName = studentName;"})," resolves the ambiguity."]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"VariableShadowingResolutionDemo.java",highlightLines:[18,19,20,28,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Variable Shadowing FAQs (Technical Q&As)",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_003 Topic 1: Variable Shadowing Resolution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic1_variable_shadowing_note.txt"})}),e.jsx(s,{note:"Never write name = name; inside your constructor! Always use this.name = name; to ensure you are populating the actual Heap object. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 2: Using 'this' to Invoke Current Class Instance Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class ThisMethodInvocationDemo {\r
\r
    public static class AcademicReport {\r
        private String traineeName;\r
        private double marksPercentage;\r
\r
        public AcademicReport(String traineeName, double marksPercentage) {\r
            this.traineeName = traineeName;\r
            this.marksPercentage = marksPercentage;\r
        }\r
\r
        private String calculateGrade() {\r
            return marksPercentage >= 90 ? "Grade A+" : (marksPercentage >= 75 ? "Grade A" : "Grade B");\r
        }\r
\r
        private void printHeader() {\r
            System.out.println("  ========================================");\r
            System.out.println("  ACCOTAX ACADEMIC PERFORMANCE REPORT");\r
            System.out.println("  ========================================");\r
        }\r
\r
        // Using 'this.methodName()' to explicitly invoke peer instance methods\r
        public void generateFullReport() {\r
            this.printHeader(); // Explicit this invocation\r
            String grade = this.calculateGrade(); // Explicit this invocation\r
            System.out.printf("  Trainee: %s | Marks: %.1f%% | Result: %s\\n", this.traineeName, this.marksPercentage, grade);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: USING 'this' TO INVOKE METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicReport report = new AcademicReport("Swadeep Paul", 94.5);\r
        report.generateFullReport();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 2: Using 'this' to Invoke Current Class Instance Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD INVOCATION VIA 'this':\r
   -----------------------------------------------------------------------------\r
   - Calling 'this.methodName()' explicitly invokes an instance method on the\r
     current Heap object.\r
   - If 'this.' is omitted, the compiler automatically inserts it during bytecode\r
     generation ('invokevirtual').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Is 'this.methodName()' required when calling another instance method in the same class?",shortAnswer:"No, 'this.' is optional; calling 'methodName()' implicitly uses 'this.methodName()'. However, writing 'this.' adds explicit readability and clarifies instance binding.",explanation:"The compiler automatically inserts 'this' for unqualified instance method calls within the same class.",hint:"Optional, but adds clarity to show instance method invocation.",level:"Beginner",codeExample:"this.calculate(); // Identical to calculate();"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Method Dispatch"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," to Invoke Current Class Instance Methods"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand how explicit ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this.method()"})," calls operate under the hood and how the compiler inserts implicit ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," receivers for peer instance method invocations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ThisMethodInvocationDemo.java",highlightLines:[25,26,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Invoking Methods via 'this' FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 002_003 Topic 2: Using this to Invoke Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic2_this_methods_note.txt"})}),e.jsx(s,{note:"Using this.method() makes your code crystal-clear to team members, showing that you are executing an instance method on the current receiver. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 3: Using 'this()' to Invoke Overloaded Constructors in the Same Class\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class ThisConstructorInvocationMasteryDemo {\r
\r
    public static class CourseModule {\r
        private String moduleCode;\r
        private String moduleTitle;\r
        private int durationWeeks;\r
\r
        // 1-Arg Constructor\r
        public CourseModule(String moduleCode) {\r
            this(moduleCode, "Core Foundations", 4); // Chaining to 3-arg constructor\r
        }\r
\r
        // 2-Arg Constructor\r
        public CourseModule(String moduleCode, String moduleTitle) {\r
            this(moduleCode, moduleTitle, 6); // Chaining to 3-arg constructor\r
        }\r
\r
        // 3-Arg Master Constructor\r
        public CourseModule(String moduleCode, String moduleTitle, int durationWeeks) {\r
            this.moduleCode = moduleCode;\r
            this.moduleTitle = moduleTitle;\r
            this.durationWeeks = durationWeeks;\r
            System.out.printf("  [MASTER CONSTRUCTOR] %s: '%s' (%d weeks)\\n", moduleCode, moduleTitle, durationWeeks);\r
        }\r
\r
        public void printInfo() {\r
            System.out.printf("  -> [%s] %s (%d Weeks)\\n", moduleCode, moduleTitle, durationWeeks);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: this() CONSTRUCTOR INVOCATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CourseModule m1 = new CourseModule("MOD-101");\r
        m1.printInfo();\r
\r
        CourseModule m2 = new CourseModule("MOD-102", "Advanced JVM Internals");\r
        m2.printInfo();\r
\r
        CourseModule m3 = new CourseModule("MOD-103", "Full Stack Spring Boot", 12);\r
        m3.printInfo();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 3: Using 'this()' to Invoke Overloaded Constructors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'this()' RULES:\r
   -----------------------------------------------------------------------------\r
   - Must be the FIRST statement in a constructor body.\r
   - Delegates initialization to another constructor in the same class.\r
   - Prevents code duplication by routing to a Master Constructor.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is the function of 'this()' with parentheses in Java?",shortAnswer:"It invokes an overloaded constructor in the same class, passing parameters to delegate initialization logic.",explanation:"'this()' can only be called from inside a constructor body and must be the very first statement on line 1.",hint:"Invokes overloaded constructor in the same class.",level:"Beginner",codeExample:'public Student(int id) { this(id, "Default"); }'}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Constructor Delegation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this()"})," to Invoke Overloaded Constructors"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this(...)"})," chains constructor calls within the same class to centralize domain initialization and eliminate redundant assignment logic."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ThisConstructorInvocationMasteryDemo.java",highlightLines:[15,20,25,38,41,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"this() Constructor Invocation FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 002_003 Topic 3: this() Constructor Invocation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic3_this_constructor_note.txt"})}),e.jsx(s,{note:"this() is your constructor delegation bridge. Always chain smaller constructors to your master constructor to keep your codebase DRY! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 4: Passing 'this' as an Argument in Method Calls (Callback / Observer Pattern)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class PassingThisInMethodCallDemo {\r
\r
    // Notification Service (Receives Student reference)\r
    public static class NotificationHub {\r
        public static void registerForSmsAlerts(StudentTrainee student) {\r
            System.out.printf("  [SMS SERVICE] Registered phone alerts for student: %s (ID: %d)\\n",\r
                    student.getName(), student.getId());\r
        }\r
\r
        public static void generateIdCard(StudentTrainee student) {\r
            System.out.printf("  [ID CARD SERVICE] Printed plastic smartcard for: %s\\n", student.getName());\r
        }\r
    }\r
\r
    // Domain Class: StudentTrainee (Passes 'this' to external services)\r
    public static class StudentTrainee {\r
        private final int id;\r
        private final String name;\r
\r
        public StudentTrainee(int id, String name) {\r
            this.id = id;\r
            this.name = name;\r
        }\r
\r
        public int getId() { return id; }\r
        public String getName() { return name; }\r
\r
        public void enrollInServices() {\r
            System.out.println("  [STUDENT] Enrolling current instance in campus services...");\r
            // Passing 'this' (current object instance) as method argument\r
            NotificationHub.registerForSmsAlerts(this);\r
            NotificationHub.generateIdCard(this);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PASSING 'this' AS METHOD ARGUMENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentTrainee swadeep = new StudentTrainee(101, "Swadeep Paul");\r
        swadeep.enrollInServices();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 4: Passing 'this' as an Argument in Method Calls\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PASSING 'this' IN METHODS:\r
   - Syntax: 'service.process(this);'\r
   - Used extensively in Event Listeners, Observer Pattern, and Callback systems.\r
   - Passes the current Heap object reference to external utility/service methods.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"Why and when would you pass 'this' as an argument in a method call?",shortAnswer:"To pass the current object instance as a callback, event source, or data payload to an external service or listener (e.g. 'eventManager.register(this)').",explanation:"Passing 'this' allows external methods to access methods and data on the calling instance.",hint:"Passes current object as callback/event source to external service.",level:"Intermediate",codeExample:"public void register() { NotificationService.subscribe(this); }"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Callback & Event Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Passing ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," as an Argument in Method Calls"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how passing ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," to external methods enables callback mechanisms, event dispatchers, and observer registrations across enterprise subsystems."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"PassingThisInMethodCallDemo.java",highlightLines:[30,31,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Passing 'this' in Method Calls FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:w,title:"Module 002_003 Topic 4: Passing this in Method Calls",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic4_passing_this_method_note.txt"})}),e.jsx(s,{note:"Passing this as an argument allows your object to say: 'Here I am, register me with your service!' It is the backbone of event listeners and observer patterns. — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{I as T,A as a,M as b,E as c,H as d};
