import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 10: Date Arithmetic (Immutable Operations): plusDays(), minusMonths(), withDayOfMonth()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.Month;\r
\r
public class DateArithmeticOperationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: IMMUTABLE DATE ARITHMETIC - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LocalDate invoiceDate = LocalDate.of(2026, Month.JANUARY, 15);\r
        System.out.println(">>> 1. Base Invoice Date: " + invoiceDate);\r
\r
        // 1. Adding Days, Weeks, Months, Years:\r
        LocalDate paymentDueDate = invoiceDate.plusDays(30);   // Net 30 payment terms\r
        LocalDate nextQuarter    = invoiceDate.plusMonths(3);\r
        LocalDate nextYear       = invoiceDate.plusYears(1);\r
\r
        System.out.println("\\n>>> 2. Forward Additions (plus...):");\r
        System.out.println("  Due Date (+30 Days)  : " + paymentDueDate);\r
        System.out.println("  Next Quarter (+3 Mo) : " + nextQuarter);\r
        System.out.println("  Next Year (+1 Yr)    : " + nextYear);\r
\r
        // 2. Subtractions (minus...):\r
        LocalDate auditPast = invoiceDate.minusMonths(6);\r
        System.out.println("\\n>>> 3. Backward Subtractions (minus...):");\r
        System.out.println("  Past Audit (-6 Mo)   : " + auditPast);\r
\r
        // 3. Absolute Adjusters (with...):\r
        LocalDate monthStart = invoiceDate.withDayOfMonth(1);   // First day of month\r
        LocalDate leapEnd    = LocalDate.of(2024, 2, 10).withDayOfMonth(29); // Leap year handling\r
\r
        System.out.println("\\n>>> 4. Temporal Mutation Adjusters (with...):");\r
        System.out.println("  First Day of Month   : " + monthStart);\r
        System.out.println("  Leap Year Adjusted   : " + leapEnd);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 10: Immutable Date Arithmetic\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARITHMETIC METHODS:\r
   - 'plusDays(n)' / 'plusWeeks(n)' / 'plusMonths(n)' / 'plusYears(n)'.\r
   - 'minusDays(n)' / 'minusMonths(n)' / 'minusYears(n)'.\r
   - 'withDayOfMonth(n)' / 'withYear(n)' (Field replacement).\r
   - All operations are 100% immutable.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What happens to the original 'LocalDate' instance when calling 'date.plusDays(10)'?",shortAnswer:"Nothing! Because 'LocalDate' is completely immutable, 'plusDays(10)' does not mutate the existing date object; it creates and returns a brand-new 'LocalDate' representing the updated calendar date.",explanation:"Guarantees zero side-effects in multi-threaded environments.",hint:"The original instance is untouched; a new instance is returned.",level:"Beginner",codeExample:"LocalDate due = today.plusDays(30); // today is unchanged"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Immutable Arithmetic"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Date Arithmetic: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"plusDays()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"minusMonths()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"withDayOfMonth()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master clean, side-effect-free date calculations: adding billing payment terms, subtracting audit windows, and replacing temporal fields with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"with...()"})," adjusters."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"DateArithmeticOperationsDemo.java",highlightLines:[7,18,19,20,27,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Date Arithmetic FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 003_005 Topic 10: Date Arithmetic Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic10_date_arithmetic_note.txt"})}),e.jsx(r,{note:"Notice how clean 'date.plusDays(30)' is compared to legacy Calendar where you had to write 'cal.add(Calendar.DAY_OF_MONTH, 30)' and it mutated the object! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 11: Measuring Date-Based Distance: java.time.Period (Years, Months, Days)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.Month;\r
import java.time.Period;\r
\r
public class PeriodDateDistanceCalculationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: java.time.Period DATE DISTANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LocalDate studentDob = LocalDate.of(2004, Month.JUNE, 18);\r
        LocalDate currentDate = LocalDate.of(2026, Month.AUGUST, 26);\r
\r
        // Calculating Exact Human Age in Years, Months, Days:\r
        Period age = Period.between(studentDob, currentDate);\r
