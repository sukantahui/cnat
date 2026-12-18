import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 5: Abstract Factory Pattern - Product Families\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class AbstractFactoryPatternDemo {\r
\r
    // 1. Abstract Products:\r
    public interface Button { void render(); }\r
    public interface Checkbox { void render(); }\r
\r
    // Concrete Products - Windows Family:\r
    public static class WindowsButton implements Button {\r
        @Override public void render() { System.out.println("   [WIN UI]: Rendering Windows Fluent Button."); }\r
    }\r
    public static class WindowsCheckbox implements Checkbox {\r
        @Override public void render() { System.out.println("   [WIN UI]: Rendering Windows Checkbox."); }\r
    }\r
\r
    // Concrete Products - Mac Family:\r
    public static class MacButton implements Button {\r
        @Override public void render() { System.out.println("   [MAC UI]: Rendering macOS Aqua Button."); }\r
    }\r
    public static class MacCheckbox implements Checkbox {\r
        @Override public void render() { System.out.println("   [MAC UI]: Rendering macOS Checkbox."); }\r
    }\r
\r
    // 2. Abstract Factory Interface:\r
    public interface GUIFactory {\r
        Button createButton();\r
        Checkbox createCheckbox();\r
    }\r
\r
    // Concrete Factories:\r
    public static class WindowsFactory implements GUIFactory {\r
        @Override public Button createButton() { return new WindowsButton(); }\r
        @Override public Checkbox createCheckbox() { return new WindowsCheckbox(); }\r
    }\r
\r
    public static class MacFactory implements GUIFactory {\r
        @Override public Button createButton() { return new MacButton(); }\r
        @Override public Checkbox createCheckbox() { return new MacCheckbox(); }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ABSTRACT FACTORY PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        GUIFactory factory = new WindowsFactory();\r
        Button btn = factory.createButton();\r
        Checkbox chk = factory.createCheckbox();\r
\r
        btn.render();\r
        chk.render();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 5: Abstract Factory Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Provide an interface for creating families of related or dependent objects without specifying\r
     their concrete classes.\r
\r
2. FACTORY METHOD VS ABSTRACT FACTORY:\r
   - Factory Method   : Creates ONE product type using subclassing.\r
   - Abstract Factory : Creates FAMILIES of related products using object composition.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"How does the Abstract Factory pattern differ from the Factory Method pattern?",shortAnswer:"Factory Method produces a single product type via subclass inheritance, whereas Abstract Factory defines an interface for creating an entire family of multiple related or dependent product objects via composition.",explanation:"Single product creation vs product family creation.",hint:"Abstract Factory creates families of related objects; Factory Method creates a single product.",level:"Intermediate",codeExample:"GUIFactory creates Button AND Checkbox family."},{question:"What is an example of the Abstract Factory pattern in the standard Java runtime library?",shortAnswer:"javax.xml.parsers.DocumentBuilderFactory.newInstance() and javax.xml.transform.TransformerFactory.newInstance().",explanation:"Creates families of XML document parsing and transformation engines.",hint:"DocumentBuilderFactory and TransformerFactory.",level:"Intermediate",codeExample:"DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Abstract Factory Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Product Families"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Families of related objects: creating cross-platform UI components, database drivers, and multi-cloud infrastructure adapters without specifying concrete classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"AbstractFactoryPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"GoF Design Patterns FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 012_001 Topic 5: Abstract Factory Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic5_abstract_factory_pattern_note.txt"})}),e.jsx(a,{note:"The Abstract Factory pattern creates whole families of matching objects! If you need a Dark Theme, it produces Dark Buttons, Dark Scrollbars, and Dark Menus together so you never mix up Dark and Light styles! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 6: The Builder Pattern - Fluent Immutable Construction\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class BuilderPatternDemo {\r
\r
    public static class StudentProfile {\r
        // All fields immutable:\r
        private final int id;\r
        private final String name;\r
        private final String email;\r
        private final String center;\r
        private final double gpa;\r
        private final boolean scholarshipEligible;\r
\r
        private StudentProfile(Builder builder) {\r
            this.id = builder.id;\r
            this.name = builder.name;\r
            this.email = builder.email;\r
            this.center = builder.center;\r
            this.gpa = builder.gpa;\r
            this.scholarshipEligible = builder.scholarshipEligible;\r
        }\r
\r
        public static Builder builder() {\r
            return new Builder();\r
        }\r
\r
        public static class Builder {\r
            private int id;\r
            private String name;\r
            private String email;\r
            private String center = "Barrackpore"; // Default value\r
            private double gpa;\r
            private boolean scholarshipEligible;\r
\r
            public Builder id(int id) { this.id = id; return this; }\r
            public Builder name(String name) { this.name = name; return this; }\r
            public Builder email(String email) { this.email = email; return this; }\r
            public Builder center(String center) { this.center = center; return this; }\r
            public Builder gpa(double gpa) { this.gpa = gpa; return this; }\r
            public Builder scholarshipEligible(boolean eligible) { this.scholarshipEligible = eligible; return this; }\r
\r
            public StudentProfile build() {\r
                // Validation before creation:\r
                if (id <= 0 || name == null || name.isBlank()) {\r
                    throw new IllegalStateException("Student ID and Name are mandatory!");\r
                }\r
                return new StudentProfile(this);\r
            }\r
        }\r
\r
        @Override\r
        public String toString() {\r
            return "StudentProfile[id=" + id + ", name=" + name + ", center=" + center + ", gpa=" + gpa + "]";\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: BUILDER PATTERN FLUENT CONSTRUCTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentProfile profile = StudentProfile.builder()\r
            .id(101)\r
            .name("Swadeep Paul")\r
            .email("swadeep@coderaccotax.com")\r
            .center("Barrackpore")\r
            .gpa(3.95)\r
            .scholarshipEligible(true)\r
            .build();\r
\r
        System.out.println("Built Immutable Student Profile:\r
  " + profile);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 6: Builder Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IT SOLVES:\r
   - Telescoping constructor anti-pattern (constructors with 8+ parameters).\r
   - Java Bean mutation anti-pattern (using setters that break immutability).\r
\r
2. KEY ELEMENTS:\r
   - Private constructor on product class.\r
   - Static nested 'Builder' class with fluent chaining ('return this;').\r
   - 'build()' method that validates and calls private constructor.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the 'Telescoping Constructor' anti-pattern and how does the Builder pattern fix it?",shortAnswer:"The telescoping constructor anti-pattern occurs when a class provides numerous overloaded constructors with increasing parameter counts, making code unreadable and error-prone. The Builder pattern replaces this with fluent, self-describing method chaining and final validation in build().",explanation:"Effective Java Item 2 recommendation.",hint:"Eliminates constructors with numerous ambiguous parameters.",level:"Beginner",codeExample:'Student.builder().name("Tuhina").center("Naihati").build();'},{question:"Why does the Builder pattern support creating completely immutable domain objects?",shortAnswer:"Because all fields on the target class can be declared private and final without public setter methods, as the private constructor receives all validated state directly from the Builder instance.",explanation:"Enforces thread-safe, immutable domain models.",hint:"All target class fields remain private and final without setters.",level:"Intermediate",codeExample:"private final String name; // immutable field populated by Builder"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Builder Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Fluent Immutable Construction"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Telescoping constructor antidote: constructing complex immutable domain objects with step-by-step method chaining and mandatory validation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"BuilderPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"GoF Design Patterns FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 012_001 Topic 6: Builder Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic6_builder_pattern_note.txt"})}),e.jsx(a,{note:"The Builder pattern is everywhere in modern Java (Lombok @Builder, HttpRequest.newBuilder(), Stream.builder())! It eliminates ugly constructors with 10 parameters where you can accidentally swap arguments! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 7: The Prototype Pattern - Object Cloning & Deep Copies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class PrototypePatternDemo {\r
\r
    public interface Prototype<T> {\r
        T copy();\r
    }\r
\r
    public static class CourseTemplate implements Prototype<CourseTemplate> {\r
        private String courseCode;\r
        private String title;\r
        private double baseFee;\r
\r
        public CourseTemplate(String code, String title, double fee) {\r
            this.courseCode = code;\r
            this.title = title;\r
            this.baseFee = fee;\r
        }\r
\r
        // Copy constructor / Prototype copy method:\r
        @Override\r
        public CourseTemplate copy() {\r
            return new CourseTemplate(this.courseCode, this.title, this.baseFee);\r
        }\r
\r
        public void setBaseFee(double fee) { this.baseFee = fee; }\r
\r
        @Override\r
        public String toString() {\r
            return "CourseTemplate[" + courseCode + ": " + title + " @ ₹" + baseFee + "]";\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: PROTOTYPE DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Expensive prototype initialized once:\r
        CourseTemplate standardJava = new CourseTemplate("JAVA_2026", "Java Pro Masterclass", 5000.0);\r
        System.out.println("Master Prototype: " + standardJava);\r
\r
        // 2. Fast cloning for customized discounted batch:\r
        CourseTemplate barrackporeDiscounted = standardJava.copy();\r
        barrackporeDiscounted.setBaseFee(4000.0);\r
        System.out.println("Cloned Instance : " + barrackporeDiscounted);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 7: Prototype Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Specify the kinds of objects to create using a prototypical instance, and create new objects\r
     by copying this prototype.\r
\r
2. CLONING APPROACHES IN JAVA:\r
   - Copy Constructors (Recommended by Joshua Bloch).\r
   - Factory copy methods ('copy()' / 'clone()').\r
   - 'java.lang.Cloneable' (Flawed; bypasses constructors).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why does Joshua Bloch recommend Copy Constructors over java.lang.Cloneable for implementing the Prototype pattern?",shortAnswer:"Because Cloneable has a broken contract that bypasses constructors, doesn't work well with final fields, throws checked CloneNotSupportedException, and requires unsafe type casting, whereas copy constructors are clean, type-safe, and obey standard Java object creation rules.",explanation:"Item 13 in Effective Java.",hint:"Copy constructors are type-safe and do not bypass normal object construction.",level:"Intermediate",codeExample:"public Course(Course original) { this.title = original.title; }"},{question:"What is the difference between a Shallow Copy and a Deep Copy when cloning a Prototype?",shortAnswer:"A Shallow Copy duplicates the top-level object but shares references to inner nested objects. A Deep Copy recursively duplicates all referenced nested objects, creating completely independent object graphs.",explanation:"Crucial for preventing mutation side-effects across prototypes.",hint:"Shallow copy copies references; deep copy duplicates the entire object tree.",level:"Beginner",codeExample:"Deep copy duplicates nested collections and mutable references."}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Prototype Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Object Cloning & Deep Copies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Cloning existing instances: creating new objects by duplicating prototype instances using Cloneable, copy constructors, and serialization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"PrototypePatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"GoF Design Patterns FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 012_001 Topic 7: Prototype Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic7_prototype_pattern_note.txt"})}),e.jsx(a,{note:"The Prototype pattern is ideal when creating a new object from scratch is expensive (e.g. requires 100 database queries or XML parsing). Instead, keep one pre-loaded prototype in RAM and clone it whenever a new instance is needed! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 8: Structural Patterns Overview - Composition Abstractions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class StructuralPatternsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: STRUCTURAL PATTERNS OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 7 STRUCTURAL PATTERNS AT A GLANCE:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  PATTERN           INTENT & PRIMARY USE CASE");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  1. Adapter        Convert interface of a class into another interface clients expect.");\r
        System.out.println("  2. Decorator      Attach additional responsibilities dynamically without subclassing (Java I/O).");\r
        System.out.println("  3. Facade         Provide a unified simple interface to a set of complex subsystem interfaces.");\r
        System.out.println("  4. Proxy          Provide a surrogate or placeholder for another object to control access.");\r
        System.out.println("  5. Composite      Compose objects into tree structures to represent part-whole hierarchies.");\r
        System.out.println("  6. Bridge         Decouple an abstraction from its implementation so the two can vary independently.");\r
        System.out.println("  7. Flyweight      Use sharing to support large numbers of fine-grained objects efficiently.");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 8: Structural Patterns Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE STRUCTURAL PATTERNS:\r
   - Patterns concerned with how classes and objects are composed to form larger structures.\r
\r
2. CORE PRINCIPLE:\r
   - 'Favor composition over inheritance'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the primary benefit of using object composition over class inheritance in structural patterns?",shortAnswer:"Composition allows component behaviors to be dynamically swapped and configured at runtime, avoids fragile base class hierarchies, and adheres to the Single Responsibility Principle.",explanation:"Core structural pattern principle.",hint:"Dynamic runtime flexibility without fragile inheritance trees.",level:"Beginner",codeExample:"Composition (has-a) vs Inheritance (is-a)."},{question:"Which structural pattern is standard for wrapping 3rd-party legacy libraries to match your new application interfaces?",shortAnswer:"The Adapter Pattern.",explanation:"Translates one interface into another.",hint:"The Adapter Pattern.",level:"Beginner",codeExample:"PaymentAdapter implements ModernPaymentGateway { ... }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Structural Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Composition Abstractions"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Composing flexible architectures: understanding how structural patterns use object composition to connect classes and interfaces without rigid inheritance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"StructuralPatternsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"GoF Design Patterns FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 012_001 Topic 8: Structural Patterns Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic8_structural_patterns_overview_note.txt"})}),e.jsx(a,{note:"Structural patterns show you how to assemble classes like LEGO bricks! Instead of creating rigid 10-level inheritance hierarchies that break when anything changes, use composition to wrap, adapt, and decorate objects! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 9: The Adapter Pattern - Interface Translation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class AdapterPatternDemo {\r
\r
    // 1. Target Interface (What our modern application expects):\r
    public interface PaymentGateway {\r
        void processPayment(String customerId, double amountInRupees);\r
    }\r
\r
    // 2. Adaptee (Legacy 3rd-party library with incompatible method & currency):\r
    public static class LegacyPayPalApi {\r
        public void makeUsdPayment(String email, double amountInUsd) {\r
            System.out.println("   [LEGACY PAYPAL]: Processed $" + amountInUsd + " for " + email);\r
        }\r
    }\r
\r
    // 3. Adapter Class (Translates Target -> Adaptee):\r
    public static class PayPalPaymentAdapter implements PaymentGateway {\r
        private final LegacyPayPalApi legacyApi;\r
        private static final double USD_EXCHANGE_RATE = 86.5;\r
\r
        public PayPalPaymentAdapter(LegacyPayPalApi api) {\r
            this.legacyApi = api;\r
        }\r
\r
        @Override\r
        public void processPayment(String customerEmail, double amountInRupees) {\r
            // Translate INR to USD and forward call to legacy API:\r
            double amountInUsd = amountInRupees / USD_EXCHANGE_RATE;\r
            System.out.printf("   [ADAPTER]: Converting ₹%.2f to $%.2f%n", amountInRupees, amountInUsd);\r
            legacyApi.makeUsdPayment(customerEmail, amountInUsd);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ADAPTER DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        PaymentGateway gateway = new PayPalPaymentAdapter(new LegacyPayPalApi());\r
        gateway.processPayment("swadeep@coderaccotax.com", 4325.0);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 9: Adapter Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Convert the interface of a class into another interface clients expect.\r
   - Lets classes work together that couldn't otherwise because of incompatible interfaces.\r
\r
2. PARTICIPANTS:\r
   - Target   : Domain interface client calls.\r
   - Adaptee  : Incompatible legacy/external class.\r
   - Adapter  : Implements Target and delegates to Adaptee.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,P=[{question:"What are the two common implementation styles of the Adapter pattern in Java?",shortAnswer:"1. Object Adapter (uses object composition to wrap the adaptee instance - Recommended), and 2. Class Adapter (uses multiple inheritance/interfaces to inherit from both target and adaptee).",explanation:"Object Adapter is favored for loose coupling.",hint:"Object Adapter (composition) vs Class Adapter (inheritance).",level:"Intermediate",codeExample:"public class MyAdapter implements Target { private Adaptee adaptee; }"},{question:"What is an example of the Adapter pattern in the Java Collections framework?",shortAnswer:"java.util.Arrays.asList() (adapts an array to a List interface) and java.io.InputStreamReader (adapts an InputStream byte stream to a Reader character stream).",explanation:"Classic JDK adapter implementations.",hint:"Arrays.asList() and InputStreamReader.",level:"Beginner",codeExample:"Reader reader = new InputStreamReader(inputStream);"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Adapter Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Interface Translation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Connecting incompatible contracts: converting legacy 3rd-party APIs, external payment gateways, and data formats into clean domain interfaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"AdapterPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"GoF Design Patterns FAQs",questions:P})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 012_001 Topic 9: Adapter Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic9_adapter_pattern_note.txt"})}),e.jsx(a,{note:"The Adapter pattern is just like a travel power plug converter! If your Indian laptop plug cannot fit into an American wall socket, you use an adapter! In Java, an Adapter wraps an incompatible legacy class and presents the clean interface your modern code expects! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{k as T,N as a,E as b,I as c,B as d};
