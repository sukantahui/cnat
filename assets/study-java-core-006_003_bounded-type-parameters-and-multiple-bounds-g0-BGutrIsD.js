import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 0: Why Bounded Types are Necessary: Restricting Generic Type Hierarchies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
// 1. UNBOUNDED CONTAINER: Allows ANY object (Strings, Threads, DB connections):\r
class UnboundedHolder<T> {\r
    private final T item;\r
    public UnboundedHolder(T item) { this.item = item; }\r
    // Problem: Inside the class, 'item' only has access to java.lang.Object methods (toString, hashCode, equals)!\r
}\r
\r
// 2. BOUNDED CONTAINER: Restricts T to numeric types only!\r
class NumericAccountHolder<T extends Number> {\r
    private final T balance;\r
    public NumericAccountHolder(T balance) { this.balance = balance; }\r
\r
    // Benefit: Direct access to Number methods without casting!\r
    public double getAsDouble() {\r
        return balance.doubleValue();\r
    }\r
}\r
\r
public class BoundedTypesNecessityDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY BOUNDED TYPES ARE NECESSARY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NumericAccountHolder<Integer> intAcc = new NumericAccountHolder<>(5000);\r
        NumericAccountHolder<Double> dblAcc = new NumericAccountHolder<>(12450.75);\r
        NumericAccountHolder<Long> longAcc = new NumericAccountHolder<>(1000000L);\r
\r
        System.out.println(">>> 1. Bounded Numeric Account Balances:");\r
        System.out.printf("  Integer Account : ₹%.2f%n", intAcc.getAsDouble());\r
        System.out.printf("  Double Account  : ₹%.2f%n", dblAcc.getAsDouble());\r
        System.out.printf("  Long Account    : ₹%.2f%n", longAcc.getAsDouble());\r
