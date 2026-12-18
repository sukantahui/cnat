import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 10: Upcasting (Parent p = new Child()): Implicit & Always Safe\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class UpcastingReferenceWideningDemo {\r
\r
    public static class Staff {\r
        public void work() { System.out.println("  [STAFF] General staff duties."); }\r
    }\r
\r
    public static class Instructor extends Staff {\r
        @Override\r
        public void work() { System.out.println("  [INSTRUCTOR] Teaching Java Full Stack in Barrackpore lab!"); }\r
\r
        public void gradeAssignments() {\r
            System.out.println("  [GRADING] Grading Swadeep's and Tuhina's projects.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: UPCASTING (WIDENING REFERENCE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // UPCASTING: Assigning a subclass instance to a superclass reference variable\r
        // Implicit, 100% type-safe, no cast operator '(Staff)' required!\r
        Staff member = new Instructor();\r
\r
        System.out.println(">>> 1. Calling overridden method via Upcasted reference (Dynamic Dispatch):");\r
        member.work(); // Dispatches to Instructor.work()!\r
\r
        System.out.println("\\n>>> 2. Scope Restriction of Upcasted reference:");\r
        // member.gradeAssignments(); // COMPILE ERROR: Reference type 'Staff' doesn't declare gradeAssignments()!\r
        System.out.println("  - Upcasted reference can ONLY see methods declared in the Parent 'Staff' class.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 10: Upcasting (Widening Reference)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UPCASTING RULES:\r
   - Syntax: 'Parent p = new Child();'\r
   - Implicit & 100% Safe (no ClassCastException possible).\r
   - Visibility is constrained by the Parent reference type at compile time.\r
   - Behavior is dispatched to the Child object at runtime.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is Upcasting in Java and is an explicit cast operator required?",shortAnswer:"Upcasting is casting a subtype reference to a supertype reference (e.g. 'Staff s = new Instructor()'). It is implicit, completely automatic, and 100% type-safe without requiring any cast operator.",explanation:"Because every Instructor IS-A Staff, upcasting is always guaranteed to succeed.",hint:"Subclass to superclass reference; implicit and always safe.",level:"Beginner",codeExample:"Animal a = new Dog(); // Implicit Upcasting"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Widening Reference"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Upcasting (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Parent p = new Child()"}),"): Implicit & Safe"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why Upcasting is the gateway to polymorphic collections and clean API design: widening references safely with zero casting syntax."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"UpcastingReferenceWideningDemo.java",highlightLines:[12,17,27,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Upcasting FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 002_006 Topic 10: Upcasting Widening Reference",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic10_upcasting_note.txt"})}),e.jsx(r,{note:"Upcasting is always safe because an Instructor is guaranteed to be a Staff member. It lets you write general code that works with any staff member! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 11: Downcasting (Child c = (Child) p): Explicit Narrowing & ClassCastException\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class DowncastingClassCastRiskDemo {\r
\r
    public static class StaffMember {\r
        public void checkIn() { System.out.println("  [CHECK-IN] Biometric attendance recorded."); }\r
    }\r
\r
    public static class MentorInstructor extends StaffMember {\r
        public void conductCodeReview() {\r
            System.out.println("  [CODE REVIEW] Reviewing Swadeep's pull request on GitHub!");\r
        }\r
    }\r
\r
    public static class OfficeAdmin extends StaffMember {\r
        public void processFeeReceipt() {\r
            System.out.println("  [ACCOUNTS] Printing GST fee receipt for Tuhina.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: DOWNCASTING & ClassCastException RISK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StaffMember staff1 = new MentorInstructor(); // Upcast\r
\r
        System.out.println(">>> 1. Valid Explicit Downcasting (staff1 IS-A MentorInstructor):");\r
        MentorInstructor mentor = (MentorInstructor) staff1; // Explicit narrowing cast\r
        mentor.conductCodeReview();\r
\r
        System.out.println("\\n>>> 2. Invalid Downcasting (Throws ClassCastException):");\r
        StaffMember staff2 = new OfficeAdmin(); // Actually an OfficeAdmin!\r
        try {\r
            // Attempting to cast an OfficeAdmin into a MentorInstructor!\r
            MentorInstructor badCast = (MentorInstructor) staff2;\r
            badCast.conductCodeReview();\r
        } catch (ClassCastException ex) {\r
            System.out.println("  [CAUGHT FATAL ERROR] ClassCastException: Cannot cast OfficeAdmin to MentorInstructor!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 11: Downcasting & ClassCastException Risk\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DOWNCASTING RULES:\r
   - Syntax: 'Child c = (Child) parentRef;' (Explicit Cast Mandatory).\r
   - Dangerous: If 'parentRef' points to another subclass or pure parent,\r
     JVM throws: 'java.lang.ClassCastException'.\r
   - Solution: Always check with 'instanceof' before downcasting!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is Downcasting in Java and what runtime exception can it trigger?",shortAnswer:"Downcasting is casting a supertype reference down to a more specific subtype reference using explicit cast syntax ('(Child) parentRef'). If the actual Heap object is not an instance of the target subtype, the JVM throws a 'ClassCastException'.",explanation:"Always guard downcasts with 'instanceof' checks to prevent runtime crashes.",hint:"Superclass to subclass reference; requires explicit cast and risks ClassCastException.",level:"Intermediate",codeExample:"Dog d = (Dog) animal; // Throws ClassCastException if animal is Cat"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Runtime Type Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Downcasting (",e.jsx("code",{className:"text-rose-400 font-mono",children:"Child c = (Child) p"}),"): Narrowing & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"ClassCastException"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand the mechanics and perils of Downcasting in Java: narrowing references, unlocking specialized subclass methods, and defending against runtime ",e.jsx("code",{className:"text-rose-400 font-mono",children:"ClassCastException"})," crashes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"DowncastingClassCastRiskDemo.java",highlightLines:[25,28,33,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Downcasting FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_006 Topic 11: Downcasting & ClassCastException",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic11_downcasting_note.txt"})}),e.jsx(r,{note:"Never blindly downcast without checking! If you try to cast an OfficeAdmin into a MentorInstructor, the JVM will crash with a ClassCastException. Always check with instanceof first! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 12: The 'instanceof' Operator: Safe Type Verification Before Downcasting\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class InstanceOfOperatorSafeDowncastingDemo {\r
\r
    public interface AcademyAttendee {}\r
\r
    public static class StudentAttendee implements AcademyAttendee {\r
        public void takeLabTest() { System.out.println("  [STUDENT] Completing Spring Boot lab exam!"); }\r
    }\r
\r
    public static class GuestLecturer implements AcademyAttendee {\r
        public void deliverKeynote() { System.out.println("  [GUEST] Delivering AI Architecture keynote!"); }\r
    }\r
\r
    public static void processAttendee(AcademyAttendee attendee) {\r
        // Safe Type Check using 'instanceof' operator:\r
        if (attendee instanceof StudentAttendee) {\r
            StudentAttendee student = (StudentAttendee) attendee; // 100% Safe Downcast\r
            student.takeLabTest();\r
        } else if (attendee instanceof GuestLecturer) {\r
            GuestLecturer guest = (GuestLecturer) attendee; // 100% Safe Downcast\r
            guest.deliverKeynote();\r
        } else {\r
            System.out.println("  [UNKNOWN] Generic attendee.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: 'instanceof' OPERATOR SAFETY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyAttendee a1 = new StudentAttendee();\r
        AcademyAttendee a2 = new GuestLecturer();\r
\r
        System.out.println(">>> 1. Processing Student Attendee (Swadeep):");\r
        processAttendee(a1);\r
\r
        System.out.println("\\n>>> 2. Processing Guest Lecturer (Sukanta Hui):");\r
        processAttendee(a2);\r
\r
        System.out.println("\\n>>> 3. Checking null with instanceof (Always evaluates to false, never throws NPE!):");\r
        System.out.println("  (null instanceof StudentAttendee)? " + (null instanceof StudentAttendee));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 12: The 'instanceof' Operator\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'instanceof' OPERATOR:\r
   - Syntax: 'if (ref instanceof Type) { ... }'\r
   - Returns boolean: true if 'ref' is an instance of Type or subtype; false otherwise.\r
   - Null-Safe: If 'ref == null', evaluates to false without throwing NPE.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What does the 'instanceof' operator do and what does 'null instanceof ClassName' return?",shortAnswer:"'instanceof' tests whether an object reference is an instance of a specified class, subclass, or interface at runtime, returning boolean true or false. 'null instanceof AnyClass' safely returns false without throwing a NullPointerException.",explanation:"It protects against ClassCastException by verifying the type before downcasting.",hint:"Runtime type test; null instanceof returns false safely.",level:"Beginner",codeExample:"if (obj instanceof Dog) { Dog d = (Dog) obj; }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Safety Guard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"instanceof"})," Operator: Safe Type Verification Before Downcasting"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to eliminate ",e.jsx("code",{className:"text-rose-400 font-mono",children:"ClassCastException"})," crashes using runtime ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"instanceof"})," checks, and understand null-safe evaluation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"InstanceOfOperatorSafeDowncastingDemo.java",highlightLines:[20,21,23,24,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"instanceof Operator FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_006 Topic 12: instanceof Operator",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic12_instanceof_note.txt"})}),e.jsx(r,{note:"Always check with instanceof before downcasting! And notice how instanceof null is always false, protecting you from null pointer crashes as well! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 13: Modern Pattern Matching for instanceof (Java 16+ JEP 394)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class PatternMatchingInstanceOfDemo {\r
\r
    public interface CertificationCandidate {}\r
\r
    public static class JavaSpecialist implements CertificationCandidate {\r
        public String getSpecialty() { return "Spring Boot Cloud Microservices"; }\r
    }\r
\r
    public static class DbAdministrator implements CertificationCandidate {\r
        public String getDbEngine() { return "PostgreSQL & MySQL Clusters"; }\r
    }\r
\r
    public static void evaluateCandidate(Object candidate) {\r
        // ====================================================================\r
        // MODERN PATTERN MATCHING FOR INSTANCEOF (Java 16+):\r
        // Automatically tests type AND binds a scoped local variable in 1 step!\r
        // No explicit '(JavaSpecialist) candidate' cast required!\r
        // ====================================================================\r
        if (candidate instanceof JavaSpecialist js) {\r
            System.out.println("  [JAVA PRO MATCHED] Specialty: " + js.getSpecialty());\r
        } else if (candidate instanceof DbAdministrator dba) {\r
            System.out.println("  [DBA MATCHED] Engine: " + dba.getDbEngine());\r
        } else if (candidate instanceof String s && !s.isBlank()) {\r
            System.out.println("  [STRING TEXT MATCHED] Value: " + s.toUpperCase());\r
        } else {\r
            System.out.println("  [UNKNOWN] Candidate entity not recognized.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: MODERN PATTERN MATCHING FOR instanceof (JAVA 16+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Evaluating JavaSpecialist (Swadeep):");\r
        evaluateCandidate(new JavaSpecialist());\r
\r
        System.out.println("\\n>>> 2. Evaluating DbAdministrator (Tuhina):");\r
        evaluateCandidate(new DbAdministrator());\r
\r
        System.out.println("\\n>>> 3. Evaluating String with guard expression (&& !s.isBlank()):");\r
        evaluateCandidate("barrackpore hub developer");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 13: Modern Pattern Matching for instanceof (Java 16+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PATTERN MATCHING SYNTAX:\r
   - 'if (obj instanceof TargetType varName) { ... }'\r
   - The variable 'varName' is scoped strictly to the true branch of the 'if'.\r
   - Can combine with boolean guards: 'if (obj instanceof String s && s.length() > 5)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is Pattern Matching for 'instanceof' in Java 16+ (JEP 394)?",shortAnswer:"A modern language feature that combines type checking and cast assignment into a single statement: 'if (obj instanceof String s) { System.out.println(s.length()); }'.",explanation:"Eliminates repetitive, boilerplate downcasting lines across your codebase.",hint:"Combines instanceof check and variable binding in one step: 'instanceof Type var'.",level:"Intermediate",codeExample:"if (obj instanceof String s) { return s.length(); }"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Modern Java 16+ Feature"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern Pattern Matching for ",e.jsx("code",{className:"text-purple-400 font-mono",children:"instanceof"})," (Java 16+)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Write cleaner, boilerplate-free Java with JEP 394 Pattern Matching. Combine type testing and variable binding in a single expressive statement."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"PatternMatchingInstanceOfDemo.java",highlightLines:[22,24,26,36,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Pattern Matching instanceof FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 002_006 Topic 13: Pattern Matching instanceof",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic13_pattern_matching_note.txt"})}),e.jsx(r,{note:"Pattern matching is one of the best modern additions to Java: no more writing 'if (obj instanceof Dog) { Dog d = (Dog) obj; }'. Just write 'if (obj instanceof Dog d)'! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 14: Real-World Polymorphism: PaymentGateway Hierarchy (CreditCard, UPI, NetBanking)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class RealWorldPaymentGatewayPolymorphismDemo {\r
\r
    public interface PaymentGateway {\r
        void processPayment(String traineeName, double amount);\r
    }\r
\r
    public static class UpiPaymentGateway implements PaymentGateway {\r
        @Override\r
        public void processPayment(String traineeName, double amount) {\r
            System.out.printf("  [UPI GATEWAY] Processing ₹%.2f instant transfer for %s via VPA: %s@okaxis\\n",\r
                    amount, traineeName, traineeName.toLowerCase().replace(" ", ""));\r
        }\r
    }\r
\r
    public static class CreditCardGateway implements PaymentGateway {\r
        @Override\r
        public void processPayment(String traineeName, double amount) {\r
            double surcharge = amount * 0.015;\r
            System.out.printf("  [CARD GATEWAY] Processing ₹%.2f (Card fee: ₹%.2f) for %s via Visa/MasterCard 3D-Secure\\n",\r
                    amount, surcharge, traineeName);\r
        }\r
    }\r
\r
    public static class NetBankingGateway implements PaymentGateway {\r
        @Override\r
        public void processPayment(String traineeName, double amount) {\r
            System.out.printf("  [NETBANKING] Redirecting %s to HDFC / SBI Corporate Portal for ₹%.2f\\n",\r
                    traineeName, amount);\r
        }\r
    }\r
\r
    // Client Checkout Service (Completely agnostic of concrete gateway!)\r
    public static void executeAdmissionCheckout(PaymentGateway gateway, String trainee, double fee) {\r
        gateway.processPayment(trainee, fee); // Polymorphic dispatch!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: REAL-WORLD PAYMENT GATEWAY POLYMORPHISM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Swadeep Paul paying admission fee via UPI:");\r
        executeAdmissionCheckout(new UpiPaymentGateway(), "Swadeep Paul", 8000.0);\r
\r
        System.out.println("\\n>>> 2. Tuhina Das paying admission fee via Credit Card:");\r
        executeAdmissionCheckout(new CreditCardGateway(), "Tuhina Das", 12000.0);\r
\r
        System.out.println("\\n>>> 3. Debangshu Mukherjee paying admission fee via NetBanking:");\r
        executeAdmissionCheckout(new NetBankingGateway(), "Debangshu Mukherjee", 15000.0);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 14: Real-World Payment Gateway Polymorphism\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PAYMENT GATEWAY POLYMORPHISM:\r
   - High-level Checkout service depends ONLY on 'PaymentGateway' interface.\r
   - Low-level concrete gateways (UPI, Card, NetBanking) implement 'processPayment()'.\r
   - True Open/Closed Principle compliance.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"How does Polymorphism enable extensible payment gateway architectures in enterprise banking systems?",shortAnswer:"The checkout service writes to an abstract 'PaymentGateway' contract. Adding new payment methods (e.g. Crypto, EMI) requires creating a new subclass without modifying a single line of existing checkout logic (Open/Closed Principle).",explanation:"Polymorphism cleanly isolates checkout orchestration from specific provider APIs.",hint:"Enables Open/Closed principle by allowing new gateways without altering checkout code.",level:"Intermediate",codeExample:"void checkout(PaymentGateway g) { g.pay(amount); }"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Enterprise Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Real-World Polymorphism: PaymentGateway Implementations (UPI, Card, NetBanking)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build a production-grade checkout engine using Polymorphism. See how interface abstractions cleanly support UPI, Credit Card, and NetBanking providers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"RealWorldPaymentGatewayPolymorphismDemo.java",highlightLines:[10,14,21,30,37,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Payment Gateway Polymorphism FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:C,title:"Module 002_006 Topic 14: Payment Gateway Polymorphism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic14_payment_poly_note.txt"})}),e.jsx(r,{note:"If tomorrow Barrackpore Academy adds Apple Pay or Bitcoin, you write one new class and zero lines in the checkout engine change! That is the power of polymorphism. — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{P as T,k as a,D as b,E as c,I as d};
