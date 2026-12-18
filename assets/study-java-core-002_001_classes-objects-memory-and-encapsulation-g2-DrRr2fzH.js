import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{T as a,F as n,P as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 10: Encapsulation Principle: Bundling Data and Methods into a Single Unit\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: The Capsule & The Invariant Fortress\r
 * ----------------------------------------------------------------------------\r
 * 1. What is Encapsulation?\r
 *    - The foundational Object-Oriented principle of bundling state (fields) and\r
 *      the behaviors (methods) that operate on that state into a single cohesive unit (Class).\r
 *    - It establishes a protective boundary (the "Capsule Shell") that prevents\r
 *      direct external access to internal data, exposing only a controlled, validated\r
 *      public API.\r
 *\r
 * 2. The Two Core Pillars of Encapsulation:\r
 *    - Pillar 1: Bundling (Data + Code in one entity).\r
 *    - Pillar 2: Data Hiding & Guarded Invariants (Restricting direct field access).\r
 *\r
 * 3. What is a Class Invariant?\r
 *    - A condition or business rule that must hold true for the object at all times\r
 *      (e.g., "Account balance cannot be negative", "Student marks must be 0 to 100",\r
 *      "Account number cannot change once created").\r
 *    - Encapsulation ensures that only the class's own methods can mutate state,\r
 *      guaranteeing that invariants can never be violated by outside code.\r
 *\r
 * 4. Architectural Benefits:\r
 *    - Maintainability : Internal implementation details can change without breaking client code.\r
 *    - Security & Safety: Invalid, corrupted, or malicious values are rejected at the gate.\r
 *    - Auditability    : All state mutations can be logged, validated, and monitored centrally.\r
 *    - Loose Coupling  : Clients interact with contracts (methods), not physical field layouts.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.time.LocalDateTime;\r
import java.time.format.DateTimeFormatter;\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class EncapsulationPrincipleDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Part 1: THE BAD APPROACH - Unencapsulated Class (Public Fields)\r
    // ------------------------------------------------------------------------\r
    public static class UnencapsulatedStudentAccount {\r
        // Vulnerable: Any outside class can directly overwrite these fields!\r
        public int accountId;\r
        public String studentName;\r
        public double balanceInr;\r
        public String branch;\r
\r
        public UnencapsulatedStudentAccount(int accountId, String studentName, double balanceInr, String branch) {\r
            this.accountId = accountId;\r
            this.studentName = studentName;\r
            this.balanceInr = balanceInr;\r
            this.branch = branch;\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Part 2: THE GOOD APPROACH - Well-Encapsulated Domain Entity (Capsule)\r
    // ------------------------------------------------------------------------\r
    public static class EncapsulatedStudentAccount {\r
\r
        // --- 1. Private Internal State (Hidden Data) ---\r
        private final int accountId;                 // Immutable identifier\r
        private String studentName;                  // Guarded mutable state\r
        private final String campusBranch;           // Immutable campus location\r
        private double balanceInr;                   // Guarded financial balance (Invariant: balance >= 0)\r
        private final List<String> transactionAuditLog; // Encapsulated collection\r
\r
        // --- 2. Guarded Constructor (Establishes Initial Invariants) ---\r
        public EncapsulatedStudentAccount(int accountId, String studentName, String campusBranch, double initialDepositInr) {\r
            if (accountId <= 0) {\r
                throw new IllegalArgumentException("Account ID must be strictly positive.");\r
            }\r
            if (studentName == null || studentName.trim().isEmpty()) {\r
                throw new IllegalArgumentException("Student name cannot be null or blank.");\r
            }\r
            if (campusBranch == null || campusBranch.trim().isEmpty()) {\r
                throw new IllegalArgumentException("Campus branch is mandatory.");\r
            }\r
            if (initialDepositInr < 0.0) {\r
                throw new IllegalArgumentException("Initial deposit cannot be negative.");\r
            }\r
\r
            this.accountId = accountId;\r
            this.studentName = studentName.trim();\r
            this.campusBranch = campusBranch.trim();\r
            this.balanceInr = initialDepositInr;\r
            this.transactionAuditLog = new ArrayList<>();\r
\r
            recordAuditEntry("Account opened with initial deposit: ₹" + String.format("%.2f", initialDepositInr));\r
        }\r
\r
        // --- 3. Guarded Mutator Methods (Preserving Invariants) ---\r
        public boolean depositStipend(double amountInr, String sourceDescription) {\r
            if (amountInr <= 0.0) {\r
                System.out.println("  [Deposit REJECTED] Deposit amount must be positive. Attempted: ₹" + amountInr);\r
                return false;\r
            }\r
            this.balanceInr += amountInr;\r
            recordAuditEntry("Deposit (+): ₹" + String.format("%.2f", amountInr) + " from " + sourceDescription);\r
            System.out.printf("  [Deposit Confirmed] ₹%,.2f credited to %s | New Balance: ₹%,.2f\\n",\r
                    amountInr, this.studentName, this.balanceInr);\r
            return true;\r
        }\r
\r
        public boolean withdrawFunds(double amountInr, String purpose) {\r
            if (amountInr <= 0.0) {\r
                System.out.println("  [Withdrawal REJECTED] Amount must be positive.");\r
                return false;\r
            }\r
            // Domain Invariant: Balance cannot drop below 0\r
            if (amountInr > this.balanceInr) {\r
                System.out.printf("  [Withdrawal REJECTED] Invariant Guard: Insufficient balance! Requested: ₹%,.2f | Available: ₹%,.2f\\n",\r
                        amountInr, this.balanceInr);\r
                return false;\r
            }\r
            this.balanceInr -= amountInr;\r
            recordAuditEntry("Withdrawal (-): ₹" + String.format("%.2f", amountInr) + " for " + purpose);\r
            System.out.printf("  [Withdrawal Approved] ₹%,.2f debited for %s (%s) | Remaining Balance: ₹%,.2f\\n",\r
                    amountInr, this.studentName, purpose, this.balanceInr);\r
            return true;\r
        }\r
\r
        public void updateStudentName(String newName) {\r
            if (newName == null || newName.trim().isEmpty()) {\r
                System.out.println("  [Update Rejected] Name cannot be blank.");\r
                return;\r
            }\r
            String oldName = this.studentName;\r
            this.studentName = newName.trim();\r
            recordAuditEntry("Name updated from '" + oldName + "' to '" + this.studentName + "'");\r
        }\r
\r
        // --- 4. Controlled Accessors (Safe Data Exposure) ---\r
        public int getAccountId() { return accountId; }\r
        public String getStudentName() { return studentName; }\r
        public String getCampusBranch() { return campusBranch; }\r
        public double getBalanceInr() { return balanceInr; }\r
\r
        // Defensive copy / unmodifiable view of internal collection\r
        public List<String> getTransactionAuditLog() {\r
            return Collections.unmodifiableList(this.transactionAuditLog);\r
        }\r
\r
        // --- 5. Internal Private Helper (Implementation Detail Hidden) ---\r
        private void recordAuditEntry(String description) {\r
            DateTimeFormatter dtf = DateTimeFormatter.ofPattern("dd-MMM HH:mm:ss");\r
            String timestamp = LocalDateTime.now().format(dtf);\r
            this.transactionAuditLog.add("[" + timestamp + "] " + description);\r
        }\r
\r
        public void printAccountSummary() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | Account ID      : ACC-%05d                                |\\n", accountId);\r
            System.out.printf("  | Account Holder  : %-42s |\\n", studentName);\r
            System.out.printf("  | Campus Branch   : %-42s |\\n", campusBranch);\r
            System.out.printf("  | Secured Balance : ₹%-42.2f |\\n", balanceInr);\r
            System.out.printf("  | Audit Log Items : %-42d |\\n", transactionAuditLog.size());\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Demonstrating the Power of Encapsulation vs Corruption\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: THE ENCAPSULATION PRINCIPLE & INVARIANT GUARDS");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: The Vulnerability of Unencapsulated Code\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: The Danger of Unencapsulated Classes (Direct Field Access)");\r
        UnencapsulatedStudentAccount brokenAccount = new UnencapsulatedStudentAccount(\r
                101, "Swadeep Paul", 5000.00, "Barrackpore"\r
        );\r
\r
        System.out.println("  Initial Balance: ₹" + brokenAccount.balanceInr);\r
        System.out.println("  Malicious or buggy external code executes: brokenAccount.balanceInr = -99999.00;");\r
        brokenAccount.balanceInr = -99999.00; // Directly corrupted! No validation, no audit log!\r
        brokenAccount.studentName = "";        // Invalid empty name!\r
        brokenAccount.accountId = -55;         // Corrupted primary key!\r
\r
        System.out.println("  [CORRUPTED STATE] Account ID: " + brokenAccount.accountId\r
                + " | Name: '" + brokenAccount.studentName + "' | Balance: ₹" + brokenAccount.balanceInr);\r
        System.out.println("  Result: System integrity is completely destroyed because data is unprotected!\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: The Safety of Well-Encapsulated Classes\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 2: The Fortress of Encapsulation (Guarded Invariants)");\r
        EncapsulatedStudentAccount secureAccount = new EncapsulatedStudentAccount(\r
                1001, "Swadeep Paul", "Barrackpore Academy", 12000.00\r
        );\r
\r
        secureAccount.printAccountSummary();\r
\r
        System.out.println("\\nExecuting guarded business behaviors through public API:");\r
        secureAccount.depositStipend(5500.00, "State Merit Scholarship");\r
        secureAccount.withdrawFunds(3200.00, "Java Certification Exam Voucher");\r
\r
        // Attempting an illegal operation that violates the invariant\r
        System.out.println("\\nAttempting illegal withdrawal of ₹50,000 (Exceeds available balance):");\r
        secureAccount.withdrawFunds(50000.00, "Luxury Vacation");\r
\r
        // Attempting illegal negative deposit\r
        System.out.println("\\nAttempting illegal negative deposit of -₹5,000:");\r
        secureAccount.depositStipend(-5000.00, "Corrupt Credit");\r
\r
        secureAccount.printAccountSummary();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Inspecting Encapsulated Audit Log (Immutable View)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Verifying Encapsulated Audit Trail (Defensive Collection)");\r
        System.out.println("Transaction History recorded automatically inside the capsule:");\r
        for (String entry : secureAccount.getTransactionAuditLog()) {\r
            System.out.println("    " + entry);\r
        }\r
\r
        System.out.println("\\nTesting immutability of audit log view (Attempting to clear externally):");\r
        try {\r
            secureAccount.getTransactionAuditLog().clear();\r
        } catch (UnsupportedOperationException uoe) {\r
            System.out.println("  [SECURITY GUARD] External attempt to tamper with audit log REJECTED! (UnsupportedOperationException)");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" ENCAPSULATION PRINCIPLE DEMONSTRATION COMPLETE - BARRACKPORE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 10: Encapsulation Principle: Bundling Data and Methods into a Single Unit\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENCAPSULATION DEFINED:\r
   - The foundational Object-Oriented principle of bundling state (fields)\r
     and behaviors (methods) into a single cohesive unit (Class).\r
   - Establishes a protective boundary (Capsule) that hides internal\r
     implementation details and protects invariants from external corruption.\r
\r
2. THE TWO PILLARS OF ENCAPSULATION:\r
   -----------------------------------------------------------------------------\r
   PILLAR 1: DATA BUNDLING\r
             - Combining data and the methods that operate on that data\r
               into one cohesive class entity.\r
   PILLAR 2: DATA HIDING & GUARDED INVARIANTS\r
             - Declaring fields \`private\` and exposing access only through\r
               controlled, validated public methods (Accessors/Mutators).\r
   -----------------------------------------------------------------------------\r
\r
3. WHAT IS A CLASS INVARIANT?\r
   - A fundamental business rule that must ALWAYS evaluate to true for an object\r
     (e.g., \`balance >= 0\`, \`studentId > 0\`, \`email != null\`).\r
   - Encapsulation ensures that invalid transitions are rejected at the door.\r
\r
4. DANGER OF PUBLIC FIELDS (UNENCAPSULATED CLASSES):\r
   - External code can directly corrupt state: \`account.balance = -999999.0;\`.\r
   - Zero validation, zero security check, zero audit logging.\r
   - Any internal change breaks all external client callers.\r
\r
5. DEFENSIVE PRACTICES IN ENCAPSULATED DESIGN:\r
   a) Declare all instance fields \`private\`.\r
   b) Validate all parameters in constructors and setters (Fail-Fast).\r
   c) Return unmodifiable views or defensive copies for collections/mutable objects.\r
   d) Provide rich domain methods ("Tell, Don't Ask") rather than anemic getters/setters.\r
\r
6. SUKANTA HUI'S CAPSULE MANIFESTO:\r
   - "A class without encapsulation is a house without walls.\r
      Declare private state, guard every entrance with validation,\r
      and let your domain methods defend your business invariants."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is the Encapsulation Principle in Object-Oriented Programming?",shortAnswer:"The bundling of state (data fields) and behaviors (methods) into a single cohesive unit (Class) while restricting direct external access to internal data.",explanation:"Encapsulation combines data and the code that manipulates that data into a protective capsule. It shields internal representation from outside interference and misuse, exposing only a validated, controlled public API.",hint:"Think of a medicinal capsule wrapping active ingredients.",level:"Beginner",codeExample:`public class EncapsulatedAccount {
    private double balance; // Hidden data
    public void deposit(double amt) { if (amt > 0) balance += amt; } // Guarded behavior
}`},{question:"What are the two foundational pillars of Encapsulation?",shortAnswer:"1. Data Bundling (combining fields and methods in one class), and 2. Data Hiding (restricting direct field access using access modifiers).",explanation:"Bundling without data hiding is incomplete (e.g. public fields). True encapsulation requires both: grouping related fields and methods together, AND hiding internal fields behind private access modifiers.",hint:"Cohesion (bundling) + Protection (data hiding).",level:"Intermediate",codeExample:"// True Encapsulation = Private Fields + Public Guarded Methods"},{question:"What is a 'Class Invariant' in software architecture?",shortAnswer:"A business rule or condition that must always evaluate to true for an object throughout its entire lifecycle.",explanation:"For example, in a Bank Account, 'balance >= 0' and 'accountNumber > 0' are class invariants. Encapsulation guarantees invariants because only the class's own methods can mutate state, rejecting any invalid transition.",hint:"An unshakeable rule that an object must never break.",level:"Intermediate",codeExample:`public boolean withdraw(double amount) {
    if (amount > this.balance) return false; // Defends the invariant: balance >= 0
    this.balance -= amount;
    return true;
}`},{question:"Why are public instance variables considered a serious violation of Encapsulation?",shortAnswer:"They allow external code to directly mutate fields to invalid or corrupted values without validation, logging, or invariant checking.",explanation:"With 'public double balance', any class in the entire application can write 'account.balance = -999999.0;'. There is zero validation, zero security check, zero audit logging, and no way to change internal storage format without breaking client code.",hint:"Direct access destroys safety and tight-couples client code to field layout.",level:"Beginner",codeExample:`// DANGEROUS UNENCAPSULATED CLASS:
public class BadAccount {
    public double balance; // Anyone can set negative balance!
}`},{question:"How does Encapsulation improve system maintainability and evolvability?",shortAnswer:"Internal field representations can be refactored or optimized without breaking any client code calling the public API.",explanation:"If you change internal storage from 'double balanceInr' to 'BigDecimal balanceCents' or an encrypted byte array, client code calling 'account.deposit(100.0)' or 'account.getBalance()' remains 100% untouched and functioning.",hint:"Hiding implementation details allows changing them freely.",level:"Intermediate",codeExample:"// Internal refactoring: 'balance' changed to 'BigDecimal', getters/setters maintain double API contract"},{question:"What is the difference between Encapsulation and Data Hiding?",shortAnswer:"Encapsulation is the broader concept of bundling data and code into a capsule; Data Hiding is the specific mechanism of making fields private.",explanation:"Data Hiding is a subset/technique within Encapsulation. Encapsulation wraps data and methods together; Data Hiding restricts visibility of internal fields to prevent direct manipulation.",hint:"Encapsulation is the capsule; Data Hiding is the opaque shell.",level:"Intermediate",codeExample:"// Encapsulation = Structure (Class) + Protection (private fields)"},{question:"How does Encapsulation enable centralized Audit Logging and Event Dispatching?",shortAnswer:"Because all state modifications flow through specific methods, logging and notifications can be recorded in one central place.",explanation:"When fields are private, every deposit, withdrawal, or name change passes through its designated method. You can add timestamped audit logs, database writes, or Kafka events in that single method without modifying client callers.",hint:"Single point of mutation enables single point of observation.",level:"Intermediate",codeExample:`public void updateEmail(String email) {
    validate(email);
    this.email = email;
    auditLogger.log("Email changed to: " + email); // Centralized audit!
}`},{question:"What is the 'Tell, Don't Ask' principle in relation to Encapsulation?",shortAnswer:"Tell the object what behavior to execute, rather than asking for its data and manipulating it externally.",explanation:"Instead of querying an object's balance and calculating fees outside the class, invoke an instance method on the object ('account.applyMonthlyFee()') so the object manages its own state and invariants internally.",hint:"Delegate behavior to the object owning the data.",level:"Intermediate",codeExample:`// BAD (Ask): if (acc.getBalance() > 100) acc.setBalance(acc.getBalance() - 100);
// GOOD (Tell): acc.payFee(100.0);`},{question:"What is an 'Anemic Domain Model' anti-pattern?",shortAnswer:"A class that has private fields with simple getters and setters for everything but contains no real domain logic or validation.",explanation:"Coined by Martin Fowler, an anemic domain model looks encapsulated on the surface (private fields + getters/setters), but is effectively equivalent to public fields because anyone can set any value without business logic or invariant enforcement.",hint:"A dumb data holder pretending to be an encapsulated object.",level:"Advanced",codeExample:"// Anemic Model: Class with zero logic, just getters and setters for every field"},{question:"How does returning an unmodifiable collection protect encapsulation?",shortAnswer:"It prevents external callers from calling .add(), .remove(), or .clear() on the object's internal collection.",explanation:"Returning 'Collections.unmodifiableList(this.auditLog)' returns a read-only decorator. Any attempt by external code to mutate the list throws an UnsupportedOperationException, preserving internal state integrity.",hint:"Wraps internal collections in read-only armor.",level:"Intermediate",codeExample:`public List<String> getAuditLog() {
    return Collections.unmodifiableList(this.auditLog);
}`},{question:"Can an encapsulated class have package-private (default) or protected helper methods?",shortAnswer:"Yes. Encapsulation does not mean everything must be strictly public or private; it means access is intentionally constrained to the appropriate architectural boundary.",explanation:"Package-private helper methods can collaborate with related classes in the same package (Subsystem Encapsulation) while remaining completely hidden from external packages.",hint:"Tiered access boundaries support layered encapsulation.",level:"Intermediate",codeExample:"void internalRecalculate() { ... } // Package-private collaboration method"},{question:"How does the 'final' keyword on class fields reinforce Encapsulation?",shortAnswer:"It guarantees that the field pointer or primitive value cannot be reassigned after construction, making the baseline identity immutable.",explanation:"Declaring fields like 'private final int accountId;' ensures that even other methods inside the class cannot accidentally alter the primary key after construction.",hint:"Freezes field assignment to constructor time.",level:"Beginner",codeExample:"private final int accountId; // Assigned once in constructor, forever immutable"},{question:"What is 'Defensive Copying' and when is it required for encapsulated fields?",shortAnswer:"Creating a duplicate of a mutable object when receiving it in a constructor or returning it from a getter.",explanation:"If a class holds a mutable object (like java.util.Date or an array), returning the direct reference gives the caller an external alias that bypasses encapsulation. Returning a cloned/copied instance seals the boundary.",hint:"Never share raw references to internal mutable dependencies.",level:"Intermediate",codeExample:`public Date getBirthDate() {
    return new Date(this.birthDate.getTime()); // Defensive Copy
}`},{question:"Can a constructor violate Encapsulation if it does not validate parameters?",shortAnswer:"Yes! If a constructor accepts corrupted arguments without validation, the object is born in an invalid state, violating class invariants.",explanation:"The constructor is the primary gateway to object instantiation. Constructors must validate all parameters and throw IllegalArgumentException if arguments violate domain invariants.",hint:"Object invariants must be established at birth.",level:"Beginner",codeExample:`public Account(int id, double balance) {
    if (id <= 0 || balance < 0) throw new IllegalArgumentException("Invalid account parameters!");
    this.id = id; this.balance = balance;
}`},{question:"What is 'Law of Demeter' (Principle of Least Knowledge) in relation to Encapsulation?",shortAnswer:"A design guideline stating that a method should only invoke methods on its own fields, parameters, created objects, or 'this', avoiding train wrecks like 'a.getB().getC().getD().doSomething()'.",explanation:"Method chaining across multiple unrelated objects leaks structural internal details of foreign classes. Encapsulating delegations ('a.doSomethingOnD()') respects architectural boundaries.",hint:"Talk only to your immediate friends, not strangers.",level:"Advanced",codeExample:`// BAD (Train Wreck): student.getAddress().getCity().getZipCode().format();
// GOOD (Demeter): student.getFormattedZipCode();`},{question:"How does Java 9+ Module System (JPMS) take Encapsulation to the architectural package level?",shortAnswer:"JPMS allows packages to be completely hidden inside a module, preventing external modules from accessing public classes unless explicitly 'exported'.",explanation:"Before Java 9, a 'public' class was accessible to any JAR on the classpath. JPMS strong encapsulation enforces that 'public' means public only within the module unless declared in 'module-info.java' with 'exports'.",hint:"Strong module-level encapsulation across JAR boundaries.",level:"Advanced",codeExample:`// module-info.java:
module com.academy.finance {
    exports com.academy.finance.api; // Internal impl packages stay hidden!
}`},{question:"How does Encapsulation prevent Race Conditions in multi-threaded programming?",shortAnswer:"By routing all state mutations through synchronized methods or atomic primitives, preventing unsynchronized external thread updates.",explanation:"If fields are public, Thread 1 and Thread 2 can write to them concurrently without locks. Encapsulating fields behind synchronized mutator methods guarantees thread-safe mutual exclusion.",hint:"Encapsulated methods control the concurrency synchronization contract.",level:"Intermediate",codeExample:`public synchronized void credit(double amount) {
    this.balance += amount; // Synchronized state mutation
}`},{question:"What is the difference between a 'Read-Only' property and an 'Immutable Object'?",shortAnswer:"A read-only property has a getter but no setter (state may still change internally); an immutable object's entire state can never change after construction.",explanation:"In an account, 'balance' is a read-only property (no 'setBalance' method, only 'getBalance()'), but balance changes via 'deposit()' and 'withdraw()'. An immutable object (like String) never changes at all.",hint:"Read-only interface vs unchangeable entity.",level:"Intermediate",codeExample:"public double getBalance() { return this.balance; } // Read-only accessor for mutable balance"},{question:"Why should setters avoid blindly assigning parameters without validation?",shortAnswer:"Because unvalidated setters turn private fields into de facto public fields, destroying data integrity.",explanation:"Writing 'public void setAge(int age) { this.age = age; }' allows setting age to -500. Adding validation ('if (age < 0 || age > 130) throw ...') defends the domain invariant.",hint:"A setter without validation is a public field in disguise.",level:"Beginner",codeExample:`public void setAge(int age) {
    if (age < 0 || age > 120) throw new IllegalArgumentException("Invalid age");
    this.age = age;
}`},{question:"How does Encapsulation facilitate Unit Testing?",shortAnswer:"Well-encapsulated classes have clear, cohesive contracts that can be thoroughly tested via their public methods without mocking internal private variables.",explanation:"Because an encapsulated class is self-contained with well-defined inputs and outputs, unit tests can verify behavior, invariant preservation, and error handling through the clean public API.",hint:"Test the public contract, not internal wiring.",level:"Beginner",codeExample:`@Test
void testWithdrawInsufficientBalance() {
    Account acc = new Account(101, 1000.0);
    assertFalse(acc.withdraw(5000.0)); // Tests invariant preservation
}`},{question:"Can an inner class break the encapsulation of its enclosing outer class?",shortAnswer:"Inner classes have full access to outer class private fields by language design, which represents intentional nested cooperation rather than a breach.",explanation:"Java permits non-static inner classes to access private outer members (using compiler-generated synthetic accessors or nestmates in Java 11+). This allows tightly coupled helper classes (like Iterators) to operate seamlessly.",hint:"Inner classes share the nest with the outer class.",level:"Advanced",codeExample:`class Outer {
    private int secret = 99;
    class Inner {
        void reveal() { System.out.println(secret); } // Valid nested access
    }
}`},{question:"What is 'Loose Coupling' and how does Encapsulation foster it?",shortAnswer:"Loose coupling minimizes interdependencies between components; Encapsulation ensures callers depend only on stable method contracts, not volatile data structures.",explanation:"When classes communicate purely through methods, changes to internal data structures (e.g. swapping array for HashMap) do not require changes in dependent caller classes.",hint:"Depend on contracts, not implementation details.",level:"Intermediate",codeExample:"// Callers invoke 'student.getRank()', oblivious to whether rank is stored or computed on the fly"},{question:"What is 'High Cohesion' and why does it naturally arise from Encapsulation?",shortAnswer:"High cohesion means a class focuses strictly on one unified domain responsibility, containing all the data and methods needed for that task.",explanation:"Encapsulation naturally drives cohesion by placing related fields and operations in the same class and excluding unrelated concerns (Single Responsibility Principle).",hint:"Everything in the capsule belongs to the same mission.",level:"Intermediate",codeExample:"class BankAccount { /* Only handles banking transactions, NOT PDF printing or UI rendering */ }"},{question:"How does the 'Record' feature in Java 16+ embody pure transparent data encapsulation?",shortAnswer:"Records automatically generate private final fields with canonical constructor validation, accessor methods, and immutable semantics.",explanation:"Records provide transparent immutable encapsulation for data carriers, eliminating boilerplate while guaranteeing invariant validation in the compact constructor.",hint:"Immutable data carrier encapsulation in modern Java.",level:"Intermediate",codeExample:`public record StudentDto(int roll, String name) {
    public StudentDto {
        Objects.requireNonNull(name, "Name cannot be null");
    }
}`},{question:"What is the danger of returning 'this' from an unencapsulated builder method during construction?",shortAnswer:"If 'this' escapes before construction is finished, other threads can access partially initialized, corrupted object state.",explanation:"Constructors and initialization methods should not publish 'this' to external registries or listeners until all invariant checks and field assignments have fully settled.",hint:"Prevent premature 'this' escape.",level:"Advanced",codeExample:"// Safe construction: complete all field assignments before returning 'this'"},{question:"How can Java Reflection bypass private field encapsulation, and how does Java 9+ JPMS prevent it?",shortAnswer:"setAccessible(true) in legacy Java bypassed private modifiers; JPMS blocks deep reflection across module boundaries unless explicitly 'opened'.",explanation:"In Java 8 and earlier, reflection could overwrite private fields. Java 9 module system enforces Strong Encapsulation, blocking reflective access to unexported/unopened packages by default.",hint:"JPMS seals reflection backdoors across module boundaries.",level:"Advanced",codeExample:"// JPMS throws InaccessibleObjectException on unauthorized setAccessible(true)"},{question:"Why should boolean getters follow the 'isPropertyName()' convention instead of 'getPropertyName()'?",shortAnswer:"It aligns with JavaBean naming conventions, reads naturally as a predicate statement, and integrates seamlessly with frameworks.",explanation:"Methods like 'public boolean isActive()' or 'public boolean isEnrolled()' express boolean state naturally and are recognized automatically by serialization and UI binding frameworks.",hint:"JavaBean convention for boolean properties.",level:"Beginner",codeExample:"public boolean isScholarshipApproved() { return isApproved; }"},{question:"What is 'Subsystem Encapsulation' (Facade Pattern)?",shortAnswer:"Wrapping an entire complex subsystem of classes behind a single clean public interface (Facade).",explanation:"Just as a class encapsulates fields, a Facade encapsulates a complex network of internal domain services, exposing a simple unified entry point for clients.",hint:"Class-level encapsulation scaled to architectural subsystems.",level:"Advanced",codeExample:`public class EnrollmentFacade {
    public void enrollStudent(int studentId, int courseId) { /* Coordinates 5 internal services */ }
}`},{question:"What is the ultimate test of a well-encapsulated class?",shortAnswer:"Can external code put the object into an invalid or illegal state? If NO, the class is well-encapsulated.",explanation:"A truly encapsulated class makes it mathematically impossible for outside code to corrupt its state, regardless of what arguments are passed to its public methods or constructors.",hint:"Make illegal states unrepresentable.",level:"Beginner",codeExample:"// Impossible to have negative balance or blank name in EncapsulatedStudentAccount"},{question:"What is Sukanta Hui's Capsule Manifesto taught at the Barrackpore Academy?",shortAnswer:"A class without encapsulation is a house without walls. Build a protective fortress of private state, guarded constructors, and validated methods so your domain logic stands unconquerable.",explanation:"At the Barrackpore campus, Sukanta Hui teaches that encapsulation is the single most vital skill separating amateur coders from enterprise software architects. By enforcing invariants at the door and guarding mutations from within, your applications run bug-free and scale effortlessly.",hint:"Private state, guarded gates, unconquerable domain logic.",level:"Beginner",codeExample:"// Sukanta Hui's Capsule Template: Private Fields → Guarded Constructors → Invariant-Enforcing Mutators → Defensive Getters"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes shieldGlow {
            0%, 100% { filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4)); }
            50% { filter: drop-shadow(0 0 18px rgba(16, 185, 129, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-shield-glow {
            animation: shieldGlow 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Core OOP Principles"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Encapsulation Principle: Bundling Data and Methods into a Single Unit"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the foundational cornerstone of Object-Oriented Architecture: understanding how Encapsulation creates an impenetrable protective capsule that bundles private state with validating behaviors, guarantees domain invariants, prevents unauthorized state corruption, and enables seamless internal evolution."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," The Two Pillars of Encapsulation"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Encapsulation is not merely making fields private—it is the deliberate architectural union of ",e.jsx("strong",{children:"Data Bundling"})," and ",e.jsx("strong",{children:"Invariant Protection"}),":"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"1. Data Bundling"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:"Cohesively packaging private fields and the methods that operate on them into a single autonomous class entity."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"2. Invariant Defense"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Ensuring business rules (e.g. ",e.jsx("code",{className:"text-emerald-300",children:"balance ≥ 0"}),") can never be violated by outside code."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"3. Implementation Hiding"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:"Internal storage can change freely without breaking any client caller interacting with the public contract."})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Unencapsulated vs Encapsulated Accounts):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," used an unencapsulated account with public fields, buggy external code set his balance to ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-₹99,999.00"})," and cleared his name! When refactored into an encapsulated entity, our guarded mutator (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"withdrawFunds"}),") instantly rejected illegal overdraws and automatically recorded every deposit and withdrawal into an immutable audit log!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The Protective Capsule Architecture: Public API Shielding Private State"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Comparing vulnerable direct field access with the encapsulated fortress architecture:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 320",className:"w-full h-auto","aria-label":"Encapsulation Protective Capsule Diagram",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"shieldGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]})}),e.jsx("rect",{x:"25",y:"25",width:"395",height:"270",rx:"10",fill:"#0f172a",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("text",{x:"222",y:"52",fill:"#f87171",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"UNENCAPSULATED (VULNERABLE)"}),e.jsx("text",{x:"222",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Public Fields Exposed to Direct Manipulation"}),e.jsx("rect",{x:"40",y:"85",width:"365",height:"40",rx:"4",fill:"#450a0a",stroke:"#f87171",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"110",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:"public double balanceInr = -99999.0;"}),e.jsx("rect",{x:"40",y:"132",width:"365",height:"40",rx:"4",fill:"#450a0a",stroke:"#f87171",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"157",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:'public String studentName = ""; // Corrupted'}),e.jsx("rect",{x:"40",y:"180",width:"365",height:"100",rx:"6",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"202",fill:"#f87171",fontSize:"10",fontWeight:"bold",children:"Critical Architecture Defects:"}),e.jsx("text",{x:"50",y:"222",fill:"#fca5a5",fontSize:"9",children:"• Zero Invariant Validation (Negative balance allowed)"}),e.jsx("text",{x:"50",y:"238",fill:"#fca5a5",fontSize:"9",children:"• Zero Audit Trail (Untracked field writes)"}),e.jsx("text",{x:"50",y:"254",fill:"#fca5a5",fontSize:"9",children:"• Tight Coupling (Renaming field breaks all callers)"}),e.jsx("text",{x:"50",y:"270",fill:"#f87171",fontSize:"9",fontWeight:"bold",children:"→ Complete Data Integrity Failure"}),e.jsx("rect",{x:"450",y:"25",width:"445",height:"270",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"672",y:"52",fill:"#34d399",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"ENCAPSULATED CAPSULE (FORTRESS)"}),e.jsx("text",{x:"672",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Public Guarded API Protecting Private Invariants"}),e.jsx("rect",{x:"465",y:"85",width:"415",height:"60",rx:"6",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"105",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"Public Guarded Methods (The Protective Shell):"}),e.jsx("text",{x:"475",y:"123",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:"+ depositStipend(amt) | + withdrawFunds(amt) | + getBalance()"}),e.jsx("text",{x:"475",y:"137",fill:"#6ee7b7",fontSize:"8",children:"All requests validated before touching internal state"}),e.jsx("rect",{x:"465",y:"155",width:"415",height:"125",rx:"6",fill:"#022c22",stroke:"#34d399",strokeWidth:"1.5"}),e.jsx("text",{x:"475",y:"175",fill:"#34d399",fontSize:"10",fontWeight:"bold",children:"Hidden Private State & Invariant Core:"}),e.jsx("text",{x:"475",y:"195",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"- private double balanceInr (Guaranteed ≥ 0)"}),e.jsx("text",{x:"475",y:"210",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"- private String studentName (Guaranteed non-blank)"}),e.jsx("text",{x:"475",y:"225",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"- private List<String> auditLog (Secured immutable view)"}),e.jsx("text",{x:"475",y:"250",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"&check; 100% Invariant Preservation & Zero Corruption"}),e.jsx("text",{x:"475",y:"266",fill:"#a7f3d0",fontSize:"8",children:"Internal implementation can refactor freely without breaking callers"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"EncapsulationPrincipleDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The code below contrasts the catastrophic state corruption of public fields with the invariant defense and immutable audit logging of a fully encapsulated entity:"}),e.jsx(t,{fileName:"EncapsulationPrincipleDemo.java",code:s})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Architecture Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Invariant Guarantee"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"A well-encapsulated class makes it impossible for external code to place an object into an invalid or illegal state, regardless of what inputs are supplied to public methods."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Centralized Audit & Event Hook"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Because all state mutations flow through guarded instance methods, logging, validation, security checks, and event publications are centralized in single points of truth."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Loose Coupling & Safe Refactoring"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["You can refactor internal data structures (e.g. changing ",e.jsx("code",{className:"text-purple-300 font-mono",children:"double"})," to ",e.jsx("code",{className:"text-purple-300 font-mono",children:"BigDecimal"}),") without changing the signature of public methods or breaking dependent client classes."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Immutable Collection Views"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Always wrap internal mutable collections with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Collections.unmodifiableList()"})," before returning them in getters to prevent external tampering."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Blind Getters and Setters for Every Field"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Automatically generating public getters and setters without validation creates an “Anemic Domain Model” that offers zero real protection over public fields."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// PSEUDO-ENCAPSULATION:
private double balance;
public void setBalance(double b) {
    this.balance = b; // No validation! Anyone can set -99999.0
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Purpose-Driven Behavioral Methods"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Replace raw setters with domain actions (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"deposit()"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"withdraw()"}),") that enforce invariants and record state transitions."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// TRUE ENCAPSULATION:
public boolean deposit(double amount) {
    if (amount <= 0) return false;
    this.balance += amount;
    return true;
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 p-6 md:p-8 rounded-2xl border border-emerald-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why is a class with 100% getters and setters NOT truly encapsulated?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["If every private field has an unvalidated public getter and setter, external code can still read the raw internal data, modify it outside the class, and write it back in. This completely defeats Data Hiding! True encapsulation requires providing ",e.jsx("strong",{children:"behaviors"})," (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"enrollStudent()"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"applyDiscount()"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"terminateAccount()"}),") rather than exposing the raw internal nuts and bolts."]})]}),e.jsx(a,{quote:"A class without encapsulation is a house without walls—anyone can walk in and smash the furniture. Build your classes as fortified capsules: private data within, guarded gates at the constructor, and purposeful methods defending your business truth.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(n,{questions:o})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(r,{content:i,fileName:"Topic10_Encapsulation_Principle_Note.txt"})]})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 11: Data Hiding: Restricting Direct Field Access using 'private' Modifier\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: Data Hiding & The 'private' Security Wall\r
 * ----------------------------------------------------------------------------\r
 * 1. What is Data Hiding?\r
 *    - The specific Object-Oriented mechanism of making internal fields and\r
 *      helper methods inaccessible to any external class using the \`private\` modifier.\r
 *    - It guarantees that no outside class can read or overwrite internal data\r
 *      directly, enforcing that all interaction flows through authorized public methods.\r
 *\r
 * 2. How the 'private' Modifier Works:\r
 *    - Compile-Time Enforcement: javac blocks any code attempting \`object.privateField\`\r
 *      with the error: "fieldName has private access in ClassName".\r
 *    - Bytecode Enforcement: The JVM verifier checks access flags before executing\r
 *      \`getfield\`, \`putfield\`, and \`invokevirtual\` instructions.\r
 *\r
 * 3. What Should Be Hidden?\r
 *    - Sensitive Domain Data : Passwords, PINs, encryption keys, raw tax algorithms.\r
 *    - Internal Implementation: Pointers, raw arrays, transient state caches.\r
 *    - Helper / Utility Code : Internal validation routines and sub-computations.\r
 *\r
 * 4. Java 11+ Nestmates (JEP 181):\r
 *    - Allows nested inner classes and their outer enclosing class to share\r
 *      private members natively in bytecode without generating synthetic bridge methods.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.nio.charset.StandardCharsets;\r
import java.security.MessageDigest;\r
import java.security.NoSuchAlgorithmException;\r
import java.util.Objects;\r
\r
public class DataHidingPrivateModifierDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Domain Class: SecureStudentCredentialVault (Demonstrating Data Hiding)\r
    // ------------------------------------------------------------------------\r
    public static class SecureStudentCredentialVault {\r
\r
        // --- Hidden Private Fields (Completely Inaccessible from Outside) ---\r
        private final int studentId;\r
        private final String studentName;\r
        private final String campusBranch;\r
        private String rawEmailAddress;\r
        private String saltedPasswordHash; // Hidden cryptographic hash (NEVER store plaintext!)\r
        private int failedLoginAttemptsCount = 0;\r
        private boolean isAccountLocked = false;\r
\r
        // Constructor (Private validation of secret credentials)\r
        public SecureStudentCredentialVault(int studentId, String studentName, String campusBranch, String email, String plainPassword) {\r
            if (studentId <= 0) throw new IllegalArgumentException("Student ID must be positive.");\r
            this.studentId = studentId;\r
            this.studentName = Objects.requireNonNull(studentName, "Name required").trim();\r
            this.campusBranch = campusBranch;\r
            this.rawEmailAddress = Objects.requireNonNull(email, "Email required").trim().toLowerCase();\r
\r
            // Hash password internally before storing\r
            this.saltedPasswordHash = computeSha256Hash(plainPassword);\r
        }\r
\r
        // --- Public Authorized Behavior: Authenticate Student ---\r
        public boolean authenticate(String enteredPassword) {\r
            if (isAccountLocked) {\r
                System.out.printf("  [AUTH FAILED] Account for %s is LOCKED due to excessive failed attempts.\\n", studentName);\r
                return false;\r
            }\r
\r
            String enteredHash = computeSha256Hash(enteredPassword);\r
            if (this.saltedPasswordHash.equals(enteredHash)) {\r
                this.failedLoginAttemptsCount = 0; // Reset failed counter\r
                System.out.printf("  [AUTH SUCCESS] %s logged in successfully to %s portal.\\n", studentName, campusBranch);\r
                return true;\r
            } else {\r
                this.failedLoginAttemptsCount++;\r
                System.out.printf("  [AUTH FAILED] Invalid password for %s! Attempt %d of 3.\\n",\r
                        studentName, this.failedLoginAttemptsCount);\r
                if (this.failedLoginAttemptsCount >= 3) {\r
                    this.isAccountLocked = true;\r
                    System.out.printf("  [SECURITY LOCK] Account for %s has been auto-locked!\\n", studentName);\r
                }\r
                return false;\r
            }\r
        }\r
\r
        // --- Public Behavior: Reset Password (Requires Old Password Verification) ---\r
        public boolean changePassword(String oldPassword, String newPassword) {\r
            if (!this.saltedPasswordHash.equals(computeSha256Hash(oldPassword))) {\r
                System.out.println("  [Password Change REJECTED] Current password verification failed.");\r
                return false;\r
            }\r
            if (newPassword == null || newPassword.length() < 8) {\r
                System.out.println("  [Password Change REJECTED] New password must be at least 8 characters.");\r
                return false;\r
            }\r
            this.saltedPasswordHash = computeSha256Hash(newPassword);\r
            System.out.println("  [Password Change SUCCESS] Password securely updated for: " + studentName);\r
            return true;\r
        }\r
\r
        // --- Private Internal Helper Method (Hidden Cryptographic Algorithm) ---\r
        private String computeSha256Hash(String input) {\r
            if (input == null) return "";\r
            try {\r
                MessageDigest md = MessageDigest.getInstance("SHA-256");\r
                byte[] hashBytes = md.digest(input.getBytes(StandardCharsets.UTF_8));\r
                StringBuilder hexString = new StringBuilder();\r
                for (byte b : hashBytes) {\r
                    hexString.append(String.format("%02x", b));\r
                }\r
                return hexString.toString();\r
            } catch (NoSuchAlgorithmException e) {\r
                throw new RuntimeException("SHA-256 algorithm missing", e);\r
            }\r
        }\r
\r
        // --- Controlled Public Accessors (Expose only safe metadata) ---\r
        public int getStudentId() { return studentId; }\r
        public String getStudentName() { return studentName; }\r
        public String getCampusBranch() { return campusBranch; }\r
        public boolean isAccountLocked() { return isAccountLocked; }\r
\r
        // Masked email accessor (e.g. s***p@domain.com) to prevent data leakage\r
        public String getMaskedEmail() {\r
            int atIndex = rawEmailAddress.indexOf('@');\r
            if (atIndex <= 2) return "***" + rawEmailAddress.substring(atIndex);\r
            return rawEmailAddress.charAt(0) + "***" + rawEmailAddress.charAt(atIndex - 1) + rawEmailAddress.substring(atIndex);\r
        }\r
\r
        public void printPublicProfile() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | Student ID     : STU-%05d                                |\\n", studentId);\r
            System.out.printf("  | Student Name   : %-42s |\\n", studentName);\r
            System.out.printf("  | Campus Branch  : %-42s |\\n", campusBranch);\r
            System.out.printf("  | Masked Email   : %-42s |\\n", getMaskedEmail());\r
            System.out.printf("  | Account Status : %-42s |\\n", (isAccountLocked ? "LOCKED" : "ACTIVE"));\r
            System.out.println("  | Password Hash  : [PROTECTED & HIDDEN BEHIND PRIVATE MODIFIER] |");\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Demonstrating Data Hiding Security & Access Control\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: DATA HIDING & THE 'private' ACCESS MODIFIER");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Instantiating Secure Vault with Hidden Private Data\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Creating Vault for Swadeep Paul (Barrackpore Lab)");\r
        SecureStudentCredentialVault swadeepVault = new SecureStudentCredentialVault(\r
                101,\r
                "Swadeep Paul",\r
                "Barrackpore Lab",\r
                "swadeep.paul@barrackpore-academy.edu",\r
                "Swadeep@Secret2026"\r
        );\r
\r
        swadeepVault.printPublicProfile();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Attempting Direct Field Access (Compile-Time Protection)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 2: The Compile-Time Defense of the 'private' Modifier");\r
        System.out.println("Note: The following operations are IMPOSSIBLE in Java source code:");\r
        System.out.println("  // swadeepVault.saltedPasswordHash = \\"hacked\\"; // COMPILE ERROR: saltedPasswordHash has private access");\r
        System.out.println("  // swadeepVault.failedLoginAttemptsCount = 0;   // COMPILE ERROR: failedLoginAttemptsCount has private access");\r
        System.out.println("  // swadeepVault.computeSha256Hash(\\"...\\");       // COMPILE ERROR: computeSha256Hash has private access");\r
        System.out.println("Result: Internal secrets and algorithms are 100% hidden behind the class boundary!");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Authorized Interaction through Public Behavioral Methods\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Executing Authentication Flow via Public Methods");\r
\r
        System.out.println("\\nAttempt 1: Entering incorrect password:");\r
        swadeepVault.authenticate("WrongPassword123");\r
\r
        System.out.println("\\nAttempt 2: Entering another incorrect password:");\r
        swadeepVault.authenticate("GuessPassword456");\r
\r
        System.out.println("\\nAttempt 3: Entering correct password before lockout:");\r
        swadeepVault.authenticate("Swadeep@Secret2026");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 4: Password Change with Invariant Verification\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 4: Updating Secret State via Guarded Public Method");\r
        swadeepVault.changePassword("Swadeep@Secret2026", "Swadeep@NewSuperSecure2027");\r
\r
        System.out.println("\\nVerifying login with new updated password:");\r
        swadeepVault.authenticate("Swadeep@NewSuperSecure2027");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 5: Simulating 3 Failed Logins to Trigger Security Lockout\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 5: Simulating Brute-Force Lockout Invariant");\r
        swadeepVault.authenticate("Hack1");\r
        swadeepVault.authenticate("Hack2");\r
        swadeepVault.authenticate("Hack3"); // Hits threshold -> auto-locks!\r
\r
        System.out.println("\\nAttempting login after lockout:");\r
        swadeepVault.authenticate("Swadeep@NewSuperSecure2027"); // Blocked!\r
\r
        swadeepVault.printPublicProfile();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" DATA HIDING & 'private' MODIFIER DEMONSTRATION COMPLETE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 11: Data Hiding: Restricting Direct Field Access using 'private' Modifier\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS DATA HIDING?\r
   - The Object-Oriented mechanism of making class fields and helper methods\r
     inaccessible to external classes using the \`private\` access modifier.\r
   - Restricts data access strictly to the class that declared it.\r
   - Enforces that all interaction occurs through validated public methods.\r
\r
2. THE 'private' ACCESS MODIFIER:\r
   -----------------------------------------------------------------------------\r
   Scope                : ONLY within the declaring class (and nested Nestmates).\r
   Compile-Time Rule    : \`object.privateField\` throws compile error outside class:\r
                          "<field> has private access in <Class>".\r
   Bytecode Instruction : Private methods use \`invokespecial\` (early static binding).\r
   Subclass Inheritance : Private members are NOT inherited and cannot be overridden.\r
   -----------------------------------------------------------------------------\r
\r
3. WHAT MUST BE HIDDEN?\r
   - Sensitive Credentials: Passwords (salted hashes), PINs, encryption keys.\r
   - Internal Implementation: Pointers, raw arrays, transient state caches.\r
   - Helper Routines: Cryptographic hashing, internal validation functions.\r
\r
4. MASKED ACCESSORS & DEFENSIVE PRIVACY:\r
   - Provide accessors that reveal only masked / safe data (e.g. \`s***l@domain.com\`).\r
   - Never return raw mutable objects (e.g. \`Date\`, arrays) without defensive copying.\r
   - Return unmodifiable collection views (\`Collections.unmodifiableList\`).\r
\r
5. JAVA 11+ NESTMATES (JEP 181):\r
   - Outer classes and inner classes share private access natively in bytecode\r
     without synthetic bridge methods (\`access$000\`).\r
\r
6. SUKANTA HUI'S VAULT PRINCIPLE:\r
   - "Lock your raw state in an underground private vault; expose a fortified\r
      teller window of validated public methods to the outside world."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is 'Data Hiding' in Object-Oriented Programming?",shortAnswer:"The technique of restricting direct external access to an object's internal fields by declaring them with the 'private' modifier.",explanation:"Data Hiding ensures that internal state variables and auxiliary algorithms can only be accessed or modified by code residing within the same class, shielding data from unauthorized tampering.",hint:"Concealing internal variables behind the private modifier.",level:"Beginner",codeExample:`public class Vault {
    private String passwordHash; // Data hidden from external access
}`},{question:"What error does the Java compiler generate if external code attempts to access a private field?",shortAnswer:"'<fieldName> has private access in <ClassName>' compile-time error.",explanation:"Java enforces access modifiers strictly at compile-time. If Class B writes 'vault.saltedPasswordHash', javac halts compilation with an access violation error.",hint:"Compile-time access control enforcement.",level:"Beginner",codeExample:"// Compile Error: 'saltedPasswordHash has private access in SecureStudentCredentialVault'"},{question:"Why should sensitive data like passwords or PINs NEVER be stored in public or package-private fields?",shortAnswer:"Because any class in the classpath could inspect, print, or overwrite the credentials in cleartext without authentication.",explanation:"Hiding credentials behind private fields and storing only cryptographic hashes (e.g. SHA-256) ensures that even memory inspectors or external callers cannot extract plaintext secrets.",hint:"Confidentiality and tamper-proofing of critical credentials.",level:"Beginner",codeExample:"private String saltedPasswordHash; // Stored securely, never exposed via getter"},{question:"What are 'Nestmates' in Java 11+ (JEP 181) and how do they relate to private access?",shortAnswer:"A JVM feature that allows nested inner classes and their enclosing outer class to access each other's private members directly without synthetic compiler bridge methods.",explanation:"Prior to Java 11, javac had to generate package-private synthetic accessor methods ('access$000') so inner classes could touch outer private fields. JEP 181 added 'NestHost' and 'NestMembers' bytecode attributes for native private sharing.",hint:"Native JVM support for nested class private member access.",level:"Advanced",codeExample:`class Outer {
    private int secret;
    class Inner {
        void read() { int x = secret; } // Native Nestmate access in Java 11+
    }
}`},{question:"Can an instance of a class access the private fields of ANOTHER instance of the SAME class?",shortAnswer:"Yes! In Java, access control is class-based, not instance-based.",explanation:"Any method in Class A can directly access private fields of any Class A object ('otherInstance.privateField'). This allows implementing equals(), compareTo(), and copy constructors efficiently.",hint:"Encapsulation boundaries are at the Class level, not individual objects.",level:"Intermediate",codeExample:`public boolean isSameVault(SecureStudentCredentialVault other) {
    return this.studentId == other.studentId; // Directly reads other's private field!
}`},{question:"Can private methods in a class be overridden by a subclass?",shortAnswer:"No. Private methods are not inherited and cannot be overridden by subclasses.",explanation:"If a child class declares a method with the exact same name and signature as a parent private method, it is treated as a completely new, unrelated method in the child (Method Hiding/Redeclaration), not polymorphic overriding.",hint:"Private methods are invisible to subclasses.",level:"Intermediate",codeExample:`class Parent { private void log() {} }
class Child extends Parent { void log() {} /* New method, NOT an override */ }`},{question:"What bytecode instruction is generated when invoking a private instance method?",shortAnswer:"'invokespecial'.",explanation:"Because private methods cannot be overridden, dynamic vtable lookup is unnecessary. The compiler emits 'invokespecial' for static/direct early binding.",hint:"Early binding bytecode instruction for private methods.",level:"Advanced",codeExample:"// Bytecode: 12: invokespecial #5 // Method computeSha256Hash:(Ljava/lang/String;)Ljava/lang/String;"},{question:"How does Data Hiding enable API Evolution without breaking clients?",shortAnswer:"Developers can rename, delete, or change the data type of private fields freely as long as the public method signatures remain constant.",explanation:"Because outside callers cannot reference private field names, refactoring an internal variable (e.g. from 'int age' to 'LocalDate birthDate') requires zero changes in external client code.",hint:"Decouples public contract from internal storage implementation.",level:"Intermediate",codeExample:"// Private field refactored from 'int' to 'LocalDate'; getAge() computes Period.between"},{question:"What is 'Data Masking' in accessor methods?",shortAnswer:"Returning an obfuscated or partially redacted representation of a private field (e.g. 's***l@domain.com') to protect user privacy.",explanation:"Data Hiding allows designing accessors that reveal only non-sensitive portions of internal data, preventing PII (Personally Identifiable Information) leaks in UI logs.",hint:"Partial redaction of private fields in accessors.",level:"Beginner",codeExample:'public String getMaskedEmail() { return rawEmail.charAt(0) + "***@" + domain; }'},{question:"Can an interface in Java declare private methods, and starting in which Java version?",shortAnswer:"Yes, starting in Java 9, interfaces can declare private static and private instance methods as internal helper routines for default methods.",explanation:"Java 9 introduced private interface methods so that complex default methods in an interface could share common code without exposing those helper routines to implementing classes or API consumers.",hint:"Java 9 private interface helpers for default methods.",level:"Intermediate",codeExample:`interface PaymentGateway {
    default void pay() { log(); }
    private void log() { System.out.println("Payment logging"); } // Java 9+
}`},{question:"Why can't top-level (outer) classes be marked with the 'private' modifier in Java?",shortAnswer:"A private top-level class would be inaccessible to all other files and the JVM ClassLoader, making it completely unusable.",explanation:"Top-level classes can only be 'public' or package-private (default). Only nested/inner classes can be declared 'private' because their access is scoped inside the enclosing outer class.",hint:"Top-level classes must be accessible to at least their package.",level:"Beginner",codeExample:`// Compile Error: private class MyOuterClass { ... }
// Valid: class MyOuterClass { private class InnerClass { ... } }`},{question:"What is the difference between declaring a constructor 'private' vs declaring class fields 'private'?",shortAnswer:"A private constructor prevents external classes from instantiating the class directly with 'new' (used in Singletons and Utility classes).",explanation:"Private fields hide data; private constructors control or prohibit object instantiation, forcing callers to use static factory methods or singleton instances.",hint:"Instance creation control vs field visibility control.",level:"Intermediate",codeExample:`public class Singleton {
    private static final Singleton INSTANCE = new Singleton();
    private Singleton() {} // Disallows 'new Singleton()' from outside
    public static Singleton getInstance() { return INSTANCE; }
}`},{question:"How does Data Hiding prevent Invalid State Transitions in state machines?",shortAnswer:"By keeping the state variable private and exposing transition methods that validate allowed state transitions (e.g. ACTIVE → LOCKED).",explanation:"If the 'status' field were public, outside code could jump from 'CLOSED' back to 'APPROVED'. With a private field, methods like 'lockAccount()' enforce that only valid lifecycle transitions occur.",hint:"State machine guards on private status variables.",level:"Intermediate",codeExample:`public void lockAccount() {
    if (this.status == Status.ACTIVE) this.status = Status.LOCKED;
}`},{question:"Can a subclass access private fields of its parent class using 'super.fieldName'?",shortAnswer:"No. 'super' cannot bypass private access; private fields are strictly hidden from subclasses.",explanation:"Inheritance does not grant access to private parent members. The subclass must interact with inherited private state through the parent's protected or public getter/setter methods.",hint:"Private means private, even to child classes.",level:"Beginner",codeExample:`class Child extends Parent {
    void test() {
        // super.privateField = 10; // Compile Error!
        super.setProtectedField(10); // Valid via accessor
    }
}`},{question:"What is 'Representation Exposure' and how does it compromise Data Hiding?",shortAnswer:"When an object returns a direct reference to a mutable internal private field, allowing the caller to mutate it without the class's knowledge.",explanation:"If a private array or Date field is returned directly from a getter, the caller holds an alias to the private data, effectively destroying data hiding.",hint:"Leaking internal mutable references compromises privacy.",level:"Intermediate",codeExample:`private int[] scores;
public int[] getScores() { return scores.clone(); } // Cloned to prevent representation exposure`},{question:"Why does Joshua Bloch advise 'Minimize the Accessibility of Classes and Members' in Effective Java?",shortAnswer:"Making members as private as possible reduces coupling, prevents accidental misuse, and maximizes freedom to modify implementation details later.",explanation:"Item 15 of Effective Java states that well-designed components hide all implementation details, cleanly separating their API from their implementation. Default to private and only elevate visibility when strictly required.",hint:"Principle of least privilege in access modifier selection.",level:"Intermediate",codeExample:"// Rule: Start with 'private'; elevate to package-private only if collaborating; never use public for fields"},{question:"Can private static variables be accessed by instance methods of the same class?",shortAnswer:"Yes! Instance methods have full access to private static variables.",explanation:"Static variables are shared class-wide, and any method declared within the class boundary (static or instance) can read and write to private static fields.",hint:"Class-wide scope for all methods within the class.",level:"Beginner",codeExample:`private static int totalVaults = 0;
public SecureStudentCredentialVault() { totalVaults++; } // Modifies private static field`},{question:"How does the 'record' construct in Java 16+ enforce Data Hiding?",shortAnswer:"Record components are compiled into private final fields automatically, and can only be read via accessor methods.",explanation:"Records guarantee that data components are immutable private fields, preventing external modification while generating standard accessors automatically.",hint:"Compiler-generated private final component fields in records.",level:"Intermediate",codeExample:"record Student(int roll, String name) {} // 'roll' and 'name' are private final fields in bytecode"},{question:"What is the role of Private Helper Methods in Code Cleanliness?",shortAnswer:"They break down complex public methods into small, readable, reusable subroutines without polluting the class's public API.",explanation:"Internal validation, encryption algorithms, and data parsing logic should be private helpers ('computeSha256Hash()'), keeping the public interface concise and focused.",hint:"Internal decomposition without public interface pollution.",level:"Beginner",codeExample:"private void validateCredentials(String u, String p) { ... }"},{question:"Can Java Reflection (setAccessible) break private data hiding in modern Java 17+?",shortAnswer:"No, unless the JVM is started with specific override flags ('--add-opens'); JPMS strongly encapsulates private internals by default.",explanation:"In Java 17+ (JEP 403 Strongly Encapsulate JDK Internals by Default), calling 'setAccessible(true)' across module boundaries throws an 'InaccessibleObjectException' at runtime.",hint:"Strong encapsulation in modern Java restricts reflective bypasses.",level:"Advanced",codeExample:"// Throws java.lang.reflect.InaccessibleObjectException in Java 17+"},{question:"What is the difference between Data Hiding and Abstraction?",shortAnswer:"Data Hiding focuses on restricting access to internal state (security/safety); Abstraction focuses on hiding complexity and showing only essential features (design).",explanation:"Data Hiding is achieved using access modifiers ('private'); Abstraction is achieved using Abstract Classes and Interfaces.",hint:"Data Hiding hides state; Abstraction hides implementation complexity.",level:"Intermediate",codeExample:`// Abstraction: List interface defines behavior
// Data Hiding: ArrayList's 'elementData' array is private`},{question:"Can an enum in Java have private fields and private constructors?",shortAnswer:"Yes! In fact, all enum constructors in Java are implicitly private and cannot be invoked with 'new'.",explanation:"Enums can declare private fields to hold associated constants (e.g. 'private final int code;'). Their constructors are strictly private to guarantee a fixed set of constants.",hint:"Enum constructors are always private.",level:"Intermediate",codeExample:"enum Campus { BARRACKPORE(101), NAIHATI(102); private final int id; private Campus(int id){ this.id = id; } }"},{question:"What happens if a private field is never read or written inside its enclosing class?",shortAnswer:"The Java compiler generates an 'unused private field' warning, and dead-code elimination in JIT may strip it from execution.",explanation:"Because a private field is completely invisible outside the class, if no method in the class uses it, it is guaranteed to be dead code.",hint:"Compiler detects dead private members with 100% certainty.",level:"Beginner",codeExample:"private int unusedVar; // Warning: The value of the field is not used"},{question:"Why should mutable collection fields never be initialized directly from constructor arguments without defensive copying?",shortAnswer:"Because the caller retains a reference to the passed collection and can add or remove elements, bypassing private field data hiding.",explanation:"If 'this.list = inputList;' is used, any change made by the caller to 'inputList' mutates 'this.list'. Using 'this.list = new ArrayList<>(inputList);' seals the private boundary.",hint:"Defensive copying on constructor input.",level:"Intermediate",codeExample:`public ClassRoster(List<String> students) {
    this.students = new ArrayList<>(students); // Defensive copy breaks external alias
}`},{question:"What is a 'Transient Private Field'?",shortAnswer:"A private field marked with 'transient' that is excluded from serialization while remaining hidden from outside code.",explanation:"Combining 'private' with 'transient' ensures the variable is invisible to outside classes during normal execution AND skipped when writing the object to an ObjectOutputStream.",hint:"Hidden from classes and hidden from serialization streams.",level:"Intermediate",codeExample:"private transient String cachedSessionToken;"},{question:"Can an anonymous inner class access private members of its enclosing class?",shortAnswer:"Yes! Anonymous inner classes have full access to all private fields and methods of their outer enclosing class.",explanation:"Just like named inner classes, anonymous inner classes belong to the outer class's nest and can read and mutate outer private state seamlessly.",hint:"Anonymous classes share outer class scope.",level:"Intermediate",codeExample:"button.addActionListener(e → this.privateField = true);"},{question:"What is the relationship between Data Hiding and the Single Responsibility Principle (SRP)?",shortAnswer:"Data Hiding ensures a class manages its own data exclusively, preventing other classes from meddling in its single designated responsibility.",explanation:"When fields are private, other classes cannot take over data manipulation. The class remains the sole authority over its internal business logic, maintaining high cohesion and SRP.",hint:"Ownership of state defines ownership of responsibility.",level:"Advanced",codeExample:"// Vault handles authentication; Payroll handles salary calculation"},{question:"How does the 'private' modifier support Thread Safety?",shortAnswer:"It guarantees that state changes cannot happen from arbitrary outside threads without passing through synchronized methods or lock blocks.",explanation:"If fields were public, external threads could interleave un-synchronized writes. Hiding data forces all threads through the class's synchronized methods.",hint:"Private state ensures all thread mutations follow the class concurrency policy.",level:"Intermediate",codeExample:`private int counter = 0;
public synchronized void increment() { counter++; }`},{question:"What is the difference between 'package-private' (default) and 'private' visibility?",shortAnswer:"'private' is visible only inside the same class; 'package-private' (no modifier) is visible to all classes in the same package.",explanation:"Default access allows neighboring classes in the same package directory to inspect and mutate fields. Data Hiding requires 'private' to restrict access strictly to the declaring class.",hint:"Class-level restriction vs Package-level sharing.",level:"Beginner",codeExample:`int defaultField;      // Package-private: visible to all classes in package
private int privateField; // Private: visible ONLY inside this class`},{question:"What is Sukanta Hui's Vault Analogy for Data Hiding at the Barrackpore Academy?",shortAnswer:"A bank never leaves cash on the sidewalk; it locks currency in a private underground vault and exposes a fortified teller window. Treat your class fields as currency in a vault.",explanation:"At the Barrackpore campus, Sukanta Hui teaches that an unhidden field is like dumping cash in the street. By marking fields 'private' and exposing only validated public teller methods ('authenticate', 'changePassword'), your domain records remain forever secure and uncompromised.",hint:"Private vault within, fortified teller window without.",level:"Beginner",codeExample:"// Sukanta Hui's Vault Architecture: Private Fields (Vault) → Public Methods (Teller Window) → Guarded Contracts"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes vaultLock {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(139, 92, 246, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(139, 92, 246, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-vault-lock {
            animation: vaultLock 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Data Hiding & Access Control"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Data Hiding: Restricting Direct Field Access Using the ",e.jsx("code",{className:"text-purple-400 font-mono",children:"'private'"})," Modifier"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the defensive core of data hiding in Java: understanding how the ",e.jsx("code",{className:"text-purple-400 font-mono",children:"private"})," modifier enforces compile-time and bytecode-level barriers against direct field manipulation, protecting sensitive domain secrets, implementing masked accessors, and leveraging Java 11+ Nestmates."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-purple-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔒"})," The Architecture of Data Hiding"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Data Hiding is the precise mechanism of making internal fields and helper routines inaccessible to any external class using the ",e.jsx("code",{className:"text-purple-400 font-mono",children:"private"})," modifier:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"1. Compile-Time Barrier"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Direct external access (",e.jsx("code",{className:"text-rose-300",children:"vault.password"}),") is halted at compile time with a private access violation error."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"2. Secret Protection"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:"Raw secrets, cryptographic salts, and internal algorithms remain forever hidden behind private member boundaries."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"3. Masked Exposure"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Exposing only safe, redacted metadata (e.g. ",e.jsx("code",{className:"text-emerald-300",children:"s***l@domain.com"}),") to prevent data leakage in logs."]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-purple-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-purple-300",children:"Classroom Case Study (Barrackpore Credential Vault):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," registered his academy credentials, his plain password was immediately hashed into a private SHA-256 string. Outside code could never read or overwrite his hash. When an unauthorized attacker attempted 3 consecutive incorrect passwords, our private lockout invariant locked the account automatically!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The 'private' Security Wall: Blocked Direct Access vs Authorized Method Gates"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing how the compiler blocks unauthorized external field writes while channeling requests through public teller methods:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 320",className:"w-full h-auto","aria-label":"Private Access Security Wall Diagram",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"blockArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#ef4444"})}),e.jsx("marker",{id:"allowArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})})]}),e.jsx("rect",{x:"25",y:"25",width:"280",height:"270",rx:"10",fill:"#0f172a",stroke:"#64748b",strokeWidth:"2"}),e.jsx("text",{x:"165",y:"52",fill:"#94a3b8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"EXTERNAL CALLER CLASS"}),e.jsx("text",{x:"165",y:"68",fill:"#64748b",fontSize:"9",textAnchor:"middle",children:"Outside Application Package"}),e.jsx("rect",{x:"40",y:"85",width:"250",height:"60",rx:"6",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"105",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:'vault.saltedPasswordHash = "x";'}),e.jsx("text",{x:"50",y:"125",fill:"#f87171",fontSize:"9",fontWeight:"bold",children:"× COMPILE ERROR: private access"}),e.jsx("rect",{x:"40",y:"155",width:"250",height:"60",rx:"6",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"175",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:"vault.failedAttempts = 0;"}),e.jsx("text",{x:"50",y:"195",fill:"#f87171",fontSize:"9",fontWeight:"bold",children:"× COMPILE ERROR: private access"}),e.jsx("rect",{x:"40",y:"225",width:"250",height:"55",rx:"6",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"245",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:'vault.authenticate("pwd123");'}),e.jsx("text",{x:"50",y:"265",fill:"#4ade80",fontSize:"9",fontWeight:"bold",children:"&check; VALID: Public Method Gate"}),e.jsx("line",{x1:"345",y1:"25",x2:"345",y2:"295",stroke:"#a855f7",strokeWidth:"4",strokeDasharray:"8 4"}),e.jsx("text",{x:"345",y:"165",fill:"#c084fc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",transform:"rotate(-90 345 165)",children:"THE 'private' SECURITY WALL"}),e.jsx("rect",{x:"380",y:"25",width:"515",height:"270",rx:"10",fill:"#0f172a",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"637",y:"52",fill:"#c084fc",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"SecureStudentCredentialVault (INSIDE CAPSULE)"}),e.jsx("text",{x:"637",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Encapsulated Private State & Cryptographic Helpers"}),e.jsx("rect",{x:"395",y:"85",width:"485",height:"55",rx:"6",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"405",y:"105",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",children:"Public Authorized Teller Windows:"}),e.jsx("text",{x:"405",y:"125",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:"+ authenticate(pwd) | + changePassword(old, new) | + getMaskedEmail()"}),e.jsx("rect",{x:"395",y:"150",width:"485",height:"130",rx:"6",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"405",y:"172",fill:"#e0e7ff",fontSize:"10",fontWeight:"bold",children:"Protected Private Vault Chamber (Inaccessible from Outside):"}),e.jsx("text",{x:"405",y:"192",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"- private String saltedPasswordHash (SHA-256 Hash)"}),e.jsx("text",{x:"405",y:"208",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"- private int failedLoginAttemptsCount (Brute-force counter)"}),e.jsx("text",{x:"405",y:"224",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"- private boolean isAccountLocked (Security invariant)"}),e.jsx("text",{x:"405",y:"240",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"- private String computeSha256Hash(...) [Hidden Crypto Method]"}),e.jsx("text",{x:"405",y:"265",fill:"#a7f3d0",fontSize:"8",children:"&check; Bytecode verifier enforces access rules natively in JVM"}),e.jsx("path",{d:"M 290 115 L 340 115",stroke:"#ef4444",strokeWidth:"2",markerEnd:"url(#blockArrow)"}),e.jsx("path",{d:"M 290 185 L 340 185",stroke:"#ef4444",strokeWidth:"2",markerEnd:"url(#blockArrow)"}),e.jsx("path",{d:"M 290 250 L 395 115",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#allowArrow)"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"DataHidingPrivateModifierDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The runnable source code below showcases private cryptographic hashing, masked accessors, brute-force lockout invariants, and password verification workflows:"}),e.jsx(t,{fileName:"DataHidingPrivateModifierDemo.java",code:c})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Security Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Class-Based Access Control"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["In Java, access control is class-based rather than instance-based. Any method in Class A can directly access private fields of another instance of Class A (",e.jsx("code",{className:"text-sky-300 font-mono",children:"other.privateField"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Java 11+ Nestmates (JEP 181)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Inner nested classes and outer enclosing classes share private members natively in bytecode without generating synthetic ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"access$000"})," bridge methods."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Private Methods Cannot Be Overridden"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Subclasses do not inherit private methods. If a child class defines a method with the same signature, it is treated as a completely separate method, not a polymorphic override."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Masked Accessors for PII"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Sensitive information like email addresses or phone numbers should be exposed through masked accessors (",e.jsx("code",{className:"text-amber-300 font-mono",children:"getMaskedEmail()"}),") to prevent data leakage in logging pipelines."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Exposing Plaintext Passwords or Raw Secrets via Getters"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Providing a public getter for a private password or secret key completely defeats Data Hiding and exposes confidential credentials to reflection and log scrapers."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// DANGEROUS: Leaks raw private secret!
