import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 15: The Observer Pattern - Publish-Subscribe Notifications\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ObserverPatternDemo {\r
\r
    // 1. Observer Interface:\r
    public interface ExamResultObserver {\r
        void onResultPublished(String studentName, double score, String center);\r
    }\r
\r
    // 2. Subject / Publisher:\r
    public static class ExamNotificationCenter {\r
        private final List<ExamResultObserver> observers = new ArrayList<>();\r
\r
        public void subscribe(ExamResultObserver observer) {\r
            observers.add(observer);\r
        }\r
\r
        public void unsubscribe(ExamResultObserver observer) {\r
            observers.remove(observer);\r
        }\r
\r
        public void publishResult(String studentName, double score, String center) {\r
            System.out.println(">>> [PUBLISHER]: Publishing Exam Result for " + studentName + " (Score: " + score + ")...");\r
            for (ExamResultObserver obs : observers) {\r
                obs.onResultPublished(studentName, score, center);\r
            }\r
            System.out.println();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: OBSERVER DESIGN PATTERN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        ExamNotificationCenter publisher = new ExamNotificationCenter();\r
\r
        // Registering multiple independent subscribers:\r
        publisher.subscribe((name, score, center) ->\r
            System.out.println("   [SMS DISPATCHER]: SMS sent to " + name + " -> Score: " + score)\r
        );\r
\r
        publisher.subscribe((name, score, center) ->\r
            System.out.println("   [SCHOLARSHIP PORTAL]: Verified merit eligibility at " + center)\r
        );\r
\r
        publisher.publishResult("Swadeep Paul", 96.5, "Barrackpore");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 15: Observer Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Define a one-to-many dependency between objects so that when one object changes state,\r
     all its dependents are notified and updated automatically.\r
\r
2. REAL-WORLD ADOPTIONS:\r
   - Java Swing: 'button.addActionListener(e → ...)'\r
   - Java Flow API (Reactive Streams)\r
   - Spring ApplicationEventPublisher\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the primary architectural advantage of the Observer pattern?",shortAnswer:"It establishes loose coupling between the subject (publisher) and observers (subscribers); the subject only knows that observers implement the notification interface, allowing new subscribers to be added or removed dynamically without modifying the subject.",explanation:"Enables highly extensible event-driven systems.",hint:"Subject and observers are loosely coupled via interfaces.",level:"Beginner",codeExample:"subject.subscribe(event → handle(event));"},{question:"What is the 'Memory Leak' hazard associated with the Observer pattern in Java?",shortAnswer:"The 'Lapsed Listener' problem: if subscribers register with a long-lived subject but forget to unsubscribe when done, the subject's listener collection holds strong references to them, preventing garbage collection and causing memory leaks.",explanation:"Can be mitigated using WeakReferences or explicit unregister lifecycles.",hint:"Subscribers not unsubscribed remain strongly referenced by the subject.",level:"Intermediate",codeExample:"Always call subject.unsubscribe(listener) when tearing down."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Observer Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Publish-Subscribe Notifications"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Event-driven decoupling: building a one-to-many publisher-subscriber broadcast engine for UI listeners, broker events, and webhook dispatchers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ObserverPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 012_001 Topic 15: Observer Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic15_observer_pattern_note.txt"})}),e.jsx(a,{note:"The Observer pattern is the heart of event-driven programming! When a student submits an exam, the Academy Exam Subject automatically notifies the SMS Service, the Email Service, and the Student Dashboard subscribers without knowing who they are! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 16: The Command Pattern - Action Objects & Undo Queues\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
import java.util.ArrayDeque;\r
import java.util.Deque;\r
\r
public class CommandPatternDemo {\r
\r
    // 1. Command Interface:\r
    public interface Command {\r
        void execute();\r
        void undo();\r
    }\r
\r
    // 2. Receiver (The business domain state):\r
    public static class BankLedger {\r
        private double balance = 10000.0;\r
\r
        public void deposit(double amt) { balance += amt; System.out.println("   [LEDGER]: Deposited ₹" + amt + " | Balance: ₹" + balance); }\r
        public void withdraw(double amt) { balance -= amt; System.out.println("   [LEDGER]: Withdrawn ₹" + amt + " | Balance: ₹" + balance); }\r
        public double getBalance() { return balance; }\r
    }\r
\r
    // 3. Concrete Command:\r
    public static class DepositCommand implements Command {\r
        private final BankLedger ledger;\r
        private final double amount;\r
\r
        public DepositCommand(BankLedger ledger, double amount) {\r
            this.ledger = ledger;\r
            this.amount = amount;\r
        }\r
\r
        @Override public void execute() { ledger.deposit(amount); }\r
        @Override public void undo() {\r
            System.out.print("   [UNDO OPERATION]: ");\r
            ledger.withdraw(amount); // Reverse operation!\r
        }\r
    }\r
\r
    // 4. Invoker with Undo Stack:\r
    public static class TransactionManager {\r
        private final Deque<Command> history = new ArrayDeque<>();\r
\r
        public void executeCommand(Command cmd) {\r
            cmd.execute();\r
            history.push(cmd);\r
        }\r
\r
        public void undoLast() {\r
            if (!history.isEmpty()) {\r
                Command last = history.pop();\r
                last.undo();\r
            } else {\r
                System.out.println("   [HISTORY]: Nothing to undo!");\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: COMMAND PATTERN & UNDO STACKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BankLedger ledger = new BankLedger();\r
        TransactionManager tm = new TransactionManager();\r
\r
        System.out.println("1. Executing Deposit of ₹5,000:");\r
        tm.executeCommand(new DepositCommand(ledger, 5000.0));\r
\r
        System.out.println("\r
2. Executing Deposit of ₹2,500:");\r
        tm.executeCommand(new DepositCommand(ledger, 2500.0));\r
\r
        System.out.println("\r
3. Performing Undo (Ctrl+Z):");\r
        tm.undoLast();\r
\r
        System.out.println("\r
Final Ledger Balance: ₹" + ledger.getBalance());\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 16: Command Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Encapsulate a request as an object, thereby letting you parameterize clients with different requests,\r
     queue or log requests, and support undoable operations.\r
\r
2. PARTICIPANTS:\r
   - Command    : Interface with 'execute()' and 'undo()'.\r
   - Receiver   : The domain object performing actual work.\r
   - Invoker    : Stores command history and triggers execution.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What capability does the Command pattern provide that simple direct method calls cannot?",shortAnswer:"It turns operations into first-class objects that can be stored in collections, passed as parameters, queued for asynchronous execution, persisted to disk for crash recovery, and reversed via undo() methods.",explanation:"Decouples the invoker of a request from the receiver doing the work.",hint:"Turns operations into objects that can be queued, logged, and undone.",level:"Beginner",codeExample:"Command cmd = new DepositCommand(ledger, 500.0); cmdStack.push(cmd);"},{question:"What interface in the standard Java library is a functional representation of a parameterless Command?",shortAnswer:"java.lang.Runnable (void run()) and java.util.concurrent.Callable<V> (V call()).",explanation:"Classic examples of the Command pattern in concurrency.",hint:"Runnable and Callable interfaces.",level:"Beginner",codeExample:"Runnable command = () → process(); executor.submit(command);"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Command Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Action Objects & Undo Queues"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Encapsulating invocations: packaging operations as standalone objects to support execution queues, transaction logs, and multi-level Undo/Redo."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CommandPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_001 Topic 16: Command Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic16_command_pattern_note.txt"})}),e.jsx(a,{note:"The Command pattern is how text editors implement Ctrl+Z Undo! Every keystroke or delete action is saved as a Command object onto a history stack. When you hit Undo, it pops the command and calls undo()! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 17: Chain of Responsibility Pattern - Pipeline Request Handlers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class ChainOfResponsibilityPatternDemo {\r
\r
    public record EnrollmentRequest(String studentName, boolean authenticated, boolean feePaid) {}\r
\r
    // 1. Handler Abstract Base:\r
    public static abstract class Handler {\r
        private Handler next;\r
\r
        public Handler linkWith(Handler nextHandler) {\r
            this.next = nextHandler;\r
            return nextHandler;\r
        }\r
\r
        public abstract boolean handle(EnrollmentRequest request);\r
\r
        protected boolean checkNext(EnrollmentRequest request) {\r
            if (next == null) return true; // Reached end of pipeline successfully!\r
            return next.handle(request);\r
        }\r
    }\r
\r
    // Concrete Handler 1: Authentication Check\r
    public static class AuthHandler extends Handler {\r
        @Override\r
        public boolean handle(EnrollmentRequest req) {\r
            if (!req.authenticated()) {\r
                System.err.println("   [PIPELINE REJECTED]: User " + req.studentName() + " is NOT authenticated! ❌");\r
                return false;\r
            }\r
            System.out.println("   [STEP 1 AUTH]: Passed for " + req.studentName());\r
            return checkNext(req);\r
        }\r
    }\r
\r
    // Concrete Handler 2: Fee Verification Check\r
    public static class FeeCheckHandler extends Handler {\r
        @Override\r
        public boolean handle(EnrollmentRequest req) {\r
            if (!req.feePaid()) {\r
                System.err.println("   [PIPELINE REJECTED]: Fee payment pending for " + req.studentName() + "! ❌");\r
                return false;\r
            }\r
            System.out.println("   [STEP 2 FEE ]: Payment verified for " + req.studentName());\r
            return checkNext(req);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: CHAIN OF RESPONSIBILITY PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Construct pipeline chain:\r
        Handler pipeline = new AuthHandler();\r
        pipeline.linkWith(new FeeCheckHandler());\r
\r
        System.out.println("1. Processing Valid Request:");\r
        EnrollmentRequest validReq = new EnrollmentRequest("Swadeep Paul", true, true);\r
        boolean success = pipeline.handle(validReq);\r
        System.out.println("Pipeline Final Result: " + (success ? "APPROVED ✅" : "REJECTED ❌") + "\r
");\r
\r
        System.out.println("2. Processing Request with Unpaid Fee:");\r
        EnrollmentRequest unpaidReq = new EnrollmentRequest("Tuhina Das", true, false);\r
        pipeline.handle(unpaidReq);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 17: Chain of Responsibility Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Avoid coupling the sender of a request to its receiver by giving more than one object\r
     a chance to handle the request.\r
   - Chain the receiving objects and pass the request along the chain until an object handles it.\r
\r
2. REAL-WORLD EXAMPLES:\r
   - 'jakarta.servlet.Filter' ('FilterChain.doFilter()')\r
   - Spring Security Filter Chain\r
   - Logging Logback / Log4j Appender chains\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"How does the Chain of Responsibility pattern decouple senders and receivers?",shortAnswer:"The client sends a request to the start of the chain without needing to know which specific handler in the pipeline will satisfy the request or how many intermediate filters will inspect it.",explanation:"Promotes Open-Closed principle; new handlers can be added anywhere in the chain.",hint:"Client sends to chain head without knowing specific handling nodes.",level:"Beginner",codeExample:"chainHead.handle(request);"},{question:"What happens if no handler in the chain can process a request?",shortAnswer:"The request either drops off the end of the chain silently or is handled by a default fallback handler at the tail of the pipeline.",explanation:"Ensures graceful degradation or explicit default routing.",hint:"Falls off the end of the chain or executes a default tail handler.",level:"Intermediate",codeExample:"if (next == null) return defaultFallback();"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Chain of Responsibility: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Pipeline Request Handlers"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Decoupled request dispatching: passing HTTP requests, security tokens, and logging payloads along a chained pipeline of handler nodes."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ChainOfResponsibilityPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 012_001 Topic 17: Chain of Responsibility Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic17_chain_of_responsibility_pattern_note.txt"})}),e.jsx(a,{note:"Chain of Responsibility is how Servlet Filters and Spring Security Work! A request passes through an Auth Filter, then a Rate-Limiting Filter, then a Logging Filter before reaching your controller! Each link decides whether to pass or reject! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 18: The Template Method Pattern - Algorithm Skeletons & Hooks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class TemplateMethodPatternDemo {\r
\r
    // 1. Abstract Base Class with Template Method:\r
    public static abstract class CourseEnrollmentWorkflow {\r
\r
        // The Template Method (final to prevent algorithm distortion!):\r
        public final void enrollStudent(String studentName) {\r
            validateDetails(studentName);\r
            double baseFee = calculateTuitionFee();\r
            applyCenterDiscount(baseFee);\r
            generateIdCard(studentName);\r
            sendConfirmation(studentName);\r
            System.out.println("   >>> Enrollment Complete for " + studentName + "! ✅\r
");\r
        }\r
\r
        // Concrete common steps:\r
        private void validateDetails(String name) { System.out.println("   [1. VALIDATE]: Verified credentials for " + name); }\r
        private void generateIdCard(String name) { System.out.println("   [3. ID CARD ]: Printed RFID Card for " + name); }\r
        private void sendConfirmation(String name) { System.out.println("   [4. NOTIFY  ]: Sent Welcome Email to " + name); }\r
\r
        // Abstract Primitive Hooks (Must be implemented by subclasses):\r
        protected abstract double calculateTuitionFee();\r
        protected abstract void applyCenterDiscount(double baseFee);\r
    }\r
\r
    // Concrete Subclass 1: Barrackpore Campus\r
    public static class BarrackporeCampusEnrollment extends CourseEnrollmentWorkflow {\r
        @Override protected double calculateTuitionFee() { return 6000.0; }\r
        @Override protected void applyCenterDiscount(double fee) {\r
            System.out.println("   [2. TUITION ]: Barrackpore Hub (Applied 10% Local Discount: ₹" + (fee * 0.90) + ")");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: TEMPLATE METHOD DESIGN PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CourseEnrollmentWorkflow workflow = new BarrackporeCampusEnrollment();\r
        workflow.enrollStudent("Swadeep Paul");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 18: Template Method Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTENT:\r
   - Define the skeleton of an algorithm in an operation, deferring some steps to subclasses.\r
   - Lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.\r
\r
2. THE HOLLYWOOD PRINCIPLE:\r
   - "Don't call us, we'll call you."\r
   - High-level superclass calls low-level subclass hooks, inverting control.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"Why should the template method itself in the base class be marked with the 'final' keyword in Java?",shortAnswer:"To prevent child subclasses from overriding the master algorithm structure, guaranteeing that invariant workflow steps execute in the exact designated order.",explanation:"Protects algorithm integrity.",hint:"Prevents subclasses from altering the algorithm execution order.",level:"Intermediate",codeExample:"public final void processOrder() { step1(); step2(); }"},{question:"What is an example of the Template Method pattern in the Java Collections framework?",shortAnswer:"java.util.AbstractList (where get(int) and size() are abstract hooks, and all other methods like contains(), indexOf(), iterator() are implemented on top of them).",explanation:"Foundational skeletal implementation classes in the JDK.",hint:"AbstractList, AbstractSet, AbstractMap skeletal implementations.",level:"Intermediate",codeExample:"AbstractList provides concrete methods using abstract get() and size()."}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Template Method: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Algorithm Skeletons & Hooks"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:`The Hollywood Principle: "Don't call us, we'll call you" - fixing algorithm invariant structures while allowing subclass hook overrides.`})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"TemplateMethodPatternDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 012_001 Topic 18: Template Method Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic18_template_method_pattern_note.txt"})}),e.jsx(a,{note:"The Template Method pattern is the 'Hollywood Principle' in action! The parent class controls the master workflow step 1, 2, 3, but calls abstract hook methods implemented by children! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 012_001: GoF Design Patterns\r
 * Topic 19: Architectural Anti-Patterns - Over-Engineering & God Objects (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.patterns;\r
\r
public class AntiPatternsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 19: ARCHITECTURAL ANTI-PATTERNS CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE TOP 4 ARCHITECTURAL ANTI-PATTERNS TO AVOID:");\r
        System.out.println("  1. PREMATURE PATTERNIZATION (Over-Engineering):");\r
        System.out.println("     - Creating 15 interfaces and factories for a 20-line utility script.");\r
        System.out.println("     - Rule: Apply KISS (Keep It Simple, Stupid) and YAGNI (You Aren't Gonna Need It).\\n");\r
\r
        System.out.println("  2. GOD OBJECT (Blob Anti-Pattern):");\r
        System.out.println("     - A single monster class with 5,000 lines of code handling database, UI, and business rules.");\r
        System.out.println("     - Solution: Refactor using Single Responsibility Principle (SRP) into DAOs, Services, and Controllers.\\n");\r
\r
        System.out.println("  3. GOLDEN HAMMER (Law of the Instrument):");\r
        System.out.println("     - Forcing your favorite pattern (e.g. Singleton or Observer) onto EVERY problem even when inappropriate.\\n");\r
\r
        System.out.println("  4. CARGO CULT PROGRAMMING:");\r
        System.out.println("     - Copying design pattern boilerplate without understanding WHY the pattern is needed.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 012_001 COMPLETE: GOF DESIGN PATTERNS MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_001: GoF Design Patterns\r
Topic 19: Anti-Patterns Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS AN ANTI-PATTERN:\r
   - A common response to a recurring problem that is usually ineffective and risks being highly counterproductive.\r
\r
2. CORE GUIDING LAWS:\r
   - KISS  : Keep It Simple, Stupid.\r
   - YAGNI : You Aren't Gonna Need It.\r
   - DRY   : Don't Repeat Yourself.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"What is the 'God Object' (Blob) anti-pattern and how should it be remediated?",shortAnswer:"A God Object is a massive class that knows or does too much, accumulating hundreds of responsibilities and monopolizing system processing. It should be refactored into cohesive, single-responsibility classes (Services, DAOs, Validators).",explanation:"Major violation of Single Responsibility Principle.",hint:"A monster class that attempts to do everything across all layers.",level:"Beginner",codeExample:"Refactor GodClass into UserService, UserDao, and UserValidator."},{question:"What is 'Premature Patternization' and why is it harmful?",shortAnswer:"Introducing complex design patterns, multiple layers of abstraction, and speculative generic factories before a concrete problem exists, resulting in unreadable code, excessive cognitive load, and slowed development velocity.",explanation:"Violates KISS and YAGNI principles.",hint:"Adding unnecessary pattern complexity before a clear problem justifies it.",level:"Beginner",codeExample:"Writing 10 classes for a simple string concatenation."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_001 · Topic 19"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"GoF Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Architectural Anti-Patterns: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Over-Engineering & God Objects"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Pragmatic craftsmanship: avoiding Premature Patternization, God Objects, Golden Hammers, and Cargo Cult design in production systems."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"AntiPatternsCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"GoF Design Patterns FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 012_001 Topic 19: Anti-Patterns Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_001_topic19_antipatterns_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 1 of Segment 12! Remember: Patterns are solutions to real problems, not toys to show off! Always write the simplest code that works first (KISS / YAGNI), and refactor to patterns only when complexity demands it! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{w as T,N as a,k as b,R as c,O as d};