\r
        System.out.println("\\n>>> WHY BOUNDED TYPE PARAMETERS ARE ESSENTIAL:");\r
        System.out.println("  1. Restrict Permissible Types: Prevents invalid types (e.g. new NumericAccountHolder<String>("hello")).");\r
        System.out.println("  2. Direct Method Access: Grants access to methods defined on the bound (e.g. doubleValue(), compareTo()).");\r
        System.out.println("  3. Compile-Time Enforcement: Catches type violations at compile time rather than crashing at runtime.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 0: Why Bounded Types are Necessary\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUNDED TYPE PARAMETERS:\r
   - Syntax: '<T extends SuperType>'.\r
   - Restricts type arguments to subtypes of 'SuperType'.\r
   - Unlocks supertype methods inside generic class body.\r
   - Prevents incompatible type instantiation at compile time.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What are the two major advantages of declaring an Upper Bounded Type Parameter like '<T extends Number>' in Java?",shortAnswer:"1. Type Restriction: It restricts client code from instantiating the generic class with incompatible types (e.g. 'new Holder<String>()' fails compilation). 2. Method Invocability: It allows code inside the generic class to invoke all public methods of the bounding type ('Number.doubleValue()', 'intValue()') directly on instances of 'T' without manual type casting.",explanation:"Eliminates the need to treat generic elements as opaque java.lang.Object instances.",hint:"Restricts invalid types and enables calling methods declared on the bounding superclass.",level:"Beginner",codeExample:"class Stats<T extends Number> { double get() { return val.doubleValue(); } }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bounded Generics"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Bounded Types are Necessary: Restricting Subtype Hierarchies"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Constrain type variables: restricting generic arguments to specific class hierarchies and unlocking supertype member methods without casting."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:a,title:"BoundedTypesNecessityDemo.java",highlightLines:[7,10,16,17,21,22,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Bounded Generics FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 006_003 Topic 0: Bounded Types Necessity",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic0_bounded_types_necessity_note.txt"})}),e.jsx(s,{note:"Without bounds, '<T>' is treated as pure java.lang.Object! By writing '<T extends Number>', you tell Java: 'T is guaranteed to be a number', allowing you to call 'doubleValue()' or 'intValue()' directly! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 1: Upper Bounded Type Parameters: Syntax (<T extends SuperClassOrInterface>)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
// Base Domain Model:\r
class AcademicMember {\r
    private final String name;\r
    private final String branch;\r
\r
    public AcademicMember(String name, String branch) {\r
        this.name = name;\r
        this.branch = branch;\r
    }\r
\r
    public String getName() { return name; }\r
    public String getBranch() { return branch; }\r
}\r
\r
class TraineeStudent extends AcademicMember {\r
    public TraineeStudent(String name, String branch) { super(name, branch); }\r
}\r
\r
class FacultyInstructor extends AcademicMember {\r
    public FacultyInstructor(String name, String branch) { super(name, branch); }\r
}\r
\r
// Upper Bounded Generic Registry (T must be AcademicMember or its subclasses):\r
class BranchDirectory<T extends AcademicMember> {\r
    public void printBadge(T member) {\r
        System.out.printf("  [BADGE] Name: %-18s | Branch: %s%n", member.getName(), member.getBranch());\r
    }\r
}\r
\r
public class UpperBoundedTypeParameterSyntaxDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: UPPER BOUNDED TYPE PARAMETERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BranchDirectory<TraineeStudent> studentDir = new BranchDirectory<>();\r
        BranchDirectory<FacultyInstructor> facultyDir = new BranchDirectory<>();\r
\r
        System.out.println(">>> 1. Printing Badges for Upper Bounded Entities:");\r
        studentDir.printBadge(new TraineeStudent("Swadeep Paul", "Barrackpore Central"));\r
        studentDir.printBadge(new TraineeStudent("Tuhina Das", "Naihati Center"));\r
        facultyDir.printBadge(new FacultyInstructor("Sukanta Hui", "Barrackpore Head"));\r
\r
        System.out.println("\\n>>> UPPER BOUND TERMINOLOGY:");\r
        System.out.println("  - In '<T extends AcademicMember>', 'AcademicMember' acts as the UPPER BOUND (inclusive ceiling).");\r
        System.out.println("  - Any subtype below AcademicMember in the inheritance tree is permissible.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 1: Upper Bounded Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UPPER BOUND SYNTAX:\r
   - '<T extends SuperType>' establishes upper limit.\r
   - Accepts 'SuperType' and all descendant subclasses.\r
   - Rejects unrelated classes at compile time.\r
   - Enforces domain-specific polymorphism.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"In the declaration '<T extends SuperType>', what does the term 'Upper Bound' mean?",shortAnswer:"'Upper Bound' means that 'SuperType' is the highest permissible type (the ceiling) in the class hierarchy. The type argument provided at compile time must be either 'SuperType' itself or any of its direct or indirect subclasses/implementations. Any class higher up (like Object) or sibling classes outside the subtree are rejected.",explanation:"Standard taxonomy for generic type boundaries.",hint:"Sets the ceiling of the permissible hierarchy; type must be SuperType or a subtype thereof.",level:"Beginner",codeExample:"class Box<T extends Number> { ... } // Upper bound is Number"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Upper Bounds"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Upper Bounded Type Parameters: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"<T extends SuperClassOrInterface>"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Structure hierarchical constraints: establishing upper bound ceilings to accept domain classes and all child sub-classes with compile-time verification."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"UpperBoundedTypeParameterSyntaxDemo.java",highlightLines:[7,10,27,28,29,38,39,42,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Upper Bounds FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 006_003 Topic 1: Upper Bounded Syntax",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic1_upper_bounded_syntax_note.txt"})}),e.jsx(s,{note:"Think of 'extends' in generics as establishing a family ceiling! '<T extends AcademicMember>' means anyone in the AcademicMember family tree (Students, Faculty, Staff) is welcome, but strangers are rejected! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 2: Why 'extends' is Used for Both Classes AND Interfaces in Generics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.io.Serializable;\r
\r
// Custom Interface:\r
interface Identifiable {\r
    String getId();\r
}\r
\r
// Notice: In Java Generics, 'extends' is used for INTERFACES as well (NEVER write 'implements')!\r
class EntityRegistry<T extends Identifiable & Serializable> {\r
    public void logId(T entity) {\r
        System.out.println("  Entity Registered with ID : " + entity.getId());\r
    }\r
}\r
\r
class RegisteredStudent implements Identifiable, Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String id;\r
\r
    public RegisteredStudent(String id) { this.id = id; }\r
    @Override public String getId() { return id; }\r
}\r
\r
public class ExtendsKeywordClassesAndInterfacesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: 'extends' FOR CLASSES & INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EntityRegistry<RegisteredStudent> registry = new EntityRegistry<>();\r
        registry.logId(new RegisteredStudent("STU_BKP_2026_001"));\r
\r
        System.out.println("\\n>>> WHY JAVA USES 'extends' INSTEAD OF 'implements':");\r
        System.out.println("  1. Keyword Economy: The Java language designers chose not to add a new keyword or overload 'implements' in generic declarations.");\r
        System.out.println("  2. Subtyping Relationship: In type theory, 'extends' represents the universal 'is-a-subtype-of' relationship.");\r
        System.out.println("  3. Syntax Rule: '<T implements MyInterface>' is a COMPILATION ERROR! Always write '<T extends MyInterface>'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 2: 'extends' Keyword in Generics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'extends' FOR INTERFACES:\r
   - In generics, 'extends' = 'is a subtype of'.\r
   - Applies to classes AND interfaces.\r
   - '<T extends List>' and '<T extends Runnable>' are correct.\r
   - '<T implements Runnable>' is INVALID and will not compile.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does Java use the 'extends' keyword instead of 'implements' when bounding type parameters to interfaces (e.g. '<T extends Serializable>')?",shortAnswer:"In generic type theory, 'extends' is used as a universal keyword meaning 'is-a-subtype-of', encompassing both class inheritance ('subclass extends superclass') and interface implementation ('implementing class extends interface bound'). Writing '<T implements MyInterface>' is a compilation error in Java.",explanation:"Keyword economy in Java language design: 'extends' universally signifies subtyping in generics.",hint:"In generics, 'extends' means 'is-a-subtype-of' for both classes and interfaces; 'implements' is illegal.",level:"Beginner",codeExample:"public <T extends Runnable> void runAsync(T task) // Valid (never use 'implements')"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Subtype Theory"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"extends"})," is Used for Both Classes AND Interfaces"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Clarify generic type keywords: discovering why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"extends"}),' signifies the universal "is-a-subtype-of" relation for both classes and interfaces.']})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"ExtendsKeywordClassesAndInterfacesDemo.java",highlightLines:[7,10,15,16,17,21,22,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Extends Keyword FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 006_003 Topic 2: 'extends' Keyword in Generics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic2_extends_keyword_note.txt"})}),e.jsx(s,{note:"Never write '<T implements Runnable>'! In Java generics, the keyword 'extends' is used for BOTH classes and interfaces because it means 'is a subtype of'! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 3: Accessing Bound Methods Inside Generic Method/Class Bodies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class BoundMethodsDirectAccessDemo {\r
\r
    // Generic Method computing arithmetic average across ANY numeric collection:\r
    // '<T extends Number>' guarantees that every element has '.doubleValue()' method!\r
    public static <T extends Number> double calculateAverage(List<T> numbers) {\r
        if (numbers == null || numbers.isEmpty()) return 0.0;\r
        double sum = 0.0;\r
        for (T num : numbers) {\r
            sum += num.doubleValue(); // DIRECT ACCESS TO NUMBER METHOD WITHOUT CASTING!\r
        }\r
        return sum / numbers.size();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: DIRECT ACCESS TO BOUND METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> integerScores = List.of(90, 85, 95, 100);\r
        List<Double> doubleBalances = List.of(12500.50, 8400.25, 9900.00);\r
        List<Long> longTimestamps = List.of(1000L, 2000L, 3000L, 4000L);\r
\r
        System.out.println(">>> 1. Computing Averages Across Diverse Numeric Types:");\r
        System.out.printf("  Integer Scores Average : %.2f%n", calculateAverage(integerScores));\r
        System.out.printf("  Double Balances Average: ₹%.2f%n", calculateAverage(doubleBalances));\r
        System.out.printf("  Long Timestamps Average: %.2f%n", calculateAverage(longTimestamps));\r
\r
        System.out.println("\\n>>> HOW TYPE ERASURE ENABLES DIRECT BOUND METHOD ACCESS:");\r
        System.out.println("  1. During compilation, the compiler replaces '<T extends Number>' with the bounding type 'Number'.");\r
        System.out.println("  2. Bytecode generated directly calls 'invokevirtual Number.doubleValue()'.");\r
        System.out.println("  3. No reflection or runtime overhead involved!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 3: Accessing Bound Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUND METHOD INVOCATION:\r
   - '<T extends Number>' unlocks 'doubleValue()', 'intValue()', etc.\r
   - Replaced with bounding type during type erasure.\r
   - Zero runtime overhead, clean native bytecode.\r
   - Eliminates tedious manual casting.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"How does the Java compiler translate generic calls like 'num.doubleValue()' when 'T' is bounded to '<T extends Number>'?",shortAnswer:"During type erasure, the compiler erases 'T' and replaces it with its first upper bound ('Number'). It generates standard, highly-optimized bytecode invoking 'invokevirtual Number.doubleValue()'. This gives you the full convenience of calling Number methods directly without reflection or runtime casting overhead.",explanation:"Standard bytecode translation mechanism for bounded generics.",hint:"Replaces T with Number during type erasure, generating direct invokevirtual bytecode.",level:"Intermediate",codeExample:"for (T num : list) sum += num.doubleValue(); // Erased to ((Number) num).doubleValue()"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bound Member Access"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Accessing Bound Methods: Calling Supertype APIs Directly"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Leverage supertype member APIs: invoking bound methods like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Number.doubleValue()"})," inside generic method bodies without manual casting."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"BoundMethodsDirectAccessDemo.java",highlightLines:[7,10,13,14,15,16,17,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Bound Methods FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 006_003 Topic 3: Bound Methods Direct Access",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic3_bound_methods_direct_access_note.txt"})}),e.jsx(s,{note:"When you write '<T extends Number>', you get instant access to all of Number's methods like doubleValue() or longValue()! No casts needed, and it works seamlessly on Integers, Floats, and Doubles! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 4: Multiple Bounds Syntax: <T extends ClassA & InterfaceB & InterfaceC>\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.io.Serializable;\r
\r
// Superclass Bound:\r
abstract class AcademicPerson {\r
    private final String fullName;\r
    public AcademicPerson(String name) { this.fullName = name; }\r
    public String getFullName() { return fullName; }\r
}\r
\r
// Interface Bound 1:\r
interface Auditable {\r
    String getAuditTimestamp();\r
}\r
\r
// Interface Bound 2:\r
interface Scoreable {\r
    double getFinalScore();\r
}\r
\r
// Concrete class satisfying ALL THREE bounds:\r
class CertifiedTrainee extends AcademicPerson implements Auditable, Scoreable, Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final double score;\r
\r
    public CertifiedTrainee(String name, double score) {\r
        super(name);\r
        this.score = score;\r
    }\r
\r
    @Override public String getAuditTimestamp() { return "2026-08-27T01:20:00Z"; }\r
    @Override public double getFinalScore() { return score; }\r
}\r
\r
// Generic Evaluator enforcing MULTIPLE BOUNDS:\r
class MultiBoundCertifier<T extends AcademicPerson & Auditable & Scoreable> {\r
    public void generateCertificate(T entity) {\r
        System.out.println("  [CERTIFICATE ISSUED]");\r
        System.out.println("    Candidate : " + entity.getFullName());\r
        System.out.println("    Score     : " + entity.getFinalScore());\r
        System.out.println("    Audit Log : " + entity.getAuditTimestamp());\r
    }\r
}\r
\r
public class MultipleBoundsSyntaxDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: MULTIPLE BOUNDS SYNTAX (&) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CertifiedTrainee trainee = new CertifiedTrainee("Swadeep Paul (Barrackpore)", 98.5);\r
\r
        MultiBoundCertifier<CertifiedTrainee> certifier = new MultiBoundCertifier<>();\r
        certifier.generateCertificate(trainee);\r
\r
        System.out.println("\\n>>> MULTIPLE BOUNDS SYNTAX RULES:");\r
        System.out.println("  1. Bounds are joined with the ampersand '&' symbol: '<T extends ClassA & InterfaceB & InterfaceC>'.");\r
        System.out.println("  2. The type 'T' is guaranteed to possess methods from ClassA, InterfaceB, and InterfaceC simultaneously!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 4: Multiple Bounds Syntax\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE BOUNDS SYNTAX:\r
   - '<T extends ClassA & InterfaceB & InterfaceC>'.\r
   - Ampersand '&' connects bounds.\r
   - Enforces simultaneous inheritance of class and interfaces.\r
   - Allows invocation of methods from all listed bounds.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"What symbol is used in Java generic declarations to separate multiple bounds (e.g. class and multiple interfaces)?",shortAnswer:"The ampersand symbol '&' is used to join multiple bounds in Java generics: '<T extends SuperClass & InterfaceA & InterfaceB>'. Using commas (',') would declare a separate type parameter, which is a syntax error in a multiple-bound context.",explanation:"Enforces multi-faceted contracts on generic type parameters.",hint:"Ampersand '&' joins multiple bounds (e.g. '<T extends A & B>').",level:"Beginner",codeExample:"public <T extends Number & Comparable<T>> void process(T val) { ... }"}];function B(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Multiple Bounds"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Multiple Bounds Syntax: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"<T extends ClassA & InterfaceB & InterfaceC>"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct multi-faceted type contracts: chaining superclasses and multiple interface bounds using ampersand (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"&"}),") separators."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"MultipleBoundsSyntaxDemo.java",highlightLines:[7,10,36,37,38,48,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Multiple Bounds FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 006_003 Topic 4: Multiple Bounds Syntax",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic4_multiple_bounds_syntax_note.txt"})}),e.jsx(s,{note:"If your generic method needs an object that is both a Number AND Comparable (like Integer or Double), use an ampersand: '<T extends Number & Comparable<T>>'! This lets you do math AND compare! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"}));export{I as T,w as a,D as b,C as c,M as d};
