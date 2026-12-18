import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 0: The java.util.Queue Interface: FIFO Task & Message Processing Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Queue;\r
\r
public class QueueFifoTaskProcessingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.Queue FIFO PROCESSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Queue<String> studentHelpdesk = new ArrayDeque<>();\r
\r
        // Enqueue tasks in chronological order (FIFO):\r
        studentHelpdesk.offer("Ticket #101: Swadeep Paul (Barrackpore - Fee Query)");\r
        studentHelpdesk.offer("Ticket #102: Tuhina Das (Naihati - Course Certificate)");\r
        studentHelpdesk.offer("Ticket #103: Abhronila Das (Shyamnagar - Lab Access)");\r
\r
        System.out.println(">>> 1. Helpdesk Queue State:");\r
        System.out.println("  Queue Size : " + studentHelpdesk.size());\r
        System.out.println("  Next in line to be served (peek()): " + studentHelpdesk.peek());\r
\r
        // Dequeue tasks in strict First-In First-Out sequence:\r
        System.out.println("\\n>>> 2. Dispatching Tasks in FIFO Sequence:");\r
        while (!studentHelpdesk.isEmpty()) {\r
            String activeTicket = studentHelpdesk.poll(); // Retrieves and removes head\r
            System.out.println("  [DISPATCHED] Serving: " + activeTicket);\r
        }\r
\r
        System.out.println("\\n>>> FINAL STATE: Queue is empty: " + studentHelpdesk.isEmpty());\r
\r
        System.out.println("\\n>>> THE FIFO QUEUE CONTRACT:");\r
        System.out.println("  1. First-In, First-Out: Elements are processed in exact arrival sequence.");\r
        System.out.println("  2. Head & Tail Access : Insertions happen at the TAIL; extractions happen at the HEAD.");\r
        System.out.println("  3. Buffer Pipeline    : Ideal for asynchronous messaging, thread dispatching, and printer queues.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 0: java.util.Queue FIFO Processing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. QUEUE CONTRACT:\r
   - FIFO: First-In, First-Out sequence.\r
   - Insertions at TAIL; removals at HEAD.\r
   - Ideal for task scheduling, job queues, and message dispatching.\r
   - Default recommended implementation: 'ArrayDeque'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is the primary operational ordering guaranteed by the 'java.util.Queue' interface for standard implementations?",shortAnswer:"The 'java.util.Queue' interface guarantees 'FIFO' (First-In, First-Out) ordering for standard implementations (like ArrayDeque and LinkedList). Elements are appended to the 'tail' of the queue and extracted from the 'head' of the queue in strict chronological arrival sequence.",explanation:"Core ordering principle of the Queue interface.",hint:"First-In First-Out (FIFO) where elements are added at the tail and removed from the head.",level:"Beginner",codeExample:'Queue<String> q = new ArrayDeque<>(); q.offer("First"); String s = q.poll();'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"FIFO Processing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Queue"})," Interface: FIFO Task & Message Buffering"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master linear buffering architecture: implementing First-In First-Out (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"FIFO"}),") queue dispatchers with tail ingestion and head processing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"QueueFifoTaskProcessingDemo.java",highlightLines:[7,10,16,17,18,23,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Queue FIFO FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 007_004 Topic 0: Queue FIFO Processing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic0_queue_fifo_processing_note.txt"})}),e.jsx(a,{note:"A Queue is like standing in line at the Barrackpore railway ticket counter! The first person in line is the first person served (FIFO)! In Java, we use 'offer()' to join the line and 'poll()' to serve and leave! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 1: The 2 Method Families of Queue: Exceptions vs Special-Value Handling\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
public class QueueTwoMethodFamiliesOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 2 METHOD FAMILIES OF java.util.Queue - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE QUEUE API MATRIX (2 ERROR HANDLING STRATEGIES):");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Operation Type    | Throws Exception on Fail  | Returns Special Value     |");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Insert (at Tail)  | add(e)                    | offer(e) -> false         |");\r
        System.out.println("| Remove (at Head)  | remove()                  | poll()  -> null           |");\r
        System.out.println("| Examine (at Head) | element()                 | peek()  -> null           |");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
