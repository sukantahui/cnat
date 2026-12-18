import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 10: Customizing Serialization: private writeObject() & readObject() Protocols\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.IOException;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
import java.util.Base64;\r
\r
class EncryptedCredentials implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private String username;\r
    // Transient field with custom encrypted serialization protocol:\r
    private transient String rawPassword;\r
\r
    public EncryptedCredentials(String user, String pass) {\r
        this.username = user;\r
        this.rawPassword = pass;\r
    }\r
\r
    // 1. CUSTOM writeObject PROTOCOL (Must be private void!):\r
    private void writeObject(ObjectOutputStream oos) throws IOException {\r
        oos.defaultWriteObject(); // Serializes non-transient fields (username) automatically!\r
\r
        // Custom encryption transformation for transient password:\r
        String obfuscated = Base64.getEncoder().encodeToString(rawPassword.getBytes());\r
        oos.writeUTF(obfuscated); // Writes encrypted password manually\r
        System.out.println("  [CUSTOM writeObject] Encrypted and wrote transient password.");\r
    }\r
\r
    // 2. CUSTOM readObject PROTOCOL (Must be private void!):\r
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {\r
        ois.defaultReadObject(); // Rehydrates non-transient fields automatically!\r
\r
        // Custom decryption transformation:\r
        String obfuscated = ois.readUTF();\r
        this.rawPassword = new String(Base64.getDecoder().decode(obfuscated));\r
        System.out.println("  [CUSTOM readObject] Decrypted and restored transient password.");\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "EncryptedCredentials[user=" + username + ", password=" + rawPassword + "]";\r
    }\r
}\r
\r
public class CustomWriteObjectReadObjectProtocolDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: CUSTOM writeObject & readObject - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EncryptedCredentials creds = new EncryptedCredentials("Swadeep Paul", "SecretPass2026");\r
        System.out.println(">>> 1. Original Credentials: " + creds);\r
\r
        // Serialize:\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            oos.writeObject(creds);\r
        }\r
\r
        // Deserialize:\r
        EncryptedCredentials restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(byteBuffer.toByteArray()))) {\r
            restored = (EncryptedCredentials) ois.readObject();\r
        }\r
\r
        System.out.println("\\n>>> 2. Restored Credentials: " + restored);\r
\r
        System.out.println("\\n>>> 3 RULES OF CUSTOM writeObject/readObject:");\r
        System.out.println("  1. Visibility MUST be 'private' (invoked by JVM reflection).");\r
        System.out.println("  2. Always call 'defaultWriteObject()' / 'defaultReadObject()' first.");\r
        System.out.println("  3. Used for encrypting sensitive fields and recalculating transient caches on load.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 10: Custom writeObject & readObject\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CUSTOM SERIALIZATION PROTOCOL:\r
   - 'private void writeObject(ObjectOutputStream oos) throws IOException'.\r
   - 'private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException'.\r
   - Always call 'oos.defaultWriteObject()' and 'ois.defaultReadObject()'.\r
   - Allows custom encryption, transient field reconstruction, and backward compatibility.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why must the custom 'writeObject(ObjectOutputStream oos)' and 'readObject(ObjectInputStream ois)' methods be declared as 'private'?",shortAnswer:"The 'writeObject' and 'readObject' methods are invoked exclusively by the JVM serialization engine via internal reflection. Declaring them as 'private' ensures they cannot be called by external client code and prevents subclasses from accidentally overriding or corrupting the specific class's serialization logic.",explanation:"Standard contract specified in the Java Object Serialization Specification.",hint:"Must be private so only the JVM can invoke them via reflection and subclasses cannot override them.",level:"Intermediate",codeExample:"private void writeObject(ObjectOutputStream oos) throws IOException { oos.defaultWriteObject(); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Custom Serialization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Customizing Serialization: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"private writeObject()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"readObject()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Customize binary wire protocols: implementing private serialization hooks to encrypt sensitive transient payloads and re-initialize computational caches."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"CustomWriteObjectReadObjectProtocolDemo.java",highlightLines:[7,10,24,25,27,28,33,34,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Custom Serialization FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 005_005 Topic 10: Custom writeObject & readObject",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic10_custom_serialization_note.txt"})}),e.jsx(a,{note:"Custom writeObject and readObject methods give you full power over your data! You can compress large strings, encrypt passwords with Base64/AES, and rebuild hash tables automatically on load! — Sukanta Hui"})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 11: java.io.Externalizable: Manual Total Control via writeExternal() & readExternal()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.Externalizable;\r
import java.io.IOException;\r
import java.io.ObjectInput;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutput;\r
import java.io.ObjectOutputStream;\r
\r
// Externalizable Entity (Gives programmer 100% manual control over every byte):\r
class FastStudentSummary implements Externalizable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private String name;\r
    private int score;\r
\r
    // MANDATORY REQUIREMENT: Externalizable classes MUST have a public no-arg constructor!\r
    public FastStudentSummary() {\r
        System.out.println("  [NO-ARG CONSTRUCTOR] Invoked during Externalizable deserialization!");\r
    }\r
\r
    public FastStudentSummary(String name, int score) {\r
        this.name = name;\r
        this.score = score;\r
    }\r
\r
    // Manual serialization:\r
    @Override\r
    public void writeExternal(ObjectOutput out) throws IOException {\r
        out.writeUTF(name);\r
        out.writeInt(score);\r
        System.out.println("  [writeExternal] Manually wrote name and score.");\r
    }\r
\r
    // Manual deserialization:\r
    @Override\r
    public void readExternal(ObjectInput in) throws IOException, ClassNotFoundException {\r
        this.name = in.readUTF();\r
        this.score = in.readInt();\r
        System.out.println("  [readExternal] Manually read name and score.");\r
    }\r
\r
    @Override\r
    public String toString() { return "FastStudentSummary[name=" + name + ", score=" + score + "]"; }\r
}\r
\r
public class ExternalizableManualControlDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: java.io.Externalizable MANUAL CONTROL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FastStudentSummary summary = new FastStudentSummary("Tuhina Das", 98);\r
\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            oos.writeObject(summary);\r
        }\r
