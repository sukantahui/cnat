import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 5: Traditional Interface Methods: Implicitly 'public abstract'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class TraditionalInterfaceMethodsDemo {\r
\r
    public interface DatabaseOperations {\r
        // Both declarations are 100% equivalent in bytecode:\r
        void insertRecord(String table, String data);\r
        public abstract void deleteRecord(String table, int recordId);\r
    }\r
\r
    public static class MySQLDatabaseOps implements DatabaseOperations {\r
        @Override\r
        public void insertRecord(String table, String data) {\r
            System.out.printf("  [MYSQL INSERT] INSERT INTO %s VALUES ('%s')\\n", table, data);\r
        }\r
\r
        @Override\r
        public void deleteRecord(String table, int recordId) {\r
            System.out.printf("  [MYSQL DELETE] DELETE FROM %s WHERE id = %d\\n", table, recordId);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: TRADITIONAL INTERFACE METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        DatabaseOperations db = new MySQLDatabaseOps();\r
        db.insertRecord("trainees", "Swadeep Paul, Barrackpore");\r
        db.deleteRecord("trainees", 101);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 5: Traditional Interface Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TRADITIONAL INTERFACE METHODS:\r
   - Implicitly: 'public abstract'.\r
   - Cannot have a method body (must end in a semicolon ';').\r
   - Implementing classes must override with 'public' visibility.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What are the implicit modifiers applied to regular methods in an interface?",shortAnswer:"They are implicitly 'public' and 'abstract'.",explanation:"Even if declared simply as 'void run();', the compiler translates it to 'public abstract void run();'.",hint:"Implicitly public and abstract.",level:"Beginner",codeExample:"interface Worker { void work(); // public abstract void work(); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Method Contracts"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Interface Methods: Implicitly ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"public abstract"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why traditional interface methods are implicitly public abstract, and how the compiler verifies implementations in child classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"TraditionalInterfaceMethodsDemo.java",highlightLines:[12,13,17,22,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Traditional Interface Methods FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_008 Topic 5: Interface Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic5_interface_methods_note.txt"})}),e.jsx(r,{note:"Writing 'void run();' in an interface is identical to 'public abstract void run();'. Keep your code clean and let Java handle the defaults! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 6: Interface Extending Other Interfaces: Multi-Interface Inheritance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class MultiInterfaceExtendsDemo {\r
\r
    public interface ReadableStream {\r
        void read();\r
    }\r
\r
    public interface WritableStream {\r
        void write();\r
    }\r
\r
    // MULTI-INTERFACE INHERITANCE: An interface CAN extend MULTIPLE interfaces!\r
    public interface BidirectionalDuplexStream extends ReadableStream, WritableStream {\r
        void flush();\r
    }\r
\r
    public static class BarrackporeNetworkSocket implements BidirectionalDuplexStream {\r
        @Override\r
        public void read() {\r
            System.out.println("  [READ] Receiving TCP packets on Barrackpore socket...");\r
        }\r
\r
        @Override\r
        public void write() {\r
            System.out.println("  [WRITE] Transmitting encrypted response bytes...");\r
        }\r
\r
        @Override\r
        public void flush() {\r
            System.out.println("  [FLUSH] Socket buffers cleared.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: MULTI-INTERFACE EXTENSION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BidirectionalDuplexStream socket = new BarrackporeNetworkSocket();\r
        socket.read();\r
        socket.write();\r
        socket.flush();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 6: Multi-Interface Extension\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERFACE EXTENSION RULES:\r
   - 'class' extends 'class' (Single only).\r
   - 'class' implements 'interface' (Multiple allowed).\r
   - 'interface' extends 'interface' (Multiple allowed via comma-separated list).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Can an interface in Java extend more than one interface using the 'extends' keyword?",shortAnswer:"Yes! While classes can only extend ONE superclass, an interface can extend MULTIPLE interfaces simultaneously ('interface C extends A, B').",explanation:"This allows combining smaller interfaces into composite contracts.",hint:"Interfaces support multiple inheritance via 'interface C extends A, B'.",level:"Beginner",codeExample:"interface Duplex extends Readable, Writable {}"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Interface Taxonomies"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Interface Extending Other Interfaces: Multi-Interface Inheritance"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how interfaces use ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"extends"})," to combine multiple parent contracts into composite role definitions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MultiInterfaceExtendsDemo.java",highlightLines:[10,14,19,23,38,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Multi-Interface Extension FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_008 Topic 6: Multi-Interface Extension",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic6_multi_interface_note.txt"})}),e.jsx(r,{note:"Remember the keyword rule: Class extends Class, Class implements Interface, but Interface EXTENDS Interface (even multiple interfaces)! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 7: Java 8 Evolution: 'default' Methods in Interfaces (Backward Compatibility)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class DefaultMethodsEvolutionDemo {\r
\r
    public interface AcademyNotifier {\r
        // Traditional abstract method (Subclass MUST implement)\r
        void sendPushNotification(String user, String message);\r
\r
        // JAVA 8 DEFAULT METHOD: Provides default implementation body!\r
        // Subclasses get this automatically without breaking legacy implementations!\r
        default void logNotificationAudit(String user) {\r
            System.out.println("  [DEFAULT AUDIT] Notification logged for " + user + " in Barrackpore Hub audit db.");\r
        }\r
    }\r
\r
    public static class LegacySlackNotifier implements AcademyNotifier {\r
        @Override\r
        public void sendPushNotification(String user, String message) {\r
            System.out.printf("  [SLACK DISPATCH] To %s: "%s"\\n", user, message);\r
        }\r
        // Inherits logNotificationAudit() automatically without writing any code!\r
    }\r
\r
    public static class CustomEmailNotifier implements AcademyNotifier {\r
        @Override\r
        public void sendPushNotification(String user, String message) {\r
            System.out.printf("  [EMAIL DISPATCH] To %s: "%s"\\n", user, message);\r
        }\r
\r
        // Subclass CAN optionally override the default method:\r
        @Override\r
        public void logNotificationAudit(String user) {\r
            System.out.println("  [CUSTOM AUDIT] Encrypted audit log generated for " + user);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: JAVA 8 DEFAULT METHODS IN INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. LegacySlackNotifier using inherited default method:");\r
        AcademyNotifier n1 = new LegacySlackNotifier();\r
        n1.sendPushNotification("Swadeep", "Assignment Reviewed");\r
        n1.logNotificationAudit("Swadeep"); // Default executed!\r
\r
        System.out.println("\\n>>> 2. CustomEmailNotifier using overridden default method:");\r
        AcademyNotifier n2 = new CustomEmailNotifier();\r
        n2.sendPushNotification("Tuhina", "Certificate Ready");\r
        n2.logNotificationAudit("Tuhina"); // Overridden executed!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 7: Default Methods in Interfaces (Java 8)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'default' METHOD MECHANICS:\r
   - Syntax: 'default ReturnType name() { ... }'\r
   - Belongs to interface instances (invoked on object reference).\r
   - Can be optionally overridden by implementing classes.\r
   - Preserves backward compatibility across library upgrades.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why were 'default' methods introduced in interfaces in Java 8?",shortAnswer:"To enable backward compatibility by allowing API developers (such as the Java Collections Framework team) to add new methods to existing interfaces (like 'forEach()' and 'stream()' in Collection) without breaking existing third-party implementing classes.",explanation:"Implementing classes automatically inherit the default method without compilation errors.",hint:"Enables adding new methods to existing interfaces without breaking legacy implementations.",level:"Intermediate",codeExample:"interface List { default void sort() {} }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Java 8 Evolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 8 Evolution: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"default"})," Methods in Interfaces"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how Java 8 revolutionized interface design: providing default method implementations for backward compatibility without breaking existing classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"DefaultMethodsEvolutionDemo.java",highlightLines:[12,16,21,33,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Default Methods FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_008 Topic 7: Default Methods in Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic7_default_methods_note.txt"})}),e.jsx(r,{note:"Before Java 8, adding a new method to an interface broke every class that implemented it worldwide! Default methods solved this forever by letting interfaces provide a default fallback body. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 8: Resolving Multiple Inheritance Ambiguity with Default Methods (Diamond Conflict)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class DefaultMethodConflictResolutionDemo {\r
\r
    public interface InterfaceAlpha {\r
        default void logStatus() {\r
            System.out.println("  [ALPHA DEFAULT] Status logged via Strategy Alpha.");\r
        }\r
    }\r
\r
    public interface InterfaceBeta {\r
        default void logStatus() {\r
            System.out.println("  [BETA DEFAULT] Status logged via Strategy Beta.");\r
        }\r
    }\r
\r
    // Class implementing both interfaces where both have identical default methods:\r
    // If the class does NOT override 'logStatus()', javac throws a COMPILE ERROR:\r
    // "class CompositeLogger inherits unrelated defaults for logStatus() from types InterfaceAlpha and InterfaceBeta"\r
    public static class CompositeLogger implements InterfaceAlpha, InterfaceBeta {\r
\r
        // RESOLUTION SYNTAX: Child MUST override the method and can explicitly select\r
        // which interface default to call using 'InterfaceName.super.method()':\r
        @Override\r
        public void logStatus() {\r
            System.out.println("  [RESOLVED BY CHILD] Combining both interface logging mechanisms:");\r
            InterfaceAlpha.super.logStatus(); // Explicitly delegates to Alpha\r
            InterfaceBeta.super.logStatus();  // Explicitly delegates to Beta\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: DEFAULT METHOD DIAMOND CONFLICT RESOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CompositeLogger logger = new CompositeLogger();\r
        logger.logStatus();\r
\r
        System.out.println("\\n>>> Rules of Default Method Conflict Resolution:");\r
        System.out.println("  1. Classes win over interfaces (A class method overrides any interface default).");\r
        System.out.println("  2. Sub-interfaces win over parent interfaces (Most specific default wins).");\r
        System.out.println("  3. If 2 sibling interfaces conflict -> Implementing class MUST explicitly override!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 8: Default Method Diamond Conflict Resolution\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEFAULT CONFLICT RESOLUTION RULES:\r
   - Rule 1 (Classes Win): A method declared in a class/superclass always wins over interface defaults.\r
   - Rule 2 (Sub-interfaces Win): More specific sub-interface defaults win over parent interface defaults.\r
   - Rule 3 (Explicit Resolution): Sibling interface collision → Child MUST override and use 'Interface.super.method()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How do you resolve a compiler error when a class implements two interfaces that declare identical default method signatures?",shortAnswer:"The implementing class MUST explicitly override the conflicting method. Inside the override body, it can delegate to a specific interface using 'InterfaceName.super.methodName()'.",explanation:"This forces unambiguous developer choice, solving the Diamond Problem with default methods.",hint:"Override the method and call 'InterfaceName.super.methodName()'.",level:"Intermediate",codeExample:"@Override public void log() { InterfaceA.super.log(); }"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Conflict Resolution"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Resolving Multiple Inheritance Ambiguity with Default Methods"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how Java resolves default method collisions: the 3 Diamond rules and the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"InterfaceName.super.method()"})," delegation syntax."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"DefaultMethodConflictResolutionDemo.java",highlightLines:[11,17,24,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Default Method Conflict FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 002_008 Topic 8: Default Method Diamond Resolution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic8_conflict_resolution_note.txt"})}),e.jsx(r,{note:"If two interfaces have the exact same default method, you must override it in the child class! You can call InterfaceA.super.method() or InterfaceB.super.method() to tell Java exactly who to follow. — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 9: Java 8 Evolution: 'static' Methods in Interfaces\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class StaticMethodsInInterfacesDemo {\r
\r
    public interface FeeValidator {\r
        // Static Utility Method inside Interface (Java 8+)\r
        // Provides cohesive utility logic directly on the Interface namespace!\r
        static boolean isValidAdmissionFee(double amount) {\r
            return amount >= 5000.0 && amount <= 100000.0;\r
        }\r
\r
        static String formatFeeInINR(double amount) {\r
            return String.format("₹%,.2f", amount);\r
        }\r
    }\r
\r
    public static class FeePaymentProcessor implements FeeValidator {\r
        // Note: Static interface methods are NOT inherited by implementing classes!\r
        // You CANNOT call 'FeePaymentProcessor.isValidAdmissionFee()' or 'processorInstance.isValidAdmissionFee()'\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: STATIC METHODS IN INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double testFee = 15000.0;\r
\r
        // INVOCATION RULE: MUST be invoked ONLY using InterfaceName.staticMethodName()\r
        boolean valid = FeeValidator.isValidAdmissionFee(testFee);\r
        String formatted = FeeValidator.formatFeeInINR(testFee);\r
\r
        System.out.printf("  Fee: %s | Is Valid Admission Fee? %s\\n", formatted, valid);\r
\r
        System.out.println("\\n>>> Key Static Interface Method Rule:");\r
        System.out.println("  - Static interface methods are NOT part of the implementing class API.");\r
        System.out.println("  - They belong STRICTLY to the Interface itself (Cannot be overridden/hidden).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 9: Static Methods in Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC INTERFACE METHODS:\r
   - Declared with 'static' modifier + method body.\r
   - Invocation: Strictly 'InterfaceName.staticMethod()'.\r
   - NOT inherited by implementing classes or instances.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"How are 'static' methods in an interface invoked in Java, and are they inherited by implementing classes?",shortAnswer:"Static interface methods must be invoked strictly using the interface name: 'InterfaceName.staticMethodName()'. They are NOT inherited by implementing classes or instances.",explanation:"Eliminates the need for separate companion utility classes (e.g. Collections vs Collection).",hint:"Invoked only via InterfaceName.staticMethod(); NOT inherited by implementing classes.",level:"Intermediate",codeExample:"boolean ok = FeeValidator.isValidAdmissionFee(15000);"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Static Utilities"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java 8 Evolution: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"static"})," Methods in Interfaces"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how Java 8 static interface methods provide cohesive utility operations directly on interface namespaces, eliminating companion utility classes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"StaticMethodsInInterfacesDemo.java",highlightLines:[12,16,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Interface Methods FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 002_008 Topic 9: Static Interface Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic9_static_interface_methods_note.txt"})}),e.jsx(r,{note:"Static interface methods belong to the interface itself. You must call FeeValidator.formatFeeInINR() directly on the interface, never on an object! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{w as T,j as a,k as b,C as c,D as d};
