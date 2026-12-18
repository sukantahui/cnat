import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 0: What is java.lang.String and Why It is the Most Heavily Used Type\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringFoundationsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS java.lang.String - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. String is an object that wraps an immutable byte/char array:\r
        String instituteName = "Coder & AccoTax Barrackpore";\r
\r
        System.out.println(">>> 1. Basic String Properties:");\r
        System.out.println("  Value              : " + instituteName);\r
        System.out.println("  Length (characters): " + instituteName.length());\r
        System.out.println("  Class Name         : " + instituteName.getClass().getName());\r
        System.out.println("  Interfaces         : Serializable, Comparable<String>, CharSequence");\r
\r
        System.out.println("\\n>>> 2. Compact Strings (Java 9+ JVM Optimization):");\r
        System.out.println("  - Historically stored as 'char[]' (2 bytes per character).");\r
        System.out.println("  - Modern Java stores Strings as 'byte[]' + a 1-byte LATIN1/UTF16 coder flag.");\r
        System.out.println("  - Cuts String heap footprint in half (50% RAM reduction in enterprise apps!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 0: What is java.lang.String\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STRING FUNDAMENTALS:\r
   - Represents immutable character sequences.\r
   - Implements Serializable, Comparable<String>, CharSequence.\r
   - Java 9 Compact Strings: 'byte[] value' + 'byte coder' (Latin-1 or UTF-16).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is 'java.lang.String' under the hood and what major internal optimization was introduced in Java 9?",shortAnswer:"'java.lang.String' is an immutable sequence of characters. In Java 9 (Compact Strings / JEP 254), the internal representation was changed from 'char[]' (16-bit) to 'byte[]' with a 1-byte coder flag (Latin-1 or UTF-16), reducing String memory footprint by up to 50%.",explanation:"Strings are final and immutable objects located in java.lang.",hint:"Immutable character sequence; optimized to byte[] in Java 9 for 50% memory savings.",level:"Beginner",codeExample:'String s = "Barrackpore"; // Stored as byte[] in Java 9+'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Segment 3 Opener"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.String"})," & Why It Dominates Java Memory"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover why ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"java.lang.String"})," accounts for over 30% of enterprise JVM heap memory, and explore modern Java 9 Compact Strings (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"byte[]"})," Latin-1)."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"StringFoundationsOverviewDemo.java",highlightLines:[7,14,17,18,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Foundations FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 003_001 Topic 0: java.lang.String Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic0_string_overview_note.txt"})}),e.jsx(r,{note:"Welcome to Segment 3! In Java, Strings are not primitive types like int or double—they are full-fledged immutable objects with their own specialized memory region in the Heap. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 1: String Creation: String Literal vs Constructor Allocation (new String())\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringLiteralVsConstructorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: LITERAL VS CONSTRUCTOR ALLOCATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. String Literal (Stored directly in String Constant Pool):\r
        String s1 = "Barrackpore";\r
        String s2 = "Barrackpore"; // Reuses s1 reference from SCP!\r
\r
        // 2. String Constructor (Forces a new distinct Heap object outside SCP):\r
        String s3 = new String("Barrackpore");\r
\r
        System.out.println(">>> 1. Comparing Literals with '==' (Reference Identity):");\r
        System.out.println("  s1 == s2 : " + (s1 == s2) + " (Both point to the SAME object in SCP!)");\r
\r
        System.out.println("\\n>>> 2. Comparing Literal vs Constructor with '==':");\r
        System.out.println("  s1 == s3 : " + (s1 == s3) + " (s3 is a separate instance in regular Heap!)");\r
\r
        System.out.println("\\n>>> 3. Comparing Content with 'equals()':");\r
        System.out.println("  s1.equals(s3) : " + s1.equals(s3) + " (Same character values!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 1: Literal vs Constructor Allocation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY ALLOCATION RULES:\r
   - 'String s = "hello";'          → 1 object in SCP (or 0 if already present).\r
   - 'String s = new String("hello");' → 2 objects (1 in SCP + 1 in regular Heap).\r
   - Avoid 'new String("literal")' in production code.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:`What is the fundamental difference between 'String s = "hello";' and 'String s = new String("hello");'?`,shortAnswer:`'String s = "hello";' retrieves or creates the literal in the String Constant Pool (SCP) for shared reuse, whereas 'String s = new String("hello");' explicitly allocates a brand-new object on the general Heap in addition to ensuring the literal exists in the SCP.`,explanation:"String literals leverage the JVM's String Constant Pool to prevent duplicate allocations. When you instantiate with 'new String()', the JVM allocates an independent object in normal Heap memory with its own identity, completely bypassing the memory optimization benefits of pooling.",hint:"Literal points to shared pool memory; constructor forces a separate Heap allocation.",level:"Beginner",codeExample:`String s1 = "hello";             // Uses SCP
String s2 = new String("hello"); // Forces new Heap object
System.out.println(s1 == s2);     // false`},{question:`How many objects are created by 'String s = new String("Java");' if '"Java"' does not exist in the SCP?`,shortAnswer:"Exactly two objects are created: one literal object in the String Constant Pool (SCP), and one new object on the normal Heap referenced by the variable 's'.",explanation:`The literal "Java" inside the parentheses causes the JVM to register the literal in the String Constant Pool during class loading or first execution. The 'new' keyword then instantiates a distinct second object on the Heap that copies the contents.`,hint:"1 in SCP for the literal + 1 on Heap for 'new'.",level:"Beginner",codeExample:`// If "Java" is seen for the first time:
String s = new String("Java"); // 2 objects created`},{question:`How many objects are created by 'String s = new String("Java");' if '"Java"' already exists in the SCP?`,shortAnswer:"Only one object is created: the new instance on the general Heap. The pool literal is simply reused during constructor execution.",explanation:'Because the literal "Java" was already present in the String Constant Pool, the JVM does not create another SCP entry. It merely creates the new instance on the standard Heap via the constructor.',hint:"Only the Heap object is created; the SCP already contains the literal.",level:"Beginner",codeExample:`String s1 = "Java";             // 1 object in SCP
String s2 = new String("Java"); // 1 new object on Heap (SCP reused)`},{question:`Why is 'new String("...")' considered an anti-pattern in Java?`,shortAnswer:"Because it wastes memory by creating redundant Heap objects holding identical text and creates extra garbage collection overhead without any functional benefit.",explanation:"Using 'new String()' defeats Java's built-in string deduplication via the String Constant Pool. In high-throughput applications, millions of duplicate string objects can trigger frequent GC pauses and lead to OutOfMemoryError.",hint:"It causes memory bloat and unnecessary garbage collector pressure.",level:"Beginner",codeExample:`// BAD (Anti-pattern):
String status = new String("ACTIVE");

// GOOD (Idiomatic & Optimized):
String status = "ACTIVE";`},{question:"What JVM bytecode instruction is executed when loading a string literal?",shortAnswer:"The 'ldc' (load constant) bytecode instruction, which pushes a reference to the string literal from the run-time constant pool onto the operand stack.",explanation:"When javac compiles a string literal, it places a CONSTANT_String_info entry in the .class file's constant pool. At runtime, the JVM uses the 'ldc' bytecode instruction to resolve and push that pooled object reference.",hint:"Look for 'ldc' (load constant) in javap disassembly.",level:"Intermediate",codeExample:`// Java Code:
String s = "Barrackpore";

// Bytecode (javap -c):
// 0: ldc #2 // String Barrackpore
// 2: astore_1`},{question:`What sequence of bytecode instructions is generated for 'new String("hello")'?`,shortAnswer:"'new #class java/lang/String', 'dup', 'ldc #constant (hello)', and 'invokespecial #Method java/lang/String.<init>:(Ljava/lang/String;)V'.",explanation:"The JVM first allocates uninitialized memory for the new String object ('new'), duplicates the reference on the stack ('dup'), loads the literal from the constant pool ('ldc'), and invokes the constructor ('invokespecial'). This clearly illustrates the two distinct object references involved.",hint:"new -> dup -> ldc -> invokespecial.",level:"Advanced",codeExample:`// Bytecode trace:
// 0: new           #2  // class java/lang/String
// 3: dup
// 4: ldc           #3  // String hello
// 6: invokespecial #4  // Method java/lang/String."<init>":(Ljava/lang/String;)V
// 9: astore_1`},{question:"What does 's1 == s2' evaluate to when both are defined as string literals with the same value?",shortAnswer:"It evaluates to 'true' because both variables point to the exact same shared object in the String Constant Pool.",explanation:"The equality operator '==' evaluates reference identity (memory addresses). Because the JVM canonicalizes string literals in the SCP, both variables hold identical memory pointers.",hint:"Same literals -> same SCP memory address -> true.",level:"Beginner",codeExample:`String s1 = "Shyamnagar";
String s2 = "Shyamnagar";
System.out.println(s1 == s2); // true`},{question:"What does 's1 == s2' evaluate to when one is a literal and the other is created with 'new String()'?",shortAnswer:"It evaluates to 'false' because '==' checks memory addresses, and 'new String()' creates a distinct object on the Heap with a different address.",explanation:"Even though both strings contain the exact same characters, 's1' holds the memory address of the pooled object in the SCP while 's2' holds the address of the independent heap object. Therefore, reference equality fails.",hint:"'==' compares memory pointers, not string contents.",level:"Beginner",codeExample:`String s1 = "Naihati";
String s2 = new String("Naihati");
System.out.println(s1 == s2); // false`},{question:`Why does 's1.equals(s2)' return true for 'String s1 = "Java"; String s2 = new String("Java");'?`,shortAnswer:"Because the 'equals()' method in String overrides Object.equals() to compare characters sequentially rather than comparing memory addresses.",explanation:"The implementation of String.equals() first checks reference identity (this == obj). If different, it checks length and then iterates over each character/byte. Since both represent 'J', 'a', 'v', 'a', it returns true.",hint:"equals() validates character-by-character value equality.",level:"Beginner",codeExample:`String s1 = "Java";
String s2 = new String("Java");
System.out.println(s1.equals(s2)); // true`},{question:"What does the 'intern()' method do when called on a heap String object?",shortAnswer:"It searches the String Constant Pool for an equivalent string. If found, it returns the pooled reference; otherwise, it registers this string in the pool and returns it.",explanation:"Calling .intern() aligns a heap-allocated string with the JVM's canonical SCP instance. This allows subsequent reference equality comparisons ('==') against string literals to succeed.",hint:"intern() fetches or inserts the canonical pointer in the SCP.",level:"Intermediate",codeExample:`String s1 = new String("Ichapur");
String s2 = s1.intern(); // Reclaims canonical SCP pointer
String s3 = "Ichapur";
System.out.println(s2 == s3); // true`},{question:"Does calling 's.intern()' mutate the calling variable 's'?",shortAnswer:"No. Because Strings are immutable, 's.intern()' cannot alter the caller's reference. You must explicitly reassign: 's = s.intern();'.",explanation:"A common beginner error is calling 's.intern();' without assignment. Since String objects never mutate, the pooled address is returned and discarded unless captured in a variable.",hint:"Must assign the returned reference: s = s.intern();",level:"Intermediate",codeExample:`String s = new String("Kolkata");
s.intern(); // WRONG: return value ignored!
System.out.println(s == "Kolkata"); // false

s = s.intern(); // CORRECT
System.out.println(s == "Kolkata"); // true`},{question:`How does the Java compiler handle string concatenation involving only literals ('"a" + "b"')?`,shortAnswer:`It performs compile-time constant folding, resolving the expression into the single literal '"ab"' at compile time, placing only '"ab"' in the SCP.`,explanation:"Because both operands are constants, javac computes the concatenation during compilation. The compiled bytecode contains only the resulting combined literal without any runtime StringBuilder or concatenation overhead.",hint:"Constant folding resolves literal math and literal concatenation at compile time.",level:"Intermediate",codeExample:`String s1 = "Java" + "Core"; // Compiled directly as "JavaCore"
String s2 = "JavaCore";
System.out.println(s1 == s2); // true`},{question:"Why does runtime concatenation with variables ('s1 + s2') NOT create an object in the SCP?",shortAnswer:"Because variable values are dynamic and computed at runtime; the JVM allocates the combined string as a new object on the normal Heap without interning it into the SCP.",explanation:"At runtime, expressions like 's1 + s2' use invokedynamic (StringConcatFactory) or StringBuilder.append(). The resulting String instance is a standard Heap object whose lifecycle is governed by standard GC rules.",hint:"Runtime variables create new Heap objects, not SCP literals.",level:"Intermediate",codeExample:`String a = "Java";
String b = "Core";
String s = a + b; // Created on Heap at runtime
System.out.println(s == "JavaCore"); // false`},{question:"How does declaring variables as 'final' affect string concatenation?",shortAnswer:"If both variables are 'final' and initialized with compile-time constants, the compiler treats their concatenation as a constant expression, folding it into the SCP.",explanation:"Because 'final' guarantees the variable values can never change, the compiler can safely resolve the concatenation at compile time just like raw literals.",hint:"'final' makes variables compile-time constants.",level:"Intermediate",codeExample:`final String a = "Java";
final String b = "Core";
String s = a + b; // Constant folded by javac!
System.out.println(s == "JavaCore"); // true`},{question:"How many objects are created by: 'String s = new String(new char[]{'J','a','v','a'});'?",shortAnswer:"Exactly 1 object is created on the Heap (the String object). No entry is added to the String Constant Pool.",explanation:"Because no string literal is written in double quotes, the compiler does not emit any string constant pool references. Only the Heap object initialized with the character array is created.",hint:"No literal in quotes means no entry in the SCP.",level:"Intermediate",codeExample:`char[] chars = {'J', 'a', 'v', 'a'};
String s = new String(chars); // 1 Heap object only
System.out.println(s == "Java"); // false`},{question:"What is the memory impact of 'String s = new String();'?",shortAnswer:`It creates a useless empty String object on the Heap, whereas the literal '""' reuses the single shared empty string already in the SCP.`,explanation:'Instantiating an empty string via new String() allocates a Heap instance and object header when the immutable empty literal "" is already available for zero-cost sharing in the pool.',hint:`Always write '""' instead of 'new String()'.`,level:"Beginner",codeExample:`String s1 = "";             // Reuses pooled empty string
String s2 = new String();   // Unnecessary Heap allocation
System.out.println(s1 == s2); // false`},{question:"How does Compact Strings (JEP 254 in Java 9+) optimize memory for String objects?",shortAnswer:"It replaces the 16-bit char[] buffer with an 8-bit byte[] buffer plus a 1-byte coder flag, cutting memory consumption in half for Latin-1 strings.",explanation:"Historical Java stored all characters as 2-byte UTF-16 chars. Analysis showed over 90% of strings in most applications contain only ISO-8859-1 (Latin-1) characters requiring only 1 byte. Compact Strings saves 50% memory across both literals and heap strings.",hint:"char[] (2 bytes per char) changed to byte[] (1 byte per char for Latin-1).",level:"Advanced",codeExample:`// In Java 8:  "Java" -> 4 chars * 2 bytes = 8 bytes
// In Java 9+: "Java" -> 4 bytes (LATIN1) + 1 byte coder = 5 bytes`},{question:"Why did earlier Java versions (Java 1.0 to 6) share backing char arrays in 'new String(original)' and why was it removed?",shortAnswer:"Java 1-6 shared the backing char[] with an offset and count for O(1) performance, but this caused severe memory leaks when small substrings held large parent arrays in memory.",explanation:"In Java 6, 'largeString.substring(0, 5)' retained the entire 1MB character array in memory. To prevent this leak, Java 7u6 removed the offset and count fields and made all String constructors and substrings copy their own character arrays.",hint:"Java 7u6 removed offset sharing to prevent memory leaks.",level:"Expert",codeExample:`// In Java 6: Substring held reference to full source char[]
// In Java 7+: Substring copies its exact byte[] slice`},{question:"What is JVM G1 Garbage Collector String Deduplication (-XX:+UseStringDeduplication)?",shortAnswer:"An automated feature in the G1 GC that scans live Heap String objects and points duplicates to share the exact same underlying byte[] array, reducing memory without modifying code.",explanation:"Unlike intern(), which places references into the StringTable, G1 String Deduplication operates transparently in the background during garbage collection cycles on Heap objects created via 'new' or dynamic operations.",hint:"Transparent heap deduplication handled by the garbage collector.",level:"Expert",codeExample:`// Enable in JVM args:
// java -XX:+UseG1GC -XX:+UseStringDeduplication MyApp`},{question:"What does 'System.identityHashCode(s)' verify when comparing string variables?",shortAnswer:"It returns the default object memory identity hash code regardless of whether the class overrides hashCode(), proving whether two references point to the exact same physical memory location.",explanation:"String overrides .hashCode() to return a value based purely on character contents. System.identityHashCode(s) bypasses this override and reveals the actual JVM reference identity, proving if two variables share the identical SCP object.",hint:"identityHashCode() inspects memory address identity, ignoring .hashCode().",level:"Intermediate",codeExample:`String s1 = "Barrackpore";
String s2 = "Barrackpore";
String s3 = new String("Barrackpore");

System.out.println(System.identityHashCode(s1) == System.identityHashCode(s2)); // true
System.out.println(System.identityHashCode(s1) == System.identityHashCode(s3)); // false`},{question:"What is the output of 's1.intern() == s2.intern()' for any two strings with identical content?",shortAnswer:"It is guaranteed to return 'true' because 'intern()' always returns the single canonical instance stored in the String Constant Pool for that character sequence.",explanation:"Regardless of how s1 and s2 were created (literal, new String, substring, file read), calling intern() retrieves the single shared reference from the SCP, guaranteeing reference equality.",hint:"intern() always resolves to the single canonical SCP instance.",level:"Intermediate",codeExample:`String s1 = new String("Tuhina");
String s2 = new String("Tuhina");
System.out.println(s1 == s2);                   // false
System.out.println(s1.intern() == s2.intern()); // true`},{question:"How does String.valueOf(char[] data) allocate memory compared to 'new String(data)'?",shortAnswer:"'String.valueOf(data)' internally delegates directly to 'new String(data)'. Both allocate a new String object on the Heap with a copy of the character array.",explanation:"Checking the JDK source code reveals: 'public static String valueOf(char data[]) { return new String(data); }'. There is no difference in memory allocation between the two.",hint:"String.valueOf(char[]) literally calls new String(char[]).",level:"Beginner",codeExample:`char[] data = {'a', 'b', 'c'};
String s1 = String.valueOf(data); // calls new String(data)
String s2 = new String(data);
System.out.println(s1.equals(s2)); // true
System.out.println(s1 == s2);     // false`},{question:`How many total objects are created in: 'String a = "X"; String b = "X"; String c = new String("X"); String d = c.intern();'?`,shortAnswer:"Exactly 2 objects: 1 in the String Constant Pool (shared by 'a', 'b', and 'd'), and 1 on the Heap referenced by 'c'.",explanation:`'a' creates/finds "X" in the SCP (1 object). 'b' reuses it (0 objects). 'c' creates a new Heap object and reuses the SCP literal (1 object). 'd' receives the existing SCP reference from intern() (0 objects). Total: 2 objects.`,hint:"Count unique allocations: 1 in SCP + 1 on Heap = 2.",level:"Advanced",codeExample:`String a = "X";             // 1 in SCP
String b = "X";             // 0 (SCP reused)
String c = new String("X"); // 1 on Heap
String d = c.intern();       // 0 (SCP returned)
System.out.println(a == b);  // true
System.out.println(a == c);  // false
System.out.println(a == d);  // true`},{question:"How does escaping double quotes affect string literal creation in the SCP?",shortAnswer:`Escape sequences like '\\"', '\\n', and '\\\\' are parsed by the compiler into single character bytes; the literal registered in the SCP contains the decoded characters directly.`,explanation:`Escape sequences are a syntactic representation in Java source code. The Java compiler translates '\\"' into the ASCII character code 34 before embedding the literal in the constant pool.`,hint:"Escapes are decoded at compile time into raw character codes.",level:"Beginner",codeExample:`String s1 = "Hello \\"World\\"";
System.out.println(s1.length()); // 13 (not 15!)`},{question:"What is the key takeaway rule for junior developers regarding String creation?",shortAnswer:`Always create strings using literals (String s = "value";). Never use 'new String()' unless you have an explicit, documented architectural requirement for distinct heap memory references.`,explanation:"Literals ensure automatic memory reuse through the String Constant Pool, minimize garbage collection overhead, enable faster equality checks via interning, and keep source code clean and idiomatic.",hint:"Use literals by default; avoid 'new String()' entirely.",level:"Beginner",codeExample:`// Teacher Sukanta Hui's golden rule:
String bestPractice = "Clean, Fast, Pooled";`}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Memory Allocation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["String Creation: String Literal vs ",e.jsx("code",{className:"text-amber-400 font-mono",children:"new String()"})," Constructor"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace the exact memory footprint differences between string literals in the Constant Pool versus explicit ",e.jsx("code",{className:"text-amber-300 font-mono",children:"new String()"})," heap allocations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StringLiteralVsConstructorDemo.java",highlightLines:[7,15,16,19,23,26,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Literal FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_001 Topic 1: String Literal vs Constructor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic1_literal_vs_constructor_note.txt"})}),e.jsx(r,{note:"Never write 'new String('hello')'! It creates an unnecessary duplicate object on the Heap. Just write 'hello' so Java reuses the shared pool instance. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 2: The String Constant Pool (SCP) Inside the JVM Heap Memory\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringConstantPoolArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: STRING CONSTANT POOL (SCP) ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> History & Evolution of SCP Location in JVM Memory:");\r
        System.out.println("  - Java 6 and earlier: SCP resided in the 'PermGen' (Permanent Generation) space.");\r
        System.out.println("    (Caused frequent 'java.lang.OutOfMemoryError: PermGen space' crashes!).");\r
        System.out.println();\r
        System.out.println("  - Java 7+: SCP was MOVED to the MAIN HEAP memory!");\r
        System.out.println("    (Benefits: Strings in SCP can now be garbage collected when unreferenced!).");\r
        System.out.println();\r
        System.out.println("  - Java 8+: PermGen completely removed and replaced by Metaspace (off-heap native RAM),");\r
        System.out.println("    while SCP remains safely in regular Heap.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 2: String Constant Pool Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCP ARCHITECTURE:\r
   - Java 6 : PermGen (Fixed size, prone to OutOfMemoryError).\r
   - Java 7+: Main Heap (Garbage collected, dynamic resizing).\r
   - Java 8+: PermGen replaced by Metaspace; SCP stays in Heap.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Where is the String Constant Pool (SCP) located in JVM memory in modern Java (Java 7+)?",shortAnswer:"In modern Java (Java 7 and newer), the String Constant Pool (SCP) is located directly inside the main Heap memory. In Java 6 and older, it resided in PermGen, which caused memory leaks.",explanation:"Being in the Heap allows unused interned strings to be reclaimed by Garbage Collection.",hint:"Located inside the main Heap memory in Java 7+.",level:"Intermediate",codeExample:"// SCP resides in main JVM Heap, subject to standard GC"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"JVM Internals"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The String Constant Pool (SCP) Inside JVM Heap Memory"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how the String Constant Pool evolved from Java 6 PermGen to modern Java 7+ Heap memory: enabling dynamic garbage collection and preventing memory leaks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"StringConstantPoolArchitectureDemo.java",highlightLines:[7,13,16,19]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SCP Architecture FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 003_001 Topic 2: SCP Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic2_scp_architecture_note.txt"})}),e.jsx(r,{note:"Remember in your interviews: Since Java 7, the String Constant Pool lives inside the normal Garbage-Collected Heap, NOT PermGen or Metaspace! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 3: How JVM Optimizes Memory by Reusing Identical String Literals\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class LiteralReuseOptimizationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: SCP LITERAL REUSE OPTIMIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Imagine 10,000 students enrolled in 'Barrackpore Hub':\r
        String hub1 = "Barrackpore";\r
        String hub2 = "Barrackpore";\r
        String hub3 = "Barrackpore";\r
        String hub4 = "Barrackpore";\r
\r
        System.out.println(">>> 1. Verifying Reference Sharing across 4 variables:");\r
        System.out.println("  hub1 == hub2: " + (hub1 == hub2));\r
        System.out.println("  hub2 == hub3: " + (hub2 == hub3));\r
        System.out.println("  hub3 == hub4: " + (hub3 == hub4));\r
\r
        System.out.println("\\n>>> 2. Memory Savings Analysis:");\r
        System.out.println("  - Without SCP : 10,000 separate String objects created on Heap.");\r
        System.out.println("  - With SCP    : EXACTLY 1 String object created in SCP; 10,000 pointers reference it!");\r
        System.out.println("  - Memory saved: Over 99.9% RAM conservation for repeated keys, city names, status tags.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 3: SCP Literal Reuse Optimization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCP REUSE MECHANISM:\r
   - When a literal is encountered, JVM checks if it exists in SCP.\r
   - If present → Returns existing pooled reference.\r
   - If absent  → Creates new string in SCP and returns reference.\r
   - Flyweight design pattern implemented at JVM bytecode level.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does String Constant Pool sharing optimize memory in enterprise applications?",shortAnswer:"Instead of allocating thousands of separate objects for identical strings (e.g. status 'ACTIVE' or city 'Barrackpore'), the JVM creates a single instance in the SCP and points all references to it, saving immense Heap memory.",explanation:"This is a direct application of the Flyweight Design Pattern.",hint:"Reuses a single pooled instance across thousands of references (Flyweight Pattern).",level:"Beginner",codeExample:'String s1 = "ACTIVE"; String s2 = "ACTIVE"; // Shares 1 pool instance'}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Flyweight Pattern"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"How JVM Optimizes Memory by Reusing Identical String Literals"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover how the Flyweight pattern in JVM memory allows thousands of references to share a single String Constant Pool instance: saving gigabytes of heap RAM in production."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"LiteralReuseOptimizationDemo.java",highlightLines:[7,15,16,17,18,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Literal Reuse FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 003_001 Topic 3: Literal Reuse Optimization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic3_literal_reuse_note.txt"})}),e.jsx(r,{note:"If 5000 students at our Barrackpore academy have 'West Bengal' as their state, Java only creates ONE 'West Bengal' string in RAM! All 5000 students point to that single object. — Sukanta Hui"})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 4: Why Are Java Strings Immutable? (4 Pillars of String Immutability)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class WhyStringsAreImmutableDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: WHY JAVA STRINGS ARE IMMUTABLE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Fundamental Reasons James Gosling Made Strings Immutable:");\r
        System.out.println();\r
        System.out.println("  1. STRING CONSTANT POOL (SCP) INTEGRITY:");\r
        System.out.println("     If String was mutable, changing 'Barrackpore' in one reference would silently");\r
        System.out.println("     alter the value for thousands of other independent references!");\r
        System.out.println();\r
        System.out.println("  2. SECURITY & CLASS LOADING:");\r
        System.out.println("     File paths, database URLs, and network ports are passed as Strings.");\r
        System.out.println("     If mutable, a malicious thread could change the DB username after authentication!");\r
        System.out.println();\r
        System.out.println("  3. THREAD SAFETY & CONCURRENCY:");\r
        System.out.println("     Immutable strings can be shared across 100 concurrent threads with ZERO synchronization overhead.");\r
        System.out.println();\r
        System.out.println("  4. HASHCODE CACHING (High Performance in HashMaps):");\r
        System.out.println("     Because String contents never change, the hashCode is calculated once and cached");\r
        System.out.println("     inside the 'hash' field. Subsequent hashCode() calls run in O(1) instant time!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 4: Why Strings Are Immutable\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 IMMUTABILITY PILLARS:\r
   - SCP Sharing  : Shared references remain isolated and uncorrupted.\r
   - Security     : Network/DB connection strings cannot be hijacked.\r
   - Concurrency  : Thread-safe without 'synchronized' locks.\r
   - Hash Caching : 'hash' integer cached on first calculation for fast HashMap lookups.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What are the 4 primary reasons why Java Strings are designed to be immutable?",shortAnswer:"1. String Constant Pool integrity (shared pool references don't corrupt each other). 2. Security (prevents tampering with DB URLs, passwords, or ClassLoader paths). 3. Thread Safety (naturally safe without locking). 4. HashCode Caching (hash is cached after 1st calculation for O(1) HashMap lookup).",explanation:"Declared 'final' to prevent subclasses from breaking immutability.",hint:"SCP sharing, Security, Thread-safety, and HashCode caching.",level:"Intermediate",codeExample:"// Immutability enables caching: private int hash; // cached hash code"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Language Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Are Java Strings Immutable? (The 4 Pillars of Immutability)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the four architectural reasons James Gosling made Strings immutable: Constant Pool integrity, system security, multi-threaded safety, and O(1) hashcode caching."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"WhyStringsAreImmutableDemo.java",highlightLines:[7,13,17,21,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Immutability FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:w,title:"Module 003_001 Topic 4: Why Strings Are Immutable",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic4_immutability_pillars_note.txt"})}),e.jsx(r,{note:"If Strings were mutable in Java, imagine this: Swadeep changes his name to 'Abhronila', and suddenly 100 database connection strings and passwords change too because they shared the same String pool address! Immutability keeps Java secure. — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{A as T,k as a,H as b,J as c,N as d};
