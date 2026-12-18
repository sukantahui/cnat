import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 0: What is Serialization: Converting In-Memory Object Graphs into Byte Streams\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.ByteArrayOutputStream;\r
import java.io.ObjectOutputStream;\r
import java.io.Serializable;\r
\r
// 1. Serializable Entity:\r
class StudentTrainee implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private final String name;\r
    private final String academicHub;\r
    private final double gpa;\r
\r
    public StudentTrainee(String name, String hub, double gpa) {\r
        this.name = name;\r
        this.academicHub = hub;\r
        this.gpa = gpa;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "StudentTrainee{name='" + name + "', hub='" + academicHub + "', gpa=" + gpa + "}";\r
    }\r
}\r
\r
public class SerializationFundamentalsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS OBJECT SERIALIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentTrainee student = new StudentTrainee("Swadeep Paul", "Barrackpore", 9.85);\r
\r
        System.out.println(">>> 1. Live In-Memory Java Object:");\r
        System.out.println("  " + student);\r
\r
        // 2. Serializing Object Graph into Raw Byte Stream:\r
        ByteArrayOutputStream byteSink = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteSink)) {\r
            oos.writeObject(student); // FLATTENS object graph into Java binary wire format!\r
            oos.flush();\r
        }\r
\r
        byte[] serializedBytes = byteSink.toByteArray();\r
        System.out.println("\\n>>> 2. Serialized Binary Byte Stream Representation:");\r
        System.out.println("  Total Serialized Wire Size : " + serializedBytes.length + " bytes");\r
        System.out.print("  Magic Header (First 4 bytes): ");\r
        System.out.printf("0x%02X 0x%02X 0x%02X 0x%02X%n",\r
                serializedBytes[0], serializedBytes[1], serializedBytes[2], serializedBytes[3]);\r
        System.out.println("  (0xAC 0xED = STREAM_MAGIC; 0x00 0x05 = STREAM_VERSION 5)");\r
\r
        System.out.println("\\n>>> WHY SERIALIZATION IS ESSENTIAL:");\r
        System.out.println("  1. Persistence: Saving live object state to disk across application restarts.");\r
        System.out.println("  2. Remote Communication: Sending objects across networks (RMI, HTTP, Message Queues).");\r
        System.out.println("  3. Deep Cloning: Creating exact in-memory clones of complex object graphs.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 0: What is Serialization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SERIALIZATION ESSENTIALS:\r
   - Converts in-memory heap object → binary byte stream.\r
   - Stream magic header: '0xAC 0xED' (STREAM_MAGIC).\r
   - Used for disk persistence, HTTP/RMI transport, and deep cloning.\r
   - Class must implement 'java.io.Serializable'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is 'Object Serialization' in Java and what are the standard 2-byte magic numbers that start every Java serialized byte stream?",shortAnswer:"Object Serialization is the process of converting the in-memory state of a live Java object graph (including all its fields and nested references) into an ordered sequence of binary bytes for disk persistence or network transmission. Every Java serialized stream begins with the 2-byte magic header 0xACED ('STREAM_MAGIC') followed by version 0x0005 ('STREAM_VERSION').",explanation:"Allows serialized objects to be reconstructed in a completely different JVM instance.",hint:"Converts object graph to bytes; starts with 0xACED magic header bytes.",level:"Beginner",codeExample:"oos.writeObject(myObject); // Serializes object graph into byte stream"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Object Serialization"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What is Serialization: Converting In-Memory Object Graphs into Byte Streams"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover object serialization fundamentals: converting live heap object graphs into binary wire streams, inspecting the 0xACED magic header, and understanding enterprise persistence."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"SerializationFundamentalsDemo.java",highlightLines:[7,10,11,14,15,34,35,36,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Serialization FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 005_005 Topic 0: What is Serialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic0_what_is_serialization_note.txt"})}),e.jsx(a,{note:"Serialization is like freeze-drying a living plant! You convert the complex in-memory object into a dry packet of bytes, send it over the wire, and then rehydrate it in another JVM with Deserialization! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 1: What is Deserialization: Reconstructing Live Java Objects from Byte Streams\r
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
class CourseEnrollment implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private final String courseName;\r
    private final int totalHours;\r
\r
    public CourseEnrollment(String name, int hours) {\r
        this.courseName = name;\r
        this.totalHours = hours;\r
        System.out.println("  [CONSTRUCTOR CALLED] Initializing CourseEnrollment instance in memory.");\r
    }\r
\r
    public String getCourseName() { return courseName; }\r
    public int getTotalHours() { return totalHours; }\r
\r
    @Override\r
    public String toString() {\r
        return "CourseEnrollment{course='" + courseName + "', hours=" + totalHours + "}";\r
    }\r
}\r
\r
public class DeserializationReconstructionDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: WHAT IS OBJECT DESERIALIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating and Serializing Original Instance:");\r
        CourseEnrollment original = new CourseEnrollment("Java Core & Spring Microservices", 120);\r
