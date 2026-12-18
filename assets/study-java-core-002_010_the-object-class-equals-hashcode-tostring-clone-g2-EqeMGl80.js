import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 10: Catastrophic Consequences of Broken hashCode in HashSet & HashMap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
public class BrokenHashSetDeduplicationDemo {\r
\r
    public static class DefectiveStudent {\r
        private int id;\r
        public DefectiveStudent(int id) { this.id = id; }\r
\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true;\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            DefectiveStudent other = (DefectiveStudent) obj;\r
            return this.id == other.id;\r
        }\r
        // MISSING hashCode()!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: BROKEN HASHSET DEDUPLICATION BUG - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Set<DefectiveStudent> set = new HashSet<>();\r
\r
        DefectiveStudent s1 = new DefectiveStudent(101);\r
        DefectiveStudent s2 = new DefectiveStudent(101); // DUPLICATE ID!\r
\r
        set.add(s1);\r
        set.add(s2); // HashSet FAILS to prevent duplicate because hashCodes differ!\r
\r
        System.out.println(">>> Attempted to insert duplicate student (ID 101) into HashSet:");\r
        System.out.println("  HashSet Size: " + set.size() + " (FAILED TO DEDUPLICATE!)");\r
        System.out.println("  s1.equals(s2): " + s1.equals(s2));\r
        System.out.println("  s1.hashCode(): " + s1.hashCode());\r
        System.out.println("  s2.hashCode(): " + s2.hashCode() + " (Different memory buckets!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 10: Broken HashSet Deduplication Bug\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HASHSET INVARIANT BREAKDOWN:\r
   - Set contract: Must contain NO duplicate elements.\r
   - Missing hashCode() allows duplicate equal objects into the Set.\r
   - Fix: Always generate hashCode() from the exact same fields used in equals().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"Why does a HashSet permit duplicate entries when a class overrides 'equals()' but fails to override 'hashCode()'?",shortAnswer:"HashSet computes the hashCode() of the incoming element first to select a bucket. Because the two equal objects have different default memory hash codes, they land in different buckets, so the HashSet never compares them with equals() and allows the duplicate insertion.",explanation:"Breaks the fundamental uniqueness invariant of the Set interface.",hint:"Different hashCodes send equal elements to different buckets, bypassing equals().",level:"Advanced",codeExample:"set.add(s1); set.add(s2); // Size becomes 2 instead of 1!"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Collection Corruption"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Catastrophic HashSet & HashMap Failures: Duplicate Insertion Bugs"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how broken hash contracts violate the fundamental uniqueness laws of ",e.jsx("code",{className:"text-amber-300 font-mono",children:"HashSet"}),": allowing duplicate entities and corrupting data integrity."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"BrokenHashSetDeduplicationDemo.java",highlightLines:[12,17,33,34,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Broken HashSet FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 002_010 Topic 10: Broken HashSet Deduplication",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic10_hashset_corruption_note.txt"})}),e.jsx(r,{note:"If you put two equal students into a HashSet and the size becomes 2, your hashCode() is broken! Always implement both equals and hashCode together. — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 11: Using java.util.Objects.hash() and Objects.equals() Utility Helpers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.util.Objects;\r
\r
public class ObjectsUtilityHelpersDemo {\r
\r
    public static class ProfessionalDeveloper {\r
        private String name;\r
        private String primarySkill;\r
        private double rating;\r
\r
        public ProfessionalDeveloper(String name, String skill, double rating) {\r
            this.name = name;\r
            this.primarySkill = skill;\r
            this.rating = rating;\r
        }\r
\r
        // Clean, Null-Safe, Modern equals() using Objects.equals():\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true;\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            ProfessionalDeveloper other = (ProfessionalDeveloper) obj;\r
            return Double.compare(this.rating, other.rating) == 0 &&\r
                   Objects.equals(this.name, other.name) &&\r
                   Objects.equals(this.primarySkill, other.primarySkill);\r
        }\r
\r
        // Modern 1-line hashCode() using Objects.hash():\r
        @Override\r
        public int hashCode() {\r
            return Objects.hash(name, primarySkill, rating);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: java.util.Objects UTILITY HELPERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ProfessionalDeveloper dev1 = new ProfessionalDeveloper("Swadeep Paul", "Java Core", 9.8);\r
        ProfessionalDeveloper dev2 = new ProfessionalDeveloper("Swadeep Paul", "Java Core", 9.8);\r
\r
        System.out.println("  dev1.equals(dev2)  : " + dev1.equals(dev2));\r
        System.out.println("  dev1.hashCode()    : " + dev1.hashCode());\r
        System.out.println("  dev2.hashCode()    : " + dev2.hashCode());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 11: java.util.Objects Helpers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. java.util.Objects HELPERS:\r
   - 'Objects.equals(a, b)': (a == b) || (a != null && a.equals(b)).\r
   - 'Objects.hash(varargs...)': Generates Arrays.hashCode(new Object[]{...}).\r
   - 'Objects.requireNonNull(obj, "msg")': Fast fail-fast null validator.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What are the benefits of using 'java.util.Objects.equals()' and 'java.util.Objects.hash()' (introduced in Java 7)?",shortAnswer:"1. 'Objects.equals(a, b)' prevents NullPointerExceptions by handling null checks gracefully. 2. 'Objects.hash(f1, f2, f3)' computes a robust, multi-field hash code in a single concise line of code.",explanation:"Eliminates tedious manual null checks and boilerplate prime multiplier calculations.",hint:"Provides null-safe equality checks and concise multi-field hash generation.",level:"Beginner",codeExample:`return Objects.equals(this.name, other.name);
return Objects.hash(id, name, score);`}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Standard Utilities"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Objects.hash()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Objects.equals()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Write clean, modern, null-safe equality and hashing code using Java 7's ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.Objects"})," helper class."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ObjectsUtilityHelpersDemo.java",highlightLines:[7,24,25,26,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Objects Utilities FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_010 Topic 11: java.util.Objects Helpers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic11_objects_utils_note.txt"})}),e.jsx(r,{note:"Don't write manual null checks for every string! Just write Objects.equals(this.name, other.name) and Objects.hash(id, name). It's clean, safe, and professional! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 12: The 'clone()' Method and the java.lang.Cloneable Marker Interface\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class CloneableFoundationsDemo {\r
\r
    // MUST implement Cloneable marker interface, or super.clone() throws CloneNotSupportedException!\r
    public static class LabTerminal implements Cloneable {\r
        private String terminalId;\r
        private int ramGb;\r
\r
        public LabTerminal(String id, int ram) {\r
            this.terminalId = id;\r
            this.ramGb = ram;\r
        }\r
\r
        // Overriding clone() and widening access to 'public':\r
        @Override\r
        public LabTerminal clone() {\r
            try {\r
                // Invokes native bytecode field-by-field memory copier:\r
                return (LabTerminal) super.clone();\r
            } catch (CloneNotSupportedException e) {\r
                throw new AssertionError("Cloneable contract broken!"); // Unreachable if implements Cloneable\r
            }\r
        }\r
\r
        public void printInfo() {\r
            System.out.printf("  [TERMINAL] ID: %s | RAM: %d GB\\n", terminalId, ramGb);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: THE clone() METHOD & Cloneable INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LabTerminal original = new LabTerminal("BKP-NODE-01", 32);\r
        LabTerminal cloned = original.clone();\r
\r
        System.out.println(">>> 1. Original Instance:");\r
        original.printInfo();\r
\r
        System.out.println("\\n>>> 2. Cloned Instance (Separate object in Heap with identical fields):");\r
        cloned.printInfo();\r
\r
        System.out.println("\\n>>> Verifying separate Heap identity:");\r
        System.out.println("  original == cloned: " + (original == cloned) + " (Distinct Heap memory objects!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 12: The clone() Method & Cloneable\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'clone()' RULES:\r
   - Class MUST implement 'java.lang.Cloneable'.\r
   - Widen visibility from 'protected' to 'public'.\r
   - Use covariant return type ('public MyClass clone()').\r
   - Handles 'CloneNotSupportedException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What happens if a class invokes 'super.clone()' WITHOUT implementing the 'java.lang.Cloneable' interface?",shortAnswer:"The JVM throws a runtime 'java.lang.CloneNotSupportedException'. 'Cloneable' is a marker interface that authorizes the native 'Object.clone()' implementation to perform field copy.",explanation:"You must implement Cloneable, override clone() as public, and handle the checked exception.",hint:"Throws CloneNotSupportedException if Cloneable marker interface is missing.",level:"Intermediate",codeExample:"class MyClass implements Cloneable { public MyClass clone() { return (MyClass) super.clone(); } }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Object Duplication"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"clone()"})," Method & the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Cloneable"})," Marker Interface"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how Java's native cloning mechanism works: implementing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Cloneable"}),", widening visibility to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"public"}),", and handling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"CloneNotSupportedException"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"CloneableFoundationsDemo.java",highlightLines:[10,18,20,21,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"clone() & Cloneable FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 002_010 Topic 12: clone() and Cloneable",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic12_clone_note.txt"})}),e.jsx(r,{note:"Object.clone() creates an exact bitwise duplicate of your object on the Heap without calling the constructor! But always implement Cloneable, otherwise it throws CloneNotSupportedException. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 13: Shallow Copy vs Deep Copy Mechanics in Memory\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class ShallowVsDeepCopyMemoryDemo {\r
\r
    // Nested Mutable Reference\r
    public static class LabLocation {\r
        public String city;\r
        public LabLocation(String city) { this.city = city; }\r
    }\r
\r
    // 1. SHALLOW COPY: Default super.clone() copies primitive values and REFERENCE addresses only!\r
    public static class ShallowTrainee implements Cloneable {\r
        public String name;\r
        public LabLocation location; // Shared reference address!\r
\r
        public ShallowTrainee(String name, LabLocation loc) {\r
            this.name = name;\r
            this.location = loc;\r
        }\r
\r
        @Override\r
        public ShallowTrainee clone() {\r
            try {\r
                return (ShallowTrainee) super.clone(); // Shallow bitwise copy\r
            } catch (CloneNotSupportedException e) {\r
                throw new AssertionError();\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: SHALLOW COPY VS DEEP COPY IN MEMORY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LabLocation sharedLoc = new LabLocation("Barrackpore Hub");\r
        ShallowTrainee original = new ShallowTrainee("Swadeep Paul", sharedLoc);\r
        ShallowTrainee cloned = original.clone();\r
\r
        System.out.println(">>> Initial State:");\r
        System.out.println("  Original City: " + original.location.city);\r
        System.out.println("  Cloned City  : " + cloned.location.city);\r
\r
        // Mutating nested location via the CLONED instance:\r
        System.out.println("\\n>>> Mutating cloned.location.city = 'Naihati Hub'...");\r
        cloned.location.city = "Naihati Hub";\r
\r
        System.out.println("\\n>>> Observe the Shallow Copy Side-Effect:");\r
        System.out.println("  Original City: " + original.location.city + " (ACCIDENTALLY MUTATED!)");\r
        System.out.println("  Cloned City  : " + cloned.location.city);\r
        System.out.println("  original.location == cloned.location: " + (original.location == cloned.location) + " (Same Heap Address!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 13: Shallow Copy vs Deep Copy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY COMPARISON:\r
   - Shallow Copy: Primitive values copied; nested object pointers SHARED.\r
   - Deep Copy   : Primitive values copied; nested objects CLONED recursively.\r
   - Default 'super.clone()' is ALWAYS a shallow copy.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is the difference between a Shallow Copy and a Deep Copy in Java?",shortAnswer:"A Shallow Copy duplicates the top-level object and copies reference addresses (meaning nested mutable objects are shared between original and clone). A Deep Copy recursively creates new duplicate instances for all nested reference objects on the Heap.",explanation:"Default Object.clone() performs a shallow copy only.",hint:"Shallow copy shares nested object references; Deep copy creates fresh copies of nested objects.",level:"Intermediate",codeExample:`// Shallow: clone.loc == orig.loc (true)
// Deep: clone.loc == orig.loc (false)`}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Memory Mutation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Shallow Copy vs Deep Copy Mechanics in Memory"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace how shallow copies share heap references, discover the accidental mutation side-effects on nested objects, and contrast with independent deep copying."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"ShallowVsDeepCopyMemoryDemo.java",highlightLines:[12,17,24,38,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Shallow vs Deep Copy FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_010 Topic 13: Shallow vs Deep Copy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic13_shallow_deep_copy_note.txt"})}),e.jsx(r,{note:"If Swadeep and Tuhina share the same house address object in a shallow copy, changing Tuhina's city will change Swadeep's city too! That is why shallow copy can be dangerous for mutable fields. — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 14: Cloning Objects Containing Nested Mutable References (Implementing Deep Copy)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class SafeDeepCopyCloningDemo {\r
\r
    // Nested Class implementing Cloneable:\r
    public static class AcademyAddress implements Cloneable {\r
        public String street;\r
        public String city;\r
\r
        public AcademyAddress(String street, String city) {\r
            this.street = street;\r
            this.city = city;\r
        }\r
\r
        @Override\r
        public AcademyAddress clone() {\r
            try {\r
                return (AcademyAddress) super.clone();\r
            } catch (CloneNotSupportedException e) {\r
                throw new AssertionError();\r
            }\r
        }\r
    }\r
\r
    // Outer Class implementing TRUE DEEP COPY:\r
    public static class EnrolledStudent implements Cloneable {\r
        public String name;\r
        public AcademyAddress address; // Nested mutable reference\r
\r
        public EnrolledStudent(String name, AcademyAddress addr) {\r
            this.name = name;\r
            this.address = addr;\r
        }\r
\r
        // DEEP COPY IMPLEMENTATION:\r
        @Override\r
        public EnrolledStudent clone() {\r
            try {\r
                // 1. First perform shallow copy of outer object\r
                EnrolledStudent copy = (EnrolledStudent) super.clone();\r
                // 2. Explicitly DEEP-CLONE all nested mutable reference objects!\r
                if (this.address != null) {\r
                    copy.address = this.address.clone();\r
                }\r
                return copy;\r
            } catch (CloneNotSupportedException e) {\r
                throw new AssertionError();\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: SAFE DEEP COPY CLONING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyAddress addr = new AcademyAddress("Station Road", "Barrackpore");\r
        EnrolledStudent s1 = new EnrolledStudent("Swadeep Paul", addr);\r
        EnrolledStudent s2 = s1.clone(); // True Deep Copy!\r
\r
        System.out.println(">>> 1. Mutating s2.address.city = 'Naihati'...");\r
        s2.address.city = "Naihati";\r
\r
        System.out.println("\\n>>> 2. Verifying Complete Memory Isolation:");\r
        System.out.println("  s1.address.city (Original): " + s1.address.city + " (Safe & Unaffected!)");\r
        System.out.println("  s2.address.city (Cloned)  : " + s2.address.city);\r
        System.out.println("  s1.address == s2.address  : " + (s1.address == s2.address) + " (Independent Heap Objects!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 14: Safe Deep Copy Implementation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEEP COPY STEPS:\r
   - Step 1: 'copy = (MyClass) super.clone();'\r
   - Step 2: 'copy.nestedObj = this.nestedObj.clone();'\r
   - Step 3: 'return copy;'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"How do you implement a true Deep Copy using the 'clone()' method in Java?",shortAnswer:"1. Perform a shallow copy via 'super.clone()'. 2. Explicitly clone all nested mutable reference fields ('copy.address = this.address.clone()') before returning the copy.",explanation:"Ensures complete heap memory isolation between original and cloned instances.",hint:"Call super.clone() and then manually clone every nested mutable field.",level:"Intermediate",codeExample:"MyClass copy = (MyClass) super.clone(); copy.inner = this.inner.clone();"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Deep Cloning"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Cloning Objects with Nested Mutable Reference Fields Safely"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to implement bulletproof deep copying: cascading clone invocations across nested mutable reference fields to guarantee total memory isolation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"SafeDeepCopyCloningDemo.java",highlightLines:[18,38,40,41,58,59]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Deep Cloning FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:C,title:"Module 002_010 Topic 14: Safe Deep Cloning",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic14_deep_cloning_note.txt"})}),e.jsx(r,{note:"When cloning an object with nested child objects, remember to call .clone() on the children as well! This ensures each student gets their own private address object. — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{E as T,D as a,k as b,A as c,I as d};