\r
        System.out.println("\\n>>> WHEN TO USE EACH METHOD FAMILY:");\r
        System.out.println("  1. Use 'offer() / poll() / peek()' for bounded, concurrent, and high-throughput pipelines where failures are normal.");\r
        System.out.println("  2. Use 'add() / remove() / element()' when failures represent illegal program states that should abort execution.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 1: 2 Method Families of Queue\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. QUEUE METHOD FAMILIES:\r
   - Insert  : 'add(e)' (Exception) vs 'offer(e)' (false).\r
   - Remove  : 'remove()' (Exception) vs 'poll()' (null).\r
   - Examine : 'element()' (Exception) vs 'peek()' (null).\r
   - Best practice: Prefer 'offer()', 'poll()', and 'peek()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Summarize the 2 method families provided on the 'java.util.Queue' interface for Insert, Remove, and Examine operations.",shortAnswer:"1. 'Throws Exception': 'add(e)' throws IllegalStateException if full; 'remove()' throws NoSuchElementException if empty; 'element()' throws NoSuchElementException if empty. 2. 'Returns Special Value': 'offer(e)' returns 'false' if full; 'poll()' returns 'null' if empty; 'peek()' returns 'null' if empty.",explanation:"Fundamental design duality in the Java Queue specification.",hint:"Exception family (add, remove, element) vs Special Value family (offer, poll, peek).",level:"Beginner",codeExample:"boolean ok = q.offer(e); // Safe special value | q.add(e); // Throws exception if full"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"2 Method Families"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 2 Method Families of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Queue"}),": Exceptions vs Special Values"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master Queue API taxonomy: comparing exception-throwing methods (",e.jsx("code",{className:"text-rose-400 font-mono",children:"add"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"remove"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"element"}),") against safe special-value methods (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"offer"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"poll"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"peek"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"QueueTwoMethodFamiliesOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"2 Method Families FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 007_004 Topic 1: 2 Method Families of Queue",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic1_two_method_families_queue_note.txt"})}),e.jsx(a,{note:"Never confuse 'poll()' with 'remove()'! 'poll()' returns null if the queue is empty so your server keeps running smoothly; 'remove()' throws a NoSuchElementException that will crash your thread if uncaught! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 2: Exception-Throwing Queue Methods: add(e), remove(), and element()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.NoSuchElementException;\r
import java.util.Queue;\r
import java.util.concurrent.ArrayBlockingQueue;\r
\r
public class QueueExceptionThrowingMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: EXCEPTION-THROWING QUEUE METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Calling remove() on an EMPTY Queue throws NoSuchElementException:\r
        Queue<String> emptyQueue = new ArrayDeque<>();\r
        System.out.println(">>> 1. Invoking remove() on empty queue:");\r
        try {\r
            emptyQueue.remove();\r
        } catch (NoSuchElementException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] remove() threw NoSuchElementException!");\r
        }\r
\r
        // 2. Calling element() on an EMPTY Queue throws NoSuchElementException:\r
        System.out.println("\\n>>> 2. Invoking element() on empty queue:");\r
        try {\r
            emptyQueue.element();\r
        } catch (NoSuchElementException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] element() threw NoSuchElementException!");\r
        }\r
\r
        // 3. Calling add() on a FULL Bounded Queue throws IllegalStateException:\r
        Queue<Integer> boundedQueue = new ArrayBlockingQueue<>(2); // Max capacity 2\r
        boundedQueue.add(101);\r
        boundedQueue.add(102);\r