\r
        ByteArrayOutputStream byteSink = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteSink)) {\r
            oos.writeObject(original);\r
        }\r
        byte[] serializedData = byteSink.toByteArray();\r
\r
        System.out.println("\\n>>> 2. Deserializing Object from Raw Bytes (ObjectInputStream):");\r
        CourseEnrollment restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(serializedData))) {\r
            // DESERIALIZATION MAGIC: Notice that NO CONSTRUCTOR is called during readObject()!\r
            restored = (CourseEnrollment) ois.readObject();\r
        }\r
\r
        System.out.println("  Restored Object State : " + restored);\r
        System.out.println("  Is Same Reference?    : " + (original == restored) + " (Completely independent heap clone!)");\r
        System.out.println("  Are Fields Identical? : " + (original.getCourseName().equals(restored.getCourseName()) && original.getTotalHours() == restored.getTotalHours()));\r
\r
        System.out.println("\\n>>> CRITICAL DESERIALIZATION FACT:");\r
        System.out.println("  The target class constructor is NEVER invoked during deserialization for Serializable classes!");\r
        System.out.println("  The JVM allocates uninitialized heap memory and directly injects field values via reflection/bytecode!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 1: What is Deserialization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DESERIALIZATION RECONSTRUCTION:\r
   - 'ObjectInputStream.readObject()' rehydrates live object.\r
   - Constructor of Serializable class is NEVER called.\r
   - JVM directly populates fields from stream byte offsets.\r
   - Restored instance is a new, independent heap clone (== returns false).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Is the constructor of a 'Serializable' class invoked when that object is being deserialized via 'ObjectInputStream.readObject()'?",shortAnswer:"NO. When a class implements 'Serializable', the JVM completely BYPASSES all constructors of that class during deserialization. The JVM allocates raw uninitialized heap memory via internal reflection mechanisms and restores the field values directly from the byte stream. Only the no-arg constructor of the first non-serializable superclass is invoked.",explanation:"Effective Java Item 85: Constructors are bypassed, making deserialization an alternative invisible constructor.",hint:"Constructors of Serializable classes are NEVER called during deserialization.",level:"Intermediate",codeExample:"CourseEnrollment obj = (CourseEnrollment) ois.readObject(); // Constructor NOT called!"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Object Rehydration"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What is Deserialization: Reconstructing Live Java Objects from Byte Streams"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand object rehydration mechanics: reading serialized bytes with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"readObject()"})," and discovering why constructors are never invoked during deserialization."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"DeserializationReconstructionDemo.java",highlightLines:[7,10,11,18,19,41,42,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Deserialization FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 005_005 Topic 1: What is Deserialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic1_what_is_deserialization_note.txt"})}),e.jsx(a,{note:"A huge interview question: 'Does deserialization call the constructor?' The answer is NO! The JVM directly allocates memory and fills in the fields without running your constructor logic! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 2: The java.io.Serializable Marker Interface: Contract & JVM Verification\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.serialization;\r
\r
import java.io.Serializable;\r
import java.lang.reflect.Method;\r
\r
public class SerializableMarkerInterfaceContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: java.io.Serializable MARKER INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Class<?> serializableClass = Serializable.class;\r
        Method[] declaredMethods = serializableClass.getDeclaredMethods();\r
\r
        System.out.println(">>> 1. Inspecting Serializable Interface Source:");\r
        System.out.println("  Interface Name        : " + serializableClass.getName());\r
        System.out.println("  Is Interface?         : " + serializableClass.isInterface());\r
        System.out.println("  Declared Method Count : " + declaredMethods.length + " methods! (Pure Marker Interface!)");\r
\r
        System.out.println("\\n>>> 2. WHAT IS A MARKER INTERFACE?");\r
        System.out.println("  - A Marker Interface (Tagging Interface) contains ZERO method declarations.");\r
        System.out.println("  - It acts as a compile-time permission flag / opt-in signal to the JVM.");\r
        System.out.println("  - When ObjectOutputStream encounters an object, it checks: 'if (obj instanceof Serializable)'.");\r
        System.out.println("  - If false, it immediately throws 'java.io.NotSerializableException'!");\r
\r
        System.out.println("\\n>>> WHY OPT-IN IS REQUIRED:");\r
        System.out.println("  - Serializing arbitrarily can leak private passwords, open file handles, database connections, and threads.");\r
        System.out.println("  - The developer MUST explicitly opt in by adding 'implements Serializable'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 2: Serializable Marker Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MARKER INTERFACE RULES:\r
   - 'java.io.Serializable' has 0 methods and 0 fields.\r
   - Opt-in signal: tells JVM 'this class is safe for serialization'.\r
   - Checked at runtime: 'if (!(obj instanceof Serializable)) throw new NotSerializableException()'.\r
   - Subclasses automatically inherit Serializable status.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is a 'Marker Interface' in Java, and why is 'java.io.Serializable' designed as one?",shortAnswer:"A 'Marker Interface' (or Tagging Interface) is an interface that contains zero methods or constants (e.g. Serializable, Cloneable, Remote). 'Serializable' serves as an explicit opt-in signal to the JVM runtime that instances of this class are safe to be flattened into binary streams. If an object lacking this marker is passed to writeObject(), the JVM throws 'NotSerializableException'.",explanation:"Prevents accidental serialization of sensitive or stateful runtime components (Threads, Sockets).",hint:"An interface with 0 methods acting as an opt-in metadata flag checked via 'instanceof Serializable'.",level:"Beginner",codeExample:"public interface Serializable { /* empty marker */ }"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Marker Interface"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.io.Serializable"})," Marker Interface: Contract & Opt-In Signals"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the marker interface design pattern: discovering why Serializable contains zero methods and how the JVM uses runtime type checks to permit stream serialization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"SerializableMarkerInterfaceContractDemo.java",highlightLines:[7,10,16,17,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Marker Interface FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 005_005 Topic 2: Serializable Marker Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic2_serializable_marker_note.txt"})}),e.jsx(a,{note:"Marker interfaces like Serializable or Cloneable don't force you to implement any methods. They are simply official 'permission tags' telling Java that you authorized this class for serialization! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 3: ObjectOutputStream & ObjectInputStream: writeObject() and readObject() Lifecycle\r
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
import java.util.ArrayList;\r
import java.util.List;\r
\r
class BatchLedger implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
\r
    private final String branchCode;\r
    private final List<String> enrolledStudents = new ArrayList<>();\r
\r
    public BatchLedger(String branch) {\r
        this.branchCode = branch;\r
    }\r
\r
    public void addStudent(String name) { enrolledStudents.add(name); }\r
\r
    @Override\r
    public String toString() {\r
        return "BatchLedger[Branch=" + branchCode + ", Students=" + enrolledStudents + "]";\r
    }\r
}\r
\r
public class ObjectStreamReadWriteLifecycleDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: ObjectOutputStream & ObjectInputStream - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BatchLedger bkpLedger = new BatchLedger("BKP_NORTH_24_PGS");\r
        bkpLedger.addStudent("Swadeep Paul");\r
        bkpLedger.addStudent("Tuhina Das");\r
        bkpLedger.addStudent("Abhronila Das");\r
\r
        // 1. Serialization with ObjectOutputStream:\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            // Writing primitive metadata along with object graph:\r
            oos.writeInt(2026); // Writes 4-byte primitive int\r
            oos.writeUTF("ACCOTAX_SECRET_SALT_BKP"); // Writes UTF string\r
            oos.writeObject(bkpLedger); // Writes complete serialized object graph\r
            oos.flush();\r
        }\r
