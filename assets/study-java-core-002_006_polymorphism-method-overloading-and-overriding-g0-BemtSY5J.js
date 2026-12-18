import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 0: What is Polymorphism: "One Interface, Multiple Implementations"\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class PolymorphismFoundationsDemo {\r
\r
    // Common Interface / Base Contract\r
    public interface NotificationChannel {\r
        void sendAlert(String recipient, String message);\r
    }\r
\r
    // Implementation 1: SMS Channel\r
    public static class SmsAlertChannel implements NotificationChannel {\r
        public void sendAlert(String recipient, String message) {\r
            System.out.printf("  [SMS GATEWAY] Sending SMS to %s: "%s"\\n", recipient, message);\r
        }\r
    }\r
\r
    // Implementation 2: Email Channel\r
    public static class EmailAlertChannel implements NotificationChannel {\r
        public void sendAlert(String recipient, String message) {\r
            System.out.printf("  [EMAIL SERVER] Dispatching Email to %s: "%s"\\n", recipient, message);\r
        }\r
    }\r
\r
    // Implementation 3: WhatsApp Channel\r
    public static class WhatsAppAlertChannel implements NotificationChannel {\r
        public void sendAlert(String recipient, String message) {\r
            System.out.printf("  [WHATSAPP API] Delivering message to %s: "%s"\\n", recipient, message);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS POLYMORPHISM IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // ONE unified array of interface references, MULTIPLE dynamic implementations:\r
        NotificationChannel[] channels = {\r
            new SmsAlertChannel(),\r
            new EmailAlertChannel(),\r
            new WhatsAppAlertChannel()\r
        };\r
\r
        String trainee = "Swadeep Paul (Barrackpore Hub)";\r
        String message = "Your Java Core project review is scheduled for 4 PM.";\r
\r
        System.out.println(">>> Broadcasting alert via polymorphic channel dispatch:");\r
        for (NotificationChannel channel : channels) {\r
            channel.sendAlert(trainee, message); // Polymorphic invocation!\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 0: What is Polymorphism\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE TWO TYPES OF POLYMORPHISM:\r
   - Compile-Time Polymorphism (Static Binding): Method Overloading.\r
   - Runtime Polymorphism (Dynamic Binding): Method Overriding & Dynamic Dispatch.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What does Polymorphism literally mean in Java?",shortAnswer:"Derived from Greek ('poly' = many, 'morph' = forms), polymorphism is the ability of a single interface, method, or reference variable to take on multiple concrete operational forms at runtime.",explanation:"It allows client code to interact with abstract base contracts while the JVM automatically executes specialized subclass logic.",hint:"'Many forms' - one unified interface with multiple concrete behaviors.",level:"Beginner",codeExample:"Shape s = new Circle(); s.draw();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Core OOP Pillar"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:'What is Polymorphism: "One Interface, Multiple Implementations"'}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover the crowning jewel of Object-Oriented Programming: decoupling abstract intent from concrete execution through Compile-Time Overloading and Runtime Overriding."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"PolymorphismFoundationsDemo.java",highlightLines:[12,17,24,31,42,51]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Polymorphism Foundations FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 002_006 Topic 0: What is Polymorphism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic0_polymorphism_note.txt"})}),e.jsx(a,{note:"Polymorphism lets your code say: 'Send alert!' and the system automatically decides whether to use SMS, Email, or WhatsApp depending on the object behind the scenes! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 1: Compile-Time Polymorphism (Static Binding / Early Binding): Method Overloading\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class CompileTimeOverloadingDemo {\r
\r
    public static class FeeCalculator {\r
        // Overloaded Method 1: Base course fee\r
        public double calculateFee(double baseFee) {\r
            return baseFee;\r
        }\r
\r
        // Overloaded Method 2: Base fee with percentage scholarship\r
        public double calculateFee(double baseFee, double scholarshipPercent) {\r
            return baseFee - (baseFee * (scholarshipPercent / 100.0));\r
        }\r
\r
        // Overloaded Method 3: Base fee with scholarship and special hub discount\r
        public double calculateFee(double baseFee, double scholarshipPercent, double hubDiscountFlat) {\r
            double discounted = baseFee - (baseFee * (scholarshipPercent / 100.0));\r
            return discounted - hubDiscountFlat;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: COMPILE-TIME POLYMORPHISM (OVERLOADING) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FeeCalculator calc = new FeeCalculator();\r
\r
        // 1. Resolved at COMPILE TIME via argument types:\r
        System.out.println("  1-Arg Call: ₹" + calc.calculateFee(12000.0));\r
        System.out.println("  2-Arg Call: ₹" + calc.calculateFee(12000.0, 25.0));\r
        System.out.println("  3-Arg Call: ₹" + calc.calculateFee(12000.0, 25.0, 1500.0));\r
\r
        System.out.println("\\n>>> Why it is called Compile-Time / Early Binding:");\r
        System.out.println("  - Javac determines the EXACT method descriptor to invoke during compilation.");\r
        System.out.println("  - Zero runtime lookup overhead!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 1: Compile-Time Polymorphism (Method Overloading)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD OVERLOADING MECHANICS:\r
   - Same method name in the same class.\r
   - Different parameter list (type, count, or order).\r
   - Return type alone CANNOT overload a method.\r
   - Bound at compile time (Static / Early Binding).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why is Method Overloading classified as Compile-Time Polymorphism (Static Binding)?",shortAnswer:"Because the compiler examines the arguments at compile time and binds the call directly to a specific method descriptor in the bytecode, requiring zero runtime dispatch lookup.",explanation:"Static binding means the method target is fixed before the program runs.",hint:"Target method is resolved by the compiler during code compilation.",level:"Beginner",codeExample:"// Bytecode: invokevirtual calculateFee:(DD)D"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Static Binding"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Compile-Time Polymorphism (Static / Early Binding): Method Overloading"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand how javac binds overloaded method calls at compile time, matching method descriptors against argument types with zero runtime overhead."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CompileTimeOverloadingDemo.java",highlightLines:[12,17,22,34,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Compile-Time Overloading FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_006 Topic 1: Compile-Time Overloading",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic1_overloading_note.txt"})}),e.jsx(a,{note:"With overloading, the compiler knows the exact method to call before your code even runs. It matches parameter types at compile time! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 2: Runtime Polymorphism (Dynamic Binding / Late Binding): Method Overriding\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class RuntimeOverridingDemo {\r
\r
    // Superclass\r
    public static class AcademicExam {\r
        public void conductAssessment() {\r
            System.out.println("  [BASE EXAM] Conducting standard pen-and-paper assessment.");\r
        }\r
    }\r
\r
    // Subclass 1: Online Exam\r
    public static class OnlineCodeLabExam extends AcademicExam {\r
        @Override\r
        public void conductAssessment() {\r
            System.out.println("  [CODE LAB EXAM] Launching browser sandbox with automated JUnit testing!");\r
        }\r
    }\r
\r
    // Subclass 2: Viva Interview\r
    public static class VivaVoceExam extends AcademicExam {\r
        @Override\r
        public void conductAssessment() {\r
            System.out.println("  [VIVA VOCE] Conducting 1-on-1 architecture interview with Sukanta Hui!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: RUNTIME POLYMORPHISM (OVERRIDING) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Superclass reference holding Subclass 1:\r
        AcademicExam exam1 = new OnlineCodeLabExam();\r
        // Superclass reference holding Subclass 2:\r
        AcademicExam exam2 = new VivaVoceExam();\r
\r
        System.out.println(">>> 1. Invoking conductAssessment() on exam1 (Resolved at Runtime):");\r
        exam1.conductAssessment(); // Dispatches to OnlineCodeLabExam!\r
\r
        System.out.println("\\n>>> 2. Invoking conductAssessment() on exam2 (Resolved at Runtime):");\r
        exam2.conductAssessment(); // Dispatches to VivaVoceExam!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 2: Runtime Polymorphism (Method Overriding)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RUNTIME POLYMORPHISM MECHANICS:\r
   - Occurs when a subclass overrides a parent method.\r
   - Superclass reference points to Subclass object ('Parent p = new Child()').\r
   - Method executed is determined at RUNTIME based on the Heap object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does Runtime Polymorphism (Dynamic Binding / Late Binding) work in Java?",shortAnswer:"When an overridden method is called through a superclass reference variable, the JVM resolves and invokes the method of the actual concrete object residing in Heap memory at runtime.",explanation:"Dynamic method dispatch uses the object's runtime virtual method table (vtable).",hint:"JVM resolves method execution at runtime based on the actual Heap object type.",level:"Beginner",codeExample:"Parent p = new Child(); p.show(); // Executes Child's show() at runtime"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Dynamic Binding"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Runtime Polymorphism (Dynamic / Late Binding): Method Overriding"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how JVM Dynamic Method Dispatch evaluates the living Heap object at runtime, executing specialized subclass implementations through parent reference interfaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"RuntimeOverridingDemo.java",highlightLines:[12,19,27,37,39,42,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Runtime Polymorphism FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 002_006 Topic 2: Runtime Polymorphism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic2_runtime_poly_note.txt"})}),e.jsx(a,{note:"Runtime polymorphism means the decision of which method runs is delayed until the exact moment of execution on the Heap. The object decides its own behavior! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 3: Rules of Method Overriding: Identical Method Signature\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class OverridingRulesSignatureDemo {\r
\r
    public static class ParentService {\r
        // Method to override\r
        public void processTransaction(int transactionId, double amount) {\r
            System.out.printf("  [PARENT] Base processing of TXN #%d: ₹%.2f\\n", transactionId, amount);\r
        }\r
    }\r
\r
    public static class ChildService extends ParentService {\r
        // 1. MUST have identical method name: 'processTransaction'\r
        // 2. MUST have identical parameter types in identical order: '(int, double)'\r
        @Override\r
        public void processTransaction(int transactionId, double amount) {\r
            System.out.printf("  [CHILD SPECIALIZED] Verified & encrypted processing of TXN #%d: ₹%.2f\\n",\r
                    transactionId, amount);\r
        }\r
\r
        // Overloaded, NOT Overridden (Different parameter types):\r
        public void processTransaction(String transactionCode) {\r
            System.out.println("  [OVERLOADED] Processed via String code: " + transactionCode);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: METHOD OVERRIDING SIGNATURE RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ParentService service = new ChildService();\r
        service.processTransaction(9901, 15000.0); // Dispatches overridden method!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 3: Rules of Method Overriding\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OVERRIDING SIGNATURE RULES:\r
   - Identical method name.\r
   - Identical parameter count, types, and sequence.\r
   - Return type must be identical or a subtype (Covariant Return).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What constitutes an identical method signature for method overriding in Java?",shortAnswer:"The method name and parameter list (parameter count, data types, and parameter ordering) must match exactly.",explanation:"If parameter types or count differ, the method is overloaded rather than overridden.",hint:"Exact match on method name and parameter types in identical order.",level:"Beginner",codeExample:"@Override void run(int a, String b) {}"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Signature Rules"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Rules of Method Overriding: Identical Method Signatures"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the exact compiler laws for overriding: matching parameter lists, method names, and distinguishing true overriding from accidental overloading."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"OverridingRulesSignatureDemo.java",highlightLines:[12,19,26,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Overriding Signature Rules FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 002_006 Topic 3: Overriding Signature Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic3_overriding_rules_note.txt"})}),e.jsx(a,{note:"If you change even one parameter type from int to long, you didn't override the method—you overloaded it! Always use @Override to let the compiler check for you. — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 4: The @Override Annotation: Compiler Verification & Safety\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class OverrideAnnotationSafetyDemo {\r
\r
    public static class DatabaseConnector {\r
        public void connectToCluster(String host, int port) {\r
            System.out.printf("  [PARENT] Connecting to %s:%d\\n", host, port);\r
        }\r
    }\r
\r
    public static class SecureSslConnector extends DatabaseConnector {\r
        // @Override FORCES the Java compiler to verify that this method matches a parent signature!\r
        // If you make a typo (e.g. 'connectToClustr'), javac flags an immediate COMPILE ERROR!\r
        @Override\r
        public void connectToCluster(String host, int port) {\r
            System.out.printf("  [CHILD SSL] Secure TLS 1.3 encrypted connection to %s:%d established!\\n", host, port);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: THE @Override ANNOTATION SAFETY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        DatabaseConnector connector = new SecureSslConnector();\r
        connector.connectToCluster("db.barrackpore.internal", 3306);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 4: The @Override Annotation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. @Override ANNOTATION POWERS:\r
   - Compile-Time Safety Guard: Compiler verifies matching parent method exists.\r
   - Prevents Silent Bug: Without @Override, a typo creates an unused overload.\r
   - Best Practice: Always annotate overridden methods with @Override.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What are the two primary benefits of using the '@Override' annotation in Java?",shortAnswer:"1. Compiler Safety: Catches typos and signature mismatches at compile time rather than silently creating an accidental overload. 2. Readability: Explicitly signals to team members that this method overrides a superclass contract.",explanation:"If the superclass method changes or has a typo, @Override generates an immediate compilation failure.",hint:"Catches signature typos at compile time and improves code readability.",level:"Beginner",codeExample:"@Override public void execute() {}"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Compiler Verification"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Override"})," Annotation: Compiler Verification & Safety"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"@Override"})," is an essential safety shield against silent signature bugs, typographical mismatches, and breaking library upgrades."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"OverrideAnnotationSafetyDemo.java",highlightLines:[12,19,20,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"@Override Annotation FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:O,title:"Module 002_006 Topic 4: @Override Annotation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic4_override_annotation_note.txt"})}),e.jsx(a,{note:"Never skip @Override! If the parent method changes its parameters in an update, @Override ensures your code fails loudly at compile time instead of failing quietly in production! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{M as T,N as a,I as b,P as c,w as d};