\r
        System.out.println(">>> 1. Trainee Age Calculation (Student Swadeep Paul):");\r
        System.out.println("  Date of Birth : " + studentDob);\r
        System.out.println("  Current Date  : " + currentDate);\r
        System.out.printf("  Exact Age     : %d Years, %d Months, %d Days%n",\r
                age.getYears(), age.getMonths(), age.getDays());\r
\r
        // Custom Period Construction:\r
        Period warrantyPeriod = Period.of(2, 6, 0); // 2 Years, 6 Months\r
        LocalDate warrantyEnd = currentDate.plus(warrantyPeriod);\r
        System.out.println("\\n>>> 2. Applying Warranty Period (+2Y 6M): " + warrantyEnd);\r
\r
        System.out.println("\\n>>> KEY TRAIT: Period measures DATE-BASED units (Years, Months, Days).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 11: java.time.Period\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PERIOD RULES:\r
   - Date-based interval: Years, Months, Days.\r
   - Calculation: 'Period.between(startDate, endDate)'.\r
   - Inspection: 'getYears()', 'getMonths()', 'getDays()'.\r
   - Compatible with 'LocalDate'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is 'java.time.Period' used for in Java?",shortAnswer:"'Period' represents a date-based amount of time measured in Years, Months, and Days. It is used with 'LocalDate' to compute human-scale age, project deadlines, and contract terms (e.g. 'Period.between(dob, today)').",explanation:"For time-based units (hours, minutes, seconds), use Duration instead.",hint:"Measures date-based intervals in Years, Months, and Days.",level:"Beginner",codeExample:"Period age = Period.between(birthDate, LocalDate.now());"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Date Interval"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Measuring Date-Based Distance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.time.Period"})," (Years, Months, Days)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to compute exact human ages and contractual warranties: calculating calendar intervals between two ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"LocalDate"})," endpoints using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Period.between()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"PeriodDateDistanceCalculationDemo.java",highlightLines:[7,15,16,19,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Period FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 003_005 Topic 11: java.time.Period",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic11_period_date_distance_note.txt"})}),e.jsx(r,{note:"Never calculate age by dividing total days by 365.25! That causes birthday miscalculations due to leap years. Always use 'Period.between(dob, today)' for exact calendar age! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 12: Measuring Time-Based Distance: java.time.Duration (Hours, Minutes, Seconds)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.Duration;\r
import java.time.Instant;\r
import java.time.LocalTime;\r
\r
public class DurationTimeDistanceCalculationDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: java.time.Duration TIME DISTANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Measuring Distance Between LocalTimes:\r
        LocalTime examStart = LocalTime.of(10, 0, 0); // 10:00 AM\r
        LocalTime examEnd   = LocalTime.of(13, 30, 0); // 01:30 PM\r
\r
        Duration examDuration = Duration.between(examStart, examEnd);\r
\r
        System.out.println(">>> 1. Exam Session Duration:");\r
        System.out.println("  Total Duration : " + examDuration.toHours() + " Hours and " + (examDuration.toMinutes() % 60) + " Minutes");\r
        System.out.println("  Total Minutes  : " + examDuration.toMinutes() + " mins");\r
        System.out.println("  Total Seconds  : " + examDuration.toSeconds() + " secs");\r
\r
        // 2. High-Precision Code Execution Benchmarking with Instant:\r
        Instant t1 = Instant.now();\r
        Thread.sleep(50); // Simulating work\r
        Instant t2 = Instant.now();\r
\r
        Duration elapsed = Duration.between(t1, t2);\r
        System.out.printf("\\n>>> 2. Benchmark Elapsed Time: %d ms (%d ns)%n",\r
                elapsed.toMillis(), elapsed.toNanos());\r
