import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 5: Character Encodings & Charsets: UTF-8, UTF-16, US-ASCII & ISO-8859-1\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.nio.charset.StandardCharsets;\r
\r
public class CharacterCharsetsComparisonDemo {\r
\r
    public static void inspectEncoding(String sampleText) {\r
        System.out.println("  Input Text: "" + sampleText + """);\r
\r
        byte[] asciiBytes = sampleText.getBytes(StandardCharsets.US_ASCII);\r
        byte[] isoBytes   = sampleText.getBytes(StandardCharsets.ISO_8859_1);\r
        byte[] utf8Bytes  = sampleText.getBytes(StandardCharsets.UTF_8);\r
        byte[] utf16Bytes = sampleText.getBytes(StandardCharsets.UTF_16);\r
\r
        System.out.printf("  - US-ASCII   : %2d bytes (7-bit English only)%n", asciiBytes.length);\r
        System.out.printf("  - ISO-8859-1 : %2d bytes (8-bit Western European)%n", isoBytes.length);\r
        System.out.printf("  - UTF-8      : %2d bytes (1 to 4 bytes variable - World Standard!)%n", utf8Bytes.length);\r
        System.out.printf("  - UTF-16     : %2d bytes (2 or 4 bytes fixed - Internal Java memory)%n%n", utf16Bytes.length);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: CHARACTER ENCODING & CHARSETS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ASCII English Text:");\r
        inspectEncoding("Barrackpore");\r
\r
        System.out.println(">>> 2. International Multi-Byte Text (Bengali):");\r
        inspectEncoding("ব্যারাকপুর");\r
\r
        System.out.println(">>> 3. Emojis & Supplementary Code Points:");\r
        inspectEncoding("Java 🚀🔥");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 5: Character Encodings & Charsets\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAJOR CHARSETS:\r
   - 'US-ASCII'   : 7-bit (0-127). English only.\r
   - 'ISO-8859-1' : 8-bit (0-255). Latin-1.\r
   - 'UTF-8'      : 1-4 bytes variable. Global standard.\r
   - 'UTF-16'     : 2 or 4 bytes. JVM internal String memory.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why is 'UTF-8' the undisputed global standard for character encoding on the Web and in enterprise systems?",shortAnswer:"1. Variable-length encoding (1 to 4 bytes) that is 100% backward-compatible with 7-bit ASCII. 2. Extremely memory-efficient for ASCII/English text (1 byte per char) while supporting all 150,000+ Unicode characters across all world languages. 3. Endianness-neutral (no byte-order-mark ambiguity across different CPU architectures).",explanation:"Powers over 98% of all websites and modern data formats (JSON, XML, HTML, REST APIs).",hint:"Variable-length, backward-compatible with ASCII, supports all Unicode languages, and endian-neutral.",level:"Beginner",codeExample:"byte[] b = str.getBytes(StandardCharsets.UTF_8);"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Encoding Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Character Encodings & Charsets: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"UTF-8"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"UTF-16"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"ASCII"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"ISO-8859-1"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand international text representation: comparing variable-length UTF-8 with internal JVM UTF-16 and legacy 8-bit Latin charsets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:s,title:"CharacterCharsetsComparisonDemo.java",highlightLines:[7,10,13,14,15,16,26,29,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Charsets FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 005_002 Topic 5: Character Encodings & Charsets",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic5_character_charsets_note.txt"})}),e.jsx(n,{note:"Always use 'StandardCharsets.UTF_8' constant from java.nio.charset! Never type the string 'UTF-8' as a raw string literal to avoid UnsupportedEncodingException! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 6: The Default Charset Dilemma & Java 18 UTF-8 by Default (JEP 400)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.nio.charset.Charset;\r
import java.nio.charset.StandardCharsets;\r
\r
public class DefaultCharsetDilemmaJep400Demo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE DEFAULT CHARSET DILEMMA (JEP 400) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Charset defaultCharset = Charset.defaultCharset();\r
        System.out.println(">>> 1. Current JVM Active Default Charset:");\r
        System.out.println("  Charset.defaultCharset() : " + defaultCharset.displayName());\r
\r
        System.out.println("\\n>>> 2. The Pre-Java 18 Default Charset Dilemma:");\r
        System.out.println("  - In Java 1.0 to 17, default charset was determined by the Host Operating System!");\r
        System.out.println("  - Windows English : windows-1252 (Latin-1 variant).");\r
        System.out.println("  - Linux / macOS   : UTF-8.");\r
        System.out.println("  - Windows Asian   : GBK or Shift_JIS.");\r
        System.out.println("  - RESULT: Calling 'new FileReader(f)' created files that corrupted when shared across OSs!");\r
\r
        System.out.println("\\n>>> 3. The Java 18 Breakthrough (JEP 400):");\r
        System.out.println("  - Starting with Java 18, the default charset for ALL APIs is standardized to UTF-8 on ALL operating systems!");\r
        System.out.println("  - Best Practice: Even on modern Java, EXPLICITLY specify 'StandardCharsets.UTF_8' for 100% portable backward compatibility!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,l=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 6: Default Charset Dilemma (JEP 400)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JEP 400 (JAVA 18+):\r
   - Pre-Java 18: OS-dependent charset (windows-1252 vs UTF-8).\r
   - Java 18+: Universal UTF-8 default across all OS platforms.\r
   - Best Practice: Explicitly pass 'StandardCharsets.UTF_8' in all I/O calls.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What was JEP 400 in Java 18 and why was it one of the most critical I/O milestones in Java history?",shortAnswer:"JEP 400 (Java 18) made 'UTF-8 by Default' standard across the entire Java platform on all operating systems. Prior to Java 18, methods like 'FileReader' or 'String.getBytes()' used the host OS default charset (windows-1252 on Windows, UTF-8 on Linux), which caused rampant silent cross-platform file corruption bugs.",explanation:"Eliminates platform-dependent encoding behavior permanently across Java runtimes.",hint:"Standardized UTF-8 as the default charset across all operating systems in Java 18.",level:"Intermediate",codeExample:"Charset c = Charset.defaultCharset(); // Guaranteed UTF-8 in Java 18+"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"JEP 400 Standard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Default Charset Dilemma & Java 18 ",e.jsx("code",{className:"text-purple-400 font-mono",children:"UTF-8 by Default"})," (JEP 400)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace the evolution of Java charsets: understanding how JEP 400 standardized UTF-8 across all operating systems to eliminate platform encoding variance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"DefaultCharsetDilemmaJep400Demo.java",highlightLines:[7,10,13,14,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JEP 400 FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:l,title:"Module 005_002 Topic 6: Default Charset Dilemma",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic6_default_charset_jep400_note.txt"})}),e.jsx(n,{note:"Even though Java 18 made UTF-8 the default, never rely on default settings! In professional enterprise code, always write 'StandardCharsets.UTF_8' explicitly! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 7: Bridging Byte Streams to Character Streams: InputStreamReader & OutputStreamWriter\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
import java.io.InputStreamReader;\r
import java.io.OutputStreamWriter;\r
import java.io.Reader;\r
import java.io.Writer;\r
import java.nio.charset.StandardCharsets;\r
\r
public class ByteToCharacterBridgeStreamDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: BRIDGING BYTE & CHARACTER STREAMS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();\r
\r
        // 1. OutputStreamWriter (Bridge: Writes characters to an underlying Byte stream):\r
        System.out.println(">>> 1. OutputStreamWriter Bridge (Characters -> UTF-8 Bytes):");\r
        try (Writer bridgeWriter = new OutputStreamWriter(byteBuffer, StandardCharsets.UTF_8)) {\r
            bridgeWriter.write("AccoTax GST Master Ledger: ₹45,000 Paid (Barrackpore)");\r
            bridgeWriter.flush();\r
        }\r
\r
        byte[] rawBytes = byteBuffer.toByteArray();\r
        System.out.println("  Produced Raw Byte Array Length: " + rawBytes.length + " bytes");\r
\r
        // 2. InputStreamReader (Bridge: Reads UTF-8 bytes and decodes into characters):\r
        System.out.println("\\n>>> 2. InputStreamReader Bridge (UTF-8 Bytes -> Characters):");\r
        try (Reader bridgeReader = new InputStreamReader(new ByteArrayInputStream(rawBytes), StandardCharsets.UTF_8)) {\r
            StringBuilder textBuffer = new StringBuilder();\r
            int ch;\r
            while ((ch = bridgeReader.read()) != -1) {\r
                textBuffer.append((char) ch);\r
            }\r
            System.out.println("  Decoded Text: " + textBuffer.toString());\r
        }\r
\r
        System.out.println("\\n>>> THE BRIDGE ARCHITECTURE:");\r
        System.out.println("  - InputStreamReader:  InputStream  (Bytes) -> Reader (Chars) with explicit Charset.");\r
        System.out.println("  - OutputStreamWriter: Writer (Chars)      -> OutputStream (Bytes) with explicit Charset.");\r
        System.out.println("  - Indispensable for reading HTTP response streams, network sockets, and System.in!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 7: Byte to Character Bridge Streams\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BRIDGE ARCHITECTURE:\r
   - 'InputStreamReader' : InputStream (Bytes) → Reader (Chars).\r
   - 'OutputStreamWriter': Writer (Chars) → OutputStream (Bytes).\r
   - Always supply 'StandardCharsets.UTF_8' as the 2nd constructor parameter.\r
   - Core mechanism used by 'new Scanner(System.in)' and 'new BufferedReader(new InputStreamReader(System.in))'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the architectural role of 'InputStreamReader' and 'OutputStreamWriter' in Java I/O?",shortAnswer:"They function as the fundamental 'Bridge' classes connecting the byte-stream world (InputStream/OutputStream) to the character-stream world (Reader/Writer). An 'InputStreamReader' reads raw bytes from an InputStream and decodes them into characters using a specified Charset; an 'OutputStreamWriter' encodes characters into raw bytes and writes them to an OutputStream.",explanation:"Indispensable for reading network socket streams (socket.getInputStream()) and System.in.",hint:"Bridges byte streams to character streams by encoding and decoding using a specified Charset.",level:"Intermediate",codeExample:"Reader r = new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8);"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream Bridge"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Bridging Byte to Character Streams: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"InputStreamReader"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"OutputStreamWriter"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build stream conversion bridges: connecting raw network and keyboard byte inputs to character readers with explicit UTF-8 decoding."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:u,title:"ByteToCharacterBridgeStreamDemo.java",highlightLines:[7,10,19,20,21,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Bridge Streams FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 005_002 Topic 7: Byte to Character Bridges",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic7_stream_bridges_note.txt"})}),e.jsx(n,{note:"Whenever you read from System.in or a network Socket, you get raw bytes (InputStream)! Use InputStreamReader with StandardCharsets.UTF_8 to bridge those bytes into clean text! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 8: Specifying Explicit Charset: StandardCharsets.UTF_8 Best Practices\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.InputStream;\r
import java.io.InputStreamReader;\r
import java.io.Reader;\r
import java.nio.charset.StandardCharsets;\r
\r
public class ExplicitCharsetBestPracticeDemo {\r
\r
    public static String readStreamWithGuaranteedUtf8(InputStream in) throws Exception {\r
        // ALWAYS pass 'StandardCharsets.UTF_8' explicitly as the 2nd constructor argument:\r
        try (Reader reader = new InputStreamReader(in, StandardCharsets.UTF_8)) {\r
            StringBuilder sb = new StringBuilder();\r
            char[] buf = new char[128];\r
            int read;\r
            while ((read = reader.read(buf)) != -1) {\r
                sb.append(buf, 0, read);\r
            }\r
            return sb.toString();\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: EXPLICIT StandardCharsets.UTF_8 - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        byte[] payload = "Barrackpore Academy: Trainee Swadeep Paul registered 100% attendance 🌟".getBytes(StandardCharsets.UTF_8);\r
        InputStream inputStream = new ByteArrayInputStream(payload);\r
\r
        String decodedResult = readStreamWithGuaranteedUtf8(inputStream);\r
        System.out.println(">>> Decoded Content: " + decodedResult);\r
\r
        System.out.println("\\n>>> WHY USE StandardCharsets.UTF_8 INSTEAD OF "UTF-8"?");\r
        System.out.println("  1. Type Safety: Constant of type 'java.nio.charset.Charset' (no misspelled strings).");\r
        System.out.println("  2. Performance: Pre-allocated static instance (avoids runtime Charset.forName() lookups).");\r
        System.out.println("  3. No Checked Exception: Does not throw UnsupportedEncodingException!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 8: StandardCharsets Best Practices\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. StandardCharsets ADVANTAGES:\r
   - 'StandardCharsets.UTF_8' from 'java.nio.charset'.\r
   - Avoids string typos like "UTF8" or "utf-8".\r
   - No 'UnsupportedEncodingException' declared.\r
   - Pre-allocated static Charset instance for maximum speed.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:`Why should developers always use 'StandardCharsets.UTF_8' instead of the string literal '"UTF-8"' in Java I/O?`,shortAnswer:`1. 'StandardCharsets.UTF_8' is a pre-initialized static constant of type 'Charset', eliminating expensive runtime 'Charset.forName("UTF-8")' string lookups. 2. It avoids typos ('utf8', 'UTF8') at compile time. 3. It avoids throwing the checked 'UnsupportedEncodingException' that string-based constructors declare.`,explanation:"Standard practice in modern Java 7+ and enterprise codebases.",hint:"Compile-time type safety, zero Charset.forName() lookup overhead, and no UnsupportedEncodingException.",level:"Beginner",codeExample:"new InputStreamReader(is, StandardCharsets.UTF_8); // Clean and fast"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Charset Best Practice"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Specifying Explicit Charset: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"StandardCharsets.UTF_8"})," Best Practices"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply modern Java best practices: using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"StandardCharsets.UTF_8"})," constants to eliminate runtime charset lookup overhead and checked exception boilerplate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:S,title:"ExplicitCharsetBestPracticeDemo.java",highlightLines:[7,10,14,15,16,17,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Explicit Charset FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 005_002 Topic 8: StandardCharsets Best Practices",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic8_standard_charsets_note.txt"})}),e.jsx(n,{note:"Never pass 'UTF-8' as a String! Always import 'java.nio.charset.StandardCharsets' and use 'StandardCharsets.UTF_8'! It is faster, safer, and cleaner! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 005_002: Character Streams & Text File Processing\r
 * Topic 9: CharArrayReader & CharArrayWriter: High-Speed In-Memory Text Streams\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.CharArrayReader;\r
import java.io.CharArrayWriter;\r
import java.io.IOException;\r
\r
public class CharArrayReaderWriterMemoryDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: CharArrayReader & CharArrayWriter - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. CharArrayWriter (Dynamic in-memory character buffer):\r
        CharArrayWriter charWriter = new CharArrayWriter();\r
        charWriter.write("Barrackpore ");\r
        charWriter.write("Academic ");\r
        charWriter.write("Ledger 2026");\r
\r
        char[] capturedChars = charWriter.toCharArray();\r
        System.out.println(">>> 1. CharArrayWriter Buffer Content:");\r
        System.out.println("  Size in Chars : " + charWriter.size());\r
        System.out.println("  Extracted Array: " + new String(capturedChars));\r
\r
        // 2. CharArrayReader (Reading from in-memory character array):\r
        System.out.println("\\n>>> 2. CharArrayReader Stream Traversal:");\r
        try (CharArrayReader charReader = new CharArrayReader(capturedChars)) {\r
            int ch;\r
            while ((ch = charReader.read()) != -1) {\r
                System.out.print((char) Character.toUpperCase(ch));\r
            }\r
            System.out.println();\r
        }\r
\r
        System.out.println("\\n>>> USE CASES FOR CharArrayReader / CharArrayWriter:");\r
        System.out.println("  1. Unit Testing: Mocking stream APIs in JUnit without touching physical disk files.");\r
        System.out.println("  2. In-Memory Text Transformation: Fast intermediate buffering before writing to disk/network.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_002: Character Streams & Text File Processing\r
Topic 9: CharArrayReader & CharArrayWriter\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IN-MEMORY STREAMS:\r
   - 'CharArrayWriter': Dynamic auto-expanding character buffer.\r
   - 'CharArrayReader': Reads from 'char[]' array as a stream.\r
   - Zero OS disk overhead; pure RAM execution.\r
   - Perfect for JUnit test mocking and stream transformations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"When should a developer use 'CharArrayReader' and 'CharArrayWriter' in Java?",shortAnswer:"'CharArrayReader' and 'CharArrayWriter' are used for in-memory character stream processing. They are ideal for unit testing (mocking Readers/Writers without disk I/O) and in-memory text manipulation where data needs to be buffered into a dynamic character array before being sent across a network or written to disk.",explanation:"Memory-based streams have no underlying OS file descriptors and closing them has no effect.",hint:"Used for in-memory character stream processing, dynamic buffering, and unit test mocking.",level:"Intermediate",codeExample:'CharArrayWriter caw = new CharArrayWriter(); caw.write("Hello"); char[] arr = caw.toCharArray();'}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"In-Memory Streams"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"CharArrayReader"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"CharArrayWriter"}),": In-Memory Character Processing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Process text streams purely in RAM: using auto-expanding character buffers for high-speed text transformations and zero-disk JUnit test mocking."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:f,title:"CharArrayReaderWriterMemoryDemo.java",highlightLines:[7,10,16,17,18,20,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"In-Memory Streams FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 005_002 Topic 9: CharArray Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_002_topic9_char_array_streams_note.txt"})}),e.jsx(n,{note:"When writing unit tests in JUnit, you don't want to create temporary files on your hard drive! Use CharArrayWriter and StringReader to test your stream methods purely in RAM! — Sukanta Hui"})]})}const U=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{B as T,E as a,k as b,R as c,U as d};
