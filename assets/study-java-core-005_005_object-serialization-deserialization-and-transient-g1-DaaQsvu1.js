import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 5: java.io.NotSerializableException: Root Causes & Troubleshooting Unserializable References\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayOutputStream;\r
import java.io.NotSerializableException;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
// Non-Serializable Helper Class (e.g. Third-party library class or runtime thread):\r
class LiveDatabaseConnection {\r
    private final String dbUrl = "jdbc:postgresql://localhost:5432/barrackpore_db";\r
}\r
\r
// Serializable Class holding a Non-Serializable field reference:\r
class UnsafeUserProfile implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String userName = "Swadeep Paul";\r
    private final LiveDatabaseConnection connection = new LiveDatabaseConnection(); // FAILS SERIALIZATION!\r
}\r
\r
public class NotSerializableExceptionTroubleshootingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: NotSerializableException FORENSICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        UnsafeUserProfile profile = new UnsafeUserProfile();\r
\r
        try {\r
            ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
            try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
                oos.writeObject(profile); // EXPLODES at runtime!\r
            }\r
        } catch (NotSerializableException nse) {\r
            System.out.println(">>> 1. CAUGHT NotSerializableException:");\r
            System.out.println("  Offending Class Name : " + nse.getMessage());\r
            System.out.println("  Exception Type       : " + nse.getClass().getName());\r
\r
            System.out.println("\\n>>> 2. HOW TO RESOLVE NotSerializableException IN 3 WAYS:");\r
            System.out.println("  Solution 1: Make the offending class implement 'Serializable'.");\r
            System.out.println("  Solution 2: Mark the offending field as 'transient' (e.g. 'private transient LiveDatabaseConnection conn;').");\r
            System.out.println("  Solution 3: Implement custom 'writeObject()' and 'readObject()' methods.");\r
        } catch (Exception e) {\r
            e.printStackTrace();\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 5: NotSerializableException Forensics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NotSerializableException DIAGNOSTICS:\r
   - Thrown when an object in the graph lacks 'Serializable' marker.\r
   - 'ex.getMessage()' returns the exact offending class name.\r
   - Solutions:\r
     1. Add 'implements Serializable'.\r
     2. Mark field 'transient'.\r
     3. Implement custom 'writeObject()' and 'readObject()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What does the error message in a 'java.io.NotSerializableException' represent, and how do you fix it?",shortAnswer:"The message of 'NotSerializableException' contains the fully qualified class name of the specific offending object that failed the 'instanceof Serializable' check. To fix it: 1. Add 'implements Serializable' to the offending class (if you own the source code). 2. Mark the field as 'transient' (if it holds runtime resources like DB connections or threads).",explanation:"The most common runtime defect in Java serialization architectures.",hint:"The exception message is the exact class name that lacks 'implements Serializable'; mark field transient or implement it.",level:"Beginner",codeExample:"private transient Thread worker; // Resolves NotSerializableException"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Serialization Diagnostic"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"NotSerializableException"}),": Root Causes & Troubleshooting"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Debug serialization failures: identifying un-serializable references from exception messages and applying the 3 canonical fixes including the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"transient"})," keyword."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"NotSerializableExceptionTroubleshootingDemo.java",highlightLines:[7,10,14,15,18,19,21,33,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"NotSerializableException FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 005_005 Topic 5: NotSerializableException Forensics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic5_not_serializable_exception_note.txt"})}),e.jsx(r,{note:"When you see NotSerializableException, look at the message! It will print the exact class name (e.g. 'com.app.LiveDatabaseConnection') that broke the chain! Just mark that field 'transient' to fix it! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 6: The 'transient' Keyword: Protecting Passwords, SSNs & Runtime State\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
class BankAccountCredentials implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private final String accountHolder;\r
    private final String accountNumber;\r
\r
    // TRANSIENT FIELDS: Skipped during serialization; restored to default value (null / 0) upon deserialization:\r
    private final transient String secretPin;\r
    private final transient double cachedSessionBalance;\r
\r
    public BankAccountCredentials(String holder, String accNum, String pin, double balance) {\r
        this.accountHolder = holder;\r
        this.accountNumber = accNum;\r
        this.secretPin = pin;\r
        this.cachedSessionBalance = balance;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "BankAccount[Holder=" + accountHolder + ", Acc=" + accountNumber +\r
                ", PIN=" + secretPin + ", SessionBalance=" + cachedSessionBalance + "]";\r
    }\r
}\r
\r
public class TransientKeywordProtectionDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE 'transient' KEYWORD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BankAccountCredentials account = new BankAccountCredentials(\r
                "Tuhina Das", "ACCOTAX_BKP_8899", "SECRET_PIN_7721", 75000.00\r
        );\r