\r
        System.out.println("\\n>>> SUMMARY: Period = Date (Years/Months/Days) vs Duration = Time (Hours/Mins/Secs/Nanos).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 12: java.time.Duration\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DURATION RULES:\r
   - Time-based interval: Hours, Minutes, Seconds, Nanoseconds.\r
   - Calculation: 'Duration.between(t1, t2)'.\r
   - Conversion: 'toHours()', 'toMinutes()', 'toMillis()', 'toNanos()'.\r
   - Compatible with 'LocalTime' and 'Instant'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the key difference between 'java.time.Period' and 'java.time.Duration'?",shortAnswer:"'Period' represents date-based amounts (Years, Months, Days) and is used with 'LocalDate'. 'Duration' represents time-based amounts (Hours, Minutes, Seconds, Nanoseconds) and is used with 'LocalTime', 'LocalDateTime', or 'Instant'.",explanation:"Period models human calendar concepts; Duration models machine timeline intervals.",hint:"Period is for date units (Years/Months/Days); Duration is for time units (Hours/Mins/Secs/Nanos).",level:"Intermediate",codeExample:"Duration d = Duration.between(startTime, endTime);"}];function D(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Time Interval"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Measuring Time-Based Distance: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"java.time.Duration"})," (Hours, Minutes, Seconds)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Benchmark and measure high-precision machine timelines: calculating elapsed execution nanoseconds and exam durations with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Duration.between()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"DurationTimeDistanceCalculationDemo.java",highlightLines:[7,16,17,19,23,24,25,29,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Duration FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 003_005 Topic 12: java.time.Duration",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic12_duration_time_distance_note.txt"})}),e.jsx(r,{note:"Remember the simple rule: If it has years or months, use Period. If it has hours, seconds, or milliseconds, use Duration! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 13: java.time.temporal.ChronoUnit: Single-Unit Distance Calculations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDate;\r
import java.time.Month;\r
import java.time.temporal.ChronoUnit;\r
\r
public class ChronoUnitDistanceCalculationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: ChronoUnit DISTANCE CALCULATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LocalDate courseStart = LocalDate.of(2026, Month.JANUARY, 1);\r
        LocalDate courseEnd   = LocalDate.of(2026, Month.DECEMBER, 31);\r
\r
        // Calculating Total Distance in Specific Single Units:\r
        long totalDays   = ChronoUnit.DAYS.between(courseStart, courseEnd);\r
        long totalWeeks  = ChronoUnit.WEEKS.between(courseStart, courseEnd);\r
        long totalMonths = ChronoUnit.MONTHS.between(courseStart, courseEnd);\r
\r
        System.out.println(">>> 1. Java Core Pro Batch 2026 Duration via ChronoUnit:");\r
        System.out.println("  Total Days   : " + totalDays + " days");\r
        System.out.println("  Total Weeks  : " + totalWeeks + " weeks");\r
        System.out.println("  Total Months : " + totalMonths + " months");\r
