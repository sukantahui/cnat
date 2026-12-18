import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 0: Why Unit Testing is Non-Negotiable in Professional Development\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class WhyUnitTestingMattersDemo {\r
\r
    public static class FeeCalculator {\r
        public static double calculateDiscountedFee(double baseFee, int attendancePercentage) {\r
            if (baseFee < 0) {\r
                throw new IllegalArgumentException("Base fee cannot be negative");\r
            }\r
            if (attendancePercentage > 90) {\r
                return baseFee * 0.80; // 20% scholarship discount for Barrackpore scholars\r
            }\r
            return baseFee;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY AUTOMATED UNIT TESTING IS NON-NEGOTIABLE");\r
        System.out.println(" EDUCATOR: SUKANTA HUI | ACADEMIC HUB: BARRACKPORE, WB");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CORE BENEFITS OF AUTOMATED UNIT TESTING:");\r
        System.out.println("  - Zero Regression Fear : Immediate validation whenever codebase changes.");\r
        System.out.println("  - Living Documentation : Tests specify exact expected software behavior.");\r
        System.out.println("  - Faster Debugging     : Pinpoints defect root cause in milliseconds.");\r
        System.out.println("  - Better Architecture  : Testable code forces clean loose coupling.\\n");\r
\r
        System.out.println(">>> 2. MANUAL SMOKE TEST (FeeCalculator):");\r
        double fee = FeeCalculator.calculateDiscountedFee(5000.0, 95);\r
        System.out.println("  Discounted Fee for 95% attendance: ₹" + fee + " (Expected: ₹4000.0)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 0: Why Unit Testing Matters\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE VALUE OF UNIT TESTING:\r
   - Regression Prevention: Catch bugs within seconds during development.\r
   - Refactoring Confidence: Modify internal algorithms knowing tests verify correctness.\r
   - Design Feedback: Code that is difficult to test indicates bad architectural design.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is a regression bug and how do automated unit tests prevent it?",shortAnswer:"A regression bug is an unexpected defect introduced into previously working features when new code or refactoring is performed. Automated unit test suites execute in seconds on every build, immediately catching regressions before code is merged.",explanation:"Primary purpose of CI/CD automated test suites.",hint:"Defect introduced into previously working features caught by automated test suites.",level:"Beginner",codeExample:"mvn clean test"},{question:"What is the FIRST principle of Unit Testing?",shortAnswer:"F.I.R.S.T.: Fast (runs in milliseconds), Independent (no test order dependency), Repeatable (same result in any environment), Self-validating (boolean pass/fail without manual inspection), Timely (written alongside or before production code).",explanation:"Standard industry test quality acronym.",hint:"Fast, Independent, Repeatable, Self-validating, Timely.",level:"Intermediate",codeExample:"// F.I.R.S.T. Principles Guide Quality Tests"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Unit Testing Matters: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Defensive Engineering"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Professional engineering standard: why automated unit tests are non-negotiable for preventing regressions, enabling fearless refactoring, and living documentation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"WhyUnitTestingMattersDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Testing FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 012_006 Topic 0: Why Unit Testing Matters",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic0_why_unit_testing_matters_note.txt"})}),e.jsx(s,{note:"Welcome to the final module of the entire Java Core curriculum! In professional software development, un-tested code is considered broken by design! Unit tests act as an automated safety net, ensuring changes made by one developer do not break existing business logic! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 1: JUnit 5 Architecture - Platform, Jupiter & Vintage\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class JUnit5ArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JUNIT 5 THREE-TIER ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> JUNIT 5 = JUnit Platform + JUnit Jupiter + JUnit Vintage\\n");\r
\r
        System.out.println("1. JUnit Platform:");\r
        System.out.println("   - Foundation for launching testing frameworks on the JVM.");\r
        System.out.println("   - Standard TestEngine API used by IDEs (IntelliJ, Eclipse, VS Code) and build tools (Maven, Gradle).\\n");\r
\r
        System.out.println("2. JUnit Jupiter:");\r
        System.out.println("   - The modern programming and extension model for JUnit 5.");\r
        System.out.println("   - Provides @Test, @BeforeEach, Assertions, Parameterized tests, and Jupiter TestEngine.\\n");\r
\r
        System.out.println("3. JUnit Vintage:");\r
        System.out.println("   - TestEngine to execute legacy JUnit 3 and JUnit 4 tests seamlessly on the Platform.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 1: JUnit 5 Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JUNIT 5 ARCHITECTURAL BREAKDOWN:\r
   - JUnit Platform : Engine launcher, IDE integration, CLI runner.\r
   - JUnit Jupiter  : Modern Java 8+ annotations, assertions, extensions.\r
   - JUnit Vintage  : Backward compatibility runner for JUnit 3 & 4.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why did JUnit 5 separate the test engine into Platform and Jupiter?",shortAnswer:"To decouple the test discovery/execution runtime (Platform) from the authoring programming model (Jupiter), allowing third-party testing frameworks (Spock, TestNG, Cucumber) to run seamlessly on the same unified platform.",explanation:"Modular extensible design of JUnit 5.",hint:"Decouples test execution runtime from authoring framework API.",level:"Intermediate",codeExample:"org.junit.jupiter.api.Test vs org.junit.platform.launcher.Launcher"},{question:"What is the purpose of the JUnit Vintage module?",shortAnswer:"JUnit Vintage provides a TestEngine that allows legacy JUnit 3 and JUnit 4 test suites to run alongside modern JUnit 5 tests without rewriting existing test classes.",explanation:"Backward compatibility layer.",hint:"Runs legacy JUnit 3/4 tests on JUnit 5 Platform.",level:"Beginner",codeExample:"junit-vintage-engine dependency in pom.xml"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JUnit 5 Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Platform, Jupiter & Vintage"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Decoupled test engine: understanding the 3 sub-projects of JUnit 5 (JUnit Platform, JUnit Jupiter test engine, and JUnit Vintage backward compatibility)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"JUnit5ArchitectureDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Testing FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_006 Topic 1: JUnit 5 Architecture (Platform, Jupiter, Vintage)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic1_junit5_architecture_platform_jupiter_vintage_note.txt"})}),e.jsx(s,{note:"JUnit 5 was completely redesigned into three distinct modules: JUnit Platform (the execution runner on JVM/IDEs), JUnit Jupiter (the modern programming model and annotations), and JUnit Vintage (backward compatibility for JUnit 3 and 4 tests)! — Sukanta Hui"})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 2: Core JUnit 5 Annotations - @Test, @BeforeEach, @AfterEach & Lifecycle\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class CoreJUnit5LifecycleAnnotationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CORE JUNIT 5 LIFECYCLE ANNOTATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> JUNIT 5 LIFECYCLE SEQUENCE FOR EACH TEST RUN:");\r
        System.out.println("  1. @BeforeAll  : Executed ONCE before any test (Must be static by default).");\r
        System.out.println("  2.   @BeforeEach : Executed before EACH @Test method (Fresh state initialization).");\r
        System.out.println("  3.     @Test     : The actual test execution method.");\r
        System.out.println("  4.   @AfterEach  : Executed after EACH @Test method (State cleanup).");\r
        System.out.println("  5. @AfterAll   : Executed ONCE after all tests complete (Resource teardown).\\n");\r
\r
        System.out.println(">>> ADDITIONAL KEY ANNOTATIONS:");\r
        System.out.println("  - @DisplayName("Human readable description for test reports")");\r
        System.out.println("  - @Disabled("Ignored temporarily due to ongoing refactoring")");\r
        System.out.println("  - @Tag("fast" / "slow" / "smoke") for test filtering.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 2: Core JUnit 5 Annotations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JUNIT 5 LIFECYCLE:\r
   - '@BeforeAll'  : Runs once before all tests (static).\r
   - '@BeforeEach' : Runs before every test method.\r
   - '@Test'       : Marks a method as a test.\r
   - '@AfterEach'  : Runs after every test method.\r
   - '@AfterAll'   : Runs once after all tests complete (static).\r
   - '@DisplayName': Custom human-friendly test title.\r
   - '@Disabled'   : Skips test execution.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why does JUnit create a NEW instance of the test class for each @Test method by default?",shortAnswer:"To enforce test isolation and prevent side-effects or shared mutable state from leaking between test methods. This lifecycle mode is called PER_METHOD (can be changed to PER_CLASS via @TestInstance).",explanation:"Test isolation guarantee in JUnit.",hint:"Ensures complete isolation between test methods with no shared state leaks.",level:"Intermediate",codeExample:"@TestInstance(TestInstance.Lifecycle.PER_CLASS)"},{question:"What is the difference between JUnit 4 @Before and JUnit 5 @BeforeEach?",shortAnswer:"JUnit 4 used @Before and @After; JUnit 5 renamed them to @BeforeEach and @AfterEach for crystal clear semantic clarity, while replacing @BeforeClass and @AfterClass with @BeforeAll and @AfterAll.",explanation:"JUnit 4 to JUnit 5 migration rename.",hint:"@Before became @BeforeEach; @BeforeClass became @BeforeAll.",level:"Beginner",codeExample:"@BeforeEach void setUp() { ... }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core JUnit 5 Annotations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@Test, @BeforeEach & Lifecycle"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Test lifecycle management: mastering @Test, @BeforeEach, @AfterEach, @BeforeAll, @AfterAll, @DisplayName, and @Disabled."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CoreJUnit5LifecycleAnnotationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Testing FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 012_006 Topic 2: Core JUnit 5 Lifecycle Annotations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic2_core_junit5_lifecycle_annotations_note.txt"})}),e.jsx(s,{note:"Note the difference between @BeforeEach (runs before EVERY individual test method) and @BeforeAll (runs once per test class before all tests and must be static by default)! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 3: JUnit 5 Assertions - assertEquals, assertThrows, assertTimeout & assertAll\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class JUnit5AssertionsGroupedExecutionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: JUNIT 5 ASSERTION TOOLKIT - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. VALUE ASSERTIONS (org.junit.jupiter.api.Assertions):");\r
        System.out.println("  - assertEquals(expected, actual, "Failure message")");\r
        System.out.println("  - assertTrue(condition), assertFalse(condition)");\r
        System.out.println("  - assertNull(object), assertNotNull(object)\\n");\r
\r
        System.out.println(">>> 2. EXCEPTION ASSERTIONS:");\r
        System.out.println("  - assertThrows(IllegalArgumentException.class, () -> service.calculate(-1));\\n");\r
\r
        System.out.println(">>> 3. TIMEOUT ASSERTIONS:");\r
        System.out.println("  - assertTimeout(Duration.ofMillis(100), () -> heavyAlgorithm());\\n");\r
\r
        System.out.println(">>> 4. GROUPED ASSERTIONS (assertAll):");\r
        System.out.println("  assertAll("Student Verification",");\r
        System.out.println("      () -> assertEquals("Tuhina Das", student.getName()),");\r
        System.out.println("      () -> assertEquals("Barrackpore", student.getCenter()),");\r
        System.out.println("      () -> assertTrue(student.getScore() > 90)");\r
        System.out.println("  );");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 3: JUnit 5 Assertions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE JUNIT 5 ASSERTIONS:\r
   - 'assertEquals(expected, actual)'\r
   - 'assertThrows(ExpectedException.class, Executable)'\r
   - 'assertTimeout(Duration, Executable)'\r
   - 'assertAll(heading, Executable...)' : Runs all assertions and reports all failures together.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why is assertAll() superior to multiple sequential assertEquals() statements?",shortAnswer:"Sequential assertions fail-fast on the first failure, hiding subsequent errors. assertAll() executes every assertion in the group and produces a consolidated report detailing all failures simultaneously.",explanation:"Grouped assertions in JUnit 5.",hint:"Executes all assertions and reports all failures together rather than aborting at the first error.",level:"Intermediate",codeExample:"assertAll(() → assertEquals(a, b), () → assertTrue(c));"},{question:"How do you test that a specific exception is thrown in JUnit 5?",shortAnswer:"Using Assertions.assertThrows(ExceptionClass.class, () → executableMethod()), which returns the thrown exception instance for further assertions on its message or cause.",explanation:"JUnit 5 lambda-based exception testing.",hint:"assertThrows takes the expected Exception class and an executable lambda.",level:"Beginner",codeExample:"IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () → calc(-1));"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JUnit 5 Assertions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"assertEquals, assertThrows & assertAll"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Comprehensive assertion toolkit: validating values with assertEquals, verifying exceptions with assertThrows, timeouts with assertTimeout, and grouped execution with assertAll."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"JUnit5AssertionsGroupedExecutionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Testing FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 012_006 Topic 3: JUnit 5 Assertions & Grouped Execution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic3_junit5_assertions_grouped_execution_note.txt"})}),e.jsx(s,{note:"In JUnit 5, assertAll() is a game-changer! In traditional testing, if the first assertion fails, subsequent assertions never run. assertAll() executes ALL assertions and reports all failures together in a single consolidated report! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
 * Topic 4: Parameterized Tests with @ParameterizedTest and Data Sources\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.testing;\r
\r
public class ParameterizedTestsSourcesDemo {\r
\r
    public static class StringUtils {\r
        public static boolean isPalindrome(String s) {\r
            if (s == null) return false;\r
            String cleaned = s.replaceAll("\\\\s+", "").toLowerCase();\r
            return new StringBuilder(cleaned).reverse().toString().equals(cleaned);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PARAMETERIZED TESTS IN JUNIT 5 - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. @ValueSource EXAMPLE:");\r
        System.out.println("  @ParameterizedTest");\r
        System.out.println("  @ValueSource(strings = {"radar", "madam", "level", "rotor"})");\r
        System.out.println("  void testPalindromes(String word) {");\r
        System.out.println("      assertTrue(StringUtils.isPalindrome(word));");\r
        System.out.println("  }\\n");\r
\r
        System.out.println(">>> 2. @CsvSource EXAMPLE (Input vs Expected):");\r
        System.out.println("  @ParameterizedTest");\r
        System.out.println("  @CsvSource({");\r
        System.out.println("      "radar, true",");\r
        System.out.println("      "java, false",");\r
        System.out.println("      "noon, true"");\r
        System.out.println("  })");\r
        System.out.println("  void testWithCsv(String word, boolean expected) {");\r
        System.out.println("      assertEquals(expected, StringUtils.isPalindrome(word));");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_006: JUnit 5, Mockito, Clean Code & Maven\r
Topic 4: Parameterized Tests\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DATA SOURCE ANNOTATIONS:\r
   - '@ValueSource(ints = {...}, strings = {...})' : Simple primitive/String array.\r
   - '@CsvSource({"1, 2, 3", "10, 20, 30"})'  : Comma-separated values mapped to params.\r
   - '@MethodSource("provideData")'             : Stream/Collection provider method.\r
   - '@EnumSource(ChronoUnit.class)'             : Runs test for all enum constants.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"When should you use @MethodSource over @ValueSource in JUnit 5?",shortAnswer:"Use @MethodSource when tests require complex objects, dynamically generated streams of arguments (Stream<Arguments>), or multi-parameter combinations that cannot be expressed as simple compile-time literals.",explanation:"Method source provides dynamic stream of Arguments.",hint:"For complex objects or multi-argument combinations beyond simple literals.",level:"Intermediate",codeExample:"static Stream<Arguments> provideData() { return Stream.of(Arguments.of(1, 2)); }"},{question:"What dependency is required in Maven pom.xml to use @ParameterizedTest?",shortAnswer:"junit-jupiter-params (org.junit.jupiter:junit-jupiter-params).",explanation:"JUnit 5 parameterized tests artifact.",hint:"junit-jupiter-params artifact.",level:"Beginner",codeExample:"<artifactId>junit-jupiter-params</artifactId>"}];function U(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JUnit 5, Mockito & Clean Code"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parameterized Tests: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"@ParameterizedTest & Sources"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Data-driven testing: running a single test method against diverse data inputs using @ValueSource, @CsvSource, @MethodSource, and @EnumSource."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"ParameterizedTestsSourcesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JUnit 5 & Mockito FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:E,title:"Module 012_006 Topic 4: Parameterized Tests (@ValueSource, @CsvSource)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_006_topic4_parameterized_tests_sources_note.txt"})}),e.jsx(s,{note:"Instead of writing 10 duplicate test methods for 10 inputs, @ParameterizedTest allows you to write one test method and feed it an array or CSV stream of test cases! Notice how @CsvSource lets you supply both input and expected result! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{v as T,J as a,w as b,I as c,k as d};
