import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 5: Writing a Bulletproof equals() Method Step-by-Step\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.util.Objects;\r
\r
public class BulletproofEqualsStepByStepDemo {\r
\r
    public static class TraineeRecord {\r
        private final int rollNumber;\r
        private final String fullName;\r
        private final double gpaScore;\r
\r
        public TraineeRecord(int roll, String name, double gpa) {\r
            this.rollNumber = roll;\r
            this.fullName = name;\r
            this.gpaScore = gpa;\r
        }\r
\r
        // ====================================================================\r
        // THE 4-STEP BULLETPROOF equals() TEMPLATE:\r
        // ====================================================================\r
        @Override\r
        public boolean equals(Object obj) {\r
            // STEP 1: Fast identity check (Are they the exact same reference in RAM?)\r
            if (this == obj) return true;\r
\r
            // STEP 2: Null check & exact Class type check (Guarantees Symmetry!)\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
\r
            // STEP 3: Safe Downcast to current class type\r
            TraineeRecord other = (TraineeRecord) obj;\r
\r
            // STEP 4: Compare all significant fields using Double.compare and Objects.equals\r
            return this.rollNumber == other.rollNumber &&\r
                   Double.compare(this.gpaScore, other.gpaScore) == 0 &&\r
                   Objects.equals(this.fullName, other.fullName);\r
        }\r
\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(rollNumber, fullName, gpaScore);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: 4-STEP BULLETPROOF equals() TEMPLATE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeRecord t1 = new TraineeRecord(101, "Swadeep Paul", 9.4);\r
        TraineeRecord t2 = new TraineeRecord(101, "Swadeep Paul", 9.4);\r
        TraineeRecord t3 = null;\r
\r
        System.out.println(">>> 1. Comparing two identical instances:");\r
        System.out.println("  t1.equals(t2) -> " + t1.equals(t2));\r
\r
        System.out.println("\\n>>> 2. Comparing with null (Null-safe check):");\r
        System.out.println("  t1.equals(t3) -> " + t1.equals(t3));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 5: Bulletproof equals() Template\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4-STEP equals() RECIPE:\r
   - Step 1: 'if (this == obj) return true;'\r
   - Step 2: 'if (obj == null || getClass() != obj.getClass()) return false;'\r
   - Step 3: 'ClassType other = (ClassType) obj;'\r
   - Step 4: 'return field1 == other.field1 && Objects.equals(f2, other.f2);'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What are the 4 standard steps for writing a bulletproof 'equals()' method in Java?",shortAnswer:"1. Reference check ('if (this == obj) return true;'). 2. Null and type check ('if (obj == null || getClass() != obj.getClass()) return false;'). 3. Safe downcast ('MyClass other = (MyClass) obj;'). 4. Significant field comparisons ('Objects.equals(...)').",explanation:"This 4-step structure guarantees all 5 mathematical laws of the equals contract.",hint:"1. this == obj, 2. null/type check, 3. cast, 4. compare fields.",level:"Intermediate",codeExample:"// Complete 4-step template shown in Topic 5"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Engineering Standard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Writing a Bulletproof ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equals()"})," Method Step-by-Step"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn the industry-standard 4-step recipe for overriding ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"equals()"}),": fast reference checks, null defense, exact type validation, and multi-field comparisons."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"BulletproofEqualsStepByStepDemo.java",highlightLines:[25,27,30,33,34,35,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Bulletproof equals() FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 002_010 Topic 5: Bulletproof equals() Template",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic5_bulletproof_equals_note.txt"})}),e.jsx(s,{note:"Always follow this 4-step template! Step 1 gives you lightning speed for identical references, Step 2 protects you from NullPointerExceptions and class mismatches, and Step 4 compares your real data. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 6: The 'hashCode()' Method: Returning an Integer Hash Representation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class HashCodeConceptFoundationsDemo {\r
\r
    public static class SimpleItem {\r
        private String itemCode;\r
\r
        public SimpleItem(String code) { this.itemCode = code; }\r
\r
        // Custom hashCode() calculation using prime multiplier 31:\r
        @Override\r
        public int hashCode() {\r
            int result = 17;\r
            result = 31 * result + (itemCode != null ? itemCode.hashCode() : 0);\r
            return result;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE hashCode() METHOD FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SimpleItem item1 = new SimpleItem("BKP-LAPTOP-01");\r
        SimpleItem item2 = new SimpleItem("BKP-LAPTOP-01");\r
\r
        System.out.println(">>> 1. Integer HashCode values:");\r
        System.out.println("  item1.hashCode() -> " + item1.hashCode());\r
        System.out.println("  item2.hashCode() -> " + item2.hashCode());\r
\r
        System.out.println("\\n>>> Why prime number 31 is traditionally used in hash algorithms:");\r
        System.out.println("  1. 31 is an odd prime, reducing hash bucket collisions.");\r
        System.out.println("  2. Modern JVMs optimize '31 * i' into '(i << 5) - i' (Fast bit-shift subtraction!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 6: The hashCode() Method\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. hashCode() MECHANICS:\r
   - Returns a 32-bit signed integer ('int').\r
   - Used by HashMap / HashSet to place objects into array buckets: 'bucket = hash & (n - 1)'.\r
   - Two equal objects MUST return identical hash codes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the purpose of the 'hashCode()' method in Java, and why is the prime number 31 commonly used in hash algorithms?",shortAnswer:"The 'hashCode()' method returns an integer hash value used by hash-based data structures (HashMap, HashSet, Hashtable) to determine bucket placement. 31 is an odd prime that produces good bucket distribution and allows JVM bit-shift optimization: '31 * i == (i << 5) - i'.",explanation:"Ensures uniform hash distribution and high performance in collections.",hint:"Returns integer bucket index; 31 optimizes to bit-shift '(i << 5) - i'.",level:"Intermediate",codeExample:"int hash = Objects.hash(id, name);"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Hash Algorithms"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"hashCode()"})," Method: Returning an Integer Hash Representation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"hashCode()"})," converts object state into an integer distribution key, and discover why Joshua Bloch recommends the prime multiplier 31."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"HashCodeConceptFoundationsDemo.java",highlightLines:[15,16,17,18,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"hashCode() Foundations FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_010 Topic 6: hashCode() Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic6_hashcode_note.txt"})}),e.jsx(s,{note:"Think of hashCode() as the pin code for a building: it narrows down which bucket to look into inside a HashMap, while equals() checks the exact house number! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 7: The Mandatory Contract Between equals() and hashCode()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.util.Objects;\r
\r
public class EqualsHashCodeContractDemo {\r
\r
    public static class TraineeBadge {\r
        private int badgeId;\r
        private String hub;\r
\r
        public TraineeBadge(int id, String hub) {\r
            this.badgeId = id;\r
            this.hub = hub;\r
        }\r
\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true;\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            TraineeBadge other = (TraineeBadge) obj;\r
            return this.badgeId == other.badgeId && Objects.equals(this.hub, other.hub);\r
        }\r
\r
        // MANDATORY RULE: If two objects are equal according to equals(),\r
        // calling hashCode() on each of them MUST produce the EXACT same integer!\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(badgeId, hub);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: THE MANDATORY equals() AND hashCode() CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeBadge b1 = new TraineeBadge(501, "Barrackpore");\r
        TraineeBadge b2 = new TraineeBadge(501, "Barrackpore");\r
\r
        System.out.println(">>> 1. Rule 1: If a.equals(b) is true -> a.hashCode() MUST equal b.hashCode():");\r
        System.out.println("  b1.equals(b2)         : " + b1.equals(b2));\r
        System.out.println("  b1.hashCode() == b2.hashCode(): " + (b1.hashCode() == b2.hashCode()));\r
\r
        System.out.println("\\n>>> 2. Rule 2: If a.hashCode() == b.hashCode() -> equals() may or may not be true (Collision):");\r
        System.out.println("  (Hash collisions are mathematically possible and handled by collection linked buckets).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 7: equals() & hashCode() Contract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE GOLDEN CONTRACT:\r
   - If 'a.equals(b) == true'  → 'a.hashCode() == b.hashCode()' is MANDATORY.\r
   - If 'a.hashCode() == b.hashCode()' → 'a.equals(b)' can be true OR false (Collision).\r
   - If 'a.equals(b) == false' → 'a.hashCode()' can still be same or different.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the mandatory contract between 'equals()' and 'hashCode()' in Java?",shortAnswer:"If two objects are equal according to 'equals(Object)', calling 'hashCode()' on each MUST produce the exact same integer. If two objects have the same hashCode, they may or may not be equal (a hash collision).",explanation:"Never override equals() without overriding hashCode() using the same fields.",hint:"Equal objects MUST have equal hashCodes.",level:"Intermediate",codeExample:"// If a.equals(b) == true → a.hashCode() == b.hashCode() is MANDATORY!"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Golden Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Mandatory Contract Between ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equals()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"hashCode()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the cardinal law of Java collections: why equal objects must strictly yield equal hash codes, and how hash collisions are handled."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"EqualsHashCodeContractDemo.java",highlightLines:[18,24,27,28,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"equals() & hashCode() Contract FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:p,title:"Module 002_010 Topic 7: equals() and hashCode() Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic7_equals_hashcode_contract_note.txt"})}),e.jsx(s,{note:"If a.equals(b) is true, their hash codes MUST be identical! If you break this rule, HashMaps and HashSets will lose your data inside the wrong bucket. — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 8: Contract Rule 1: If a.equals(b) is true, a.hashCode() MUST equal b.hashCode()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.util.Objects;\r
\r
public class EqualsImpliesSameHashCodeDemo {\r
\r
    public static class EnrollmentToken {\r
        private String tokenCode;\r
        private int branchCode;\r
\r
        public EnrollmentToken(String code, int branch) {\r
            this.tokenCode = code;\r
            this.branchCode = branch;\r
        }\r
\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true;\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            EnrollmentToken other = (EnrollmentToken) obj;\r
            return branchCode == other.branchCode && Objects.equals(tokenCode, other.tokenCode);\r
        }\r
\r
        // MANDATORY RULE 1:\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(tokenCode, branchCode);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CONTRACT RULE 1: a.equals(b) => SAME HASHCODE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EnrollmentToken t1 = new EnrollmentToken("BKP-JAVA-2026", 101);\r
        EnrollmentToken t2 = new EnrollmentToken("BKP-JAVA-2026", 101);\r
\r
        System.out.println("  t1.equals(t2)         : " + t1.equals(t2));\r
        System.out.println("  t1.hashCode()         : " + t1.hashCode());\r
        System.out.println("  t2.hashCode()         : " + t2.hashCode());\r
        System.out.println("  HashCodes are EQUAL   : " + (t1.hashCode() == t2.hashCode()));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 8: Contract Rule 1 (Equal Objects Have Equal HashCodes)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RULE 1 INVARIANT:\r
   - 'a.equals(b) == true' → 'a.hashCode() == b.hashCode()' MUST hold 100% of the time.\r
   - Any class that breaks this rule will corrupt HashMaps and HashSets.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why is it mandatory that if 'a.equals(b)' is true, 'a.hashCode()' must equal 'b.hashCode()'?",shortAnswer:"Because hash-based collections (HashMap/HashSet) use hashCode() first to locate the bucket. If two logically equal objects had different hash codes, the collection would look in different buckets and fail to find or deduplicate the object.",explanation:"This rule preserves collection consistency across all Java APIs.",hint:"Guarantees that equal objects land in the exact same hash bucket.",level:"Intermediate",codeExample:"if (a.equals(b)) assert a.hashCode() == b.hashCode();"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Contract Rule 1"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rule 1: If ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"a.equals(b)"})," is True, ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"a.hashCode()"})," MUST Equal ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"b.hashCode()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why equal objects must strictly produce identical hash codes to ensure deterministic bucket routing in hash-based data structures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"EqualsImpliesSameHashCodeDemo.java",highlightLines:[18,25,36,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Rule 1 FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 002_010 Topic 8: Rule 1 Equal HashCodes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic8_rule1_note.txt"})}),e.jsx(s,{note:"If two student badges are equal, they must return the exact same integer from hashCode(). Never use random numbers or memory addresses inside hashCode()! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 9: Contract Rule 2: Hash Collisions (Same hashCode does NOT imply equals)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class HashCollisionMechanicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: HASH COLLISIONS & RULE 2 OF THE CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Classic Java String Hash Collision:\r
        // "FB" and "Ea" produce the EXACT SAME hashCode in Java!\r
        String s1 = "FB";\r
        String s2 = "Ea";\r
\r
        System.out.println(">>> Famous String Hash Collision in Java:");\r
        System.out.println("  s1 ("FB").hashCode() : " + s1.hashCode());\r
        System.out.println("  s2 ("Ea").hashCode() : " + s2.hashCode());\r
        System.out.println("  s1.hashCode() == s2.hashCode() : " + (s1.hashCode() == s2.hashCode()) + " (Identical Hash!)");\r
        System.out.println("  s1.equals(s2)                  : " + s1.equals(s2) + " (Completely Different Strings!)");\r
\r
        System.out.println("\\n>>> How HashMap handles Hash Collisions:");\r
        System.out.println("  1. 'FB' and 'Ea' land in the SAME bucket.");\r
        System.out.println("  2. HashMap stores both entries in a LinkedList / Red-Black Tree inside that bucket.");\r
        System.out.println("  3. When looking up 'FB', HashMap loops through that bucket and uses 'equals()' to pick 'FB'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 9: Hash Collisions (Rule 2)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASH COLLISION FACTS:\r
   - 'a.hashCode() == b.hashCode()' does NOT mean 'a.equals(b)'.\r
   - Pigeonhole Principle: 2^32 int hashCodes cannot uniquely map infinite objects.\r
   - HashMap resolves collisions via LinkedList & Red-Black Trees (Java 8+).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is a Hash Collision and does 'a.hashCode() == b.hashCode()' imply that 'a.equals(b)' is true?",shortAnswer:'No! A hash collision occurs when two unequal objects produce the exact same integer hashCode (e.g. \\"FB\\" and \\"Ea\\"). Because there are infinite possible objects and only 2^32 distinct integers, collisions are mathematically inevitable and handled by collections using bucket collision lists.',explanation:"HashMap uses equals() as the final disambiguation step inside colliding buckets.",hint:"Collisions are mathematically inevitable; equal hashCodes do not guarantee equal objects.",level:"Intermediate",codeExample:'assert \\"FB\\".hashCode() == \\"Ea\\".hashCode(); // true, but equals() is false'}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Collision Mechanics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rule 2: Hash Collisions (",e.jsx("code",{className:"text-purple-400 font-mono",children:"hashCode()"})," Equality Does NOT Imply ",e.jsx("code",{className:"text-purple-400 font-mono",children:"equals()"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover why hash collisions are mathematically inevitable (Pigeonhole Principle) and how HashMaps resolve bucket collisions using secondary ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"equals()"})," checks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:j,title:"HashCollisionMechanicsDemo.java",highlightLines:[16,17,20,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Hash Collision FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 002_010 Topic 9: Hash Collisions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic9_collisions_note.txt"})}),e.jsx(s,{note:"Try printing 'FB'.hashCode() and 'Ea'.hashCode() in Java—they both equal 2236! That is a hash collision, and HashMap easily handles it by checking equals() inside the bucket. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{O as T,w as a,H as b,v as c,A as d};