\r
        byte[] payload = byteBuffer.toByteArray();\r
        System.out.println(">>> 1. Serialized Stream Created: " + payload.length + " bytes.");\r
\r
        // 2. Deserialization with ObjectInputStream (MUST READ IN EXACT SAME ORDER!):\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(payload))) {\r
            int year = ois.readInt();\r
            String salt = ois.readUTF();\r
            BatchLedger restored = (BatchLedger) ois.readObject();\r
\r
            System.out.println("\\n>>> 2. Deserialized Stream Reconstructed:");\r
            System.out.println("  Year       : " + year);\r
            System.out.println("  Salt       : " + salt);\r
            System.out.println("  Restored   : " + restored);\r
        }\r
\r
        System.out.println("\\n>>> CRITICAL ORDERING RULE:");\r
        System.out.println("  Data in ObjectInputStream MUST be read in the EXACT same sequence it was written to ObjectOutputStream!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 3: ObjectOutputStream & ObjectInputStream\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OBJECT STREAM LIFECYCLE:\r
   - 'ObjectOutputStream.writeObject(obj)' flattens object graph.\r
   - 'ObjectInputStream.readObject()' rehydrates live object (requires cast).\r
   - Supports mixed primitives: 'writeInt()', 'writeUTF()', 'writeDouble()'.\r
   - Mandatory: read in the EXACT same sequence written.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What happens if primitives and objects are read from 'ObjectInputStream' in a different order than they were written to 'ObjectOutputStream'?",shortAnswer:"The deserialization process fails immediately, throwing 'java.io.StreamCorruptedException', 'java.io.OptionalDataException', or 'java.lang.ClassCastException'. The binary stream is sequential; attempting to read an Object when the stream cursor is positioned over a primitive int will corrupt stream pointer deserialization.",explanation:"Strict FIFO sequence must be preserved when reading mixed primitive/object streams.",hint:"Throws StreamCorruptedException or ClassCastException; items must be read in exact FIFO order.",level:"Intermediate",codeExample:"oos.writeInt(1); oos.writeObject(obj); → ois.readInt(); (MyObj) ois.readObject();"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream Streams"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ObjectOutputStream"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ObjectInputStream"}),": ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"writeObject()"})," & ",e.jsx("code",{className:"text-sky-300 font-mono",children:"readObject()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master object stream pipelines: writing mixed primitives and object graphs, casting deserialized instances, and maintaining strict FIFO sequence ordering."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ObjectStreamReadWriteLifecycleDemo.java",highlightLines:[7,10,13,14,38,39,40,41,48,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Object Streams FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 005_005 Topic 3: ObjectOutputStream & InputStream",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic3_object_streams_note.txt"})}),e.jsx(a,{note:"Always read data in the exact same order you wrote it! If you wrote an int, a String, and then an Object, you must call readInt(), readUTF(), and then readObject() in that exact sequence! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 005_005: Object Serialization & The transient Keyword\r
 * Topic 4: Serializing Complex Object Graphs: Deep Traversal & Graph Cycles\r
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
// Nested Reference 1: Must implement Serializable!\r
class AcademicHub implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String hubName;\r
    private final String district;\r
\r
    public AcademicHub(String name, String district) {\r
        this.hubName = name;\r
        this.district = district;\r
    }\r
\r
    @Override\r
    public String toString() { return hubName + " (" + district + ")"; }\r
}\r
\r
// Root Object Graph Node:\r
class EnrolledStudentProfile implements Serializable {\r
    private static final long serialVersionUID = 1L;\r
    private final String studentName;\r
    private final AcademicHub assignedHub; // Nested object reference!\r
\r
    public EnrolledStudentProfile(String name, AcademicHub hub) {\r
        this.studentName = name;\r
        this.assignedHub = hub;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return "Student: " + studentName + " @ Hub: " + assignedHub;\r
    }\r
}\r
\r
public class ComplexObjectGraphSerializationDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: COMPLEX OBJECT GRAPH SERIALIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademicHub bkpHub = new AcademicHub("Barrackpore Central Hub", "North 24 Parganas");\r
        EnrolledStudentProfile student = new EnrolledStudentProfile("Swadeep Paul", bkpHub);\r
\r
        System.out.println(">>> 1. Original Deep Object Graph:");\r
        System.out.println("  " + student);\r
\r
        // Serialize the root object:\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
        try (ObjectOutputStream oos = new ObjectOutputStream(byteBuffer)) {\r
            // JVM automatically traverses and serializes the entire nested object graph!\r
            oos.writeObject(student);\r
        }\r
\r
        // Deserialize:\r
        EnrolledStudentProfile restored;\r
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(byteBuffer.toByteArray()))) {\r
            restored = (EnrolledStudentProfile) ois.readObject();\r
        }\r
