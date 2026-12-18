import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 0: The java.util.List Interface: Positional Access & Bidirectional ListIterator\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.ListIterator;\r
\r
public class ListInterfacePositionalAccessDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.List & ListIterator - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRankings = new ArrayList<>();\r
        studentRankings.add("Swadeep Paul");\r
        studentRankings.add("Tuhina Das");\r
        studentRankings.add("Abhronila Das");\r
        studentRankings.add("Debangshu Mukherjee");\r
\r
        // 1. Positional Index Modification:\r
        studentRankings.set(1, "Tuhina Das (Gold Medalist)");\r
        System.out.println(">>> 1. Positional Update at Index 1:");\r
        System.out.println("  " + studentRankings);\r
\r
        // 2. Bidirectional Traversal with ListIterator:\r
        System.out.println("\\n>>> 2. Reverse Traversal with ListIterator (hasPrevious / previous):");\r
        ListIterator<String> listIter = studentRankings.listIterator(studentRankings.size()); // Start at end\r
        while (listIter.hasPrevious()) {\r
            int prevIndex = listIter.previousIndex();\r
            String student = listIter.previous();\r
            System.out.printf("  Index [%d] : %s%n", prevIndex, student);\r
        }\r
\r
        // 3. SubList Range View:\r
        List<String> topTwo = studentRankings.subList(0, 2);\r
        System.out.println("\\n>>> 3. SubList View (fromIndex 0 to 2): " + topTwo);\r