\r
        System.out.println(">>> 1. Original Live Object State (Prior to Serialization):");\r
        System.out.println("  " + account);\r
\r
        // Serialize:\r
        ByteArrayOutputStream byteSink = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteSink)) {\r
            oos.writeObject(account);\r
        }\r
\r
        // Deserialize:\r
        BankAccountCredentials restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(byteSink.toByteArray()))) {\r
            restored = (BankAccountCredentials) ois.readObject();\r
        }\r
\r
        System.out.println("\\n>>> 2. Restored Object State (After Deserialization):");\r
        System.out.println("  " + restored);\r
        System.out.println("  Notice that 'secretPin' became 'null' and 'cachedSessionBalance' became '0.0'!");\r
\r
        System.out.println("\\n>>> 3 USE CASES FOR THE 'transient' KEYWORD:");\r
        System.out.println("  1. Security: Preventing sensitive credentials (passwords, PINs, tokens) from being written to disk/wire.");\r
        System.out.println("  2. Performance: Skipping transient computational caches or intermediate calculation buffers.");\r
        System.out.println("  3. System Resources: Skipping non-serializable OS resources (Sockets, FileStreams, Threads, DB connections).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 6: The transient Keyword\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE TRANSIENT MODIFIER:\r
   - 'private transient String password;'.\r
   - Instructs ObjectOutputStream to skip this field entirely.\r
   - Upon deserialization, field becomes default (null / 0 / false).\r
   - Used for passwords, temporary caches, and non-serializable OS handles.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What value does a 'transient' field receive when an object is reconstructed during deserialization?",shortAnswer:"When an object is deserialized, any field marked with the 'transient' modifier is skipped during stream reading and is initialized to its Java language default value: 'null' for Object references, '0' for numeric primitives (int, double, long, etc.), and 'false' for booleans.",explanation:"The constructor is bypassed, so field initializers in the class definition do not execute.",hint:"Transient fields receive Java default values: null for objects, 0 for numbers, false for booleans.",level:"Beginner",codeExample:"private transient String password; // Restored as null upon deserialization"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Data Security"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"transient"})," Keyword: Protecting Passwords, PINs & Runtime State"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce application security: applying the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"transient"})," modifier to prevent sensitive credentials and computational caches from leaking into persistent streams."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TransientKeywordProtectionDemo.java",highlightLines:[7,10,18,19,20,21,46,47,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transient Keyword FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 005_005 Topic 6: The transient Keyword",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic6_transient_keyword_note.txt"})}),e.jsx(r,{note:"Always mark sensitive fields like passwords, credit card CVVs, and database connection pools as 'transient'! When the object is deserialized, those fields will safely reset to null/0! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 7: Static Variables and Serialization: Class State vs Instance State\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
class AcademicInstitution implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    // STATIC FIELD: Belongs to the Class in Metaspace, NOT individual heap instances!\r
    public static String centralHubBranch = "Barrackpore Hub 2026";\r
\r
    // INSTANCE FIELD: Serialized normally\r
    private final String studentName;\r
\r
    public AcademicInstitution(String name) {\r
        this.studentName = name;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "Student=" + studentName + " | CentralBranch=" + centralHubBranch;\r
    }\r
}\r
\r
public class StaticVariablesSerializationBehaviorDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: STATIC VARIABLES & SERIALIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicInstitution original = new AcademicInstitution("Abhronila Das");\r
        System.out.println(">>> 1. Original Instance State:");\r
        System.out.println("  " + original);\r
\r
        // Serialize instance:\r
        ByteArrayOutputStream byteSink = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteSink)) {\r
            oos.writeObject(original);\r
        }\r
\r
        // MODIFY STATIC VARIABLE IN MEMORY PRIOR TO DESERIALIZATION:\r
        System.out.println("\\n>>> 2. Mutating static 'centralHubBranch' variable in current JVM...");\r
        AcademicInstitution.centralHubBranch = "Naihati Advanced Center (MODIFIED!)";\r
\r
        // Deserialize:\r
        AcademicInstitution restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(byteSink.toByteArray()))) {\r
            restored = (AcademicInstitution) ois.readObject();\r
        }\r
\r
        System.out.println("\\n>>> 3. Restored Instance State:");\r
        System.out.println("  " + restored);\r
        System.out.println("  [OBSERVATION] Notice that 'centralHubBranch' reflects the NEW static value, NOT the old one!");\r