\r
        // Useful for billing interest calculation (e.g. days between loan issue and payment):\r
        LocalDate loanDate = LocalDate.of(2026, 3, 1);\r
        LocalDate repaymentDate = LocalDate.of(2026, 5, 15);\r
        long interestDays = ChronoUnit.DAYS.between(loanDate, repaymentDate);\r
        System.out.println("\\n>>> 2. AccoTax Loan Interest Days: " + interestDays + " days for interest compounding.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 13: ChronoUnit Calculations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHRONOUNIT RULES:\r
   - 'ChronoUnit.DAYS.between(d1, d2)'   → Total elapsed days.\r
   - 'ChronoUnit.MONTHS.between(d1, d2)' → Total elapsed months.\r
   - 'ChronoUnit.HOURS.between(t1, t2)'  → Total elapsed hours.\r
   - Avoid 'Period.getDays()' for total day calculations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why is 'ChronoUnit.DAYS.between(d1, d2)' preferred over 'Period.between(d1, d2).getDays()' when calculating total elapsed days?",shortAnswer:"'Period.between(d1, d2).getDays()' returns ONLY the residual day component after extracting full years and months (e.g. 1 year 2 months 5 days returns 5, NOT 430!). 'ChronoUnit.DAYS.between(d1, d2)' calculates the complete, total number of elapsed days.",explanation:"This is one of the most widespread bugs in date calculation code.",hint:"Period.getDays() returns the remaining days after months/years; ChronoUnit returns total count.",level:"Intermediate",codeExample:"long totalDays = ChronoUnit.DAYS.between(start, end); // Exact total days"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Single-Unit Measurement"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Single-Unit Distance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ChronoUnit.DAYS.between()"})," vs ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Period.getDays()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Avoid the classic Period trap: calculating total cumulative days, weeks, and months between two dates for loan interest compounding and project estimation using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ChronoUnit"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ChronoUnitDistanceCalculationsDemo.java",highlightLines:[7,19,20,21,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"ChronoUnit FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 003_005 Topic 13: ChronoUnit Calculations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic13_chronounit_note.txt"})}),e.jsx(r,{note:"If a loan lasts 1 year and 5 days, 'Period.between().getDays()' returns 5! You would miss 365 days of interest! Always use 'ChronoUnit.DAYS.between()' for total day calculations! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_005: Modern Date & Time API (java.time - JSR 310)\r
 * Topic 14: Formatting & Parsing: java.time.format.DateTimeFormatter (Thread-Safe)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.datetime;\r
\r
import java.time.LocalDateTime;\r
import java.time.format.DateTimeFormatter;\r
\r
public class DateTimeFormatterMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: DateTimeFormatter MASTERY (THREAD-SAFE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LocalDateTime now = LocalDateTime.of(2026, 8, 26, 15, 30, 45);\r
\r
        // 1. Predefined Standard ISO Formatter:\r
        String isoOutput = now.format(DateTimeFormatter.ISO_DATE_TIME);\r
        System.out.println(">>> 1. ISO Standard Format: " + isoOutput);\r
\r
        // 2. Custom Indian Standard Date-Time Pattern (dd/MM/yyyy hh:mm a):\r
        DateTimeFormatter indianPattern = DateTimeFormatter.ofPattern("dd/MM/yyyy hh:mm:ss a");\r
        String formattedIndian = now.format(indianPattern);\r
        System.out.println("\\n>>> 2. Indian Standard Format: " + formattedIndian);\r
\r
        // 3. Custom Formal Text Pattern (dd-MMMM-yyyy):\r
        DateTimeFormatter formalPattern = DateTimeFormatter.ofPattern("EEEE, dd MMMM yyyy");\r
        String formalText = now.format(formalPattern);\r
        System.out.println("\\n>>> 3. Formal Calendar Text   : " + formalText);\r
\r
        // 4. Parsing Custom Formatted String back to LocalDateTime:\r
        String inputStr = "26/08/2026 03:30:45 PM";\r
        LocalDateTime parsedBack = LocalDateTime.parse(inputStr, indianPattern);\r
        System.out.println("\\n>>> 4. Parsed from Custom String: " + parsedBack);\r
\r
        System.out.println("\\n>>> KEY ADVANTAGE: DateTimeFormatter is 100% IMMUTABLE and THREAD-SAFE (Unlike SimpleDateFormat)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_005: Modern Date & Time API (java.time)\r
Topic 14: DateTimeFormatter Mastery\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FORMATTER PATTERNS:\r
   - 'dd/MM/yyyy'           : '26/08/2026'.\r
   - 'dd-MMMM-yyyy'         : '26-August-2026'.\r
   - 'hh:mm:ss a'           : '03:30:45 PM' (12-hour).\r
   - 'HH:mm:ss'             : '15:30:45' (24-hour).\r
   - 100% Immutable and Thread-Safe.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"Why is 'java.time.format.DateTimeFormatter' superior to legacy 'java.text.SimpleDateFormat'?",shortAnswer:"'DateTimeFormatter' is completely immutable and thread-safe. It can be safely declared as a 'public static final' constant and shared across thousands of concurrent threads without synchronization or ThreadLocal wrappers, whereas SimpleDateFormat corrupted state during concurrent access.",explanation:"Standard practice in Spring Boot controllers and microservice formatters.",hint:"Immutable and thread-safe; can be safely stored in static final constants.",level:"Beginner",codeExample:'public static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("dd/MM/yyyy");'}];function M(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Thread-Safe Formatting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Formatting & Parsing with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"DateTimeFormatter"})," (Thread-Safe)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build high-concurrency formatting pipelines: creating custom patterns like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"dd/MM/yyyy HH:mm:ss"'})," and storing thread-safe formatters in static constants."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"DateTimeFormatterMasteryDemo.java",highlightLines:[7,16,20,21,25,26,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"DateTimeFormatter FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 003_005 Topic 14: DateTimeFormatter Mastery",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_005_topic14_datetime_formatter_note.txt"})}),e.jsx(r,{note:"You can declare 'public static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern(\\'dd-MM-yyyy\\');' once at class level and share it across 100 threads safely! SimpleDateFormat would have crashed! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"}));export{N as T,P as a,C as b,E as c,I as d};