\r
        System.out.println("\\n>>> ADVANCED ListIterator CAPABILITIES:");\r
        System.out.println("  1. Bidirectional Movement: 'next()', 'previous()', 'hasNext()', 'hasPrevious()'.");\r
        System.out.println("  2. Index Awareness       : 'nextIndex()' and 'previousIndex()'.");\r
        System.out.println("  3. In-Flight Mutation     : 'set(E)' (replace current) and 'add(E)' (insert at cursor).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 0: List Interface & ListIterator\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIST ITERATOR ESSENTIALS:\r
   - Bidirectional navigation: 'next()' / 'previous()'.\r
   - Index introspection: 'nextIndex()' / 'previousIndex()'.\r
   - In-place mutation: 'set(E)' replaces element, 'add(E)' inserts.\r
   - Initialized at any index: 'list.listIterator(size)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What capabilities does 'ListIterator<E>' provide over a standard 'Iterator<E>' in Java?",shortAnswer:"1. 'Bidirectional Traversal': Can navigate backward using 'hasPrevious()' and 'previous()'. 2. 'Index Reporting': Provides 'nextIndex()' and 'previousIndex()'. 3. 'Element Modification': Can replace elements with 'set(E)' and insert elements at the cursor with 'add(E)' (standard Iterator only allows remove()). 4. 'Custom Start Index': Can start traversal at any index via 'list.listIterator(int index)'.",explanation:"Core list navigation contract unique to java.util.List implementations.",hint:"Supports bidirectional traversal (previous), index reporting, in-flight set/add, and arbitrary starting positions.",level:"Intermediate",codeExample:"ListIterator<String> it = list.listIterator(); while(it.hasNext()) { it.set(it.next().toUpperCase()); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ListIterator Deep Dive"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.List"})," Interface: Positional Access & Bidirectional ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ListIterator"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master advanced list navigation: utilizing bidirectional traversal (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"hasPrevious()"}),"), index-aware cursors, and in-flight modification with ListIterator."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ListInterfacePositionalAccessDemo.java",highlightLines:[7,10,16,17,21,25,26,27,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ListIterator FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 007_002 Topic 0: List Interface & ListIterator",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic0_list_interface_listiterator_note.txt"})}),e.jsx(r,{note:"Standard 'Iterator' can only move forward, but 'ListIterator' can move backward and forward like a shuttle! It also lets you replace items with 'set()' while walking the list! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 1: java.util.ArrayList Internal Mechanics: The Backing Object[] elementData Array\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.lang.reflect.Field;\r
import java.util.ArrayList;\r
\r
public class ArrayListBackingArrayInternalsDemo {\r
\r
    // Inspecting private transient Object[] elementData array via Reflection:\r
    private static void inspectArrayListCapacity(String label, ArrayList<?> list) throws Exception {\r
        Field elementDataField = ArrayList.class.getDeclaredField("elementData");\r
        elementDataField.setAccessible(true);\r
        Object[] elementData = (Object[]) elementDataField.get(list);\r
\r
        System.out.printf("  [%-15s] Size (elements): %-2d | Internal Capacity (elementData.length): %-2d%n",\r
                label, list.size(), (elementData == null ? 0 : elementData.length));\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: ArrayList BACKING ARRAY (elementData) INTERNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Inspecting Initial State (Lazy Allocation):");\r
        ArrayList<String> studentList = new ArrayList<>();\r
        inspectArrayListCapacity("New ArrayList()", studentList); // Points to DEFAULTCAPACITY_EMPTY_ELEMENTDATA (length 0)\r
\r
        System.out.println("\\n>>> 2. Adding First Element (Triggers Expansion to Default 10):");\r
        studentList.add("Swadeep Paul (Barrackpore)");\r
        inspectArrayListCapacity("After 1st Add", studentList); // Expanded to 10!\r
\r
        System.out.println("\\n>>> 3. Adding 9 More Elements (Fills Capacity to 10):");\r
        for (int i = 2; i <= 10; i++) {\r
            studentList.add("Student " + i);\r
        }\r
        inspectArrayListCapacity("After 10 Adds", studentList); // Size = 10, Capacity = 10\r
\r
        System.out.println("\\n>>> 4. Adding 11th Element (Triggers 1.5x Expansion to 15!):");\r
        studentList.add("Student 11 (Triggers Growth)");\r
        inspectArrayListCapacity("After 11th Add", studentList); // Expanded to 15!\r
\r
        System.out.println("\\n>>> WHAT IS 'transient Object[] elementData'?");\r
        System.out.println("  1. The underlying contiguous heap array where ArrayList stores element references.");\r
        System.out.println("  2. 'transient': Marked transient because custom 'writeObject()' serializes only active elements, not empty buffer slots.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 1: ArrayList Backing Array\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYLIST INTERNALS:\r
   - Backed by 'transient Object[] elementData'.\r
   - Initialized to empty array {} until first add.\r
   - First 'add()' expands array to default capacity 10.\r
   - 'transient' prevents serializing empty unused slots.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why is the internal backing array 'transient Object[] elementData' in java.util.ArrayList marked as 'transient'?",shortAnswer:"If 'elementData' were serialized using default Java serialization, all trailing empty buffer slots (e.g. 90 empty null entries in an array of capacity 100 with size 10) would be written to the byte stream, wasting bandwidth and storage. Marking it 'transient' allows ArrayList to provide custom 'writeObject()' and 'readObject()' methods that serialize ONLY the actual active elements ('size').",explanation:"A classic high-performance serialization optimization in the JDK core library.",hint:"Prevents serializing empty unused buffer slots, saving network bandwidth and disk space.",level:"Advanced",codeExample:"transient Object[] elementData; // Custom writeObject serializes only active size"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Backing Array Internals"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.ArrayList"})," Internal Mechanics: The Backing ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Object[] elementData"})," Array"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace internal JVM memory layouts: inspecting the private ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"elementData"})," array via reflection to observe lazy initialization and capacity vs size."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ArrayListBackingArrayInternalsDemo.java",highlightLines:[7,10,14,15,16,25,29,35,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Backing Array FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 007_002 Topic 1: ArrayList Backing Array",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic1_arraylist_backing_array_note.txt"})}),e.jsx(r,{note:"Under the hood, an ArrayList is just a plain Java array ('Object[] elementData') that automatically swaps itself for a larger array whenever it runs out of space! That's why it gives you the speed of an array with the flexibility of a dynamic list! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 2: ArrayList Growth Formula: oldCapacity + (oldCapacity >> 1) = 1.5x Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class ArrayListGrowthFormulaCalculationDemo {\r
\r
    // Simulating JDK ArrayList.grow(int minCapacity) bitwise growth calculation:\r
    public static int calculateNewCapacity(int oldCapacity) {\r
        // Bitwise right-shift (>> 1) is equivalent to integer division by 2:\r
        return oldCapacity + (oldCapacity >> 1);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: ArrayList GROWTH FORMULA (1.5x) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> STEP-BY-STEP CAPACITY EXPANSION PROGRESSION:");\r
        int currentCapacity = 10; // Default capacity after first add\r
        System.out.printf("  Initial Default Capacity : %d%n", currentCapacity);\r
\r
        for (int step = 1; step <= 8; step++) {\r
            int nextCapacity = calculateNewCapacity(currentCapacity);\r
            System.out.printf("  Step %d Expansion : %4d -> %-4d (Formula: %d + (%d >> 1) = %d)%n",\r
                    step, currentCapacity, nextCapacity, currentCapacity, currentCapacity, nextCapacity);\r
            currentCapacity = nextCapacity;\r
        }\r
\r
        System.out.println("\\n>>> WHY JAVA USES A 1.5x GROWTH FACTOR (AND BITWISE >> 1):");\r
        System.out.println("  1. 1.5x vs 2.0x Memory Recycling: A 1.5x growth factor allows previously deallocated array memory blocks to be reused by future allocations in modern garbage collectors!");\r
        System.out.println("  2. Bitwise Right-Shift: 'oldCapacity >> 1' executes in 1 single CPU clock cycle, avoiding expensive division instructions.");\r
        System.out.println("  3. Amortized O(1) Append: Because resizing occurs exponentially less frequently as size grows, appends remain O(1) on average.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 2: ArrayList Growth Formula\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GROWTH FORMULA:\r
   - 'oldCapacity + (oldCapacity >> 1)' = 1.5x growth.\r
   - Bitwise right-shift ('>> 1') = division by 2 in 1 CPU cycle.\r
   - Sequence: 10 → 15 → 22 → 33 → 49 → 73 → 109.\r
   - Enables memory block reuse in JVM garbage collectors.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the exact bitwise growth formula used by java.util.ArrayList in modern JDKs when capacity is exceeded?",shortAnswer:"The exact formula in the JDK source code ('ArrayList.java') is: 'int newCapacity = oldCapacity + (oldCapacity >> 1);'. This grows the capacity by approximately 50% (1.5x) using a bitwise right-shift for maximum CPU execution speed. For example, 10 grows to 15, then 22, 33, 49, 73, and so on.",explanation:"Standard JDK ArrayList internal growth algorithm.",hint:"'oldCapacity + (oldCapacity >> 1)' increases capacity by 1.5x using bitwise shifting.",level:"Intermediate",codeExample:"int newCapacity = oldCapacity + (oldCapacity >> 1); // 10 → 15 → 22 → 33"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Growth Formula (1.5x)"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["ArrayList Growth Formula: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"oldCapacity + (oldCapacity >> 1)"})," (1.5x)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect bitwise growth mathematics: calculating ArrayList capacity expansions, analyzing bitwise right-shift CPU optimization, and understanding JVM memory block recycling."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ArrayListGrowthFormulaCalculationDemo.java",highlightLines:[7,10,11,19,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Growth Formula FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 007_002 Topic 2: ArrayList Growth Formula",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic2_arraylist_growth_formula_note.txt"})}),e.jsx(r,{note:"Why does Java multiply by 1.5 instead of 2.0? Because 1.5x allows the JVM garbage collector to reuse previously discarded memory chunks! Plus, '>> 1' executes in a single CPU cycle! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 3: How ArrayList Expands: Memory Allocation & System.arraycopy() Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Arrays;\r
\r
public class ArrayListExpansionArrayCopyDemo {\r
\r
    // Simulating manual ArrayList growth using Arrays.copyOf & System.arraycopy:\r
    public static class CustomMiniArrayList<E> {\r
        private Object[] data;\r
        private int size = 0;\r
\r
        public CustomMiniArrayList() {\r
            this.data = new Object[4]; // Small initial capacity for demonstration\r
        }\r
\r
        public void add(E element) {\r
            if (size == data.length) {\r
                grow();\r
            }\r
            data[size++] = element;\r
        }\r
\r
        private void grow() {\r
            int oldCapacity = data.length;\r
            int newCapacity = oldCapacity + (oldCapacity >> 1); // 1.5x\r
            System.out.printf("  [EXPANSION TRIGGERED] Allocating new array (Capacity: %d -> %d)...%n", oldCapacity, newCapacity);\r
\r
            // High-speed native memory block copy:\r
            data = Arrays.copyOf(data, newCapacity);\r
        }\r
\r
        public int size() { return size; }\r
        public int capacity() { return data.length; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: HOW ArrayList EXPANDS (System.arraycopy) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CustomMiniArrayList<String> list = new CustomMiniArrayList<>();\r
        System.out.println(">>> 1. Adding Elements and Observing Expansion Points:");\r
\r
        list.add("Swadeep Paul (Barrackpore)");\r
        list.add("Tuhina Das (Naihati)");\r
        list.add("Abhronila Das (Shyamnagar)");\r
        list.add("Debangshu Mukherjee (Ichapur)");\r
        System.out.printf("  Status: Size=%d, Capacity=%d (Buffer Full!)%n", list.size(), list.capacity());\r
\r
        // Adding 5th element triggers grow():\r
        list.add("Student 5 (New Admission)");\r
        System.out.printf("  Status: Size=%d, Capacity=%d (Expanded successfully!)%n", list.size(), list.capacity());\r
\r
        System.out.println("\\n>>> HOW System.arraycopy() ACHIEVES BLAZING SPEED:");\r
        System.out.println("  1. Native C/C++ Implementation: 'System.arraycopy()' is a JVM native intrinsic method.");\r
        System.out.println("  2. Direct SIMD Memory Transfers: Uses CPU vector instructions ('memmove') to transfer memory blocks in parallel.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 3: ArrayList Expansion Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXPANSION MECHANICS:\r
   - Triggered when 'size == data.length'.\r
   - Allocates new array with 'newCapacity'.\r
   - 'Arrays.copyOf()' delegates to 'System.arraycopy()'.\r
   - Native intrinsic uses SIMD/memmove for parallel memory copy.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"How does 'System.arraycopy()' make ArrayList memory reallocation fast enough for production performance?",shortAnswer:"'System.arraycopy()' is a JVM native intrinsic method implemented directly in C/assembly. Rather than iterating through elements one-by-one in Java bytecode, it delegates directly to hardware memory transfer primitives (such as 'memmove' and SIMD vector registers), copying entire blocks of memory in parallel at raw bus speed.",explanation:"JVM intrinsic optimization fundamental to all array-based Java collections.",hint:"It is a native JVM intrinsic calling low-level C memmove for direct block memory transfers.",level:"Intermediate",codeExample:"System.arraycopy(src, 0, dest, 0, length); // Native SIMD block copy"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Expansion & ArrayCopy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How ArrayList Expands: Memory Allocation & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"System.arraycopy()"})," Mechanics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace low-level memory transfers: observing how ArrayList expands its backing array using native ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"System.arraycopy()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Arrays.copyOf()"})," intrinsics."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"ArrayListExpansionArrayCopyDemo.java",highlightLines:[7,10,18,19,24,25,29,39,46]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Expansion FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 007_002 Topic 3: ArrayList Expansion",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic3_arraylist_expansion_note.txt"})}),e.jsx(r,{note:"'System.arraycopy()' is not written in Java—it is written in pure assembly/C! It moves memory blocks using CPU hardware acceleration, which is why resizing an ArrayList takes only a fraction of a millisecond! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 007_002: List Implementations & ArrayList Internals\r
 * Topic 4: ArrayList Performance Characteristics: O(1) Reads, Amortized Appends & O(n) Shifts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ArrayListPerformanceCharacteristicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ArrayList PERFORMANCE & BIG-O PROFILE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> dataset = new ArrayList<>();\r
        for (int i = 0; i < 100000; i++) dataset.add(i);\r
\r
        // 1. O(1) RANDOM ACCESS (get by index):\r
        long t1 = System.nanoTime();\r
        int val = dataset.get(50000); // Direct pointer arithmetic (baseAddress + index * 4 bytes)\r
        long t2 = System.nanoTime();\r
        System.out.printf(">>> 1. O(1) Random Access: Index 50,000 value=%d (%d ns)%n", val, (t2 - t1));\r
\r
        // 2. O(1) AMORTIZED APPEND (add to tail):\r
        long t3 = System.nanoTime();\r
        dataset.add(999999);\r
        long t4 = System.nanoTime();\r
        System.out.printf(">>> 2. O(1) Amortized Append: Tail insertion (%d ns)%n", (t4 - t3));\r
\r
        // 3. O(n) MIDDLE INSERTION / DELETION (Requires shifting elements):\r
        long t5 = System.nanoTime();\r
        dataset.add(0, -1); // Shifting 100,000 elements right!\r
        long t6 = System.nanoTime();\r
        System.out.printf(">>> 3. O(n) Head Insertion: Shifted all elements right (%d ns)%n", (t6 - t5));\r
\r
        System.out.println("\\n>>> ArrayList TIME COMPLEXITY SUMMARY:");\r
        System.out.println("+-----------------------------+-------------------+--------------------------------------------+");\r
        System.out.println("| Operation                   | Time Complexity   | Mechanics                                  |");\r
        System.out.println("+-----------------------------+-------------------+--------------------------------------------+");\r
        System.out.println("| get(index) / set(index)     | O(1)              | Direct pointer arithmetic                  |");\r
        System.out.println("| add(element) [tail append]  | O(1) Amortized    | O(1) normal, O(n) on rare array resize     |");\r
        System.out.println("| add(index, e) / remove(i)   | O(n)              | Requires System.arraycopy() memory shifts  |");\r
        System.out.println("| contains(e) / indexOf(e)    | O(n)              | Linear sequential scan                     |");\r
        System.out.println("+-----------------------------+-------------------+--------------------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_002: List Implementations & ArrayList Internals\r
Topic 4: ArrayList Performance Characteristics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BIG-O TIME COMPLEXITY:\r
   - get(i) / set(i, val) → O(1) instant pointer arithmetic.\r
   - add(tail) → O(1) amortized.\r
   - add(0, val) / remove(0) → O(n) due to arraycopy shifts.\r
   - contains(obj) → O(n) linear scan.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"Why is 'get(index)' an O(1) constant time operation in ArrayList, while 'add(0, element)' is O(n)?",shortAnswer:"'get(index)' is O(1) because ArrayList is backed by a contiguous memory array; the JVM computes the memory address instantly via formula 'baseAddress + (index * referenceSize)'. In contrast, 'add(0, element)' is O(n) because inserting at index 0 requires shifting all existing 'n' elements one slot to the right via 'System.arraycopy()'.",explanation:"Fundamental trade-off of contiguous memory array data structures.",hint:"Contiguous array memory enables direct index calculation; head insertion requires shifting all n elements.",level:"Intermediate",codeExample:'list.get(500); // O(1) address lookup | list.add(0, "First"); // O(n) memory shift'}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Performance Profile"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["ArrayList Performance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(1)"})," Random Access, Amortized Appends & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"O(n)"})," Shifts"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze Big-O performance metrics: benchmarking constant-time pointer reads (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),"), amortized append efficiency, and element shifting overhead during middle insertions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"ArrayListPerformanceCharacteristicsDemo.java",highlightLines:[7,10,16,17,22,23,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ArrayList Performance FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 007_002 Topic 4: ArrayList Performance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_002_topic4_arraylist_performance_note.txt"})}),e.jsx(r,{note:"If you need to look up elements by index all day long, ArrayList is unbeatable! It accesses any index in O(1) instant time because memory is contiguous! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{T,k as a,N as b,O as c,E as d};