\r
        System.out.println("\\n>>> 2. Restored Deep Object Graph:");\r
        System.out.println("  " + restored);\r
\r
        System.out.println("\\n>>> HOW OBJECT GRAPH SERIALIZATION WORKS:");\r
        System.out.println("  1. Deep Traversal: The JVM traverses all referenced fields recursively.");\r
        System.out.println("  2. Circular Reference Detection: The JVM maintains a handle table (back-references) to prevent infinite loops.");\r
        System.out.println("  3. Strict Rule: EVERY class in the object graph MUST implement 'Serializable'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_005: Object Serialization & The transient Keyword\r
Topic 4: Complex Object Graphs\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OBJECT GRAPH RULES:\r
   - Root serialization triggers recursive traversal of all child objects.\r
   - ALL nested referenced classes must implement 'Serializable'.\r
   - Cyclic references handled automatically via JVM handle tables.\r
   - Preserves object sharing and instance identity across deep graphs.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"How does the JVM handle circular references (e.g. Object A references B, and B references A) during object graph serialization?",shortAnswer:"The JVM's ObjectOutputStream maintains an internal 'Handle Table' (registry of previously serialized object memory addresses). When it encounters an object reference that has already been written to the stream, it does NOT re-serialize the object (preventing infinite recursion loops); instead, it writes a compact numeric back-reference handle (e.g. 0x710001).",explanation:"Ensures cyclic graphs are flattened safely and restores identical object identity on deserialization.",hint:"Uses an internal handle table to write compact back-references, preventing infinite recursion.",level:"Intermediate",codeExample:"oos.writeObject(nodeA); // Handles cyclic nodeA.next = nodeB and nodeB.next = nodeA"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Object Graph Traversal"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Serializing Complex Object Graphs: Deep Traversal & Graph Cycles"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master deep graph serialization: flattening nested object hierarchies, managing circular reference handles, and enforcing complete graph serializability."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"ComplexObjectGraphSerializationDemo.java",highlightLines:[7,10,11,23,24,26,45,46,51,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Object Graphs FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:O,title:"Module 005_005 Topic 4: Complex Object Graphs",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_005_topic4_complex_object_graphs_note.txt"})}),e.jsx(a,{note:"If your class contains a reference to another custom class (like Student has Address), BOTH Student and Address must implement Serializable! If even 1 class in the chain forgets it, the whole serialization crashes! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{w as T,E as a,C as b,N as c,k as d};