\r
        System.out.println("\\n>>> Deserializing Externalizable Object:");\r
        FastStudentSummary restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(byteBuffer.toByteArray()))) {\r
            restored = (FastStudentSummary) ois.readObject();\r
        }\r
\r
        System.out.println("  Restored: " + restored);\r
\r
        System.out.println("\\n>>> COMPARISON: Serializable vs Externalizable:");\r
        System.out.println("  - Serializable : Automatic JVM reflection (slower, no constructor called, transient keyword honored).");\r
        System.out.println("  - Externalizable: Manual programmer code (faster, public no-arg constructor MANDATORY, ignores transient).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 11: Externalizable Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXTERNALIZABLE VS SERIALIZABLE:\r
   - 'Externalizable' extends 'Serializable'.\r
   - 2 methods: 'writeExternal(out)' & 'readExternal(in)'.\r
   - Mandatory: 'public MyClass()' no-arg constructor.\r
   - Ignores 'transient' keyword (programmer has total manual control).\r
   - Higher performance, zero reflection overhead.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is the mandatory constructor requirement for classes implementing 'java.io.Externalizable' in Java?",shortAnswer:"Classes implementing 'Externalizable' MUST declare a 'public' no-argument constructor. During deserialization, the JVM first invokes the public no-arg constructor to create a fresh object instance on the heap, and then immediately invokes 'readExternal(in)' to populate the object's fields manually.",explanation:"If the public no-arg constructor is missing, deserialization fails with InvalidClassException.",hint:"Must provide a public no-arg constructor, which is called during readObject() before readExternal().",level:"Intermediate",codeExample:"public class MyClass implements Externalizable { public MyClass() {} // Mandatory! }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Manual Serialization"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-purple-400 font-mono",children:"java.io.Externalizable"})," Interface: Manual Total Control"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Take total control over binary serialization: implementing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"writeExternal()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"readExternal()"})," and fulfilling the public no-arg constructor mandate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ExternalizableManualControlDemo.java",highlightLines:[7,10,15,16,22,23,31,32,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Externalizable FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 005_005 Topic 11: Externalizable Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic11_externalizable_interface_note.txt"})}),e.jsx(a,{note:"If performance is critical and you don't want Java reflection slowing you down, use Externalizable! You decide exactly which bytes get written and read, giving you 5x faster speeds! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 12: Deserialization Security Vulnerabilities (OWASP Top 10) & Modern ObjectInputFilter (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.InvalidClassException;\r
import java.io.ObjectInputFilter;\r
import java.io.ObjectInputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
class SecureStudentBadge implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String studentId = "STU_BKP_101";\r
}\r
\r
class MaliciousPayloadObject implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String exploitCommand = "rm -rf /";\r
}\r
\r
public class DeserializationSecurityFilterCapstoneDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: DESERIALIZATION SECURITY & ObjectInputFilter - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. OWASP TOP 10 SECURITY WARNING (CWE-502: Insecure Deserialization):");\r
        System.out.println("  - Deserializing untrusted byte streams from the network is one of the most dangerous vulnerabilities in Java history.");\r
        System.out.println("  - Attackers craft gadget chains (e.g. Apache Commons Collections) that trigger Remote Code Execution (RCE) during readObject()!");\r
