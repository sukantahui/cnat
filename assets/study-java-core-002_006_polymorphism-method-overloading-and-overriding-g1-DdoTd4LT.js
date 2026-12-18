import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 5: Access Modifier Rules in Overriding: Cannot Assign Stricter Visibility\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class AccessModifierOverridingRulesDemo {\r
\r
    public static class BaseReportingService {\r
        // Protected access in Superclass\r
        protected void generateAuditReport() {\r
            System.out.println("  [BASE REPORT] Protected audit report generated.");\r
        }\r
    }\r
\r
    public static class ExtendedReportingService extends BaseReportingService {\r
        // VALID: Child can maintain SAME access (protected) or WIDEN access (public):\r
        @Override\r
        public void generateAuditReport() {\r
            System.out.println("  [CHILD REPORT] Public widened audit report generated for global export.");\r
        }\r
\r
        // ILLEGAL: Attempting to NARROW access (e.g. private or package-private):\r
        // @Override\r
        // private void generateAuditReport() {} // COMPILE ERROR: "cannot assign weaker access privileges"\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ACCESS MODIFIER OVERRIDING RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BaseReportingService service = new ExtendedReportingService();\r
        service.generateAuditReport();\r
\r
        System.out.println("\\n>>> Visibility Hierarchy Rule:");\r
        System.out.println("  private < default (package) < protected < public");\r
        System.out.println("  - Child method CAN stay same or become WIDER (e.g. protected -> public).");\r
        System.out.println("  - Child method CANNOT become STRICTER (e.g. protected -> private is FORBIDDEN).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 5: Access Modifier Overriding Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VISIBILITY RULES IN OVERRIDING:\r
   - Parent 'public' → Child MUST be 'public'.\r
   - Parent 'protected' → Child can be 'protected' or 'public'.\r
   - Parent 'default' → Child can be 'default', 'protected', or 'public'.\r
   - Stricter access in child causes: "attempting to assign weaker access privileges".\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is the access modifier rule when overriding a method in Java?",shortAnswer:"An overriding method in a subclass CANNOT assign stricter (weaker/narrower) access privileges, but CAN maintain the same or provide broader (wider) access.",explanation:"If parent is protected, child can be protected or public (cannot be default or private). This preserves the Liskov Substitution Principle.",hint:"Child can widen or keep same access; child CANNOT narrow access.",level:"Intermediate",codeExample:`// Parent: protected void show()
// Child: public void show() // Valid!`}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Visibility Hierarchy"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Access Modifier Rules in Overriding: Maintaining or Widening Privileges"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the visibility rules of method overriding: why child methods can expand access from ",e.jsx("code",{className:"text-amber-300 font-mono",children:"protected"})," to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"public"}),", but can never restrict privileges."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"AccessModifierOverridingRulesDemo.java",highlightLines:[12,19,20,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Access Modifier Overriding FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 002_006 Topic 5: Access Modifier Overriding Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic5_access_overriding_note.txt"})}),e.jsx(i,{note:"If a parent method promises protected access to the world, the child cannot suddenly lock the door and make it private! You can only keep the door the same or open it wider. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 6: Return Type Rules in Overriding: Covariant Return Types (Java 5+)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class CovariantReturnTypesDemo {\r
\r
    // Base Entity & Subtype Entity\r
    public static class Person {\r
        public String getRole() { return "General Person"; }\r
    }\r
\r
    public static class TraineeDeveloper extends Person {\r
        @Override\r
        public String getRole() { return "Certified Java Specialist"; }\r
    }\r
\r
    // Factory Service with Covariant Return\r
    public static class AcademyEnrollmentService {\r
        // Parent method returns general 'Person'\r
        public Person recruitCandidate() {\r
            System.out.println("  [BASE SERVICE] Recruiting general Person...");\r
            return new Person();\r
        }\r
    }\r
\r
    public static class AdvancedCloudEnrollmentService extends AcademyEnrollmentService {\r
        // COVARIANT RETURN: Child method returns specialized subtype 'TraineeDeveloper'!\r
        // Valid because TraineeDeveloper IS-A Person!\r
        @Override\r
        public TraineeDeveloper recruitCandidate() {\r
            System.out.println("  [SPECIALIZED SERVICE] Recruiting specialized TraineeDeveloper!");\r
            return new TraineeDeveloper();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: COVARIANT RETURN TYPES IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AdvancedCloudEnrollmentService service = new AdvancedCloudEnrollmentService();\r
\r
        // No explicit type casting required by the caller!\r
        TraineeDeveloper developer = service.recruitCandidate();\r
        System.out.println("  Candidate Role: " + developer.getRole());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 6: Covariant Return Types\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COVARIANT RETURN TYPE RULES:\r
   - Permitted for reference types (objects), NOT primitives.\r
   - Child return type must be a valid subclass of parent return type.\r
   - Eliminates cumbersome downcasting on factory method calls.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is a Covariant Return Type in Java (introduced in Java 5)?",shortAnswer:"The ability of an overriding subclass method to specify a return type that is a subtype (subclass) of the return type declared in the superclass method.",explanation:"Eliminates the need for explicit type casting on the caller side when working with specialized factories.",hint:"Subclass method returns a more specific subtype than the parent method.",level:"Intermediate",codeExample:`// Parent: Person get()
// Child: TraineeDeveloper get()`}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Specialization"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Return Type Rules in Overriding: Covariant Return Types"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover how Covariant Return Types allow overriding methods to return specialized subtypes, eliminating casting friction and elevating factory design."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"CovariantReturnTypesDemo.java",highlightLines:[20,28,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Covariant Return Types FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_006 Topic 6: Covariant Return Types",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic6_covariant_returns_note.txt"})}),e.jsx(i,{note:"If your parent method returns Person, your child method can return TraineeDeveloper directly! Covariant returns save your callers from having to cast the result. — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 7: Exception Handling Rules in Overriding: Checked Exceptions Constraints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
import java.io.FileNotFoundException;\r
import java.io.IOException;\r
\r
public class ExceptionHandlingOverridingRulesDemo {\r
\r
    public static class BaseFileStorage {\r
        // Parent method declares checked IOException\r
        public void loadConfigFile() throws IOException {\r
            System.out.println("  [BASE] Loading configuration file...");\r
        }\r
    }\r
\r
    public static class LocalStorage extends BaseFileStorage {\r
        // RULE 1 (VALID): Child can throw NARROWER checked exception (FileNotFoundException IS-A IOException):\r
        @Override\r
        public void loadConfigFile() throws FileNotFoundException {\r
            System.out.println("  [LOCAL CHILD] Loading local file (throws FileNotFoundException).");\r
        }\r
\r
        // RULE 2 (VALID): Child can choose to throw NO checked exception at all!\r
        // RULE 3 (VALID): Child can throw ANY Unchecked (RuntimeException) exceptions.\r
        // RULE 4 (ILLEGAL): Child CANNOT throw a BROADER checked exception (e.g. throws Exception)!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: EXCEPTION HANDLING RULES IN OVERRIDING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BaseFileStorage storage = new LocalStorage();\r
        try {\r
            storage.loadConfigFile();\r
        } catch (IOException e) {\r
            e.printStackTrace();\r
        }\r
\r
        System.out.println("\\n>>> Summary of Checked Exception Overriding Laws:");\r
        System.out.println("  1. Child can throw FEWER or NARROWER checked exceptions.");\r
        System.out.println("  2. Child CANNOT declare NEW or BROADER checked exceptions.");\r
        System.out.println("  3. Unchecked exceptions (NullPointerException, etc.) have zero restrictions.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 7: Exception Handling Overriding Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHECKED EXCEPTION OVERRIDING LAWS:\r
   - Child CAN declare: Same checked exception, narrower subclass exception, or NO exception.\r
   - Child CANNOT declare: Broader checked exception (e.g. Exception when parent declares IOException).\r
   - Unchecked exceptions (RuntimeException): Unrestricted.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What are the rules regarding Checked Exceptions when overriding a method in Java?",shortAnswer:"An overriding method CANNOT throw new or broader checked exceptions than those declared in the superclass method, but it CAN throw fewer, narrower (subtypes), or no checked exceptions at all.",explanation:"This rule guarantees that code calling the method through a superclass reference will never encounter unexpected checked exceptions.",hint:"Child can throw narrower checked exceptions, fewer exceptions, or none, but never broader exceptions.",level:"Intermediate",codeExample:`// Parent: throws IOException
// Child: throws FileNotFoundException (Valid)
// Child: throws Exception (ILLEGAL!)`}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Exception Contract"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Exception Handling Rules in Overriding: Checked Exception Constraints"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the exact compiler laws governing checked exceptions in overridden methods: why child methods cannot throw broader checked exceptions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ExceptionHandlingOverridingRulesDemo.java",highlightLines:[13,21,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exception Handling Overriding FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 002_006 Topic 7: Exception Overriding Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic7_exception_overriding_note.txt"})}),e.jsx(i,{note:"If the parent promises to throw at most an IOException, the child cannot surprise the caller by throwing a broader Exception! The child can only throw narrower exceptions or none. — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 8: What Cannot Be Overridden: private, static (Method Hiding), and final methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class NonOverridableMembersDemo {\r
\r
    public static class SuperService {\r
        // 1. PRIVATE METHOD: Bound strictly to this class, invisible to subclasses\r
        private void internalSecurityCheck() {\r
            System.out.println("  [PRIVATE] Internal parent security check.");\r
        }\r
\r
        // 2. STATIC METHOD: Bound at compile-time to Class, hidden not overridden\r
        public static void printAcademyNotice() {\r
            System.out.println("  [STATIC] Base Academy General Notice");\r
        }\r
\r
        // 3. FINAL METHOD: Prohibits overriding completely\r
        public final void lockAuditId() {\r
            System.out.println("  [FINAL] Audit ID locked: AUDIT-BKP-2026");\r
        }\r
    }\r
\r
    public static class SubService extends SuperService {\r
        // Re-declaring static method -> METHOD HIDING (Not overriding!)\r
        public static void printAcademyNotice() {\r
            System.out.println("  [STATIC HIDDEN] SubService Regional Notice");\r
        }\r
\r
        // Writing 'private void internalSecurityCheck()' creates a completely NEW unrelated method.\r
        // Attempting '@Override public final void lockAuditId()' -> COMPILE ERROR!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: WHAT CANNOT BE OVERRIDDEN IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SuperService ref = new SubService();\r
\r
        System.out.println(">>> 1. Calling static method on Parent reference (Invokes Parent static):");\r
        ref.printAcademyNotice();\r
\r
        System.out.println("\\n>>> 2. Calling final method:");\r
        ref.lockAuditId();\r
\r
        System.out.println("\\n>>> Summary of 3 Non-Overridable Elements:");\r
        System.out.println("  1. private methods (invisible to child)");\r
        System.out.println("  2. static methods (static binding / Method Hiding)");\r
        System.out.println("  3. final methods (compiler forbids override)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 8: What Cannot Be Overridden\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NON-OVERRIDABLE MEMBERS:\r
   - private: Not inherited or visible.\r
   - static: Bound at compile-time to ClassName (Hides, not overrides).\r
   - final: Compiler generates error if child attempts '@Override'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Which 3 categories of methods CANNOT be overridden in Java?",shortAnswer:"1. private methods (invisible to child subclasses). 2. static methods (subject to Method Hiding via compile-time binding). 3. final methods (explicitly locked by compiler).",explanation:"Constructors are also not methods and cannot be overridden.",hint:"private, static, and final methods.",level:"Beginner",codeExample:`// private void m1() {}
// static void m2() {}
// final void m3() {}`}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compiler Prohibitions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What Cannot Be Overridden: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"static"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"final"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep-dive into the non-overridable trio in Java: why private methods are invisible, static methods are hidden, and final methods are locked."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"NonOverridableMembersDemo.java",highlightLines:[12,17,22,28,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Non-Overridable Methods FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 002_006 Topic 8: Non-Overridable Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic8_non_overridable_note.txt"})}),e.jsx(i,{note:"Remember the trio: private methods can't be seen, static methods hide instead of overriding, and final methods are locked forever! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_006: Polymorphism, Method Overriding & Dynamic Method Dispatch\r
 * Topic 9: Dynamic Method Dispatch (DMD): How JVM Decides Which Method to Run\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.polymorphism;\r
\r
public class DynamicMethodDispatchMechanicsDemo {\r
\r
    public static class CloudVM {\r
        public void boot() {\r
            System.out.println("  [BASE VM] Booting generic virtual machine instance...");\r
        }\r
    }\r
\r
    public static class LinuxUbuntuVM extends CloudVM {\r
        @Override\r
        public void boot() {\r
            System.out.println("  [UBUNTU VM] Loading Linux Kernel 6.8 & systemd init on Barrackpore Cloud!");\r
        }\r
    }\r
\r
    public static class WindowsServerVM extends CloudVM {\r
        @Override\r
        public void boot() {\r
            System.out.println("  [WINDOWS VM] Initializing Windows Server 2025 core kernel & services!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: DYNAMIC METHOD DISPATCH (DMD) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CloudVM vm; // Superclass reference variable\r
\r
        System.out.println(">>> 1. Binding 'vm' reference to LinuxUbuntuVM object on Heap:");\r
        vm = new LinuxUbuntuVM();\r
        vm.boot(); // JVM looks up vtable of LinuxUbuntuVM -> calls Linux boot()\r
\r
        System.out.println("\\n>>> 2. Rebinding 'vm' reference to WindowsServerVM object on Heap:");\r
        vm = new WindowsServerVM();\r
        vm.boot(); // JVM looks up vtable of WindowsServerVM -> calls Windows boot()\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_006: Polymorphism, Overriding & Dynamic Method Dispatch\r
Topic 9: Dynamic Method Dispatch (DMD)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DYNAMIC METHOD DISPATCH (DMD):\r
   - Mechanism by which a call to an overridden method is resolved at RUNTIME.\r
   - Powered by 'invokevirtual' opcode and the Virtual Method Table (vtable).\r
   - Enables writing flexible, pluggable software architectures.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"How does the JVM implement Dynamic Method Dispatch (DMD) internally?",shortAnswer:"The JVM uses a Virtual Method Table (vtable) associated with each loaded class. When 'invokevirtual' executes, the JVM reads the object header's class pointer, looks up the method slot in that object's vtable, and jumps to the concrete method code.",explanation:"This allows late-binding method execution with O(1) table lookup efficiency.",hint:"JVM uses Virtual Method Table (vtable) with O(1) lookup.",level:"Advanced",codeExample:"// Bytecode: invokevirtual #4 <CloudVM.boot>"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Internals"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Dynamic Method Dispatch (DMD): How the JVM Decides at Runtime"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the internal mechanics of JVM Late Binding: bytecode opcode ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"invokevirtual"}),", Virtual Method Tables (vtable), and runtime object resolution."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"DynamicMethodDispatchMechanicsDemo.java",highlightLines:[12,19,26,36,37,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Dynamic Method Dispatch FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:E,title:"Module 002_006 Topic 9: Dynamic Method Dispatch",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_006_topic9_dmd_note.txt"})}),e.jsx(i,{note:"Dynamic Method Dispatch is why you can write one line: vm.boot() and run Ubuntu, Windows, or macOS without writing a single if-else statement! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{O as T,D as a,w as b,M as c,I as d};
