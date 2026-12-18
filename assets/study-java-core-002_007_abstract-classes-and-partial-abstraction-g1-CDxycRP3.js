import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 5: Concrete Methods Inside Abstract Classes: Sharing Common Logic\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class ConcreteMethodsInAbstractClassDemo {\r
\r
    public abstract static class AcademicExamTemplate {\r
        protected String studentName;\r
        protected String hubLocation;\r
\r
        public AcademicExamTemplate(String name, String hub) {\r
            this.studentName = name;\r
            this.hubLocation = hub;\r
        }\r
\r
        // 1. CONCRETE METHOD (Fully shared across all exam types):\r
        public void recordBiometricAttendance() {\r
            System.out.printf("  [ATTENDANCE] Biometric check-in recorded for %s @ %s.\\n", studentName, hubLocation);\r
        }\r
\r
        // 2. CONCRETE METHOD (Common certificate generator):\r
        public void issueCertificate(String grade) {\r
            System.out.printf("  [CERTIFICATE] Awarded grade '%s' to %s (Certified by Sukanta Hui).\\n", grade, studentName);\r
        }\r
\r
        // 3. ABSTRACT METHOD (Specialized per exam format):\r
        public abstract void evaluateQuestions();\r
    }\r
\r
    public static class PracticalCodingExam extends AcademicExamTemplate {\r
        public PracticalCodingExam(String name, String hub) { super(name, hub); }\r
\r
        @Override\r
        public void evaluateQuestions() {\r
            System.out.println("  [EVALUATION] Executing automated JUnit assertions on GitHub repository...");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: CONCRETE METHODS IN ABSTRACT CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicExamTemplate exam = new PracticalCodingExam("Swadeep Paul", "Barrackpore Hub");\r
\r
        // Calling shared concrete methods:\r
        exam.recordBiometricAttendance();\r
\r
        // Calling specialized overridden method:\r
        exam.evaluateQuestions();\r
\r
        // Calling another shared concrete method:\r
        exam.issueCertificate("A+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 5: Concrete Methods in Abstract Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONCRETE METHOD REUSE:\r
   - Abstract classes can contain 100% fully implemented concrete methods.\r
   - Subclasses inherit these concrete methods without needing to override them.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does Java allow concrete (fully implemented) methods inside abstract classes?",shortAnswer:"To provide shared default logic across all subclasses, eliminating code duplication while still allowing abstract methods to enforce specialized behavior.",explanation:"This creates the foundation for Template Method and partial abstraction designs.",hint:"Allows code reuse for shared logic while mandating customization for abstract methods.",level:"Beginner",codeExample:"abstract class Base { void shared() {} abstract void custom(); }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Code Reusability"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Concrete Methods Inside Abstract Classes: Sharing Common Logic"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how abstract classes combine default boilerplate implementations with abstract contracts to eliminate code duplication across large hierarchies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ConcreteMethodsInAbstractClassDemo.java",highlightLines:[18,23,28,42,45,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Concrete Methods in Abstract Classes FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 002_007 Topic 5: Concrete Methods in Abstract Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic5_concrete_methods_note.txt"})}),e.jsx(r,{note:"If attendance logging is identical for every exam in Barrackpore, put it in a concrete method inside the abstract class so nobody has to write it twice! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 6: Partial Abstraction: Mixing Implemented Methods with Abstract Contracts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class PartialAbstractionConceptDemo {\r
\r
    // PARTIAL ABSTRACTION: 50% concrete, 50% abstract\r
    public abstract static class CloudDeploymentPipeline {\r
\r
        // Concrete Step 1: Shared validation\r
        public void validateSourceCode() {\r
            System.out.println("  [STEP 1] Running SonarQube static code analysis & security scan...");\r
        }\r
\r
        // Abstract Step 2: Specialized packaging (WAR vs Docker Image)\r
        public abstract void buildArtifact();\r
\r
        // Concrete Step 3: Shared notification\r
        public void notifyDevOpsTeam() {\r
            System.out.println("  [STEP 3] Dispatching deployment confirmation webhook to Slack.");\r
        }\r
\r
        // Orchestration Workflow\r
        public void executePipeline() {\r
            validateSourceCode();\r
            buildArtifact();\r
            notifyDevOpsTeam();\r
        }\r
    }\r
\r
    public static class KubernetesPipeline extends CloudDeploymentPipeline {\r
        @Override\r
        public void buildArtifact() {\r
            System.out.println("  [STEP 2] Building multi-arch Docker image & pushing to AWS ECR!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: PARTIAL ABSTRACTION PIPELINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CloudDeploymentPipeline pipeline = new KubernetesPipeline();\r
        pipeline.executePipeline();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 6: Partial Abstraction Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PARTIAL ABSTRACTION:\r
   - Allows mixing concrete implemented methods with abstract contracts.\r
   - Perfect for multi-step pipelines where some steps are universal and others are custom.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is 'Partial Abstraction' and how does an abstract class achieve it?",shortAnswer:"Partial abstraction is providing some implemented methods (concrete logic) alongside unimplemented method contracts (abstract methods), achieving between 1% and 99% abstraction.",explanation:"Unlike Interfaces (which traditionally represented 100% pure abstraction), abstract classes allow a flexible mix of implementation and abstraction.",hint:"A mix of concrete implemented methods and abstract method contracts.",level:"Beginner",codeExample:"abstract class Pipeline { void common() {} abstract void custom(); }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Hybrid Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Partial Abstraction: Mixing Implemented Methods & Abstract Contracts"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand how partial abstraction provides a flexible middle ground between pure concrete classes and pure interfaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"PartialAbstractionConceptDemo.java",highlightLines:[11,14,19,22,27,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Partial Abstraction FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_007 Topic 6: Partial Abstraction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic6_partial_abstraction_note.txt"})}),e.jsx(r,{note:"Partial abstraction is what makes abstract classes so versatile: you get both code sharing and mandatory contract enforcement in one single file! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 7: Constructors in Abstract Classes: Purpose and Execution via Child super()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractClassConstructorExecutionDemo {\r
\r
    public abstract static class AcademyTrainee {\r
        protected int traineeId;\r
        protected String traineeName;\r
        protected String centerBranch;\r
\r
        // CONSTRUCTOR IN ABSTRACT CLASS:\r
        // Even though this class cannot be instantiated directly with 'new',\r
        // its constructor is REQUIRED to initialize its instance variables when\r
        // a concrete subclass invokes 'super(...)'.\r
        public AcademyTrainee(int id, String name, String branch) {\r
            this.traineeId = id;\r
            this.traineeName = name;\r
            this.centerBranch = branch;\r
            System.out.printf("  [ABSTRACT CONSTRUCTOR] Initialized base trainee state: ID=%d, Name=%s @ %s\\n",\r
                    id, name, branch);\r
        }\r
\r
        public abstract void printIdCard();\r
    }\r
\r
    public static class FullStackTrainee extends AcademyTrainee {\r
        private String cloudLabId;\r
\r
        public FullStackTrainee(int id, String name, String branch, String cloudLabId) {\r
            super(id, name, branch); // Invokes Abstract Superclass Constructor!\r
            this.cloudLabId = cloudLabId;\r
            System.out.println("  [CHILD CONSTRUCTOR] FullStackTrainee ready with Cloud Lab: " + cloudLabId);\r
        }\r
\r
        @Override\r
        public void printIdCard() {\r
            System.out.printf("  -> CARD: [%d] %s (%s) | Cloud Sandbox: %s\\n",\r
                    traineeId, traineeName, centerBranch, cloudLabId);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ABSTRACT CLASS CONSTRUCTORS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FullStackTrainee trainee = new FullStackTrainee(101, "Swadeep Paul", "Barrackpore Hub", "AWS-BKP-01");\r
        trainee.printIdCard();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 7: Constructors in Abstract Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ABSTRACT CLASS CONSTRUCTOR PURPOSE:\r
   - Abstract classes CAN declare constructors.\r
   - Executed only through subclass 'super()' constructor chaining.\r
   - Initializes superclass fields and enforces domain invariants.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why do abstract classes have constructors if they cannot be instantiated directly with 'new'?",shortAnswer:"To initialize the instance variables declared in the abstract class when a concrete subclass object is instantiated via 'super(...)' constructor chaining.",explanation:"Subclass objects contain the fields of the abstract superclass; those fields must be properly initialized by the abstract class's constructor.",hint:"Initializes abstract superclass instance variables during child object creation.",level:"Intermediate",codeExample:"abstract class Parent { Parent(int id) { this.id = id; } }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"State Initialization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Constructors in Abstract Classes: Purpose & Execution via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"super()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why abstract classes declare constructors, how they execute via child ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"super(...)"})," delegations, and how they protect base state invariants."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"AbstractClassConstructorExecutionDemo.java",highlightLines:[18,19,29,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Abstract Class Constructor FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 002_007 Topic 7: Abstract Class Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic7_abstract_constructors_note.txt"})}),e.jsx(r,{note:"Don't be fooled by interview tricks: Yes, abstract classes DO have constructors! They run whenever a subclass calls super() to initialize inherited fields. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 8: Instance Variables and Constants in Abstract Classes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class AbstractFieldsAndConstantsDemo {\r
\r
    public abstract static class BaseAcademyNode {\r
        // 1. Static Constant (Universal institutional constant)\r
        public static final String ACADEMY_AFFILIATION = "Coder & AccoTax Barrackpore";\r
\r
        // 2. Mutable Instance Variables (Inherited by all child instances)\r
        protected String centerBranch;\r
        protected double centerOperatingBudget;\r
\r
        public BaseAcademyNode(String branch, double budget) {\r
            this.centerBranch = branch;\r
            this.centerOperatingBudget = budget;\r
        }\r
\r
        public abstract void renderCampusStatus();\r
    }\r
\r
    public static class RegionalLabNode extends BaseAcademyNode {\r
        private int activeTerminals;\r
\r
        public RegionalLabNode(String branch, double budget, int terminals) {\r
            super(branch, budget);\r
            this.activeTerminals = terminals;\r
        }\r
\r
        @Override\r
        public void renderCampusStatus() {\r
            System.out.printf("  [CAMPUS] %s | Hub: %s | Budget: ₹%.2f | Terminals: %d\\n",\r
                    ACADEMY_AFFILIATION, centerBranch, centerOperatingBudget, activeTerminals);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: FIELDS & CONSTANTS IN ABSTRACT CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BaseAcademyNode lab = new RegionalLabNode("Barrackpore Central Lab", 150000.0, 45);\r
        lab.renderCampusStatus();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 8: Fields and Constants in Abstract Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATE IN ABSTRACT CLASSES:\r
   - Can declare instance variables (private, protected, public, package-private).\r
   - Can declare static variables and constants ('static final').\r
   - Holds true instance state on the Heap for each subclass object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"Can an abstract class declare instance variables with various access modifiers (private, protected, public)?",shortAnswer:"Yes! Unlike interfaces (where variables are strictly 'public static final' constants), abstract classes can declare mutable instance variables of any access modifier and data type.",explanation:"This allows abstract classes to encapsulate mutable state alongside abstract behaviors.",hint:"Abstract classes can hold mutable instance variables with any access modifier.",level:"Beginner",codeExample:"abstract class Bank { protected double balance; private String pin; }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"State Encapsulation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Instance Variables & Constants in Abstract Classes"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how abstract classes maintain real instance state: holding mutable fields, defining static constants, and contrasting state encapsulation against pure interfaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"AbstractFieldsAndConstantsDemo.java",highlightLines:[12,15,16,29,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Fields & Constants in Abstract Classes FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 002_007 Topic 8: Abstract Fields & Constants",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic8_abstract_fields_note.txt"})}),e.jsx(r,{note:"Unlike Interfaces where all variables are public static final, abstract classes can hold private and protected instance variables that change as your object lives! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 9: Extending Abstract Classes: Mandatory Implementation of Abstract Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class ExtendingAbstractClassesDemo {\r
\r
    public abstract static class NotificationSystem {\r
        public abstract void sendImmediateNotification(String to, String message);\r
        public abstract boolean verifyDelivery(String messageId);\r
    }\r
\r
    // Concrete Subclass MUST implement ALL declared abstract methods:\r
    public static class SmsNotificationSystem extends NotificationSystem {\r
        @Override\r
        public void sendImmediateNotification(String to, String message) {\r
            System.out.printf("  [SMS SENT] Dispatched to %s: "%s"\\n", to, message);\r
        }\r
\r
        @Override\r
        public boolean verifyDelivery(String messageId) {\r
            System.out.println("  [SMS VERIFIED] Delivery receipt confirmed for MSG: " + messageId);\r
            return true;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: EXTENDING ABSTRACT CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        NotificationSystem notifier = new SmsNotificationSystem();\r
        notifier.sendImmediateNotification("9830000000", "Barrackpore Lab Java Class @ 5 PM");\r
        notifier.verifyDelivery("TXN-SMS-9988");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 9: Extending Abstract Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUBCLASS OBLIGATIONS:\r
   - Must provide concrete bodies for ALL inherited abstract methods.\r
   - Failure to implement even 1 method produces: 'Subclass is not abstract and does not override abstract method'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is the compiler requirement when a concrete class extends an abstract superclass?",shortAnswer:"The concrete subclass MUST implement every single abstract method inherited from the abstract superclass (and any ancestor abstract classes), or else the subclass itself must be marked 'abstract'.",explanation:"This guarantees that by the time an object is instantiated, every method in its type hierarchy has an executable body.",hint:"Subclass must override all abstract methods or be declared abstract itself.",level:"Beginner",codeExample:"class Concrete extends AbstractBase { @Override void m() {} }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Subclass Contracts"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Extending Abstract Classes: Mandatory Implementation of Abstract Methods"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how the Java compiler enforces contract completion: verifying that concrete subclasses provide executable bodies for all inherited abstract signatures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ExtendingAbstractClassesDemo.java",highlightLines:[11,12,17,18,23,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Extending Abstract Classes FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:C,title:"Module 002_007 Topic 9: Extending Abstract Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic9_extending_abstract_note.txt"})}),e.jsx(r,{note:"If the parent abstract class defines two abstract methods, the child must implement both. If it only implements one, the compiler will not let you create an object! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,w as a,k as b,O as c,B as d};
