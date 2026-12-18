import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 0: What are Design Patterns - Architecture Blueprints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class WhatAreDesignPatternsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT ARE DESIGN PATTERNS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. DEFINITION OF A DESIGN PATTERN:");\r
        System.out.println("  - A formalized best practice / reusable solution to a commonly occurring problem in software design.");\r
        System.out.println("  - Published in 1994 by the 'Gang of Four' (Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides).\\n");\r
\r
        System.out.println(">>> 2. CORE ELEMENTS OF A PATTERN:");\r
        System.out.println("  - Pattern Name : Creates a shared architectural vocabulary among engineers (e.g. 'Use an Observer here').");\r
        System.out.println("  - Problem      : Describes when to apply the pattern.");\r
        System.out.println("  - Solution     : Describes elements, relationships, responsibilities, and collaborations.");\r
        System.out.println("  - Consequences : The trade-offs and results of applying the pattern.\\n");\r
\r
        System.out.println(">>> 3. KEY ARCHITECTURAL PRINCIPLES EMBODIED:");\r
        System.out.println("  - Program to an interface, not an implementation.");\r
        System.out.println("  - Favor object composition over class inheritance.");\r
        System.out.println("  - Encapsulate what varies.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 0: What are Design Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT DESIGN PATTERNS ARE:\r
   - Established architectural solutions to recurring software engineering problems.\r
   - They provide a shared technical vocabulary among senior engineers.\r
\r
2. WHAT THEY ARE NOT:\r
   - They are NOT concrete code libraries or frameworks.\r
   - They should not be forced into simple code (avoid Premature Patternization!).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Who are the 'Gang of Four' (GoF) and what is their contribution to software engineering?",shortAnswer:"Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, who authored the seminal 1994 book 'Design Patterns: Elements of Reusable Object-Oriented Software', cataloging 23 classic design patterns.",explanation:"The foundational catalog of object-oriented design patterns.",hint:"Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (1994).",level:"Beginner",codeExample:"GoF Catalog: 23 Classic Design Patterns across 3 categories."},{question:"What are the two fundamental design principles emphasized throughout the GoF design patterns?",shortAnswer:"1. 'Program to an interface, not an implementation', and 2. 'Favor object composition over class inheritance'.",explanation:"Core tenets of flexible and maintainable object-oriented architectures.",hint:"Interface over implementation; composition over inheritance.",level:"Beginner",codeExample:"1. Program to interface. 2. Favor composition over inheritance."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What are Design Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Architecture Blueprints"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Battle-tested software architecture: understanding how the Gang of Four (GoF) formalized reusable solutions to recurring object-oriented design problems."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"WhatAreDesignPatternsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 012_001 Topic 0: What are Design Patterns",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic0_what_are_design_patterns_note.txt"})}),e.jsx(r,{note:"Welcome to Segment 12 — the Master Pro level! Design patterns are not copy-paste code; they are conceptual blueprints invented by senior architects to solve real-world problems like scalability, maintainability, and loose coupling! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 1: The 3 Categories of GoF Design Patterns\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class ThreeCategoriesGofPatternsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 3 GOF DESIGN PATTERN FAMILIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CREATIONAL PATTERNS (Object Instantiation Mechanisms):");\r
        System.out.println("  - Focus: Abstracting the instantiation process to make systems independent of how objects are created.");\r
        System.out.println("  - Key Patterns: Singleton, Factory Method, Abstract Factory, Builder, Prototype.\\n");\r
\r
        System.out.println(">>> 2. STRUCTURAL PATTERNS (Class & Object Composition):");\r
        System.out.println("  - Focus: How classes and objects are composed to form larger, flexible structures.");\r
        System.out.println("  - Key Patterns: Adapter, Decorator, Facade, Proxy, Bridge, Composite, Flyweight.\\n");\r
\r
        System.out.println(">>> 3. BEHAVIORAL PATTERNS (Object Communication & Responsibility Assignment):");\r
        System.out.println("  - Focus: Algorithms and assignment of responsibilities between collaborating objects.");\r
        System.out.println("  - Key Patterns: Strategy, Observer, Command, Chain of Responsibility, Template Method, State, Iterator, Mediator, Memento, Visitor, Interpreter.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 1: 3 Categories of GoF Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE PILLARS:\r
   - Creational (5 patterns)  : Instantiation and object creation.\r
   - Structural (7 patterns)  : Composition and relationships between classes.\r
   - Behavioral (11 patterns) : Interaction, algorithms, and message passing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What is the primary distinguishing intent between Creational, Structural, and Behavioral patterns?",shortAnswer:"Creational patterns deal with object creation mechanisms; Structural patterns deal with class and object composition; Behavioral patterns deal with communication and responsibility assignment between objects.",explanation:"Clear taxonomy of object-oriented design concerns.",hint:"Creational = Object Creation; Structural = Composition; Behavioral = Communication/Algorithms.",level:"Beginner",codeExample:"Creational (Builder) vs Structural (Adapter) vs Behavioral (Strategy)."},{question:"How many total design patterns were published in the original GoF book across all three categories?",shortAnswer:"23 design patterns (5 Creational, 7 Structural, 11 Behavioral).",explanation:"The complete classical GoF catalog.",hint:"23 patterns (5 + 7 + 11).",level:"Beginner",codeExample:"Total: 23 GoF Design Patterns."}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 3 GoF Categories: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Creational, Structural & Behavioral"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Taxonomy of 23 patterns: categorizing patterns by intent into object creation, class composition, and object communication."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ThreeCategoriesGofPatternsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 012_001 Topic 1: 3 Categories of GoF Patterns",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic1_three_categories_gof_patterns_note.txt"})}),e.jsx(r,{note:"The 23 GoF patterns are divided into 3 simple families: Creational (HOW objects are born), Structural (HOW objects fit together), and Behavioral (HOW objects talk to each other)! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 2: Creational Patterns Deep Dive - Instantiation Abstractions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class CreationalPatternsDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CREATIONAL PATTERNS OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 CREATIONAL PATTERNS AT A GLANCE:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  PATTERN           INTENT & PRIMARY USE CASE");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  1. Singleton      Ensure a class has only ONE instance and provide a global access point.");\r
        System.out.println("  2. Factory Method Define an interface for creating an object, but let subclasses decide the class.");\r
        System.out.println("  3. Abstract Fact. Create families of related or dependent objects without specifying concrete classes.");\r
        System.out.println("  4. Builder        Separate construction of complex objects from their representation (fluent chaining).");\r
        System.out.println("  5. Prototype      Create new objects by cloning an existing prototype instance.");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 2: Creational Patterns Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY CREATIONAL PATTERNS:\r
   - Decouples client code from concrete constructors.\r
   - Facilitates dependency injection, testability, and polymorphism.\r
\r
2. TOP 5 PATTERNS:\r
   - Singleton, Factory Method, Abstract Factory, Builder, Prototype.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"Why is hardcoding the 'new' keyword across application classes considered an anti-pattern in large enterprise systems?",shortAnswer:"Because it tightly couples client classes to concrete implementations, preventing runtime polymorphism, dependency injection, mocking in unit tests, and dynamic configuration swapping.",explanation:"Violates the Open-Closed Principle and Dependency Inversion Principle.",hint:"Couples code to concrete classes, making mocking and swapping impossible.",level:"Intermediate",codeExample:"Bad: Service s = new HeavyServiceImpl(); Good: Service s = factory.create();"},{question:"Which creational pattern is ideal for constructing complex immutable objects with 10+ optional parameters?",shortAnswer:"The Builder Pattern.",explanation:"Provides readable fluent method chaining and enforces immutability.",hint:"The Builder Pattern.",level:"Beginner",codeExample:'Student s = Student.builder().name("Swadeep").score(95.0).build();'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creational Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Instantiation Abstractions"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:'Decoupling object birth: analyzing why hardcoding "new MyClass()" creates rigid coupling and how creational patterns introduce flexibility.'})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"CreationalPatternsDeepDiveDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 012_001 Topic 2: Creational Patterns Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic2_creational_patterns_deep_dive_note.txt"})}),e.jsx(r,{note:"Whenever you write new SomeClass() directly in your code, you tightly couple your class to that concrete implementation! Creational patterns inject flexibility so you can swap implementations dynamically! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 3: The Singleton Pattern - Thread-Safe, Bill Pugh & Enum\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class SingletonPatternVariationsDemo {\r
\r
    // 1. BILL PUGH SINGLETON (Lazy, Thread-Safe, Zero Synchronization Overhead!):\r
    public static class BillPughSingleton {\r
        private BillPughSingleton() {\r
            System.out.println("   [BILL PUGH]: Initialized single instance on demand!");\r
        }\r
\r
        // Inner static class is NOT loaded until getInstance() is invoked:\r
        private static class InstanceHolder {\r
            private static final BillPughSingleton INSTANCE = new BillPughSingleton();\r
        }\r
\r
        public static BillPughSingleton getInstance() {\r
            return InstanceHolder.INSTANCE;\r
        }\r
    }\r
\r
    // 2. ENUM SINGLETON (Joshua Bloch - Effective Java Item 3: 100% Reflection & Serialization Safe!):\r
    public enum EnumSingleton {\r
        INSTANCE;\r
\r
        public void performAcademyTask(String task) {\r
            System.out.println("   [ENUM SINGLETON]: Executing " + task + " across Barrackpore Hub.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: SINGLETON PATTERN VARIATIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. TESTING BILL PUGH SINGLETON:");\r
        BillPughSingleton s1 = BillPughSingleton.getInstance();\r
        BillPughSingleton s2 = BillPughSingleton.getInstance();\r
        System.out.println("  - Same instance? " + (s1 == s2)); // true!\r
\r
        System.out.println("\\n>>> 2. TESTING ENUM SINGLETON:");\r
        EnumSingleton.INSTANCE.performAcademyTask("Fee Audit");\r
        System.out.println("  - Enum singletons are immune to Reflection instantiation and Serialization duplicate bugs!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 3: Singleton Pattern Variations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TOP SINGLETON APPROACHES:\r
   - Bill Pugh Holder Idiom : Uses JVM ClassLoader guarantees for lazy, lock-free thread safety.\r
   - Enum Singleton         : Recommended by Joshua Bloch; immune to reflection and serialization hacks.\r
\r
2. DOUBLE-CHECKED LOCKING PITFALL:\r
   - Must mark the instance field 'private static volatile Singleton instance;' to prevent instruction reordering bugs!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Why is an Enum Singleton considered the most robust Singleton implementation in Java according to Joshua Bloch?",shortAnswer:"Because the JVM inherently guarantees that enum constants are instantiated only once, is automatically thread-safe, and provides built-in protection against both Reflection attacks (Constructor.newInstance() throws IllegalArgumentException) and Serialization duplication bugs.",explanation:"Item 3 in Effective Java by Joshua Bloch.",hint:"Immune to Reflection instantiation attacks and Serialization duplication.",level:"Intermediate",codeExample:"public enum AcademyConfig { INSTANCE; }"},{question:"Why does the Bill Pugh Singleton idiom provide lazy loading without needing synchronized methods?",shortAnswer:"Because the inner static helper class (InstanceHolder) is not loaded into memory by the JVM ClassLoader until the getInstance() method is explicitly called, and the JVM's class initialization phase (<clinit>) is inherently thread-safe.",explanation:"Leverages JVM ClassLoader initialization guarantees.",hint:"The inner static class is loaded only when getInstance() is called.",level:"Advanced",codeExample:"private static class Holder { static final Singleton INSTANCE = new Singleton(); }"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Singleton Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread-Safe, Bill Pugh & Enum"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Guaranteed single instances: mastering double-checked locking, the Bill Pugh inner-static-helper idiom, and Joshua Bloch's Enum Singleton."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"SingletonPatternVariationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 012_001 Topic 3: Singleton Pattern Variations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic3_singleton_pattern_variations_note.txt"})}),e.jsx(r,{note:"The Singleton pattern seems simple, but getting it 100% thread-safe without synchronization performance penalties is an interview classic! The Bill Pugh holder idiom and Enum singletons are the industry gold standards! — Sukanta Hui"})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 4: Factory Method Pattern - Polymorphic Object Creation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class FactoryMethodPatternDemo {\r
\r
    // 1. Product Interface:\r
    public interface NotificationService {\r
        void send(String recipient, String message);\r
    }\r
\r
    // Concrete Products:\r
    public static class EmailNotification implements NotificationService {\r
        @Override\r
        public void send(String r, String msg) {\r
            System.out.println("   [EMAIL -> " + r + "]: " + msg);\r
        }\r
    }\r
\r
    public static class SmsNotification implements NotificationService {\r
        @Override\r
        public void send(String r, String msg) {\r
            System.out.println("   [SMS -> " + r + "]: " + msg);\r
        }\r
    }\r
\r
    // 2. Creator (Factory Method):\r
    public static abstract class NotificationFactory {\r
        // The Factory Method:\r
        public abstract NotificationService createNotification();\r
\r
        // Template operation using the product:\r
        public void sendBroadcast(String recipient, String msg) {\r
            NotificationService service = createNotification();\r
            service.send(recipient, msg);\r
        }\r
    }\r
\r
    // Concrete Creators:\r
    public static class EmailNotificationFactory extends NotificationFactory {\r
        @Override\r
        public NotificationService createNotification() {\r
            return new EmailNotification();\r
        }\r
    }\r
\r
    public static class SmsNotificationFactory extends NotificationFactory {\r
        @Override\r
        public NotificationService createNotification() {\r
            return new SmsNotification();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: FACTORY METHOD PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        NotificationFactory emailFactory = new EmailNotificationFactory();\r
        emailFactory.sendBroadcast("swadeep@coderaccotax.com", "Your Java Core Certificate is Ready!");\r
\r
        NotificationFactory smsFactory = new SmsNotificationFactory();\r
        smsFactory.sendBroadcast("+91-9830000000", "Class begins tomorrow at 10 AM at Barrackpore.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 4: Factory Method Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Define an interface for creating an object, but let subclasses decide which class to instantiate.\r
   - Lets a class defer instantiation to subclasses.\r
\r
2. REAL-WORLD EXAMPLES IN JDK:\r
   - 'Calendar.getInstance()'\r
   - 'ResourceBundle.getBundle()'\r
   - 'Charset.forName()'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"What problem does the Factory Method pattern solve?",shortAnswer:"It solves the problem of creating product objects without specifying their exact concrete classes in client code, deferring instantiation to specialized creator subclasses.",explanation:"Adheres to the Open-Closed and Single Responsibility principles.",hint:"Defers object instantiation to specialized creator subclasses.",level:"Beginner",codeExample:"public abstract Notification createNotification();"},{question:"How does Factory Method differ from a Simple Static Factory?",shortAnswer:"A Simple Static Factory uses a single static method with if/switch statements to instantiate classes, whereas the Factory Method pattern uses inheritance and polymorphism (abstract creator class with subclass overrides).",explanation:"Factory Method allows adding new products without modifying existing creator classes.",hint:"Factory Method uses subclass polymorphism rather than a static switch statement.",level:"Intermediate",codeExample:"Factory Method uses abstract creator class + subclass overrides."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Factory Method Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Polymorphic Object Creation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Delegating instantiation: defining an interface for creating objects while letting subclasses decide which concrete class to instantiate."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"FactoryMethodPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:N,title:"Module 012_001 Topic 4: Factory Method Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic4_factory_method_pattern_note.txt"})}),e.jsx(r,{note:"The Factory Method pattern lets you write notification engines that send SMS, Email, or WhatsApp messages without your main code caring how each message object is created! Subclasses handle the specific creation! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{C as T,w as a,I as b,F as c,D as d};