\r
        System.out.println("\\n>>> 3. Invoking add() on full bounded queue (Capacity 2):");\r
        try {\r
            boundedQueue.add(103); // Overflow!\r
        } catch (IllegalStateException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] add() threw IllegalStateException (Queue full)!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 2: Exception-Throwing Queue Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXCEPTION-THROWING METHODS:\r
   - 'remove()' → throws 'NoSuchElementException' if empty.\r
   - 'element()' → throws 'NoSuchElementException' if empty.\r
   - 'add(e)' → throws 'IllegalStateException' if bounded queue is full.\r
   - Use when failure indicates a critical defect in application logic.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What specific runtime exceptions are thrown by 'Queue.remove()', 'Queue.element()', and 'Queue.add()' when operations fail?",shortAnswer:"1. 'remove()': throws 'NoSuchElementException' if the queue is empty. 2. 'element()': throws 'NoSuchElementException' if the queue is empty. 3. 'add(e)': throws 'IllegalStateException' ('Queue full') if called on a bounded queue that has reached its maximum capacity.",explanation:"Exact exception specifications defined in java.util.Queue Javadoc.",hint:"remove/element throw NoSuchElementException when empty; add throws IllegalStateException when full.",level:"Intermediate",codeExample:"try { q.remove(); } catch (NoSuchElementException e) { /* empty */ }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Exception Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Exception-Throwing Methods: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"add()"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"remove()"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"element()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace runtime exception triggers: examining ",e.jsx("code",{className:"text-rose-300 font-mono",children:"NoSuchElementException"})," on empty extraction and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"IllegalStateException"})," on bounded queue capacity saturation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"QueueExceptionThrowingMethodsDemo.java",highlightLines:[7,10,16,17,24,25,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exception Queue Methods FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 007_004 Topic 2: Exception-Throwing Queue Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic2_exception_queue_methods_note.txt"})}),e.jsx(a,{note:"If you call 'remove()' on an empty queue, Java throws NoSuchElementException immediately! That's why high-performance server apps prefer 'poll()', which quietly returns null without paying the heavy cost of generating stack traces! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 3: Safe Special-Value Queue Methods: offer(e), poll(), and peek()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.ArrayDeque;\r
import java.util.Queue;\r
import java.util.concurrent.ArrayBlockingQueue;\r
\r
public class QueueSpecialValueMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: SPECIAL-VALUE QUEUE METHODS (offer, poll, peek) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. poll() on EMPTY Queue returns null (NO Exception):\r
        Queue<String> emptyQueue = new ArrayDeque<>();\r
        String polledItem = emptyQueue.poll(); // Returns null safely!\r
        String peekedItem = emptyQueue.peek(); // Returns null safely!\r
\r
        System.out.println(">>> 1. Inspecting Empty Queue via Special-Value APIs:");\r
        System.out.println("  poll() result : " + polledItem + " (Safe null return, zero exceptions)");\r
        System.out.println("  peek() result : " + peekedItem + " (Safe null return, zero exceptions)");\r
\r
        // 2. offer() on a FULL Bounded Queue returns false (NO Exception):\r
        Queue<Integer> boundedQueue = new ArrayBlockingQueue<>(2);\r
        boolean inserted1 = boundedQueue.offer(101);\r
        boolean inserted2 = boundedQueue.offer(102);\r
        boolean insertedOverflow = boundedQueue.offer(103); // Returns false!\r
\r
        System.out.println("\\n>>> 2. Ingesting into Bounded Queue (Capacity 2):");\r
        System.out.println("  offer(101) status      : " + inserted1);\r
        System.out.println("  offer(102) status      : " + inserted2);\r
        System.out.println("  offer(103) on full cap : " + insertedOverflow + " (Gracefully returned false!)");\r
\r
        // 3. Normal Workflow:\r
        System.out.println("\\n>>> 3. Processing Bounded Queue:");\r
        while (boundedQueue.peek() != null) {\r
            System.out.println("  Peeked next: " + boundedQueue.peek() + " | Polled: " + boundedQueue.poll());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 3: Special-Value Queue Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SPECIAL-VALUE METHODS:\r
   - 'offer(e)' → returns 'false' if bounded queue is full.\r
   - 'poll()' → returns 'null' if queue is empty.\r
   - 'peek()' → returns 'null' without removing head.\r
   - Zero exception allocation overhead; high throughput standard.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Why are 'offer()', 'poll()', and 'peek()' overwhelmingly preferred in concurrent, network, and high-performance Java applications?",shortAnswer:"Because creating and throwing Java exceptions incurs severe CPU and memory performance penalties (allocating exception objects, capturing stack traces, and unwinding the JVM execution stack). Returning special values ('false' on full, 'null' on empty) allows algorithms to handle buffer states using lightweight branch checks (e.g. 'if (item == null)'), achieving maximum throughput.",explanation:"Fundamental performance guideline for Java concurrency and messaging architectures.",hint:"Avoids the heavy JVM performance penalty of creating and unwinding exception stack traces.",level:"Intermediate",codeExample:"Task t = queue.poll(); if (t != null) { process(t); } // Zero exception overhead"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Special Value Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Special-Value Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"offer()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"poll()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"peek()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build high-throughput queue consumers: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"offer(e)"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"poll()"}),", and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"peek()"})," for zero-exception buffer management."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"QueueSpecialValueMethodsDemo.java",highlightLines:[7,10,16,17,24,25,26,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Special-Value Methods FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 007_004 Topic 3: Special-Value Queue Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic3_special_value_queue_methods_note.txt"})}),e.jsx(a,{note:"'poll()' and 'offer()' are the industry standard in production microservices and concurrency! If you want clean, lightning-fast code that never crashes on empty queues, always use special-value methods! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 007_004: Queue, Deque & PriorityQueue\r
 * Topic 4: java.util.PriorityQueue: Elements Ordered by Priority (Comparable vs Comparator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collections;\r
\r
import java.util.Comparator;\r
import java.util.PriorityQueue;\r
import java.util.Queue;\r
\r
class PatientEmergencyToken implements Comparable<PatientEmergencyToken> {\r
    private final String patientName;\r
    private final int severityLevel; // 1 (Critical ICU) to 5 (Routine)\r
\r
    public PatientEmergencyToken(String patientName, int severityLevel) {\r
        this.patientName = patientName;\r
        this.severityLevel = severityLevel;\r
    }\r
\r
    public String getPatientName() { return patientName; }\r
    public int getSeverityLevel() { return severityLevel; }\r
\r
    // Natural Ordering: Lower severity number = Higher emergency priority!\r
    @Override\r
    public int compareTo(PatientEmergencyToken other) {\r
        return Integer.compare(this.severityLevel, other.severityLevel);\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("Patient[%-12s, Severity=%d]", patientName, severityLevel);\r
    }\r
}\r
\r
public class PriorityQueueNaturalVsCustomDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PriorityQueue ORDERING & DISPATCHING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. NATURAL ORDERING (Min-Heap: lowest severity number first):\r
        Queue<PatientEmergencyToken> triageQueue = new PriorityQueue<>();\r
        triageQueue.offer(new PatientEmergencyToken("Debangshu", 4)); // Routine\r
        triageQueue.offer(new PatientEmergencyToken("Swadeep", 1));   // Critical ICU!\r
        triageQueue.offer(new PatientEmergencyToken("Tuhina", 2));    // Urgent\r
        triageQueue.offer(new PatientEmergencyToken("Abhronila", 1)); // Critical ICU!\r
\r
        System.out.println(">>> 1. Hospital Emergency Triage Dispatch (Lowest Severity Number First):");\r
        while (!triageQueue.isEmpty()) {\r
            System.out.println("  [DOCTOR DISPATCHED] -> " + triageQueue.poll());\r
        }\r
\r
        // 2. CUSTOM ORDERING (Alphabetical Patient Name):\r
        Queue<PatientEmergencyToken> nameQueue = new PriorityQueue<>(Comparator.comparing(PatientEmergencyToken::getPatientName));\r
        nameQueue.offer(new PatientEmergencyToken("Swadeep", 1));\r
        nameQueue.offer(new PatientEmergencyToken("Abhronila", 1));\r
        nameQueue.offer(new PatientEmergencyToken("Tuhina", 2));\r
\r
        System.out.println("\\n>>> 2. Alphabetical Name Dispatch (Custom Comparator):");\r
        while (!nameQueue.isEmpty()) {\r
            System.out.println("  [REGISTRATION DISPATCH] -> " + nameQueue.poll());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 007_004: Queue, Deque & PriorityQueue\r
Topic 4: PriorityQueue Ordering\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRIORITY QUEUE CONTRACT:\r
   - Ordered by priority (Min-Heap by default).\r
   - Natural order: implements 'Comparable<T>'.\r
   - Custom order: pass 'Comparator<T>'.\r
   - 'poll()' extracts minimum element in O(log n).\r
   - For-each iteration does NOT guarantee sorted order (use poll()).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"How does 'java.util.PriorityQueue' order elements, and why does iterating with a for-each loop NOT print elements in sorted order?",shortAnswer:"'PriorityQueue' orders elements using a Binary Min-Heap (based on 'Comparable' or a 'Comparator'). The head of the queue is always the minimum (highest priority) element. However, iterating with a for-each loop traverses the internal heap array directly, which is partially ordered according to heap invariants, not globally sorted. Elements are extracted in true priority order ONLY when calling 'poll()' repeatedly.",explanation:"Classic interview trap on heap data structures in Java.",hint:"Backed by a Min-Heap; only repeated poll() extracts elements in exact sorted order, not for-each iteration.",level:"Intermediate",codeExample:"while(!pq.isEmpty()) { System.out.println(pq.poll()); } // Correct sorted extraction"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 007_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Priority Ordering"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.PriorityQueue"}),": Priority Ordering (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Comparable"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Comparator"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Implement priority-based scheduling: constructing task dispatchers that order elements by natural severity (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Comparable"}),") or custom criteria."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"PriorityQueueNaturalVsCustomDemo.java",highlightLines:[7,10,21,22,38,39,40,41,46,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"PriorityQueue Ordering FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 007_004 Topic 4: PriorityQueue Ordering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"007_004_topic4_priorityqueue_ordering_note.txt"})}),e.jsx(a,{note:"Think of PriorityQueue as a hospital emergency ward! Even if a routine patient arrives first, an emergency patient will be jumped to the front of the queue automatically! That is Min-Heap prioritization! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{w as T,I as a,O as b,P as c,A as d};
