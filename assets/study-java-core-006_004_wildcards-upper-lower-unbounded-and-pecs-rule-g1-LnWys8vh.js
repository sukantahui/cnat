import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 5: Lower Bounded Wildcard (List<? super Integer>): Contravariance & Insertion\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class LowerBoundedWildcardContravarianceDemo {\r
\r
    // Lower Bounded Wildcard Method (Contravariance):\r
    // Accepts List<Integer>, List<Number>, List<Object>!\r
    public static void populateRollNumbers(List<? super Integer> destination) {\r
        // WRITE-ENABLED: Safe to insert Integer and any subtype of Integer!\r
        destination.add(101);\r
        destination.add(102);\r
        destination.add(103);\r
        System.out.println("  [INSERTED] Added 3 roll numbers into consumer list.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: LOWER BOUNDED WILDCARD (List<? super Integer>) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> integerList = new ArrayList<>();\r
        List<Number> numberList = new ArrayList<>();\r
        List<Object> objectList = new ArrayList<>();\r
\r
        System.out.println(">>> 1. Populating Integer List (List<Integer>):");\r
        populateRollNumbers(integerList);\r
        System.out.println("  Integer List Content : " + integerList);\r
\r
        System.out.println("\\n>>> 2. Populating Number List (List<Number>):");\r
        populateRollNumbers(numberList);\r
        System.out.println("  Number List Content  : " + numberList);\r
\r
        System.out.println("\\n>>> 3. Populating Object List (List<Object>):");\r
        populateRollNumbers(objectList);\r
        System.out.println("  Object List Content  : " + objectList);\r
\r
        System.out.println("\\n>>> WHAT IS CONTRAVARIANCE IN GENERICS?");\r
        System.out.println("  1. 'List<? super Integer>' creates a CONTRAVARIANT subtyping relationship.");\r
        System.out.println("  2. 'List<Number>' and 'List<Object>' ARE considered subtypes of 'List<? super Integer>'!");\r
        System.out.println("  3. Write-Enabled for Integer, but elements can ONLY be read as 'Object'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 5: Lower Bounded Wildcard (Contravariance)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOWER BOUNDED WILDCARD (CONTRAVARIANCE):\r
   - 'List<? super Integer>': accepts Integer and all supertypes.\r
   - Accepts 'List<Integer>', 'List<Number>', 'List<Object>'.\r
   - WRITE-ENABLED: safe to add 'Integer'.\r
   - Acts as a DATA CONSUMER.\r
   - Elements read only as 'Object'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why is 'List<? super Integer>' write-enabled for Integers, and what type can you read from it?",shortAnswer:"'List<? super Integer>' accepts any list holding 'Integer' or any supertype of Integer (like 'Number' or 'Object'). Because an 'Integer' is guaranteed to be compatible with Integer, Number, and Object, it is 100% type-safe to add Integers into the list. However, when reading elements, you can ONLY read them as 'Object' because the underlying list could be a 'List<Object>'.",explanation:"Core consumer role in Joshua Bloch's PECS principle.",hint:"Safe to write Integers into the list; elements can only be read as Object.",level:"Intermediate",codeExample:"List<? super Integer> list = new ArrayList<Number>(); list.add(10); // OK; Object o = list.get(0);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Contravariant Wildcards"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Lower Bounded Wildcard (",e.jsx("code",{className:"text-purple-400 font-mono",children:"List<? super Integer>"}),"): Contravariance"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master contravariant collection writing: utilizing ",e.jsx("code",{className:"text-purple-300 font-mono",children:"<? super T>"})," to ingest elements safely into supertype collections (Consumer role)."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"LowerBoundedWildcardContravarianceDemo.java",highlightLines:[7,10,14,15,16,17,28,32,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Lower Bounded Wildcards FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 006_004 Topic 5: Lower Bounded Wildcard",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic5_lower_bounded_wildcard_note.txt"})}),e.jsx(s,{note:"Whenever you want a method to WRITE or CONSUME data into a collection, use '? super T'! 'List<? super Integer>' allows you to safely insert Integers into a List of Integers, a List of Numbers, or a List of Objects! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 6: The Complete Read/Write Rules with Wildcards: Summary & Matrix\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class WildcardReadWriteRulesSummaryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: WILDCARD READ/WRITE RULES MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> intList = new ArrayList<>(List.of(10, 20, 30));\r
\r
        // 1. UPPER BOUNDED (? extends Number) -> READ-ONLY:\r
        List<? extends Number> producer = intList;\r
        Number readValue = producer.get(0); // READ OK: returns Number\r
        // producer.add(40);               // WRITE FAILS: Compile Error!\r
        System.out.println(">>> 1. Upper Bounded (? extends Number):");\r
        System.out.println("  Read Value  : " + readValue);\r
        System.out.println("  Write Status: PROHIBITED (Compiler rejects producer.add())");\r
\r
        // 2. LOWER BOUNDED (? super Integer) -> WRITE-ENABLED:\r
        List<? super Integer> consumer = intList;\r
        consumer.add(40);                   // WRITE OK: adds Integer\r
        Object readObj = consumer.get(0);   // READ: returns Object\r
        System.out.println("\\n>>> 2. Lower Bounded (? super Integer):");\r
        System.out.println("  Write Status: PERMITTED (Added 40 successfully)");\r
        System.out.println("  Read Type   : " + readObj.getClass().getSimpleName() + " (read as java.lang.Object)");\r
        System.out.println("  Updated List: " + intList);\r
\r
        System.out.println("\\n>>> WILDCARD READ/WRITE DECISION MATRIX:");\r
        System.out.println("+----------------------+---------------------------+---------------------------+");\r
        System.out.println("| Wildcard Form        | Reading Elements (get())  | Writing Elements (add())  |");\r
        System.out.println("+----------------------+---------------------------+---------------------------+");\r
        System.out.println("| List<?>              | Read as Object            | Prohibited (only null)    |");\r
        System.out.println("| List<? extends T>    | Read as T (PRODUCER)      | Prohibited (only null)    |");\r
        System.out.println("| List<? super T>      | Read as Object            | Allowed for T (CONSUMER)  |");\r
        System.out.println("+----------------------+---------------------------+---------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 6: Wildcard Read/Write Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. READ/WRITE DECISION MATRIX:\r
   - '<? extends T>': PRODUCER → read 'T', cannot write.\r
   - '<? super T>': CONSUMER → write 'T', read 'Object'.\r
   - '<?>': UNBOUNDED → read 'Object', cannot write.\r
   - Only 'null' can be written to '<? extends T>' or '<?>'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Summarize the complete Read/Write rule matrix for 'List<?>', 'List<? extends T>', and 'List<? super T>'.",shortAnswer:"1. 'List<?>': Reads as 'Object', Writes prohibited (only null). 2. 'List<? extends T>': Reads as 'T' (Data Producer), Writes prohibited (only null). 3. 'List<? super T>': Reads as 'Object', Writes permitted for 'T' and subtypes of 'T' (Data Consumer).",explanation:"The foundational mental model for all Java generic collection manipulation.",hint:"extends = read as T, no write; super = write as T, read as Object; ? = read as Object, no write.",level:"Intermediate",codeExample:"List<? extends T> prod; T t = prod.get(0); List<? super T> cons; cons.add(t);"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Read/Write Rules"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Read/Write Rules with Wildcards: Complete Decision Matrix"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete decision matrix: analyzing why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<? extends T>"})," is read-only as T while ",e.jsx("code",{className:"text-purple-300 font-mono",children:"<? super T>"})," is write-enabled for T."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"WildcardReadWriteRulesSummaryDemo.java",highlightLines:[7,10,16,17,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Read/Write Rules FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 006_004 Topic 6: Wildcard Read/Write Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic6_wildcard_read_write_rules_note.txt"})}),e.jsx(s,{note:"If you only remember one thing from generics, remember this: 'extends' is for reading (get), and 'super' is for writing (add)! This simple rule will make you pass any Java interview with flying colors! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 7: ? extends T is READ-ONLY (Producer Role Mechanics)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ProducerExtendsReadOnlyMechanicsDemo {\r
\r
    // PRODUCER: It PRODUCES (provides) elements of type 'Number' to our algorithm:\r
    public static double computeTotalExpense(List<? extends Number> expenseLedger) {\r
        double total = 0.0;\r
        // READING is 100% legal:\r
        for (Number expense : expenseLedger) {\r
            total += expense.doubleValue();\r
        }\r
\r
        // WRITING IS FORBIDDEN:\r
        // expenseLedger.add(500); // COMPILATION ERROR: Cannot add Integer to List<? extends Number>!\r
        // expenseLedger.add(100.50); // COMPILATION ERROR: Cannot add Double to List<? extends Number>!\r
\r
        return total;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: PRODUCER EXTENDS (READ-ONLY) MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> bkpExpenses = List.of(1200, 3500, 4800);\r
        List<Double> naihatiExpenses = List.of(2450.75, 1890.25, 950.00);\r
\r
        System.out.printf(">>> Barrackpore Total Expenses: ₹%.2f%n", computeTotalExpense(bkpExpenses));\r
        System.out.printf(">>> Naihati Total Expenses    : ₹%.2f%n", computeTotalExpense(naihatiExpenses));\r
\r
        System.out.println("\\n>>> WHY PRODUCER EXTENDS IS STRICTLY READ-ONLY:");\r
        System.out.println("  1. The collection acts as a data supplier / source.");\r
        System.out.println("  2. If the caller passed a 'List<Double>', attempting to add an 'Integer' would corrupt heap memory.");\r
        System.out.println("  3. The compiler enforces read-only immutability to guarantee type safety.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 7: Producer Extends Read-Only\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRODUCER EXTENDS RULES:\r
   - 'List<? extends T>' serves as a DATA PRODUCER.\r
   - Elements are safely read as 'T'.\r
   - 'add(element)' is completely blocked at compile time.\r
   - Preserves collection integrity regardless of actual subtype.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why does the Java compiler prevent calling 'add(element)' on a collection declared with '? extends T'?",shortAnswer:"Because '? extends T' means the list holds some specific, unknown subtype of 'T'. For example, if the caller passed an 'ArrayList<Integer>', and the method was allowed to call 'add(Double)', it would insert a Double into an Integer list. Since the compiler cannot know which specific subtype was passed at runtime, it disallows all element additions.",explanation:"Ensures type invariants are strictly maintained.",hint:"The concrete subtype is unknown at compile time, so adding elements would risk inserting incompatible types.",level:"Intermediate",codeExample:"List<? extends Number> list = new ArrayList<Integer>(); // list.add(10.5) must be blocked!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Producer Role"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"? extends T"})," is READ-ONLY: Data Producer Role & Mutation Guards"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze producer mechanics: discovering why upper bounded wildcards (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<? extends T>"}),") allow element extraction as T while strictly prohibiting collection mutation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ProducerExtendsReadOnlyMechanicsDemo.java",highlightLines:[7,10,14,15,16,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Producer Extends FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 006_004 Topic 7: Producer Extends",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic7_producer_extends_note.txt"})}),e.jsx(s,{note:"When your method only reads data from a collection to calculate totals or print reports, always declare the parameter with '? extends T'! It makes your method flexible enough to accept any child list! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 8: ? super T is WRITE-ENABLED (Consumer Role Mechanics)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ConsumerSuperWriteEnabledMechanicsDemo {\r
\r
    // CONSUMER: It CONSUMES (receives/stores) elements of type 'Integer':\r
    public static void generatePrimeTokens(List<? super Integer> destinationSink, int count) {\r
        int candidate = 2;\r
        int found = 0;\r
        while (found < count) {\r
            if (isPrime(candidate)) {\r
                destinationSink.add(candidate); // WRITING IS 100% LEGAL!\r
                found++;\r
            }\r
            candidate++;\r
        }\r
    }\r
\r
    private static boolean isPrime(int n) {\r
        if (n <= 1) return false;\r
        for (int i = 2; i * i <= n; i++) {\r
            if (n % i == 0) return false;\r
        }\r
        return true;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CONSUMER SUPER (WRITE-ENABLED) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> intList = new ArrayList<>();\r
        List<Number> numList = new ArrayList<>();\r
        List<Object> objList = new ArrayList<>();\r
\r
        // Invoking consumer with diverse supertype sinks:\r
        generatePrimeTokens(intList, 5);\r
        generatePrimeTokens(numList, 5);\r
        generatePrimeTokens(objList, 5);\r
\r
        System.out.println(">>> 1. Prime Tokens Written to Diverse Sinks:");\r
        System.out.println("  List<Integer> Sink : " + intList);\r
        System.out.println("  List<Number> Sink  : " + numList);\r
        System.out.println("  List<Object> Sink  : " + objList);\r
\r
        System.out.println("\\n>>> WHY CONSUMER SUPER IS WRITE-ENABLED:");\r
        System.out.println("  1. 'List<? super Integer>' accepts any list capable of holding Integers (Integer, Number, Object).");\r
        System.out.println("  2. Inserting an 'Integer' into a List of Numbers or Objects is ALWAYS type-safe.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 8: Consumer Super Write-Enabled\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSUMER SUPER RULES:\r
   - 'List<? super T>' acts as a DATA CONSUMER.\r
   - Write-enabled: safe to insert 'T' and subtypes.\r
   - Accepts collections of 'T', superclasses, and 'Object'.\r
   - Elements can only be read as 'Object'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why is adding elements of type 'T' into a collection declared with '? super T' guaranteed to be type-safe?",shortAnswer:"Because '? super T' accepts collections holding 'T' or any supertype of 'T' (such as Number or Object for Integer). In Java's type system, an instance of 'T' is automatically a valid instance of all its supertypes (Liskov Substitution Principle). Thus, inserting 'T' into a list of its supertypes can never violate type invariants.",explanation:"Foundational theorem underpinning contravariant generic insertion.",hint:"An instance of T can always be safely stored in a collection of any of its superclasses.",level:"Intermediate",codeExample:"List<? super Integer> sink = new ArrayList<Number>(); sink.add(42); // Safe!"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Consumer Role"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"? super T"})," is WRITE-ENABLED: Data Consumer Role & Ingestion"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Ingest data with contravariance: understanding why lower bounded wildcards (",e.jsx("code",{className:"text-purple-300 font-mono",children:"<? super T>"}),") safely permit adding elements into destination collection sinks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"ConsumerSuperWriteEnabledMechanicsDemo.java",highlightLines:[7,10,14,15,18,19,39,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Consumer Super FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 006_004 Topic 8: Consumer Super",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic8_consumer_super_note.txt"})}),e.jsx(s,{note:"If your method is a data generator (like filling a list with IDs or DB records), always declare the destination parameter as 'List<? super T>'! This allows callers to pass in a List of Objects or Numbers! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 9: Joshua Bloch's PECS Principle: "Producer Extends, Consumer Super"\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class PecsPrincipleJoshuaBlochDemo {\r
\r
    // THE GOLD STANDARD PECS METHOD:\r
    // 'src' is a PRODUCER (we read T from it) -> <? extends T>\r
    // 'dest' is a CONSUMER (we write T into it) -> <? super T>\r
    public static <T> void copyElements(List<? super T> dest, List<? extends T> src) {\r
        for (T item : src) {\r
            dest.add(item); // Reads from src (Producer) and writes to dest (Consumer)!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: JOSHUA BLOCH'S PECS PRINCIPLE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Producer: List of specific Integers:\r
        List<Integer> integerSource = List.of(10, 20, 30, 40);\r
\r
        // Consumer: List of broad Numbers:\r
        List<Number> numberDestination = new ArrayList<>();\r
\r
        System.out.println(">>> 1. Copying from List<Integer> to List<Number> via PECS:");\r
        copyElements(numberDestination, integerSource);\r
        System.out.println("  Destination List Content : " + numberDestination);\r
\r
        // Consumer: List of universal Objects:\r
        List<Object> objectDestination = new ArrayList<>();\r
        copyElements(objectDestination, integerSource);\r
        System.out.println("  Object Destination Content: " + objectDestination);\r
\r
        System.out.println("\\n>>> JOSHUA BLOCH'S PECS MNEMONIC (Effective Java Item 31):");\r
        System.out.println("  P - Producer");\r
        System.out.println("  E - Extends  (Use '? extends T' when reading data from a parameter)");\r
        System.out.println("  C - Consumer");\r
        System.out.println("  S - Super    (Use '? super T' when writing data into a parameter)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,L=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 9: The PECS Principle\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JOSHUA BLOCH'S PECS PRINCIPLE:\r
   - P - Producer → Extends ('? extends T' for reading).\r
   - C - Consumer → Super ('? super T' for writing).\r
   - If both reading AND writing → exact type '<T>'.\r
   - Maximizes API flexibility for client callers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What does Joshua Bloch's 'PECS' mnemonic stand for in Effective Java Item 31, and when should each wildcard be used?",shortAnswer:"PECS stands for 'Producer Extends, Consumer Super'. 1. Use '? extends T' if a parameterized type represents a 'Producer' (your method reads/extracts items from it). 2. Use '? super T' if a parameterized type represents a 'Consumer' (your method writes/stores items into it). 3. If a parameter is both a producer AND a consumer, do not use wildcards—use exact type parameters ('List<T>').",explanation:"The single most famous and influential API design rule in Java history.",hint:"Producer Extends, Consumer Super; use extends for reading, super for writing, exact type if doing both.",level:"Advanced",codeExample:"public static <T> void copy(List<? super T> dest, List<? extends T> src)"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The PECS Rule"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Joshua Bloch's PECS Principle: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:'"Producer Extends, Consumer Super"'})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master Effective Java Item 31: applying the gold standard PECS rule to design highly flexible, polymorphic enterprise generic APIs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"PecsPrincipleJoshuaBlochDemo.java",highlightLines:[7,10,16,17,18,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"PECS Principle FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:L,title:"Module 006_004 Topic 9: The PECS Principle",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic9_pecs_principle_note.txt"})}),e.jsx(s,{note:"Joshua Bloch's PECS rule is legendary in the Java universe! 'Producer Extends, Consumer Super'! If data is coming out of a collection, use extends; if data is going into a collection, use super! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{C as T,O as a,w as b,A as c,P as d};
