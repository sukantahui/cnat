import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 5: Mocking Dependencies with Mockito - Pure Unit Isolation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class MockingDependenciesMockitoDemo {\r
\r
    public interface StudentRepository {\r
        String findStudentEmail(int studentId);\r
    }\r
\r
    public interface NotificationService {\r
        void sendEmail(String email, String message);\r
    }\r
\r
    public static class EnrollmentService {\r
        private final StudentRepository repo;\r
        private final NotificationService notifier;\r
\r
        public EnrollmentService(StudentRepository repo, NotificationService notifier) {\r
            this.repo = repo;\r
            this.notifier = notifier;\r
        }\r
\r
        public boolean enrollStudent(int studentId, String courseName) {\r
            String email = repo.findStudentEmail(studentId);\r
            if (email == null) return false;\r
            notifier.sendEmail(email, "Enrolled in " + courseName);\r
            return true;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: MOCKING DEPENDENCIES WITH MOCKITO - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY MOCKING IS MANDATORY IN UNIT TESTING:");\r
        System.out.println("  1. Determinism   : Tests never fail due to network, DB downtime, or flaky API.");\r
        System.out.println("  2. Speed         : Runs in RAM in sub-milliseconds without disk/network I/O.");\r
        System.out.println("  3. Isolation     : Tests ONLY the EnrollmentService business logic.");\r
        System.out.println("  4. Edge Triggers : Easily simulate rare DB timeouts, 500 errors, or null responses.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 5: Mocking Dependencies with Mockito\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE PURPOSE OF MOCKS:\r
   - Isolate System Under Test (SUT).\r
   - Eliminate external dependencies (DBs, Cloud APIs, Mail Servers).\r
   - Fast, repeatable, and deterministic testing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,a=[{question:"What is the difference between a Unit Test and an Integration Test regarding external dependencies?",shortAnswer:"A Unit Test tests an individual class in isolation by replacing all external collaborators with mocks; an Integration Test verifies that real components (e.g. database, HTTP services) work together correctly.",explanation:"Clear distinction between unit and integration scopes.",hint:"Unit test isolates with mocks; integration test tests real component interactions.",level:"Beginner",codeExample:"Unit Test: in-memory Mockito mocks"},{question:"Why should unit tests avoid connecting to real databases or networks?",shortAnswer:"Real databases and networks introduce latency, require test environment setup/teardown, cause flaky failures due to network hiccups, and produce non-repeatable state collisions between concurrent test runs.",explanation:"Flakiness, speed, and concurrency hazards of un-mocked I/O.",hint:"Slowness, non-determinism, and external environment fragility.",level:"Beginner",codeExample:"StudentRepository repo = Mockito.mock(StudentRepository.class);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Mocking with Mockito: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Dependency Isolation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Unit testing in isolation: why we mock external databases, REST APIs, and file systems to test business logic deterministically and lightning fast."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"MockingDependenciesMockitoDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Mockito FAQs",questions:a})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 012_006 Topic 5: Mocking Dependencies with Mockito",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic5_mocking_dependencies_mockito_note.txt"})}),e.jsx(o,{note:"Unit tests must NOT connect to a real Oracle DB or call real payment gateways! Mockito allows you to create lightweight simulated double objects so your unit tests test ONLY the class under test in pure isolation! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 6: Test Doubles Taxonomy - Dummy, Stub, Spy & Mock\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class TestDoublesMockStubSpyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: TEST DOUBLES TAXONOMY - BARRACKPORE ACADEMY");\r
        System.out.println(" EDUCATOR: SUKANTA HUI");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("1. DUMMY:");\r
        System.out.println("   - Passed around just to satisfy parameter lists; never actually used.\\n");\r
\r
        System.out.println("2. FAKE:");\r
        System.out.println("   - Working implementation but unsuitable for production (e.g. In-Memory H2 DB vs Oracle).\\n");\r
\r
        System.out.println("3. STUB:");\r
        System.out.println("   - Provides pre-configured canned answers to method calls made during test (when().thenReturn()).\\n");\r
\r
        System.out.println("4. SPY (Partial Mock):");\r
        System.out.println("   - Wraps a REAL object instance; delegates to real methods while recording invocations.\\n");\r
\r
        System.out.println("5. MOCK:");\r
        System.out.println("   - Pre-programmed with expectations which form a specification of the calls they expect to receive.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 6: Test Doubles Taxonomy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TEST DOUBLES CLASSIFICATION (Meszaros):\r
   - Dummy : Placeholder parameter.\r
   - Fake  : Working in-memory lightweight shortcut.\r
   - Stub  : Canned pre-programmed responses.\r
   - Spy   : Real object wrapper recording method calls.\r
   - Mock  : Behavioral verification of expected interactions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is the key difference between Mockito.mock() and Mockito.spy()?",shortAnswer:"mock() creates a complete dummy object where all un-stubbed methods return default values (null, 0, false); spy() wraps a real object where un-stubbed methods execute real business logic while still allowing verification and partial stubbing.",explanation:"Mock vs Spy execution behavior.",hint:"Mock returns defaults; Spy executes real implementation unless stubbed.",level:"Intermediate",codeExample:"List<String> spyList = Mockito.spy(new ArrayList<>());"},{question:"When should you use a Fake instead of a Mock?",shortAnswer:"Use a Fake (e.g. In-Memory Repository) when testing complex multi-step workflows where simulating state changes across dozens of mock method stubs becomes brittle and tedious to maintain.",explanation:"Fakes simplify stateful integration scenarios.",hint:"For stateful workflows where stubbing every method becomes overly complex.",level:"Intermediate",codeExample:"InMemoryUserRepository fakeRepo = new InMemoryUserRepository();"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Test Doubles: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Dummy, Stub, Spy & Mock"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Gerard Meszaros taxonomy: understanding the definitive differences between Dummies, Fakes, Stubs, Spies, and full Mocks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TestDoublesMockStubSpyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Mockito FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_006 Topic 6: Test Doubles Taxonomy (Mock vs Stub vs Spy)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic6_test_doubles_mock_stub_spy_note.txt"})}),e.jsx(o,{note:"Students frequently confuse Stubs, Spies, and Mocks! A Stub returns canned responses; a Spy wraps a real object and records interactions; a Mock is pre-programmed with expectations that are verified! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 7: Creating Mocks - @Mock, @InjectMocks & MockitoExtension\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class CreatingMocksInjectMocksDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CREATING MOCKS WITH @MOCK & @INJECTMOCKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> DECLARATIVE MOCKITO SETUP PATTERN (JUnit 5):");\r
        System.out.println("  @ExtendWith(MockitoExtension.class)");\r
        System.out.println("  class StudentServiceTest {\\n");\r
        System.out.println("      @Mock");\r
        System.out.println("      private StudentRepository studentRepository; // Creates simulated mock\\n");\r
        System.out.println("      @Mock");\r
        System.out.println("      private EmailNotificationService notificationService;\\n");\r
        System.out.println("      @InjectMocks");\r
        System.out.println("      private StudentService studentService; // Injects mocks into StudentService\\n");\r
        System.out.println("      @Test");\r
        System.out.println("      void testStudentEnrollment() {");\r
        System.out.println("          // Test logic here...");\r
        System.out.println("      }");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 7: Creating Mocks (@Mock & @InjectMocks)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MOCKITO ANNOTATIONS:\r
   - '@ExtendWith(MockitoExtension.class)' : Enables JUnit 5 Mockito lifecycle integration.\r
   - '@Mock'         : Creates a mock instance.\r
   - '@InjectMocks'  : Creates instance of class under test and injects '@Mock' / '@Spy' fields.\r
   - 'MockitoAnnotations.openMocks(this)' : Programmatic alternative to extension.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"How does Mockito decide how to inject mocks into an @InjectMocks target class?",shortAnswer:"Mockito attempts injection in order: 1) Constructor injection (preferred), 2) Property setter injection, 3) Field reflection injection.",explanation:"Mockito injection resolution hierarchy.",hint:"Constructor injection first, then setter injection, then field injection.",level:"Intermediate",codeExample:"@InjectMocks private OrderService service;"},{question:"What happens if you forget to add @ExtendWith(MockitoExtension.class) to your JUnit 5 test class?",shortAnswer:"The fields annotated with @Mock and @InjectMocks remain null, resulting in NullPointerException as soon as a test method attempts to access them.",explanation:"Lifecycle extension initialization requirement.",hint:"Mocks are never initialized and remain null, causing NullPointerException.",level:"Beginner",codeExample:"@ExtendWith(MockitoExtension.class)"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Mocks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Mock & @InjectMocks"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Declarative mocking setup: initializing test doubles using @Mock, injecting collaborators with @InjectMocks, and integrating via @ExtendWith(MockitoExtension.class)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CreatingMocksInjectMocksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Mockito FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 012_006 Topic 7: Creating Mocks (@Mock & @InjectMocks)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic7_creating_mocks_inject_mocks_note.txt"})}),e.jsx(o,{note:"The cleanest way to write Mockito tests in JUnit 5 is with @ExtendWith(MockitoExtension.class)! Annotate your dependencies with @Mock and your class under test with @InjectMocks — Mockito automatically injects the mocks via constructors or setters! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 8: Stubbing Method Behavior - when().thenReturn() & doThrow()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class StubbingMethodsWhenThenReturnDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: STUBBING METHOD BEHAVIOR - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. BASIC STUBBING WITH when().thenReturn():");\r
        System.out.println("  when(studentRepo.findById(101))");\r
        System.out.println("      .thenReturn(Optional.of(new Student("Swadeep Paul", "Barrackpore")));\\n");\r
\r
        System.out.println(">>> 2. STUBBING CONSECUTIVE CALLS:");\r
        System.out.println("  when(tokenService.generateToken())");\r
        System.out.println("      .thenReturn("token-1")");\r
        System.out.println("      .thenReturn("token-2");\\n");\r
\r
        System.out.println(">>> 3. STUBBING EXCEPTIONS:");\r
        System.out.println("  when(paymentGateway.charge(anyDouble()))");\r
        System.out.println("      .thenThrow(new PaymentFailedException("Insufficient Funds"));\\n");\r
\r
        System.out.println(">>> 4. VOID METHODS STUBBING:");\r
        System.out.println("  doThrow(new RuntimeException("Disk Full"))");\r
        System.out.println("      .when(fileLogger).log(anyString());");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 8: Stubbing Method Behavior\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STUBBING SYNTAX PATTERNS:\r
   - 'when(mock.method()).thenReturn(val)'\r
   - 'when(mock.method()).thenThrow(new Ex())'\r
   - 'doThrow(new Ex()).when(mock).voidMethod()'\r
   - 'any()', 'anyString()', 'anyInt()', 'eq(value)' matchers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Why does Mockito require doThrow().when(mock).method() for void methods instead of when(mock.voidMethod())?",shortAnswer:"Because void methods return nothing, so placing mock.voidMethod() inside when(...) is a Java compiler syntax error. The doThrow().when() syntax accommodates void method invocation.",explanation:"Java compiler limitation for void return types.",hint:"Void methods return nothing, making when(voidMethod()) illegal Java syntax.",level:"Intermediate",codeExample:"doThrow(new RuntimeException()).when(mock).sendEmail();"},{question:"What is the rule when using Mockito argument matchers (like anyString() or eq())?",shortAnswer:"If you use an argument matcher for one argument in a method call, ALL arguments for that method invocation must use argument matchers (using eq() for exact constants).",explanation:"Mockito argument matcher consistency rule.",hint:"Either all arguments are matchers or all are exact values.",level:"Intermediate",codeExample:'when(service.process(eq("USER"), anyInt())).thenReturn(true);'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Stubbing Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"when().thenReturn() & doThrow()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Programming mock behaviors: defining return values with Mockito.when(), simulating exceptions with doThrow(), and configuring void methods."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"StubbingMethodsWhenThenReturnDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Testing & Maven FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:k,title:"Module 012_006 Topic 8: Stubbing Methods (when, thenReturn, doThrow)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic8_stubbing_methods_when_then_return_note.txt"})}),e.jsx(o,{note:"Stubbing allows you to simulate any scenario in seconds! Use when(mock.method()).thenReturn() for standard return values, and doThrow(new SQLException()).when(mock).method() to verify how your code handles catastrophic database errors! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 9: Verifying Interactions & ArgumentCaptor\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class VerifyingInteractionsArgumentCaptorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: VERIFYING INTERACTIONS WITH MOCKITO - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. VERIFYING INVOCATION COUNTS:");\r
        System.out.println("  verify(emailService, times(1)).sendWelcomeMail("swadeep@example.com");");\r
        System.out.println("  verify(auditLogger, never()).logSecurityAlert(anyString());");\r
        System.out.println("  verify(smsService, atLeastOnce()).sendOTP(anyString());\\n");\r
\r
        System.out.println(">>> 2. VERIFYING CALL ORDER (InOrder):");\r
        System.out.println("  InOrder inOrder = inOrder(paymentRepo, auditLogger);");\r
        System.out.println("  inOrder.verify(paymentRepo).saveTransaction(any());");\r
        System.out.println("  inOrder.verify(auditLogger).logSuccess(any());\\n");\r
\r
        System.out.println(">>> 3. CAPTURING ARGUMENTS (ArgumentCaptor):");\r
        System.out.println("  ArgumentCaptor<EmailPayload> captor = ArgumentCaptor.forClass(EmailPayload.class);");\r
        System.out.println("  verify(emailService).send(captor.capture());");\r
        System.out.println("  assertEquals("Barrackpore Batch Confirmation", captor.getValue().getSubject());");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 9: Verifying Interactions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VERIFICATION METHODS:\r
   - 'verify(mock, times(n)).method()'\r
   - 'verify(mock, never()).method()'\r
   - 'verify(mock, atLeastOnce()).method()'\r
   - 'verifyNoMoreInteractions(mock)'\r
   - 'ArgumentCaptor.forClass(Class.class)' to inspect outgoing objects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"When should you use ArgumentCaptor instead of simple assertEquals()?",shortAnswer:"Use ArgumentCaptor when testing methods where the object passed to a dependency is instantiated or modified internally inside the method under test, making it impossible to pass as an expected reference beforehand.",explanation:"Capturing internally constructed arguments.",hint:"Captures objects constructed internally inside the class under test.",level:"Intermediate",codeExample:"ArgumentCaptor<Email> captor = ArgumentCaptor.forClass(Email.class);"},{question:"What is the purpose of Mockito.verifyNoMoreInteractions(mock)?",shortAnswer:"It asserts that no other unexpected interactions or method calls occurred on the mock beyond the ones explicitly verified earlier in the test.",explanation:"Strict interaction enforcement.",hint:"Guarantees no un-verified calls were made to the mock.",level:"Intermediate",codeExample:"verifyNoMoreInteractions(auditMock);"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Verifying Interactions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Mockito.verify() & Captors"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Behavioral verification: checking that methods were called exact number of times, verifying order with InOrder, and capturing arguments with ArgumentCaptor."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"VerifyingInteractionsArgumentCaptorDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Testing & Maven FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:M,title:"Module 012_006 Topic 9: Verifying Interactions & ArgumentCaptor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic9_verifying_interactions_argument_captor_note.txt"})}),e.jsx(o,{note:"Verification ensures that side-effects happened as expected! Use verify(mock, times(1)).sendEmail() to ensure an email was dispatched, and ArgumentCaptor to inspect the exact payload sent into the collaborator! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{I as T,E as a,N as b,A as c,O as d};
