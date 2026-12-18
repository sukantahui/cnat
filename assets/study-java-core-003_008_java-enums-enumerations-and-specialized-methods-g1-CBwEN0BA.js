import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 5: Using Enums in Modern Switch Statements & Switch Expressions (Java 14+)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class EnumSwitchExpressionsDemo {\r
\r
    public enum DeliveryStatus {\r
        ORDER_PLACED,\r
        PACKED,\r
        OUT_FOR_DELIVERY,\r
        DELIVERED,\r
        CANCELLED\r
    }\r
\r
    // Modern Java 14+ Arrow Switch Expression:\r
    public static String getStatusBadge(DeliveryStatus status) {\r
        return switch (status) {\r
            case ORDER_PLACED    -> "Order Received at Barrackpore Warehouse";\r
            case PACKED          -> "Package Sealed & Invoiced";\r
            case OUT_FOR_DELIVERY-> "Courier Agent Dispatched (Naihati Route)";\r
            case DELIVERED       -> "Successfully Handed to Customer";\r
            case CANCELLED       -> "Order Terminated & Refund Issued";\r
            // NOTE: No 'default' branch needed if ALL enum cases are exhaustively covered!\r
        };\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ENUMS IN MODERN SWITCH EXPRESSIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Tracking Order Lifecycle via Exhaustive Switch Expression:");\r
        System.out.println("  Status 1: " + getStatusBadge(DeliveryStatus.ORDER_PLACED));\r
        System.out.println("  Status 2: " + getStatusBadge(DeliveryStatus.OUT_FOR_DELIVERY));\r
        System.out.println("  Status 3: " + getStatusBadge(DeliveryStatus.DELIVERED));\r
\r
        System.out.println("\\n>>> COMPILE-TIME EXHAUSTIVENESS:");\r
        System.out.println("  If you add a new constant 'RETURNED' to DeliveryStatus tomorrow,");\r
        System.out.println("  the Java compiler will automatically fail with a compile error until you handle it in your switch!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 5: Enums in Modern Switch Expressions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SWITCH EXPRESSION RULES:\r
   - Modern arrow syntax: 'case ACTIVE → "Active"'.\r
   - Exhaustiveness: If all constants are covered, no 'default' is needed.\r
   - Adding new constants triggers compile-time warnings for missing cases.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why are Enums exceptionally powerful when paired with modern Java Switch Expressions (Java 14+)?",shortAnswer:"Because switch expressions over Enums provide 'Compile-Time Exhaustiveness Checking'. If all enum constants are covered, no 'default' branch is required. If a new constant is added to the enum later, the compiler immediately flags every switch expression in the codebase that forgot to handle it.",explanation:"Eliminates subtle runtime missing-branch bugs across large codebases.",hint:"Provides compile-time exhaustiveness checking without requiring a default branch.",level:"Intermediate",codeExample:'String text = switch (status) { case ACTIVE → "On"; case INACTIVE → "Off"; };'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Switch"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Using Enums in Modern Switch Statements & Expressions (Java 14+)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Write elegant pattern matching: leveraging arrow switch expressions, compiler exhaustiveness verification, and eliminating boilerplate break statements."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"EnumSwitchExpressionsDemo.java",highlightLines:[7,16,17,18,19,20,21,22,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Enum Switch FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 003_008 Topic 5: Enums in Switch Expressions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic5_enum_switch_note.txt"})}),e.jsx(s,{note:"With modern arrow switch expressions, you don't even need a 'default:' case if you handle all enum constants! The compiler will alert you the second you add a new constant! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 6: Custom Fields, Properties & Constructors in Enums (HttpStatus, ErrorCode)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class CustomEnumPropertiesDemo {\r
\r
    // Advanced Enum with Custom Fields, Constructor & Getter Methods:\r
    public enum HttpResponseCode {\r
        OK(200, "Success"),\r
        CREATED(201, "Resource Created"),\r
        BAD_REQUEST(400, "Invalid Client Payload"),\r
        UNAUTHORIZED(401, "Authentication Required"),\r
        NOT_FOUND(404, "Requested Entity Missing"),\r
        INTERNAL_SERVER_ERROR(500, "Server Backend Crash");\r
\r
        // Immutable instance properties:\r
        private final int statusCode;\r
        private final String description;\r
\r
        // Enum constructor (Implicitly PRIVATE):\r
        HttpResponseCode(int code, String desc) {\r
            this.statusCode = code;\r
            this.description = desc;\r
        }\r
\r
        public int getStatusCode() { return statusCode; }\r
        public String getDescription() { return description; }\r
\r
        public boolean isSuccess() {\r
            return statusCode >= 200 && statusCode < 300;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: CUSTOM FIELDS & CONSTRUCTORS IN ENUMS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HttpResponseCode response = HttpResponseCode.NOT_FOUND;\r
\r
        System.out.println(">>> 1. Inspecting Custom Enum Attributes:");\r
        System.out.println("  Enum Constant Name : " + response.name());\r
        System.out.println("  HTTP Status Code   : " + response.getStatusCode());\r
        System.out.println("  Description        : " + response.getDescription());\r
        System.out.println("  Is Success Status? : " + response.isSuccess());\r
\r
        System.out.println("\\n>>> 2. Full HTTP Catalog Inspection:");\r
        for (HttpResponseCode code : HttpResponseCode.values()) {\r
            System.out.printf("  [%d] %-22s -> %s (Success? %s)%n",\r
                    code.getStatusCode(), code.name(), code.getDescription(), code.isSuccess());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 6: Custom Enum Properties\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CUSTOM FIELDS & CONSTRUCTORS:\r
   - Constants listed first with constructor arguments: 'OK(200, "Success");'.\r
   - Fields should be 'private final' for immutability.\r
   - Semicolon ';' is mandatory after the last constant if members follow.\r
   - Constructor is implicitly private.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How do you attach custom properties (like integer codes or description strings) to Java enum constants?",shortAnswer:`Declare final instance variables in the enum, define a private constructor accepting those parameters, and supply the arguments in parentheses right next to each constant declaration (e.g. 'OK(200, "Success")'). Add public getter methods to expose the values.`,explanation:"Constants must be listed FIRST before any fields, constructors, or methods.",hint:"Declare instance fields, add private constructor, and pass parameters to constants.",level:"Beginner",codeExample:"public enum Code { SUCCESS(0), ERROR(1); private final int c; Code(int c){this.c=c;} }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Rich Enums"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Adding Custom Fields, Properties & Constructors to Enums (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HttpStatus"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ErrorCode"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build rich object-oriented domain models: enriching enum constants with status codes, localized descriptions, and custom utility helper methods."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CustomEnumPropertiesDemo.java",highlightLines:[7,10,11,12,13,14,15,19,20,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom Enum Properties FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 003_008 Topic 6: Custom Enum Properties",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic6_custom_enum_properties_note.txt"})}),e.jsx(s,{note:"In Java, enums are full-featured classes! You can add fields, constructors, getters, and business logic! Always make fields 'private final' so your enums remain completely immutable! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 7: Why Enum Constructors Are Strictly Private by Default (Singleton Integrity)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class EnumPrivateConstructorIntegrityDemo {\r
\r
    public enum ServerEnvironment {\r
        LOCAL("http://localhost:8080"),\r
        STAGING("https://staging.coderaccotax.com"),\r
        PRODUCTION("https://api.coderaccotax.com");\r
\r
        private final String baseUrl;\r
\r
        // Enum constructors are ALWAYS implicitly private.\r
        // Explicit 'public' or 'protected' modifiers cause a COMPILE ERROR!\r
        private ServerEnvironment(String baseUrl) {\r
            this.baseUrl = baseUrl;\r
        }\r
\r
        public String getBaseUrl() { return baseUrl; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ENUM PRIVATE CONSTRUCTOR INTEGRITY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Why are Enum Constructors strictly PRIVATE?");\r
        System.out.println("  - To guarantee that NO new instances can ever be created outside the declared constants.");\r
        System.out.println("  - The JVM instantiates the constants exactly once during class loading.");\r
        System.out.println("  - Writing 'new ServerEnvironment("...")' is strictly forbidden by the compiler!");\r
\r
        System.out.println("\\n>>> 2. Active Environment Configurations:");\r
        for (ServerEnvironment env : ServerEnvironment.values()) {\r
            System.out.printf("  Environment: %-12s | Base URL: %s%n", env.name(), env.getBaseUrl());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 7: Enum Private Constructor Integrity\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSTRUCTOR INTEGRITY:\r
   - Always implicitly private.\r
   - 'public' or 'protected' causes a compiler error.\r
   - Instantiation via 'new' is completely prohibited.\r
   - Guarantees finite closed set of constants.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does the Java language strictly forbid 'public' or 'protected' constructors in Enums?",shortAnswer:"To protect the finite set guarantee and singleton integrity of enum constants. If public constructors were permitted, external client code could invoke 'new MyEnum()' and create rogue instances at runtime, destroying compile-time type safety and reference equality guarantees.",explanation:"Even if you omit the access modifier, enum constructors are always package-private/private.",hint:"Prevents external code from creating new instances, preserving singleton integrity.",level:"Intermediate",codeExample:"// public MyEnum() {} // COMPILE ERROR: Modifier public not allowed here"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Constructor Security"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Enum Constructors Are Strictly Private by Default"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand JVM instance control: discovering why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"new MyEnum()"})," is illegal and how private constructors guarantee immutable singleton integrity."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"EnumPrivateConstructorIntegrityDemo.java",highlightLines:[7,10,11,12,17,18,19,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Private Constructor FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 003_008 Topic 7: Enum Private Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic7_enum_private_constructor_note.txt"})}),e.jsx(s,{note:"If you try to write 'public MyEnum()', the Java compiler will shout at you! Enums represent a closed set of instances instantiated strictly once by the JVM! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 8: Constant-Specific Method Implementations: Polymorphic Behavior in Enums\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class ConstantSpecificMethodsDemo {\r
\r
    // Enum with an abstract method overridden by each constant individually:\r
    public enum ArithmeticOperation {\r
        PLUS("+") {\r
            @Override\r
            public double apply(double x, double y) { return x + y; }\r
        },\r
        MINUS("-") {\r
            @Override\r
            public double apply(double x, double y) { return x - y; }\r
        },\r
        MULTIPLY("*") {\r
            @Override\r
            public double apply(double x, double y) { return x * y; }\r
        },\r
        DIVIDE("/") {\r
            @Override\r
            public double apply(double x, double y) {\r
                if (y == 0) throw new ArithmeticException("Division by zero!");\r
                return x / y;\r
            }\r
        };\r
\r
        private final String symbol;\r
        ArithmeticOperation(String symbol) { this.symbol = symbol; }\r
\r
        public String getSymbol() { return symbol; }\r
\r
        // Abstract method enforcing constant-specific polymorphic behavior:\r
        public abstract double apply(double x, double y);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CONSTANT-SPECIFIC METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double a = 50.0;\r
        double b = 10.0;\r
\r
        System.out.println(">>> Executing Constant-Specific Polymorphic Arithmetic:");\r
        for (ArithmeticOperation op : ArithmeticOperation.values()) {\r
            double result = op.apply(a, b);\r
            System.out.printf("  %.1f %s %.1f = %.1f%n", a, op.getSymbol(), b, result);\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 8: Constant-Specific Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. POLYMORPHIC ENUM METHODS:\r
   - Declare 'public abstract double apply(double x, double y);' in enum.\r
   - Each constant overrides the method in its own anonymous subclass body.\r
   - Eliminates fragile switch statements.\r
   - Enforced at compile time for every new constant.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"What is a 'Constant-Specific Method Implementation' in Java Enums and what problem does it solve?",shortAnswer:"It allows defining an abstract method in the enum and overriding it individually inside each enum constant's body. This eliminates bulky switch/if-else chains inside enum methods and guarantees compile-time enforcement that every new constant provides its own implementation.",explanation:"Featured prominently in Effective Java Item 34 as the clean way to attach polymorphic behavior to enums.",hint:"Declaring an abstract method in the enum and providing distinct implementations per constant.",level:"Intermediate",codeExample:"PLUS { public double apply(double a, double b) { return a + b; } }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Polymorphic Enums"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Constant-Specific Method Implementations: Polymorphic Behavior in Enums"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Eliminate brittle switch statements: defining abstract methods on enums and letting each constant provide its own specialized calculation logic."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ConstantSpecificMethodsDemo.java",highlightLines:[7,10,11,12,14,15,17,18,20,21,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Polymorphic Enums FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 003_008 Topic 8: Constant-Specific Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic8_constant_specific_methods_note.txt"})}),e.jsx(s,{note:"Notice how clean Constant-Specific Methods are! Instead of a 20-line switch statement with possible forgotten cases, each constant carries its own behavior right next to its name! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 003_008: Java Enums & Specialized Methods\r
 * Topic 9: Building Finite State Machines (FSM) with Enums (OrderState Transition Engine)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.enums;\r
\r
public class EnumStateMachineTransitionDemo {\r
\r
    // Finite State Machine modeling Course Enrollment LifeCycle:\r
    public enum EnrollmentState {\r
        ENQUIRY {\r
            @Override\r
            public EnrollmentState nextState() { return ADMITTED; }\r
        },\r
        ADMITTED {\r
            @Override\r
            public EnrollmentState nextState() { return IN_PROGRESS; }\r
        },\r
        IN_PROGRESS {\r
            @Override\r
            public EnrollmentState nextState() { return CERTIFIED; }\r
        },\r
        CERTIFIED {\r
            @Override\r
            public EnrollmentState nextState() {\r
                System.out.println("  [TERMINAL] Student is already CERTIFIED! No further transition.");\r
                return this;\r
            }\r
        };\r
\r
        // Transition method:\r
        public abstract EnrollmentState nextState();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ENUM FINITE STATE MACHINE (FSM) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Simulating Trainee Journey (Swadeep Paul - Barrackpore Hub):");\r
\r
        EnrollmentState state = EnrollmentState.ENQUIRY;\r
        System.out.println("  Initial Stage : " + state);\r
\r
        state = state.nextState();\r
        System.out.println("  Step 1 Transition: " + state);\r
\r
        state = state.nextState();\r
        System.out.println("  Step 2 Transition: " + state);\r
\r
        state = state.nextState();\r
        System.out.println("  Step 3 Transition: " + state);\r
\r
        // Attempting transition past terminal state:\r
        state = state.nextState();\r
        System.out.println("  Terminal Check   : " + state);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_008: Java Enums & Specialized Methods\r
Topic 9: Enum Finite State Machines\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FSM WITH ENUMS:\r
   - States represented as enum constants.\r
   - Transition rules encapsulated inside 'nextState()' method.\r
   - Terminal states return 'this'.\r
   - Eliminates invalid runtime state jumps.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why are Java Enums uniquely suited for implementing Finite State Machines (FSM)?",shortAnswer:"Because enums represent a closed, finite set of discrete states where transitions can be modeled cleanly as constant-specific method overrides (e.g. 'state = state.nextState()'). This prevents invalid state transitions at compile time without bulky state classes.",explanation:"Widely used for order management (PLACED → PAID → SHIPPED) and payment gateways.",hint:"Enums model discrete states and enforce valid transitions via polymorphic methods.",level:"Intermediate",codeExample:"OrderState current = OrderState.CREATED; current = current.nextState();"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_008 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"State Machine Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Building Finite State Machines (FSM) with Enums: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"PENDING"})," → ",e.jsx("code",{className:"text-sky-400 font-mono",children:"PAID"})," → ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"DELIVERED"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Architect robust business workflow engines: modeling order lifecycles and student admission workflows with type-safe state transitions using polymorphic enum methods."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"EnumStateMachineTransitionDemo.java",highlightLines:[7,10,11,12,14,15,17,18,20,21,28,38,41,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"State Machine FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 003_008 Topic 9: Enum State Machines",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_008_topic9_enum_state_machine_note.txt"})}),e.jsx(s,{note:"Enums make the best state machines! In our AccoTax invoice processing system, an invoice transitions from DRAFT → SUBMITTED → APPROVED → PAID cleanly with zero chances of illegal status skipping! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{R as T,A as a,j as b,O as c,M as d};
