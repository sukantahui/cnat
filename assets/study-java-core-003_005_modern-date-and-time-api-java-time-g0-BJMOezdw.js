import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 0: Flaws of Legacy Date APIs: java.util.Date & Calendar (Mutability, 0-Indexed Months)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.util.Calendar;\r
import java.util.Date;\r
\r
public class LegacyDateFlawsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: FLAWS OF LEGACY DATE APIS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Fatal Flaws of java.util.Date & java.util.Calendar:");\r
        System.out.println();\r
        System.out.println("  1. MUTABILITY & THREAD-SAFETY DISASTER:");\r
        Date mutableDate = new Date();\r
        long originalTime = mutableDate.getTime();\r
        mutableDate.setTime(0); // Mutates internal state in-place!\r
        System.out.println("     A shared Date can be altered silently by any thread without locks!");\r
        System.out.println();\r
        System.out.println("  2. CONFUSING 0-INDEXED MONTHS:");\r
        Calendar cal = Calendar.getInstance();\r
        cal.set(2026, 0, 15); // Month 0 is JANUARY! Month 11 is DECEMBER!\r
        System.out.println("     Setting month to '0' produces: " + cal.getTime() + " (January!)");\r
        System.out.println();\r
        System.out.println("  3. YEAR OFFSET CONFUSION:");\r
        System.out.println("     In java.util.Date, getYear() returns (currentYear - 1900). For 2026, it returns 126!");\r
        System.out.println();\r
        System.out.println("  4. NOT THREAD-SAFE SimpleDateFormat:");\r
        System.out.println("     SimpleDateFormat corrupted timestamps when shared across multi-threaded web servers.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 0: Legacy Date Flaws\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LEGACY FLAWS (Pre-Java 8):\r
   - 'Date' and 'Calendar' are mutable.\r
   - Month 0 = January, Month 11 = December.\r
   - 'SimpleDateFormat' is not thread-safe.\r
   - Deprecated in modern code; replaced by 'java.time' (JSR-310).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What were the primary design flaws of legacy 'java.util.Date' and 'java.util.Calendar' in Java?",shortAnswer:"1. Mutability (objects could be modified in-place, causing multi-threading data races). 2. Non-thread-safe formatters ('SimpleDateFormat'). 3. 0-indexed months (0 was January). 4. Bizarre year offset (years were offset from 1900).",explanation:"These massive flaws prompted the introduction of JSR-310 (java.time) in Java 8.",hint:"Mutable state, non-thread-safe formatters, 0-indexed months, and 1900 year offsets.",level:"Beginner",codeExample:"// Legacy trap: cal.set(2026, 0, 1); // 0 is January!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Legacy Anti-Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Flaws of Legacy Date APIs: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"java.util.Date"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Calendar"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover why legacy date classes were deprecated: diagnosing mutable reference leaks, non-thread-safe ",e.jsx("code",{className:"text-rose-300 font-mono",children:"SimpleDateFormat"})," crashes, and confusing 0-indexed months."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"LegacyDateFlawsDemo.java",highlightLines:[7,18,19,20,24,25,29,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Legacy Date FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 003_005 Topic 0: Legacy Date Flaws",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic0_legacy_date_flaws_note.txt"})}),e.jsx(r,{note:"If you see 'new Date()' or 'SimpleDateFormat' in an interview or project, know that it is legacy code from the 1990s! Since Java 8, we exclusively use java.time (LocalDate, LocalDateTime, Instant). — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 1: JSR-310 (java.time) Design Principles: Immutability, Thread-Safety & ISO-8601\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.Month;\r
\r
public class Jsr310DesignPrinciplesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JSR-310 (java.time) DESIGN PRINCIPLES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Core Principles of Modern java.time (JSR-310):");\r
        System.out.println();\r
        System.out.println("  1. IMMUTABILITY & THREAD-SAFETY:");\r
        LocalDate admissionDate = LocalDate.of(2026, Month.AUGUST, 26);\r
        LocalDate graduationDate = admissionDate.plusYears(1); // Returns BRAND NEW instance!\r
\r
        System.out.println("     Original Admission  : " + admissionDate + " (Unchanged!)");\r
        System.out.println("     Graduation Projected: " + graduationDate + " (Fresh immutable instance)");\r
        System.out.println();\r
        System.out.println("  2. INTUITIVE 1-INDEXED MONTHS & ENUMS:");\r
        System.out.println("     Month.JANUARY = 1, Month.AUGUST = 8, Month.DECEMBER = 12 (Zero confusion!)");\r
        System.out.println();\r
        System.out.println("  3. DOMAIN-DRIVEN SEPARATION:");\r
        System.out.println("     - LocalDate     : Year-Month-Day only (Birthdays, Holidays)");\r
        System.out.println("     - LocalTime     : Hour-Minute-Second only (Store open hours)");\r
        System.out.println("     - LocalDateTime : Date + Time without timezone (Movie showtimes)");\r
        System.out.println("     - ZonedDateTime : Date + Time + Explicit Timezone (Flight bookings)");\r
        System.out.println("     - Instant       : UTC Epoch timestamp (Database timestamps)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 1: JSR-310 Design Principles\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JSR-310 PILLARS:\r
   - 100% Immutable and Thread-safe.\r
   - Month.JANUARY = 1 (1-indexed).\r
   - Clean domain separation (LocalDate, LocalTime, Instant, ZonedDateTime).\r
   - Fluent method chaining ('plusDays()', 'minusYears()').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"What are the core design pillars of the modern 'java.time' package (JSR-310)?",shortAnswer:"1. Immutability & Thread Safety (all temporal classes are final and thread-safe). 2. Clear domain separation (LocalDate, LocalTime, Instant, ZonedDateTime). 3. ISO-8601 compliance. 4. Intuitive 1-indexed months and Month enums.",explanation:"Inspired by the popular Joda-Time open-source library created by Stephen Colebourne.",hint:"Immutability, domain separation (Date vs Time vs Instant), and 1-indexed months.",level:"Beginner",codeExample:"LocalDate d = LocalDate.of(2026, Month.AUGUST, 26);"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JSR-310 Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to JSR-310 (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.time"}),"): Immutability & Thread-Safety"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the architectural foundations of modern Java time: immutable value objects, natural 1-indexed ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Month"})," enums, and domain-driven temporal separation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"Jsr310DesignPrinciplesDemo.java",highlightLines:[7,18,19,24,28,29,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JSR-310 FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:m,title:"Module 003_005 Topic 1: JSR-310 Principles",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic1_jsr310_principles_note.txt"})}),e.jsx(r,{note:"Every class in java.time is immutable! When you add 5 days to a LocalDate, it does NOT modify the object; it returns a brand new LocalDate instance! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 2: Core Temporal Classes Taxonomy Map: Date vs Time vs DateTime vs Instant\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.*;\r
\r
public class TemporalTaxonomyMapDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: TEMPORAL TAXONOMY MAP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Class Name        | Has Date? (Y-M-D) | Has Time? (H:M:S) | Has Timezone?     |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| LocalDate         | YES               | NO                | NO                |");\r
        System.out.println("| LocalTime         | NO                | YES               | NO                |");\r
        System.out.println("| LocalDateTime     | YES               | YES               | NO                |");\r
        System.out.println("| ZonedDateTime     | YES               | YES               | YES (ZoneId)      |");\r
        System.out.println("| OffsetDateTime    | YES               | YES               | YES (ZoneOffset)  |");\r
        System.out.println("| Instant           | Timeline UTC      | Timeline UTC      | UTC (Epoch Nanos) |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
\r
        System.out.println("\\n>>> Decision Guide for Enterprise Applications:");\r
        System.out.println("  1. Student Date of Birth (DOB) -> Use 'LocalDate'");\r
        System.out.println("  2. Academy Opening Bell (09:00)-> Use 'LocalTime'");\r
        System.out.println("  3. Offline Exam Schedule       -> Use 'LocalDateTime'");\r
        System.out.println("  4. International Zoom Class    -> Use 'ZonedDateTime'");\r
        System.out.println("  5. Database Audit CreatedAt    -> Use 'Instant'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 2: Temporal Taxonomy Map\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TAXONOMY MAP:\r
   - 'LocalDate'     : Date only (2026-08-26).\r
   - 'LocalTime'     : Time only (14:30:00).\r
   - 'LocalDateTime' : Date + Time (2026-08-26T14:30:00).\r
   - 'ZonedDateTime' : Date + Time + Zone ('Asia/Kolkata').\r
   - 'Instant'       : UTC Epoch timestamp.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"When should an enterprise application choose 'LocalDate' over 'LocalDateTime' or 'Instant'?",shortAnswer:"Use 'LocalDate' when the time of day and timezone are irrelevant to the business concept—such as a student's Date of Birth (DOB), a national holiday (Republic Day), or an invoice billing date.",explanation:"Selecting the narrowest temporal class prevents timezone conversion bugs.",hint:"Use LocalDate when time of day and timezone are irrelevant (e.g. Birthdays, Holidays).",level:"Beginner",codeExample:"LocalDate dob = LocalDate.of(2003, Month.MARCH, 15);"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Taxonomy Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Core Temporal Classes Breakdown: Taxonomy Map & Selection Guide"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete taxonomy of Java 8 temporal types: understanding when to choose ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LocalDate"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"LocalDateTime"}),", ",e.jsx("code",{className:"text-purple-400 font-mono",children:"ZonedDateTime"}),", or ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Instant"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"TemporalTaxonomyMapDemo.java",highlightLines:[7,14,15,16,17,18,19,25,26,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Temporal Taxonomy FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 003_005 Topic 2: Temporal Taxonomy Map",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic2_temporal_taxonomy_note.txt"})}),e.jsx(r,{note:"Never store a birthday with time or timezone! A student born on August 15 in Kolkata will have their birthday shifted to August 14 if a server in New York converts a timezone! Use LocalDate! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 3: LocalDate: Date Without Time or Timezone (Creation & Inspection)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.DayOfWeek;\r
import java.time.LocalDate;\r
import java.time.Month;\r
\r
public class LocalDateDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.time.LocalDate DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Current System Date:\r
        LocalDate today = LocalDate.now();\r
        System.out.println(">>> 1. Current Date: " + today);\r
\r
        // 2. Specific Date Factory Method:\r
        LocalDate batchStart = LocalDate.of(2026, Month.SEPTEMBER, 1);\r
        System.out.println(">>> 2. Specific Date : " + batchStart);\r
\r
        // 3. Inspecting Individual Date Fields:\r
        int year = batchStart.getYear();\r
        Month month = batchStart.getMonth();\r
        int dayOfMonth = batchStart.getDayOfMonth();\r
        DayOfWeek dayOfWeek = batchStart.getDayOfWeek();\r
        boolean isLeapYear = batchStart.isLeapYear();\r
\r
        System.out.println("\\n>>> 3. Field Inspections for Batch Start:");\r
        System.out.println("  Year         : " + year);\r
        System.out.println("  Month        : " + month + " (Value: " + month.getValue() + ")");\r
        System.out.println("  Day of Month : " + dayOfMonth);\r
        System.out.println("  Day of Week  : " + dayOfWeek);\r
        System.out.println("  Is Leap Year : " + isLeapYear);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,D=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 3: LocalDate Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCALDATE ESSENTIALS:\r
   - Creation: 'LocalDate.now()', 'LocalDate.of(year, month, day)'.\r
   - Inspection: 'getYear()', 'getMonth()', 'getDayOfMonth()', 'getDayOfWeek()'.\r
   - Utility: 'isLeapYear()', 'lengthOfMonth()', 'lengthOfYear()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How do you inspect the day of the week and check for leap years using 'java.time.LocalDate'?",shortAnswer:"'date.getDayOfWeek()' returns a type-safe 'DayOfWeek' enum (e.g. DayOfWeek.TUESDAY). 'date.isLeapYear()' returns a boolean indicating whether the year is a leap year (366 days).",explanation:"Eliminates tedious manual leap year modulo arithmetic formulas.",hint:"Use .getDayOfWeek() and .isLeapYear() built-in inspection methods.",level:"Beginner",codeExample:"boolean leap = LocalDate.now().isLeapYear();"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ISO-8601 Date"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"LocalDate"}),": Date Without Time or Timezone"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the standard ISO-8601 calendar date representation: inspecting individual date fields, extracting ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"DayOfWeek"})," enums, and testing for leap years."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"LocalDateDeepDiveDemo.java",highlightLines:[7,16,20,24,25,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"LocalDate FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:D,title:"Module 003_005 Topic 3: LocalDate Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic3_localdate_deep_dive_note.txt"})}),e.jsx(r,{note:"LocalDate has no time component at all. It represents a pure calendar day on Earth formatted in clean ISO-8601 'YYYY-MM-DD'! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 4: LocalTime: Time Without Date or Timezone (Hour, Minute, Second, Nano)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalTime;\r
\r
public class LocalTimeDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: java.time.LocalTime DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Current System Time (Nanosecond precision):\r
        LocalTime currentTime = LocalTime.now();\r
        System.out.println(">>> 1. Current Time: " + currentTime);\r
\r
        // 2. Specific Academy Hours (HH:MM:SS):\r
        LocalTime openingTime = LocalTime.of(9, 30, 0);   // 09:30 AM\r
        LocalTime closingTime = LocalTime.of(18, 0, 0);   // 06:00 PM\r
        LocalTime lunchBreak  = LocalTime.parse("13:30"); // 01:30 PM parsed from String!\r
\r
        System.out.println("\\n>>> 2. Academy Operating Schedule:");\r
        System.out.println("  Opening Bell : " + openingTime);\r
        System.out.println("  Lunch Break  : " + lunchBreak);\r
        System.out.println("  Closing Bell : " + closingTime);\r
\r
        // 3. Time Comparison (isBefore, isAfter):\r
        boolean isSchoolOpen = openingTime.isBefore(closingTime);\r
        System.out.println("\\n>>> 3. Time Comparison:");\r
        System.out.println("  openingTime.isBefore(closingTime)? " + isSchoolOpen);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 4: LocalTime Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCALTIME ESSENTIALS:\r
   - Creation: 'LocalTime.now()', 'LocalTime.of(h, m, s, nanos)'.\r
   - Parsing: 'LocalTime.parse("14:30:00")'.\r
   - Precision: Nanoseconds (9 decimal places).\r
   - Comparison: 'isBefore()', 'isAfter()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What precision does 'java.time.LocalTime' maintain internally in Java?",shortAnswer:"'LocalTime' maintains nanosecond precision (up to 9 decimal places: HH:mm:ss.nnnnnnnnn), representing a human clock time without any attached date or timezone.",explanation:"Useful for store opening schedules, class timings, and alarm clocks.",hint:"Maintains nanosecond precision for human wall-clock time.",level:"Beginner",codeExample:"LocalTime classTime = LocalTime.of(10, 30, 0); // 10:30 AM"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ISO-8601 Time"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"LocalTime"}),": Time Without Date or Timezone"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master human wall-clock time representation: configuring academy schedules with nanosecond precision and performing temporal comparisons using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"isBefore()"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"isAfter()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"LocalTimeDeepDiveDemo.java",highlightLines:[7,15,19,20,21,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"LocalTime FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 003_005 Topic 4: LocalTime Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic4_localtime_deep_dive_note.txt"})}),e.jsx(r,{note:"Use LocalTime whenever you want to say 'Class begins at 10:00 AM every day' regardless of whether today is Monday or Friday! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{M as T,E as a,I as b,k as c,O as d};
