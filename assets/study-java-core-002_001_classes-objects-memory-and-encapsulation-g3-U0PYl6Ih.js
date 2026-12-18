import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{T as n,F as r,P as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 15: Read-Only and Write-Only Classes Using Selective Getter/Setter Exposure\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: Selective Accessor/Mutator Exposure\r
 * ----------------------------------------------------------------------------\r
 * 1. What is a Read-Only Class?\r
 *    - A class that provides ONLY public getters (no setters).\r
 *    - State is established during construction and can be read by any component,\r
 *      but cannot be mutated externally.\r
 *    - Use Cases: Financial transaction receipts, audit snapshots, telemetry reports.\r
 *\r
 * 2. What is a Write-Only Class?\r
 *    - A class that provides ONLY public setters (no getters).\r
 *    - Callers can feed credentials, configurations, or logs into the object, but\r
 *      cannot inspect or extract stored values back out.\r
 *    - Use Cases: Password reset ingestion, security token sinks, encrypted log writers.\r
 *\r
 * 3. Mixed Field Selective Exposure (Enterprise Hybrid Pattern):\r
 *    - A domain class where fields have different access policies:\r
 *      * Read-Only Fields   : \`accountId\`, \`creationTimestamp\` (Getters only).\r
 *      * Read-Write Fields  : \`emailAddress\`, \`phoneNumber\` (Getters & Setters).\r
 *      * Write-Only Fields  : \`rawPassword\`, \`cvvSecurityPin\` (Setters only).\r
 *      * Internal-Only State: \`failedLoginCount\`, \`auditHash\` (No getters or setters).\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.nio.charset.StandardCharsets;\r
import java.security.MessageDigest;\r
import java.security.NoSuchAlgorithmException;\r
import java.time.LocalDateTime;\r
import java.time.format.DateTimeFormatter;\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class ReadOnlyWriteOnlyClassesDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Part 1: PURE READ-ONLY CLASS (Academic Semester Report Card)\r
    // ------------------------------------------------------------------------\r
    public static final class ReadOnlyAcademicReportCard {\r
        private final int studentRollNumber;\r
        private final String studentFullName;\r
        private final String campusBranch;\r
        private final double javaTheoryMarks;\r
        private final double springBootLabMarks;\r
        private final double cloudDevOpsMarks;\r
        private final String generationTimestamp;\r
\r
        // All fields assigned in constructor; NO setters exist!\r
        public ReadOnlyAcademicReportCard(int rollNumber, String name, String branch, double java, double spring, double cloud) {\r
            this.studentRollNumber = rollNumber;\r
            this.studentFullName = Objects.requireNonNull(name, "Name required").trim();\r
            this.campusBranch = Objects.requireNonNull(branch, "Branch required").trim();\r
            this.javaTheoryMarks = validateMarks(java);\r
            this.springBootLabMarks = validateMarks(spring);\r
            this.cloudDevOpsMarks = validateMarks(cloud);\r
\r
            DateTimeFormatter dtf = DateTimeFormatter.ofPattern("dd-MMM-yyyy HH:mm:ss");\r
            this.generationTimestamp = LocalDateTime.now().format(dtf);\r
        }\r
\r
        private double validateMarks(double m) {\r
            if (m < 0.0 || m > 100.0) throw new IllegalArgumentException("Marks must be 0-100: " + m);\r
            return m;\r
        }\r
\r
        // --- Only Getters Exposed (Pure Read-Only Contract) ---\r
        public int getStudentRollNumber() { return studentRollNumber; }\r
        public String getStudentFullName() { return studentFullName; }\r
        public String getCampusBranch() { return campusBranch; }\r
        public double getJavaTheoryMarks() { return javaTheoryMarks; }\r
        public double getSpringBootLabMarks() { return springBootLabMarks; }\r
        public double getCloudDevOpsMarks() { return cloudDevOpsMarks; }\r
        public String getGenerationTimestamp() { return generationTimestamp; }\r
\r
        // Virtual calculated property\r
        public double getAggregatePercentage() {\r
            return (javaTheoryMarks + springBootLabMarks + cloudDevOpsMarks) / 3.0;\r
        }\r
\r
        public String getLetterGrade() {\r
            double agg = getAggregatePercentage();\r
            if (agg >= 90.0) return "A+ (Exemplary)";\r
            if (agg >= 80.0) return "A (Distinction)";\r
            if (agg >= 70.0) return "B+ (First Class)";\r
            return "B (Pass)";\r
        }\r
\r
        public void printReportCard() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | [READ-ONLY] ACADEMIC SEMESTER REPORT CARD                   |\\n");\r
            System.out.printf("  | Roll Number   : %-43d |\\n", studentRollNumber);\r
            System.out.printf("  | Student Name  : %-43s |\\n", studentFullName);\r
            System.out.printf("  | Campus Branch : %-43s |\\n", campusBranch);\r
            System.out.printf("  | Java Theory   : %-43.1f |\\n", javaTheoryMarks);\r
            System.out.printf("  | Spring Lab    : %-43.1f |\\n", springBootLabMarks);\r
            System.out.printf("  | Cloud DevOps  : %-43.1f |\\n", cloudDevOpsMarks);\r
            System.out.printf("  | Aggregate %%   : %-42.2f%% |\\n", getAggregatePercentage());\r
            System.out.printf("  | Grade Awarded : %-43s |\\n", getLetterGrade());\r
            System.out.printf("  | Certified On  : %-43s |\\n", generationTimestamp);\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Part 2: PURE WRITE-ONLY CLASS (Password Reset Ingestion Sink)\r
    // ------------------------------------------------------------------------\r
    public static class WriteOnlyCredentialIngestionSink {\r
        private String processedHash;\r
        private int saltRounds = 12;\r
        private boolean isProcessed = false;\r
\r
        // No-arg constructor\r
        public WriteOnlyCredentialIngestionSink() {}\r
\r
        // --- Only Setters Exposed (NO Getters exist!) ---\r
        public void setPlaintextPassword(String rawPassword) {\r
            Objects.requireNonNull(rawPassword, "Password cannot be null.");\r
            if (rawPassword.length() < 8) {\r
                throw new IllegalArgumentException("Password must be at least 8 characters.");\r
            }\r
            this.processedHash = computeHash(rawPassword);\r
            this.isProcessed = true;\r
            System.out.println("  [WRITE-ONLY SINK] Plaintext password digested and securely hashed.");\r
        }\r
\r
        public void setSaltRounds(int rounds) {\r
            if (rounds < 10 || rounds > 30) {\r
                throw new IllegalArgumentException("Salt rounds must be between 10 and 30.");\r
            }\r
            this.saltRounds = rounds;\r
        }\r
\r
        // Action method that internally checks match without exposing secret\r
        public boolean verifyPasswordMatch(String candidatePassword) {\r
            if (!isProcessed || processedHash == null) return false;\r
            return processedHash.equals(computeHash(candidatePassword));\r
        }\r
\r
        private String computeHash(String input) {\r
            try {\r
                MessageDigest md = MessageDigest.getInstance("SHA-256");\r
                byte[] bytes = md.digest((input + "_SALT_" + saltRounds).getBytes(StandardCharsets.UTF_8));\r
                StringBuilder sb = new StringBuilder();\r
                for (byte b : bytes) sb.append(String.format("%02x", b));\r
                return sb.toString();\r
            } catch (NoSuchAlgorithmException e) {\r
                throw new RuntimeException("SHA-256 unavailable", e);\r
            }\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Part 3: HYBRID CLASS (Selective Mixed Field-Level Exposure)\r
    // ------------------------------------------------------------------------\r
    public static class SelectiveExposureStudentProfile {\r
        // 1. Read-Only Properties (Getters Only)\r
        private final int studentId;\r
        private final String registrationDate;\r
\r
        // 2. Read-Write Properties (Getters AND Setters)\r
        private String contactEmail;\r
        private String residentialAddress;\r
\r
        // 3. Write-Only Properties (Setters Only)\r
        private String paymentPinHash;\r
\r
        // 4. Internal-Only Properties (NO Getters, NO Setters)\r
        private int internalAuditCounter = 0;\r
\r
        public SelectiveExposureStudentProfile(int studentId, String email, String address) {\r
            this.studentId = studentId;\r
            this.registrationDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MMM-yyyy"));\r
            this.contactEmail = email;\r
            this.residentialAddress = address;\r
        }\r
\r
        // Read-Only Accessors\r
        public int getStudentId() { return studentId; }\r
        public String getRegistrationDate() { return registrationDate; }\r
\r
        // Read-Write Accessors & Mutators\r
        public String getContactEmail() { return contactEmail; }\r
        public void setContactEmail(String email) {\r
            this.contactEmail = Objects.requireNonNull(email, "Email required");\r
            this.internalAuditCounter++;\r
        }\r
\r
        public String getResidentialAddress() { return residentialAddress; }\r
        public void setResidentialAddress(String address) {\r
            this.residentialAddress = Objects.requireNonNull(address, "Address required");\r
            this.internalAuditCounter++;\r
        }\r
\r
        // Write-Only Mutator (No getter!)\r
        public void setPaymentPin(String pin) {\r
            if (pin == null || pin.length() != 4 || !pin.matches("\\\\d{4}")) {\r
                throw new IllegalArgumentException("Payment PIN must be exactly 4 digits.");\r
            }\r
            this.paymentPinHash = "HASH_" + pin.hashCode();\r
            this.internalAuditCounter++;\r
            System.out.println("  [Selective Profile] Payment PIN securely ingested (Write-Only).");\r
        }\r
\r
        public void printProfileSummary() {\r
            System.out.println("  +-------------------------------------------------------------+");\r
            System.out.printf("  | [HYBRID PROFILE] SELECTIVE EXPOSURE                         |\\n");\r
            System.out.printf("  | (Read-Only)  Student ID   : STU-%05d                       |\\n", studentId);\r
            System.out.printf("  | (Read-Only)  Registered On: %-31s |\\n", registrationDate);\r
            System.out.printf("  | (Read-Write) Email        : %-31s |\\n", contactEmail);\r
            System.out.printf("  | (Read-Write) Address      : %-31s |\\n", residentialAddress);\r
            System.out.printf("  | (Write-Only) Payment PIN  : [PROTECTED & INACCESSIBLE]      |\\n");\r
            System.out.printf("  | (Internal)   Audit Count  : %-31d |\\n", internalAuditCounter);\r
            System.out.println("  +-------------------------------------------------------------+");\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Demonstrating Read-Only, Write-Only, and Selective Exposure\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: READ-ONLY & WRITE-ONLY SELECTIVE ENCAPSULATION");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Pure Read-Only Class Demonstration\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Pure Read-Only Class (Academic Report Card for Swadeep Paul)");\r
        ReadOnlyAcademicReportCard swadeepCard = new ReadOnlyAcademicReportCard(\r
                101, "Swadeep Paul", "Barrackpore Hub", 94.0, 96.5, 91.0\r
        );\r
\r
        swadeepCard.printReportCard();\r
        System.out.println("Notice: No setter exists. Outside code cannot alter marks: swadeepCard.setJavaTheoryMarks() is IMPOSSIBLE!\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Pure Write-Only Class Demonstration\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 2: Pure Write-Only Class (Password Ingestion Sink)");\r
        WriteOnlyCredentialIngestionSink sink = new WriteOnlyCredentialIngestionSink();\r
        sink.setSaltRounds(16);\r
        sink.setPlaintextPassword("Swadeep@Barrackpore2026");\r
\r
        System.out.println("Notice: No getter exists. Outside code cannot read: sink.getPlaintextPassword() or sink.getHash() is IMPOSSIBLE!");\r
        System.out.println("Testing verification through behavioral method: verifyPasswordMatch(\\"Swadeep@Barrackpore2026\\") -> "\r
                + sink.verifyPasswordMatch("Swadeep@Barrackpore2026"));\r
        System.out.println("Testing verification with wrong password: verifyPasswordMatch(\\"WrongPass\\") -> "\r
                + sink.verifyPasswordMatch("WrongPass") + "\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 3: Hybrid Selective Exposure Demonstration\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 3: Hybrid Selective Exposure (Tuhina Das Profile - Naihati)");\r
        SelectiveExposureStudentProfile tuhinaProfile = new SelectiveExposureStudentProfile(\r
                202, "tuhina.das@naihati.edu", "Naihati Anandapuri, WB"\r
        );\r
\r
        tuhinaProfile.setContactEmail("tuhina.fullstack@naihati.edu");\r
        tuhinaProfile.setPaymentPin("4892"); // Write-only property updated\r
        tuhinaProfile.printProfileSummary();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" READ-ONLY & WRITE-ONLY SELECTIVE EXPOSURE DEMO COMPLETE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 15: Read-Only and Write-Only Classes Using Selective Getter/Setter Exposure\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SELECTIVE EXPOSURE PATTERNS:\r
   -----------------------------------------------------------------------------\r
   PATTERN               EXPOSURE               PRIMARY USE CASE\r
   -----------------------------------------------------------------------------\r
   Read-Only Class       GETTERS ONLY           Report cards, audit snapshots,\r
                         (No setters)           financial transaction receipts.\r
\r
   Write-Only Class      SETTERS ONLY           Password ingestion, secret sinks,\r
                         (No getters)           encrypted logging pipelines.\r
\r
   Hybrid Class          MIXED PER FIELD        Enterprise domain entities\r
                         (Get/Set/None)         (e.g., Student/Employee profiles).\r
   -----------------------------------------------------------------------------\r
\r
2. READ-ONLY VS TRULY IMMUTABLE:\r
   - Read-Only Interface: Omits public setters, but state might mutate internally.\r
   - Truly Immutable    : \`final\` class, all \`final\` fields, no setters, and\r
                          defensive copying on all constructors and getters.\r
\r
3. WRITE-ONLY SECURITY REQUIREMENTS:\r
   - Never store raw plaintext secrets in write-only fields.\r
   - Digest/Hash immediately upon ingestion (e.g. SHA-256 / bcrypt).\r
   - Provide verification methods (\`verifyMatch(candidate)\`) that return booleans\r
     without exposing the underlying hash.\r
\r
4. FIELD-LEVEL ACCESS POLICY IN HYBRID CLASSES:\r
   - Read-Only Fields   : \`studentId\`, \`registrationDate\` (Getters only).\r
   - Read-Write Fields  : \`emailAddress\`, \`residentialAddress\` (Getters + Setters).\r
   - Write-Only Fields  : \`paymentPin\`, \`rawPassword\` (Setters only).\r
   - Internal-Only      : \`auditCounter\`, \`securityLockFlag\` (No getters or setters).\r
\r
5. SUKANTA HUI'S THREE-WAY MODEL:\r
   - "Museum Showcase (Read-Only) : Look and inspect freely, but cannot touch.\r
      Ballot Box      (Write-Only): Drop your vote in; no one can pull it back out.\r
      Bank Window     (Hybrid)    : Dedicated channels for deposits, statements, and PINs."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is a 'Read-Only' class in Java?",shortAnswer:"A class that exposes ONLY getter (accessor) methods and provides NO setter (mutator) methods.",explanation:"In a read-only class, all fields are initialized during constructor execution or computed lazily. External classes can read the state freely, but have zero mechanisms to mutate it.",hint:"Getters provided, setters omitted.",level:"Beginner",codeExample:`public class ReportCard {
    private final double score;
    public ReportCard(double score) { this.score = score; }
    public double getScore() { return score; } // Read-Only
}`},{question:"What is a 'Write-Only' class in Java?",shortAnswer:"A class that exposes ONLY setter (mutator) methods and provides NO getter (accessor) methods.",explanation:"Write-only classes act as ingestion sinks or consumers (e.g. password reset receivers, encrypted log streamers). External code can push data in, but cannot extract or inspect internal state.",hint:"Setters provided, getters omitted.",level:"Beginner",codeExample:`public class LogSink {
    private StringBuilder buffer = new StringBuilder();
    public void appendLog(String log) { buffer.append(log); } // Write-Only
}`},{question:"What is the difference between a 'Read-Only Class' and a 'Truly Immutable Class'?",shortAnswer:"A read-only class has no public setters, but its internal state could still be mutated by its own methods or mutable references; an immutable class cannot change at all.",explanation:"If a read-only class holds a mutable Date or List and returns it without defensive copying, its state can be modified externally. A truly immutable class (like String) has final fields, a final class, and defensive copies everywhere.",hint:"Read-only interface vs unchangeable physical memory.",level:"Intermediate",codeExample:`// Read-only interface: no setters, but internal state might advance
// Truly Immutable: class final, all fields final, zero state change`},{question:"What are the 4 main tiers in Mixed Selective Field Exposure?",shortAnswer:"1. Read-Only (Id, creation date), 2. Read-Write (Email, address), 3. Write-Only (Password, PIN), 4. Internal-Only (Audit count, lock flags).",explanation:"Enterprise domain classes rarely make all fields uniform. Selective exposure tailors access modifiers and getter/setter presence to the exact security and business needs of each field.",hint:"Read-Only, Read-Write, Write-Only, and Internal-Only.",level:"Intermediate",codeExample:`public int getId() { return id; } // Read-Only
public void setPassword(String p) { this.hash = hash(p); } // Write-Only`},{question:"How do Java 16+ Records naturally model Read-Only domain data?",shortAnswer:"Records automatically generate private final fields, canonical constructor validation, and accessor methods without setters.",explanation:"Records provide built-in read-only data carriers with zero boilerplate, ensuring properties cannot be modified after construction.",hint:"Built-in read-only data carriers in Java 16+.",level:"Beginner",codeExample:"public record TransactionReceipt(long txnId, double amountInr) {}"},{question:"Why should write-only password ingesters never store raw plaintext passwords in internal fields?",shortAnswer:"Because plaintext strings in Heap memory persist until garbage collected and can be extracted from memory dumps.",explanation:"Write-only setters should hash the password immediately upon ingestion (using SHA-256 or bcrypt) and overwrite or discard the temporary plaintext reference.",hint:"Hash immediately upon ingestion; discard plaintext.",level:"Intermediate",codeExample:"public void setPassword(String raw) { this.hash = computeHash(raw); }"},{question:"Can a Read-Only class have private mutator methods?",shortAnswer:"Yes! Internal private methods or background event listeners can update internal caches while keeping the public API strictly read-only.",explanation:"A class might be read-only to external callers, but internally refresh a cached stock price or calculation index.",hint:"Read-only to the public; mutable internally.",level:"Intermediate",codeExample:"private void refreshCache() { this.cachedVal = compute(); }"},{question:"How does Jackson JSON Serializer handle a Write-Only property annotated with '@JsonProperty(access = Access.WRITE_ONLY)'?",shortAnswer:"Jackson deserializes JSON into the property via the setter during HTTP POST/PUT, but NEVER includes the property in outgoing JSON responses.",explanation:"This allows client apps to send passwords or credit card CVVs into the API without Jackson accidentally returning the secret in GET responses.",hint:"Jackson WRITE_ONLY access property.",level:"Advanced",codeExample:`@JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
private String password;`},{question:"What is the 'Snapshot Pattern' and how does it use Read-Only classes?",shortAnswer:"Capturing the state of a mutable entity at a specific point in time as an immutable, read-only snapshot object.",explanation:"A mutable BankAccount creates an immutable 'AccountStatementSnapshot' for the month. Callers can inspect the snapshot without any risk of affecting the active account.",hint:"Immutable point-in-time state capture.",level:"Intermediate",codeExample:"public AccountSnapshot takeSnapshot() { return new AccountSnapshot(this.id, this.balance); }"},{question:"Why is declaring a Read-Only class 'final' recommended for thread safety and immutability?",shortAnswer:"It prevents malicious subclasses from overriding getters or adding mutable fields that break the immutable contract.",explanation:"If a read-only class is non-final, a subclass could add setters and mutable state, allowing child instances to masquerade as immutable parents.",hint:"Final classes prevent subclass mutability breaches.",level:"Intermediate",codeExample:"public final class FinancialSnapshot { /* Immutable & unextendable */ }"},{question:"What is a 'Virtual Read-Only Property'?",shortAnswer:"A getter that returns a dynamically computed value on the fly without any underlying backing field (e.g. 'getAggregatePercentage()').",explanation:"Virtual read-only properties derive their values from other fields at invocation time, guaranteeing that calculated values are always fresh and consistent.",hint:"Calculated getter without a dedicated field.",level:"Beginner",codeExample:"public double getAggregate() { return (math + science) / 2.0; }"},{question:"Can a Write-Only class provide a verification method (e.g. 'verifyMatch(candidate)')?",shortAnswer:"Yes! A write-only class can verify candidate inputs against its internal state without ever revealing the stored secret.",explanation:"A verifier method takes a candidate password, hashes it, compares it with the stored hash, and returns boolean true/false—preserving complete data confidentiality.",hint:"Boolean verification without state exposure.",level:"Beginner",codeExample:"public boolean verifyPin(String candidate) { return hash.equals(hash(candidate)); }"},{question:"Why should read-only classes containing collection fields use 'Collections.unmodifiableList()'?",shortAnswer:"Because omitting setters is not enough; if a getter returns the raw List reference, external code can call list.add() and mutate internal state.",explanation:"A class without setters is not read-only if its getter leaks mutable collections. Wrapping with 'Collections.unmodifiableList()' enforces true read-only behavior.",hint:"Wrap collections in read-only armor.",level:"Intermediate",codeExample:"public List<String> getSkills() { return Collections.unmodifiableList(skills); }"},{question:"What is an 'Audit Sinkhole' in enterprise architecture and how does it use Write-Only design?",shortAnswer:"A security component that accepts compliance logs, signs them cryptographically, and writes them to write-once storage without allowing log reads.",explanation:"Write-only audit loggers prevent compromised microservices from tampering with or reading previous audit events, creating a secure append-only audit sink.",hint:"Append-only security log ingestion.",level:"Advanced",codeExample:"public class ComplianceAuditSink { public void appendAudit(String msg) { writeToWorm(msg); } }"},{question:"How does the 'final' keyword on fields reinforce a Read-Only class?",shortAnswer:"It ensures the field pointer cannot be modified after constructor completion, guaranteeing memory visibility and thread safety across threads.",explanation:"Final fields have special memory model guarantees in the JVM (JSR-133), ensuring all threads see initialized values without synchronization.",hint:"JVM memory model guarantees for final fields.",level:"Intermediate",codeExample:"private final int rollNumber; // Immutable once assigned in constructor"},{question:"Can a JavaBean specification bean be purely Read-Only?",shortAnswer:"Yes, the JavaBeans spec supports read-only properties by simply declaring getters without corresponding setters.",explanation:"PropertyDescriptor in Java Introspector marks a property as read-only if 'getWriteMethod()' returns null while 'getReadMethod()' is present.",hint:"ReadMethod present, WriteMethod null.",level:"Intermediate",codeExample:"// Introspector discovers read-only property when write method is absent"},{question:"What is the danger of returning 'this' from a Read-Only method?",shortAnswer:"None, provided the object has no mutating methods; fluent read-only query pipelines frequently return 'this' or new transformed instances.",explanation:"In read-only classes, methods returning 'this' or new instances enable fluent transformation pipelines (e.g. 'report.withFilter().format()').",hint:"Fluent queries on immutable state.",level:"Beginner",codeExample:"public ReportCard filterPassed() { return this; }"},{question:"Why should read-only classes avoid generating hashCode() from mutable external references?",shortAnswer:"Because if an external object mutates, the read-only object's hash code changes, corrupting its position in HashMaps and HashSets.",explanation:"Read-only classes must compute hashCode and equals strictly from immutable primitive fields or immutable components.",hint:"Hash consistency requires immutable components.",level:"Advanced",codeExample:"public int hashCode() { return Objects.hash(studentRollNumber, studentFullName); }"},{question:"What is 'Selective Serialization' and how does it relate to Write-Only fields?",shortAnswer:"Marking write-only fields with 'transient' or excluding them from serialization so sensitive ingested data is never written to disk or network.",explanation:"Fields like 'private transient String pinHash;' ensure write-only credentials are never serialized into sessions or caching clusters.",hint:"Transient modifier prevents write-only fields from serializing.",level:"Intermediate",codeExample:"private transient String paymentPinHash;"},{question:"Can an interface enforce a Read-Only contract on implementing classes?",shortAnswer:"Yes! By declaring only getter methods in the interface, callers interacting via the interface can only read data.",explanation:"Declaring 'public interface ReadableStudent { int getRoll(); String getName(); }' forces callers to treat the object as read-only, even if the concrete class has package-private setters.",hint:"Interface-segregated read-only view.",level:"Intermediate",codeExample:`public interface ReadOnlyStudent { int getRoll(); String getName(); }
class Student implements ReadOnlyStudent { /* Has internal setters */ }`},{question:"What is 'Defensive Copying on Construction' in a Read-Only class?",shortAnswer:"Cloning or copying mutable arguments passed into the constructor to prevent the caller from retaining a backdoor alias to internal state.",explanation:"If a caller passes a 'Date' or 'int[]' into a read-only constructor, writing 'this.date = new Date(d.getTime());' breaks the caller's reference.",hint:"Never trust external references in immutable constructors.",level:"Intermediate",codeExample:"public ReadOnlyData(int[] arr) { this.data = arr.clone(); }"},{question:"Why do configuration classes in microservices (e.g. @ConfigurationProperties) often use Read-Only designs in production?",shortAnswer:"To prevent application threads from accidentally mutating configuration settings (e.g. database URLs, timeout thresholds) at runtime.",explanation:"Immutable configuration beans initialized during startup guarantee that all worker threads read consistent, tamper-proof settings.",hint:"Immutable configuration guarantees thread safety.",level:"Intermediate",codeExample:"public final class DatabaseConfig { private final String url; public String getUrl() { return url; } }"},{question:"Can a Write-Only class be used to implement the 'Builder Pattern'?",shortAnswer:"Yes! A Builder starts as a write-only accumulator (only setters/fluent withers), and finally produces a read-only target object via build().",explanation:"The builder collects configuration through mutators, and seals the state into an immutable target object upon calling 'build()'.",hint:"Write-only accumulator building a read-only result.",level:"Intermediate",codeExample:'ReportCard card = ReportCard.builder().setRoll(101).setName("Swadeep").build();'},{question:"What is 'Lazy Evaluation' in a Read-Only class?",shortAnswer:"Computing an expensive read-only property only when its getter is called for the first time, and caching it in a private field.",explanation:"If calculating aggregate statistics is CPU-intensive, the getter computes it on demand and caches the result for future calls.",hint:"Compute once on demand, cache forever.",level:"Intermediate",codeExample:`public double getGpa() {
    if (cachedGpa == 0.0) cachedGpa = computeGpa();
    return cachedGpa;
}`},{question:"How does the 'Command Pattern' use Write-Only parameter setting?",shortAnswer:"Command objects receive parameters via setters or constructors and expose an 'execute()' method without revealing parameter getters.",explanation:"The command encapsulates the action and its arguments, executing the operation autonomously when triggered.",hint:"Encapsulate parameters, execute action.",level:"Advanced",codeExample:"public class SendFeeAlertCommand { public void setRecipient(String r) { ... } public void execute() { ... } }"},{question:"What is 'Field-Level Access Control' in security architectures?",shortAnswer:"Enforcing distinct read, write, and hidden permissions for individual fields within the same domain entity.",explanation:"In an employee record, 'id' is read-only for all; 'salary' is read-write for HR only; 'ssn' is write-only upon hiring; 'performanceRating' is internal.",hint:"Granular access policy per domain field.",level:"Advanced",codeExample:"// Mixed field security policy in SelectiveExposureStudentProfile"},{question:"Can a read-only class implement the 'Comparable' interface?",shortAnswer:"Yes! Read-only classes are ideal candidates for Comparable because their natural ordering never changes over time.",explanation:"Implementing 'compareTo()' on immutable fields (like rollNumber or timestamp) guarantees stable sorting behavior in TreeSets and sorted lists.",hint:"Stable sorting on immutable natural keys.",level:"Beginner",codeExample:`public final class Student implements Comparable<Student> {
    public int compareTo(Student o) { return Integer.compare(this.roll, o.roll); }
}`},{question:"Why should write-only setters avoid returning the written value?",shortAnswer:"Returning the value turns the setter into a getter-hybrid, violating write-only encapsulation.",explanation:"A write-only setter should return 'void' (or 'this' for fluent builders) without echoing back the secret argument.",hint:"Do not echo back ingested secrets.",level:"Beginner",codeExample:"public void setPin(String pin) { this.hash = hash(pin); } // Returns void"},{question:"What is 'Copy-on-Write' in immutable and read-only data structures?",shortAnswer:"Instead of modifying an existing read-only object, a mutator returns a BRAND NEW read-only instance with the updated value.",explanation:"Like String.replace() or java.time.LocalDate.plusDays(), copy-on-write preserves the original instance while returning a fresh modified copy.",hint:"Return a new instance on modification.",level:"Intermediate",codeExample:`public ReportCard withSpringMarks(double m) {
    return new ReportCard(this.roll, this.name, this.branch, this.java, m, this.cloud);
}`},{question:"What is Sukanta Hui's One-Way Mirror Analogy for Selective Exposure at the Barrackpore Academy?",shortAnswer:"A read-only class is a museum showcase (look, don't touch); a write-only class is a ballot box (drop your vote in, no one can pull it back out); a hybrid profile is a smart bank account with distinct windows for every operation.",explanation:"At the Barrackpore academy, Sukanta Hui teaches that master architects never give blanket read/write access to everything. By designing museum showcases (read-only), ballot boxes (write-only), and hybrid windows, your domain objects enforce airtight security and flawless data integrity.",hint:"Showcase (read-only), Ballot Box (write-only), Bank Teller (hybrid).",level:"Beginner",codeExample:"// Sukanta Hui's Triple Pattern: Museum Showcase (Read-Only) | Ballot Box (Write-Only) | Hybrid Profile"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes showcaseGlow {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(14, 165, 233, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(14, 165, 233, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-showcase {
            animation: showcaseGlow 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Selective Encapsulation & Access Exposure"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Read-Only and Write-Only Classes Using Selective Getter/Setter Exposure"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master advanced architectural encapsulation through selective accessor and mutator exposure: creating tamper-proof Read-Only domain entities (museum showcases), secure Write-Only secret ingestion sinks (ballot boxes), and enterprise Hybrid profiles with granular field-level access control."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Three Selective Exposure Patterns"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"Enterprise software design avoids blanket getters and setters. Instead, it tailors exposure to the precise operational role of each entity:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"1. Read-Only (Showcase)"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:[e.jsx("strong",{children:"Getters Only"}),". Immutable snapshots, certified academic report cards, financial audit receipts."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"2. Write-Only (Ballot Box)"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:[e.jsx("strong",{children:"Setters Only"}),". Password reset ingesters, encryption sinks, append-only compliance loggers."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"3. Hybrid Selective"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:[e.jsx("strong",{children:"Granular per field"}),". Read-only ID, read-write contact info, write-only payment PIN."]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Classroom Case Study (Swadeep's Report Card & Tuhina's Profile):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," graduated with a 93.83% score, our academy generated a ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ReadOnlyAcademicReportCard"})," that outside callers can inspect freely, but cannot tamper with because zero setters exist! Meanwhile, ",e.jsx("strong",{children:"Tuhina Das"})," updated her hybrid profile with a write-only payment PIN that digested into a hash without exposing the secret to reading APIs."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Selective Exposure Architecture: Read-Only, Write-Only, and Hybrid Profiles"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Comparing the three architectural access models in Java:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 310",className:"w-full h-auto","aria-label":"Selective Exposure Architecture Diagram",children:[e.jsx("rect",{x:"25",y:"25",width:"270",height:"260",rx:"10",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"160",y:"52",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"READ-ONLY (SHOWCASE)"}),e.jsx("text",{x:"160",y:"68",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"All Getters · ZERO Setters"}),e.jsx("rect",{x:"35",y:"85",width:"250",height:"55",rx:"4",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"105",fill:"#bae6fd",fontSize:"9",fontWeight:"bold",children:"Public Read Accessors:"}),e.jsx("text",{x:"45",y:"125",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"+ getMarks() | + getGrade()"}),e.jsx("rect",{x:"35",y:"150",width:"250",height:"120",rx:"4",fill:"#0c4a6e",stroke:"#0284c7",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"172",fill:"#e0f2fe",fontSize:"9",fontWeight:"bold",children:"Immutable Heap Core:"}),e.jsx("text",{x:"45",y:"192",fill:"#7dd3fc",fontSize:"9",fontFamily:"monospace",children:"- private final double marks"}),e.jsx("text",{x:"45",y:"208",fill:"#7dd3fc",fontSize:"9",fontFamily:"monospace",children:"- private final String certDate"}),e.jsx("text",{x:"45",y:"235",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"&check; 100% Tamper-Proof Snapshot"}),e.jsx("text",{x:"45",y:"252",fill:"#a7f3d0",fontSize:"8",children:"External mutation is impossible"}),e.jsx("rect",{x:"325",y:"25",width:"270",height:"260",rx:"10",fill:"#0f172a",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"52",fill:"#c084fc",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"WRITE-ONLY (BALLOT BOX)"}),e.jsx("text",{x:"460",y:"68",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"All Setters · ZERO Getters"}),e.jsx("rect",{x:"335",y:"85",width:"250",height:"55",rx:"4",fill:"#3b0764",stroke:"#a855f7",strokeWidth:"1"}),e.jsx("text",{x:"345",y:"105",fill:"#f3e8ff",fontSize:"9",fontWeight:"bold",children:"Public Ingestion Mutators:"}),e.jsx("text",{x:"345",y:"125",fill:"#c084fc",fontSize:"9",fontFamily:"monospace",children:"+ setPassword(p) | + setSalt(s)"}),e.jsx("rect",{x:"335",y:"150",width:"250",height:"120",rx:"4",fill:"#581c87",stroke:"#a855f7",strokeWidth:"1"}),e.jsx("text",{x:"345",y:"172",fill:"#f3e8ff",fontSize:"9",fontWeight:"bold",children:"Confidential Ingestor Core:"}),e.jsx("text",{x:"345",y:"192",fill:"#e9d5ff",fontSize:"9",fontFamily:"monospace",children:"- private String digestedHash"}),e.jsx("text",{x:"345",y:"208",fill:"#fca5a5",fontSize:"8",fontFamily:"monospace",children:"× No getPassword() getter!"}),e.jsx("text",{x:"345",y:"235",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"&check; Secret Sinkhole Protection"}),e.jsx("text",{x:"345",y:"252",fill:"#a7f3d0",fontSize:"8",children:"Verifies matches without exposure"}),e.jsx("rect",{x:"625",y:"25",width:"270",height:"260",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"760",y:"52",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"HYBRID SELECTIVE PROFILE"}),e.jsx("text",{x:"760",y:"68",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Fine-Grained Field Exposure"}),e.jsx("rect",{x:"635",y:"85",width:"250",height:"185",rx:"4",fill:"#022c22",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"645",y:"105",fill:"#34d399",fontSize:"9",fontWeight:"bold",children:"Field-Level Access Policy:"}),e.jsx("text",{x:"645",y:"125",fill:"#38bdf8",fontSize:"8",fontFamily:"monospace",children:"• (Read-Only)  getId()"}),e.jsx("text",{x:"645",y:"145",fill:"#4ade80",fontSize:"8",fontFamily:"monospace",children:"• (Read-Write) get/setEmail()"}),e.jsx("text",{x:"645",y:"165",fill:"#c084fc",fontSize:"8",fontFamily:"monospace",children:"• (Write-Only) setPaymentPin()"}),e.jsx("text",{x:"645",y:"185",fill:"#fca5a5",fontSize:"8",fontFamily:"monospace",children:"• (Internal)   auditCounter (None)"}),e.jsx("text",{x:"645",y:"215",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"&check; Tailored Enterprise Security"}),e.jsx("text",{x:"645",y:"232",fill:"#a7f3d0",fontSize:"8",children:"Zero accidental credential leaks"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"ReadOnlyWriteOnlyClassesDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The executable code below showcases pure read-only report cards, write-only password ingestion sinks with boolean verifiers, and hybrid selective exposure profiles:"}),e.jsx(t,{fileName:"ReadOnlyWriteOnlyClassesDemo.java",code:i})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Architecture Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Read-Only vs Truly Immutable"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Omitting setters makes a class read-only, but true immutability additionally requires declaring the class ",e.jsx("code",{className:"text-sky-300 font-mono",children:"final"}),", all fields ",e.jsx("code",{className:"text-sky-300 font-mono",children:"final"}),", and performing defensive copying on all collection inputs and outputs."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Write-Only Security Pattern"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Write-only classes accept credentials, digest them immediately into salted cryptographic hashes, and expose only boolean verifiers (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"verifyMatch(...)"}),") rather than returning hashes."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Jackson WRITE_ONLY Integration"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["In Spring Boot REST APIs, annotating fields with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"@JsonProperty(access = Access.WRITE_ONLY)"})," allows incoming JSON to bind credentials without ever returning them in HTTP GET responses."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Java 16+ Records as Read-Only DTOs"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Records are Java's modern built-in solution for pure read-only data carriers, generating private final fields and component accessors automatically."})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Returning Mutable References from Read-Only Classes"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["If a read-only class has no setters but returns a raw ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Date"})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:"List"})," reference in a getter, external code can call ",e.jsx("code",{className:"text-rose-300 font-mono",children:"list.clear()"})," and destroy internal state."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// LEAK IN READ-ONLY CLASS:
public List<String> getSkills() {
    return this.skills; // Callers can call .clear()!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Return Unmodifiable Views or Clones"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Wrap collections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collections.unmodifiableList()"})," and clone arrays before returning in getters."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Read-only armor on collections
public List<String> getSkills() {
    return Collections.unmodifiableList(this.skills);
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-sky-500/10 via-purple-500/10 to-emerald-500/10 p-6 md:p-8 rounded-2xl border border-sky-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why is a Write-Only class with a getter that returns a masked hash NOT write-only?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["The moment any getter is exposed—even if it returns a masked string or a cryptographic hash—the class ceases to be write-only and becomes a ",e.jsx("strong",{children:"Hybrid Profile"}),"! A true write-only class exposes ",e.jsx("strong",{children:"zero accessor methods"})," of any kind, functioning strictly as a one-way terminal data sinkhole (like a sealed ballot box)."]})]}),e.jsx(n,{quote:"A master software architect never gives blanket read/write access to everything. Design museum showcases (read-only) for your certificates, ballot boxes (write-only) for your secrets, and dedicated bank windows (hybrid) for your domain records.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(r,{questions:o})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(a,{content:s,fileName:"Topic15_ReadOnly_WriteOnly_Classes_Note.txt"})]})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 16: Real-World OOP Modeling: BankAccount, Employee, Product, Car Entities\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: Enterprise Domain Modeling in Pure Java OOP\r
 * ----------------------------------------------------------------------------\r
 * 1. The Art of Real-World OOP Modeling:\r
 *    - Real-world domain entities are NOT mere data holders.\r
 *    - They are living autonomous software agents that encapsulate:\r
 *      * Identity     : Unique unchangeable identifier (e.g. Account Number, VIN, SKU, EmpId).\r
 *      * State        : Private mutable & immutable fields with guarded invariants.\r
 *      * Behaviors    : Rich business operations ("Tell, Don't Ask") enforcing business truth.\r
 *\r
 * 2. The 4 Canonical Entities Demonstrated in this Module:\r
 *    - Entity 1: BankAccount (Financial invariants, minimum balance, inter-account transfers).\r
 *    - Entity 2: Employee    (Salary computation, HRA/DA tax brackets, performance increments).\r
 *    - Entity 3: Product     (Inventory stock management, SKU validation, sales fulfillment).\r
 *    - Entity 4: AutomobileCar (Finite state machine: ignition, acceleration, braking, fuel).\r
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
public class RealWorldOopModelingEntitiesDemo {\r
\r
    // ========================================================================\r
    // 1. DOMAIN ENTITY: BankAccount (Financial Invariant & Transfer Guard)\r
    // ========================================================================\r
    public static class BankAccount {\r
        private static final double MINIMUM_MAINTENANCE_BALANCE_INR = 1000.00;\r
\r
        private final String accountNumber;\r
        private final String accountHolderName;\r
        private final String branchCampus;\r
        private double balanceInr;\r
        private final List<String> transactionHistory;\r
\r
        public BankAccount(String accountNumber, String accountHolderName, String branchCampus, double initialDepositInr) {\r
            Objects.requireNonNull(accountNumber, "Account number cannot be null.");\r
            Objects.requireNonNull(accountHolderName, "Holder name cannot be null.");\r
            if (initialDepositInr < MINIMUM_MAINTENANCE_BALANCE_INR) {\r
                throw new IllegalArgumentException("Initial deposit must be at least minimum balance: ₹" + MINIMUM_MAINTENANCE_BALANCE_INR);\r
            }\r
            this.accountNumber = accountNumber;\r
            this.accountHolderName = accountHolderName.trim();\r
            this.branchCampus = branchCampus;\r
            this.balanceInr = initialDepositInr;\r
            this.transactionHistory = new ArrayList<>();\r
            recordTxn("Account opened with initial deposit: ₹" + String.format("%.2f", initialDepositInr));\r
        }\r
\r
        public boolean deposit(double amountInr) {\r
            if (amountInr <= 0.0) {\r
                System.out.println("  [Bank Deposit REJECTED] Amount must be positive: ₹" + amountInr);\r
                return false;\r
            }\r
            this.balanceInr += amountInr;\r
            recordTxn("Deposit (+): ₹" + String.format("%.2f", amountInr));\r
            return true;\r
        }\r
\r
        public boolean withdraw(double amountInr) {\r
            if (amountInr <= 0.0) return false;\r
            if (this.balanceInr - amountInr < MINIMUM_MAINTENANCE_BALANCE_INR) {\r
                System.out.printf("  [Bank Withdrawal REJECTED] Invariant Guard: Balance cannot fall below ₹%,.2f. Requested: ₹%,.2f | Available: ₹%,.2f\\n",\r
                        MINIMUM_MAINTENANCE_BALANCE_INR, amountInr, this.balanceInr);\r
                return false;\r
            }\r
            this.balanceInr -= amountInr;\r
            recordTxn("Withdrawal (-): ₹" + String.format("%.2f", amountInr));\r
            return true;\r
        }\r
\r
        // Inter-account transfer honoring atomicity\r
        public boolean transferTo(BankAccount targetAccount, double amountInr) {\r
            Objects.requireNonNull(targetAccount, "Target account cannot be null.");\r
            if (this == targetAccount) {\r
                System.out.println("  [Transfer REJECTED] Cannot transfer funds to the same account!");\r
                return false;\r
            }\r
            if (this.withdraw(amountInr)) {\r
                targetAccount.deposit(amountInr);\r
                recordTxn("Transfer Out (-): ₹" + String.format("%.2f", amountInr) + " to Acc " + targetAccount.getAccountNumber());\r
                targetAccount.recordTxn("Transfer In (+): ₹" + String.format("%.2f", amountInr) + " from Acc " + this.accountNumber);\r
                System.out.printf("  [Transfer SUCCESS] ₹%,.2f transferred from %s (Acc %s) to %s (Acc %s)\\n",\r
                        amountInr, this.accountHolderName, this.accountNumber, targetAccount.getAccountHolderName(), targetAccount.getAccountNumber());\r
                return true;\r
            }\r
            return false;\r
        }\r
\r
        private void recordTxn(String entry) {\r
            this.transactionHistory.add(entry);\r
        }\r
\r
        public String getAccountNumber() { return accountNumber; }\r
        public String getAccountHolderName() { return accountHolderName; }\r
        public double getBalanceInr() { return balanceInr; }\r
        public List<String> getTransactionHistory() { return Collections.unmodifiableList(transactionHistory); }\r
\r
        public void printSummary() {\r
            System.out.printf("  [BankAccount %s] Holder: %-15s | Branch: %-15s | Balance: ₹%,.2f\\n",\r
                    accountNumber, accountHolderName, branchCampus, balanceInr);\r
        }\r
    }\r
\r
    // ========================================================================\r
    // 2. DOMAIN ENTITY: Employee (Payroll & Performance Logic)\r
    // ========================================================================\r
    public static class Employee {\r
        private final int employeeId;\r
        private String employeeName;\r
        private String department;\r
        private double monthlyBasicSalaryInr;\r
        private double performanceRatingScore; // 1.0 to 5.0\r
\r
        public Employee(int id, String name, String dept, double basicSalary) {\r
            if (id <= 0) throw new IllegalArgumentException("Invalid Employee ID.");\r
            this.employeeId = id;\r
            this.employeeName = Objects.requireNonNull(name, "Name required").trim();\r
            this.department = Objects.requireNonNull(dept, "Department required").trim();\r
            setMonthlyBasicSalaryInr(basicSalary);\r
            this.performanceRatingScore = 3.0; // Default average rating\r
        }\r
\r
        public void setMonthlyBasicSalaryInr(double basicSalary) {\r
            if (basicSalary < 15000.00) {\r
                throw new IllegalArgumentException("Minimum wage threshold is ₹15,000.00. Supplied: ₹" + basicSalary);\r
            }\r
            this.monthlyBasicSalaryInr = basicSalary;\r
        }\r
\r
        public void evaluatePerformance(double ratingScore) {\r
            if (ratingScore < 1.0 || ratingScore > 5.0) {\r
                throw new IllegalArgumentException("Rating score must be between 1.0 and 5.0.");\r
            }\r
            this.performanceRatingScore = ratingScore;\r
            // High performance triggers salary increment\r
            if (ratingScore >= 4.5) {\r
                double increment = this.monthlyBasicSalaryInr * 0.15; // 15% merit raise\r
                this.monthlyBasicSalaryInr += increment;\r
                System.out.printf("  [Merit Promotion] %s awarded 15%% raise! New Basic: ₹%,.2f\\n", employeeName, monthlyBasicSalaryInr);\r
            }\r
        }\r
\r
        // Computed Payroll Allowances\r
        public double calculateHraAllowance() { return monthlyBasicSalaryInr * 0.40; } // 40% HRA\r
        public double calculateDaAllowance() { return monthlyBasicSalaryInr * 0.20; }  // 20% DA\r
        public double calculateGrossMonthlySalary() {\r
            return monthlyBasicSalaryInr + calculateHraAllowance() + calculateDaAllowance();\r
        }\r
        public double calculateAnnualCostToCompany() {\r
            return (calculateGrossMonthlySalary() * 12.0) + (monthlyBasicSalaryInr * 1.5); // Bonus\r
        }\r
\r
        public int getEmployeeId() { return employeeId; }\r
        public String getEmployeeName() { return employeeName; }\r
        public String getDepartment() { return department; }\r
        public double getMonthlyBasicSalaryInr() { return monthlyBasicSalaryInr; }\r
        public double getPerformanceRatingScore() { return performanceRatingScore; }\r
\r
        public void printPayrollSlip() {\r
            System.out.printf("  [Employee EMP-%04d] %-15s | Dept: %-10s | Basic: ₹%,.2f | Gross: ₹%,.2f | CTC: ₹%,.2f (Rating: %.1f/5)\\n",\r
                    employeeId, employeeName, department, monthlyBasicSalaryInr, calculateGrossMonthlySalary(), calculateAnnualCostToCompany(), performanceRatingScore);\r
        }\r
    }\r
\r
    // ========================================================================\r
    // 3. DOMAIN ENTITY: Product (E-Commerce Inventory & Order Fulfillment)\r
    // ========================================================================\r
    public static class Product {\r
        private final String skuCode;\r
        private String productTitle;\r
        private String category;\r
        private double unitPriceInr;\r
        private int stockQuantityInStore;\r
\r
        public Product(String sku, String title, String category, double price, int initialStock) {\r
            Objects.requireNonNull(sku, "SKU required");\r
            if (price < 0.0) throw new IllegalArgumentException("Price cannot be negative.");\r
            if (initialStock < 0) throw new IllegalArgumentException("Stock cannot be negative.");\r
            this.skuCode = sku;\r
            this.productTitle = title;\r
            this.category = category;\r
            this.unitPriceInr = price;\r
            this.stockQuantityInStore = initialStock;\r
        }\r
\r
        public boolean fulfillCustomerOrder(int orderQuantity) {\r
            if (orderQuantity <= 0) return false;\r
            if (orderQuantity > stockQuantityInStore) {\r
                System.out.printf("  [Inventory SHORTAGE] SKU %s (%s): Requested %d units, but only %d in stock!\\n",\r
                        skuCode, productTitle, orderQuantity, stockQuantityInStore);\r
                return false;\r
            }\r
            this.stockQuantityInStore -= orderQuantity;\r
            double orderValue = orderQuantity * this.unitPriceInr;\r
            System.out.printf("  [Order FULFILLED] %d x '%s' fulfilled | Total: ₹%,.2f | Remaining Stock: %d\\n",\r
                    orderQuantity, productTitle, orderValue, stockQuantityInStore);\r
            return true;\r
        }\r
\r
        public void restockInventory(int incomingUnits) {\r
            if (incomingUnits <= 0) throw new IllegalArgumentException("Restock units must be positive.");\r
            this.stockQuantityInStore += incomingUnits;\r
            System.out.printf("  [Restocked] SKU %s received %d units. New Stock: %d\\n", skuCode, incomingUnits, stockQuantityInStore);\r
        }\r
\r
        public String getSkuCode() { return skuCode; }\r
        public String getProductTitle() { return productTitle; }\r
        public double getUnitPriceInr() { return unitPriceInr; }\r
        public int getStockQuantityInStore() { return stockQuantityInStore; }\r
\r
        public void printCatalogCard() {\r
            System.out.printf("  [Product SKU: %-10s] %-30s | Category: %-12s | Price: ₹%,.2f | Stock: %d\\n",\r
                    skuCode, productTitle, category, unitPriceInr, stockQuantityInStore);\r
        }\r
    }\r
\r
    // ========================================================================\r
    // 4. DOMAIN ENTITY: AutomobileCar (State Machine: Ignition, Speed, Fuel)\r
    // ========================================================================\r
    public static class AutomobileCar {\r
        private final String vehicleVinNumber;\r
        private final String brandAndModel;\r
        private boolean isEngineRunning = false;\r
        private int currentSpeedKmPerHour = 0;\r
        private double fuelTankCapacityLitres = 50.0;\r
        private double currentFuelLevelLitres;\r
\r
        public AutomobileCar(String vin, String model, double initialFuelLitres) {\r
            this.vehicleVinNumber = Objects.requireNonNull(vin, "VIN required");\r
            this.brandAndModel = Objects.requireNonNull(model, "Model required");\r
            this.currentFuelLevelLitres = Math.min(initialFuelLitres, fuelTankCapacityLitres);\r
        }\r
\r
        public boolean startEngine() {\r
            if (isEngineRunning) {\r
                System.out.println("  [Car Warning] Engine is already running!");\r
                return false;\r
            }\r
            if (currentFuelLevelLitres <= 0.5) {\r
                System.out.println("  [Engine START FAILED] Out of fuel! Please refuel.");\r
                return false;\r
            }\r
            this.isEngineRunning = true;\r
            System.out.printf("  [Engine STARTED] %s engine ignited. Ready to drive.\\n", brandAndModel);\r
            return true;\r
        }\r
\r
        public void accelerate(int kmPerHourDelta) {\r
            if (!isEngineRunning) {\r
                System.out.println("  [Acceleration BLOCKED] Cannot accelerate: Engine is OFF!");\r
                return;\r
            }\r
            if (currentFuelLevelLitres <= 0.0) {\r
                stopEngine();\r
                System.out.println("  [Engine STALLED] Out of fuel while driving!");\r
                return;\r
            }\r
            this.currentSpeedKmPerHour = Math.min(220, this.currentSpeedKmPerHour + kmPerHourDelta);\r
            this.currentFuelLevelLitres = Math.max(0.0, this.currentFuelLevelLitres - (kmPerHourDelta * 0.05));\r
            System.out.printf("  [Accelerating] Speed: %d km/h | Fuel: %.2f L remaining\\n",\r
                    currentSpeedKmPerHour, currentFuelLevelLitres);\r
        }\r
\r
        public void brake(int kmPerHourDelta) {\r
            this.currentSpeedKmPerHour = Math.max(0, this.currentSpeedKmPerHour - kmPerHourDelta);\r
            System.out.printf("  [Braking Applied] Speed slowed to: %d km/h\\n", currentSpeedKmPerHour);\r
        }\r
\r
        public void stopEngine() {\r
            this.isEngineRunning = false;\r
            this.currentSpeedKmPerHour = 0;\r
            System.out.printf("  [Engine STOPPED] %s engine turned off.\\n", brandAndModel);\r
        }\r
\r
        public void refuel(double litres) {\r
            if (litres <= 0) return;\r
            this.currentFuelLevelLitres = Math.min(fuelTankCapacityLitres, this.currentFuelLevelLitres + litres);\r
            System.out.printf("  [Refueled] Added %.1f L. Tank Level: %.1f / %.1f L\\n",\r
                    litres, currentFuelLevelLitres, fuelTankCapacityLitres);\r
        }\r
\r
        public void printDashboard() {\r
            System.out.printf("  [Car VIN: %s] %-20s | Engine: %-3s | Speed: %3d km/h | Fuel: %4.1f L\\n",\r
                    vehicleVinNumber, brandAndModel, (isEngineRunning ? "ON" : "OFF"), currentSpeedKmPerHour, currentFuelLevelLitres);\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Comprehensive Real-World OOP Modeling Demonstrations\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: REAL-WORLD DOMAIN MODELING (BankAccount, Employee, Product, Car)");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // 1. BANK ACCOUNT DEMONSTRATION\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> 1. REAL-WORLD MODELING: BankAccount Entity (Inter-Account Transfers)");\r
        BankAccount swadeepAcc = new BankAccount("SB-WB-1001", "Swadeep Paul", "Barrackpore Hub", 15000.00);\r
        BankAccount tuhinaAcc  = new BankAccount("SB-WB-1002", "Tuhina Das", "Naihati Hub", 8000.00);\r
\r
        swadeepAcc.printSummary();\r
        tuhinaAcc.printSummary();\r
\r
        System.out.println("\\nExecuting Inter-Account Transfer (Swadeep -> Tuhina: ₹5,000):");\r
        swadeepAcc.transferTo(tuhinaAcc, 5000.00);\r
\r
        System.out.println("\\nAttempting Illegal Overdraw (Breaching ₹1,000 Minimum Balance Invariant):");\r
        swadeepAcc.withdraw(12000.00);\r
\r
        swadeepAcc.printSummary();\r
        tuhinaAcc.printSummary();\r
\r
        // --------------------------------------------------------------------\r
        // 2. EMPLOYEE PAYROLL & PERFORMANCE DEMONSTRATION\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> 2. REAL-WORLD MODELING: Employee Entity (Payroll & Performance Raises)");\r
        Employee abhronila = new Employee(501, "Abhronila Ray", "Engineering", 65000.00);\r
        Employee debangshu = new Employee(502, "Debangshu Sen", "Cloud Architecture", 80000.00);\r
\r
        abhronila.printPayrollSlip();\r
        debangshu.printPayrollSlip();\r
\r
        System.out.println("\\nAnnual Appraisal Cycle: Evaluating Abhronila (Rating 4.8/5.0):");\r
        abhronila.evaluatePerformance(4.8); // Triggers merit promotion\r
        abhronila.printPayrollSlip();\r
\r
        // --------------------------------------------------------------------\r
        // 3. PRODUCT INVENTORY & ORDER FULFILLMENT DEMONSTRATION\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> 3. REAL-WORLD MODELING: Product Entity (Inventory & Order Fulfillment)");\r
        Product javaBook = new Product("SKU-JAVA-01", "Mastering Java 21 Enterprise", "Books", 850.00, 15);\r
        javaBook.printCatalogCard();\r
\r
        System.out.println("\\nProcessing customer orders:");\r
        javaBook.fulfillCustomerOrder(5);  // Successful sale\r
        javaBook.fulfillCustomerOrder(12); // Shortage rejection!\r
        javaBook.restockInventory(20);     // Warehouse restock\r
        javaBook.fulfillCustomerOrder(12); // Successful after restock\r
        javaBook.printCatalogCard();\r
\r
        // --------------------------------------------------------------------\r
        // 4. AUTOMOBILE CAR STATE MACHINE DEMONSTRATION\r
        // --------------------------------------------------------------------\r
        System.out.println("\\n>>> 4. REAL-WORLD MODELING: AutomobileCar Entity (Finite State Machine)");\r
        AutomobileCar mySedan = new AutomobileCar("VIN-WB-88992211", "Tata Harrier EV", 25.0);\r
        mySedan.printDashboard();\r
\r
        System.out.println("\\nAttempting acceleration while engine is OFF:");\r
        mySedan.accelerate(40); // Blocked\r
\r
        System.out.println("\\nStarting engine and accelerating on Kalyani Expressway:");\r
        mySedan.startEngine();\r
        mySedan.accelerate(60);\r
        mySedan.accelerate(40);\r
        mySedan.brake(30);\r
        mySedan.stopEngine();\r
        mySedan.printDashboard();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" REAL-WORLD OOP MODELING DEMONSTRATION COMPLETE - BARRACKPORE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 16: Real-World OOP Modeling: BankAccount, Employee, Product, Car Entities\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 PILLARS OF DOMAIN ENTITY MODELING:\r
   -----------------------------------------------------------------------------\r
   PILLAR 1: IMMUTABLE IDENTITY\r
             - Unchangeable unique identifier (\`accountNumber\`, \`VIN\`, \`SKU\`, \`empId\`).\r
             - Declared \`final\` and non-null (\`Objects.requireNonNull\`).\r
\r
   PILLAR 2: ENCAPSULATED PRIVATE STATE\r
             - Private fields guarded by business invariants (\`balance >= MIN_BALANCE\`).\r
             - Defensive copies for collections (\`Collections.unmodifiableList\`).\r
\r
   PILLAR 3: RICH DOMAIN BEHAVIORS ("TELL, DON'T ASK")\r
             - Mutators enforce rules internally (\`withdraw()\`, \`accelerate()\`, \`fulfill()\`).\r
             - Self-defending against illegal state transitions.\r
   -----------------------------------------------------------------------------\r
\r
2. THE 4 CANONICAL DOMAIN ENTITIES:\r
   a) BankAccount:\r
      - Invariant: Balance cannot fall below \`MIN_BALANCE\` (₹1,000.00).\r
      - Operation: Atomic \`transferTo(target, amount)\` with self-transfer guards.\r
      - Audit    : Unmodifiable transaction log.\r
\r
   b) Employee:\r
      - Invariant: Salary must meet statutory minimum wage (₹15,000.00).\r
      - Derived  : HRA (40%), DA (20%), Gross, and CTC computed on the fly.\r
      - Appraisal: \`evaluatePerformance()\` grants 15% raise for ratings >= 4.5.\r
\r
   c) Product:\r
      - Invariant: Inventory stock quantity \`stock >= 0\`.\r
      - Operation: \`fulfillCustomerOrder(qty)\` rejects shortages; \`restockInventory(units)\`.\r
\r
   d) AutomobileCar:\r
      - FSM State: Ignition ON/OFF state machine.\r
      - Dynamics : Speed clamped (0 - 220 km/h), fuel consumption on acceleration.\r
      - Safety   : Blocks acceleration when engine is OFF; auto-stalls on 0 fuel.\r
\r
3. SUKANTA HUI'S LIVING AGENT PRINCIPLE:\r
   - "Never design an entity as a passive corpse waiting for outside code to poke its fields.\r
      Design it as a living, intelligent agent that knows its rules, protects its honour,\r
      and defends its domain truth."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What are the 3 essential components of an Enterprise Domain Entity in OOP?",shortAnswer:"1. Unique Identity (immutable ID), 2. Encapsulated State (private fields & invariants), and 3. Domain Behaviors ('Tell, Don't Ask' methods).",explanation:"Unlike simple data structures (structs or hashes), a true OOP domain entity has an unchangeable identity (account number, VIN, SKU), private fields guarded by business invariants, and methods that model real-world domain workflows.",hint:"Identity + Encapsulated State + Domain Behaviors.",level:"Beginner",codeExample:`public class BankAccount {
    private final String accountNumber; // Identity
    private double balance;             // State
    public boolean deposit(...) { ... } // Behavior
}`},{question:"How does the BankAccount entity enforce the Minimum Balance Invariant?",shortAnswer:"By asserting 'balance - withdrawalAmount >= MIN_BALANCE' in the withdraw() method before executing the deduction.",explanation:"If an attempted withdrawal would cause the balance to drop below ₹1,000, the method halts, logs the rejection, and leaves the account balance completely untouched.",hint:"Invariant check before mutating balance.",level:"Beginner",codeExample:"if (this.balance - amount < MIN_BALANCE) return false; // Invariant Guard"},{question:"How does the BankAccount entity guarantee Atomic Inter-Account Transfers ('transferTo')?",shortAnswer:"By only crediting the target account IF the source account withdrawal succeeds completely.",explanation:"If the source account has insufficient funds, withdrawal returns false and the target deposit is never called. This prevents phantom money creation or debit-without-credit bugs.",hint:"Source withdrawal must succeed before target deposit executes.",level:"Intermediate",codeExample:`public boolean transferTo(BankAccount target, double amt) {
    if (this.withdraw(amt)) { target.deposit(amt); return true; }
    return false;
}`},{question:"What prevents an account holder from transferring money to their OWN same account?",shortAnswer:"An identity check: 'if (this == targetAccount) return false;'.",explanation:"Self-transfers can cause redundant transaction logs and concurrency locking deadlocks in multi-threaded environments. Guarding against self-transfers maintains audit hygiene.",hint:"Reference equality check: this == target.",level:"Beginner",codeExample:'if (this == targetAccount) throw new IllegalArgumentException("Cannot transfer to self");'},{question:"In the Employee entity, why are HRA and DA allowances implemented as Methods rather than stored as Fields?",shortAnswer:"Because HRA and DA are derived percentages (40% and 20%) of the basic salary; computing them on the fly eliminates data redundancy and synchronization bugs.",explanation:"If HRA were a separate field and the basic salary increased, you would have to remember to recalculate HRA manually. Methods compute values dynamically from single source of truth.",hint:"Compute derived values dynamically to prevent stale data.",level:"Intermediate",codeExample:"public double calculateHraAllowance() { return monthlyBasicSalary * 0.40; }"},{question:"How does the Employee entity model the annual appraisal and promotion workflow?",shortAnswer:"Via 'evaluatePerformance(rating)', which validates the 1.0-5.0 score and automatically triggers a 15% merit raise if score >= 4.5.",explanation:"The object encapsulates the company's promotion policy within its domain behavior, keeping the business logic inside the entity rather than scattered across external controllers.",hint:"Encapsulating compensation rules in domain methods.",level:"Beginner",codeExample:`public void evaluatePerformance(double score) {
    if (score >= 4.5) this.basicSalary *= 1.15;
}`},{question:"What is the critical Inventory Invariant in the Product entity?",shortAnswer:"'stockQuantity >= 0'; stock can never become negative during order fulfillment.",explanation:"When fulfilling an order ('fulfillCustomerOrder(qty)'), the product verifies 'qty <= stockQuantity'. If stock is insufficient, the order is rejected immediately (Inventory Shortage).",hint:"Prevent overselling by guarding stock quantity.",level:"Beginner",codeExample:"if (qty > this.stockQuantity) return false; // Prevents negative inventory"},{question:"How does the AutomobileCar entity function as a Finite State Machine (FSM)?",shortAnswer:"It manages boolean state ('isEngineRunning') and speed, blocking illegal transitions (e.g. accelerating while engine is OFF).",explanation:"The car's methods enforce state-dependent rules: accelerating is only allowed when engine is ON, engine cannot start if fuel <= 0.5L, and stopping the engine resets speed to 0.",hint:"State machine transitions: OFF → ON → ACCELERATING → BRAKING → OFF.",level:"Intermediate",codeExample:`public void accelerate(int delta) {
    if (!isEngineRunning) return; // Guard against engine-off acceleration
    this.speed += delta;
}`},{question:"Why is the vehicle VIN number or Bank Account Number marked 'final'?",shortAnswer:"Because domain entity identity is immutable and must never change throughout the object's lifetime.",explanation:"A car can change engines, color, or tires, but its VIN is permanent. Marking identity fields 'final' enforces identity immutability at compile time.",hint:"Identity immutability via final modifier.",level:"Beginner",codeExample:"private final String vehicleVinNumber;"},{question:"How does the 'Tell, Don't Ask' principle apply to Product order fulfillment?",shortAnswer:"Tell the product 'product.fulfillCustomerOrder(5)', rather than asking 'product.getStock()', subtracting externally, and calling 'product.setStock()'.",explanation:"Asking for stock and updating it externally leaks logic outside the class and invites race conditions. Telling the product to fulfill the order lets the product manage its own state safely.",hint:"Delegate behavior to the entity owning the data.",level:"Intermediate",codeExample:`// BAD (Ask): if (prod.getStock() >= 5) prod.setStock(prod.getStock() - 5);
// GOOD (Tell): prod.fulfillCustomerOrder(5);`},{question:"Why does the BankAccount transaction history return 'Collections.unmodifiableList()'?",shortAnswer:"To prevent external callers from calling .clear(), .remove(), or .add() on the account's internal transaction audit log.",explanation:"Returning an unmodifiable view preserves the audit trail's integrity, ensuring transaction records are strictly append-only and tamper-proof.",hint:"Tamper-proof audit logging view.",level:"Intermediate",codeExample:`public List<String> getTransactionHistory() {
    return Collections.unmodifiableList(this.transactionHistory);
}`},{question:"How should an entity handle currency representation in enterprise Java systems?",shortAnswer:"Use 'java.math.BigDecimal' or minor currency units (cents/paise in 'long') for production; avoid binary floating-point round-off errors.",explanation:"While 'double' is suitable for conceptual tutorials, production financial engines use BigDecimal to eliminate floating-point representation anomalies (e.g. 0.1 + 0.2 = 0.30000000000000004).",hint:"BigDecimal for precision currency arithmetic in production.",level:"Advanced",codeExample:'private BigDecimal balance = new BigDecimal("15000.00");'},{question:"What is an 'Aggregate Root' in Domain-Driven Design (DDD)?",shortAnswer:"The primary domain entity (e.g. BankAccount or Order) that acts as the gateway and invariant boundary for a cluster of associated objects.",explanation:"External components interact strictly with the Aggregate Root (BankAccount), which internally coordinates transaction entries and ledger lines.",hint:"Primary root entity guarding an entire cluster.",level:"Advanced",codeExample:"// BankAccount is the Aggregate Root managing Transaction entries"},{question:"How does the AutomobileCar simulate fuel consumption during acceleration?",shortAnswer:"Each acceleration increment deducts fuel proportionally: 'fuelLevel -= (deltaKmPerHour * 0.05)'.",explanation:"If fuel drops to 0 while driving, the car automatically stalls the engine ('stopEngine()'), demonstrating coupled multi-field state transitions.",hint:"Proportional fuel consumption based on acceleration delta.",level:"Intermediate",codeExample:`this.fuelLevel -= (delta * 0.05);
if (this.fuelLevel <= 0) stopEngine(); // Auto-stall`},{question:"Can an Employee entity contain a reference to a BankAccount for automated salary disbursement?",shortAnswer:"Yes! OOP Association allows an Employee to hold a reference to a BankAccount and deposit monthly salary directly.",explanation:"Composition and Association allow modeling real-world workflows: 'employee.disburseSalaryTo(employeeAccount)'.",hint:"Object association for payroll integration.",level:"Beginner",codeExample:`public void disburseSalary(BankAccount account) {
    account.deposit(calculateGrossMonthlySalary());
}`},{question:"Why should the Product entity check for positive incoming units in 'restockInventory'?",shortAnswer:"To prevent accidental or malicious restocks with negative numbers from decreasing stock without sales.",explanation:"Allowing 'product.restockInventory(-50)' would act as an unlogged stock deduction, corrupting inventory accounting.",hint:"Restock operations must strictly require positive units.",level:"Beginner",codeExample:'if (incomingUnits <= 0) throw new IllegalArgumentException("Units must be positive");'},{question:"What is 'Clamping' in AutomobileCar braking logic?",shortAnswer:"Ensuring speed never drops below 0 km/h: 'this.speed = Math.max(0, this.speed - delta)'.",explanation:"Braking hard should bring the car to a full stop (0 km/h) rather than causing negative velocity.",hint:"Speed bounded at minimum 0 km/h.",level:"Beginner",codeExample:"this.currentSpeedKmPerHour = Math.max(0, this.currentSpeedKmPerHour - delta);"},{question:"How does the Employee entity defend against illegal minimum wage violations in setters?",shortAnswer:"By rejecting any salary below statutory minimum wage (e.g. ₹15,000.00) with an IllegalArgumentException.",explanation:"The setter encodes labor law requirements directly into the entity, guaranteeing that no employee can ever be created or updated with an illegal sub-minimum wage.",hint:"Statutory compliance enforced in domain mutator.",level:"Intermediate",codeExample:'if (basicSalary < 15000.0) throw new IllegalArgumentException("Below minimum wage threshold");'},{question:"What is 'Value Object' vs 'Entity' in domain modeling?",shortAnswer:'An Entity is defined by its continuous identity (ID/Account No); a Value Object is defined purely by its attributes (e.g. Money(100, "INR")).',explanation:"Two BankAccounts with ₹10,000 are distinct entities because they have different account numbers. Two Money objects of ₹10,000 are interchangeable value objects.",hint:"Identity-based Entity vs Attribute-based Value Object.",level:"Advanced",codeExample:`// Entity: BankAccount(id=101) != BankAccount(id=102)
// Value Object: Money(100, "INR").equals(Money(100, "INR")) == true`},{question:"How should an entity handle concurrent modifications in multi-threaded banking systems?",shortAnswer:"By using synchronized methods, ReentrantLock, or Optimistic Locking (@Version in JPA) to serialize concurrent transactions.",explanation:"Synchronizing 'deposit' and 'withdraw' methods ensures that multiple threads attempting concurrent transfers cannot cause lost updates or negative balances.",hint:"Thread synchronization or optimistic version locks.",level:"Advanced",codeExample:"public synchronized boolean withdraw(double amt) { ... }"},{question:"Why should entity constructors enforce non-null arguments for mandatory fields?",shortAnswer:"To prevent objects from being instantiated in a 'half-baked' or corrupted state that throws NullPointerExceptions later in production.",explanation:`Using 'Objects.requireNonNull(name, "Name required")' guarantees that every live instance in memory is complete and well-formed from the moment of construction.`,hint:"Constructors establish non-null validity at birth.",level:"Beginner",codeExample:'this.accountNumber = Objects.requireNonNull(accountNumber, "Account number required");'},{question:"What is the danger of returning mutable entity references from getters?",shortAnswer:"Callers can modify the internal state of child entities directly without passing through the parent aggregate's validation rules.",explanation:"If an Order entity returns its internal List of OrderLines directly, external code can add items without recalculating order totals or applying discounts.",hint:"Encapsulate aggregate child collections.",level:"Intermediate",codeExample:"public List<OrderLine> getLines() { return Collections.unmodifiableList(lines); }"},{question:"How does the AutomobileCar entity prevent accelerating past the maximum mechanical speed limit?",shortAnswer:"By capping maximum speed at 220 km/h: 'this.speed = Math.min(220, this.speed + delta)'.",explanation:"Physical vehicle constraints are encoded in domain rules to prevent impossible virtual speeds.",hint:"Upper bound clamping at top speed.",level:"Beginner",codeExample:"this.currentSpeedKmPerHour = Math.min(220, this.currentSpeedKmPerHour + delta);"},{question:"Can an Employee entity belong to multiple departments?",shortAnswer:"If domain rules allow it, the single department string can be refactored into a 'Set<Department>' without changing unrelated public methods.",explanation:"Encapsulation allows refactoring internal department storage while maintaining backward-compatible helper methods like 'isAssignedTo(Department)'.",hint:"Refactoring internal domain associations.",level:"Intermediate",codeExample:"private Set<String> departments = new HashSet<>();"},{question:"What is 'Domain Event Publishing' and when should a BankAccount publish events?",shortAnswer:"Emitting an event notification (e.g. 'AccountOverdrawnEvent', 'MoneyTransferredEvent') whenever significant state changes occur.",explanation:"Domain events decouple entities from notification systems, allowing SMS alerts or analytics pipelines to react asynchronously to banking actions.",hint:"Decoupled domain event notifications.",level:"Advanced",codeExample:"eventPublisher.publish(new FundTransferredEvent(from, to, amount));"},{question:"Why should entity toString() methods omit sensitive security data?",shortAnswer:"To prevent accidental logging of passwords, PINs, or full national identification numbers in server log files.",explanation:"A BankAccount's toString() should display masked account numbers ('****1001') and omit private security PINs to comply with financial privacy standards.",hint:"Prevent credential leakage in logging.",level:"Beginner",codeExample:'public String toString() { return "Account[****" + accNo.substring(accNo.length()-4) + "]"; }'},{question:"How does the Product entity support catalog categorization?",shortAnswer:"By maintaining category metadata alongside pricing and stock, enabling filtered searches and category-based discounting.",explanation:"Product entities encapsulate merchandising metadata that e-commerce engines use for inventory indexing and taxation rules.",hint:"Merchandising and classification metadata.",level:"Beginner",codeExample:"public String getCategory() { return category; }"},{question:"What is 'Bidirectional Association' and why must it be handled carefully in OOP?",shortAnswer:"When two entities hold references to each other (e.g. Employee <-> Department); mutators must update both sides to prevent desynchronization.",explanation:"If an employee changes departments, the employee must be removed from the old department's employee list and added to the new department's list simultaneously.",hint:"Synchronize both sides of bidirectional links.",level:"Advanced",codeExample:"public void setDepartment(Department d) { if (dept != null) dept.remove(this); d.add(this); dept = d; }"},{question:"Why is OOP Domain Modeling superior to procedural database table scripting?",shortAnswer:"OOP unites data and business rules into autonomous, self-defending objects that prevent invalid states anywhere in the application lifecycle.",explanation:"In procedural code, business logic is scattered across hundreds of queries and scripts. In OOP, the entity itself guarantees its own integrity 24/7.",hint:"Unified data and logic vs scattered procedural scripts.",level:"Intermediate",codeExample:"// Self-defending entities maintain system truth consistently across all layers"},{question:"What is Sukanta Hui's Living Agent Principle of OOP Domain Modeling?",shortAnswer:"Never design an entity as a passive corpse waiting for outside code to poke its fields. Design it as a living, intelligent agent that knows its rules, protects its honour, and defends its domain truth.",explanation:"At the Barrackpore academy, Sukanta Hui teaches that real-world software architecture thrives when entities (BankAccounts, Employees, Products, Cars) are empowered to enforce their own invariants. When entities defend themselves, your systems run robust, bug-free, and enterprise-grade.",hint:"Living, self-defending domain agents.",level:"Beginner",codeExample:"// Sukanta Hui's Living Agent Formula: Unique Identity + Private Encapsulated State + Guarded Domain Operations"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes entityPulse {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(16, 185, 129, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-entity-pulse {
            animation: entityPulse 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Enterprise Domain Modeling"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Real-World OOP Modeling: BankAccount, Employee, Product, Car Entities"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply the complete suite of Object-Oriented Principles to model 4 canonical enterprise entities in pure Java: analyzing financial invariant enforcement and atomic transfers in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"BankAccount"}),", payroll and performance promotions in ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Employee"}),", stock shortage prevention in ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Product"}),", and finite state machine ignition dynamics in ",e.jsx("code",{className:"text-purple-400 font-mono",children:"AutomobileCar"}),"."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The 4 Canonical Enterprise Domain Entities"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsx("p",{children:"Real-world entities are living, autonomous agents that protect their own data and invariants through rich domain behaviors:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30",children:[e.jsx("h3",{className:"text-emerald-400 font-bold text-sm mb-1",children:"1. BankAccount"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Minimum balance invariants (≥ ₹1,000), atomic ",e.jsx("code",{className:"text-emerald-300",children:"transferTo()"}),", and unmodifiable transaction audit trails."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30",children:[e.jsx("h3",{className:"text-sky-400 font-bold text-sm mb-1",children:"2. Employee"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:"Minimum wage limits (≥ ₹15,000), dynamic HRA (40%) and DA (20%) allowances, and performance-based salary increments."})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30",children:[e.jsx("h3",{className:"text-amber-400 font-bold text-sm mb-1",children:"3. Product"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:["Inventory bounds (",e.jsx("code",{className:"text-amber-300",children:"stock ≥ 0"}),"), automated shortage rejections on sales, and warehouse restocking."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30",children:[e.jsx("h3",{className:"text-purple-400 font-bold text-sm mb-1",children:"4. AutomobileCar"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs leading-relaxed",children:"Finite State Machine: engine ignition, clamped speed (0-220 km/h), proportional fuel consumption, and auto-stall on empty."})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Inter-Entity Integration in Barrackpore Hub):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," transferred ₹5,000 to ",e.jsx("strong",{children:"Tuhina Das"}),", our ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"BankAccount"})," ensured atomicity. Meanwhile, ",e.jsx("strong",{children:"Abhronila Ray"})," received a 15% merit promotion in ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Employee"}),", our ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Product"})," rejected an oversell of Java textbooks, and our ",e.jsx("code",{className:"text-purple-400 font-mono",children:"AutomobileCar"})," safely navigated the Kalyani Expressway!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Enterprise Domain Modeling Matrix: State · Invariants · Operations"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Comparing the architectural anatomy of the 4 canonical domain entities:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 330",className:"w-full h-auto","aria-label":"Enterprise OOP Domain Modeling Matrix Diagram",children:[e.jsx("rect",{x:"20",y:"20",width:"205",height:"290",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"122",y:"45",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"1. BankAccount"}),e.jsx("text",{x:"122",y:"60",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Financial Domain Entity"}),e.jsx("rect",{x:"30",y:"75",width:"185",height:"65",rx:"4",fill:"#022c22",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"38",y:"92",fill:"#a7f3d0",fontSize:"8",fontWeight:"bold",children:"Private State:"}),e.jsx("text",{x:"38",y:"107",fill:"#6ee7b7",fontSize:"7",fontFamily:"monospace",children:"- final String accNo"}),e.jsx("text",{x:"38",y:"120",fill:"#6ee7b7",fontSize:"7",fontFamily:"monospace",children:"- double balanceInr"}),e.jsx("text",{x:"38",y:"133",fill:"#6ee7b7",fontSize:"7",fontFamily:"monospace",children:"- List<String> txns"}),e.jsx("rect",{x:"30",y:"148",width:"185",height:"65",rx:"4",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1"}),e.jsx("text",{x:"38",y:"165",fill:"#e0e7ff",fontSize:"8",fontWeight:"bold",children:"Invariants:"}),e.jsx("text",{x:"38",y:"180",fill:"#c7d2fe",fontSize:"7",children:"• balance ≥ ₹1,000.00"}),e.jsx("text",{x:"38",y:"195",fill:"#c7d2fe",fontSize:"7",children:"• Self-transfer blocked"}),e.jsx("text",{x:"38",y:"208",fill:"#c7d2fe",fontSize:"7",children:"• Unmodifiable history"}),e.jsx("rect",{x:"30",y:"220",width:"185",height:"75",rx:"4",fill:"#0f172a",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"38",y:"238",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Operations:"}),e.jsx("text",{x:"38",y:"253",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ deposit(amt)"}),e.jsx("text",{x:"38",y:"266",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ withdraw(amt)"}),e.jsx("text",{x:"38",y:"280",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ transferTo(target, amt)"}),e.jsx("rect",{x:"245",y:"20",width:"205",height:"290",rx:"8",fill:"#0f172a",stroke:"#0284c7",strokeWidth:"1.5"}),e.jsx("text",{x:"347",y:"45",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"2. Employee"}),e.jsx("text",{x:"347",y:"60",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Payroll & HR Domain Entity"}),e.jsx("rect",{x:"255",y:"75",width:"185",height:"65",rx:"4",fill:"#082f49",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:"263",y:"92",fill:"#bae6fd",fontSize:"8",fontWeight:"bold",children:"Private State:"}),e.jsx("text",{x:"263",y:"107",fill:"#7dd3fc",fontSize:"7",fontFamily:"monospace",children:"- final int employeeId"}),e.jsx("text",{x:"263",y:"120",fill:"#7dd3fc",fontSize:"7",fontFamily:"monospace",children:"- double basicSalary"}),e.jsx("text",{x:"263",y:"133",fill:"#7dd3fc",fontSize:"7",fontFamily:"monospace",children:"- double ratingScore"}),e.jsx("rect",{x:"255",y:"148",width:"185",height:"65",rx:"4",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1"}),e.jsx("text",{x:"263",y:"165",fill:"#e0e7ff",fontSize:"8",fontWeight:"bold",children:"Invariants:"}),e.jsx("text",{x:"263",y:"180",fill:"#c7d2fe",fontSize:"7",children:"• basic ≥ ₹15,000.00"}),e.jsx("text",{x:"263",y:"195",fill:"#c7d2fe",fontSize:"7",children:"• rating: 1.0 to 5.0"}),e.jsx("text",{x:"263",y:"208",fill:"#c7d2fe",fontSize:"7",children:"• HRA/DA dynamically derived"}),e.jsx("rect",{x:"255",y:"220",width:"185",height:"75",rx:"4",fill:"#0f172a",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"263",y:"238",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Operations:"}),e.jsx("text",{x:"263",y:"253",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ evaluatePerformance()"}),e.jsx("text",{x:"263",y:"266",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ calculateGrossSalary()"}),e.jsx("text",{x:"263",y:"280",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ calculateAnnualCTC()"}),e.jsx("rect",{x:"470",y:"20",width:"205",height:"290",rx:"8",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"1.5"}),e.jsx("text",{x:"572",y:"45",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"3. Product"}),e.jsx("text",{x:"572",y:"60",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"E-Commerce Inventory Entity"}),e.jsx("rect",{x:"480",y:"75",width:"185",height:"65",rx:"4",fill:"#451a03",stroke:"#f59e0b",strokeWidth:"1"}),e.jsx("text",{x:"488",y:"92",fill:"#fef3c7",fontSize:"8",fontWeight:"bold",children:"Private State:"}),e.jsx("text",{x:"488",y:"107",fill:"#fde68a",fontSize:"7",fontFamily:"monospace",children:"- final String skuCode"}),e.jsx("text",{x:"488",y:"120",fill:"#fde68a",fontSize:"7",fontFamily:"monospace",children:"- double unitPriceInr"}),e.jsx("text",{x:"488",y:"133",fill:"#fde68a",fontSize:"7",fontFamily:"monospace",children:"- int stockQuantity"}),e.jsx("rect",{x:"480",y:"148",width:"185",height:"65",rx:"4",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1"}),e.jsx("text",{x:"488",y:"165",fill:"#e0e7ff",fontSize:"8",fontWeight:"bold",children:"Invariants:"}),e.jsx("text",{x:"488",y:"180",fill:"#c7d2fe",fontSize:"7",children:"• stockQuantity ≥ 0"}),e.jsx("text",{x:"488",y:"195",fill:"#c7d2fe",fontSize:"7",children:"• priceInr ≥ 0.0"}),e.jsx("text",{x:"488",y:"208",fill:"#c7d2fe",fontSize:"7",children:"• Shortage rejection"}),e.jsx("rect",{x:"480",y:"220",width:"185",height:"75",rx:"4",fill:"#0f172a",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"488",y:"238",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Operations:"}),e.jsx("text",{x:"488",y:"253",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ fulfillOrder(qty)"}),e.jsx("text",{x:"488",y:"266",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ restockInventory(units)"}),e.jsx("text",{x:"488",y:"280",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ printCatalogCard()"}),e.jsx("rect",{x:"695",y:"20",width:"205",height:"290",rx:"8",fill:"#0f172a",stroke:"#a855f7",strokeWidth:"1.5"}),e.jsx("text",{x:"797",y:"45",fill:"#c084fc",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"4. AutomobileCar"}),e.jsx("text",{x:"797",y:"60",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Finite State Machine Entity"}),e.jsx("rect",{x:"705",y:"75",width:"185",height:"65",rx:"4",fill:"#3b0764",stroke:"#a855f7",strokeWidth:"1"}),e.jsx("text",{x:"713",y:"92",fill:"#f3e8ff",fontSize:"8",fontWeight:"bold",children:"Private State:"}),e.jsx("text",{x:"713",y:"107",fill:"#e9d5ff",fontSize:"7",fontFamily:"monospace",children:"- final String vinNo"}),e.jsx("text",{x:"713",y:"120",fill:"#e9d5ff",fontSize:"7",fontFamily:"monospace",children:"- boolean isRunning"}),e.jsx("text",{x:"713",y:"133",fill:"#e9d5ff",fontSize:"7",fontFamily:"monospace",children:"- int currentSpeed"}),e.jsx("rect",{x:"705",y:"148",width:"185",height:"65",rx:"4",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1"}),e.jsx("text",{x:"713",y:"165",fill:"#e0e7ff",fontSize:"8",fontWeight:"bold",children:"Invariants:"}),e.jsx("text",{x:"713",y:"180",fill:"#c7d2fe",fontSize:"7",children:"• Speed 0-220 km/h clamped"}),e.jsx("text",{x:"713",y:"195",fill:"#c7d2fe",fontSize:"7",children:"• Start requires fuel > 0.5L"}),e.jsx("text",{x:"713",y:"208",fill:"#c7d2fe",fontSize:"7",children:"• Auto-stall on empty"}),e.jsx("rect",{x:"705",y:"220",width:"185",height:"75",rx:"4",fill:"#0f172a",stroke:"#64748b",strokeWidth:"1"}),e.jsx("text",{x:"713",y:"238",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Operations:"}),e.jsx("text",{x:"713",y:"253",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ startEngine()"}),e.jsx("text",{x:"713",y:"266",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ accelerate(delta)"}),e.jsx("text",{x:"713",y:"280",fill:"#fef08a",fontSize:"7",fontFamily:"monospace",children:"+ brake(delta) / stop()"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"RealWorldOopModelingEntitiesDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The comprehensive Java source code below demonstrates the full implementation of all 4 entities, inter-account fund transfers, payroll appraisals, inventory fulfillment, and car ignition state machines:"}),e.jsx(t,{fileName:"RealWorldOopModelingEntitiesDemo.java",code:c})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Domain Modeling Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Invariant Preservation"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Every domain method must guarantee that the object remains in a valid state both before and after execution. If an operation would breach an invariant, it must be rejected."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Derived vs Backed State"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Values that can be computed from primary fields (like HRA, DA, Gross Salary, Aggregate Percentage) should be implemented as methods rather than stored fields to eliminate synchronization bugs."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Atomic Inter-Object Operations"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["In inter-account transfers (",e.jsx("code",{className:"text-purple-300 font-mono",children:"transferTo"}),"), ensure the source withdrawal completes before crediting the target, preventing phantom money creation."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Finite State Machine Encapsulation"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Entities with lifecycles (like ",e.jsx("code",{className:"text-amber-300 font-mono",children:"AutomobileCar"}),") encapsulate state flags (",e.jsx("code",{className:"text-amber-300 font-mono",children:"isEngineRunning"}),") to block illegal transitions like accelerating with the engine off."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Asking for Data and Mutating Externally"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Querying an entity's stock, subtracting it in a controller, and setting the new stock bypasses invariant checks and creates severe race conditions."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// BAD (Anemic Design):
if (prod.getStock() >= 5) {
    prod.setStock(prod.getStock() - 5); // Invariant bypassed!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: “Tell, Don't Ask” Domain Operations"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Invoke a cohesive domain method (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"fulfillCustomerOrder(5)"}),") and let the entity defend its stock internally."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// GOOD (Rich Domain Model):
boolean success = prod.fulfillCustomerOrder(5); // Invariant guarded!`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 p-6 md:p-8 rounded-2xl border border-emerald-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why should production financial systems use BigDecimal instead of double?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Binary floating-point types (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"double"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"float"}),") cannot accurately represent decimal fractions like 0.1 or 0.7 due to IEEE 754 representation limits. Evaluating ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"0.1 + 0.2"})," yields ",e.jsx("code",{className:"text-amber-300 font-mono",children:"0.30000000000000004"}),"! In enterprise banking and accounting engines, even micro-cent round-off errors can trigger financial auditing discrepancies. Enterprise production systems strictly use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.math.BigDecimal"})," or integer minor units (paise/cents in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"long"}),") for exact precision!"]})]}),e.jsx(n,{quote:"Never design an entity as a passive corpse waiting for outside code to poke its fields. Design it as a living, intelligent agent that knows its rules, protects its honour, and defends its domain truth.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(r,{questions:u})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(a,{content:d,fileName:"Topic16_Real_World_OOP_Modeling_Note.txt"})]})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * ============================================================================\r
 * Java Core Tutorial - Module 002_001: Classes, Objects, Memory & Encapsulation\r
 * Topic 17: Encapsulation Best Practices and Avoiding Data Leaks\r
 * ============================================================================\r
 *\r
 * Educator & Mentor: Sukanta Hui\r
 * Academic Hubs: Barrackpore, Naihati, Shyamnagar, Ichapur (West Bengal)\r
 * Students Featured: Swadeep, Tuhina, Abhronila, Debangshu\r
 *\r
 * ----------------------------------------------------------------------------\r
 * Conceptual Overview: The 5 Major Encapsulation Data Leaks\r
 * ----------------------------------------------------------------------------\r
 * Even when all fields are declared \`private\`, subtle coding mistakes can leak\r
 * internal mutable state, completely destroying encapsulation:\r
 *\r
 * 1. LEAK 1: Constructor Aliasing Leak\r
 *    - Assigning a mutable constructor parameter directly: \`this.skills = inputList;\`.\r
 *    - The caller retains a reference to \`inputList\` and can mutate internal state externally!\r
 *    - FIX: Defensive copy on input: \`this.skills = new ArrayList<>(inputList);\`.\r
 *\r
 * 2. LEAK 2: Getter Aliasing Leak\r
 *    - Returning a direct reference to an internal mutable collection: \`return this.skills;\`.\r
 *    - Callers can call \`getSkills().clear()\`, destroying internal data!\r
 *    - FIX: Return unmodifiable view: \`return Collections.unmodifiableList(this.skills);\`.\r
 *\r
 * 3. LEAK 3: Array Reference Leak\r
 *    - Arrays in Java are ALWAYS mutable. Returning \`this.scores\` leaks the array buffer.\r
 *    - FIX: Clone the array: \`return this.scores.clone();\`.\r
 *\r
 * 4. LEAK 4: Legacy Mutable Date Leak\r
 *    - \`java.util.Date\` is mutable via \`.setTime()\`.\r
 *    - FIX: Use modern immutable \`java.time.LocalDate\` / \`Instant\`, or defensive copy.\r
 *\r
 * 5. LEAK 5: Premature 'this' Escape Leak\r
 *    - Passing \`this\` to external listeners or starting threads inside a constructor.\r
 *    - Other threads can inspect partially initialized, corrupted object state!\r
 *    - FIX: Complete all construction before publishing \`this\`.\r
 * ============================================================================\r
 */\r
\r
package com.coderaccotax.javatutorial.oop;\r
\r
import java.time.LocalDate;\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.Date;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class EncapsulationBestPracticesAndDataLeaksDemo {\r
\r
    // ------------------------------------------------------------------------\r
    // Part 1: THE VULNERABLE CLASS (Riddled with Subtle Data Leaks)\r
    // ------------------------------------------------------------------------\r
    public static class VulnerableTraineeProfile {\r
        // Fields are marked private, but encapsulation is severely broken!\r
        private String studentName;\r
        private List<String> enrolledCourses;\r
        private int[] examScores;\r
        private Date admissionDate; // Legacy mutable date!\r
\r
        public VulnerableTraineeProfile(String name, List<String> courses, int[] scores, Date admissionDate) {\r
            this.studentName = name;\r
            // LEAK 1: Constructor Aliasing (Caller keeps reference to 'courses'!)\r
            this.enrolledCourses = courses;\r
            // LEAK 3: Array Reference Leak (Caller keeps reference to 'scores'!)\r
            this.examScores = scores;\r
            // LEAK 4: Date Reference Leak (Caller keeps reference to 'admissionDate'!)\r
            this.admissionDate = admissionDate;\r
        }\r
\r
        // LEAK 2: Getter Aliasing (Caller receives direct internal reference!)\r
        public List<String> getEnrolledCourses() { return this.enrolledCourses; }\r
        public int[] getExamScores() { return this.examScores; }\r
        public Date getAdmissionDate() { return this.admissionDate; }\r
        public String getStudentName() { return studentName; }\r
\r
        public void printProfile() {\r
            System.out.println("    Courses : " + enrolledCourses);\r
            System.out.print("    Scores  : [");\r
            if (examScores != null) {\r
                for (int i = 0; i < examScores.length; i++) {\r
                    System.out.print(examScores[i] + (i < examScores.length - 1 ? ", " : ""));\r
                }\r
            }\r
            System.out.println("]");\r
            System.out.println("    Adm Date: " + admissionDate);\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Part 2: THE FORTIFIED CLASS (Zero Data Leaks - Production Grade)\r
    // ------------------------------------------------------------------------\r
    public static final class FortifiedTraineeProfile {\r
        // 1. All fields private and final\r
        private final String studentName;\r
        private final List<String> enrolledCourses;\r
        private final int[] examScores;\r
        private final LocalDate admissionDate; // Modern immutable date!\r
\r
        // Constructor with Defensive Copies on ALL mutable inputs\r
        public FortifiedTraineeProfile(String name, List<String> courses, int[] scores, LocalDate admissionDate) {\r
            this.studentName = Objects.requireNonNull(name, "Name required").trim();\r
\r
            // SEAL 1: Defensive Copy of Collection on Input\r
            this.enrolledCourses = (courses != null) ? new ArrayList<>(courses) : new ArrayList<>();\r
\r
            // SEAL 3: Defensive Clone of Array on Input\r
            this.examScores = (scores != null) ? scores.clone() : new int[0];\r
\r
            // SEAL 4: Modern Immutable Date (LocalDate is inherently tamper-proof)\r
            this.admissionDate = Objects.requireNonNull(admissionDate, "Admission date required");\r
\r
            // SEAL 5: Construction complete before publishing!\r
        }\r
\r
        // Getters with Defensive Output Protection\r
        public String getStudentName() { return studentName; }\r
\r
        // SEAL 2: Return Unmodifiable View\r
        public List<String> getEnrolledCourses() {\r
            return Collections.unmodifiableList(this.enrolledCourses);\r
        }\r
\r
        // SEAL 3: Return Cloned Array\r
        public int[] getExamScores() {\r
            return this.examScores.clone();\r
        }\r
\r
        // SEAL 4: Return Immutable LocalDate\r
        public LocalDate getAdmissionDate() {\r
            return this.admissionDate;\r
        }\r
\r
        public void printProfile() {\r
            System.out.println("    Courses : " + enrolledCourses);\r
            System.out.print("    Scores  : [");\r
            for (int i = 0; i < examScores.length; i++) {\r
                System.out.print(examScores[i] + (i < examScores.length - 1 ? ", " : ""));\r
            }\r
            System.out.println("]");\r
            System.out.println("    Adm Date: " + admissionDate);\r
        }\r
    }\r
\r
    // ------------------------------------------------------------------------\r
    // Main Method: Exploiting Data Leaks vs Verifying Fortified Seals\r
    // ------------------------------------------------------------------------\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" JAVA OOP: ENCAPSULATION BEST PRACTICES & PREVENTING DATA LEAKS");\r
        System.out.println(" Educator: Sukanta Hui | Campus: Barrackpore, Naihati, Shyamnagar");\r
        System.out.println("==========================================================================\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 1: Exploiting Data Leaks in Vulnerable Class\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 1: Exploiting 4 Data Leaks in 'VulnerableTraineeProfile' (Swadeep Paul)");\r
\r
        List<String> callerCourses = new ArrayList<>();\r
        callerCourses.add("Java Core");\r
        callerCourses.add("Spring Boot");\r
\r
        int[] callerScores = { 95, 88, 92 };\r
        Date callerDate = new Date(); // Current date\r
\r
        VulnerableTraineeProfile vulnerable = new VulnerableTraineeProfile(\r
                "Swadeep Paul", callerCourses, callerScores, callerDate\r
        );\r
\r
        System.out.println("  [Initial State Inside Vulnerable Object]:");\r
        vulnerable.printProfile();\r
\r
        System.out.println("\\n  -- [ATTACK 1: Mutating constructor list via caller reference] --");\r
        callerCourses.add("HACKED_COURSE_INJECTION"); // Modifies object's internal list!\r
\r
        System.out.println("  -- [ATTACK 2: Mutating array via getter return] --");\r
        vulnerable.getExamScores()[0] = 0; // Caller zeroes out Swadeep's top score!\r
\r
        System.out.println("  -- [ATTACK 3: Mutating internal list via getter .clear()] --");\r
        vulnerable.getEnrolledCourses().clear(); // Wipes out all courses!\r
\r
        System.out.println("  -- [ATTACK 4: Mutating Date via .setTime()] --");\r
        callerDate.setTime(0); // Sets admission date back to 01-Jan-1970!\r
\r
        System.out.println("\\n  [CORRUPTED STATE Inside Vulnerable Object After External Attacks]:");\r
        vulnerable.printProfile();\r
        System.out.println("  Result: Encapsulation completely failed despite 'private' fields!\\n");\r
\r
        // --------------------------------------------------------------------\r
        // DEMO 2: Verifying Fortified Seals in Fortified Class\r
        // --------------------------------------------------------------------\r
        System.out.println(">>> DEMO 2: Testing Defensive Seals in 'FortifiedTraineeProfile' (Tuhina Das)");\r
\r
        List<String> secureCourses = new ArrayList<>();\r
        secureCourses.add("Java Fullstack");\r
        secureCourses.add("Microservices");\r
\r
        int[] secureScores = { 98, 94, 96 };\r
        LocalDate secureDate = LocalDate.now();\r
\r
        FortifiedTraineeProfile fortified = new FortifiedTraineeProfile(\r
                "Tuhina Das", secureCourses, secureScores, secureDate\r
        );\r
\r
        System.out.println("  [Initial State Inside Fortified Object]:");\r
        fortified.printProfile();\r
\r
        System.out.println("\\n  -- [TEST 1: Mutating caller's list after passing to constructor] --");\r
        secureCourses.add("MALICIOUS_INJECTION");\r
        System.out.println("  Caller list modified. Checking fortified object courses: " + fortified.getEnrolledCourses());\r
\r
        System.out.println("\\n  -- [TEST 2: Attempting to clear list via getter] --");\r
        try {\r
            fortified.getEnrolledCourses().clear();\r
        } catch (UnsupportedOperationException e) {\r
            System.out.println("  [DEFENSE CONFIRMED] External clear() REJECTED: UnsupportedOperationException!");\r
        }\r
\r
        System.out.println("\\n  -- [TEST 3: Attempting to mutate array via getter] --");\r
        int[] extractedScores = fortified.getExamScores();\r
        extractedScores[0] = 0; // Mutates only the clone!\r
        System.out.print("  Extracted clone zeroed. Checking fortified object actual scores: ");\r
        fortified.printProfile();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" ENCAPSULATION BEST PRACTICES & DATA LEAKS COMPLETE - BARRACKPORE");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_001: Classes, Objects, Memory Allocation & Encapsulation\r
Topic 17: Encapsulation Best Practices and Avoiding Data Leaks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 5 CRITICAL ENCAPSULATION DATA LEAKS:\r
   -----------------------------------------------------------------------------\r
   LEAK 1: CONSTRUCTOR ALIASING LEAK\r
           - Problem: \`this.list = inputList;\` gives caller a backdoor alias.\r
           - Shield : Defensive copy on input: \`this.list = new ArrayList<>(inputList);\`\r
\r
   LEAK 2: GETTER COLLECTION LEAK\r
           - Problem: \`return this.list;\` lets callers call \`list.clear()\`.\r
           - Shield : Return unmodifiable view: \`return Collections.unmodifiableList(this.list);\`\r
\r
   LEAK 3: ARRAY REFERENCE LEAK\r
           - Problem: Array contents can always be modified (\`arr[0] = 0\`).\r
           - Shield : Always clone arrays: \`return this.scores.clone();\`\r
\r
   LEAK 4: LEGACY MUTABLE DATE LEAK\r
           - Problem: \`java.util.Date\` is mutable via \`.setTime()\`.\r
           - Shield : Use immutable \`java.time.LocalDate\` or \`Instant\`.\r
\r
   LEAK 5: PREMATURE 'this' ESCAPE\r
           - Problem: Publishing \`this\` to threads or listeners before init completes.\r
           - Shield : Finish constructor completely before publishing references.\r
   -----------------------------------------------------------------------------\r
\r
2. SUKANTA HUI'S 5-POINT FORTIFICATION PROTOCOL:\r
   1. Declare all fields \`private final\` by default.\r
   2. Defensively copy all mutable constructor parameters.\r
   3. Return unmodifiable wrappers or cloned arrays in all getters.\r
   4. Validate all mutator parameters and defend domain invariants.\r
   5. Mark classes \`final\` unless explicitly designed for inheritance.\r
\r
3. GOLDEN RULES FOR MODERN JAVA:\r
   - Prefer immutable Value Objects and Java 16+ Records for DTOs.\r
   - Use \`List.of()\` and \`Set.of()\` for immutable collection constants.\r
   - Never expose \`public static final\` array variables.\r
   - Apply the Law of Demeter ("Tell, Don't Ask").\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
Module 002_001 Complete! Next Up: Module 002_002 (Constructors & Initialization)\r
================================================================================\r
`,f=[{question:"Why can a class with 100% 'private' fields still suffer from severe Data Leaks?",shortAnswer:"Because 'private' only hides the reference variable name; if the method returns or accepts a direct mutable object reference without defensive copying, external code can mutate the object's Heap memory directly.",explanation:"Declaring 'private List<String> list' protects the variable from direct assignment, but returning 'return list;' gives the caller an alias to the live collection on the Heap. The caller can call 'list.clear()', destroying internal state.",hint:"Private hides the variable name, not the mutable Heap buffer.",level:"Beginner",codeExample:`// Data Leak: private List<String> list;
public List<String> getList() { return list; } // Caller can call getList().clear()!`},{question:"What is 'Defensive Copying on Input' in constructor design?",shortAnswer:"Creating a fresh duplicate copy of any mutable argument passed into a constructor before assigning it to internal fields.",explanation:"If a caller passes a List or array, writing 'this.list = new ArrayList<>(inputList);' breaks the reference link between caller and object, preventing the caller from modifying the object's state afterwards.",hint:"Break external constructor aliases with a new copy.",level:"Beginner",codeExample:`public Profile(List<String> skills) {
    this.skills = (skills != null) ? new ArrayList<>(skills) : new ArrayList<>();
}`},{question:"What is 'Defensive Copying on Output' in getter design?",shortAnswer:"Returning a clone, a copy, or an unmodifiable wrapper of internal mutable objects from accessor methods.",explanation:"Wrapping collections with 'Collections.unmodifiableList(this.list)' or returning 'this.array.clone()' prevents callers from altering the object's internal state through the getter return value.",hint:"Shield internal state with unmodifiable views or clones.",level:"Beginner",codeExample:"public List<String> getSkills() { return Collections.unmodifiableList(this.skills); }"},{question:"Why should 'java.util.Date' NEVER be used in modern Java domain entities?",shortAnswer:"Because java.util.Date is mutable (has .setTime(), .setYear()), which creates chronic temporal data leaks.",explanation:"A caller holding a Date reference can call 'date.setTime(0)' to retroactively change historical transaction timestamps. Use immutable 'java.time.LocalDate' or 'java.time.Instant' instead.",hint:"Use java.time immutable types instead of legacy mutable Date.",level:"Intermediate",codeExample:`// BAD: private Date createdAt; // Mutable!
// GOOD: private LocalDate createdAt; // 100% Immutable!`},{question:"Why are Arrays in Java always dangerous for encapsulation?",shortAnswer:"Because array elements are always mutable in Java; there is no such thing as an 'unmodifiable array' in the JVM.",explanation:"Even if an array field is 'final', its elements can be overwritten ('arr[0] = 99'). Getters MUST return 'arr.clone()' and constructors MUST clone input arrays to avoid leaks.",hint:"Arrays cannot be made immutable; always clone them.",level:"Intermediate",codeExample:"public int[] getScores() { return this.scores.clone(); } // Cloned array defense"},{question:"What is 'Premature this Escape' in constructor execution?",shortAnswer:"Publishing the 'this' reference to another thread, static registry, or event listener BEFORE the constructor finishes running.",explanation:"If a constructor registers 'this' into a list or starts a new thread with 'new Thread(this).start()', external threads can read uninitialized fields and violate class invariants.",hint:"Never publish 'this' before construction completes.",level:"Advanced",codeExample:`// DANGEROUS THIS ESCAPE:
public EventListener() { EventBus.register(this); /* Escapes before init! */ }
// SAFE: Use a static factory method to construct and register`},{question:"Why is a 'public static final' array variable a critical security flaw in Java?",shortAnswer:"The 'final' keyword only locks the array reference; any class in the entire JVM can mutate the array's contents ('VALUES[0] = null').",explanation:"Joshua Bloch highlights this as one of Java's biggest security gotchas (Effective Java Item 15). Replace public static arrays with a private array + public unmodifiable List or clone method.",hint:"Public final array contents can be rewritten globally.",level:"Intermediate",codeExample:`// VULNERABLE: public static final String[] ROLES = {"ADMIN", "USER"};
// SAFE: private static final String[] R = ...; public static final List<String> ROLES = List.of(R);`},{question:"Why should domain classes be marked 'final' unless explicitly designed for inheritance?",shortAnswer:"To prevent malicious or buggy subclasses from overriding methods, adding mutable state, and subverting invariant protections.",explanation:"Effective Java Item 19 states: 'Design and document for inheritance or else prohibit it'. Marking classes final closes the door to subclass-driven encapsulation breaches.",hint:"Seal the class hierarchy with the final modifier.",level:"Intermediate",codeExample:"public final class StudentSnapshot { ... }"},{question:"What is the difference between 'Shallow Copy' and 'Deep Copy' in defensive copying?",shortAnswer:"A shallow copy duplicates the container (List/Array) but shares references to the same elements; a deep copy duplicates both the container AND all element objects inside it.",explanation:"If a List contains mutable objects (like 'List<Address>'), 'new ArrayList<>(list)' is only a shallow copy—callers can still mutate the Address objects inside. A deep copy clones every Address.",hint:"Shallow copies collection structure; deep copies element objects.",level:"Advanced",codeExample:`// Deep copy creates new instances for all items:
List<Address> copy = list.stream().map(Address::copy).toList();`},{question:"How does the 'List.of()' / 'Set.of()' factory method in Java 9+ eliminate data leaks?",shortAnswer:"They produce truly immutable, unmodifiable, non-null collections that throw UnsupportedOperationException on any mutation attempt.",explanation:`Using 'List.of("Java", "Spring")' creates a compact, immutable collection in memory that is immune to external mutation leaks.`,hint:"Java 9 immutable collection factory.",level:"Beginner",codeExample:'private final List<String> courses = List.of("Java Core", "Spring Boot");'},{question:"What is 'Field Shadowing' and how can it cause accidental data assignment bugs in setters?",shortAnswer:"When a method parameter has the same name as an instance field and the developer forgets 'this.', assigning the parameter to itself.",explanation:"Writing 'name = name;' assigns the parameter back to itself, leaving the instance field 'this.name' with its default uninitialized value (null). Always use 'this.name = name;'.",hint:"Use 'this.' to resolve parameter-field ambiguity.",level:"Beginner",codeExample:"public void setName(String name) { this.name = name; // 'this.' is mandatory! }"},{question:"Why is 'clone()' generally considered flawed in Java, and what is the preferred alternative for defensive copying?",shortAnswer:"Cloneable lacks a common method, uses fragile non-constructor allocation, and can be subverted by subclasses; Copy Constructors or Static Factory Methods are preferred.",explanation:"Joshua Bloch advises avoiding Object.clone() (except on primitive arrays where it is fast and safe). For objects, use 'new TraineeProfile(other)' or 'TraineeProfile.copyOf(other)'.",hint:"Prefer Copy Constructors and copyOf() factories over clone().",level:"Advanced",codeExample:"public TraineeProfile(TraineeProfile other) { this.name = other.name; this.scores = other.scores.clone(); }"},{question:"How does Java 14+ Record feature prevent all 5 common data leaks automatically?",shortAnswer:"Records enforce private final component fields, reject subclassing (inherently final), generate immutable accessors, and support compact constructor validation.",explanation:"Records provide a compiler-guaranteed immutable data carrier pattern that eliminates boilerplate while eliminating mutable state leaks.",hint:"Compiler-enforced immutable data carrier.",level:"Intermediate",codeExample:`public record StudentDto(int roll, String name, List<String> skills) {
    public StudentDto { skills = List.copyOf(skills); } // Fortified record
}`},{question:"What is 'Object Serialization Injection' and how does it threaten Encapsulation?",shortAnswer:"Java's legacy ObjectInputStream can instantiate objects without calling constructors, bypassing all validation logic and invariants.",explanation:"A corrupted or tampered serialized byte stream can inject illegal negative balances into private fields. Implementing 'readResolve()' or using Records / JSON serializers defends against this.",hint:"Serialization bypasses constructors unless defended.",level:"Advanced",codeExample:`private void readObject(ObjectInputStream s) throws IOException, ClassNotFoundException {
    s.defaultReadObject();
    validateInvariants(); // Re-defend invariants during deserialization
}`},{question:"Why should setters avoid accepting mutable collections without wrapping or defensive copying?",shortAnswer:"Because assigning 'this.list = list;' creates a backdoor through which the caller can mutate internal state at any time.",explanation:"A setter must defensive-copy input collections: 'this.list = (list != null) ? new ArrayList<>(list) : new ArrayList<>();'.",hint:"Defensive copying is mandatory on setter inputs too.",level:"Intermediate",codeExample:"public void setSkills(List<String> s) { this.skills = (s != null) ? new ArrayList<>(s) : new ArrayList<>(); }"},{question:"What is the 'Principle of Least Astonishment' in API and Encapsulation design?",shortAnswer:"A class's behavior should match natural developer expectations (e.g. calling a getter should never unexpectedly mutate internal state or throw exceptions).",explanation:"Methods should be intuitive: getters must be idempotent and side-effect free; mutators must either succeed or throw clear exceptions.",hint:"APIs must behave intuitively without surprising side effects.",level:"Beginner",codeExample:"// Calling getBalance() 10 times in a row should return the exact same balance with zero side effects"},{question:"How does the 'final' keyword on method parameters protect encapsulation?",shortAnswer:"It prevents the method body from accidentally reassigning the parameter variable, ensuring the original reference is what gets validated and used.",explanation:"Writing 'public void setScore(final int score)' tells the compiler that 'score' cannot be reassigned within the method block, preventing logic errors.",hint:"Prevents accidental parameter variable reassignment.",level:"Beginner",codeExample:"public void setScore(final int score) { if (score < 0) throw ...; this.score = score; }"},{question:"Why should getters returning Optional<T> NEVER return null?",shortAnswer:"Returning null from an Optional method defeats the entire purpose of Optional, triggering NullPointerExceptions in callers.",explanation:"If a value is absent, return 'Optional.empty()'. Never return 'null' for an Optional getter.",hint:"Return Optional.empty(), never null.",level:"Intermediate",codeExample:"public Optional<String> getMiddleName() { return Optional.ofNullable(middleName); }"},{question:"What is the 'Package-Private Collaboration' best practice in layered architecture?",shortAnswer:"Keep internal helper classes package-private so they can collaborate with the public service class while remaining completely hidden from outside packages.",explanation:"Subsystems should expose only 1 or 2 public API classes. All internal parsers, validators, and builders should have default (package-private) visibility.",hint:"Hide subsystem machinery behind a public facade.",level:"Intermediate",codeExample:`class InternalPayrollCalculator {} // Package-private
public class PayrollService { ... } // Public Facade`},{question:"Can an inner class leak the 'this' reference of its outer class?",shortAnswer:"Yes! A non-static inner class holds an implicit reference to 'Outer.this', which can leak the outer instance to external threads.",explanation:"To prevent memory leaks and unintended outer reference sharing, prefer 'static nested classes' unless the inner class strictly requires outer instance state.",hint:"Prefer static nested classes over non-static inner classes to avoid leaks.",level:"Advanced",codeExample:`public class Outer {
    private static class SafeNode { int val; } // Static nested: zero outer leak
}`},{question:"What is 'Immutability by Default'?",shortAnswer:"The architectural practice of making all classes and fields immutable (final) first, and only adding mutators when explicitly required by business needs.",explanation:"Immutable objects are inherently thread-safe, cannot suffer from data leaks, can be shared freely, and make superb HashMap keys.",hint:"Start with final fields; make mutable only when necessary.",level:"Beginner",codeExample:"// Start with: private final Type field; → Add mutators only when essential"},{question:"Why should public classes avoid declaring public constant collections without unmodifiable wrappers?",shortAnswer:"Declaring 'public static final List<String> LIST = new ArrayList<>()' allows any class to call 'LIST.add()', corrupting global constants.",explanation:"Always wrap constant collections with 'Collections.unmodifiableList()' or use 'List.of()' to guarantee that global constants cannot be modified.",hint:"Global constants must be wrapped in unmodifiable collections.",level:"Intermediate",codeExample:'public static final List<String> SUPPORTED_CITIES = List.of("Barrackpore", "Naihati", "Shyamnagar");'},{question:"How does the 'Builder Pattern' preserve encapsulation during complex object creation?",shortAnswer:"The builder accumulates parameters, validates cross-field invariants in its build() method, and returns an immutable, fully-fortified target object.",explanation:"Builders prevent objects from being instantiated in partially initialized or invalid states, ensuring that constructor invariants are strictly validated before object birth.",hint:"Accumulate, validate in build(), return immutable object.",level:"Intermediate",codeExample:'Student s = Student.builder().roll(101).name("Swadeep").build();'},{question:"What is 'Thread-Local Leakage' and how can encapsulated objects prevent it?",shortAnswer:"Failing to remove ThreadLocal variables when a request completes, causing memory leaks in container thread pools.",explanation:"Encapsulated session contexts using ThreadLocal must always call 'threadLocal.remove()' inside a 'finally' block to avoid leaking memory to subsequent HTTP requests.",hint:"Always clean ThreadLocal variables in finally blocks.",level:"Advanced",codeExample:"try { userContext.set(user); doWork(); } finally { userContext.remove(); }"},{question:"Why should sensitive security state (e.g. char[] passwords) be wiped (zeroed out) after use?",shortAnswer:"To clear the secret from Heap RAM immediately rather than leaving it in memory until Garbage Collection reclaims it.",explanation:"Strings are immutable and cannot be wiped from memory. Storing passwords as 'char[]' allows writing 'Arrays.fill(pwd, '0');' immediately after authentication.",hint:"Zero out char[] arrays to destroy secrets in RAM.",level:"Advanced",codeExample:`char[] pwd = ...;
try { authenticate(pwd); } finally { Arrays.fill(pwd, '\\0'); }`},{question:"What is the 'Law of Demeter' (LoD) diagnostic test for encapsulation leaks?",shortAnswer:"Count the dots: if you see chains like 'a.getB().getC().getD().doSomething()', encapsulation is leaking and coupling is excessive.",explanation:"Method chaining across multiple unrelated objects exposes internal system structure. Refactor into 'a.doSomethingOnD()' to keep delegation encapsulated.",hint:"Count the dots: excessive dot navigation leaks structure.",level:"Intermediate",codeExample:`// BAD: student.getAddress().getCity().format();
// GOOD: student.getFormattedCity();`},{question:"How does Java 17+ Sealed Classes (JEP 409) enhance Encapsulation?",shortAnswer:"Sealed classes allow a developer to restrict exactly WHICH subclasses are permitted to extend a parent class using the 'permits' clause.",explanation:"Sealed hierarchies ensure no unauthorized third-party classes can subclass the parent, providing total control over domain polymorphism and encapsulation.",hint:"Explicitly declared permitted subclasses.",level:"Advanced",codeExample:"public abstract sealed class Account permits SavingsAccount, CurrentAccount {}"},{question:"What is the ultimate benefit of mastering Encapsulation Best Practices in enterprise software?",shortAnswer:"Rock-solid reliability, zero data corruption bugs, frictionless team collaboration, thread safety, and effortless system maintainability over decades.",explanation:"Well-encapsulated code has clear boundaries. Bugs are localized to single classes, refactoring is risk-free, and enterprise applications scale reliably to millions of users.",hint:"Airtight reliability, zero corruption, painless refactoring.",level:"Beginner",codeExample:"// Encapsulated software stands unconquerable across enterprise scale"},{question:"What is Sukanta Hui's Golden Checklist for Encapsulation Fortification at the Barrackpore Academy?",shortAnswer:"1. Make fields private and final. 2. Defensively copy mutable constructor inputs. 3. Return unmodifiable views or cloned arrays in getters. 4. Validate all mutators. 5. Seal classes with final or permits.",explanation:"At the Barrackpore academy, Sukanta Hui drills this 5-point checklist into every student. By applying these seals habitually, your code becomes an impenetrable fortress that enterprise companies trust with their most mission-critical systems.",hint:"Private final fields + Defensive inputs + Unmodifiable outputs + Validated setters + Sealed hierarchy.",level:"Beginner",codeExample:`// Sukanta Hui's 5-Point Fortification Protocol:
// 1. private final | 2. Copy Inputs | 3. Copy/Unmodify Outputs | 4. Validate Mutators | 5. final Class`},{question:"How does Module 002_001 prepare students for Module 002_002 (Constructors & Object Initialization)?",shortAnswer:"Module 002_001 established the memory model, class anatomy, and invariant encapsulation; Module 002_002 deep-dives into how constructors, initializer blocks, and the 'this' keyword orchestrate object birth.",explanation:"Now that students understand how objects live in memory and how encapsulation protects them, the next logical milestone is mastering the exact lifecycle and mechanics of object instantiation in Module 002_002.",hint:"Bridge to Constructors, 'this' keyword, and Object Initialization pipeline.",level:"Beginner",codeExample:"// Next: Module 002_002 (Constructors, Constructor Overloading, 'this(...)' Chaining, Initializer Blocks)"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes shieldPulse {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.4)); }
            50% { filter: drop-shadow(0 0 16px rgba(16, 185, 129, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-shield-pulse {
            animation: shieldPulse 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_001 · Topic 17 (Capstone)"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Encapsulation Best Practices & Security"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Encapsulation Best Practices and Avoiding Data Leaks"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the definitive guide to industrial-grade encapsulation: dissecting the 5 insidious data leak vectors (constructor aliasing, getter leaks, array exposures, mutable Date tampering, and premature ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"this"})," escapes) and applying Sukanta Hui's 5-Point Fortification Protocol to build impenetrable domain entities."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," The 5 Major Encapsulation Data Leaks"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Simply making fields ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"private"})," is NOT enough to guarantee encapsulation. If references to mutable objects are exposed, external code can mutate Heap memory directly:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"1. Constructor Leak"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Direct assignment of mutable params allows caller to mutate object state externally."})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"2. Getter Leak"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Returning live collections lets callers call ",e.jsx("code",{className:"text-rose-300",children:"list.clear()"}),"."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"3. Array Leak"}),e.jsx("p",{className:"text-slate-300 font-sans text-xs",children:"Arrays are always mutable; returning raw arrays lets callers overwrite elements."})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"4. Mutable Date"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Legacy ",e.jsx("code",{className:"text-rose-300",children:"Date.setTime()"})," retroactively corrupts timestamps."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-rose-500/30",children:[e.jsx("h3",{className:"text-rose-400 font-bold text-xs mb-1",children:"5. 'this' Escape"}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Publishing ",e.jsx("code",{className:"text-rose-300",children:"this"})," to threads before constructor finishes."]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Vulnerable vs Fortified Trainee Profiles):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep Paul"})," used a vulnerable profile with private fields, an external attacker cleared his course list, zeroed his top exam score, and rolled back his admission date to 1970 via mutable references! When refactored into our ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"FortifiedTraineeProfile"})," with defensive copies and unmodifiable collection wrappers, every attack was 100% repelled!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The 5 Data Leaks vs The 5 Fortified Defensive Seals"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"Comparing the vulnerable data leak channels with Sukanta Hui's 5-Point Fortification Protocol:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 920 320",className:"w-full h-auto","aria-label":"Encapsulation Data Leaks vs Defensive Seals Diagram",children:[e.jsx("rect",{x:"25",y:"25",width:"415",height:"270",rx:"10",fill:"#0f172a",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("text",{x:"232",y:"52",fill:"#f87171",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"VULNERABLE ENCAPSULATION (DATA LEAKS)"}),e.jsx("text",{x:"232",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Private Fields with Direct Reference Exposure"}),e.jsx("rect",{x:"40",y:"85",width:"385",height:"35",rx:"4",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"107",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"Leak 1: this.list = inputList; (Aliased Input)"}),e.jsx("rect",{x:"40",y:"125",width:"385",height:"35",rx:"4",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"147",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"Leak 2: return this.list; (Caller calls .clear())"}),e.jsx("rect",{x:"40",y:"165",width:"385",height:"35",rx:"4",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"187",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"Leak 3: return this.scores; (Array mutated: [0]=0)"}),e.jsx("rect",{x:"40",y:"205",width:"385",height:"35",rx:"4",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"227",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"Leak 4: java.util.Date (Mutated via .setTime(0))"}),e.jsx("rect",{x:"40",y:"245",width:"385",height:"35",rx:"4",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"267",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"Leak 5: EventBus.register(this) in constructor"}),e.jsx("rect",{x:"480",y:"25",width:"415",height:"270",rx:"10",fill:"#0f172a",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"687",y:"52",fill:"#34d399",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"FORTIFIED ENCAPSULATION (5 SEALS)"}),e.jsx("text",{x:"687",y:"68",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Defensive Copying · Immutable Armor"}),e.jsx("rect",{x:"495",y:"85",width:"385",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"107",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Seal 1: this.list = new ArrayList<>(input);"}),e.jsx("rect",{x:"495",y:"125",width:"385",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"147",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Seal 2: return Collections.unmodifiableList(list);"}),e.jsx("rect",{x:"495",y:"165",width:"385",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"187",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Seal 3: return this.scores.clone();"}),e.jsx("rect",{x:"495",y:"205",width:"385",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"227",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Seal 4: Use java.time.LocalDate (Immutable!)"}),e.jsx("rect",{x:"495",y:"245",width:"385",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"505",y:"267",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"Seal 5: Complete construction before publishing"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Production Java Demonstration"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700",children:"EncapsulationBestPracticesAndDataLeaksDemo.java"})]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"The executable Java code below demonstrates the real-world exploitation of 4 subtle data leaks, followed by the rigorous verification of all 5 fortified defensive seals:"}),e.jsx(t,{fileName:"EncapsulationBestPracticesAndDataLeaksDemo.java",code:h})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Key Takeaways & Security Exam Points"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-sky-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Dual Defensive Copying"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Defensive copying is mandatory on BOTH sides: copy on input in constructors and setters, and copy or unmodify on output in getters."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-emerald-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Modern java.time Immutability"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Never use legacy ",e.jsx("code",{className:"text-rose-300 font-mono",children:"java.util.Date"}),". Modern ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.time.LocalDate"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Instant"})," are inherently immutable, eliminating temporal data leaks completely."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-purple-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Avoid Public Static Arrays"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Declaring ",e.jsx("code",{className:"text-rose-300 font-mono",children:"public static final String[]"})," allows any class in the JVM to overwrite array elements. Use ",e.jsx("code",{className:"text-purple-300 font-mono",children:"List.of(...)"})," instead."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-2",children:[e.jsxs("h3",{className:"text-amber-300 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"📌"})," Seal Classes with 'final'"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Declare domain classes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"final"})," unless explicitly architected for inheritance to prevent malicious subclass overrides from breaking invariant defenses."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"p-5 bg-rose-950/20 rounded-xl border border-rose-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-rose-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"❌"})," Pitfall: Publishing 'this' in Constructors"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-xs",children:["Registering ",e.jsx("code",{className:"text-rose-300 font-mono",children:"this"})," in listeners or starting threads inside a constructor exposes partially initialized, corrupted object state to other threads."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-rose-300 overflow-x-auto",children:e.jsx("code",{children:`// DANGEROUS THIS ESCAPE:
public MyListener() {
    EventBus.register(this); // Escapes before init!
}`})})]}),e.jsxs("div",{className:"p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold text-base flex items-center gap-2",children:[e.jsx("span",{children:"✅"})," Recommended: Static Factory Construction"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-xs",children:"Complete full constructor initialization first, then register the finished instance via a static factory method."}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto",children:e.jsx("code",{children:`// SAFE: Two-phase construction
public static MyListener createAndRegister() {
    MyListener l = new MyListener();
    EventBus.register(l);
    return l;
}`})})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 p-6 md:p-8 rounded-2xl border border-emerald-500/30",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This: Why is Shallow Defensive Copying NOT enough for complex collections?"]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"new ArrayList<>(list)"})," creates a ",e.jsx("strong",{children:"shallow copy"}),": it clones the list container, but both lists still point to the ",e.jsx("em",{children:"exact same element objects"})," in Heap memory! If the elements inside the list are mutable (e.g. ",e.jsx("code",{className:"text-amber-300 font-mono",children:"List<Address>"})," or ",e.jsx("code",{className:"text-amber-300 font-mono",children:"List<Date>"}),"), the caller can call ",e.jsx("code",{className:"text-rose-400 font-mono",children:'list.get(0).setCity("Hacked")'})," and corrupt the object's state! For complex objects, ",e.jsx("strong",{children:"Deep Defensive Copying"})," (cloning each individual element) is strictly required!"]})]}),e.jsx(n,{quote:"Encapsulation is not a single keyword; it is a code of honour. Build your classes with private final state, defensively copy every mutable input and output, and guard your invariants like a fortress. When your foundations are unbreakable, your enterprise software will stand for decades.",mentor:"Sukanta Hui",role:"Lead Java Architect & Senior Academic Mentor",location:"Barrackpore & Naihati Campus, West Bengal"}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"❓"})," Frequently Asked Technical Questions (30 Q&As)"]}),e.jsx(r,{questions:f})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-2xl font-bold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{children:"🖨️"})," Printable Quick Reference Note"]})}),e.jsx(a,{content:p,fileName:"Topic17_Encapsulation_Best_Practices_and_Data_Leaks_Note.txt"})]})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));export{v as T,S as a,A as b};
