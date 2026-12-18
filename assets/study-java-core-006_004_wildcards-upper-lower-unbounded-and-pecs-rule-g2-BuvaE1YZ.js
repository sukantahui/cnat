import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 10: Deconstructing java.util.Collections.copy() using PECS Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
\r
public class CollectionsCopyPecsDeconstructionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: DECONSTRUCTING Collections.copy() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Source list (Producer of Integers):\r
        List<Integer> integerSource = List.of(101, 102, 103, 104);\r
\r
        // Destination list (Consumer capable of holding Numbers):\r
        List<Number> numberDestination = new ArrayList<>(Collections.nCopies(4, 0));\r
\r
        System.out.println(">>> 1. State Before Collections.copy():");\r
        System.out.println("  Source (List<Integer>) : " + integerSource);\r
        System.out.println("  Dest   (List<Number>)  : " + numberDestination);\r
\r
        // Invoking JDK java.util.Collections.copy():\r
        // Signature: public static <T> void copy(List<? super T> dest, List<? extends T> src)\r
        Collections.copy(numberDestination, integerSource);\r
\r
        System.out.println("\\n>>> 2. State After Collections.copy():");\r
        System.out.println("  Dest (Copied Numbers)  : " + numberDestination);\r
\r
        System.out.println("\\n>>> ARCHITECTURAL BREAKDOWN OF Collections.copy():");\r
        System.out.println("  - 'src' is 'List<? extends T>': Acts as a Producer. Can pass List<Integer> when T=Number.");\r
        System.out.println("  - 'dest' is 'List<? super T>': Acts as a Consumer. Can pass List<Number> or List<Object>.");\r
        System.out.println("  - Without PECS wildcards, Collections.copy would require EXACT identical type matches (e.g. List<T> to List<T>), breaking flexibility!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,a=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 10: Deconstructing Collections.copy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. Collections.copy DECONSTRUCTION:\r
   - 'public static <T> void copy(List<? super T> dest, List<? extends T> src)'.\r
   - 'src' produces data of type 'T' (extends).\r
   - 'dest' consumes data of type 'T' (super).\r
   - Enables copying 'List<Integer>' into 'List<Number>' or 'List<Object>'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"How does the signature 'Collections.copy(List<? super T> dest, List<? extends T> src)' demonstrate maximum API flexibility?",shortAnswer:"Without wildcards ('copy(List<T> dest, List<T> src)'), copying a 'List<Integer>' into a 'List<Number>' would fail compilation due to invariance. By applying PECS, 'src' is declared as '? extends T' (Producer) and 'dest' is declared as '? super T' (Consumer). When T=Integer, src can be 'List<Integer>' and dest can be 'List<Number>' or 'List<Object>', providing total polymorphic flexibility.",explanation:"Standard design pattern found throughout java.util.Collections and java.util.stream.",hint:"Allows copying from specialized subtypes (List<Integer>) into generalized supertypes (List<Number>).",level:"Advanced",codeExample:"Collections.copy(numberList, integerList); // Works seamlessly via PECS!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Collections.copy Case Study"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Deconstructing ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections.copy()"})," using the PECS Principle"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect production JDK library signatures: examining how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collections.copy(List<? super T>, List<? extends T>)"})," achieves maximum cross-type collection interoperability."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"CollectionsCopyPecsDeconstructionDemo.java",highlightLines:[7,10,16,17,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collections.copy FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:a,title:"Module 006_004 Topic 10: Collections.copy Deconstruction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic10_collections_copy_note.txt"})}),e.jsx(s,{note:"Look at the JDK source code for 'Collections.copy()'! The source is declared with '<? extends T>' and destination with '<? super T>'! That is Joshua Bloch's PECS rule at work inside the Java runtime! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 11: Wildcard Capture & Private Generic Helper Methods (Fixing CAP#1 Errors)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class WildcardCaptureHelperMethodDemo {\r
\r
    // PUBLIC API: Uses clean Wildcard 'List<?>' for client simplicity:\r
    public static void reverseList(List<?> list) {\r
        // Direct mutation: list.set(0, list.get(0)) -> FAILS with 'capture#1-of ? cannot be applied to ?'!\r
        // Fix: Delegate to a private generic HELPER METHOD to CAPTURE the wildcard type!\r
        reverseHelper(list);\r
    }\r
\r
    // PRIVATE HELPER METHOD: Captures the wildcard type as concrete type parameter '<T>':\r
    private static <T> void reverseHelper(List<T> list) {\r
        int left = 0;\r
        int right = list.size() - 1;\r
        while (left < right) {\r
            T temp = list.get(left);\r
            list.set(left, list.get(right));\r
            list.set(right, temp);\r
            left++;\r
            right--;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: WILDCARD CAPTURE & HELPER METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> trainees = new ArrayList<>(List.of("Swadeep", "Tuhina", "Abhronila", "Debangshu"));\r
        System.out.println(">>> 1. Original Trainee List : " + trainees);\r
\r
        reverseList(trainees);\r
        System.out.println(">>> 2. Reversed Trainee List : " + trainees);\r
\r
        System.out.println("\\n>>> WHAT IS WILDCARD CAPTURE?");\r
        System.out.println("  1. The compiler infers a specific, anonymous type for the wildcard (denoted as 'capture#1-of ?').");\r
        System.out.println("  2. When modifying the collection in-place, the compiler cannot ensure 'get()' matches 'set()'.");\r
        System.out.println("  3. A private generic helper method captures the wildcard into a named parameter '<T>', allowing safe mutation!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 11: Wildcard Capture & Helper Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WILDCARD CAPTURE PATTERN:\r
   - Public API uses clean 'List<?>'.\r
   - In-place mutation triggers compiler CAP#1 capture errors.\r
   - Private generic helper: 'private static <T> void helper(List<T> list)'.\r
   - Captures anonymous '?' into named 'T', enabling get/set operations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is a 'Wildcard Capture Error' (e.g. 'capture#1-of ? cannot be converted to...'), and how is it resolved?",shortAnswer:"A Wildcard Capture Error occurs when code attempts to set an element read from 'List<?>' back into the same list ('list.set(i, list.get(j))'). The compiler creates an anonymous captured type ('CAP#1') and cannot prove that the read type matches the write constraint. The canonical solution is to create a private generic helper method '<T> void helper(List<T> list)' that binds the wildcard to a concrete named type variable 'T'.",explanation:"Effective Java Item 31: Use a private helper method to capture wildcards.",hint:"Create a private generic helper method '<T> void helper(List<T> list)' to capture the anonymous wildcard type.",level:"Advanced",codeExample:"public void swap(List<?> l) { swapHelper(l); } private <T> void swapHelper(List<T> l) { ... }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Wildcard Capture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Wildcard Capture & Helper Methods: Fixing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"CAP#1"})," Capture Errors"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Resolve wildcard capture compiler errors: designing private generic helper methods (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<T> void helper(List<T>)"}),") to bind anonymous wildcards during in-place collection mutation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"WildcardCaptureHelperMethodDemo.java",highlightLines:[7,10,13,14,17,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Wildcard Capture FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 006_004 Topic 11: Wildcard Capture & Helper Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic11_wildcard_capture_helper_note.txt"})}),e.jsx(s,{note:"When the compiler throws a mysterious error about 'capture#1 of ?', don't panic! Just write a private helper method with '<T>' and delegate the work to it! The helper method captures the wildcard and solves the issue instantly! — Sukanta Hui"})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 12: API Design Guidelines: Type Parameters (<T>) vs Wildcards (?) (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ApiDesignTypeParamsVsWildcardsCapstoneDemo {\r
\r
    // SCENARIO 1: USE TYPE PARAMETERS (<T>) when return type depends on input, or multiple params share the same type:\r
    public static <T> T getFirstElement(List<T> list) {\r
        return list.isEmpty() ? null : list.get(0);\r
    }\r
\r
    // SCENARIO 2: USE WILDCARDS (?) when the method only accesses collection services without returning T:\r
    public static void printSummary(List<?> list) {\r
        System.out.println("  Collection Summary: Size=" + list.size());\r
    }\r
\r
    // SCENARIO 3: USE PECS WILDCARDS for input parameters representing Producers or Consumers:\r
    public static <T> void appendAll(List<? super T> destination, List<? extends T> source) {\r
        destination.addAll(source);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: API DESIGN GUIDELINES (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentBatch = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das");\r
        List<Object> masterRegistry = new ArrayList<>();\r
\r
        System.out.println(">>> 1. Invoking Type Parameter Method (Preserves exact String return type):");\r
        String first = getFirstElement(studentBatch);\r
        System.out.println("  First Student: " + first);\r
\r
        System.out.println("\\n>>> 2. Invoking Wildcard Summary (Clean universal signature):");\r
        printSummary(studentBatch);\r
\r
        System.out.println("\\n>>> 3. Invoking PECS appendAll (Flexible cross-type collection append):");\r
        appendAll(masterRegistry, studentBatch);\r
        System.out.println("  Master Registry Content: " + masterRegistry);\r
\r
        System.out.println("\\n>>> 3 GOLDEN RULES FOR API DESIGNERS (Effective Java):");\r
        System.out.println("  1. Return Types: NEVER use wildcard types in method return values (e.g. avoid 'List<? extends Number> get()').");\r
        System.out.println("  2. Input Parameters: USE wildcards on input parameters to maximize flexibility (PECS).");\r
        System.out.println("  3. Single-Use Types: If a type parameter appears only once in the method signature, replace it with a wildcard '?'.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 006_004 WILDCARDS & THE PECS PRINCIPLE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 12: API Design Guidelines Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 006_004 SUMMARY:\r
   - Invariant generics: 'List<String>' is NOT 'List<Object>'.\r
   - 'List<?>': Unbounded unknown type; read as Object, write only null.\r
   - 'List<? extends T>': Upper bounded (Covariant Producer); read as T.\r
   - 'List<? super T>': Lower bounded (Contravariant Consumer); write as T.\r
   - PECS Principle: Producer Extends, Consumer Super.\r
   - Wildcard capture: private generic helper method '<T>'.\r
   - API Design: Wildcards for input params, NEVER for return types!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why should API designers NEVER use wildcard types (e.g. 'List<? extends Number>') as method return types in Java?",shortAnswer:"Using wildcards in return types forces client calling code to use wildcard types as well, cluttering client code and stripping callers of the ability to use concrete type methods or write to the returned collection. Return types should always be explicit, concrete types (e.g. 'List<Number>' or 'List<T>') to give clients full access without wildcard restrictions.",explanation:"Effective Java Item 31: Do not use wildcard types as return types.",hint:"Wildcard return types force callers to deal with wildcards; return types should be concrete.",level:"Advanced",codeExample:"public List<Number> getNumbers() // Good | public List<? extends Number> getNumbers() // Bad API Design"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"API Design Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["API Design Guidelines: Type Parameters (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"<T>"}),") vs Wildcards (",e.jsx("code",{className:"text-sky-400 font-mono",children:"?"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize generic API design principles: choosing between explicit type parameters and wildcards, and adhering to Effective Java rules for method return types."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ApiDesignTypeParamsVsWildcardsCapstoneDemo.java",highlightLines:[7,10,13,14,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"API Design FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 006_004 Topic 12: API Design Guidelines",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic12_api_design_guidelines_note.txt"})}),e.jsx(s,{note:"Congratulations on completing Module 006_004! You have mastered Invariance, Unbounded Wildcards, Upper Bounds (Covariance), Lower Bounds (Contravariance), the PECS Principle, Wildcard Capture, and API design best practices! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));export{C as T,S as a,v as b};
