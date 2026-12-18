import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 5: Capacity Rules: Default Initial Capacity (16) & Power of Two Mandate\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
\r
public class HashMapCapacityPowerOfTwoDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: HashMap CAPACITY & POWER OF TWO MANDATE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Requesting non-power-of-two capacity (e.g. 10):\r
        HashMap<Integer, String> customMap = new HashMap<>(10);\r
        customMap.put(1, "Test Entry"); // Triggers table allocation\r
\r
        Field tableField = HashMap.class.getDeclaredField("table");\r
        tableField.setAccessible(true);\r
        Object[] table = (Object[]) tableField.get(customMap);\r
\r
        System.out.println(">>> 1. Capacity Rounding (tableSizeFor()):");\r
        System.out.println("  Requested Capacity : 10");\r
        System.out.println("  Actual Table Length: " + table.length + " (Rounded up to nearest power of 2: 16!)");\r
\r
        System.out.println("\\n>>> WHY CAPACITY MUST ALWAYS BE A POWER OF 2 (2^n):");\r
        System.out.println("  1. If capacity is a power of 2 (e.g., 16 = 0001 0000 in binary):");\r
        System.out.println("     - '(capacity - 1)' becomes a clean bitmask of all 1s (15 = 0000 1111).");\r
        System.out.println("  2. This allows index calculation: 'index = (n - 1) & hash'!");\r
        System.out.println("  3. Bitwise AND '&' executes in 1 CPU clock cycle, whereas modulo '%' takes 20-40 CPU cycles!");\r
        System.out.println("  4. If capacity is NOT a power of 2, bitmasking fails and uneven bucket distribution causes severe collisions.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,r=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 5: Capacity & Power of Two Mandate\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CAPACITY RULES:\r
   - Default: 16 ('1 << 4').\r
   - Max: 2^30 ('1 << 30').\r
   - Any custom capacity is rounded up to next power of 2 via 'tableSizeFor()'.\r
   - Mandatory for bitwise index formula: '(n - 1) & hash'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why MUST the internal table capacity of a 'HashMap' always be a power of two (e.g. 16, 32, 64)?",shortAnswer:"Because when capacity 'n' is a power of two (2^k), '(n - 1)' is a bitmask consisting entirely of 1s in the lower bits (e.g. 16 - 1 = 15 = binary 1111). This allows the JVM to compute bucket indices using the ultra-fast bitwise AND operation '(n - 1) & hash' instead of the slow arithmetic modulo operator 'hash % n'. Bitwise AND executes in a single CPU cycle, dramatically speeding up lookups.",explanation:"Foundational performance optimization in Java HashMap design.",hint:"Allows fast bitwise AND '(n - 1) & hash' which requires n to be a power of 2.",level:"Intermediate",codeExample:"int index = (table.length - 1) & hash; // Requires length to be 2^k"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Power of Two"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Capacity Rules: Default Initial Capacity (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"16"}),") & Power of Two Mandate"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Uncover bitwise hardware acceleration: discovering why HashMap automatically rounds capacities to powers of two (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"tableSizeFor"}),") to enable single-cycle bitmask indexing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"HashMapCapacityPowerOfTwoDemo.java",highlightLines:[7,10,16,17,21,22,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Capacity Rules FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:r,title:"Module 007_005 Topic 5: Capacity & Power of Two",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic5_capacity_power_of_two_note.txt"})}),e.jsx(i,{note:"If you pass 10 to 'new HashMap<>(10)', Java secretly rounds it up to 16! If you pass 20, it rounds it to 32! Capacity is ALWAYS a power of 2 so Java can use bitwise AND instead of slow division! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 6: Load Factor (0.75f) & Threshold Calculation: Balancing Time vs Space\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
\r
public class HashMapLoadFactorThresholdDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: LOAD FACTOR (0.75f) & RESIZE THRESHOLD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HashMap<Integer, String> studentRegister = new HashMap<>(16, 0.75f);\r
\r
        Field thresholdField = HashMap.class.getDeclaredField("threshold");\r
        thresholdField.setAccessible(true);\r
\r
        Field tableField = HashMap.class.getDeclaredField("table");\r
        tableField.setAccessible(true);\r
\r
        // Add 12 elements (Capacity 16 * Load Factor 0.75 = Threshold 12):\r
        for (int i = 1; i <= 12; i++) {\r
            studentRegister.put(i, "Student #" + i);\r
        }\r
\r
        Object[] tableBefore = (Object[]) tableField.get(studentRegister);\r
        int thresholdBefore = (int) thresholdField.get(studentRegister);\r
\r
        System.out.println(">>> 1. State at 12 Elements (At Threshold Boundary):");\r
        System.out.println("  Map Size          : " + studentRegister.size());\r
        System.out.println("  Table Capacity    : " + tableBefore.length);\r
        System.out.println("  Resize Threshold  : " + thresholdBefore);\r
\r
        // Add 13th element -> Triggers immediate table doubling (Resizing to 32):\r
        studentRegister.put(13, "Student #13 (Triggers Resize!)");\r
\r
        Object[] tableAfter = (Object[]) tableField.get(studentRegister);\r
        int thresholdAfter = (int) thresholdField.get(studentRegister);\r
\r
        System.out.println("\\n>>> 2. State at 13 Elements (After Doubling):");\r
        System.out.println("  Map Size          : " + studentRegister.size());\r
        System.out.println("  New Table Capacity: " + tableAfter.length + " (Doubled from 16 -> 32!)");\r
        System.out.println("  New Threshold     : " + thresholdAfter + " (32 * 0.75 = 24)");\r
\r
        System.out.println("\\n>>> WHY 0.75f IS THE OPTIMAL DEFAULT LOAD FACTOR:");\r
        System.out.println("  - Load Factor = (Element Count / Table Capacity).");\r
        System.out.println("  - Higher Load Factor (e.g. 1.0) : Saves memory, but increases bucket collision frequency and lookup latency.");\r
        System.out.println("  - Lower Load Factor (e.g. 0.5)  : Reduces collisions, but wastes large amounts of unused heap array memory.");\r
        System.out.println("  - 0.75 is the mathematically proven sweet spot based on Poisson distribution probability.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 6: Load Factor & Threshold Calculation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOAD FACTOR & THRESHOLD:\r
   - Formula: 'threshold = capacity * loadFactor'.\r
   - Initial: 16 * 0.75 = 12.\r
   - At element 13: table capacity doubles from 16 to 32.\r
   - New threshold: 32 * 0.75 = 24.\r
   - 0.75 balance: Poisson distribution sweet spot for space vs time.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How is the resizing 'threshold' calculated in a HashMap, and why is '0.75f' the default load factor?",shortAnswer:"The resize threshold is calculated as: 'threshold = capacity * loadFactor'. For a default capacity of 16 and load factor of 0.75, threshold is 12 (16 * 0.75). When the 13th element is inserted, HashMap automatically resizes (doubles capacity to 32). '0.75f' provides the optimal statistical balance between time cost (collision search latency) and space cost (unused empty buckets) according to Poisson distribution modeling.",explanation:"Core engineering decision behind Java's hash table architecture.",hint:"threshold = capacity * loadFactor (16 * 0.75 = 12). Resizes upon reaching 13 items.",level:"Intermediate",codeExample:"threshold = (int)(capacity * loadFactor); // 16 * 0.75 = 12"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Load Factor & Threshold"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Load Factor (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"0.75f"}),") & Threshold Calculation: Balancing Time vs Space"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace table growth triggers: calculating capacity thresholds (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"16 * 0.75 = 12"}),") and observing capacity doubling upon the 13th element insertion."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"HashMapLoadFactorThresholdDemo.java",highlightLines:[7,10,16,23,24,30,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Load Factor FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_005 Topic 6: Load Factor & Threshold",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic6_load_factor_threshold_note.txt"})}),e.jsx(i,{note:"Remember: 16 capacity with 0.75 load factor means the table resizes on the 13th element! Capacity doubles to 32, and the new threshold becomes 24! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 7: Key Hash Spreading: XOR Bit-Shift Function ((h = key.hashCode()) ^ (h >>> 16))\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapXorHashSpreadingDemo {\r
\r
    // Exact JDK HashMap Hash Spreading Function:\r
    static int hash(Object key) {\r
        int h;\r
        return (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: HashMap XOR HASH SPREADING FUNCTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String studentKey = "Swadeep-Paul-Barrackpore";\r
        int rawHashCode = studentKey.hashCode();\r
        int spreadHash = hash(studentKey);\r
\r
        System.out.println(">>> 1. Raw HashCode vs Spread Hash:");\r
        System.out.printf("  Raw Key hashCode()      : %d [Binary: %32s]%n", rawHashCode, Integer.toBinaryString(rawHashCode));\r
        System.out.printf("  High Bits Shifted (>>>16): %d [Binary: %32s]%n", (rawHashCode >>> 16), Integer.toBinaryString(rawHashCode >>> 16));\r
        System.out.printf("  Spread Hash (Raw ^ >>>16): %d [Binary: %32s]%n", spreadHash, Integer.toBinaryString(spreadHash));\r
\r
        System.out.println("\\n>>> WHY JAVAC APPLIES '(h ^ (h >>> 16))':");\r
        System.out.println("  1. Table Length is small: When table length is 16, index is computed using ONLY the lowest 4 bits ('(16-1) & hash').");\r
        System.out.println("  2. High-Bit Waste Hazard : Without spreading, bits 16 to 31 would NEVER participate in index calculation!");\r
        System.out.println("  3. XOR Spreading Solution: Shifting right by 16 bits and XORing folds the high-order bits into the low-order bits.");\r
        System.out.println("  4. Massive Collision Reduction: Even if two keys differ only in their upper bits, their bucket indices will now differ!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 7: Hash Spreading Function\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASH SPREADING FUNCTION:\r
   - '(h = key.hashCode()) ^ (h >>> 16)'.\r
   - Null key → hash is 0 (Bucket 0).\r
   - Folds upper 16 bits into lower 16 bits.\r
   - Prevents collisions for keys that differ only in high bits.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why does 'HashMap' use the bit-shift XOR spreading function '((h = key.hashCode()) ^ (h >>> 16))' instead of using 'key.hashCode()' directly?",shortAnswer:"Because table capacities are typically small powers of two (e.g. 16, 32, 64), meaning bucket indexing '(n - 1) & hash' inspects only the lowest 4 to 6 bits of the 32-bit hash. If two distinct keys differ only in their upper 16 bits, they would collide in the exact same bucket. Shifting the upper 16 bits right ('h >>> 16') and XORing them with the lower 16 bits spreads the entropy of the upper bits into the lower bits, dramatically minimizing bucket collisions.",explanation:"Core bit-level engineering optimization in java.util.HashMap.",hint:"Folds high-order 16 bits into low-order 16 bits so high bits participate in small table bitmasking.",level:"Advanced",codeExample:"static final int hash(Object key) { int h; return (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16); }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Hash Spreading"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Key Hash Spreading: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(h ^ (h >>> 16))"})," Spreading Function"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master bitwise entropy distribution: analyzing how right-shifting by 16 bits and XORing incorporates high-order bits into low-order bucket bitmasks to prevent collisions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"HashMapXorHashSpreadingDemo.java",highlightLines:[7,10,11,12,13,20,21,22,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Hash Spreading FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 007_005 Topic 7: Hash Spreading Function",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic7_hash_spreading_function_note.txt"})}),e.jsx(i,{note:"Why '(h ^ (h >>> 16))'? Because when your table has only 16 buckets, Java only looks at the bottom 4 bits! If we didn't shift the top 16 bits down and XOR them, all the uniqueness in the top half of the hash code would be completely wasted! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 8: Bucket Index Calculation: Bitwise AND 'index = (n - 1) & hash' Mathematics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class HashMapBucketIndexCalculationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: BUCKET INDEX CALCULATION '(n - 1) & hash' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int tableLength = 16; // n = 16\r
        int bitmask = tableLength - 1; // n - 1 = 15 (binary: 0000 1111)\r
\r
        String[] keys = {"Swadeep", "Tuhina", "Abhronila", "Debangshu"};\r
\r
        System.out.println(">>> 1. Tracing Index Calculation for Table Length 16 (Bitmask 15):");\r
        for (String key : keys) {\r
            int h = key.hashCode();\r
            int hash = h ^ (h >>> 16);\r
            int index = bitmask & hash; // Equivalent to hash % tableLength, but 30x faster!\r
\r
            System.out.printf("  Key: %-10s | Hash: %10d | (15 & hash) -> Bucket Index: %2d%n",\r
                    key, hash, index);\r
        }\r
\r
        System.out.println("\\n>>> MATHEMATICAL PROOF OF EQUIVALENCE TO MODULO:");\r
        System.out.println("  - When 'n' is a power of 2 (e.g. 16 = 2^4):");\r
        System.out.println("  - '(hash % n)' gives the remainder when dividing by 16 (range 0 to 15).");\r
        System.out.println("  - In binary, dividing by 2^4 is equivalent to dropping all bits except the last 4 bits.");\r
        System.out.println("  - '(15 & hash)' zeroes out all bits above bit 3, preserving EXACTLY the last 4 bits.");\r
        System.out.println("  - Result: '(n - 1) & hash' is 100% mathematically identical to 'hash % n'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 8: Bucket Index Calculation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUCKET INDEX FORMULA:\r
   - 'index = (n - 1) & hash'.\r
   - 'n' is table length (always power of 2).\r
   - Bitmask '(n - 1)' filters lower bits.\r
   - Mathematically identical to 'hash % n'.\r
   - 1 CPU clock cycle vs 20-40 cycles for division.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why is '(n - 1) & hash' mathematically identical to 'hash % n' when 'n' is a power of two?",shortAnswer:"When 'n' is a power of two (e.g. 2^k = 16), the remainder of any integer divided by 2^k consists of the value represented by its lowest 'k' binary bits. The bitmask '(n - 1)' (e.g. 15 = binary 1111) has exactly 'k' trailing 1s. Performing a bitwise AND '&' zeroes out all bits above position 'k-1', retaining only the lowest 'k' bits, which is mathematically identical to 'hash % n', but executes in 1 CPU cycle.",explanation:"Fundamental bitwise arithmetic theorem.",hint:"Bitmasking with 2^k - 1 extracts the lowest k bits, exactly matching the remainder of dividing by 2^k.",level:"Intermediate",codeExample:"int bucket = (16 - 1) & hash; // 15 & hash (Identical to hash % 16)"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bitwise Indexing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Bucket Index Calculation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"index = (n - 1) & hash"})," Mathematics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace low-level bitmask arithmetic: proving why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(n - 1) & hash"})," matches modulo operations while executing in a single CPU clock cycle."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"HashMapBucketIndexCalculationDemo.java",highlightLines:[7,10,13,14,21,22,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Bucket Indexing FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 007_005 Topic 8: Bucket Index Calculation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic8_bucket_index_calculation_note.txt"})}),e.jsx(i,{note:"Modulo '%' is an expensive mathematical division in CPU hardware! By forcing the table size to be 16, 32, 64, etc., Java replaces division with '(15 & hash)', which runs at raw wire speed in 1 clock cycle! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_005: Map Implementations & HashMap Internals\r
 * Topic 9: Collision Resolution: Separate Chaining via Singly Linked List (Node.next)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.HashMap;\r
\r
class CollidingKey {\r
    private final String id;\r
\r
    public CollidingKey(String id) { this.id = id; }\r
\r
    // FORCING HASH COLLISION: Every key returns the identical hashCode 42!\r
    @Override\r
    public int hashCode() { return 42; }\r
\r
    @Override\r
    public boolean equals(Object obj) {\r
        if (this == obj) return true;\r
        if (obj == null || getClass() != obj.getClass()) return false;\r
        CollidingKey other = (CollidingKey) obj;\r
        return this.id.equals(other.id);\r
    }\r
\r
    @Override\r
    public String toString() { return id; }\r
}\r
\r
public class HashMapSeparateChainingDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: SEPARATE CHAINING COLLISION RESOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        HashMap<CollidingKey, String> collisionMap = new HashMap<>();\r
\r
        CollidingKey k1 = new CollidingKey("Key-A");\r
        CollidingKey k2 = new CollidingKey("Key-B");\r
        CollidingKey k3 = new CollidingKey("Key-C");\r
\r
        collisionMap.put(k1, "Value 1 (Barrackpore)");\r
        collisionMap.put(k2, "Value 2 (Naihati)");\r
        collisionMap.put(k3, "Value 3 (Shyamnagar)");\r
\r
        // Inspecting the single collided bucket:\r
        Field tableField = HashMap.class.getDeclaredField("table");\r
        tableField.setAccessible(true);\r
        Object[] table = (Object[]) tableField.get(collisionMap);\r
\r
        int bucketIndex = (16 - 1) & (42 ^ (42 >>> 16));\r
        Object headNode = table[bucketIndex];\r
\r
        System.out.println(">>> 1. Inspecting Collided Bucket #" + bucketIndex + ":");\r
        System.out.println("  Head Node: " + headNode);\r
\r
        // Walking the linked list chain via reflection:\r
        Field nextField = headNode.getClass().getDeclaredField("next");\r
        nextField.setAccessible(true);\r
\r
        Object secondNode = nextField.get(headNode);\r
        Object thirdNode = (secondNode != null) ? nextField.get(secondNode) : null;\r
\r
        System.out.println("  Node 1 -> " + headNode);\r
        System.out.println("  Node 2 -> " + secondNode);\r
        System.out.println("  Node 3 -> " + thirdNode);\r
\r
        System.out.println("\\n>>> SEPARATE CHAINING MECHANICS:");\r
        System.out.println("  1. When two distinct keys hash to the same bucket: Java appends the new node to the tail of the linked list.");\r
        System.out.println("  2. During 'get(key)': Java computes the bucket index, then traverses the list checking 'equals()' on each node.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_005: Map Implementations & HashMap Internals\r
Topic 9: Separate Chaining Collision Resolution\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SEPARATE CHAINING:\r
   - Hash collision → multiple keys map to same bucket.\r
   - Singly linked list linked by 'Node.next'.\r
   - In Java 8+: Collisions appended at TAIL (Java 7 inserted at HEAD).\r
   - In Java 8+: If list reaches 8 nodes, converts to Red-Black Tree.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"How does 'HashMap' resolve collisions when two non-equal keys compute to the exact same bucket index?",shortAnswer:"'HashMap' resolves collisions using 'Separate Chaining'. When a new node maps to an occupied bucket, HashMap traverses the bucket's singly-linked list. If it finds a node with matching hash and 'equals() == true', it updates the value. If no match is found, it appends the new 'Node<K,V>' to the tail of the bucket's linked list.",explanation:"Standard collision resolution technique in Java Collections.",hint:"Separate chaining appends collided nodes to a singly linked list linked via 'Node.next'.",level:"Intermediate",codeExample:"for (Node<K,V> e = p;; ++binCount) { if (e.next == null) { e.next = newNode; break; } }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Separate Chaining"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Collision Handling: Separate Chaining with Singly Linked Lists (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Node.next"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace hash collision resolution: inspecting bucket linked chains via reflection and observing tail-insertion traversal during hash collisions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"HashMapSeparateChainingDemo.java",highlightLines:[7,10,16,17,36,37,44,45,51,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Separate Chaining FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:k,title:"Module 007_005 Topic 9: Separate Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_005_topic9_separate_chaining_note.txt"})}),e.jsx(i,{note:"What happens when two different keys land in the exact same bucket? Java doesn't overwrite anything! It chains them into a linked list using 'node.next'! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{A as T,M as a,v as b,I as c,O as d};