private String password;
public String getPassword() {
    return this.password; // NEVER DO THIS!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Store Cryptographic Hashes & Provide Verifier Methods"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Store salted hashes internally and expose only verification methods (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"authenticate(password)"}),") that return boolean outcomes without ever revealing the secret."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Validates without exposing hash
private String saltedHash;
public boolean authenticate(String input) {
    return this.saltedHash.equals(hash(input));
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-purple-500/10 via-sky-500/10 to-emerald-500/10 p-6 md:p-8 rounded-2xl border border-purple-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why does Java allow private interface methods?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Starting in ",e.jsx("strong",{children:"Java 9"}),", interfaces were granted the ability to declare ",e.jsx("code",{className:"text-purple-300 font-mono",children:"private"})," static and instance methods. When multiple ",e.jsx("code",{className:"text-purple-300 font-mono",children:"default"})," methods in a large interface share duplicate validation or algorithmic logic, private interface methods allow developers to refactor that shared code into private helpers without leaking those implementation details into the public API of implementing classes!"]})]}),e.jsx(a,{quote:"A bank does not leave currency on the pavement—it locks the cash in an underground vault and opens a fortified teller window. Treat your class fields as currency in a vault; make them private, and let authorized public methods be your tellers.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(n,{questions:u})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(r,{content:d,fileName:"Topic11_Data_Hiding_Private_Modifier_Note.txt"})]})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 12: Access Modifiers Overview: private, default, protected, public\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: The 4-Tier Access Control Matrix of Java\r
 * ----------------------------------------------------------------------------\r
 * Java provides 4 distinct visibility levels to control scope and encapsulation:\r
 *\r
 * ----------------------------------------------------------------------------\r
 * ACCESS MODIFIER     SAME CLASS | SAME PACKAGE | SUBCLASS (DIFF PKG) | WORLD\r
 * ----------------------------------------------------------------------------\r
 * 1. private              YES           NO                 NO            NO\r
 * 2. default (no mod)     YES           YES                NO            NO\r
 * 3. protected            YES           YES                YES           NO\r
 * 4. public               YES           YES                YES           YES\r
 * ----------------------------------------------------------------------------\r
 *\r
 * 1. 'private':\r
 *    - Strict encapsulation. Visible ONLY within the enclosing class (and Nestmates).\r
 *\r
 * 2. 'default' (Package-Private / Friendly):\r
 *    - When no modifier is specified. Visible to all classes residing in the SAME package.\r
 *    - Ideal for package-internal collaborator classes and subsystem utilities.\r
 *\r
 * 3. 'protected':\r
 *    - Package-private + Subclass inheritance across packages.\r
 *    - Subclasses in other packages can access protected members through inheritance\r
 *      (\`super.member\` or on instances of the subclass itself), but NOT on raw parent instances.\r
 *\r
 * 4. 'public':\r
 *    - Globally accessible from any class across all packages (subject to JPMS module exports).\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
public class AccessModifiersOverviewDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Parent Class: AcademyPerson (Exposing All 4 Access Levels)\r
    // ------------------------------------------------------------------------\r
    public static class AcademyPerson {\r
        // 1. Private Member: Only accessible within AcademyPerson\r
        private String nationalIdentityNumber = "IND-WB-998822";\r
\r
        // 2. Default (Package-Private) Member: Accessible within same package\r
        String campusLocation = "Barrackpore Academy Hub";\r
\r
        // 3. Protected Member: Accessible within same package + Subclasses anywhere\r
        protected double scholarshipAllowanceInr = 12500.00;\r
\r
        // 4. Public Member: Accessible globally from anywhere\r
        public String personFullName = "Swadeep Paul";\r
\r
        // Methods demonstrating self-access to all 4 levels\r
        public void displaySelfInspection() {\r
            System.out.println("  [Inside AcademyPerson - Full Access to all 4 tiers]:");\r
            System.out.println("    1. private   nationalIdentityNumber : " + nationalIdentityNumber);\r
            System.out.println("    2. default   campusLocation         : " + campusLocation);\r
            System.out.println("    3. protected scholarshipAllowanceInr: ₹" + scholarshipAllowanceInr);\r
            System.out.println("    4. public    personFullName         : " + personFullName);\r
        }\r
\r
        // Private helper method\r
        private String formatSecretAudit() {\r
            return "Audit Hash: 0x" + Integer.toHexString(System.identityHashCode(this));\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Subclass: AcademyTrainee (Demonstrating Inheritance of Protected & Public)\r
    // ------------------------------------------------------------------------\r
    public static class AcademyTrainee extends AcademyPerson {\r
        private String enrolledBatch = "Java Fullstack 2026";\r
\r
        public void displayInheritedAccess() {\r
            System.out.println("  [Inside AcademyTrainee Subclass]:");\r
            // 1. private nationalIdentityNumber -> NOT ACCESSIBLE (Compile Error!)\r
            // 2. default campusLocation -> ACCESSIBLE (same package)\r
            // 3. protected scholarshipAllowanceInr -> ACCESSIBLE (inherited member)\r
            // 4. public personFullName -> ACCESSIBLE (global member)\r
\r
            System.out.println("    &check; default   campusLocation         : " + campusLocation);\r
            System.out.println("    &check; protected scholarshipAllowanceInr: ₹" + scholarshipAllowanceInr);\r
            System.out.println("    &check; public    personFullName         : " + personFullName);\r
            System.out.println("    &cross; private   nationalIdentityNumber : [BLOCKED - Inaccessible in Subclass]");\r
        }\r
\r
        public void applyMeritIncrement(double incrementAmount) {\r
            // Modifying inherited protected field\r
            this.scholarshipAllowanceInr += incrementAmount;\r
            System.out.printf("    [Increment Applied] New allowance for %s: ₹%,.2f\\n",\r
                    this.personFullName, this.scholarshipAllowanceInr);\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Collaborator Class: AcademyAuditor (Same Package, Non-Subclass)\r
    // ------------------------------------------------------------------------\r
    public static class AcademyAuditor {\r
        public void auditPerson(AcademyPerson person) {\r
            System.out.println("  [Inside AcademyAuditor (Same Package, Non-Subclass)]:");\r
            // 1. private -> NOT ACCESSIBLE\r
            // 2. default -> ACCESSIBLE (same package)\r
            // 3. protected -> ACCESSIBLE (same package)\r
            // 4. public -> ACCESSIBLE (everywhere)\r
\r
            System.out.println("    &check; default   person.campusLocation         : " + person.campusLocation);\r
            System.out.println("    &check; protected person.scholarshipAllowanceInr: ₹" + person.scholarshipAllowanceInr);\r
            System.out.println("    &check; public    person.personFullName         : " + person.personFullName);\r
            System.out.println("    &cross; private   person.nationalIdentityNumber : [BLOCKED - Private to AcademyPerson]");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Comprehensive Demonstrations of All 4 Access Modifiers\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: THE 4 ACCESS MODIFIERS (private, default, protected, public)");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Printing the 4x4 Access Matrix\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> THE COMPLETE JAVA ACCESS MODIFIER MATRIX:");\r
        System.out.println("  +-----------------+------------+--------------+------------------+-------+");\r
        System.out.println("  | Modifier        | Same Class | Same Package | Subclass (Diff)  | World |");\r
        System.out.println("  +-----------------+------------+--------------+------------------+-------+");\r
        System.out.println("  | private         |    YES     |      NO      |        NO        |  NO   |");\r
        System.out.println("  | default (none)  |    YES     |     YES      |        NO        |  NO   |");\r
        System.out.println("  | protected       |    YES     |     YES      |       YES        |  NO   |");\r
        System.out.println("  | public          |    YES     |     YES      |       YES        |  YES  |");\r
        System.out.println("  +-----------------+------------+--------------+------------------+-------+\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Accessing Members from Within the Declaring Class\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 2: Self-Access Inside Declaring Class (AcademyPerson)");\r
        AcademyPerson person = new AcademyPerson();\r
        person.displaySelfInspection();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Accessing Members from a Subclass (AcademyTrainee)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Inherited Access Inside Subclass (AcademyTrainee)");\r
        AcademyTrainee swadeepTrainee = new AcademyTrainee();\r
        swadeepTrainee.displayInheritedAccess();\r
        swadeepTrainee.applyMeritIncrement(3500.00);\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 4: Accessing Members from a Neighbor Class in Same Package\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 4: Package-Private & Protected Access from Same-Package Auditor");\r
        AcademyAuditor auditor = new AcademyAuditor();\r
        auditor.auditPerson(person);\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 5: Best Practices Rule Summary\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 5: Access Modifier Selection Hierarchy (Sukanta Hui's Law)");\r
        System.out.println("  1. Default to 'private' for all instance fields and helper methods.");\r
        System.out.println("  2. Use 'package-private' for package-internal collaboration classes.");\r
        System.out.println("  3. Use 'protected' ONLY for methods designed to be overridden by subclasses.");\r
        System.out.println("  4. Use 'public' for official API contracts and stable domain services.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" ACCESS MODIFIERS OVERVIEW DEMONSTRATION COMPLETE - BARRACKPORE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 12: Access Modifiers Overview: private, default, protected, public\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4-TIER ACCESS MATRIX:\r
   -----------------------------------------------------------------------------\r
   MODIFIER          SAME CLASS | SAME PACKAGE | SUBCLASS (DIFF PKG) | WORLD\r
   -----------------------------------------------------------------------------\r
   private              YES            NO                 NO            NO\r
   default (none)       YES           YES                 NO            NO\r
   protected            YES           YES                YES            NO\r
   public               YES           YES                YES           YES\r
   -----------------------------------------------------------------------------\r
\r
2. SCOPE DEFINITIONS:\r
   - \`private\`          : Only visible inside the declaring class.\r
   - \`default\` (Package): Visible to all classes in the same package directory.\r
   - \`protected\`        : Package-private + Subclasses anywhere via inheritance.\r
   - \`public\`           : Globally visible from any class (subject to JPMS).\r
\r
3. TOP-LEVEL VS MEMBER ACCESS RULES:\r
   - Top-Level Classes  : Can ONLY be \`public\` or \`package-private\` (no modifier).\r
   - Member Members     : Can have any of the 4 modifiers.\r
   - Local Variables    : CANNOT have access modifiers (block-scoped only).\r
   - Interface Members  : Fields are \`public static final\`; methods \`public abstract\`.\r
\r
4. METHOD OVERRIDING ACCESS RULE:\r
   - An overriding method CANNOT reduce visibility (can stay same or widen).\r
   - Example: A \`protected\` parent method can be overridden as \`protected\` or \`public\`,\r
     but NEVER as \`default\` or \`private\`.\r
\r
5. SUKANTA HUI'S CONCENTRIC RINGS ANALOGY:\r
   - Ring 1 (Private)  : Your Inner Sanctum (Private fields & algorithms).\r
   - Ring 2 (Default)  : Your Local Village (Package collaborator classes).\r
   - Ring 3 (Protected): Your Extended Family (Subclass inheritance hooks).\r
   - Ring 4 (Public)   : The Global Highway (Official public API contracts).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What are the 4 Access Modifiers in Java and their visibility order from most restrictive to least restrictive?",shortAnswer:"1. private (most restrictive) → 2. default (package-private) → 3. protected → 4. public (least restrictive).",explanation:"Java controls member visibility through these 4 tiers. Private restricts to the same class; default extends to the same package; protected extends to subclasses across packages; public extends globally.",hint:"Private → Default → Protected → Public.",level:"Beginner",codeExample:`private int a; // Class
int b;         // Package
protected int c; // Package + Subclass
public int d;    // World`},{question:"What is 'Package-Private' (Default) access in Java?",shortAnswer:"The access level applied when no modifier keyword is written; members are accessible to all classes in the same package.",explanation:"There is no keyword named 'default' for access control (except in interfaces for default methods). Leaving a member without a modifier gives it package-private access, making it visible to all classes in that exact package directory.",hint:"No modifier specified = visible in the same package.",level:"Beginner",codeExample:"class PackageHelper { void assist() {} } // Both class and method are package-private"},{question:"What is the difference between 'default' (package-private) and 'protected' access?",shortAnswer:"'protected' allows subclasses in DIFFERENT packages to access the member via inheritance; 'default' does NOT allow cross-package subclass access.",explanation:"Both modifiers allow full access within the same package. However, if a subclass extends the parent from another package, it can access 'protected' parent members but is completely blocked from 'default' parent members.",hint:"Protected crosses package boundaries for subclasses.",level:"Intermediate",codeExample:`// Package A:
public class Parent { protected void hook() {} void internal() {} }
// Package B:
public class Child extends Parent { void test() { hook(); /* internal() is illegal! */ } }`},{question:"Can a top-level (outer) class in Java be declared 'private' or 'protected'?",shortAnswer:"No. Top-level classes can only be 'public' or package-private (no modifier).",explanation:"A top-level class cannot be 'private' because it would be unusable by any other file, nor 'protected' because package-level scoping already suffices. Only nested/inner classes can be private or protected.",hint:"Top-level classes have only 2 choices: public or default.",level:"Beginner",codeExample:`// Compile Error: private class MyClass {}
// Valid: public class MyClass {} or class MyClass {}`},{question:"How does a subclass in another package access a 'protected' member of its superclass?",shortAnswer:"Only through inheritance ('this.member' or 'super.member') or on references of the subclass's own type, NOT on a raw parent instance.",explanation:"Under JLS §6.6.2, a subclass in a different package cannot write 'Parent p = new Parent(); p.protectedField;' because it cannot access protected members on instances of the parent class directly, only on instances of its own subtype.",hint:"Protected access across packages requires subclass context.",level:"Advanced",codeExample:`class Sub extends Super {
    void test() {
        this.protectedMethod(); // Valid!
        // new Super().protectedMethod(); // Compile Error in different package!
    }
}`},{question:"What are the access modifier rules when overriding a method in a subclass?",shortAnswer:"The overriding method CANNOT reduce visibility (it must have the same or wider access modifier).",explanation:"If a parent method is 'protected', the child can make it 'protected' or 'public', but NOT 'default' or 'private'. Reducing visibility violates the Liskov Substitution Principle and causes a compile error ('attempting to assign weaker access privileges').",hint:"Visibility can stay the same or widen, never narrow.",level:"Intermediate",codeExample:`class Parent { protected void serve() {} }
class Child extends Parent { public void serve() {} } // Valid widening!`},{question:"What is the access level of members declared inside an Interface?",shortAnswer:"Fields are implicitly 'public static final'; methods are implicitly 'public abstract' (unless marked default, static, or private).",explanation:"Every field in an interface is an immutable public constant. Methods without bodies are implicitly public abstract. Java 9 allows private methods in interfaces for helper routines.",hint:"Interfaces are public contracts by default.",level:"Beginner",codeExample:`interface Worker {
    int MAX = 10; // public static final
    void work();  // public abstract
}`},{question:"Can a constructor have a different access modifier than its enclosing class?",shortAnswer:"Yes! A public class can have private, protected, or package-private constructors.",explanation:"For example, Singleton classes are 'public class Singleton' with a 'private Singleton()' constructor. Utility classes have private constructors to prevent instantiation.",hint:"Constructor access controls who can instantiate the class.",level:"Intermediate",codeExample:`public class MathUtils {
    private MathUtils() {} // Prevents instantiation while class is public
}`},{question:"What is the default access modifier of local variables declared inside a method?",shortAnswer:"Local variables have NO access modifiers (not even default); they are scoped strictly to the enclosing method block.",explanation:"Access modifiers (private, protected, public) cannot be applied to local variables. The only modifier allowed on a local variable is 'final'.",hint:"Local variables are block-scoped, not class members.",level:"Beginner",codeExample:`void test() {
    // public int x = 10; // Compile Error: illegal start of expression
    final int y = 20;     // Valid!
}`},{question:"How does the Java 9+ Module System (JPMS) restrict 'public' classes?",shortAnswer:"A public class is only accessible outside its module if its package is explicitly 'exported' in module-info.java.",explanation:"Before Java 9, 'public' meant universally accessible. With JPMS, if a package is not exported, its public classes are treated as internal and cannot be accessed by other modules.",hint:"Module boundaries supercede public access modifiers.",level:"Advanced",codeExample:`// module-info.java:
module academy.core {
    exports com.academy.api; // com.academy.internal remains hidden!
}`},{question:"Why should fields in a public API class NEVER be declared 'protected' unless designed for inheritance?",shortAnswer:"Because 'protected' exposes fields to anyone in the same package and tightly couples subclasses to internal field representations.",explanation:"Joshua Bloch (Effective Java Item 15) warns that 'protected' is part of the exported API and must be supported forever. Changing a protected field breaks external subclasses.",hint:"Protected fields become permanent public commitments.",level:"Intermediate",codeExample:`// BAD: protected double balance;
// GOOD: private double balance; protected double getBalance() { return balance; }`},{question:"Can two classes in DIFFERENT sub-packages (e.g. 'com.app.core' and 'com.app.core.util') access each other's default (package-private) members?",shortAnswer:"No! Sub-packages in Java are completely independent packages with zero inheritance of package-private access.",explanation:"In Java, package hierarchy is purely visual/conceptual. 'com.app.core' and 'com.app.core.util' are treated as two distinct, unrelated packages by the compiler and JVM.",hint:"Sub-packages do not inherit package-private visibility.",level:"Intermediate",codeExample:"// com.app.core.A cannot access package-private members in com.app.core.util.B"},{question:"What is 'Subsystem Encapsulation' and which access modifier is used for internal collaborator classes?",shortAnswer:"Package-private (default) access; it allows classes within a package to collaborate freely while presenting only 1 public facade class to the outside world.",explanation:"By making internal parsers, validators, and handlers package-private, outside packages only see the single public Service class, keeping the public API footprint minimal.",hint:"Package-private classes form internal subsystem machinery.",level:"Intermediate",codeExample:`class InternalParser {} // Package-private
public class PublicService { InternalParser p; } // Public Facade`},{question:"Can an abstract class have a 'private' abstract method?",shortAnswer:"No! Abstract methods MUST be implemented by subclasses, but private methods cannot be inherited or overridden.",explanation:"Combining 'private' with 'abstract' creates a logical contradiction that causes a compile-time error: 'illegal combination of modifiers: abstract and private'.",hint:"Abstract demands overriding; private forbids overriding.",level:"Beginner",codeExample:`// Compile Error:
// abstract class Demo { private abstract void compute(); }`},{question:"Can an abstract class have 'private' concrete methods?",shortAnswer:"Yes! Abstract classes can contain private concrete helper methods used by their own implemented methods.",explanation:"Private concrete methods in abstract classes provide shared internal utilities that are not exposed to child classes.",hint:"Concrete private helpers in abstract classes are completely legal.",level:"Beginner",codeExample:`abstract class BaseDao {
    private void logSql(String q) { ... }
    public void execute(String q) { logSql(q); doExec(q); }
}`},{question:"What is the access level of an enum constant?",shortAnswer:"Enum constants are implicitly 'public static final'.",explanation:"Every enum constant (e.g. 'Status.ACTIVE') is a globally accessible, immutable instance of the enum class.",hint:"Enum constants are public static final members.",level:"Beginner",codeExample:"enum Level { BEGINNER, ADVANCED } // Both are public static final Level"},{question:"How does the 'protected' modifier enable the 'Template Method Pattern' in OOP?",shortAnswer:"The parent class defines a public template workflow method that calls protected hook methods for subclasses to customize.",explanation:"In the Template Method pattern, the overall algorithm is final/public, while individual steps ('stepA()', 'stepB()') are declared protected so subclasses can override them without exposing them to general callers.",hint:"Protected hooks inside a public template method.",level:"Advanced",codeExample:`public abstract class ReportGenerator {
    public final void generate() { readData(); format(); }
    protected abstract void format(); // Protected hook
}`},{question:"What happens if a class attempts to import a package-private class from another package?",shortAnswer:"A compile-time error occurs: '<ClassName> is not public in <package>; cannot be accessed from outside package'.",explanation:"Package-private classes cannot be imported or referenced by classes located in any other package directory.",hint:"Package-private classes cannot be imported across packages.",level:"Beginner",codeExample:"// Compile Error: import com.other.PackagePrivateClass;"},{question:"Can an overridden method in a subclass throw MORE checked exceptions if its access modifier is widened?",shortAnswer:"No! Widening access does not allow throwing new or broader checked exceptions.",explanation:"Access modifier rules (visibility can stay same or widen) and exception rules (checked exceptions can stay same or narrow) are independent constraints of method overriding.",hint:"Visibility can widen, but checked exceptions must never widen.",level:"Intermediate",codeExample:`class Parent { void run() throws IOException {} }
class Child extends Parent { public void run() {} } // Valid: widened access, narrowed exceptions`},{question:"Why should utility classes (e.g. StringUtils, MathHelpers) have a 'private' constructor?",shortAnswer:"To prevent accidental instantiation with 'new' and suppress the compiler-generated default public constructor.",explanation:"If no constructor is declared, javac automatically generates a public no-arg constructor ('public UtilityClass()'). Declaring a private constructor suppresses this default.",hint:"Suppress compiler default constructor to enforce static-only usage.",level:"Beginner",codeExample:`public final class ValidationUtils {
    private ValidationUtils() { throw new AssertionError("No instances!"); }
}`},{question:"Can an inner class declared inside a method (Local Class) have access modifiers?",shortAnswer:"No! Local inner classes cannot have public, protected, private, or static modifiers.",explanation:"Local classes are scoped purely within the executing method block, just like local variables, and cannot declare access modifiers.",hint:"Local classes have no access modifiers.",level:"Intermediate",codeExample:`void process() {
    class LocalHelper {} // Valid: no access modifier allowed
}`},{question:"What is the visibility of a static nested class declared 'private' inside a public class?",shortAnswer:"Visible only within the enclosing outer class and its inner nestmates.",explanation:"Private static nested classes are commonly used for internal data structures (e.g. 'private static class Node<E>' in LinkedList) that external callers should never see.",hint:"Internal data structure hidden inside outer class.",level:"Intermediate",codeExample:`public class CustomList {
    private static class Node { int data; Node next; }
}`},{question:"How does the 'protected' modifier interact with Object's 'clone()' and 'finalize()' methods?",shortAnswer:"Object.clone() is protected in java.lang.Object; a class must override it as 'public' and implement Cloneable to allow external cloning.",explanation:"Because clone() is protected in Object, code in unrelated packages cannot call 'student.clone()' unless the Student class explicitly overrides clone() with public visibility.",hint:"clone() is protected in java.lang.Object.",level:"Advanced",codeExample:`public class Student implements Cloneable {
    @Override
    public Object clone() throws CloneNotSupportedException { return super.clone(); }
}`},{question:"Can a subclass make a public method 'protected'?",shortAnswer:"No! A subclass cannot reduce the visibility of an inherited method; overriding a public method as protected causes a compile error.",explanation:"Under polymorphic dispatch, any code holding a reference to the parent expects to call public methods. Narrowing visibility breaks polymorphic substitution.",hint:"Never reduce inherited visibility.",level:"Beginner",codeExample:"// Compile Error: 'attempting to assign weaker access privileges; was public'"},{question:"What is the access level of a default constructor generated by the Java compiler?",shortAnswer:"The default constructor receives the exact same access modifier as its enclosing class.",explanation:"If the class is declared 'public', the generated default constructor is 'public'. If the class is package-private, the generated default constructor is package-private.",hint:"Matches the visibility of the class declaration.",level:"Intermediate",codeExample:"// 'public class Student {}' → Compiler generates: 'public Student() {}'"},{question:"What is 'Friendly' access in legacy Java terminology?",shortAnswer:"An informal historical term for package-private (default) access.",explanation:"In early Java 1.0 documentation, package-private was informally called 'friendly access' because classes in the same package were considered friends that could see each other's default members.",hint:"Synonym for package-private access.",level:"Beginner",codeExample:"// 'Friendly' = Package-private = No modifier"},{question:"How do access modifiers affect Java Reflection performance and security?",shortAnswer:"Access modifiers are verified by the JVM security manager and bytecode verifier; reflective bypasses require SecurityPermission and add invocation overhead.",explanation:"Reflective invocations on non-public members require security checks that can be blocked in secure sandbox environments and disable certain JIT inlining optimizations.",hint:"Public access allows direct, fast JIT execution without reflective checks.",level:"Advanced",codeExample:"// JIT optimizes direct public/protected invocations with zero security check overhead"},{question:"Can a record in Java 16+ have private constructors or private static methods?",shortAnswer:"Yes! Records can declare private canonical/custom constructors and private static helper methods.",explanation:"Records support private static helper methods and private constructors when factory methods or builder patterns are preferred.",hint:"Records allow private constructors and static helpers.",level:"Intermediate",codeExample:`public record Point(int x, int y) {
    private Point { /* Validation */ }
    public static Point of(int x, int y) { return new Point(x, y); }
}`},{question:"What is the 'Principle of Least Privilege' in choosing access modifiers?",shortAnswer:"Every module, class, and member should be granted the minimum visibility necessary to accomplish its intended function.",explanation:"Always start by declaring fields and helper methods 'private'. Only escalate to package-private if collaborating within the package, protected if designed for extension, and public for exported APIs.",hint:"Start at Private and escalate only when strictly necessary.",level:"Beginner",codeExample:"1. private → 2. package-private → 3. protected → 4. public"},{question:"What is Sukanta Hui's Concentric Circle Hierarchy for Access Modifiers?",shortAnswer:"Visualize 4 concentric rings: Private is the inner sanctum, Default is your local village (package), Protected is your extended family (subclasses), and Public is the global highway.",explanation:"At the Barrackpore academy, Sukanta Hui teaches this mental model to ensure students never hesitate on access control. Keep your inner sanctum guarded, collaborate freely in your village, share heritage with your family, and open only official gates to the highway.",hint:"Inner Sanctum → Village → Family → Highway.",level:"Beginner",codeExample:`// Sukanta Hui's Hierarchy:
// Private (Sanctum) → Default (Village) → Protected (Family) → Public (Highway)`}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes expandRings {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.02); opacity: 1; }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-rings {
            animation: expandRings 4s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Visibility & Access Control Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Access Modifiers Overview: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"private"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"default"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"protected"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"public"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete 4-tier visibility architecture of Java: analyzing the full 4x4 access matrix, understanding package boundaries, cross-package subclass inheritance rules with ",e.jsx("code",{className:"text-amber-400 font-mono",children:"protected"}),", method overriding visibility constraints, and applying the Principle of Least Privilege."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," The Complete 4x4 Access Control Matrix"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"Java controls member and type visibility across 4 architectural scopes:"}),e.jsx("div",{className:"w-full overflow-x-auto rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-xs",children:e.jsxs("table",{className:"w-full text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-sky-400",children:[e.jsx("th",{className:"py-2.5 px-3",children:"Access Modifier"}),e.jsx("th",{className:"py-2.5 px-3 text-center",children:"Same Class"}),e.jsx("th",{className:"py-2.5 px-3 text-center",children:"Same Package"}),e.jsx("th",{className:"py-2.5 px-3 text-center",children:"Subclass (Diff Pkg)"}),e.jsx("th",{className:"py-2.5 px-3 text-center",children:"World (Anywhere)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"py-2.5 px-3 font-bold text-purple-400",children:"private"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"py-2.5 px-3 font-bold text-sky-400",children:"default (package-private)"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"py-2.5 px-3 font-bold text-amber-400",children:"protected"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-rose-400 font-bold",children:"NO"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"py-2.5 px-3 font-bold text-emerald-400",children:"public"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"}),e.jsx("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:"YES"})]})]})]})}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-indigo-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-indigo-300",children:"Classroom Case Study (Barrackpore Person & Trainee Hierarchy):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," extended ",e.jsx("code",{className:"text-sky-300 font-mono",children:"AcademyPerson"}),", his subclass gained direct access to ",e.jsx("code",{className:"text-amber-400 font-mono",children:"protected double scholarshipAllowanceInr"})," and ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"public String personFullName"}),", but his private national ID remained completely hidden within the parent class."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Concentric Rings of Visibility: From Inner Sanctum to Global Highway"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing Sukanta Hui's 4 concentric rings of Java access control:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 330",className:"w-full h-auto","aria-label":"Concentric Rings of Java Access Modifiers Diagram",children:[e.jsx("rect",{x:"25",y:"25",width:"870",height:"280",rx:"14",fill:"#022c22",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"50",y:"52",fill:"#34d399",fontSize:"12",fontWeight:"bold",children:"RING 4: PUBLIC (The Global Highway)"}),e.jsx("text",{x:"50",y:"68",fill:"#a7f3d0",fontSize:"9",children:"Accessible by all classes across all packages & modules"}),e.jsx("rect",{x:"60",y:"80",width:"800",height:"210",rx:"12",fill:"#451a03",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"105",fill:"#fde68a",fontSize:"12",fontWeight:"bold",children:"RING 3: PROTECTED (The Extended Family)"}),e.jsx("text",{x:"80",y:"120",fill:"#fef3c7",fontSize:"9",children:"Accessible in same package + all subclasses across different packages"}),e.jsx("rect",{x:"100",y:"135",width:"720",height:"140",rx:"10",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"120",y:"158",fill:"#bae6fd",fontSize:"12",fontWeight:"bold",children:"RING 2: DEFAULT / PACKAGE-PRIVATE (The Village)"}),e.jsx("text",{x:"120",y:"172",fill:"#bae6fd",fontSize:"9",children:"Accessible only to classes residing within the exact same package"}),e.jsx("rect",{x:"140",y:"188",width:"640",height:"75",rx:"8",fill:"#3b0764",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"160",y:"212",fill:"#f3e8ff",fontSize:"12",fontWeight:"bold",children:"RING 1: PRIVATE (The Inner Sanctum)"}),e.jsx("text",{x:"160",y:"228",fill:"#e9d5ff",fontSize:"9",children:"Strictly confined to the enclosing declaring class and its nestmates"}),e.jsx("text",{x:"160",y:"246",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"&check; Foundation of True OOP Encapsulation & Data Hiding"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"AccessModifiersOverviewDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The code below demonstrates all 4 access levels inside the declaring class, inherited subclass access across package boundaries, and same-package collaborator access:"}),e.jsx(t,{fileName:"AccessModifiersOverviewDemo.java",code:h})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Overriding Visibility Rule"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["When overriding a method in a subclass, visibility can stay the same or widen (e.g. ",e.jsx("code",{className:"text-sky-300 font-mono",children:"protected → public"}),"), but can NEVER be narrowed (",e.jsx("code",{className:"text-rose-400 font-mono",children:"public → protected"})," causes a compile error)."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Top-Level Class Constraints"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Top-level outer classes can only be ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"public"})," or ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"package-private"})," (no modifier). They can never be ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private"})," or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"protected"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Sub-Packages Are Independent"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["In Java, ",e.jsx("code",{className:"text-purple-300 font-mono",children:"com.app.core"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"com.app.core.util"})," are treated as two distinct, unrelated packages. They do NOT share package-private access."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Principle of Least Privilege"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Always start by declaring members ",e.jsx("code",{className:"text-amber-300 font-mono",children:"private"}),". Elevate to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"package-private"})," for subsystem collaboration, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"protected"})," for template hooks, and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"public"})," only for stable API contracts."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Declaring Protected Fields in Public Classes"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Declaring fields ",e.jsx("code",{className:"text-rose-300 font-mono",children:"protected"})," exposes them to all classes in the same package and creates permanent subclass dependencies that cannot be refactored later."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// DANGEROUS: Protected field locks implementation