\r
        System.out.println("\\n>>> WHY STATIC VARIABLES ARE NEVER SERIALIZED:");\r
        System.out.println("  1. 'Object Serialization' serializes the state of an OBJECT INSTANCE on the heap.");\r
        System.out.println("  2. Static variables belong to the Class template in Metaspace/Classloader, not instances.");\r
        System.out.println("  3. When an object is deserialized, static fields reflect whatever value the current JVM currently holds.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 7: Static Variables & Serialization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC FIELD BEHAVIOR:\r
   - 'static' variables are NEVER written to the serialized byte stream.\r
   - Deserialized objects read whatever static value the receiving JVM currently holds.\r
   - 'transient' is for instance fields; 'static' is automatically non-serialized.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why are 'static' variables NOT saved or transferred during Java Object Serialization?",shortAnswer:"Serialization preserves the state of individual object instances on the heap. 'static' variables belong to the Class definition loaded into Metaspace/Method Area, shared by all instances. When an object is deserialized, static fields simply reflect whatever value the receiving JVM's loaded class currently possesses.",explanation:"Static variables are class-level state, not instance-level state.",hint:"Static fields belong to the Class in Metaspace, not individual heap object instances.",level:"Intermediate",codeExample:'public static String appVersion = "1.0"; // NOT saved during oos.writeObject(obj)'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Static State"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Static Variables and Serialization: Class State vs Instance State"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze JVM memory boundaries: discovering why static variables belong to class Metaspace and are permanently excluded from serialized object streams."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"StaticVariablesSerializationBehaviorDemo.java",highlightLines:[7,10,16,17,44,45,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Variables FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 005_005 Topic 7: Static Variables & Serialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic7_static_variables_serialization_note.txt"})}),e.jsx(r,{note:"Remember: Serialization only captures instance state on the Heap! Static variables live in the Classloader Metaspace, so they are never saved into your .ser file! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 8: The serialVersionUID Field: Versioning Contract & Unique Hash Calculation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ObjectStreamClass;\r
import java.io.Serializable;\r
\r
// Class with EXPLICIT serialVersionUID (Recommended Best Practice):\r
class VersionedTaxReport implements Serializable {\r
    // Explicit Version UID: Declares compatibility contract across versions\r
    private static final long serialVersionUID = 1001L;\r
\r
    private final String reportId;\r
    private final double totalTaxCollected;\r
\r
    public VersionedTaxReport(String id, double tax) {\r
        this.reportId = id;\r
        this.totalTaxCollected = tax;\r
    }\r
}\r
\r
// Class with NO serialVersionUID (JVM auto-generates SHA-1 hash at compile time):\r
class UnversionedClass implements Serializable {\r
    private String name;\r
    private int score;\r
}\r
\r
public class SerialVersionUIDContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: serialVersionUID CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Querying serialVersionUID using ObjectStreamClass:\r
        ObjectStreamClass explicitMeta = ObjectStreamClass.lookup(VersionedTaxReport.class);\r
        ObjectStreamClass autoMeta     = ObjectStreamClass.lookup(UnversionedClass.class);\r
\r
        System.out.println(">>> 1. Comparing Explicit vs Auto-Calculated serialVersionUID:");\r
        System.out.println("  VersionedTaxReport UID (Explicit) : " + explicitMeta.getSerialVersionUID() + "L");\r
        System.out.println("  UnversionedClass UID (Auto SHA-1) : " + autoMeta.getSerialVersionUID() + "L");\r
\r
        System.out.println("\\n>>> WHY YOU MUST ALWAYS EXPLICITLY DECLARE serialVersionUID:");\r
        System.out.println("  1. Compiler Sensitivity: If omitted, the compiler computes a SHA-1 hash based on class structure, fields, methods, and interfaces.");\r
        System.out.println("  2. Incompatibility Risk: Adding a single private helper method changes the SHA-1 hash, making previously saved files unreadable!");\r
        System.out.println("  3. Cross-Compiler Stability: Different Java compilers (Oracle javac vs Eclipse ECJ) can generate different hashes for the same class!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 8: serialVersionUID Field\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. serialVersionUID RULES:\r
   - Must be: 'private static final long serialVersionUID = 1L;'.\r
   - Acts as a versioning fingerprint.\r
   - Prevents auto-hash instability across compiler versions.\r
   - Allows backward-compatible class evolution.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does Effective Java Item 86 mandate: 'Declare an explicit serialVersionUID in every serializable class'?",shortAnswer:"If you omit 'serialVersionUID', the Java compiler automatically computes a 64-bit cryptographic SHA-1 hash based on the class structure, methods, field names, and compiler flags. Even a trivial change (like adding a private helper method or changing a compiler version) alters this auto-generated hash, triggering fatal 'InvalidClassException' crashes when reading previously saved files.",explanation:"Declaring 'private static final long serialVersionUID = 1L;' guarantees backward compatibility.",hint:"Auto-computed hashes change on minor edits or compiler shifts, corrupting previously serialized files.",level:"Intermediate",codeExample:"private static final long serialVersionUID = 1L; // Mandatory best practice"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Versioning Fingerprint"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-purple-400 font-mono",children:"serialVersionUID"})," Field: Versioning Contract & Hash Calculation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply Effective Java Item 86: declaring explicit ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"serialVersionUID"})," constants to prevent compiler SHA-1 hash drift and maintain backward stream compatibility."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"SerialVersionUIDContractDemo.java",highlightLines:[7,10,14,15,23,33,34,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"serialVersionUID FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 005_005 Topic 8: serialVersionUID Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic8_serial_version_uid_note.txt"})}),e.jsx(r,{note:"Always write 'private static final long serialVersionUID = 1L;' in every Serializable class! Without it, adding a simple comment or method can change the hash and make all existing saved files unreadable! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 9: java.io.InvalidClassException: Class Definition Evolution & UID Mismatch\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.InvalidClassException;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
class EvolvingUserProfile implements Serializable {\r
    // Current Version in Source Code:\r
    private static final long serialVersionUID = 200L;\r
\r
    private final String userName;\r
\r
    public EvolvingUserProfile(String name) { this.userName = name; }\r
}\r
\r
public class InvalidClassExceptionEvolutionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: InvalidClassException FORENSICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EvolvingUserProfile profile = new EvolvingUserProfile("Swadeep Paul");\r
\r
        // 1. Serialize object with UID = 200L:\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            oos.writeObject(profile);\r
        } catch (Exception e) { e.printStackTrace(); }\r
\r
        byte[] serializedBytes = byteBuffer.toByteArray();\r
\r
        // 2. Corrupting serialized byte stream's UID bytes (simulating reading bytes from an older UID = 100L):\r
        // In serialized format, serialVersionUID is located at bytes 23-30:\r
        serializedBytes[29] = (byte) 0x64; // Changes 200L to 100L\r
\r
        System.out.println(">>> 1. Attempting to deserialize byte stream with UID Mismatch:");\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(serializedBytes))) {\r
            EvolvingUserProfile restored = (EvolvingUserProfile) ois.readObject();\r
            System.out.println("  Restored: " + restored);\r
        } catch (InvalidClassException ice) {\r
            System.out.println("  [CAUGHT InvalidClassException]");\r
            System.out.println("  Class Name       : " + ice.classname);\r
            System.out.println("  Diagnostic Message: " + ice.getMessage());\r
        } catch (Exception e) {\r
            System.out.println("  [ERROR] " + e);\r
        }\r
