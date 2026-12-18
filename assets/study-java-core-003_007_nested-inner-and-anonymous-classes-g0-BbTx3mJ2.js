import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as s,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 0: Why Nest Classes: Logical Grouping, Encapsulation & Cohesive Design\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class WhyNestClassesOverviewDemo {\r
\r
    // Outer Class representing Barrackpore Training Center:\r
    private String centerName = "Barrackpore AccoTax Hub";\r
    private int totalStudents = 120;\r
\r
    // Helper Inner Class logically grouped exclusively within its enclosing center:\r
    public class CenterStats {\r
        public void displayReport() {\r
            // Direct access to outer private fields:\r
            System.out.println("  Center Name   : " + centerName);\r
            System.out.println("  Enrolled Count: " + totalStudents + " trainees");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY NEST CLASSES IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 Architectural Reasons to Nest Classes:");\r
        System.out.println("  1. Logical Grouping: Classes used in only one place stay tightly coupled.");\r
        System.out.println("  2. Enhanced Encapsulation: Inner class can access private outer fields directly.");\r
        System.out.println("  3. Code Readability: Helper models reside right next to where they are consumed.");\r
\r
        WhyNestClassesOverviewDemo hub = new WhyNestClassesOverviewDemo();\r
        WhyNestClassesOverviewDemo.CenterStats stats = hub.new CenterStats();\r
\r
        System.out.println("\\n>>> Executing Nested CenterStats Helper:");\r
        stats.displayReport();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 0: Why Nest Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NESTING ADVANTAGES:\r
   - Logical Grouping of helper classes.\r
   - Direct access to outer private fields.\r
   - Eliminates cluttering the top-level package namespace.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What are the primary architectural benefits of nesting one class inside another in Java?",shortAnswer:"1. Logical Grouping: If a class is useful to only one other class, it is logical to embed it. 2. Enhanced Encapsulation: Inner classes can access all private members of the enclosing outer class. 3. More readable and maintainable source files.",explanation:"Examples in Java standard library include Map.Entry inside Map and Node inside LinkedList.",hint:"Logical grouping, direct access to outer private state, and code readability.",level:"Beginner",codeExample:"public class Map { public static class Entry { ... } }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Encapsulation Strategy"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Nest Classes: Logical Grouping & Enhanced Encapsulation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why nested classes improve object-oriented architectures: grouping helper data models, accessing private outer members without getters, and avoiding package namespace clutter."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:a,title:"WhyNestClassesOverviewDemo.java",highlightLines:[7,10,11,14,15,16,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Why Nest Classes FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:o,title:"Module 003_007 Topic 0: Why Nest Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic0_why_nest_classes_note.txt"})}),e.jsx(r,{note:"If a helper class like 'InvoiceItem' only belongs to 'Invoice', don't create a separate public top-level class. Nest it inside Invoice to keep your domain model clean and tightly encapsulated! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 1: The 4 Types of Nested Classes Taxonomy: Member, Static Nested, Local & Anonymous\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class FourNestedClassTypesTaxonomyDemo {\r
\r
    // 1. Non-Static Member Inner Class:\r
    public class MemberInner {\r
        public void info() { System.out.println("  1. Member Inner Class (Bound to Outer instance)"); }\r
    }\r
\r
    // 2. Static Nested Class:\r
    public static class StaticNested {\r
        public void info() { System.out.println("  2. Static Nested Class (NOT bound to Outer instance)"); }\r
    }\r
\r
    public void processMethod() {\r
        // 3. Method-Local Inner Class:\r
        class MethodLocalInner {\r
            public void info() { System.out.println("  3. Method-Local Inner Class (Scoped inside method)"); }\r
        }\r
        new MethodLocalInner().info();\r
\r
        // 4. Anonymous Inner Class:\r
        Runnable anon = new Runnable() {\r
            @Override\r
            public void run() {\r
                System.out.println("  4. Anonymous Inner Class (Unnamed on-the-fly implementation)");\r
            }\r
        };\r
        anon.run();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 4 TYPES OF NESTED CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FourNestedClassTypesTaxonomyDemo outer = new FourNestedClassTypesTaxonomyDemo();\r
\r
        outer.new MemberInner().info();\r
        new FourNestedClassTypesTaxonomyDemo.StaticNested().info();\r
        outer.processMethod();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 1: 4 Types of Nested Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TAXONOMY MAP:\r
   - 'Member Inner'  : Non-static class at member level.\r
   - 'Static Nested' : Static class at member level.\r
   - 'Method-Local'  : Class inside a method body.\r
   - 'Anonymous'     : Unnamed class created inline.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What are the 4 distinct categories of nested classes available in Java?",shortAnswer:"1. Non-Static Member Inner Class (declared at class level, holds outer 'this' reference). 2. Static Nested Class (declared at class level with 'static', no outer reference). 3. Method-Local Inner Class (declared inside a method body). 4. Anonymous Inner Class (unnamed inline class instantiation).",explanation:"Technically, non-static nested classes are called 'Inner Classes'.",hint:"Member Inner, Static Nested, Method-Local, and Anonymous Inner classes.",level:"Beginner",codeExample:"class Outer { class Inner {} static class StaticN {} void m() { class Local {} } }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Taxonomy Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The 4 Types of Nested Classes in Java: Member, Static, Local & Anonymous"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete nested class taxonomy: contrasting member-level inner classes, static standalone nested classes, method-scoped local classes, and anonymous expression blocks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"FourNestedClassTypesTaxonomyDemo.java",highlightLines:[7,10,15,20,26,38,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"4 Nested Types FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:d,title:"Module 003_007 Topic 1: 4 Types of Nested Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic1_four_nested_types_note.txt"})}),e.jsx(r,{note:"Remember the terminology: in official Java specification, only NON-STATIC nested classes are called 'Inner Classes'. A static nested class is NOT technically an inner class! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 2: Non-Static Member Inner Class: Implicit Reference & Access to Outer Private Fields\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class MemberInnerClassFoundationsDemo {\r
\r
    private String academyName = "Coder & AccoTax Academy";\r
    private String branch = "Barrackpore Main Campus";\r
    private int batchStrength = 45;\r
\r
    // Non-Static Member Inner Class:\r
    public class BatchCoordinator {\r
        private String coordinatorName = "Swadeep Paul";\r
\r
        public void printBatchSummary() {\r
            // Can seamlessly access all outer private fields without getters:\r
            System.out.println("  Coordinator   : " + coordinatorName);\r
            System.out.println("  Academy       : " + academyName);\r
            System.out.println("  Branch        : " + branch);\r
            System.out.println("  Total Trainees: " + batchStrength);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: MEMBER INNER CLASS FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Step 1: Create an enclosing Outer class instance:\r
        MemberInnerClassFoundationsDemo outerCampus = new MemberInnerClassFoundationsDemo();\r
\r
        // Step 2: Create the Member Inner Class instance bound to outerCampus:\r
        MemberInnerClassFoundationsDemo.BatchCoordinator coordinator = outerCampus.new BatchCoordinator();\r
\r
        System.out.println(">>> Executing Member Inner Class Method:");\r
        coordinator.printBatchSummary();\r
\r
        System.out.println("\\n>>> NOTE: A Member Inner class instance CANNOT exist without an enclosing Outer class instance!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 2: Member Inner Class Foundations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMBER INNER CLASS:\r
   - Bound to an outer instance.\r
   - Holds compiler-generated 'this$0' reference.\r
   - Full access to all outer private fields and methods.\r
   - Instantiation: 'outerInstance.new InnerClass()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why does a non-static Member Inner Class instance hold an implicit reference to its enclosing Outer class?",shortAnswer:"Because it is conceptually part of an outer instance. When the Java compiler compiles a member inner class, it secretly injects a hidden final field 'this$0' pointing to the outer instance, enabling transparent access to outer private variables and methods.",explanation:"This hidden reference can cause memory leaks if the inner class outlives the outer class in event listeners.",hint:"The compiler injects a hidden 'this$0' reference to the outer instance.",level:"Intermediate",codeExample:"Outer outer = new Outer();\\nOuter.Inner inner = outer.new Inner();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Member Inner Class"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Non-Static Member Inner Class: Implicit Reference & Outer Private Field Access"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand how inner class instances bind to enclosing objects: accessing private state directly and exploring the compiler-generated ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"this$0"})," reference pointer."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"MemberInnerClassFoundationsDemo.java",highlightLines:[7,10,11,14,17,18,19,30,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Member Inner Class FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:x,title:"Module 003_007 Topic 2: Member Inner Class",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic2_member_inner_class_note.txt"})}),e.jsx(r,{note:"A member inner class is like a room inside a house. You cannot enter the room (create the Inner instance) without first having a house (Outer instance) to build it in! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 3: Instantiating Member Inner Classes: Outer.Inner inner = outer.new Inner();\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class MemberInnerInstantiationSyntaxDemo {\r
\r
    public class Engine {\r
        public void start() {\r
            System.out.println("  V8 Twin-Turbo Engine Started Successfully!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: outer.new Inner() INSTANTIATION SYNTAX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 2 Ways to Instantiate a Member Inner Class:");\r
        System.out.println();\r
        System.out.println("  STYLE 1: Two-Step Explicit Instantiation:");\r
        MemberInnerInstantiationSyntaxDemo car = new MemberInnerInstantiationSyntaxDemo();\r
        MemberInnerInstantiationSyntaxDemo.Engine engine1 = car.new Engine();\r
        engine1.start();\r
\r
        System.out.println();\r
        System.out.println("  STYLE 2: Inline Chained Instantiation:");\r
        MemberInnerInstantiationSyntaxDemo.Engine engine2 = new MemberInnerInstantiationSyntaxDemo().new Engine();\r
        engine2.start();\r
\r
        System.out.println("\\n>>> SYNTAX RULE: Use 'outerRef.new InnerClass()' to construct member inner instances.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 3: Member Inner Instantiation Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTANTIATION SYNTAX:\r
   - Style 1: 'Outer outer = new Outer(); Outer.Inner in = outer.new Inner();'\r
   - Style 2: 'Outer.Inner in = new Outer().new Inner();'\r
   - 'new Outer.Inner()' only works for STATIC nested classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is the exact Java syntax to instantiate a non-static member inner class named 'Inner' of class 'Outer' from a static method?",shortAnswer:"You must first create an instance of 'Outer' and then invoke '.new Inner()' on that instance reference: 'Outer outer = new Outer(); Outer.Inner inner = outer.new Inner();' (or shorthand: 'Outer.Inner inner = new Outer().new Inner();').",explanation:"Attempting 'new Outer.Inner()' will cause a compilation error for non-static classes.",hint:"Use 'outerInstance.new InnerClass()'.",level:"Beginner",codeExample:"Outer.Inner inner = new Outer().new Inner();"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Instantiation Syntax"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Instantiating Member Inner Classes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"outer.new Inner()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the unique Java instantiation syntax: constructing inner instances with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"car.new Engine()"})," and chained one-liners."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"MemberInnerInstantiationSyntaxDemo.java",highlightLines:[7,10,19,20,21,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Instantiation Syntax FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:g,title:"Module 003_007 Topic 3: Member Inner Instantiation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic3_member_inner_instantiation_note.txt"})}),e.jsx(r,{note:"Many students make the mistake of writing 'new Outer.Inner()'. For a non-static class, that will cause a compiler error! You must write 'outerObject.new Inner()'! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),N=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 4: Resolving Variable Shadowing: The OuterClass.this Explicit Reference Syntax\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class OuterClassThisShadowingDemo {\r
\r
    // Variable in Outer Class scope:\r
    private String centerLocation = "Barrackpore Hub (Outer)";\r
\r
    public class InnerDepartment {\r
        // Variable shadowing the outer variable with the same name:\r
        private String centerLocation = "Software Lab (Inner)";\r
\r
        public void printLocations(String centerLocation) {\r
            // Local method parameter shadows both!\r
            System.out.println("  1. Method Parameter Scope  : " + centerLocation);\r
            System.out.println("  2. Inner Class Scope (this): " + this.centerLocation);\r
            System.out.println("  3. Outer Class Scope (Outer.this): " + OuterClassThisShadowingDemo.this.centerLocation);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: OuterClass.this SHADOWING RESOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        OuterClassThisShadowingDemo outer = new OuterClassThisShadowingDemo();\r
        OuterClassThisShadowingDemo.InnerDepartment inner = outer.new InnerDepartment();\r
\r
        System.out.println(">>> Resolving 3 Tiers of Shadowed Identifiers:");\r
        inner.printLocations("Trainee Desk #4 (Local Param)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 4: OuterClass.this Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SHADOWING DISAMBIGUATION:\r
   - 'name'                 → Local variable / parameter.\r
   - 'this.name'            → Inner class instance variable.\r
   - 'OuterClass.this.name' → Enclosing Outer class instance variable.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How do you explicitly reference an outer class instance variable when it is shadowed by an inner class member and a method parameter?",shortAnswer:"Use the syntax 'OuterClassName.this.fieldName'. In Java, 'this.fieldName' refers to the inner class instance variable, whereas prefixing the outer class name ('OuterClass.this') directs the compiler to the enclosing outer instance.",explanation:"Standard resolution pattern for deeply nested GUI listeners and builder classes.",hint:"Use OuterClass.this.variableName to disambiguate outer instance state.",level:"Intermediate",codeExample:"System.out.println(OuterClass.this.centerLocation);"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Scope Disambiguation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"OuterClass.this"})," Syntax for Variable Shadowing"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Disambiguate three levels of variable scope: cleanly accessing method parameters, inner class instance fields with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"}),", and enclosing outer fields with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Outer.this"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:N,title:"OuterClassThisShadowingDemo.java",highlightLines:[7,10,14,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Variable Shadowing FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:C,title:"Module 003_007 Topic 4: OuterClass.this Syntax",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic4_outer_this_note.txt"})}),e.jsx(r,{note:"Whenever you have the same variable name in a method parameter, inner class, and outer class, 'OuterClass.this.field' is your universal rescue syntax! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{j as T,M as a,A as b,E as c,k as d};
