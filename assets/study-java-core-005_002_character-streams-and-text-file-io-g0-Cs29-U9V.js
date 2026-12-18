import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 0: Why Character Streams Are Needed: Multi-Byte Unicode & International Text\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.InputStreamReader;\r
import java.nio.charset.StandardCharsets;\r
\r
public class WhyCharacterStreamsAreEssentialDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY CHARACTER STREAMS ARE ESSENTIAL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Bengali Text with Multi-Byte UTF-8 characters (3 bytes per Bengali character!):\r
        String bengaliGreeting = "নমস্কার ব্যারাকপুর (Namaskar Barrackpore) 🚀";\r
        byte[] utf8Bytes = bengaliGreeting.getBytes(StandardCharsets.UTF_8);\r
\r
        System.out.println(">>> 1. The Multi-Byte Nature of International Text:");\r
        System.out.println("  Original Text Length (Characters) : " + bengaliGreeting.length());\r
        System.out.println("  UTF-8 Encoded Length (Raw Bytes)  : " + utf8Bytes.length + " bytes (3x expansion!)");\r
\r
        System.out.println("\\n>>> 2. The Byte Stream Trap (Reading 1 raw byte at a time corrupts characters):");\r
        System.out.print("  Byte Stream Cast Output: ");\r
        for (int i = 0; i < Math.min(12, utf8Bytes.length); i++) {\r
            System.out.print((char) utf8Bytes[i]); // CORRUPTS Unicode characters!\r
        }\r
        System.out.println(" <-- Mojibake / Corrupted Garbage!");\r
\r
        System.out.println("\\n>>> 3. The Character Stream Solution (Reader handles multi-byte decoding seamlessly):");\r
        try (InputStreamReader reader = new InputStreamReader(new ByteArrayInputStream(utf8Bytes), StandardCharsets.UTF_8)) {\r
            System.out.print("  Character Stream Output: ");\r
            int ch;\r
            while ((ch = reader.read()) != -1) {\r
                System.out.print((char) ch); // Correctly reconstructs complete Unicode code points!\r
            }\r
            System.out.println();\r
        }\r