\r
        // Java 9+ Defense: ObjectInputFilter:\r
        System.out.println("\\n>>> 2. Java 9+ Defense: Configuring ObjectInputFilter (Allowlist Pattern):");\r
\r
        // Create serialized malicious payload:\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            oos.writeObject(new MaliciousPayloadObject());\r
        }\r
        byte[] payloadBytes = byteBuffer.toByteArray();\r
\r
        // Safe Deserialization with strict Allowlist Filter:\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(payloadBytes))) {\r
            // STRICT ALLOWLIST: Only allow SecureStudentBadge; reject everything else!\r
            ObjectInputFilter filter = ObjectInputFilter.Config.createFilter(\r
                    "com.coderaccotax.javatutorial.serialization.SecureStudentBadge;!*"\r
            );\r
            ois.setObjectInputFilter(filter);\r
\r
            System.out.println("  [FILTER APPLIED] Allowlist: SecureStudentBadge ONLY. Rejecting all other classes.");\r
            ois.readObject(); // Blocked by filter!\r
        } catch (InvalidClassException e) {\r
            System.out.println("  [SECURITY DEFENSE ACTIVATED] Filter REJECTED untrusted class: " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 005_005 OBJECT SERIALIZATION & TRANSIENT 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 12: Serialization Security Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 005_005 SUMMARY:\r
   - Serialization converts object graphs into byte streams (0xACED header).\r
   - Deserialization reconstructs objects without running constructors.\r
   - 'Serializable' marker interface opt-in.\r
   - 'transient' fields are skipped (default null/0 on load).\r
   - 'static' fields belong to Metaspace and are never serialized.\r
   - Always declare 'private static final long serialVersionUID = 1L;'.\r
   - InvalidClassException occurs on UID mismatch.\r
   - Custom writeObject/readObject for encryption.\r
   - Externalizable for total manual control.\r
   - Always use ObjectInputFilter on untrusted network streams!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why is deserializing untrusted data considered one of the most critical security vulnerabilities (CWE-502 / OWASP Top 10), and how does 'ObjectInputFilter' resolve it?",shortAnswer:"Untrusted serialized data can contain malicious 'Gadget Chains' (nested classes whose readObject methods execute arbitrary operating system commands, leading to Remote Code Execution). Java 9 introduced 'ObjectInputFilter', allowing developers to enforce strict allowlists of permissible classes, maximum stream depths, and array sizes before any class bytecode is instantiated.",explanation:"Effective Java Item 85: Prefer alternatives to Java serialization (JSON, Protocol Buffers).",hint:"Untrusted bytes can trigger Remote Code Execution via gadget chains; ObjectInputFilter enforces class allowlists.",level:"Advanced",codeExample:'ois.setObjectInputFilter(ObjectInputFilter.Config.createFilter("com.app.Model;!*"));'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Security Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Deserialization Security Vulnerabilities (OWASP Top 10) & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ObjectInputFilter"})," (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Harden enterprise applications against Remote Code Execution: applying Java 9+ ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ObjectInputFilter"})," allowlists to block untrusted gadget chain attacks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"DeserializationSecurityFilterCapstoneDemo.java",highlightLines:[7,10,13,14,18,19,41,42,43,44,47]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Security FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 005_005 Topic 12: Serialization Security Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic12_serialization_security_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 005_005! You have mastered Object Serialization, Deserialization, transient modifiers, serialVersionUID versioning, Externalizable protocols, and OWASP ObjectInputFilter defense! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));export{h as T,g as a,f as b};
