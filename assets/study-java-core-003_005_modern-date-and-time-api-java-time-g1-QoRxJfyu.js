import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 5: LocalDateTime: Combining Date & Time (Creation, Combination & Decomposition)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.LocalDateTime;\r
import java.time.LocalTime;\r
import java.time.Month;\r
\r
public class LocalDateTimeDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: java.time.LocalDateTime DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Current System Date & Time:\r
        LocalDateTime currentDateTime = LocalDateTime.now();\r
        System.out.println(">>> 1. Current DateTime: " + currentDateTime);\r
\r
        // 2. Combining an existing LocalDate and LocalTime:\r
        LocalDate examDate = LocalDate.of(2026, Month.DECEMBER, 15);\r
        LocalTime examTime = LocalTime.of(10, 0, 0); // 10:00 AM\r
\r
        LocalDateTime examSchedule = LocalDateTime.of(examDate, examTime);\r
        // Alternative syntax: examDate.atTime(examTime)\r
        System.out.println("\\n>>> 2. Combined Exam Schedule: " + examSchedule);\r
\r
        // 3. Decomposing LocalDateTime back into Date and Time:\r
        LocalDate extractedDate = examSchedule.toLocalDate();\r
        LocalTime extractedTime = examSchedule.toLocalTime();\r
\r
        System.out.println("\\n>>> 3. Decomposed Components:");\r
        System.out.println("  Extracted Date : " + extractedDate);\r
        System.out.println("  Extracted Time : " + extractedTime);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 5: LocalDateTime Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCALDATETIME ESSENTIALS:\r
   - Combines 'LocalDate' and 'LocalTime' without timezone.\r
   - Creation: 'LocalDateTime.now()', 'LocalDateTime.of(...)'.\r
   - Composition: 'date.atTime(time)'.\r
   - Decomposition: 'dt.toLocalDate()', 'dt.toLocalTime()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"How do you combine a 'LocalDate' and 'LocalTime' into a 'LocalDateTime' in Java?",shortAnswer:"You can either use the factory method 'LocalDateTime.of(date, time)' or the fluent method 'date.atTime(time)' or 'time.atDate(date)'.",explanation:"Provides seamless bi-directional composition and decomposition.",hint:"Use LocalDateTime.of(date, time) or date.atTime(time).",level:"Beginner",codeExample:"LocalDateTime dt = date.atTime(10, 30);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Composite Temporal"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"LocalDateTime"}),": Combining Date & Time Without Timezone"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to represent calendar appointment timestamps: composing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"LocalDate"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"LocalTime"})," with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"atTime()"})," and decomposing temporal parts."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"LocalDateTimeDeepDiveDemo.java",highlightLines:[7,16,20,21,23,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LocalDateTime FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 003_005 Topic 5: LocalDateTime Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic5_localdatetime_deep_dive_note.txt"})}),e.jsx(o,{note:"LocalDateTime is ideal for scheduling offline exams at our Barrackpore center. Everyone knows the exam starts on 15-Dec at 10:00 AM without worrying about international timezones! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 6: ZonedDateTime: Full Timestamp with Explicit ZoneId (Asia/Kolkata, UTC)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDateTime;\r
import java.time.ZoneId;\r
import java.time.ZonedDateTime;\r
\r
public class ZonedDateTimeMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: java.time.ZonedDateTime - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Live lecture scheduled in Kolkata, West Bengal:\r
        ZoneId kolkataZone = ZoneId.of("Asia/Kolkata"); // IST (+05:30)\r
        LocalDateTime localSchedule = LocalDateTime.of(2026, 8, 26, 20, 0, 0); // 08:00 PM IST\r
\r
        ZonedDateTime kolkataLecture = ZonedDateTime.of(localSchedule, kolkataZone);\r
        System.out.println(">>> 1. Scheduled Live Class (Kolkata Hub IST):");\r
        System.out.println("  " + kolkataLecture);\r
\r
        // 2. Converting the exact same global instant to other global timezones:\r
        ZoneId newYorkZone = ZoneId.of("America/New_York"); // EDT (-04:00)\r
        ZoneId londonZone  = ZoneId.of("Europe/London");    // BST (+01:00)\r
        ZoneId tokyoZone   = ZoneId.of("Asia/Tokyo");        // JST (+09:00)\r