\r
        System.out.println("\\n>>> WHY CHARACTER STREAMS WIN FOR TEXT:");\r
        System.out.println("  1. Byte Streams (InputStream/OutputStream) operate on raw 8-bit bytes (0-255).");\r
        System.out.println("  2. Character Streams (Reader/Writer) operate on 16-bit UTF-16 characters & handle multi-byte decoding.");\r
        System.out.println("  3. Completely eliminates character corruption and encoding mismatch bugs.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 0: Why Character Streams Are Needed\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BYTE VS CHARACTER STREAMS:\r
   - Byte Streams (8-bit): InputStream, OutputStream (Images, audio, PDFs, binary).\r
   - Character Streams (16-bit): Reader, Writer (Text, JSON, CSV, logs).\r
   - Character streams decode multi-byte UTF-8 sequences (Bengali, Hindi, Emojis) cleanly.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why do Byte Streams (InputStream/OutputStream) fail and corrupt text when reading international languages like Bengali, Hindi, or Emoji characters?",shortAnswer:"Byte streams read and write raw 8-bit bytes. In modern UTF-8 encoding, non-ASCII characters (such as Bengali 'ন' or emojis '🚀') are represented by 2, 3, or 4 consecutive bytes. If a byte stream reads one 8-bit byte at a time and casts it to a char, it splits the multi-byte sequence in half, producing unreadable corrupted garbage ('Mojibake'). Character Streams (Reader/Writer) assemble complete multi-byte sequences into proper Unicode characters.",explanation:"Standard foundation of internationalization (i18n) in Java.",hint:"Byte streams read 1 byte at a time, splitting 2-to-4 byte UTF-8 Unicode characters into corrupted symbols.",level:"Beginner",codeExample:"Reader r = new InputStreamReader(is, StandardCharsets.UTF_8);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Unicode Text Processing"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Character Streams Are Needed: Handling Multi-Byte Unicode & International Text"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why character streams are mandatory for text processing: avoiding byte-level splitting of 3-byte Bengali characters and rendering clean international text."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:s,title:"WhyCharacterStreamsAreEssentialDemo.java",highlightLines:[7,10,18,19,23,24,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Character Streams FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 005_002 Topic 0: Why Character Streams Are Needed",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic0_why_character_streams_note.txt"})}),e.jsx(n,{note:"Never use FileInputStream for reading Bengali or Hindi text files! In UTF-8, each Indian character takes 3 bytes. If you use a byte stream, you will read 1/3 of a letter and get corrupted gibberish! Always use a Reader! — Sukanta Hui"})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 1: The Abstract Base Classes: java.io.Reader and java.io.Writer Hierarchy\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
public class ReaderWriterHierarchyTaxonomyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: java.io.Reader & java.io.Writer TAXONOMY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CHARACTER STREAM HIERARCHY TREE:");\r
        System.out.println();\r
        System.out.println("                     AutoCloseable / Closeable");\r
        System.out.println("                            /         \\\\");\r
        System.out.println("                           /           \\\\");\r
        System.out.println("              java.io.Reader          java.io.Writer (Flushable)");\r
        System.out.println("              /    |    \\\\               /    |     \\\\");\r
        System.out.println("             /     |     \\\\             /     |      \\\\");\r
        System.out.println("   BufferedReader  |   StringReader  BufferedWriter | StringWriter");\r
        System.out.println("   (Line reading)  |                 (Line writing) |");\r
        System.out.println("         InputStreamReader                 OutputStreamWriter");\r
        System.out.println("                 |                                  |");\r
        System.out.println("             FileReader                         FileWriter");\r
\r
        System.out.println("\\n>>> 3 CORE ARCHITECTURAL INVARIANTS:");\r
        System.out.println("  1. 'Reader' and 'Writer' are abstract base classes operating on 16-bit 'char' units.");\r
        System.out.println("  2. 'Writer' implements 'java.io.Flushable' in addition to AutoCloseable/Closeable.");\r
        System.out.println("  3. Both classes provide single-character, array-buffered, and offset-length read/write methods.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 1: Reader and Writer Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTER STREAM BASE CLASSES:\r
   - 'java.io.Reader': Abstract superclass for character input.\r
   - 'java.io.Writer': Abstract superclass for character output.\r
   - 'Writer' implements 'Flushable' to force buffered characters to destination.\r
   - Both implement 'AutoCloseable' for ARM compatibility.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What interfaces are implemented by the abstract base classes 'java.io.Reader' and 'java.io.Writer'?",shortAnswer:"'java.io.Reader' implements 'java.lang.Readable', 'java.io.Closeable', and 'java.lang.AutoCloseable'. 'java.io.Writer' implements 'java.lang.Appendable', 'java.io.Closeable', 'java.io.Flushable', and 'java.lang.AutoCloseable'.",explanation:"Because both implement AutoCloseable, all Readers and Writers work seamlessly with Try-with-Resources.",hint:"Reader implements Readable and Closeable; Writer implements Appendable, Closeable, and Flushable.",level:"Beginner",codeExample:"public abstract class Reader implements Readable, Closeable { ... }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Hierarchy Map"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Abstract Base Classes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.io.Reader"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"java.io.Writer"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master character I/O taxonomy: navigating the concrete subclasses of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Reader"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Writer"})," and understanding the Flushable contract."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"ReaderWriterHierarchyTaxonomyDemo.java",highlightLines:[7,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Reader & Writer FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 005_002 Topic 1: Reader and Writer Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic1_reader_writer_hierarchy_note.txt"})}),e.jsx(n,{note:"Remember the parallel symmetry: InputStream is paired with OutputStream for bytes; Reader is paired with Writer for text! All four hierarchies share identical design patterns! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 2: Core Methods of java.io.Reader: read(), read(char[]), ready() & close()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.StringReader;\r
import java.io.Reader;\r
import java.io.IOException;\r
\r
public class ReaderCoreMethodsDeepDiveDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: java.io.Reader CORE METHODS DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String syllabusSnippet = "Barrackpore Java Academy: Module 005 Character Streams Deep Dive";\r
\r
        try (Reader reader = new StringReader(syllabusSnippet)) {\r
            // 1. ready() -> Non-blocking check if stream is ready to be read:\r
            System.out.println(">>> 1. reader.ready() : " + reader.ready());\r
\r
            // 2. read() -> Reads a single character (Returned as int [0-65535], or -1 for EOF):\r
            int firstChar = reader.read();\r
            System.out.println(">>> 2. First Char     : '" + (char) firstChar + "' (Unicode Code: " + firstChar + ")");\r
\r
            // 3. read(char[] cbuf, int offset, int len) -> Fast buffer block reading:\r
            char[] buffer = new char[16];\r
            int charsRead = reader.read(buffer, 0, buffer.length);\r
            System.out.println(">>> 3. Block Read     : Read " + charsRead + " characters -> "" + new String(buffer, 0, charsRead) + """);\r
\r
            // 4. Reading the remaining stream until -1 (EOF):\r
            System.out.print(">>> 4. Remaining Stream: "");\r
            int ch;\r
            while ((ch = reader.read()) != -1) {\r
                System.out.print((char) ch);\r
            }\r
            System.out.println(""");\r
        }\r
\r
        System.out.println("\\n>>> SUMMARY OF READER RETURN VALUES:");\r
        System.out.println("  - 'read()' returns 'int' (0 to 65535) or '-1' at EOF (End of File).");\r
        System.out.println("  - 'read(char[])' returns number of chars read or '-1' if no more chars exist.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 2: Core Methods of Reader\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE READER METHODS:\r
   - 'int read()'                    : Reads 1 char (returns 0-65535 or -1 for EOF).\r
   - 'int read(char[] cbuf)'         : Reads block into buffer array.\r
   - 'boolean ready()'               : Returns true if read won't block.\r
   - 'void close()'                  : Closes stream and frees OS descriptor.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does the 'Reader.read()' method return an 'int' instead of a 'char' in Java?",shortAnswer:"Because 'char' is an unsigned 16-bit type (range 0 to 65535) and cannot represent the End-Of-File sentinel signal (-1). By returning an 'int' (32-bit signed), the method can return valid character codes (0 to 65535) while using '-1' unambiguously to signal EOF.",explanation:"If read() returned char, there would be no way to distinguish char '\\uFFFF' (65535) from EOF.",hint:"An int is required to accommodate the special -1 End-of-File (EOF) sentinel value.",level:"Beginner",codeExample:"int ch = reader.read(); if (ch == -1) { /* EOF reached */ }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reader API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core Methods of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Reader"}),": ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"read()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"read(char[])"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"ready()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the reader method suite: reading single characters, filling array block buffers, verifying non-blocking readiness, and detecting -1 EOF boundaries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:p,title:"ReaderCoreMethodsDeepDiveDemo.java",highlightLines:[7,10,16,17,20,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Reader Methods FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 005_002 Topic 2: Core Methods of Reader",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic2_reader_core_methods_note.txt"})}),e.jsx(n,{note:"Always check 'while ((ch = reader.read()) != -1)' when processing character streams! Storing the return value in an int before casting to (char) prevents premature termination! — Sukanta Hui"})]})}const W=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 3: Core Methods of java.io.Writer: write(), write(String), flush() & close()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.StringWriter;\r
import java.io.Writer;\r
import java.io.IOException;\r
\r
public class WriterCoreMethodsDeepDiveDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.io.Writer CORE METHODS DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        try (Writer writer = new StringWriter()) {\r
            // 1. write(int c) -> Writes a single 16-bit character:\r
            writer.write('B');\r
            writer.write('K');\r
            writer.write('P');\r
            writer.write(' ');\r
\r
            // 2. write(char[] cbuf, int offset, int len) -> Writes block of characters:\r
            char[] chars = "Java Core Mastery".toCharArray();\r
            writer.write(chars, 0, chars.length);\r
\r
            // 3. write(String str) -> High-level String writing (Exclusive to Writer! OutputStream lacks this!):\r
            writer.write(" | Batch 2026");\r
\r
            // 4. flush() -> Forces buffered characters to the underlying storage/network sink:\r
            writer.flush();\r
\r
            System.out.println(">>> Formatted StringWriter Content:");\r
            System.out.println("  " + writer.toString());\r
        }\r
\r
        System.out.println("\\n>>> WHY WRITER IS SUPERIOR TO OUTPUTSTREAM FOR TEXT:");\r
        System.out.println("  - 'Writer.write(String)' allows writing Strings directly without calling 'str.getBytes()'.");\r
        System.out.println("  - 'Writer.append(CharSequence)' supports method chaining under the Appendable interface.");\r
        System.out.println("  - 'flush()' guarantees that memory buffers are physically committed.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 3: Core Methods of Writer\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE WRITER METHODS:\r
   - 'write(int c)'                  : Writes 1 char.\r
   - 'write(char[] cbuf, off, len)'  : Writes char array slice.\r
   - 'write(String str)'             : Writes String directly.\r
   - 'flush()'                       : Flushes internal memory buffers.\r
   - 'close()'                       : Flushes buffers and closes stream.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What major convenience method is available on 'java.io.Writer' that does NOT exist on 'java.io.OutputStream'?",shortAnswer:"'Writer.write(String str)'. With Writer, you can pass a Java String directly to 'write(str)'. With OutputStream, you are forced to convert the String to raw bytes first ('os.write(str.getBytes(StandardCharsets.UTF_8))'), which is error-prone and causes encoding inconsistencies.",explanation:"Writer also implements java.lang.Appendable, supporting writer.append('a').append('b').",hint:"Writer allows passing String directly to write(str) without calling getBytes().",level:"Beginner",codeExample:'writer.write("Hello World"); // Direct String writing'}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Writer API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core Methods of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Writer"}),": ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"write()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"write(String)"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"flush()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master character output mechanics: writing single characters, passing strings directly to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"write(String)"}),", and flushing memory buffers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:g,title:"WriterCoreMethodsDeepDiveDemo.java",highlightLines:[7,10,16,17,18,22,23,26,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Writer Methods FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 005_002 Topic 3: Core Methods of Writer",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic3_writer_core_methods_note.txt"})}),e.jsx(n,{note:"Notice how convenient 'writer.write('My String')' is! You never have to worry about converting strings to byte arrays manually! Just pass the String and let Writer do the work! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),w=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 4: FileReader & FileWriter: Text File I/O & Java 11+ Charset Constructors\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.File;\r
import java.io.FileReader;\r
import java.io.FileWriter;\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
\r
public class FileReaderWriterTextIoDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: FileReader & FileWriter - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        File file = new File("barrackpore_students.txt");\r
\r
        // 1. FileWriter (Java 11+ explicit Charset constructor & append mode):\r
        System.out.println(">>> 1. Writing Text File with FileWriter (UTF-8):");\r
        try (FileWriter writer = new FileWriter(file, StandardCharsets.UTF_8, false)) {\r
            writer.write("Batch 2026: Java Core & AccoTax Professional\\n");\r
            writer.write("Hub: Barrackpore, West Bengal\\n");\r
            writer.write("Students: Swadeep Paul, Tuhina Das, Abhronila Das\\n");\r
        }\r
        System.out.println("  Wrote 3 lines to: " + file.getName());\r
\r
        // 2. FileReader (Java 11+ explicit Charset constructor):\r
        System.out.println("\\n>>> 2. Reading Text File with FileReader (UTF-8):");\r
        try (FileReader reader = new FileReader(file, StandardCharsets.UTF_8)) {\r
            char[] buffer = new char[64];\r
            int readCount;\r
            while ((readCount = reader.read(buffer)) != -1) {\r
                System.out.print(new String(buffer, 0, readCount));\r
            }\r
        }\r
\r
        // Cleanup temporary file:\r
        file.delete();\r
\r
        System.out.println("\\n\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 4: FileReader & FileWriter\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FILEREADER & FILEWRITER (Java 11+):\r
   - Always pass 'StandardCharsets.UTF_8'.\r
   - 'new FileWriter(file, StandardCharsets.UTF_8, appendMode)'.\r
   - Avoid legacy constructors that rely on OS default encoding.\r
   - Clean, lightweight for small text files.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,R=[{question:"Why was using 'FileReader' and 'FileWriter' prior to Java 11 considered risky in enterprise applications?",shortAnswer:"Prior to Java 11, 'FileReader' and 'FileWriter' always used the host operating system's default platform encoding (e.g. Windows-1252 on Windows vs UTF-8 on Linux) and did NOT allow passing a 'Charset' parameter. A file written on Windows would get corrupted when read on Linux. In Java 11+, constructors accepting 'StandardCharsets.UTF_8' were finally added.",explanation:"Java 11 rectified a 20-year-old API omission in Java I/O.",hint:"Pre-Java 11 constructors did not support Charset, causing cross-platform encoding bugs.",level:"Intermediate",codeExample:"new FileReader(file, StandardCharsets.UTF_8); // Java 11+"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Text File I/O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"FileReader"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"FileWriter"}),": Reading & Writing Text Files"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Process text files safely: leveraging modern Java 11+ ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"StandardCharsets.UTF_8"})," constructors to eliminate cross-platform operating system encoding corruption."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:w,title:"FileReaderWriterTextIoDemo.java",highlightLines:[7,10,19,20,21,28,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"FileReader & Writer FAQs",questions:R})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:j,title:"Module 005_002 Topic 4: FileReader & FileWriter",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic4_file_reader_writer_note.txt"})}),e.jsx(n,{note:"If you are on Java 11+, always write 'new FileWriter(file, StandardCharsets.UTF_8)'! Never omit the charset, otherwise your code might work on your Windows PC in Barrackpore but fail on an AWS Linux server! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{F as T,E as a,W as b,N as c,k as d};