\r
        System.out.println("\\n>>> HOW TO EVOLVE CLASSES SAFELY WITHOUT BREAKING UID:");\r
        System.out.println("  1. Compatible Changes: Adding new fields (they receive default null/0 values in old streams).");\r
        System.out.println("  2. Incompatible Changes: Deleting fields, changing inheritance hierarchies, or modifying field types.");\r
        System.out.println("  3. Keep 'serialVersionUID' constant if changes are backward-compatible!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 9: InvalidClassException Diagnostics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. InvalidClassException DIAGNOSTICS:\r
   - Thrown when stream UID != class UID.\r
   - Message displays: 'local class incompatible: stream classdesc serialVersionUID = X, local class serialVersionUID = Y'.\r
   - Compatible evolution: Keep UID identical when adding new fields.\r
   - Incompatible evolution: Increment UID when removing fields or altering types.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"When does the JVM throw a 'java.io.InvalidClassException' during deserialization?",shortAnswer:"The JVM throws 'InvalidClassException' when: 1. The 'serialVersionUID' recorded in the serialized byte stream does not match the 'serialVersionUID' of the class loaded in the local JVM. 2. The class definition contains unknown data types. 3. The class does not have an accessible no-arg constructor in its first non-serializable superclass.",explanation:"Protects applications from reading incompatible data layouts into memory.",hint:"Thrown when the stream UID does not match the loaded class UID or incompatible class changes occur.",level:"Intermediate",codeExample:'catch (InvalidClassException ice) { log.error("UID mismatch: " + ice.getMessage()); }'}];function O(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Version Mismatch"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"InvalidClassException"}),": Class Definition Evolution & UID Mismatches"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master schema versioning forensics: analyzing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"InvalidClassException"})," diagnostics and safely evolving class definitions across release cycles."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"InvalidClassExceptionEvolutionDemo.java",highlightLines:[7,10,15,16,37,38,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"InvalidClassException FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:j,title:"Module 005_005 Topic 9: InvalidClassException Diagnostics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic9_invalid_class_exception_note.txt"})}),e.jsx(r,{note:"If you change your Java class and bump the serialVersionUID from 1L to 2L, all files saved with version 1L will throw InvalidClassException! Keep UID unchanged if your edits are backward-compatible! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));export{C as T,N as a,w as b,D as c,k as d};