\r
        ZonedDateTime newYorkTime = kolkataLecture.withZoneSameInstant(newYorkZone);\r
        ZonedDateTime londonTime  = kolkataLecture.withZoneSameInstant(londonZone);\r
        ZonedDateTime tokyoTime   = kolkataLecture.withZoneSameInstant(tokyoZone);\r
\r
        System.out.println("\\n>>> 2. International Webinar Broadcast Times for Overseas Trainees:");\r
        System.out.println("  London Trainee View    : " + londonTime);\r
        System.out.println("  New York Trainee View  : " + newYorkTime);\r
        System.out.println("  Tokyo Trainee View     : " + tokyoTime);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 6: ZonedDateTime Mastery\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ZONEDDATETIME ESSENTIALS:\r
   - Combines 'LocalDateTime' + 'ZoneId' + 'ZoneOffset'.\r
   - 'ZoneId.of("Asia/Kolkata")'.\r
   - 'withZoneSameInstant(newZone)' → Converts instant across timezones.\r
   - Automatically handles Daylight Saving Time (DST) shifts.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"What is the difference between 'withZoneSameInstant(zone)' and 'withZoneSameLocal(zone)' on a 'ZonedDateTime'?",shortAnswer:"'withZoneSameInstant(zone)' keeps the exact same global physical moment on the timeline and recalculates the local clock time for the new timezone (e.g. 8 PM in Kolkata becomes 10:30 AM in New York). 'withZoneSameLocal(zone)' changes the timezone rule while forcing the clock digits to remain the same (e.g. 8 PM in Kolkata becomes 8 PM in New York).",explanation:"Use withZoneSameInstant for international webinar and flight conversions.",hint:"withZoneSameInstant preserves the absolute global instant across timezones.",level:"Intermediate",codeExample:'ZonedDateTime nyTime = kolkataTime.withZoneSameInstant(ZoneId.of("America/New_York"));'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Global Timezones"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"ZonedDateTime"}),": Timestamps with Explicit ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ZoneId"})," (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Asia/Kolkata"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build international flight and webinar broadcast systems: converting global timeline moments across timezones with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"withZoneSameInstant()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ZonedDateTimeMasteryDemo.java",highlightLines:[7,16,17,19,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ZonedDateTime FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 003_005 Topic 6: ZonedDateTime Mastery",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic6_zoneddatetime_note.txt"})}),e.jsx(o,{note:"When we host our global Java masterclasses from Barrackpore at 8:00 PM IST, students in London see 3:30 PM and New York sees 10:30 AM! ZonedDateTime handles all those conversions automatically! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 7: ZoneId vs ZoneOffset: Managing Daylight Saving Time (DST) & Offset Rules\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.ZoneId;\r
import java.time.ZoneOffset;\r
import java.time.ZonedDateTime;\r
import java.time.zone.ZoneRules;\r
\r
public class ZoneIdAndOffsetRulesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: ZoneId vs ZoneOffset & DST RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. ZoneOffset (Fixed numerical offset from UTC):\r
        ZoneOffset fixedOffset = ZoneOffset.of("+05:30"); // Indian Standard Time fixed offset\r
        System.out.println(">>> 1. Fixed ZoneOffset: " + fixedOffset);\r
\r
        // 2. ZoneId (Geographical region with dynamic DST rules):\r
        ZoneId nyZone = ZoneId.of("America/New_York");\r
        ZoneRules rules = nyZone.getRules();\r
\r
        System.out.println("\\n>>> 2. Geographical ZoneId ('America/New_York'):");\r
        System.out.println("  Is DST Active in Summer? " + rules.isDaylightSavings(ZonedDateTime.now(nyZone).toInstant()));\r
\r
        System.out.println("\\n>>> 3. KEY DIFFERENCE:");\r
        System.out.println("  - ZoneOffset ('+05:30', 'UTC', '-04:00') is a CONSTANT numerical shift.");\r
        System.out.println("  - ZoneId ('America/New_York', 'Europe/London') contains full historical & future DST transition rules!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 7: ZoneId vs ZoneOffset\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ZONE RULES:\r
   - 'ZoneOffset': Fixed difference ('+05:30', '-05:00').\r
   - 'ZoneId': Region identifier ('Asia/Kolkata', 'America/New_York').\r
   - 'ZoneRules': Automatically shifts clocks by 1 hour during DST changes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the crucial difference between 'ZoneId' and 'ZoneOffset' in Java?",shortAnswer:"'ZoneOffset' represents a fixed, static numerical hour/minute difference from Greenwich UTC (e.g. '+05:30' or '-04:00'). 'ZoneId' represents a geographical region (e.g. 'America/New_York') that dynamically manages complex Daylight Saving Time (DST) transitions throughout the year.",explanation:"Never hardcode fixed offsets for regions observing Daylight Saving Time.",hint:"ZoneOffset is a fixed numeric shift; ZoneId is a geographical region with dynamic DST rules.",level:"Intermediate",codeExample:'ZoneId zone = ZoneId.of("Europe/London"); // Handles GMT and BST automatically'}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"DST Management"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-indigo-400 font-mono",children:"ZoneId"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ZoneOffset"}),": Managing Daylight Saving Time (DST)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand international timezone shifts: comparing static numerical ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ZoneOffset"})," values with dynamic geographical ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ZoneId"})," Daylight Saving Time rules."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ZoneIdAndOffsetRulesDemo.java",highlightLines:[7,16,20,21,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ZoneId & Offset FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 003_005 Topic 7: ZoneId vs ZoneOffset",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic7_zone_rules_note.txt"})}),e.jsx(o,{note:"Never hardcode '-05:00' for New York! In summer it becomes '-04:00' due to Daylight Saving Time. Always specify ZoneId.of('America/New_York') so Java handles DST changes automatically! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 8: Instant: Instantaneous Point on UTC Timeline (The Enterprise Database Standard)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.Instant;\r
\r
public class InstantUtcTimestampMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: java.time.Instant UTC TIMESTAMPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Current UTC Instant:\r
        Instant nowUtc = Instant.now();\r
        System.out.println(">>> 1. Current Global UTC Instant: " + nowUtc);\r
\r
        // 2. Epoch Seconds and Milliseconds (Since 1970-01-01T00:00:00Z):\r
        long epochSeconds = nowUtc.getEpochSecond();\r
        long epochMillis  = nowUtc.toEpochMilli();\r
        int nanoAdjustment = nowUtc.getNano();\r
\r
        System.out.println("\\n>>> 2. Machine Timeline Breakdown:");\r
        System.out.println("  Epoch Seconds  : " + epochSeconds);\r
        System.out.println("  Epoch Millis   : " + epochMillis + " ms");\r
        System.out.println("  Nano Precision : " + nanoAdjustment + " ns");\r
\r
        // 3. Creating Instant from raw Epoch Millis (Database timestamp retrieval):\r
        Instant restoredInstant = Instant.ofEpochMilli(epochMillis);\r
        System.out.println("\\n>>> 3. Restored from Database Millis: " + restoredInstant);\r
\r
        System.out.println("\\n>>> GOLDEN RULE FOR BACKEND ARCHITECTURE:");\r
        System.out.println("  ALWAYS store 'Instant' (UTC ISO-8601) in databases (e.g. 'created_at', 'updated_at')!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,D=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 8: java.time.Instant\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTANT ESSENTIALS:\r
   - Machine timeline timestamp in UTC.\r
   - Measures nanoseconds from 1970-01-01T00:00:00Z.\r
   - Factory: 'Instant.now()', 'Instant.ofEpochMilli(ms)'.\r
   - Mandatory best practice for database audit columns.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why is 'java.time.Instant' considered the industry gold standard for storing timestamps in backend databases?",shortAnswer:"'Instant' represents an unambiguous, absolute single point on the global time-line measured in UTC epoch nanoseconds. It has zero timezone ambiguity, making database records ('createdAt', 'updatedAt') universally valid regardless of where client servers are located.",explanation:"Corresponds directly to UTC Unix Epoch timestamps in SQL TIMESTAMP WITH TIME ZONE columns.",hint:"Represents an absolute point on the UTC timeline without timezone ambiguity.",level:"Intermediate",codeExample:"Instant auditTimestamp = Instant.now();"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Database UTC Standard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Instant"}),": Point on the Timeline in UTC Epoch Seconds"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the enterprise database standard for audit logs: measuring UTC Unix Epoch timestamps with nanosecond precision via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Instant.now()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"InstantUtcTimestampMasteryDemo.java",highlightLines:[7,14,18,19,20,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Instant FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:D,title:"Module 003_005 Topic 8: java.time.Instant",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic8_instant_utc_note.txt"})}),e.jsx(o,{note:"In our Barrackpore database schemas, every table has 'created_at' mapped to Instant. It records the global UTC moment so server migrations across AWS Mumbai and US East never corrupt audit trails! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 9: Date & Time Creation Patterns: now(), of(), parse() Factory Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.LocalDateTime;\r
import java.time.LocalTime;\r
import java.time.Month;\r
\r
public class DateTimeCreationPatternsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: DATE & TIME CREATION PATTERNS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Current System Instants (now()):\r
        LocalDate today = LocalDate.now();\r
        LocalTime nowTime = LocalTime.now();\r
        LocalDateTime nowDateTime = LocalDateTime.now();\r
\r
        System.out.println(">>> 1. now() Factory Methods:");\r
        System.out.println("  LocalDate.now()         : " + today);\r
        System.out.println("  LocalTime.now()         : " + nowTime);\r
        System.out.println("  LocalDateTime.now()     : " + nowDateTime);\r
\r
        // 2. Specific Instants (of()):\r
        LocalDate independenceDay = LocalDate.of(1947, Month.AUGUST, 15);\r
        LocalTime primeShowTime = LocalTime.of(19, 30, 0); // 07:30 PM\r
\r
        System.out.println("\\n>>> 2. of(...) Factory Methods:");\r
        System.out.println("  Indian Independence Day : " + independenceDay);\r
        System.out.println("  Prime Show Time         : " + primeShowTime);\r
\r
        // 3. String Parsing (parse()):\r
        LocalDate parsedDate = LocalDate.parse("2026-08-26"); // ISO-8601 standard format\r
        LocalDateTime parsedDt = LocalDateTime.parse("2026-08-26T14:30:00");\r
\r
        System.out.println("\\n>>> 3. parse(...) Factory Methods (ISO-8601):");\r
        System.out.println("  Parsed LocalDate        : " + parsedDate);\r
        System.out.println("  Parsed LocalDateTime    : " + parsedDt);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 9: Date/Time Creation Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION TRIFECTA:\r
   - 'now()'   : Captures current system clock.\r
   - 'of()'    : Constructs specific temporal instance.\r
   - 'parse()' : Parses ISO-8601 string ('2026-08-26').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"What format does 'LocalDate.parse(str)' expect by default in Java?",shortAnswer:"It expects the standard ISO-8601 calendar date format: 'YYYY-MM-DD' (e.g. '2026-08-26'). If the string violates this format (e.g. '26/08/2026'), it throws 'DateTimeParseException' unless a custom DateTimeFormatter is supplied.",explanation:"ISO-8601 is the default across all java.time parse methods.",hint:"Expects standard ISO-8601 format: YYYY-MM-DD.",level:"Beginner",codeExample:'LocalDate date = LocalDate.parse("2026-08-26"); // ISO-8601'}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Factory Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Date/Time Creation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"now()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"of()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"parse()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the three standard temporal instantiation patterns: capturing live system clocks, explicit calendar composition, and ISO-8601 string parsing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"DateTimeCreationPatternsDemo.java",highlightLines:[7,16,17,18,24,25,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Creation Patterns FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 003_005 Topic 9: Date Creation Patterns",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic9_creation_patterns_note.txt"})}),e.jsx(o,{note:"Every class in java.time hides its constructors and provides static factory methods like 'now()', 'of()', and 'parse()'. This ensures objects are immutable and valid! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{N as T,A as a,L as b,E as c,M as d};