public class Parent {
    protected double balance; // Hard to refactor later!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Private Fields with Protected Accessors"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Keep fields private and provide ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"protected"})," getter/setter methods for subclasses, preserving encapsulation and safe refactoring."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Private field with protected accessor
public class Parent {
    private double balance;
    protected double getBalance() { return balance; }
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-sky-500/10 p-6 md:p-8 rounded-2xl border border-indigo-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why does Java forbid private abstract methods?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"abstract"})," keyword is an explicit command demanding that a subclass ",e.jsx("strong",{children:"must"})," provide an implementation. However, the ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"private"})," keyword dictates that the method is strictly invisible to all subclasses! Combining them creates an unresolvable architectural paradox: a subclass would be forced to override a method it is not permitted to see! Hence, the compiler rejects ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private abstract"})," on sight."]})]}),e.jsx(a,{quote:"Think of Java's access modifiers as concentric rings of trust: Private is your inner sanctum, Default is your local village, Protected is your extended family, and Public is the global highway. Guard your sanctum and open only official gates to the highway.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(n,{questions:g})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(r,{content:m,fileName:"Topic12_Access_Modifiers_Overview_Note.txt"})]})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 13: Getter and Setter Methods: Accessor and Mutator Conventions\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: The JavaBeans Specification & Accessor/Mutator Patterns\r
 * ----------------------------------------------------------------------------\r
 * 1. What are Getters (Accessors) and Setters (Mutators)?\r
 *    - Standardized public methods used to read (get) and update (set) private fields.\r
 *    - They form the official Java contract defined in the JavaBeans API Specification (1997).\r
 *\r
 * 2. Official JavaBean Naming Conventions:\r
 *    -------------------------------------------------------------------------\r
 *    PROPERTY TYPE      FIELD NAME         GETTER CONVENTION      SETTER CONVENTION\r
 *    -------------------------------------------------------------------------\r
 *    Object/Primitive   studentName        getStudentName()       setStudentName(String n)\r
 *    Numeric            courseFeeInr       getCourseFeeInr()      setCourseFeeInr(double f)\r
 *    boolean (Primitive)isScholarshipHolder isScholarshipHolder()  setScholarshipHolder(boolean b)\r
 *    Boolean (Wrapper)  isEnrolled         getIsEnrolled()        setIsEnrolled(Boolean b)\r
 *    Indexed Array/List skills             getSkills(int i)       setSkills(int i, String s)\r
 *    -------------------------------------------------------------------------\r
 *\r
 * 3. Why Frameworks Rely on JavaBean Conventions:\r
 *    - Spring Boot (JSON serialization via Jackson)\r
 *    - Hibernate / JPA (Entity property mapping)\r
 *    - Jakarta EE / Struts / JSP (EL expression \`\${student.studentName}\`)\r
 *    All frameworks inspect class metadata via Reflection to find \`get...\` and \`set...\`\r
 *    methods rather than reading fields directly!\r
 *\r
 * 4. Fluent Setters:\r
 *    - Standard JavaBeans specify \`void setProperty(...)\`, but modern fluent builders\r
 *      return \`this\` (\`return this;\`) for method chaining.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class GettersSettersConventionsDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Domain Class: TraineeEnrollmentBean (Strict JavaBean Standard)\r
    // ------------------------------------------------------------------------\r
    public static class TraineeEnrollmentBean {\r
\r
        // --- Private Encapsulated Properties ---\r
        private int rollNumber;\r
        private String studentFullName;\r
        private double courseFeeInr;\r
        private boolean activeScholarship;   // Primitive boolean -> uses is...() getter\r
        private Boolean remoteAccessGranted; // Wrapper Boolean -> uses get...() getter\r
        private List<String> technicalSkillsList;\r
\r
        // No-Arg Constructor (Mandatory for JavaBean Specification & Frameworks)\r
        public TraineeEnrollmentBean() {\r
            this.technicalSkillsList = new ArrayList<>();\r
        }\r
\r
        // Parameterized Constructor\r
        public TraineeEnrollmentBean(int rollNumber, String studentFullName, double courseFeeInr, boolean activeScholarship) {\r
            this();\r
            this.rollNumber = rollNumber;\r
            this.studentFullName = studentFullName;\r
            this.courseFeeInr = courseFeeInr;\r
            this.activeScholarship = activeScholarship;\r
            this.remoteAccessGranted = Boolean.FALSE;\r
        }\r
\r
        // --- Standard JavaBean Accessors (Getters) ---\r
        public int getRollNumber() {\r
            return rollNumber;\r
        }\r
\r
        public String getStudentFullName() {\r
            return studentFullName;\r
        }\r
\r
        public double getCourseFeeInr() {\r
            return courseFeeInr;\r
        }\r
\r
        // Primitive boolean getter: 'is' prefix convention\r
        public boolean isActiveScholarship() {\r
            return activeScholarship;\r
        }\r
\r
        // Wrapper Boolean getter: 'get' prefix convention\r
        public Boolean getRemoteAccessGranted() {\r
            return remoteAccessGranted;\r
        }\r
\r
        // Encapsulated collection getter (Unmodifiable View)\r
        public List<String> getTechnicalSkillsList() {\r
            return Collections.unmodifiableList(this.technicalSkillsList);\r
        }\r
\r
        // Indexed Accessor: getSkill at index\r
        public String getSkill(int index) {\r
            if (index >= 0 && index < technicalSkillsList.size()) {\r
                return technicalSkillsList.get(index);\r
            }\r
            return null;\r
        }\r
\r
        // --- Standard JavaBean Mutators (Setters) ---\r
        public void setRollNumber(int rollNumber) {\r
            if (rollNumber <= 0) {\r
                System.out.println("  [Setter Warning] Roll number must be positive. Rejected: " + rollNumber);\r
                return;\r
            }\r
            this.rollNumber = rollNumber;\r
        }\r
\r
        public void setStudentFullName(String studentFullName) {\r
            if (studentFullName == null || studentFullName.trim().isEmpty()) {\r
                System.out.println("  [Setter Warning] Full name cannot be blank.");\r
                return;\r
            }\r
            this.studentFullName = studentFullName.trim();\r
        }\r
\r
        public void setCourseFeeInr(double courseFeeInr) {\r
            if (courseFeeInr < 0.0) {\r
                System.out.println("  [Setter Warning] Course fee cannot be negative. Rejected: ₹" + courseFeeInr);\r
                return;\r
            }\r
            this.courseFeeInr = courseFeeInr;\r
        }\r
\r
        public void setActiveScholarship(boolean activeScholarship) {\r
            this.activeScholarship = activeScholarship;\r
        }\r
\r
        public void setRemoteAccessGranted(Boolean remoteAccessGranted) {\r
            this.remoteAccessGranted = (remoteAccessGranted != null) ? remoteAccessGranted : Boolean.FALSE;\r
        }\r
\r
        // Indexed Mutator / Helper\r
        public void addSkill(String skill) {\r
            if (skill != null && !skill.trim().isEmpty()) {\r
                this.technicalSkillsList.add(skill.trim());\r
            }\r
        }\r
\r
        // --- Modern Fluent Setter Variant (Returns 'this' for chaining) ---\r
        public TraineeEnrollmentBean withStudentFullName(String name) {\r
            setStudentFullName(name);\r
            return this;\r
        }\r
\r
        public TraineeEnrollmentBean withCourseFeeInr(double fee) {\r
            setCourseFeeInr(fee);\r
            return this;\r
        }\r
\r
        public void printBeanSummary() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | Roll Number    : %-42d |\\n", rollNumber);\r
            System.out.printf("  | Student Name   : %-42s |\\n", studentFullName);\r
            System.out.printf("  | Course Fee     : ₹%-42.2f |\\n", courseFeeInr);\r
            System.out.printf("  | Has Scholarship: %-42b |\\n", activeScholarship);\r
            System.out.printf("  | Remote Access  : %-42s |\\n", remoteAccessGranted);\r
            System.out.printf("  | Skills Count   : %-42d |\\n", technicalSkillsList.size());\r
            System.out.printf("  | Skills Items   : %-42s |\\n", technicalSkillsList.toString());\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Simulated JSON Serializer using JavaBean Reflection Conventions\r
    // ------------------------------------------------------------------------\r
    public static void simulateJacksonJsonSerialization(TraineeEnrollmentBean bean) {\r
        System.out.println("  --> [Simulating Jackson JSON Serializer]");\r
        System.out.println("      Jackson discovers getters via reflection: getRollNumber(), getStudentFullName(), etc.");\r
        System.out.println("      Generated JSON Payload:");\r
        System.out.println("      {");\r
        System.out.printf("        \\"rollNumber\\": %d,\\n", bean.getRollNumber());\r
        System.out.printf("        \\"studentFullName\\": \\"%s\\",\\n", bean.getStudentFullName());\r
        System.out.printf("        \\"courseFeeInr\\": %.2f,\\n", bean.getCourseFeeInr());\r
        System.out.printf("        \\"activeScholarship\\": %b,\\n", bean.isActiveScholarship());\r
        System.out.printf("        \\"remoteAccessGranted\\": %s,\\n", bean.getRemoteAccessGranted());\r
        System.out.printf("        \\"skills\\": %s\\n", bean.getTechnicalSkillsList().toString());\r
        System.out.println("      }");\r
        System.out.println("  <-- [Serialization Complete]\\n");\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Comprehensive Demonstrations of Accessor/Mutator Conventions\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: JAVABEAN GETTERS & SETTERS CONVENTIONS");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Instantiating Bean & Modifying via Setters\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Instantiating TraineeEnrollmentBean for Swadeep Paul (Barrackpore)");\r
        TraineeEnrollmentBean swadeepBean = new TraineeEnrollmentBean();\r
\r
        // Mutating fields via standard setters\r
        swadeepBean.setRollNumber(101);\r
        swadeepBean.setStudentFullName("Swadeep Paul");\r
        swadeepBean.setCourseFeeInr(8500.00);\r
        swadeepBean.setActiveScholarship(true);\r
        swadeepBean.setRemoteAccessGranted(Boolean.TRUE);\r
        swadeepBean.addSkill("Core Java");\r
        swadeepBean.addSkill("Spring Boot");\r
        swadeepBean.addSkill("PostgreSQL");\r
\r
        swadeepBean.printBeanSummary();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Reading Properties via Getters (Standard vs Boolean Conventions)\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 2: Inspecting Accessor Conventions");\r
        System.out.println("  getRollNumber()             : " + swadeepBean.getRollNumber());\r
        System.out.println("  getStudentFullName()        : " + swadeepBean.getStudentFullName());\r
        System.out.println("  getCourseFeeInr()           : ₹" + swadeepBean.getCourseFeeInr());\r
        System.out.println("  isActiveScholarship()       : " + swadeepBean.isActiveScholarship() + " (Primitive boolean uses 'is')");\r
        System.out.println("  getRemoteAccessGranted()    : " + swadeepBean.getRemoteAccessGranted() + " (Wrapper Boolean uses 'get')");\r
        System.out.println("  getSkill(0) [Indexed]       : " + swadeepBean.getSkill(0));\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Testing Invariant Guards inside Setters\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Testing Validation Logic in Mutators");\r
        System.out.println("Attempting invalid fee: swadeepBean.setCourseFeeInr(-5000.0);");\r
        swadeepBean.setCourseFeeInr(-5000.0); // Rejected!\r
\r
        System.out.println("Attempting blank name: swadeepBean.setStudentFullName(\\"  \\");");\r
        swadeepBean.setStudentFullName("  "); // Rejected!\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 4: Modern Fluent Builder Chaining\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 4: Modern Fluent Chaining on Tuhina Das (Naihati)");\r
        TraineeEnrollmentBean tuhinaBean = new TraineeEnrollmentBean()\r
                .withStudentFullName("Tuhina Das")\r
                .withCourseFeeInr(9200.00);\r
        tuhinaBean.setRollNumber(102);\r
        tuhinaBean.setActiveScholarship(true);\r
        tuhinaBean.addSkill("Microservices");\r
        tuhinaBean.addSkill("Docker & Kubernetes");\r
\r
        tuhinaBean.printBeanSummary();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 5: Simulating Framework JSON Reflection\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 5: How Spring Boot / Jackson Utilizes JavaBean Getters");\r
        simulateJacksonJsonSerialization(swadeepBean);\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVABEAN GETTER & SETTER CONVENTIONS DEMO COMPLETE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 13: Getter and Setter Methods: Accessor and Mutator Conventions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVABEAN SPECIFICATION NAMING CONVENTIONS:\r
   -----------------------------------------------------------------------------\r
   PROPERTY TYPE       FIELD NAME          GETTER SYNTAX          SETTER SYNTAX\r
   -----------------------------------------------------------------------------\r
   Standard Objects    studentName         getStudentName()       setStudentName(String s)\r
   Numeric Primitives  courseFeeInr        getCourseFeeInr()      setCourseFeeInr(double d)\r
   boolean (Primitive) activeScholarship   isActiveScholarship()  setActiveScholarship(boolean b)\r
   Boolean (Wrapper)   remoteAccessGranted getRemoteAccessGranted() setRemoteAccessGranted(Boolean b)\r
   Indexed Elements    skills              getSkill(int i)        setSkill(int i, String s)\r
   -----------------------------------------------------------------------------\r
\r
2. WHY FRAMEWORKS RELY ON JAVABEANS:\r
   - Spring Boot (Jackson JSON mapping, form binding).\r
   - Hibernate / JPA (Entity column mapping via property access).\r
   - Jakarta EE / JSP (EL expression \`\${student.studentName}\`).\r
   - Frameworks inspect method names via Java Reflection Introspection to pair\r
     \`get...\` and \`set...\` with JSON keys and database columns.\r
\r
3. MODERN CONVENTIONS & VARIANTS:\r
   - Fluent Setters: Return \`this\` (\`return this;\`) for method chaining.\r
   - Java 16+ Records: Omit \`get\` prefix and use \`student.name()\` directly.\r
   - Virtual Properties: Computed on the fly in a getter without dedicated field.\r
\r
4. DEFENSIVE BEST PRACTICES:\r
   a) Validate all arguments inside setters (Throw \`IllegalArgumentException\` on error).\r
   b) Return unmodifiable views or cloned copies for arrays and collections.\r
   c) Never return \`null\` for collection getters (return \`Collections.emptyList()\`).\r
   d) Avoid heavy I/O, database queries, or blocking operations inside getters.\r
\r
5. SUKANTA HUI'S GOLDEN RULE:\r
   - "Every setter is a border security checkpoint; every getter is a protective\r
      diplomatic courier. Guard your gates and respect JavaBean naming standards."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,v=[{question:"What is the JavaBean Specification convention for Accessor (Getter) methods?",shortAnswer:"Prefix 'get' followed by the capitalized property name (e.g. 'getStudentName()'); for primitive boolean types, prefix 'is' (e.g. 'isActive()').",explanation:"The JavaBeans standard defines 'get<PropertyName>()' for returning a field's value without parameters. For primitive booleans, 'is<PropertyName>()' or 'has<PropertyName>()' is the official standard.",hint:"get for standard types; is for primitive booleans.",level:"Beginner",codeExample:`public String getName() { return name; }
public boolean isEnrolled() { return isEnrolled; }`},{question:"What is the JavaBean Specification convention for Mutator (Setter) methods?",shortAnswer:"Prefix 'set' followed by the capitalized property name, taking 1 argument of the property's type and returning 'void'.",explanation:"A standard setter must have the signature 'public void set<PropertyName>(PropertyType value)'. It mutates the internal state and optionally validates input.",hint:"set + CapitalizedName with void return.",level:"Beginner",codeExample:"public void setName(String name) { this.name = name; }"},{question:"Why do frameworks like Spring Boot, Jackson, and Hibernate strictly require JavaBean naming conventions?",shortAnswer:"Because they use Reflection and Introspection to dynamically discover properties, serialize JSON, bind form parameters, and map database columns.",explanation:`Jackson looks for 'getStudentName()' to create the JSON key '"studentName"'. Hibernate inspects 'setBalance()' to populate entity state from database rows. Violating conventions breaks framework automation.`,hint:"Reflection introspection relies on standardized prefixes.",level:"Intermediate",codeExample:'// Jackson converts getCourseFee() → { "courseFee": 8500.0 }'},{question:"What is the naming rule difference between primitive 'boolean' and wrapper 'Boolean' getters?",shortAnswer:"Primitive 'boolean' uses 'isPropertyName()'; Wrapper 'Boolean' (object reference) uses 'getPropertyName()'.",explanation:"Because a wrapper Boolean can be 'null' in addition to true/false, the JavaBeans spec dictates that object wrappers use 'get', while only primitive booleans use 'is'.",hint:"Primitive boolean = is...(); Wrapper Boolean = get...().",level:"Intermediate",codeExample:`private boolean active;       // public boolean isActive()
private Boolean remoteAccess; // public Boolean getRemoteAccess()`},{question:"What is an 'Indexed Getter/Setter' in the JavaBeans specification?",shortAnswer:"Methods that get or set an individual element at a specific index in an array or collection property.",explanation:"Indexed accessors follow the signature: 'public T getProperty(int index)' and 'public void setProperty(int index, T value)', allowing item-level access without returning the whole collection.",hint:"Index-based element accessors.",level:"Intermediate",codeExample:`public String getSkill(int index) { return skills[index]; }
public void setSkill(int index, String skill) { this.skills[index] = skill; }`},{question:"What is a 'Fluent Setter' and how does it deviate from traditional JavaBeans?",shortAnswer:"A fluent setter returns 'this' (the object reference) instead of 'void' to enable method chaining.",explanation:"While JavaBeans standard specifies 'void', modern builder APIs return 'this' (e.g. 'public Student withName(String n) { this.name = n; return this; }'), enabling chained invocations.",hint:"Returns 'this' for method chaining.",level:"Beginner",codeExample:"public Student withName(String name) { this.name = name; return this; }"},{question:"Why should a field name with two consecutive uppercase letters (e.g. 'uName') be avoided?",shortAnswer:"It causes Introspector decapitalization ambiguity in JavaBeans property mapping (e.g. 'getuName()' vs 'getUName()').",explanation:"The JavaBeans spec dictates that if the first two characters of a property are capitalized (e.g. 'URL'), decapitalization keeps both uppercase. Odd casings like 'uName' or 'eMail' create bugs in Jackson and Spring binding.",hint:"Stick to standard camelCase like 'userName' or 'email'.",level:"Advanced",codeExample:`// BAD: private String eMail; → Getter: geteMail() vs getEMail()
// GOOD: private String email; → Getter: getEmail()`},{question:"What is the difference between a JavaBean and a POJO (Plain Old Java Object)?",shortAnswer:"A JavaBean is a stricter POJO that implements Serializable, has a no-arg constructor, and exposes private fields via standard getters/setters.",explanation:"All JavaBeans are POJOs, but not all POJOs are JavaBeans. A POJO can have any constructor or method signature, whereas a JavaBean strictly complies with the 1997 Component specification.",hint:"JavaBean = POJO + Serializable + No-arg constructor + Getters/Setters.",level:"Beginner",codeExample:"// JavaBean: public class Student implements Serializable { public Student() {} ... }"},{question:"Why should getter methods generally avoid performing heavy I/O or network calls?",shortAnswer:"Getters are expected by frameworks and developers to be lightweight, idempotent, side-effect-free, and execute in O(1) time.",explanation:"Frameworks (like debuggers, serializers, and UI binders) call getters frequently. If a getter triggers a database query or REST call, it can cause latency spikes, N+1 query problems, and thread blocking.",hint:"Getters must be fast, lightweight, and side-effect-free.",level:"Intermediate",codeExample:`// BAD: public double getBalance() { return fetchFromRemoteBankApi(); }
// GOOD: public double getBalance() { return this.balance; }`},{question:"Can a getter method compute a derived property that has no underlying field?",shortAnswer:"Yes! A 'Virtual Property' calculates its return value on the fly from other existing fields.",explanation:`Writing 'public String getFullName() { return firstName + " " + lastName; }' exposes a 'fullName' property to frameworks and callers even though no 'private String fullName' field exists.`,hint:"Calculated property without dedicated field storage.",level:"Beginner",codeExample:'public String getFullName() { return firstName + " " + lastName; }'},{question:"How does Project Lombok (@Getter / @Setter) generate accessors at compile-time?",shortAnswer:"Using an Annotation Processor that modifies the Abstract Syntax Tree (AST) to inject standard getter/setter bytecode during compilation.",explanation:"Lombok eliminates boilerplate code by generating compliant JavaBeans accessors and mutators in bytecode while keeping the source code clean and concise.",hint:"Annotation processor AST bytecode injection.",level:"Intermediate",codeExample:"@Getter @Setter public class Student { private String name; }"},{question:"What happens if a getter method returns a mutable internal array directly?",shortAnswer:"It violates encapsulation by giving the caller a direct alias to the array, allowing external elements to be mutated.",explanation:"Arrays in Java are always mutable. To prevent representation exposure, getters should return a clone ('return array.clone();') or an unmodifiable List.",hint:"Always clone arrays before returning in getters.",level:"Intermediate",codeExample:"public String[] getSkills() { return skills.clone(); } // Safe defensive copy"},{question:"Can a setter method be marked 'final' and what is the benefit?",shortAnswer:"Yes! Marking a setter 'final' prevents subclasses from overriding it, guaranteeing that validation logic cannot be bypassed in children.",explanation:"If a parent class has strict invariant validation in 'public final void setAge(int age)', no subclass can override it to remove the validation check.",hint:"Locks validation rules across the inheritance tree.",level:"Intermediate",codeExample:"public final void setRollNumber(int roll) { if (roll <= 0) throw ...; this.roll = roll; }"},{question:"What is a 'Write-Only' property in JavaBean architecture?",shortAnswer:"A property that has a public setter but no getter (e.g. setPassword(String pwd)).",explanation:"Write-only properties accept configuration or credentials from callers/frameworks without allowing other components to read the stored secret back out.",hint:"Setter provided, getter omitted.",level:"Beginner",codeExample:"public void setSecretPin(String pin) { this.pinHash = hash(pin); } // No getSecretPin()"},{question:"What is a 'Read-Only' property in JavaBean architecture?",shortAnswer:"A property that has a public getter but no setter (e.g. getAccountId()).",explanation:"Read-only properties expose state (initialized during construction or computed dynamically) while preventing outside classes from modifying it.",hint:"Getter provided, setter omitted.",level:"Beginner",codeExample:"public int getAccountId() { return this.accountId; } // No setAccountId()"},{question:"How does the 'record' feature in Java 16+ name its accessor methods?",shortAnswer:"Records omit the 'get' prefix and use the component name directly (e.g. 'student.name()' instead of 'student.getName()').",explanation:"Record accessors use mathematical / functional naming: 'public int rollNumber()' and 'public String studentFullName()', departing from legacy JavaBeans 'get' prefixes.",hint:"Records use componentName() rather than getComponentName().",level:"Intermediate",codeExample:`record Student(int roll, String name) {}
int r = student.roll(); // Component accessor`},{question:"Why should setter parameters use the exact same name as the instance field?",shortAnswer:"It makes code self-documenting and uses 'this.fieldName = fieldName' to clearly distinguish field from parameter.",explanation:"Writing 'public void setName(String name) { this.name = name; }' is standard Java idiom. Disambiguating with 'this.' makes the binding explicit.",hint:"Parameter shadows field; use 'this.' to assign.",level:"Beginner",codeExample:"public void setBranch(String branch) { this.branch = branch; }"},{question:"What is 'Lazy Initialization' inside a getter method?",shortAnswer:"Deferring object creation until the getter is called for the very first time.",explanation:"If an object or heavy report is expensive to create and may not always be needed, the getter checks if the field is null, instantiates it on demand, and caches it.",hint:"Create on first get() call.",level:"Intermediate",codeExample:`public Report getReport() {
    if (report == null) report = generateHeavyReport();
    return report;
}`},{question:"How do ORM frameworks like Hibernate handle entities with getters/setters vs direct field access?",shortAnswer:"Hibernate can use 'AccessType.PROPERTY' (invoking getters/setters, triggering validation) or 'AccessType.FIELD' (using direct bytecode/reflection injection).",explanation:"Property access routes database column reads and writes through getters and setters, allowing business logic to run during entity hydration.",hint:"Property access vs Field access in JPA/Hibernate.",level:"Advanced",codeExample:"@Access(AccessType.PROPERTY) // Enforces getter/setter execution on DB load"},{question:"Can a setter method throw a checked exception?",shortAnswer:"Technically yes in Java syntax, but it is strongly discouraged by the JavaBeans specification and breaks framework auto-binding.",explanation:"Frameworks like Spring MVC and Jackson cannot handle checked exceptions in setters during HTTP parameter binding. Setters should throw IllegalArgumentException (unchecked) on validation errors.",hint:"Use unchecked RuntimeExceptions (IllegalArgumentException) in setters.",level:"Intermediate",codeExample:`public void setScore(int s) {
    if (s < 0) throw new IllegalArgumentException("Score cannot be negative");
}`},{question:"What is 'VetoableChangeListener' in the java.beans package?",shortAnswer:"A listener mechanism allowing external subscribers to validate and potentially reject (veto) a proposed property change in a JavaBean.",explanation:"Before a constrained property is updated, the setter fires a PropertyChangeEvent. If any listener throws a PropertyVetoException, the setter reverts the change.",hint:"Constrained property change listener in java.beans.",level:"Advanced",codeExample:'vetoSupport.fireVetoableChange("fee", oldFee, newFee);'},{question:"Can an accessor method have arguments?",shortAnswer:"No, standard property getters must take ZERO arguments (except indexed getters which take 1 int index).",explanation:"A method like 'public String getName(String format)' is a general business method, NOT a JavaBean getter property.",hint:"Standard getters take no parameters.",level:"Beginner",codeExample:"public String getName() { return name; } // Valid getter: 0 arguments"},{question:"Why should getters returning Collections never return null?",shortAnswer:"To prevent callers from having to write null checks and avoid NullPointerExceptions in for-each loops.",explanation:"If a list has no elements, return 'Collections.emptyList()' rather than 'null'. Callers can safely write 'for(var item : bean.getItems())' with zero NPE risk.",hint:"Always return empty collections, never null.",level:"Beginner",codeExample:"public List<String> getSkills() { return skills.isEmpty() ? Collections.emptyList() : skills; }"},{question:"What is 'PropertyDescriptor' in the java.beans.Introspector API?",shortAnswer:"A standard Java reflection class that describes a JavaBean property by pairing its getter (ReadMethod) and setter (WriteMethod).",explanation:"Introspector.getBeanInfo(Class).getPropertyDescriptors() is how Spring and Java frameworks programmatically discover and link matching getters and setters.",hint:"Introspection metadata pairing getter and setter.",level:"Advanced",codeExample:`PropertyDescriptor pd = new PropertyDescriptor("studentName", TraineeEnrollmentBean.class);
Method getter = pd.getReadMethod(); // getStudentFullName`},{question:"How does the 'synchronized' modifier on getters and setters support Thread Safety?",shortAnswer:"It prevents race conditions by acquiring the object's monitor lock on both reads and writes of shared mutable state.",explanation:"If Thread A is writing via 'setFee()' and Thread B is reading via 'getFee()', synchronizing both methods guarantees visibility and atomic state transitions.",hint:"Synchronize both getter and setter for thread-safe access.",level:"Intermediate",codeExample:`public synchronized double getFee() { return fee; }
public synchronized void setFee(double f) { this.fee = f; }`},{question:"What is the difference between an Immutable Class and a JavaBean?",shortAnswer:"JavaBeans are typically mutable with public no-arg constructors and setters; Immutable classes have final fields, no setters, and initialize via constructors.",explanation:"Traditional JavaBeans were designed for mutable component builders. Modern microservices favor immutable records/DTOs for concurrency safety.",hint:"Mutable component bean vs immutable domain record.",level:"Intermediate",codeExample:`// JavaBean: mutable with setters
// Immutable: final fields + constructor only`},{question:"Can a setter method trigger secondary side-effects like recalculating total balances or notifying listeners?",shortAnswer:"Yes! Encapsulating state modification inside a setter allows updating dependent cached fields and firing change notifications.",explanation:"When 'setUnitPrice(p)' is called, the setter can automatically update 'this.totalPrice = this.quantity * p' and notify listeners, keeping internal state consistent.",hint:"Centralized state mutation enables automated dependency updates.",level:"Intermediate",codeExample:`public void setPrice(double price) {
    this.price = price;
    recalculateTotal(); // Automated side-effect
}`},{question:"What is the danger of providing a setter for a collection property (e.g. 'setSkills(List<String> s)')?",shortAnswer:"Direct assignment creates an external alias and can overwrite the internal collection with an unvalidated or null list.",explanation:"A setter like 'this.skills = s;' lets callers pass null or clear the list from outside. It is safer to clear and copy: 'this.skills.clear(); if(s!=null) this.skills.addAll(s);'.",hint:"Copy collection contents; do not overwrite the list reference.",level:"Intermediate",codeExample:`public void setSkills(List<String> list) {
    this.skills = (list != null) ? new ArrayList<>(list) : new ArrayList<>();
}`},{question:"What is 'Bean Validation' (JSR 380 / Jakarta Validation) on getters and setters?",shortAnswer:"Standardized annotations like @NotNull, @Size, @Min, @Email placed on fields or getters to enforce declarative domain constraints.",explanation:"Frameworks like Hibernate Validator automatically validate annotated properties before persisting to databases or handling REST payloads.",hint:"Declarative validation annotations on JavaBean properties.",level:"Intermediate",codeExample:"@NotNull @Size(min = 2, max = 50) private String studentName;"},{question:"What is Sukanta Hui's Pedagogical Rule on Getters and Setters at the Barrackpore Academy?",shortAnswer:"Never treat getters and setters as mindless robotic boilerplate. Every setter is a border security checkpoint, and every getter is a protective diplomatic courier.",explanation:"At the Barrackpore academy, Sukanta Hui teaches that an unvalidated setter is an open invitation to data corruption. Validate inputs rigorously at the setter gate, return safe defensive copies from getters, and follow JavaBean naming rules so enterprise frameworks work with your code effortlessly.",hint:"Setters are border checkpoints; getters are diplomatic couriers.",level:"Beginner",codeExample:"// Sukanta Hui's Rule: Validate at setter → Guard invariants → Return unmodifiable/defensive copies from getters"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes bridgeGlow {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-bridge {
            animation: bridgeGlow 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"JavaBean Standards & Framework Contracts"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Getter and Setter Methods: Accessor and Mutator Conventions"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the official JavaBeans Specification conventions for accessors and mutators: dissecting ",e.jsx("code",{className:"text-sky-400 font-mono",children:"get...()"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"is...()"})," boolean conventions, understanding how Spring Boot, Jackson, and Hibernate use Reflection introspection to map JSON payloads and database columns, and building modern fluent chaining setters."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📋"})," The Official JavaBeans Accessor & Mutator Conventions"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"The JavaBeans API specification defines precise standardized naming rules that allow frameworks and IDEs to discover and bind properties automatically:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"Standard Property"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:[e.jsx("code",{className:"text-sky-300",children:"getStudentName()"})," & ",e.jsx("code",{className:"text-sky-300",children:"setStudentName(...)"})]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"Primitive boolean"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:[e.jsx("code",{className:"text-emerald-300",children:"isActiveScholarship()"})," (uses ",e.jsx("code",{className:"text-emerald-200",children:"is"})," prefix)"]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"Wrapper Boolean"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:[e.jsx("code",{className:"text-purple-300",children:"getRemoteAccess()"})," (uses ",e.jsx("code",{className:"text-purple-200",children:"get"})," prefix)"]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30",children:[e.jsx("h3",{className:"text-amber-400 font-bold text-sm mb-1",children:"Indexed Element"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:[e.jsx("code",{className:"text-amber-300",children:"getSkill(int i)"})," & ",e.jsx("code",{className:"text-amber-300",children:"setSkill(int i, s)"})]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Classroom Case Study (Jackson JSON Serialization in Barrackpore):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," and ",e.jsx("strong",{children:"Tuhina Das"})," were enrolled into the academy portal, Jackson JSON Serializer used Java Reflection to inspect our ",e.jsx("code",{className:"text-sky-300 font-mono",children:"TraineeEnrollmentBean"}),". By finding ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"getRollNumber()"})," and ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isActiveScholarship()"}),", it generated clean, compliant REST JSON payloads without exposing private fields directly!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The JavaBean Reflection Bridge: Frameworks → Getters/Setters → Private Fields"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing how Spring Boot, Jackson, and Hibernate interact with private state through standardized JavaBean accessor bridges:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 320",className:"w-full h-auto","aria-label":"JavaBean Reflection Bridge Diagram",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"bridgeArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#38bdf8"})}),e.jsx("marker",{id:"bridgeArrow2",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})})]}),e.jsx("rect",{x:"25",y:"25",width:"280",height:"270",rx:"10",fill:"#0f172a",stroke:"#6366f1",strokeWidth:"2"}),e.jsx("text",{x:"165",y:"52",fill:"#818cf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"ENTERPRISE FRAMEWORKS"}),e.jsx("text",{x:"165",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Spring Boot · Jackson · Hibernate"}),e.jsx("rect",{x:"40",y:"85",width:"250",height:"55",rx:"6",fill:"#1e1b4b",stroke:"#818cf8",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"105",fill:"#e0e7ff",fontSize:"10",fontWeight:"bold",children:"JSON Payload / REST API"}),e.jsx("text",{x:"50",y:"125",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:'{ "studentFullName": "Swadeep" }'}),e.jsx("rect",{x:"40",y:"150",width:"250",height:"55",rx:"6",fill:"#1e1b4b",stroke:"#818cf8",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"170",fill:"#e0e7ff",fontSize:"10",fontWeight:"bold",children:"JPA / SQL Table Mapping"}),e.jsx("text",{x:"50",y:"190",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:"SELECT course_fee_inr FROM trainees"}),e.jsx("rect",{x:"40",y:"215",width:"250",height:"65",rx:"6",fill:"#0f172a",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"235",fill:"#bae6fd",fontSize:"9",fontWeight:"bold",children:"Reflection Introspector:"}),e.jsx("text",{x:"50",y:"250",fill:"#94a3b8",fontSize:"8",children:"Pairs property names with matching"}),e.jsx("text",{x:"50",y:"265",fill:"#94a3b8",fontSize:"8",children:"get...() and set...() methods in bytecode"}),e.jsx("rect",{x:"340",y:"25",width:"290",height:"270",rx:"10",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"485",y:"52",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"JAVABEAN METHOD BRIDGE"}),e.jsx("text",{x:"485",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Public Getters & Setters Contract"}),e.jsx("rect",{x:"355",y:"85",width:"260",height:"55",rx:"6",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"365",y:"105",fill:"#bae6fd",fontSize:"10",fontWeight:"bold",children:"+ getStudentFullName() : String"}),e.jsx("text",{x:"365",y:"125",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"+ setStudentFullName(String s) : void"}),e.jsx("rect",{x:"355",y:"150",width:"260",height:"55",rx:"6",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"365",y:"170",fill:"#bae6fd",fontSize:"10",fontWeight:"bold",children:"+ isActiveScholarship() : boolean"}),e.jsx("text",{x:"365",y:"190",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"+ setActiveScholarship(boolean b) : void"}),e.jsx("rect",{x:"355",y:"215",width:"260",height:"65",rx:"6",fill:"#042f2e",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"365",y:"235",fill:"#a7f3d0",fontSize:"9",fontWeight:"bold",children:"Validation & Invariant Defense:"}),e.jsx("text",{x:"365",y:"252",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:"if (fee < 0) throw IllegalArgumentException"}),e.jsx("text",{x:"365",y:"268",fill:"#6ee7b7",fontSize:"8",children:"&check; Guards state before mutating"}),e.jsx("rect",{x:"665",y:"25",width:"230",height:"270",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"780",y:"52",fill:"#34d399",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"PROTECTED HEAP STATE"}),e.jsx("text",{x:"780",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Encapsulated Private Fields"}),e.jsx("rect",{x:"680",y:"85",width:"200",height:"195",rx:"6",fill:"#022c22",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"690",y:"110",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"- int rollNumber"}),e.jsx("text",{x:"690",y:"135",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"- String studentFullName"}),e.jsx("text",{x:"690",y:"160",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"- double courseFeeInr"}),e.jsx("text",{x:"690",y:"185",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"- boolean activeScholarship"}),e.jsx("text",{x:"690",y:"210",fill:"#a7f3d0",fontSize:"10",fontFamily:"monospace",children:"- List<String> skills"}),e.jsx("text",{x:"690",y:"250",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"Hidden & Secure in Heap"}),e.jsx("path",{d:"M 290 115 L 340 115",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#bridgeArrow)"}),e.jsx("path",{d:"M 615 115 L 665 115",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#bridgeArrow2)"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"GettersSettersConventionsDemo.java"})]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:["The runnable source code below showcases strict JavaBean naming conventions, boolean ",e.jsx("code",{className:"text-sky-300 font-mono",children:"is...()"})," rules, setter validation logic, indexed accessors, and simulated Jackson JSON reflection:"]}),e.jsx(t,{fileName:"GettersSettersConventionsDemo.java",code:b})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & JavaBean Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Boolean Getter Naming Rule"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Primitive ",e.jsx("code",{className:"text-sky-300 font-mono",children:"boolean"})," getters use the ",e.jsx("code",{className:"text-sky-300 font-mono",children:"is...()"})," prefix (e.g. ",e.jsx("code",{className:"text-slate-300 font-mono",children:"isActive()"}),"), whereas wrapper ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Boolean"})," getters use the standard ",e.jsx("code",{className:"text-sky-300 font-mono",children:"get...()"})," prefix (e.g. ",e.jsx("code",{className:"text-slate-300 font-mono",children:"getActive()"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Mandatory No-Arg Constructor"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Frameworks like Spring and Hibernate instantiate beans dynamically via reflection (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Class.getDeclaredConstructor().newInstance()"}),"), requiring every JavaBean to declare a public no-arg constructor."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Virtual Computed Properties"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["A getter does not require a backing field. Writing ",e.jsx("code",{className:"text-purple-300 font-mono",children:'public String getFullName() { return first + " " + last; }'})," exposes a valid read-only property to JSON serializers."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Never Throw Checked Exceptions in Setters"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Framework parameter binding fails if setters declare checked exceptions. Setters should throw unchecked ",e.jsx("code",{className:"text-amber-300 font-mono",children:"IllegalArgumentException"})," on validation errors."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Odd Field Casing (e.g. 'uName', 'eMail')"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Naming fields with an initial lowercase letter followed immediately by an uppercase letter causes Introspector decapitalization bugs in Jackson and Spring binding."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// BUG-PRONE: Introspector creates 'eMail' property!
private String eMail;
public String geteMail() { return eMail; }`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Standard CamelCase Naming"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Use standard camelCase (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"emailAddress"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"userName"}),") to ensure 100% flawless reflection mapping across all frameworks."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// CLEAN: Standard camelCase JavaBean mapping
private String emailAddress;
public String getEmailAddress() { return emailAddress; }`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 p-6 md:p-8 rounded-2xl border border-sky-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why did Java 16+ Records drop the 'get' prefix entirely?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-sky-300 font-mono",children:"get"})," prefix in JavaBeans was designed in 1997 for mutable GUI component introspection. In modern Java, ",e.jsx("strong",{children:"Records"})," represent immutable mathematical tuples (DTOs). Using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"student.rollNumber()"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"student.studentFullName()"})," aligns with functional programming standards, reduces syntactic noise, and clarifies that the accessor is an immutable component projection rather than a mutable JavaBean property!"]})]}),e.jsx(a,{quote:"Never view getters and setters as mindless robotic boilerplate. Every setter is a border security checkpoint that defends your invariants, and every getter is a protective diplomatic courier. Follow JavaBean naming standards, and the entire enterprise ecosystem will work with your code effortlessly.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(n,{questions:v})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(r,{content:f,fileName:"Topic13_Getters_Setters_Conventions_Note.txt"})]})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 14: Adding Business Validation Logic Inside Setters to Protect Object Integrity\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: Setters as Domain Invariant Gatekeepers\r
 * ----------------------------------------------------------------------------\r
 * 1. Why Validate Inside Setters?\r
 *    - In an enterprise application, data enters from untrusted sources (UI forms,\r
 *      REST payloads, CSV imports, external APIs).\r
 *    - An unvalidated setter is an open invitation to state corruption.\r
 *    - Validating inside mutators guarantees that an object can NEVER enter an\r
 *      invalid, illegal, or inconsistent state.\r
 *\r
 * 2. The 4 Essential Tiers of Setter Validation:\r
 *    - Tier 1: Null & Blank Checks (Objects.requireNonNull, isBlank()).\r
 *    - Tier 2: Normalization / Sanitization (trimming, toLowerCase, formatting).\r
 *    - Tier 3: Range & Format Bounds (regex checks, min/max limits, positive values).\r
 *    - Tier 4: Business Rule & Lifecycle Invariants (cross-field logic, state transitions).\r
 *\r
 * 3. Standard Exception Conventions:\r
 *    - IllegalArgumentException : When an argument violates domain constraints (e.g. age < 0).\r
 *    - NullPointerException     : When a mandatory argument is null (via Objects.requireNonNull).\r
 *    - IllegalStateException    : When the object's current state forbids the mutation.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.util.Objects;\r
import java.util.regex.Pattern;\r
\r
public class SetterValidationAndIntegrityDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Domain Class: TraineeAdmissionRecord (Strict Invariant Validation)\r
    // ------------------------------------------------------------------------\r
    public static class TraineeAdmissionRecord {\r
\r
        // Precompiled regex pattern for West Bengal Indian Mobile Numbers (e.g., +91 or 10 digits)\r
        private static final Pattern PHONE_PATTERN = Pattern.compile("^[6-9]\\\\d{9}$");\r
        private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");\r
\r
        // --- Encapsulated Private Fields ---\r
        private int studentRollNumber;\r
        private String studentFullName;\r
        private String contactPhoneNumber;\r
        private String verifiedEmailAddress;\r
        private double entranceScorePercentage;\r
        private double baseFeeInr;\r
        private double scholarshipDiscountPercentage;\r
        private String enrollmentStatus; // APPLIED, ENROLLED, SUSPENDED, GRADUATED\r
\r
        // Constructor delegating to setters for unified validation\r
        public TraineeAdmissionRecord(int rollNumber, String fullName, String phone, String email, double entranceScore, double baseFee) {\r
            setStudentRollNumber(rollNumber);\r
            setStudentFullName(fullName);\r
            setContactPhoneNumber(phone);\r
            setVerifiedEmailAddress(email);\r
            setEntranceScorePercentage(entranceScore);\r
            setBaseFeeInr(baseFee);\r
            this.scholarshipDiscountPercentage = 0.0;\r
            this.enrollmentStatus = "APPLIED";\r
        }\r
\r
        // --- Validated Setter 1: Roll Number (Positive Integer) ---\r
        public void setStudentRollNumber(int studentRollNumber) {\r
            if (studentRollNumber <= 0) {\r
                throw new IllegalArgumentException("Roll number must be strictly positive. Supplied: " + studentRollNumber);\r
            }\r
            this.studentRollNumber = studentRollNumber;\r
        }\r
\r
        // --- Validated Setter 2: Full Name (Sanitization + Length Validation) ---\r
        public void setStudentFullName(String studentFullName) {\r
            Objects.requireNonNull(studentFullName, "Student full name cannot be null.");\r
            String sanitized = studentFullName.trim();\r
            if (sanitized.isEmpty()) {\r
                throw new IllegalArgumentException("Student full name cannot be blank.");\r
            }\r
            if (sanitized.length() < 2 || sanitized.length() > 60) {\r
                throw new IllegalArgumentException("Name length must be between 2 and 60 characters. Supplied: '" + sanitized + "'");\r
            }\r
            this.studentFullName = sanitized;\r
        }\r
\r
        // --- Validated Setter 3: Indian Phone Number (Regex Validation) ---\r
        public void setContactPhoneNumber(String contactPhoneNumber) {\r
            Objects.requireNonNull(contactPhoneNumber, "Phone number cannot be null.");\r
            String cleanPhone = contactPhoneNumber.trim().replaceAll("[\\\\s\\\\-+]", "");\r
            if (cleanPhone.startsWith("91") && cleanPhone.length() == 12) {\r
                cleanPhone = cleanPhone.substring(2); // Strip country code +91\r
            }\r
            if (!PHONE_PATTERN.matcher(cleanPhone).matches()) {\r
                throw new IllegalArgumentException("Invalid 10-digit Indian mobile number: " + contactPhoneNumber);\r
            }\r
            this.contactPhoneNumber = cleanPhone;\r
        }\r
\r
        // --- Validated Setter 4: Email Address (Normalization + Regex) ---\r
        public void setVerifiedEmailAddress(String verifiedEmailAddress) {\r
            Objects.requireNonNull(verifiedEmailAddress, "Email address cannot be null.");\r
            String cleanEmail = verifiedEmailAddress.trim().toLowerCase();\r
            if (!EMAIL_PATTERN.matcher(cleanEmail).matches()) {\r
                throw new IllegalArgumentException("Invalid email format: " + verifiedEmailAddress);\r
            }\r
            this.verifiedEmailAddress = cleanEmail;\r
        }\r
\r
        // --- Validated Setter 5: Score Percentage (Range: 0.0 to 100.0) ---\r
        public void setEntranceScorePercentage(double entranceScorePercentage) {\r
            if (entranceScorePercentage < 0.0 || entranceScorePercentage > 100.0) {\r
                throw new IllegalArgumentException("Entrance score must be between 0.0% and 100.0%. Supplied: " + entranceScorePercentage);\r
            }\r
            this.entranceScorePercentage = entranceScorePercentage;\r
        }\r
\r
        // --- Validated Setter 6: Base Fee (Positive Financial Invariant) ---\r
        public void setBaseFeeInr(double baseFeeInr) {\r
            if (baseFeeInr < 0.0) {\r
                throw new IllegalArgumentException("Base fee cannot be negative. Supplied: ₹" + baseFeeInr);\r
            }\r
            this.baseFeeInr = baseFeeInr;\r
        }\r
\r
        // --- Validated Setter 7: Scholarship Discount (Conditional Business Logic) ---\r
        public void setScholarshipDiscountPercentage(double discountPercentage) {\r
            if (discountPercentage < 0.0 || discountPercentage > 50.0) {\r
                throw new IllegalArgumentException("Scholarship discount cannot exceed 50.0%. Attempted: " + discountPercentage + "%");\r
            }\r
            // Business Invariant: Merit discount requires entrance score >= 75.0%\r
            if (discountPercentage > 0.0 && this.entranceScorePercentage < 75.0) {\r
                throw new IllegalStateException("Student entrance score (" + this.entranceScorePercentage\r
                        + "%) is below the 75.0% threshold required for scholarship grants!");\r
            }\r
            this.scholarshipDiscountPercentage = discountPercentage;\r
        }\r
\r
        // --- Validated Setter 8: State Transition Lifecycle Validation ---\r
        public void transitionEnrollmentStatus(String newStatus) {\r
            Objects.requireNonNull(newStatus, "Status cannot be null.");\r
            String target = newStatus.trim().toUpperCase();\r
\r
            // Guarding State Machine Invariants\r
            if ("GRADUATED".equals(this.enrollmentStatus)) {\r
                throw new IllegalStateException("Cannot change status: Student has already GRADUATED!");\r
            }\r
            if ("SUSPENDED".equals(this.enrollmentStatus) && !"ENROLLED".equals(target)) {\r
                throw new IllegalStateException("Suspended student can only transition back to ENROLLED.");\r
            }\r
\r
            System.out.printf("  [State Transition] %s status changed: %s -> %s\\n",\r
                    this.studentFullName, this.enrollmentStatus, target);\r
            this.enrollmentStatus = target;\r
        }\r
\r
        // Calculated property: Net Payable Fee after discount\r
        public double getNetPayableFeeInr() {\r
            double discountAmount = (this.baseFeeInr * this.scholarshipDiscountPercentage) / 100.0;\r
            return this.baseFeeInr - discountAmount;\r
        }\r
\r
        // Getters\r
        public int getStudentRollNumber() { return studentRollNumber; }\r
        public String getStudentFullName() { return studentFullName; }\r
        public String getContactPhoneNumber() { return contactPhoneNumber; }\r
        public String getVerifiedEmailAddress() { return verifiedEmailAddress; }\r
        public double getEntranceScorePercentage() { return entranceScorePercentage; }\r
        public double getBaseFeeInr() { return baseFeeInr; }\r
        public double getScholarshipDiscountPercentage() { return scholarshipDiscountPercentage; }\r
        public String getEnrollmentStatus() { return enrollmentStatus; }\r
\r
        public void printRecordCard() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | Roll Number    : %-42d |\\n", studentRollNumber);\r
            System.out.printf("  | Student Name   : %-42s |\\n", studentFullName);\r
            System.out.printf("  | Phone Number   : +91-%-38s |\\n", contactPhoneNumber);\r
            System.out.printf("  | Email Address  : %-42s |\\n", verifiedEmailAddress);\r
            System.out.printf("  | Entrance Score : %-41.1f%% |\\n", entranceScorePercentage);\r
            System.out.printf("  | Base Fee       : ₹%-41.2f |\\n", baseFeeInr);\r
            System.out.printf("  | Scholarship    : %-41.1f%% |\\n", scholarshipDiscountPercentage);\r
            System.out.printf("  | Net Payable Fee: ₹%-41.2f |\\n", getNetPayableFeeInr());\r
            System.out.printf("  | Status         : %-42s |\\n", enrollmentStatus);\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Comprehensive Demonstrations of Setter Validation Defenses\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: BUSINESS VALIDATION INSIDE SETTERS");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Successful Instantiation with Valid Clean Data\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Creating Valid Student Record (Swadeep Paul - Barrackpore)");\r
        TraineeAdmissionRecord swadeep = new TraineeAdmissionRecord(\r
                101,\r
                "  Swadeep Paul  ", // Will be normalized/trimmed\r
                "+91 98301 23456",  // Will be sanitized to 9830123456\r
                "Swadeep.Paul@Barrackpore-Academy.EDU", // Will be lowercased\r
                92.5,\r
                15000.00\r
        );\r
\r
        // Granting merit scholarship (Valid because entranceScore 92.5 >= 75.0)\r
        swadeep.setScholarshipDiscountPercentage(25.0);\r
        swadeep.transitionEnrollmentStatus("ENROLLED");\r
        swadeep.printRecordCard();\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Catching Range & Format Violations via Setters\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 2: Testing Setter Validation Defenses Against Bad Data\\n");\r
\r
        // Test A: Invalid Phone Number\r
        try {\r
            System.out.print("  [Test A: Invalid Phone '12345'] -> ");\r
            swadeep.setContactPhoneNumber("12345");\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        // Test B: Invalid Score Percentage (150%)\r
        try {\r
            System.out.print("  [Test B: Score 150.0%]          -> ");\r
            swadeep.setEntranceScorePercentage(150.0);\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        // Test C: Invalid Negative Fee\r
        try {\r
            System.out.print("  [Test C: Negative Fee -₹8000]   -> ");\r
            swadeep.setBaseFeeInr(-8000.0);\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        // Test D: Invalid Email Format\r
        try {\r
            System.out.print("  [Test D: Malformed Email]       -> ");\r
            swadeep.setVerifiedEmailAddress("swadeep_invalid_email.com");\r
        } catch (IllegalArgumentException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Testing Cross-Field Business Invariants\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 3: Testing Conditional Business Invariant (Scholarship Eligibility)");\r
        TraineeAdmissionRecord tuhina = new TraineeAdmissionRecord(\r
                102, "Tuhina Das", "9876543210", "tuhina.das@naihati.edu", 68.0, 15000.00\r
        );\r
        System.out.println("  Tuhina Entrance Score: " + tuhina.getEntranceScorePercentage() + "% (Threshold: 75.0%)");\r
\r
        try {\r
            System.out.print("  Attempting 30% scholarship grant for Tuhina -> ");\r
            tuhina.setScholarshipDiscountPercentage(30.0);\r
        } catch (IllegalStateException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 4: Testing State Machine Lifecycle Guards\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> DEMO 4: Testing State Machine Transition Guards");\r
        swadeep.transitionEnrollmentStatus("GRADUATED");\r
\r
        try {\r
            System.out.print("  Attempting to change status of GRADUATED student to SUSPENDED -> ");\r
            swadeep.transitionEnrollmentStatus("SUSPENDED");\r
        } catch (IllegalStateException e) {\r
            System.out.println("CAUGHT & REJECTED: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" SETTER VALIDATION & INTEGRITY DEMONSTRATION COMPLETE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 14: Adding Business Validation Logic Inside Setters to Protect Object Integrity\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY VALIDATE INSIDE SETTERS?\r
   - Input comes from untrusted external sources (Forms, REST JSON, CSV files).\r
   - An unvalidated setter is an open door to data corruption.\r
   - Validating mutators guarantees that objects are ALWAYS in a valid state.\r
\r
2. THE 5-STAGE SETTER VALIDATION PIPELINE:\r
   -----------------------------------------------------------------------------\r
   STAGE 1: NULL & MANDATORY CHECK\r
            \`Objects.requireNonNull(input, "Field is mandatory");\`\r
   STAGE 2: SANITIZATION & NORMALIZATION\r
            \`String clean = input.trim().toLowerCase();\`\r
   STAGE 3: FORMAT & REGEX BOUNDS\r
            \`if (!PHONE_PATTERN.matcher(clean).matches()) throw ...;\`\r
   STAGE 4: RANGE & NUMERIC LIMITS\r
            \`if (score < 0.0 || score > 100.0) throw ...;\`\r
   STAGE 5: CROSS-FIELD & STATE TRANSITION GUARDS\r
            \`if (discount > 0 && this.score < 75.0) throw IllegalStateException;\`\r
   -----------------------------------------------------------------------------\r
\r
3. EXCEPTION THROWING CONVENTIONS:\r
   - \`IllegalArgumentException\` : Invalid parameter value (negative price, bad email).\r
   - \`NullPointerException\`     : Null passed for mandatory field.\r
   - \`IllegalStateException\`    : Operation forbidden in object's CURRENT state.\r
\r
4. DEFENSIVE BEST PRACTICES:\r
   a) Delegate constructor initialization to setters to reuse validation (DRY).\r
   b) Use precompiled static regex \`Pattern\` objects (\`private static final Pattern\`).\r
   c) Never fail silently (do not just \`return;\`—throw informative exceptions!).\r
   d) Mark setters \`final\` if called inside constructors to prevent child overrides.\r
\r
5. SUKANTA HUI'S BORDER SECURITY LAW:\r
   - "Inspect every passport, sanitize every crate, and reject illegal cargo at the gate.\r
      Every setter is a border checkpoint defending your application's domain truth."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"Why should setters contain business validation logic instead of blindly assigning parameters?",shortAnswer:"To protect object invariants, reject corrupted/malicious inputs, and guarantee that the object is always in a mathematically and logically valid state.",explanation:"External callers (REST controllers, UI forms, database parsers) can pass invalid data (e.g. negative prices, null names). Validating at the setter gate stops bad data from corrupting system memory.",hint:"Setters guard internal domain invariants against invalid external inputs.",level:"Beginner",codeExample:`public void setAge(int age) {
    if (age < 0 || age > 120) throw new IllegalArgumentException("Invalid age: " + age);
    this.age = age;
}`},{question:"Which standard Java exception should be thrown when a setter argument is invalid?",shortAnswer:"IllegalArgumentException (for bad arguments) and NullPointerException (for null arguments).",explanation:"Standard Java API design specifies throwing IllegalArgumentException (an unchecked RuntimeException) when a parameter violates domain constraints, and NullPointerException (or via Objects.requireNonNull) when a mandatory argument is null.",hint:"IllegalArgumentException for invalid values; NullPointerException for nulls.",level:"Beginner",codeExample:`Objects.requireNonNull(name, "Name cannot be null");
if (name.isBlank()) throw new IllegalArgumentException("Name cannot be blank");`},{question:"What is 'Input Sanitization / Normalization' inside a setter method?",shortAnswer:"Cleaning and standardizing input data (e.g. trimming whitespace, converting email to lowercase, removing punctuation) BEFORE validation and assignment.",explanation:"Sanitization removes extraneous characters (e.g. turning '+91 98301 23456' into '9830123456' or '  SWADEEP@GMAIL.COM ' into 'swadeep@gmail.com') to ensure consistent storage representation.",hint:"Clean data before validating and storing.",level:"Intermediate",codeExample:"this.email = email.trim().toLowerCase();"},{question:"Why should constructors delegate to setter methods for initialization?",shortAnswer:"To reuse validation logic in one single source of truth, avoiding duplicate validation code between constructors and setters.",explanation:"If a constructor writes 'setAge(age);' instead of 'this.age = age;', any change to age validation rules is automatically enforced across both construction and subsequent updates.",hint:"DRY (Don't Repeat Yourself) principle for invariant validation.",level:"Intermediate",codeExample:`public Student(int roll, String name) {
    setRoll(roll); // Reuses setter validation
    setName(name);
}`},{question:"When should an 'IllegalStateException' be thrown from a setter instead of 'IllegalArgumentException'?",shortAnswer:"When the parameter itself is valid, but the object's CURRENT STATE prevents the mutation (e.g. modifying an account that has already been closed).",explanation:"IllegalArgumentException means 'the argument you gave me is bad'; IllegalStateException means 'the object is currently in a state where this operation is forbidden'.",hint:"Bad argument vs Bad object state.",level:"Intermediate",codeExample:`if ("GRADUATED".equals(this.status)) {
    throw new IllegalStateException("Cannot modify record of a graduated student!");
}`},{question:"What is a 'Cross-Field Invariant' and how is it validated in a setter?",shortAnswer:"A business rule that depends on the relationship between two or more fields (e.g. 'discountPercentage > 0 requires entranceScore >= 75.0%').",explanation:"Some validations cannot be evaluated in isolation. A setter must check the incoming parameter against existing instance fields to ensure cross-field consistency.",hint:"Validating one field in relation to another field.",level:"Intermediate",codeExample:`public void setDiscount(double d) {
    if (d > 0 && this.score < 75.0) throw new IllegalStateException("Score too low for discount");
    this.discount = d;
}`},{question:"Why is 'Objects.requireNonNull(arg, message)' preferred over manual 'if (arg == null)' checks?",shortAnswer:"It is concise, standard in Java 7+, throws NullPointerException with a clear informative message, and enables fast JIT inlining.",explanation:`Objects.requireNonNull expresses developer intent directly in one clean line and returns the checked object, allowing fluent assignment: 'this.name = Objects.requireNonNull(name, "Name required");'.`,hint:"Standard, concise, fluent null defense.",level:"Beginner",codeExample:'this.studentName = Objects.requireNonNull(name, "Student name is required");'},{question:"How does precompiling regex 'Pattern' objects improve setter validation performance?",shortAnswer:`Creating 'private static final Pattern PATTERN = Pattern.compile("...")' compiles the regex state machine ONCE at class loading rather than re-compiling it on every setter call.`,explanation:"Using 'String.matches()' compiles a new Pattern object on every single invocation, which creates CPU overhead in high-throughput applications. A static final Pattern executes in microseconds.",hint:"Compile regex once statically; reuse matches() across all calls.",level:"Intermediate",codeExample:`private static final Pattern PHONE_PAT = Pattern.compile("^[6-9]\\\\d{9}$");
public void setPhone(String p) { if (!PHONE_PAT.matcher(p).matches()) throw ...; }`},{question:"What is the 'Fail-Fast' principle in setter validation?",shortAnswer:"Aborting immediately with an exception at the exact moment bad data enters the setter, rather than storing bad data and failing silently later.",explanation:"Failing fast stops corruption at the gate. If a negative price is accepted silently, errors might surface hours later in billing calculations where debugging is 100x harder.",hint:"Reject invalid inputs immediately at the point of entry.",level:"Beginner",codeExample:'if (price < 0) throw new IllegalArgumentException("Price cannot be negative: " + price);'},{question:"Why should setters avoid swallowing errors silently (e.g. logging and continuing without updating)?",shortAnswer:"Because the caller assumes the mutation succeeded, leading to subtle bugs where caller and object hold divergent state expectations.",explanation:"If 'setFee(-500)' just prints a message without updating or throwing, the caller believes the fee was set to -500 while the object quietly retained its old value. Throwing an exception alerts the caller to failure.",hint:"Never fail silently in domain mutators.",level:"Intermediate",codeExample:`// BAD: if (fee < 0) return; // Silent failure!
// GOOD: if (fee < 0) throw new IllegalArgumentException("Invalid fee: " + fee);`},{question:"What is 'String.isBlank()' (Java 11+) and why is it superior to 'String.isEmpty()' in setter validation?",shortAnswer:"'isBlank()' checks if the string is empty OR contains only whitespace characters, whereas 'isEmpty()' returns false for '   '.",explanation:"A string containing three spaces ('   ') has length 3 and is NOT empty, but is completely blank. In Java 11+, 'name.isBlank()' properly catches whitespace-only names.",hint:"isBlank() catches both empty strings and whitespace-only strings.",level:"Beginner",codeExample:'if (name == null || name.isBlank()) throw new IllegalArgumentException("Name cannot be blank");'},{question:"Can a setter method sanitize HTML/JavaScript tags to prevent Stored Cross-Site Scripting (XSS)?",shortAnswer:"Yes! Setters can run HTML entity encoding or HTML sanitizers on string inputs before storing them in database fields.",explanation:"Sanitizing user comments or student bios inside the mutator strips dangerous '<script>' tags before the text is saved to persistent storage.",hint:"XSS prevention through setter sanitization.",level:"Advanced",codeExample:"this.bio = HtmlSanitizer.clean(rawBio);"},{question:"How should a setter handle updating an immutable reference field like 'java.time.LocalDate'?",shortAnswer:"Validate that the date is within logical domain bounds (e.g. birthDate must be in the past: '!date.isAfter(LocalDate.now())').",explanation:"Because LocalDate is immutable, you don't need defensive copying, but you must validate temporal invariants (e.g. enrollment date cannot be in the year 2099).",hint:"Validate temporal domain constraints on date fields.",level:"Intermediate",codeExample:'if (birthDate.isAfter(LocalDate.now())) throw new IllegalArgumentException("Birth date cannot be in the future");'},{question:"What is 'Clamping' in setter methods, and when is it appropriate vs throwing exceptions?",shortAnswer:"Clamping constrains an out-of-bounds value to the nearest legal limit (e.g. volume < 0 becomes 0, > 100 becomes 100).",explanation:"Clamping is common in UI controls (audio sliders, opacity levels, bounding boxes) where user gestures exceed bounds, whereas financial/domain entities strictly demand throwing exceptions.",hint:"Constrain to min/max vs Throwing exceptions.",level:"Intermediate",codeExample:"public void setVolume(int v) { this.volume = Math.max(0, Math.min(100, v)); } // Clamping"},{question:"How can Bean Validation annotations (Jakarta Validation) complement setter validation?",shortAnswer:"Annotations (@NotNull, @Min, @Pattern) provide declarative metadata for frameworks, while setter code provides programmatic runtime enforcement.",explanation:"Combining declarative annotations with programmatic setter validation provides layered defense: frameworks validate HTTP payloads before calling setters, and setters defend invariants if invoked directly in unit tests.",hint:"Dual defense: framework annotations + runtime setter guards.",level:"Advanced",codeExample:"@Min(0) @Max(100) public void setMarks(int marks) { if (marks < 0 || marks > 100) throw ...; this.marks = marks; }"},{question:"Why should setters avoid calling overridable public methods of the same class during validation?",shortAnswer:"If a subclass overrides that method, it may execute on partially initialized child state, causing unexpected behavior or NullPointerExceptions.",explanation:"In Java, calling an overridable method inside a constructor or setter can invoke the child's implementation before the child has finished initializing. Use private helper methods for validation.",hint:"Use private or final helper methods for internal validation.",level:"Advanced",codeExample:"public void setCode(String c) { validateCodePrivate(c); this.code = c; } // Private helper is safe"},{question:"What is 'Atomic Mutation' in a setter that updates multiple related internal variables?",shortAnswer:"Ensuring that either ALL related variables update successfully or NONE update if an exception occurs.",explanation:"If a setter computes multiple derived values, perform all validations and computations into local variables FIRST, and only assign to 'this.fields' once all checks pass completely.",hint:"Validate all steps before mutating instance fields.",level:"Advanced",codeExample:`double newTax = computeTax(amt); // Validate first
this.amount = amt; this.tax = newTax; // Atomic update`},{question:"Can a setter method validate against an external database or external API?",shortAnswer:"Technically possible, but strongly discouraged because it mixes entity state management with network I/O and creates high latency.",explanation:"Database uniqueness checks (e.g. 'isEmailUnique(email)') belong in a Service Layer (Domain Service), not inside the in-memory entity setter.",hint:"Entity setters validate format and invariants; Services validate external database uniqueness.",level:"Intermediate",codeExample:"// Service layer checks DB uniqueness; Entity setter checks email regex format"},{question:"What is a 'State Transition Matrix' and how does a setter enforce it?",shortAnswer:"A lookup table or conditional check specifying which status changes are legal (e.g. NEW → PROCESSING is valid; CANCELLED → DELIVERED is invalid).",explanation:"Finite State Machines enforce lifecycle transitions. A setter like 'transitionStatus(newStatus)' checks if the requested transition is in the allowed set and rejects illegal jumps.",hint:"State machine lifecycle transition enforcement.",level:"Intermediate",codeExample:'if (!currentStatus.canTransitionTo(newStatus)) throw new IllegalStateException("Invalid transition!");'},{question:"Why should setter methods be made 'final' if they are called inside constructors?",shortAnswer:"To guarantee that a subclass cannot override the setter and bypass crucial invariant validation during object construction.",explanation:"Marking 'public final void setRoll(int r)' ensures that every subclass instance is constructed using the parent's exact validation rules without risk of override.",hint:"Final setters prevent subclass validation tampering.",level:"Intermediate",codeExample:"public final void setRollNumber(int r) { if (r <= 0) throw ...; this.roll = r; }"},{question:"How does Java 14+ Record Compact Constructor simplify setter-style validation?",shortAnswer:"It allows writing validation logic once without repeating parameter assignments ('this.field = field' is implicit).",explanation:"In records, the compact constructor 'public TraineeRecord { if (roll <= 0) throw ...; }' validates components before canonical assignment automatically.",hint:"Compact constructor validation in modern Java records.",level:"Beginner",codeExample:`public record Student(int roll, String name) {
    public Student {
        if (roll <= 0) throw new IllegalArgumentException();
    }
}`},{question:"What is the danger of returning 'boolean' (true/false) from a setter instead of throwing an exception on validation failure?",shortAnswer:"Callers frequently ignore boolean return values, leading to silent failures and undetected bugs.",explanation:"Writing 'boolean setAge(int age)' lets callers write 'student.setAge(-5);' without checking the return value. Throwing IllegalArgumentException forces explicit error handling.",hint:"Throw exceptions to guarantee failure notification.",level:"Beginner",codeExample:`// BAD: public boolean setAge(int age) { ... return false; }
// GOOD: public void setAge(int age) { if (bad) throw new IllegalArgumentException(); }`},{question:"How should a setter handle setting a password with complexity requirements?",shortAnswer:"Validate length (>= 8 chars), character classes (uppercase, lowercase, digit, special symbol), and immediately hash it before storing.",explanation:"The setter acts as the security boundary: validate complexity rules, reject weak passwords with descriptive error messages, and hash with salt.",hint:"Complexity validation + Cryptographic hashing inside the mutator.",level:"Intermediate",codeExample:`public void setPassword(String p) {
    if (!isComplex(p)) throw new IllegalArgumentException("Password too weak");
    this.hash = hash(p);
}`},{question:"What is 'Deep Validation' when a setter accepts another object reference (e.g. 'setAddress(Address a)')?",shortAnswer:"Checking that the passed child object is not null AND that its internal state is valid and non-corrupted.",explanation:"If an entity receives an Address object, it should verify 'Objects.requireNonNull(a)' and optionally assert that the address contains valid postal codes before linking.",hint:"Validating child object integrity before linking.",level:"Intermediate",codeExample:`public void setAddress(Address a) {
    Objects.requireNonNull(a, "Address required");
    if (a.getZipCode() == null) throw new IllegalArgumentException("Zip required");
    this.address = a;
}`},{question:"Can a setter trigger asynchronous audit logging without blocking the caller?",shortAnswer:"Yes! By publishing an event (e.g. 'eventPublisher.publishEvent(new StateChangedEvent(this))') to an async event bus.",explanation:"Setters can record state changes into message queues or reactive streams for decoupled audit tracking without slowing down transaction processing.",hint:"Decoupled async audit via event publishing.",level:"Advanced",codeExample:"public void setStatus(Status s) { this.status = s; eventBus.publish(new StatusChangeEvent(s)); }"},{question:"What is 'Temporal Validation' in setters handling start and end dates?",shortAnswer:"Ensuring that the start date precedes the end date ('startDate.isBefore(endDate)').",explanation:"When setting an end date, verify that it is not before the current start date, preventing negative duration intervals.",hint:"Ensure chronological validity across date fields.",level:"Intermediate",codeExample:`public void setEndDate(LocalDate end) {
    if (end.isBefore(this.startDate)) throw new IllegalArgumentException("End cannot be before start");
    this.endDate = end;
}`},{question:"How should a setter handle floating-point edge cases like 'Double.NaN' or 'Double.POSITIVE_INFINITY'?",shortAnswer:"Explicitly check 'Double.isNaN(value)' and 'Double.isInfinite(value)' and reject them with IllegalArgumentException.",explanation:"Accepting NaN or Infinity can corrupt arithmetic pipelines and financial calculations down the line. Always validate for finite numbers.",hint:"Reject NaN and Infinite floating-point values in financial setters.",level:"Intermediate",codeExample:'if (!Double.isFinite(fee) || fee < 0) throw new IllegalArgumentException("Invalid fee: " + fee);'},{question:"What is the 'Self-Defending Object' pattern in Domain-Driven Design (DDD)?",shortAnswer:"An entity that encapsulates all validation rules internally, making it impossible to exist in an invalid state regardless of external context.",explanation:"Rather than relying on controllers or UI screens to remember validation rules, the entity itself rigorously enforces all invariants in constructors and setters.",hint:"Entities enforce their own domain truth.",level:"Advanced",codeExample:"// Self-defending entity: Rejects bad state anywhere in the application"},{question:"Why should error messages in thrown exceptions be rich and descriptive?",shortAnswer:"To drastically reduce debugging time in production logs by identifying the exact field name, the invalid value passed, and the violated rule.",explanation:`Throwing 'throw new IllegalArgumentException("Score must be 0-100, got: " + score);' gives instant root-cause clarity in server stack traces.`,hint:"Include parameter name, bad value, and expected constraint in error messages.",level:"Beginner",codeExample:'throw new IllegalArgumentException("Entrance score must be 0.0-100.0%. Supplied: " + val);'},{question:"What is Sukanta Hui's Border Security Metaphor for Setters taught at the Barrackpore Academy?",shortAnswer:"A country without border security collapses from within; a class without validated setters collapses from data corruption. Inspect every passport, sanitize every crate, and turn away illegal cargo at the gate.",explanation:"At the Barrackpore academy, Sukanta Hui emphasizes that software bugs cost millions because bad data slips into databases undetected. By placing strict sanitization, range checks, and state transition guards inside your mutators, your systems run resilient, secure, and rock-solid.",hint:"Inspect every passport, sanitize every crate, defend your domain.",level:"Beginner",codeExample:`// Sukanta Hui's Setter Guard Pattern:
// 1. Objects.requireNonNull → 2. Sanitize/Trim → 3. Range/Format Check → 4. Invariant Guard → 5. Assign`}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes checkpointPulse {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(245, 158, 11, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-checkpoint {
            animation: checkpointPulse 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Domain Invariant & Integrity Defense"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Adding Business Validation Logic Inside Setters to Protect Object Integrity"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the defensive implementation of mutator methods: turning setters into rigorous border checkpoints through input sanitization, precompiled regex format bounds, numeric range limits, cross-field conditional invariants, and state transition lifecycle guards."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," The 5-Stage Setter Validation Pipeline"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"An unvalidated setter leaves an application vulnerable to corrupted memory, invalid calculations, and security leaks. A production-ready setter executes a disciplined 5-stage validation pipeline:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-700",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-xs mb-1",children:"1. Null Check"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:[e.jsx("code",{className:"text-sky-300",children:"Objects.requireNonNull()"})," rejects missing references."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-700",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-xs mb-1",children:"2. Sanitization"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Trim spaces, strip formatting symbols, and lowercase emails."})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-700",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-xs mb-1",children:"3. Regex Bounds"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Validate phone numbers & emails with static regex patterns."})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-700",children:[e.jsx("h3",{className:"text-amber-400 font-bold text-xs mb-1",children:"4. Range Checks"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Enforce numeric bounds: ",e.jsx("code",{className:"text-amber-300",children:"score ≥ 0 && score ≤ 100"}),"."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-700",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"5. State Invariants"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Guard cross-field logic and block illegal lifecycle jumps."})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-amber-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-amber-300",children:"Classroom Case Study (Barrackpore Trainee Admission System):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," was registered, our setter sanitized his phone number from ",e.jsx("code",{className:"text-slate-200 font-mono",children:"+91 98301 23456"})," to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"9830123456"}),", lowercased his email, verified his 92.5% entrance score, and granted a 25% merit scholarship. When an unauthorized change attempted to assign scholarship to a student below 75% or modify a GRADUATED student, the setter threw an ",e.jsx("code",{className:"text-rose-400 font-mono",children:"IllegalStateException"}),"!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The Setter Checkpoint Pipeline: Input → Inspection → Safe Mutation vs Exception"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Visualizing the decision flow of a guarded setter method defending object integrity:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 310",className:"w-full h-auto","aria-label":"Setter Validation Pipeline Diagram",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"pipeArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#38bdf8"})}),e.jsx("marker",{id:"rejectArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#ef4444"})}),e.jsx("marker",{id:"passArrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})})]}),e.jsx("rect",{x:"25",y:"25",width:"200",height:"260",rx:"10",fill:"#0f172a",stroke:"#64748b",strokeWidth:"2"}),e.jsx("text",{x:"125",y:"52",fill:"#94a3b8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"INCOMING UNTRUSTED INPUT"}),e.jsx("text",{x:"125",y:"68",fill:"#64748b",fontSize:"8",textAnchor:"middle",children:"REST JSON / UI Form / CSV"}),e.jsx("rect",{x:"35",y:"85",width:"180",height:"40",rx:"4",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"105",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:'rawPhone = "+91 98301 23456"'}),e.jsx("text",{x:"45",y:"118",fill:"#94a3b8",fontSize:"8",children:"or rawScore = 150.0"}),e.jsx("rect",{x:"35",y:"135",width:"180",height:"40",rx:"4",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"155",fill:"#fde047",fontSize:"9",fontFamily:"monospace",children:'rawEmail = "Swadeep@EDU"'}),e.jsx("text",{x:"45",y:"168",fill:"#94a3b8",fontSize:"8",children:"Mixed casing & whitespaces"}),e.jsx("rect",{x:"35",y:"185",width:"180",height:"85",rx:"4",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"205",fill:"#f87171",fontSize:"9",fontWeight:"bold",children:"Potential Hazards:"}),e.jsx("text",{x:"45",y:"222",fill:"#fca5a5",fontSize:"8",children:"• Null pointers"}),e.jsx("text",{x:"45",y:"238",fill:"#fca5a5",fontSize:"8",children:"• Negative/overflow values"}),e.jsx("text",{x:"45",y:"254",fill:"#fca5a5",fontSize:"8",children:"• Malformed string formats"}),e.jsx("rect",{x:"260",y:"25",width:"370",height:"260",rx:"10",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"445",y:"52",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"GUARDED SETTER CHECKPOINT PIPELINE"}),e.jsx("text",{x:"445",y:"68",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Step-by-step invariant enforcement"}),e.jsx("rect",{x:"275",y:"85",width:"340",height:"35",rx:"4",fill:"#451a03",stroke:"#f59e0b",strokeWidth:"1"}),e.jsx("text",{x:"285",y:"105",fill:"#fef3c7",fontSize:"9",fontFamily:"monospace",children:"1. Objects.requireNonNull(input)"}),e.jsx("rect",{x:"275",y:"125",width:"340",height:"35",rx:"4",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"285",y:"145",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"2. Sanitize: trim().replaceAll()"}),e.jsx("rect",{x:"275",y:"165",width:"340",height:"35",rx:"4",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1"}),e.jsx("text",{x:"285",y:"185",fill:"#e0e7ff",fontSize:"9",fontFamily:"monospace",children:"3. Regex Pattern Bounds & Range Checks"}),e.jsx("rect",{x:"275",y:"205",width:"340",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"285",y:"225",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"4. Cross-Field & Lifecycle State Guards"}),e.jsx("rect",{x:"665",y:"25",width:"230",height:"120",rx:"8",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("text",{x:"780",y:"52",fill:"#f87171",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"VIOLATION: FAIL-FAST"}),e.jsx("text",{x:"675",y:"75",fill:"#fca5a5",fontSize:"8",fontFamily:"monospace",children:"throw IllegalArgumentException"}),e.jsx("text",{x:"675",y:"92",fill:"#fca5a5",fontSize:"8",fontFamily:"monospace",children:"or IllegalStateException"}),e.jsx("text",{x:"675",y:"112",fill:"#fca5a5",fontSize:"8",children:"• Zero state corruption in Heap"}),e.jsx("rect",{x:"665",y:"160",width:"230",height:"125",rx:"8",fill:"#022c22",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"780",y:"185",fill:"#34d399",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"PASS: SAFE MUTATION"}),e.jsx("text",{x:"675",y:"208",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:'this.contactPhone = "9830123456"'}),e.jsx("text",{x:"675",y:"225",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:'this.verifiedEmail = "swadeep@edu"'}),e.jsx("text",{x:"675",y:"250",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"&check; 100% Invariant Compliant"}),e.jsx("path",{d:"M 225 105 L 260 105",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#pipeArrow)"}),e.jsx("path",{d:"M 630 105 L 665 75",stroke:"#ef4444",strokeWidth:"2",markerEnd:"url(#rejectArrow)"}),e.jsx("path",{d:"M 630 225 L 665 225",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#passArrow)"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"SetterValidationAndIntegrityDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The executable code below illustrates input sanitization, regex formatting, range validation, conditional invariants, and state transition guards:"}),e.jsx(t,{fileName:"SetterValidationAndIntegrityDemo.java",code:S})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Fail-Fast Principle"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Throw descriptive unchecked exceptions (",e.jsx("code",{className:"text-sky-300 font-mono",children:"IllegalArgumentException"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"IllegalStateException"}),") immediately upon detecting invalid inputs rather than failing silently."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Precompiled Regex Efficiency"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Always compile regex patterns once as ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"private static final Pattern"})," to avoid expensive regex recompilation on every setter execution."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Constructors Delegate to Setters (DRY)"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Calling validated setters inside constructors guarantees that initialization and subsequent updates share the exact same validation rules without code duplication."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Cross-Field & State Guards"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Setters can inspect relationships between multiple fields (e.g. scholarship vs entrance score) and lock operations once an entity reaches terminal states (e.g. GRADUATED)."})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Silent Failure via Empty Returns or Log-Only"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"if (fee < 0) return;"})," hides errors from callers, leading to silent state desynchronization and corrupted transaction records."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// BUG-PRONE: Caller thinks fee was updated!
public void setFee(double fee) {
    if (fee < 0) return; // NEVER FAIL SILENTLY!
    this.fee = fee;
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Explicit Informative Exception Throwing"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Throw an exception with a rich error message containing the field name, supplied invalid value, and expected constraint."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Instant feedback in production stack traces
public void setFee(double fee) {
    if (fee < 0.0) throw new IllegalArgumentException("Fee cannot be negative: ₹" + fee);
    this.fee = fee;
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-500/10 p-6 md:p-8 rounded-2xl border border-amber-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why should database uniqueness checks NOT be placed inside entity setters?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Entity classes belong in the ",e.jsx("strong",{children:"Domain Layer"})," and should remain lightweight, pure in-memory representations. If a setter executes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"database.isEmailUnique(email)"}),", it introduces network latency, database connection dependencies, and breaks unit tests. Unique constraints belong in a ",e.jsx("strong",{children:"Domain Service"})," or database unique index; entity setters focus strictly on format, range, sanitization, and state invariants!"]})]}),e.jsx(a,{quote:"A country without border security collapses from within; a class without validated setters collapses from data corruption. Inspect every passport, sanitize every crate, and turn away illegal cargo at the gate.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(n,{questions:A})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(r,{content:w,fileName:"Topic14_Setter_Validation_and_Integrity_Note.txt"})]})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{I as T,P as a,C as b,T as c,D as d};
