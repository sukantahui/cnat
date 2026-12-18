import{b as n,j as e,a9 as g}from"./vendor-react-core-ChRuzK86.js";import{F as b}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{P as N}from"./vendor-prism-BM9Myt4o.js";function S({code:m,title:p="Shell Script",highlightLines:s=[]}){const c=n.useRef(null);return n.useEffect(()=>{N.highlightAll()},[m]),e.jsxs("div",{className:"rounded-xl overflow-hidden border border-slate-700 bg-[#1e1e1e]",children:[e.jsx("div",{className:"px-4 py-2 text-sm bg-[#252526] text-slate-200 border-b border-slate-700",children:p}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm leading-relaxed",children:e.jsx("code",{ref:c,className:"language-bash",children:m})})]})}function o({fileModule:m,title:p=null,highlightLines:s=[],showEscapes:c=!1}){const[h,i]=n.useState(""),[x,l]=n.useState(!0);n.useEffect(()=>{if(!m){l(!1);return}typeof m=="string"?(i(d(m)),l(!1)):r(m)},[m,c]);function d(t){let a=t.replace(/\r\n/g,`
`);return c?a.replace(/\n/g,`\\n
`):a}async function r(t){try{if(l(!0),t?.then){const a=await t;a?.default&&i(d(a.default))}else t?.default&&i(d(t.default))}catch(a){console.error("Error loading shell script:",a)}finally{l(!1)}}return x?e.jsxs("div",{className:"text-center py-8 text-slate-400",children:[e.jsx("div",{className:"animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-500 mx-auto mb-2"}),"Loading shell script..."]}):e.jsx(S,{code:h,title:p||"Shell Script",highlightLines:s})}const A=[{question:"What does the `cal` command display by default when run without arguments?",shortAnswer:"The calendar of the current month, with today's date highlighted if supported.",explanation:"`cal` shows a simple ASCII calendar of the current month, aligning days under weekdays (Sun to Sat by default). It highlights the current day in many terminal emulators using reverse video.",hint:"Think about what you'd want to see when you just type `cal` on a random day.",level:"basic",codeExample:`cal
# Outputs current month's calendar`},{question:"How can you display the calendar for a specific month and year, e.g., December 1998?",shortAnswer:"`cal 12 1998` or `cal dec 1998`",explanation:"The `cal` command accepts month (1-12 or name) and year (1-9999). Month first, then year. For December 1998: `cal 12 1998` or `cal dec 1998`.",hint:"Remember that month comes before year, unlike the `date` command.",level:"basic",codeExample:`cal 12 1998
cal dec 1998`},{question:"What does the `-3` option do in `cal -3`?",shortAnswer:"Displays the previous, current, and next month side by side.",explanation:"The `-3` option shows three months: last month, current month, and next month, arranged in three columns. Very useful for planning across month boundaries.",hint:"Think of seeing three months at a glance – last, now, next.",level:"basic",codeExample:"cal -3"},{question:"How can you display the entire year 2025 using `cal`?",shortAnswer:"`cal 2025` or `cal -y 2025`",explanation:"Passing only a year to `cal` shows all 12 months of that year. Also the `-y` option forces year view even if current year is default.",hint:"Try `cal 2025` and compare with `cal -y` (same result).",level:"basic",codeExample:`cal 2025
cal -y 2025`},{question:"What is the purpose of the `-j` option?",shortAnswer:"Displays Julian dates (day-of-year numbers, 1-366) instead of day-of-month.",explanation:"Julian date mode shows each day as a number from 1 to 365 (or 366 in leap years), counting from January 1. Useful for day-of-year calculations.",hint:"If you need to know 'the 150th day of the year', `cal -j` gives you that mapping.",level:"intermediate",codeExample:`cal -j
# March 1 becomes 60 (in non-leap year)`},{question:"How would you make Monday the first day of the week in the calendar?",shortAnswer:"Use the `-m` option: `cal -m`",explanation:"By default, many systems start the week on Sunday. `-m` shifts the display to Monday-first, which is common in many countries (ISO 8601).",hint:"Look up 'Monday first day of week cal' – the option is simple.",level:"intermediate",codeExample:"cal -m"},{question:"Why does `cal 9 1752` show missing days (Sept 3-13)?",shortAnswer:"The Gregorian calendar reform caused 11 days to be skipped when switching from Julian to Gregorian.",explanation:"In September 1752, Britain and its colonies adopted the Gregorian calendar, skipping September 3-13 to realign dates. The `cal` command accurately models this historical change.",hint:"Think about calendar reforms – not a bug but a history lesson.",level:"expert",codeExample:`cal 9 1752
# Output shows days 1,2, then 14-30`},{question:"How can you disable highlighting of the current day?",shortAnswer:"Use `cal -h`",explanation:"The `-h` option turns off the highlighting (reverse video) of today's date. Useful when redirecting output to a file or when highlight codes cause issues in scripts.",hint:"Sometimes you don't want escape characters in logs.",level:"intermediate",codeExample:"cal -h > calendar.txt"},{question:"How would you show only the previous, current, and next month in Julian date format?",shortAnswer:"`cal -j -3`",explanation:"Options can be combined. `-j -3` gives the three-month view with Julian day numbers.",hint:"Combine any options that make sense together.",level:"intermediate",codeExample:"cal -j -3"},{question:"What happens if you give `cal 0 2025`?",shortAnswer:"It shows December of the previous year (2024).",explanation:"Month 0 is interpreted as December of the year before the provided year. This is a quirky but useful feature for looping.",hint:"Try `cal 0 2025` and compare with `cal 12 2024`.",level:"expert",codeExample:`cal 0 2025
# Same as cal 12 2024`},{question:"How can you determine if a given year is a leap year using `cal`?",shortAnswer:"Check if February has 29 days: `cal 02 2024 | grep 29`",explanation:"If `cal 02 year` outputs a line with 29, it's a leap year. You can script this by counting lines containing '29'.",hint:"Leap year = February 29 exists.",level:"intermediate",codeExample:"if cal 02 2024 | grep -q 29; then echo 'Leap year'; fi"},{question:"What is the maximum year `cal` can handle on most Linux systems?",shortAnswer:"Usually 9999, but some versions go up to 999999.",explanation:"The `cal` command historically supports years 1-9999. GNU cal can handle up to year 999999, but output becomes unreadable due to column widths.",hint:"Try `cal 10000` on your system – an error may occur.",level:"expert",codeExample:`cal 9999  # works
cal 10000 # may fail`},{question:"How can you display a calendar with week numbers?",shortAnswer:"Use `ncal` command (if available) with `-w` or `-W` options.",explanation:"The traditional `cal` does not show ISO week numbers. The `ncal` (new cal) utility offers `-w` to show week numbers. On some systems `cal -w` might work.",hint:"Check `man ncal` – not all systems have it.",level:"expert",codeExample:"ncal -w"},{question:"How would you extract today's day-of-month from `cal` output?",shortAnswer:"`cal | awk 'NR==3 {print $(NF-1)}'` (but fragile). Better: `date +%d`.",explanation:"Parsing `cal` for today's date is unreliable because highlighting adds escape codes. Use `date` instead. But for learning, you can try: `cal | tail -n +3 | grep -o '[0-9]*' | tail -1`.",hint:"There's a dedicated command for today's date: `date`.",level:"expert",codeExample:`date +%d   # recommended
cal | grep $(date +%e)  # messy`},{question:"Can `cal` output in a single line for scripting?",shortAnswer:"Not directly, but you can use `cal | tr '\n' ' '` to flatten.",explanation:"`cal` is designed for humans, not scripting friendly. For machine-readable calendars, consider `date` or custom scripts. However, `cal -h | paste -s -d ' '` can produce a single line.",hint:"Think about why `cal` uses multiple columns – readability.",level:"expert",codeExample:`cal -h | tr '
' ' ' | sed 's/ $//'`},{question:"Why does `cal` sometimes show a line like 'Su Mo Tu We Th Fr Sa' twice?",shortAnswer:"It's the header repeated for each month when showing multiple months (e.g., `cal -3`).",explanation:"When displaying side-by-side months, `cal` repeats the weekday header under each month column for clarity.",hint:"Observe the output of `cal -3` – there are three column headers.",level:"basic",codeExample:"cal -3 | head -4"},{question:"How can you highlight an arbitrary date in `cal` output without using a terminal's reverse video?",shortAnswer:"Pipe through `sed` and add ANSI color codes around that date.",explanation:"You can use `sed` to wrap a specific day number with color escape sequences. Example: `cal | sed 's/15/\\\x1B[42m&\\\x1B[0m/'` to highlight the 15th in green background.",hint:"ANSI escape codes are `\x1B[` followed by style and `m`.",level:"expert",codeExample:"cal | sed 's/15/\\\x1B[43m&\\\x1B[0m/'"},{question:"What is the difference between `cal` and `ncal` commands?",shortAnswer:"`ncal` is an alternative with different layout (Monday first, week numbers, sideways orientation).",explanation:"`ncal` (new cal) shows a calendar from Monday to Sunday, includes week numbers, and can rotate the output. Many systems include both.",hint:"Try `ncal -b` for the classic cal style.",level:"intermediate",codeExample:`ncal
ncal -b  # similar to cal`},{question:"How would you generate a calendar of the next 12 months starting from the current month?",shortAnswer:"Use a loop with `date` to add months, then call `cal` for each month-year.",explanation:'`cal` cannot show a rolling year; you\'d need a script: `for i in {0..11}; do date -d "+$i months" +%m\\ %Y; done | xargs -n2 cal`',hint:"Combine `date` arithmetic with `cal`.",level:"expert",codeExample:`for i in {0..11}; do cal $(date -d "+$i months" +%m) $(date -d "+$i months" +%Y); echo '---'; done`},{question:"Why does `cal` show the year 1900 as not having a February 29?",shortAnswer:"1900 is not a leap year (divisible by 100 but not by 400).",explanation:"The Gregorian rule: leap year if divisible by 4, except centuries not divisible by 400. 1900 fails the century rule.",hint:"Check `cal 02 1900 | grep 29` – no output.",level:"intermediate",codeExample:`cal 02 1900
# February has 28 days`},{question:"How can you display only the current month's calendar without any escape codes (plain ASCII)?",shortAnswer:"`cal -h` disables highlighting, but for complete safety, also pipe through `cat -A` or redirect to file.",explanation:"`-h` stops reverse video, but some terminals might still add codes. Use `cal -h 2>/dev/null` or `cal -h | col -b` to strip.",hint:"For logs, always use `cal -h`.",level:"intermediate",codeExample:"cal -h > plain_cal.txt"},{question:"What does the `cal` command do when given three arguments, e.g., `cal 25 12 2025`?",shortAnswer:"It shows the calendar for December 2025, and highlights the 25th if it exists.",explanation:"Three arguments: day, month, year. The day must be 1-31. It shows the month calendar with that day highlighted (if terminal supports).",hint:"Try `cal 25 12 2025` – December 25, 2025 is highlighted.",level:"advanced",codeExample:"cal 25 12 2025"},{question:"How can you count how many Sundays are in the current month using `cal` and shell commands?",shortAnswer:"`cal | awk '/^Su/ {print $2, $3, $4, $5, $6, $7}' | wc -w` (inexact) – Better: `cal | grep -c '^.[0-9]'`",explanation:"Because Sunday is the first column, you can count lines in the calendar body that have a number in the first field. A reliable way: `cal | sed -n '3,8p' | awk '{print $1}' | grep -c '[0-9]'`",hint:"Sundays appear in the first column of each week row.",level:"expert",codeExample:"cal | tail -n +3 | head -6 | awk '{print $1}' | grep -c '[0-9]'"},{question:"What is the origin of the `cal` command?",shortAnswer:"It first appeared in Version 7 Unix (1979), written by Dennis Ritchie.",explanation:"The calendar utility was part of the original Unix toolbox. Its implementation in C has influenced all later versions.",hint:"Think of Unix's philosophy: small, focused tools.",level:"basic",codeExample:"man cal | head -5  # shows history on some systems"},{question:"How does `cal` handle years before 1582 (pre-Gregorian)?",shortAnswer:"It proleptically extends the Gregorian calendar backward, ignoring Julian calendar.",explanation:"Most `cal` implementations assume the Gregorian calendar rules for all years, even before 1582. So historical dates may not match actual ancient calendars.",hint:"Check `cal 10 1582` – it shows the month when Gregorian started.",level:"expert",codeExample:"cal 10 1582  # October 1582 had 15-31 only"},{question:"Can `cal` display a calendar in a different language?",shortAnswer:"Yes, by setting the `LC_TIME` locale, e.g., `LC_TIME=fr_FR cal`.",explanation:"The `cal` command respects locale settings for month and weekday names. Install language packs and set `LC_TIME` to get translated calendars.",hint:"Try `LC_TIME=es_ES cal` for Spanish month names.",level:"advanced",codeExample:"LC_TIME=de_DE cal"},{question:"How would you create an infinite loop that displays the current month's calendar and refreshes every hour?",shortAnswer:"`while true; do clear; cal; sleep 3600; done`",explanation:"Combine `clear` to overwrite the screen, `sleep` for interval. Use `watch -n 3600 cal` even simpler.",hint:"`watch` is built for periodic commands.",level:"intermediate",codeExample:"watch -n 3600 cal"},{question:"Why might `cal` produce different output on macOS vs Linux?",shortAnswer:"macOS uses BSD `cal`; Linux generally uses GNU `cal`. Options differ (e.g., `-m` for Monday start on GNU, but macOS uses different flags).",explanation:"GNU cal has options like `-m`, while BSD cal might use `-C` or other. Always check `man cal` for your system.",hint:"Cross-platform scripts should test for available options.",level:"expert",codeExample:`cal --version  # GNU
cal -V          # BSD`},{question:"How can you embed the current month's calendar into a web page using server-side scripting?",shortAnswer:"Use `exec('cal -h')` in PHP or `subprocess` in Python to capture output and wrap in `<pre>`.",explanation:"Because `cal` outputs plain text, you can execute it from any language, capture stdout, and present it inside `<pre>` tags. Disable highlighting (`-h`) to avoid escape codes.",hint:"Sanitize output for web (no ANSI codes).",level:"expert",codeExample:`# Python example:
import subprocess
output = subprocess.run(['cal', '-h'], capture_output=True, text=True).stdout
print(output)`},{question:"What is the difference between `cal` and `gcal` (GNU calendar)?",shortAnswer:"`gcal` is a more feature-rich calendar program supporting holidays, reminders, and complex recurrences.",explanation:"GNU `gcal` can display calendars for multiple years, highlight holidays, and parse calendar files. `cal` is minimal; `gcal` is advanced but not always installed.",hint:"If you need holiday lists, look into `gcal`.",level:"expert",codeExample:"gcal -H  # show today with holidays"}],E=`#!/bin/bash
# cal_basic.sh - Demonstrates basic usage of the cal command
# Purpose: Show current month, specific month/year, and highlight today

echo "=== Basic cal command examples ==="
echo

echo "1. Default: current month"
cal

echo -e "\\n2. Specific month and year (March 2025)"
cal 03 2025

echo -e "\\n3. Only year (full year 2025)"
cal 2025

echo -e "\\n4. Today's date highlighted (if terminal supports)"
cal | sed "s/$(date +%e)/\\\\\\x1b[7m&\\\\\\x1b[0m/"

echo -e "\\n✅ Tip: 'cal' alone is quick for date reference."`,C=`#!/bin/bash
# cal_options.sh - Explore important options of cal
# Options covered: -3, -y, -j, -m

echo "=== cal command options demo ==="
echo

echo "1. Previous, current, next month (-3)"
cal -3

echo -e "\\n2. Full year (-y)"
cal -y

echo -e "\\n3. Julian dates (day-of-year) (-j)"
cal -j

echo -e "\\n4. Monday as first day of week (-m)"
cal -m

echo -e "\\n5. Combine options: show previous/next month in Julian format"
cal -j -3

echo -e "\\n💡 Pro tip: Use 'cal -3' in your .bashrc for a weekly context."`,T=`#!/bin/bash
# cal_scripting.sh - Using cal in real scripts
# Examples: count days until end of month, generate monthly reports

echo "=== Scripting with cal ==="

# Get current month's last day (by parsing Julian output)
# This is a robust way: use cal -j and take last number
last_day=$(cal -j | awk 'NF {last=$NF} END {print last}')
echo "📅 Today is day number $(date +%j) of the year."
echo "📆 Last day of this month (Julian): $last_day"

days_left=$((last_day - $(date +%j)))
echo "⏳ Days left in this month: $days_left"

# Create a backup filename with month-year
backup_file="backup_$(date +%b_%Y).tar.gz"
echo "🗄️ Suggested backup filename: $backup_file"

# Example: Send a calendar report via email (commented for safety)
# cal -3 | mail -s "Monthly Calendar" admin@example.com

echo "✅ Great for scheduled cron jobs."`,$=`#!/bin/bash
# cal_yearly.sh - Annual calendar generation and formatting

year=\${1:-2025}  # allow user to pass year, default 2025

echo "=== Yearly Calendar for $year ==="
echo

# Full year view
cal -y $year

# Count number of months with 31 days in that year
count_31=$(cal $year | grep -E "31" | wc -l)
echo -e "\\n📊 Months containing 31 days: $count_31"

# Determine if it's a leap year
if cal $year | grep -q "29"; then
    echo "🍀 $year is a leap year!"
else
    echo "📆 $year is not a leap year."
fi

# Generate a simple monthly report header for logs
for month in {1..12}; do
    echo "--- $(cal $month $year | head -n1) ---" >> yearly_report.txt
done
echo "📄 Yearly report saved to yearly_report.txt"

echo -e "\\n💡 Use 'cal 2025' for a quick glance at holidays planning."`,q=()=>{const p=new Date().getFullYear()-1998,[s,c]=n.useState("cal"),[h,i]=n.useState(""),[x,l]=n.useState(!1);return n.useEffect(()=>{l(!0),setTimeout(()=>l(!1),300);const r={cal:`     March 2025
Su Mo Tu We Th Fr Sa
                   1
 2  3  4  5  6  7  8
 9 10 11 12 13 14 15
16 17 18 19 20 21 22
23 24 25 26 27 28 29
30 31`,"cal -3":`     February 2025              March 2025               April 2025
Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa
                   1                     1         1  2  3  4  5
 2  3  4  5  6  7  8   2  3  4  5  6  7  8   6  7  8  9 10 11 12
 9 10 11 12 13 14 15   9 10 11 12 13 14 15  13 14 15 16 17 18 19
16 17 18 19 20 21 22  16 17 18 19 20 21 22  20 21 22 23 24 25 26
23 24 25 26 27 28     23 24 25 26 27 28 29  27 28 29 30
                      30 31`,"cal -y":`                            2025
      January               February               March
Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa
          1  2  3  4                     1                     1
 5  6  7  8  9 10 11   2  3  4  5  6  7  8   2  3  4  5  6  7  8
12 13 14 15 16 17 18   9 10 11 12 13 14 15   9 10 11 12 13 14 15
19 20 21 22 23 24 25  16 17 18 19 20 21 22  16 17 18 19 20 21 22
26 27 28 29 30 31     23 24 25 26 27 28     23 24 25 26 27 28 29
                                            30 31
... (continues for all months)`,"cal -j":`        March 2025
Sun Mon Tue Wed Thu Fri Sat
                      60
 61  62  63  64  65  66  67
 68  69  70  71  72  73  74
 75  76  77  78  79  80  81
 82  83  84  85  86  87  88
 89  90`,"cal 2025":`                            2025
      January               February               March
Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa  Su Mo Tu We Th Fr Sa
          1  2  3  4                     1                     1
 5  6  7  8  9 10 11   2  3  4  5  6  7  8   2  3  4  5  6  7  8
... (full year view)`};i(r[s]||r.cal)},[s]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent mb-4",children:"📅 The 'cal' Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Display calendars in the terminal — a timeless Unix utility for date awareness, planning, and scripting."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try it live"]}),e.jsx("div",{className:"flex flex-wrap gap-3 mb-6",children:["cal","cal -3","cal -y","cal -j","cal 2025"].map(r=>e.jsx("button",{onClick:()=>c(r),className:g("px-4 py-2 rounded-lg font-mono text-sm transition-all",s===r?"bg-blue-600 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"),children:r},r))}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsx("span",{children:s})]}),e.jsx("pre",{className:g("whitespace-pre-wrap transition-opacity duration-300",x?"opacity-70":"opacity-100"),children:h})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 Interactive simulation — try different options!"})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `cal`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"cal"})," command (short for ",e.jsx("strong",{children:"calendar"}),") displays a simple ASCII calendar in the terminal. It has been part of Unix and Linux systems since the early days, originally appearing in Version 7 Unix (1979)."]}),e.jsxs("p",{children:["By default, ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"cal"})," shows the current month, with today's date highlighted (in most terminal emulators). It supports various options to show previous/next months, full years, Julian dates, and custom date ranges."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"cal [options] [[day] month] year"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Display a calendar in text format."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Outputs calendar to stdout (exit code 0 on success)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," For date reference, planning, log file timestamps, backup scripts, or CLI dashboards."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"System Administration:"})," Quickly check dates when reviewing logs (e.g., ",e.jsx("code",{className:"text-sm",children:"cal 12 2024"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Backup Scheduling:"})," Combine with ",e.jsx("code",{className:"text-sm",children:"cron"})," to generate monthly calendar reports."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Educational Tools:"})," Teach students about date arithmetic and Gregorian calendar logic."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"CLI Dashboards:"})," Embed ",e.jsx("code",{className:"text-sm",children:"cal -3"})," in ",e.jsx("code",{className:"text-sm",children:".bashrc"})," or welcome messages."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Historical Research:"})," ",e.jsx("code",{className:"text-sm",children:"cal 9 1752"})," shows the Gregorian calendar adoption (11 days missing!)."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Jump to a specific month:"})," ",e.jsx("code",{className:"text-sm",children:"cal 08 2025"})," (month can be 1-12 or name like 'Aug')."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Julian dates:"})," ",e.jsx("code",{className:"text-sm",children:"cal -j"})," shows day-of-year numbers (1-366). Great for data processing."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Highlight today:"})," Use ",e.jsx("code",{className:"text-sm",children:'cal | sed "s/$(date +%e)/\\\\\\x1b[7m&\\\\\\x1b[0m/"'})," for reverse video."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"As a countdown:"})," ",e.jsx("code",{className:"text-sm",children:'echo $(( ($(date -d "2025-12-31" +%s) - $(date +%s)) / 86400 ))'})," days left — use cal to verify."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Monday first week:"})," ",e.jsx("code",{className:"text-sm",children:"cal -m"})," (many regions start week on Monday)."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"📊 How `cal` Processes Your Request"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"60",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. User types"}),e.jsx("text",{x:"110",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontFamily:"monospace",children:"cal 03 2025"}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"225",y:"60",textAnchor:"middle",fill:"#6b7280",fontSize:"10",children:"parse"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. Parse options"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"month=3, year=2025"}),e.jsx("text",{x:"350",y:"95",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"highlight today (optional)"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Compute grid"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"days, weeks,"}),e.jsx("text",{x:"590",y:"95",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"starting weekday"}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"60",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Display"}),e.jsx("text",{x:"810",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"ASCII calendar"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Command-line → option parsing → Gregorian calculation → formatted output"}),e.jsx("circle",{cx:"810",cy:"180",r:"15",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"810",y:"184",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Today"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-4",children:"✨ Hover over each step to see emphasis — `cal` translates your request into a formatted calendar grid."})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(o,{fileModule:E,title:"Basic Calendar Display",highlightLines:[5,8]}),e.jsx(o,{fileModule:C,title:"Using Common Options (-3, -y, -j)",highlightLines:[3,7,11]}),e.jsx(o,{fileModule:T,title:"Calendar in Scripts (backup planning)",highlightLines:[10,15]}),e.jsx(o,{fileModule:$,title:"Year Overview & Automation",highlightLines:[6,12]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Wrong order:"})," ",e.jsx("code",{className:"text-sm",children:"cal 2025 03"})," — year must be first if only two args? Actually ",e.jsx("code",{children:"cal month year"})," or ",e.jsx("code",{children:"cal year"}),". Many confuse with ",e.jsx("code",{children:"date"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming highlighting everywhere:"})," Not all terminals highlight current day; use ",e.jsx("code",{children:"cal -h"})," to disable if needed."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Gregorian vs Julian:"})," ",e.jsx("code",{children:"cal -j"})," still follows Gregorian calendar rules, only changes numbering."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Leap year confusion:"})," Check ",e.jsx("code",{children:"cal 02 2100"})," — 2100 is not a leap year (divisible by 100 but not 400)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing year range:"})," Default year range 1-9999? Actually many versions support 1-9999, but be careful with historical BC."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use `cal -3` for context:"})," Shows previous, current, next month — great for planning."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `grep`:"})," ",e.jsx("code",{className:"text-sm",children:'cal | grep -E "2025|March"'})," to highlight."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Create an alias:"})," ",e.jsx("code",{className:"text-sm",children:"alias wk='cal -3'"})," for quick weekly view."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Documentation:"})," Always use ",e.jsx("code",{className:"text-sm",children:"man cal"})," for version-specific options."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Script friendly:"})," Use ",e.jsx("code",{className:"text-sm",children:"cal -h"})," (no highlight) and redirect to files without escape codes."]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["How would you display the calendar for your birth month and year using ",e.jsx("code",{children:"cal"}),"?"]}),e.jsxs("li",{children:["What happens if you give ",e.jsx("code",{children:"cal 0 2025"}),"? Try it! (Month 0 is December previous year)"]}),e.jsxs("li",{children:["Why does ",e.jsx("code",{children:"cal 9 1752"})," show missing days (Sep 3-13)? Historical calendar reform."]}),e.jsxs("li",{children:["How can you use ",e.jsx("code",{children:"cal"})," inside a ",e.jsx("code",{children:".bashrc"})," welcome message without slowing login?"]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsxs("li",{children:["✅ Can display current month with ",e.jsx("code",{children:"cal"}),"."]}),e.jsxs("li",{children:["✅ Can show previous/current/next month using ",e.jsx("code",{children:"-3"}),"."]}),e.jsxs("li",{children:["✅ Can show full year with ",e.jsx("code",{children:"-y"})," or ",e.jsx("code",{children:"cal 2025"}),"."]}),e.jsxs("li",{children:["✅ Can use Julian dates ",e.jsx("code",{children:"-j"})," for day-of-year."]}),e.jsxs("li",{children:["✅ Knows that ",e.jsx("code",{children:"cal"})," follows Gregorian calendar rules."]}),e.jsxs("li",{children:["✅ Understands that ",e.jsx("code",{children:"cal"})," is for display, not for date arithmetic."]})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(b,{title:"Frequently Asked Questions about cal Command",questions:A})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",p," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," When teaching ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-800 px-1 rounded",children:"cal"}),", I always start with the historical 1752 example — it grabs attention and shows why calendar logic matters. Also, ask students to write a one-liner that displays a 3-month calendar and counts how many days until the end of the year. This transforms a simple command into a scripting challenge."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," ",e.jsx("code",{children:"cal"}),` is often the first command new users see that has "magic" (highlighting). Ensure they understand it's not a GUI but a powerful terminal utility used daily by sysadmins.`]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Combine ",e.jsx("code",{children:"cal -j"})," with ",e.jsx("code",{children:"bc"})," to calculate the average day number of the current month — then discuss why Julian dates are used in data pipelines."]})]})]})})]})},re=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),W=[{question:"What does the `date` command display by default?",shortAnswer:"Current system date and time in the local timezone.",explanation:"Without options, `date` outputs the current date, time, timezone, and day of week (e.g., 'Tue Mar 18 14:30:00 IST 2025').",hint:"Try simply typing `date` in your terminal.",level:"basic",codeExample:"date"},{question:"How can you output the date in YYYY-MM-DD format?",shortAnswer:"`date +%Y-%m-%d`",explanation:"%Y = 4-digit year, %m = month (01-12), %d = day of month (01-31). Hyphens are literal characters.",hint:"Format specifiers are case-sensitive.",level:"basic",codeExample:"date +%Y-%m-%d"},{question:"What does `date +%s` output?",shortAnswer:"Seconds since the Unix epoch (1970-01-01 00:00:00 UTC).",explanation:"It's a machine-readable timestamp, very useful for calculating differences and sorting.",hint:"Try to convert it back using `date -d @timestamp`.",level:"intermediate",codeExample:"date +%s"},{question:"How do you display UTC time instead of local time?",shortAnswer:"`date -u` or `date --utc`",explanation:"The `-u` flag forces UTC, ignoring local timezone settings.",hint:"Useful for logs across servers in different timezones.",level:"basic",codeExample:"date -u"},{question:"How can you display yesterday's date?",shortAnswer:"`date -d 'yesterday'` or `date -d '1 day ago'`",explanation:"The `-d` option allows date string manipulation (GNU date).",hint:"Try `date -d 'last Friday'` for weekly reports.",level:"intermediate",codeExample:"date -d 'yesterday' +%F"},{question:"What is the purpose of the `-d` option?",shortAnswer:"To display a specified date/time instead of the current one.",explanation:"You can give relative strings (yesterday, next week) or absolute dates (2025-12-25).",hint:"Also known as `--date`.",level:"intermediate",codeExample:"date -d '2025-12-25'"},{question:"How do you get the day of the week (e.g., Monday) from a date?",shortAnswer:"`date +%A`",explanation:"%A gives full weekday name; %a gives abbreviated (Mon, Tue).",hint:"Works for any date when combined with `-d`.",level:"basic",codeExample:"date +%A"},{question:"What is the difference between `%H` and `%I` format specifiers?",shortAnswer:"%H is 24-hour (00-23), %I is 12-hour (01-12).",explanation:"Use `%p` for AM/PM indicator when using 12-hour format.",hint:"Try `date +'%I:%M %p'`.",level:"basic",codeExample:"date +'%H:%M' vs date +'%I:%M %p'"},{question:"How can you set the system date using `date`?",shortAnswer:"`sudo date -s '2025-03-18 10:30:00'`",explanation:"Setting requires root privileges. The format is generally 'YYYY-MM-DD HH:MM:SS'.",hint:"Be careful – changing time can break cron and logs.",level:"expert",codeExample:"sudo date -s '2025-03-18 10:30:00'"},{question:"Why does `date -d '2025-02-30'` produce an error?",shortAnswer:"February 30 is an invalid date.",explanation:"`date` validates the date; invalid ones cause 'invalid date' error.",hint:"Always use `date -d` with valid dates.",level:"intermediate",codeExample:"date -d '2025-02-30'"},{question:"How can you parse a custom format string into a date?",shortAnswer:"Use `date -d` with a human-readable format or convert with `date --date='...'`.",explanation:"GNU date is flexible, but not all formats are accepted. Use `date -d '03/18/2025'` for US style.",hint:"BSD date (macOS) may require different syntax.",level:"expert",codeExample:"date -d 'March 18 2025'"},{question:"What is the ISO 8601 format and how to get it?",shortAnswer:"`date -Iseconds` (or `-Iminutes`, `-Idate`).",explanation:"ISO 8601 standard: YYYY-MM-DDTHH:MM:SS+tz. Great for logs and APIs.",hint:"Also `date --iso-8601=seconds`.",level:"intermediate",codeExample:"date -Iseconds"},{question:"How do you get the last second of the current month?",shortAnswer:"`date -d 'next month - 1 second'`",explanation:"Combination of relative offsets: first day of next month minus one second.",hint:"Try `date -d '$(date -d 'next month' +%Y-%m-01) - 1 second'`",level:"expert",codeExample:"date -d 'next month - 1 second'"},{question:"What does the `%j` specifier do?",shortAnswer:"Day of year (001-366).",explanation:"Useful for Julian date calculations.",hint:"Combine with `-d` to get day-of-year for any date.",level:"intermediate",codeExample:"date +%j"},{question:"How can you display the date in a different timezone without changing system time?",shortAnswer:"Set the `TZ` environment variable: `TZ='America/New_York' date`",explanation:"TZ overrides the system timezone for that command only.",hint:"Use `TZ=UTC date` for UTC without `-u`.",level:"advanced",codeExample:"TZ='Asia/Tokyo' date"},{question:"Why does my `date -d '2 days ago'` not work on macOS?",shortAnswer:"macOS uses BSD date which has different `-j` flags; `-d` expects a different format.",explanation:"On macOS, use `date -j -v-2d` (additive) or `date -j -f` for parsing.",hint:"Always check `man date` on your system.",level:"expert",codeExample:"date -j -v-2d +%F"},{question:"How can you calculate the difference between two dates in seconds?",shortAnswer:"Convert both to epoch seconds and subtract.",explanation:"`echo $(( $(date -d '2025-12-31' +%s) - $(date +%s) ))`",hint:"Divide by 86400 for days.",level:"expert",codeExample:"diff=$(( $(date -d '2025-12-31' +%s) - $(date +%s) )); echo $diff"},{question:"What is the purpose of `date -R`?",shortAnswer:"Outputs date in RFC 2822 email format.",explanation:"Commonly used in HTTP headers and email Date: fields.",hint:"Example: 'Tue, 18 Mar 2025 14:30:00 +0530'",level:"intermediate",codeExample:"date -R"},{question:"How do you prevent `date` from adding newline?",shortAnswer:"Use `printf` or `echo -n` with command substitution, or `date | tr -d '\n'`.",explanation:"`date` always adds a newline; you can strip it.",hint:"`printf '%s' \"$(date)\"` works.",level:"advanced",codeExample:`printf '%s' "$(date)"`},{question:"Can `date` show nanoseconds?",shortAnswer:"Yes, with `%N` specifier (GNU date).",explanation:"%N outputs nanoseconds (9 digits). Not available on all platforms.",hint:"`date +%s.%N` gives high-resolution timestamp.",level:"expert",codeExample:"date +%s.%N"},{question:"How do you get the current week number (ISO)?",shortAnswer:"`date +%V`",explanation:"ISO week number: weeks start Monday, first week has Thursday.",hint:"Also `%U` (Sunday-first, week 00) and `%W` (Monday-first, week 00).",level:"intermediate",codeExample:"date +%V"},{question:"What does the `--debug` option do?",shortAnswer:"Shows how `date` interprets the `-d` string (GNU date).",explanation:"Useful for debugging relative expressions.",hint:"Try `date --debug -d 'last Monday'`.",level:"expert",codeExample:"date --debug -d 'next month'"},{question:"How can you generate a timestamp for a filename that includes seconds?",shortAnswer:"`date +%Y%m%d_%H%M%S`",explanation:"No spaces, sorts lexicographically.",hint:"Combine with `-u` for UTC timestamps.",level:"basic",codeExample:"backup_$(date +%Y%m%d_%H%M%S).tar.gz"},{question:"Why does `date` show a different time than my system clock?",shortAnswer:"Possibly because of timezone or NTP drift; also check if hardware clock is set.",explanation:"Run `timedatectl` (Linux) to see system time settings.",hint:"`date -u` shows UTC for comparison.",level:"intermediate",codeExample:"timedatectl"},{question:"What is the maximum future date `date` can handle?",shortAnswer:"Depends on system; typically year 9999 or 2^63-1 seconds (year 292 billion).",explanation:"GNU date uses 64-bit time_t, so extremely far future.",hint:"Try `date -d '1000000-01-01'` – may work.",level:"expert",codeExample:"date -d '292278994-08-17' # near limit"},{question:"How do you format date to show only the time in 12-hour format?",shortAnswer:"`date +'%I:%M:%S %p'`",explanation:"%I = hour (01-12), %p = AM/PM.",hint:"Capital I, not lowercase L.",level:"basic",codeExample:"date +'%I:%M:%S %p'"},{question:"Can `date` be used to parse dates from strings?",shortAnswer:"Yes, with `-d` followed by a string, e.g., `date -d 'March 18 2025'`.",explanation:"GNU `date` is quite flexible; BSD `date` is less so.",hint:"Use `date -d '2025-03-18'` for unambiguous parsing.",level:"intermediate",codeExample:"date -d '2025-03-18' +%A"},{question:"What is the difference between `date` and `hwclock`?",shortAnswer:"`date` shows system time (kernel); `hwclock` shows hardware clock (RTC).",explanation:"Hardware clock persists when powered off; system time is used by running OS.",hint:"`hwclock -s` sets system time from hardware.",level:"expert",codeExample:"sudo hwclock --show"},{question:"How do you convert an epoch timestamp to readable date?",shortAnswer:"`date -d @1609459200`",explanation:"The '@' prefix tells `date` to interpret as seconds since epoch.",hint:"Also works with milliseconds if you divide.",level:"intermediate",codeExample:"date -d @1700000000"},{question:"What does `date +%Z` output?",shortAnswer:"Current timezone abbreviation (e.g., IST, UTC, EDT).",explanation:"Useful for scripts that need to know the active timezone.",hint:"Combine with `%z` for numeric offset.",level:"basic",codeExample:"date +%Z"}],U=`#!/bin/bash
# date_basic.sh - Basic date command usage

echo "=== Basic date examples ==="
echo "1. Current date and time:"
date

echo -e "\\n2. UTC time:"
date -u

echo -e "\\n3. Epoch seconds:"
date +%s

echo -e "\\n4. Custom format (YYYY-MM-DD HH:MM:SS):"
date +"%Y-%m-%d %H:%M:%S"`,M=`#!/bin/bash
# date_formatting.sh - Exploring format specifiers

echo "=== Date format specifiers ==="
echo "Year (4-digit):   $(date +%Y)"
echo "Year (2-digit):   $(date +%y)"
echo "Month (numeric):  $(date +%m)"
echo "Month (name):     $(date +%B)"
echo "Day of month:     $(date +%d)"
echo "Weekday (full):   $(date +%A)"
echo "Hour (24h):       $(date +%H)"
echo "Minute:           $(date +%M)"
echo "Second:           $(date +%S)"
echo "ISO 8601:         $(date -Iseconds)"
echo "Custom:           $(date +"%A, %B %d, %Y at %I:%M %p")"`,D=`#!/bin/bash
# date_arithmetic.sh - Date calculations using -d

echo "=== Date arithmetic ==="
echo "Today:       $(date +%F)"
echo "Yesterday:   $(date -d 'yesterday' +%F)"
echo "Tomorrow:    $(date -d 'tomorrow' +%F)"
echo "Next week:   $(date -d 'next Monday' +%F)"
echo "Last Friday: $(date -d 'last Friday' +%F)"
echo "In 10 days:  $(date -d '+10 days' +%F)"
echo "3 months ago:$(date -d '3 months ago' +%F)"

# Seconds since epoch difference
epoch_now=$(date +%s)
epoch_2025=$(date -d '2025-01-01' +%s)
diff_days=$(( (epoch_2025 - epoch_now) / 86400 ))
echo "Days until 2025-01-01: $diff_days"`,O=`#!/bin/bash
# date_scripting.sh - Using date in scripts

LOG_FILE="app_$(date +%Y%m%d).log"
echo "[$(date +"%Y-%m-%d %H:%M:%S")] Script started" >> "$LOG_FILE"

BACKUP_NAME="backup_$(date +%Y%m%d_%H%M%S).tar.gz"
echo "Creating backup: $BACKUP_NAME"
# tar -czf "$BACKUP_NAME" /home/user/data 2>/dev/null

# Check if today is weekend
if [[ $(date +%u) -gt 5 ]]; then
    echo "Weekend: running light tasks only" >> "$LOG_FILE"
else
    echo "Weekday: full processing" >> "$LOG_FILE"
fi

# Record end time
echo "[$(date +"%Y-%m-%d %H:%M:%S")] Script finished" >> "$LOG_FILE"`,F=()=>{const p=new Date().getFullYear()-1998,[s,c]=n.useState("date"),[h,i]=n.useState(""),[x,l]=n.useState(!1);return n.useEffect(()=>{l(!0),setTimeout(()=>l(!1),300);const r={date:new Date().toString(),'date +"%Y-%m-%d"':new Date().toISOString().slice(0,10),'date +"%A, %B %d, %Y"':new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}),'date -d "last Friday"':(()=>{const t=new Date;return t.setDate(t.getDate()-(t.getDay()+1)%7-1),t.toString()})(),"date -u":new Date().toUTCString()};i(r[s]||r.date)},[s]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent mb-4",children:"🕒 The `date` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Display and manipulate system date & time — essential for logging, scripting, and scheduling."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try it live"]}),e.jsx("div",{className:"flex flex-wrap gap-3 mb-6",children:["date",'date +"%Y-%m-%d"','date +"%A, %B %d, %Y"','date -d "last Friday"',"date -u"].map(r=>e.jsx("button",{onClick:()=>c(r),className:g("px-4 py-2 rounded-lg font-mono text-sm transition-all",s===r?"bg-blue-600 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"),children:r},r))}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsx("span",{children:s})]}),e.jsx("pre",{className:g("transition-opacity duration-300",x?"opacity-70":"opacity-100"),children:h})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 Try different format specifiers!"})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `date`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"date"})," command displays the current system date and time. It can also set the system clock (requires superuser) and format output using powerful specifiers."]}),e.jsx("p",{children:"It's one of the most frequently used commands for timestamps, log rotation, backup naming, and scheduling scripts."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"date [option]... [+format]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Display or set system date and time."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Outputs formatted date/time to stdout (exit 0 on success)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," Every time you need a human-readable or machine-readable timestamp."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Log file naming:"})," ",e.jsx("code",{className:"text-sm",children:"backup_$(date +%Y%m%d).tar.gz"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Script debugging:"})," ",e.jsx("code",{className:"text-sm",children:'echo "[$(date)] Starting process"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Schedule awareness:"})," Check if today is weekend before running certain jobs."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Cross-timezone reporting:"})," ",e.jsx("code",{className:"text-sm",children:"TZ=UTC date"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Age calculation:"})," Seconds since epoch (Unix timestamp)."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Epoch time:"})," ",e.jsx("code",{className:"text-sm",children:"date +%s"})," → seconds since 1970-01-01."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Yesterday:"})," ",e.jsx("code",{className:"text-sm",children:'date -d "yesterday"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Specific format for logs:"})," ",e.jsx("code",{className:"text-sm",children:'date +"%Y-%m-%d %H:%M:%S"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Timezone conversion:"})," ",e.jsx("code",{className:"text-sm",children:"TZ=America/New_York date"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"ISO 8601:"})," ",e.jsx("code",{className:"text-sm",children:"date -Iseconds"})]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `date` Processes Formatting"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. Command + format"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:'date +"%Y-%m-%d"'}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. Parse format specifiers"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"%Y → year, %m → month, %d → day"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Fetch current time"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"from system clock (UTC)"}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Output"}),e.jsx("text",{x:"810",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"2025-03-18"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow1",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Format string → specifiers → system time → formatted string"}),e.jsx("circle",{cx:"810",cy:"180",r:"15",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"810",y:"184",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Now"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(o,{fileModule:U,title:"Basic Date Display",highlightLines:[4,7]}),e.jsx(o,{fileModule:M,title:"Custom Date Formats",highlightLines:[5,12]}),e.jsx(o,{fileModule:D,title:"Date Arithmetic (yesterday, next week)",highlightLines:[8,14]}),e.jsx(o,{fileModule:O,title:"Scripting with Timestamps",highlightLines:[10,18]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Spacing in format:"})," ",e.jsx("code",{className:"text-sm",children:'date +"%Y-%m-%d"'})," is correct; ",e.jsx("code",{className:"text-sm",children:"date +%Y-%m-%d"})," also works, but spaces require quotes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `-d` on macOS:"})," Different flags (BSD date). Always ",e.jsx("code",{className:"text-sm",children:"man date"})," first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Setting date without sudo:"})," Permission denied."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Timezone confusion:"})," ",e.jsx("code",{className:"text-sm",children:"date"})," shows local time, ",e.jsx("code",{className:"text-sm",children:"date -u"})," shows UTC."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Parsing `date` output:"})," Use ",e.jsx("code",{className:"text-sm",children:"+%s"})," for machine-readable."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always quote format strings:"})," Prevents shell interpretation."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use ISO 8601 for logs:"})," ",e.jsx("code",{className:"text-sm",children:"date -Iseconds"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Store timestamps in variables:"})," ",e.jsx("code",{className:"text-sm",children:"NOW=$(date +%s)"})]}),e.jsx("li",{children:e.jsx("strong",{children:"Test `-d` expressions with known dates first."})}),e.jsx("li",{children:e.jsx("strong",{children:"Prefer UTC for distributed systems."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"How would you get the date of the first Monday of next month?"}),e.jsx("li",{children:"Why is epoch time useful for sorting events?"}),e.jsx("li",{children:"What happens if you try to set the date while NTP is running?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsxs("li",{children:["✅ Can display current date/time with ",e.jsx("code",{children:"date"}),"."]}),e.jsxs("li",{children:["✅ Can format output using ",e.jsx("code",{children:"+%Y-%m-%d"}),"."]}),e.jsxs("li",{children:["✅ Can show UTC time with ",e.jsx("code",{children:"-u"}),"."]}),e.jsxs("li",{children:["✅ Can calculate yesterday/tomorrow with ",e.jsx("code",{children:"-d"}),"."]}),e.jsx("li",{children:"✅ Understands epoch seconds."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(b,{title:"Frequently Asked Questions about date Command",questions:W})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",p," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," Have students create a script that logs the time every time they run a command (using PROMPT_COMMAND). This teaches the value of timestamps in real debugging."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," The `-d` option differs greatly between GNU and BSD date. Always demonstrate both if teaching cross-platform."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a one-liner that calculates the number of days until the next birthday using only `date` and arithmetic."]})]})]})})]})},ie=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),P=[{question:"What does the `pr` command do?",shortAnswer:"Formats text files for printing by adding headers, footers, page numbers, and multi-column layout.",explanation:"`pr` paginates a file, adds a header with date/time and filename (or custom text), and can arrange text into columns.",hint:"Think of it as a pre-processor for line printers.",level:"basic",codeExample:"pr file.txt"},{question:"How do you display a file in 3 columns using `pr`?",shortAnswer:"`pr -3 file.txt`",explanation:"The `-num` flag (where num is a number) creates that many columns.",hint:"`pr -2` gives two columns, `pr -4` gives four.",level:"basic",codeExample:"pr -3 data.txt"},{question:"What is the default page length for `pr`?",shortAnswer:"66 lines (traditional line printer page length).",explanation:"You can change it with `-l` option, e.g., `pr -l 50`.",hint:"Most terminal windows are around 24 lines, so you may need `-l 24` for on-screen paging.",level:"intermediate",codeExample:"pr -l 30 file.txt"},{question:"How do you suppress the header and footer in `pr` output?",shortAnswer:"Use `-T` option.",explanation:"`-T` eliminates page headers and footers, providing raw pagination only.",hint:"Useful when piping to `less` or another pager.",level:"basic",codeExample:"pr -T file.txt"},{question:"How can you add a custom header instead of the default?",shortAnswer:'`pr -h "My Header" file.txt`',explanation:"The `-h` option sets a header string; it appears centered at the top of each page.",hint:"Enclose multi-word header in quotes.",level:"intermediate",codeExample:'pr -h "Sales Report 2025" sales.txt'},{question:"What does `pr -d` do?",shortAnswer:"Double-spaces the output.",explanation:"Equivalent to inserting a blank line after every line of input.",hint:"Same as `sed G`.",level:"intermediate",codeExample:"pr -d letter.txt"},{question:"How do you create line numbers on the left margin?",shortAnswer:"`pr -n` or `--number-lines`.",explanation:"Each line gets a 5-digit number, a tab, and then the original text.",hint:"Combine with `-l` to control page length.",level:"intermediate",codeExample:"pr -n script.sh"},{question:"Can `pr` handle files wider than 72 columns?",shortAnswer:"Yes, using `-W` (GNU pr) to set page width, or `-w` (older).",explanation:"Default width is 72; use `-W 200` to avoid truncation.",hint:"`-W` is specific to GNU coreutils. On BSD/macOS, `-w` works differently.",level:"expert",codeExample:"pr -W 120 wide_data.txt"},{question:"What is the difference between `pr` and `column`?",shortAnswer:"`pr` is for pagination and printing; `column` is for formatting into columns without pagination.",explanation:"`pr` adds headers, footers, page breaks; `column` just rearranges columns.",hint:"Use `column -t` for table alignment.",level:"advanced",codeExample:"column -t data.txt"},{question:"How do you send `pr` output directly to a printer?",shortAnswer:"Pipe to `lpr`: `pr file.txt | lpr`",explanation:"`lpr` sends to the default printer. Use `-P` to specify a printer.",hint:"`pr -l 66` matches typical paper length.",level:"intermediate",codeExample:'pr -h "Report" data.txt | lpr -P office_printer'},{question:"What does the `-o` option do?",shortAnswer:"Indent lines by a given number of spaces (offset margins).",explanation:"`pr -o 5` adds 5 spaces to the left of every line.",hint:"Useful for binding or hole-punch margin.",level:"intermediate",codeExample:"pr -o 10 letter.txt"},{question:"How can you make `pr` output start at a specific page number?",shortAnswer:"`pr -f` (form feed) combined with `-N` (starting page number) in GNU pr.",explanation:"`pr -N 10` starts numbering pages from 10.",hint:"Not all versions support `-N`.",level:"expert",codeExample:"pr -N 5 -h 'Continuation' report.txt"},{question:"Does `pr` modify the original file?",shortAnswer:"No, `pr` only produces output on stdout (or redirected file).",explanation:"The original file remains unchanged.",hint:"Always redirect to a new file if you want to save formatting.",level:"basic",codeExample:"pr myfile.txt > formatted.txt"},{question:"How do you display a file with both line numbers and double-spacing?",shortAnswer:"`pr -n -d file.txt`",explanation:"Options can be combined. Order generally doesn't matter.",hint:"`pr -nd` also works (combine flags).",level:"intermediate",codeExample:"pr -n -d script.sh"},{question:"What is the purpose of `pr -t`?",shortAnswer:"Suppress page headers and footers (similar to `-T` in GNU).",explanation:"In POSIX, `-t` suppresses headers/footers. GNU accepts both `-T` and `-t`.",hint:"Check `man pr` to see which works on your system.",level:"advanced",codeExample:"pr -t data.txt"},{question:"How can you merge two files side by side using `pr`?",shortAnswer:"`pr -m file1.txt file2.txt`",explanation:"The `-m` (merge) option displays files in parallel columns.",hint:"Useful for comparing two versions of a file.",level:"expert",codeExample:"pr -m -t left.txt right.txt"},{question:"What is the default header format of `pr`?",shortAnswer:"Date and time on left, filename on right, page number centered.",explanation:"Example: '2025-03-18 14:30              myfile.txt              Page 1'",hint:"Override with `-h`.",level:"basic",codeExample:"pr sample.txt | head -5"},{question:"How do you get `pr` to output a form feed after each page?",shortAnswer:"Use `-f` option.",explanation:"`-f` outputs form feed characters (`\f`) between pages, useful for actual printers.",hint:"Without `-f`, `pr` uses line feeds and a header for each page.",level:"advanced",codeExample:"pr -f -l 60 report.txt | lpr"},{question:"Can `pr` accept input from stdin?",shortAnswer:"Yes, if no filename is given, `pr` reads from standard input.",explanation:"`cat file.txt | pr -3` works.",hint:"Useful in pipelines.",level:"intermediate",codeExample:"ls -1 | pr -4 -h 'Directory Listing'"},{question:"What is the difference between `pr -2` and `pr -a -2`?",shortAnswer:"`-a` (across) fills columns row by row instead of down each column.",explanation:"Default is down each column; `-a` fills left to right across the page.",hint:"Try with a numbered list to see difference.",level:"expert",codeExample:`seq 1 12 | pr -3 -a   # across
seq 1 12 | pr -3     # down`},{question:"How would you use `pr` to print a wide spreadsheet?",shortAnswer:"Use `pr -W` to set width, and `-l` to set page length.",explanation:"For very wide data, consider `pr -W 200 -l 30 data.csv`.",hint:"Also combine with `column -t` first.",level:"expert",codeExample:"column -t -s, data.csv | pr -W 150 -l 40"},{question:"Why does `pr` sometimes add extra blank pages?",shortAnswer:"Because the page length (`-l`) is too small or the input ends exactly at page boundary causing trailing form feeds.",explanation:"Adjust `-l` or use `-T` to suppress headers that cause extra pages.",hint:"Test with `-l 10` on a 20-line file to see behavior.",level:"intermediate",codeExample:"pr -l 10 sample.txt | wc -l"},{question:"How can you make `pr` honor tabs and not expand them?",shortAnswer:"Use `-e` to specify tab expansion; or preprocess with `expand`.",explanation:"By default, `pr` may expand tabs to spaces. Use `-e` to control.",hint:"`pr -e 4` sets tab stops every 4 columns.",level:"expert",codeExample:"pr -e 4 file_with_tabs.txt"},{question:"What does `pr -s` do?",shortAnswer:"Separate columns by a single character (e.g., tabs).",explanation:"When using multi-column output, `-s` changes the column separator (default is space).",hint:"`pr -3 -s','` creates comma-separated columns.",level:"advanced",codeExample:"pr -3 -s$'	' data.txt"},{question:"Can `pr` rotate the output landscape?",shortAnswer:"No, `pr` does not rotate. Use `enscript -r` for landscape.",explanation:"Landscape rotation is a printer feature; `pr` only formats text.",hint:"`enscript -r -2 file.txt | lpr` gives two-up landscape.",level:"expert",codeExample:"pr -2 file.txt | enscript -r -o - | lpr"},{question:"How do you get `pr` to start a new page after a specific line pattern?",shortAnswer:"`pr` cannot insert page breaks based on content; use `sed` to insert form feeds, then pipe to `pr -f`.",explanation:"Example: `sed '/^$/s//\\f/' file.txt | pr -f` starts new page on blank lines.",hint:"Combine `sed` and `pr` for advanced pagination.",level:"expert",codeExample:"sed '/==SECTION==/s//\\f\\n&/' report.txt | pr -f"},{question:"What is the difference between `pr` and `a2ps`?",shortAnswer:"`pr` is basic text formatting; `a2ps` is a full 'any to PostScript' converter with fonts, frames, and multiple pages per sheet.",explanation:"`a2ps` is far more powerful for generating professional printouts.",hint:"Use `a2ps` if you need pretty printing with syntax highlighting.",level:"expert",codeExample:"a2ps --columns=2 file.txt -o output.ps"},{question:"How would you use `pr` to create a booklet?",shortAnswer:"`pr` alone cannot create booklets; combine with `psbook` and `psnup` from psutils.",explanation:"First paginate with `pr`, then convert to PostScript, then arrange into booklet.",hint:"`pr -2 file.txt | enscript -o - | psbook | psnup -2 | lpr`",level:"expert",codeExample:"pr -l 60 report.txt | enscript -o temp.ps && psbook temp.ps | psnup -2 | lpr"},{question:"What does the `-i` option do in `pr`?",shortAnswer:"Replace spaces with tabs in output (for column padding).",explanation:"`-i` reduces output size by using tabs instead of multiple spaces.",hint:"Useful for reducing file size when printing source code.",level:"advanced",codeExample:"pr -i -2 script.sh"},{question:"Why does `pr -3 sample.txt` sometimes misalign columns?",shortAnswer:"Because lines have varying lengths; `pr` does not auto-adjust column widths dynamically.",explanation:"Use `-W` to set a fixed width, or pre-format with `column -t` before piping to `pr`.",hint:"`column -t sample.txt | pr -3` usually aligns better.",level:"intermediate",codeExample:"column -t data.txt | pr -3 -h 'Aligned Columns'"},{question:"How do you create a `pr` output that can be viewed on a terminal without scrolling?",shortAnswer:"Match page length to terminal height, e.g., `pr -l $(tput lines) -T file.txt | less`.",explanation:"Use `tput lines` to get terminal height, and `-T` to suppress extra headers.",hint:"Pipe to `less` anyway for manual scrolling.",level:"expert",codeExample:"pr -l $(tput lines) -T longfile.txt | less"}],I=`#!/bin/bash
# pr_basic.sh - Basic pagination with pr

echo "=== Basic pr usage ==="
echo "1. Simple pagination with default header (66 lines per page):"
pr -l 10 sample.txt

echo -e "\\n2. Without header/footer (-T):"
pr -T sample.txt

echo -e "\\n3. Double-spaced output (-d):"
pr -d sample.txt

echo -e "\\n4. Custom page length (-l 5):"
pr -l 5 sample.txt

# Create a sample file
cat > sample.txt <<EOF
Apple
Banana
Cherry
Date
Elderberry
Fig
Grape
Honeydew
EOF
echo "Sample file created: sample.txt"`,H=`#!/bin/bash
# pr_columns.sh - Displaying text in multiple columns

echo "=== Multi-column output ==="
cat > fruits.txt <<EOF
Apple
Apricot
Avocado
Banana
Blackberry
Blueberry
Cherry
Coconut
Cranberry
Date
Elderberry
Fig
Grape
Grapefruit
Guava
Honeydew
Kiwi
Lemon
Lime
Mango
EOF

echo "1. Two columns:"
pr -2 fruits.txt

echo -e "\\n2. Three columns with custom header:"
pr -3 -h "Fruit List (3 columns)" fruits.txt

echo -e "\\n3. Four columns, no header:"
pr -4 -T fruits.txt

echo -e "\\n4. Wide columns (-W 50) for long names:"
pr -4 -W 50 fruits.txt`,_=`#!/bin/bash
# pr_headers.sh - Adding headers and footers

echo "=== Custom headers and footers ==="
cat > report.txt <<EOF
Sales Report Q1
----------------
January: $12,000
February: $13,500
March: $14,200
Total: $39,700

Top Products:
1. Widget A
2. Gadget B
3. Thing C
EOF

echo "1. Default header (date + file name):"
pr -l 15 report.txt

echo -e "\\n2. Custom header (-h):"
pr -l 15 -h "QUARTERLY SALES REPORT" report.txt

echo -e "\\n3. Suppress header and footer (-T):"
pr -T report.txt

echo -e "\\n4. Add line numbers (-n):"
pr -n -l 20 report.txt`,Y=`#!/bin/bash
# pr_printing.sh - Preparing files for printing

echo "=== Ready for printing ==="
# Suppose we have a long script
cat > script.sh <<'EOF'
#!/bin/bash
# demo script
echo "Hello"
echo "World"
for i in 1 2 3; do
    echo $i
done
EOF

echo "1. Format with page numbers and send to printer (commented out):"
# pr -l 66 -h "Script Listing" script.sh | lpr

echo "2. Preview with less:"
pr -l 24 -h "My Script" script.sh | less

echo "3. Save to a file for later printing:"
pr -l 66 -h "Backup Report" script.sh > printable_report.txt
echo "Saved to printable_report.txt"

echo "4. Two-up printing (2 pages per sheet) using pr and psutils:"
# pr -2 script.sh | psnup -2 | lpr
echo "(Requires psutils installed)"`,L=()=>{const p=new Date().getFullYear()-1998,[s,c]=n.useState("pr"),[h,i]=n.useState(""),[x,l]=n.useState(!1),d=`Student Name    Subject     Marks
Swadeep         Math        85
Tuhina          Science     92
Abhronila       English     88
Debangshu       History     76
Rohit           Geography   81
Priya           Physics     95
Aniket          Chemistry   79
Swati           Biology     84`;return n.useEffect(()=>{l(!0),setTimeout(()=>l(!1),300);const t={pr:()=>d,"pr -3":()=>{const a=d.split(`
`),u=Math.ceil(a.length/3);let f=a.slice(0,u),w=a.slice(u,2*u),j=a.slice(2*u);const k=Math.max(f.length,w.length,j.length);let v="";for(let y=0;y<k;y++)v+=(f[y]||"").padEnd(25)+(w[y]||"").padEnd(25)+(j[y]||"")+`
`;return v},"pr -l 10":()=>d+`

[Page break simulation]
(remaining content on next page)`,'pr -h "Student Report"':()=>`


${" ".repeat(30)}Student Report

${d}`,"pr -o 5":()=>d.split(`
`).map(a=>"     "+a).join(`
`)};i(t[s]?t[s]():d)},[s,d]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4",children:"📄 The `pr` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Format text files for printing — paginate, columnize, add headers, and prepare reports."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try it live"]}),e.jsx("div",{className:"flex flex-wrap gap-3 mb-6",children:["pr","pr -3","pr -l 10",'pr -h "Student Report"',"pr -o 5"].map(t=>e.jsx("button",{onClick:()=>c(t),className:g("px-4 py-2 rounded-lg font-mono text-sm transition-all",s===t?"bg-blue-600 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"),children:t},t))}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsx("span",{children:s})]}),e.jsx("pre",{className:g("whitespace-pre-wrap transition-opacity duration-300",x?"opacity-70":"opacity-100"),children:h})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 The `pr` command does not change the original file; it only formats output."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `pr`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"pr"})," command (short for ",e.jsx("strong",{children:"print"}),") formats text files for printing. It adds headers, footers, page numbers, converts text into multi-column layouts, and adjusts margins."]}),e.jsx("p",{children:"Originally designed for line printers, `pr` is still useful for generating reports, preparing data for mailing, or simply viewing wide text in columns."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"pr [options] [file...]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Paginate and columnize text files for printing or display."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Outputs formatted text to stdout (exit 0 on success)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," Before sending text to a printer, or to create multi-column terminal output."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Printing reports:"})," Add date/time and page numbers automatically."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Creating columnar data:"})," ",e.jsx("code",{className:"text-sm",children:"pr -3 data.txt"})," for 3-column output."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Preparing mailing labels:"})," Combine with ",e.jsx("code",{className:"text-sm",children:"fold"})," and ",e.jsx("code",{className:"text-sm",children:"pr"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Source code listing:"})," ",e.jsx("code",{className:"text-sm",children:'pr -l 60 -h "My Script" script.sh | lpr'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Log file pagination:"})," View long logs page by page using ",e.jsx("code",{className:"text-sm",children:"pr -l 24 log.txt | less"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Double-space output:"})," ",e.jsx("code",{className:"text-sm",children:"pr -d"})," (like `sed 'G'`)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Suppress headers:"})," ",e.jsx("code",{className:"text-sm",children:"pr -T"})," (no page headers/footers)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Custom page length:"})," ",e.jsx("code",{className:"text-sm",children:"pr -l 66"})," (standard line printer)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `enscript`:"})," For even fancier printing (PostScript)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Wide output without truncation:"})," ",e.jsx("code",{className:"text-sm",children:"pr -W 200"})," (GNU pr)."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `pr` Transforms a File"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. Input file"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"data.txt (plain text)"}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow2)"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. Apply options"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"-3 (columns), -h (header)"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow2)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Paginate & format"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"add headers, page breaks"}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow2)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Output"}),e.jsx("text",{x:"810",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"formatted for printer"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow2",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Plain text → columnization → headers/pagination → printable format"}),e.jsx("rect",{x:"720",y:"180",width:"80",height:"30",rx:"4",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;0.6;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"760",y:"200",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Print"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(o,{fileModule:I,title:"Basic Pagination",highlightLines:[4,8]}),e.jsx(o,{fileModule:H,title:"Multi-Column Output",highlightLines:[6,12]}),e.jsx(o,{fileModule:_,title:"Custom Headers & Footers",highlightLines:[5,10]}),e.jsx(o,{fileModule:Y,title:"Preparing for Printing",highlightLines:[7,14]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `pr` modifies the original file:"})," It does not; output must be redirected."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Mixing up `-l` and `-L`:"})," `-l` sets page length, `-L` sets line length (GNU)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overly narrow columns:"})," Default 72 columns may truncate wide lines."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Headers on every page even when not desired:"})," Use `-T` to suppress."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `pr` with `printf`:"})," Different tools; `pr` is for pagination."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always redirect output:"})," ",e.jsx("code",{className:"text-sm",children:"pr file.txt > formatted.txt"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test with `less` first:"})," ",e.jsx("code",{className:"text-sm",children:"pr -3 file.txt | less"})]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `-h` to add descriptive headers for printing."})}),e.jsx("li",{children:e.jsx("strong",{children:"Adjust column width with `-W` (GNU) for wide data."})}),e.jsx("li",{children:e.jsxs("strong",{children:["Combine with `enscript` for PDF generation: ",e.jsx("code",{className:"text-sm",children:"pr ... | enscript -o -"}),"."]})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"How would you create a 4-column list from a file of names?"}),e.jsx("li",{children:"Why might you want to suppress page headers when piping to `less`?"}),e.jsx("li",{children:"If you have a 200-line file, how many pages will `pr -l 50` produce?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can produce a simple paginated output with headers."}),e.jsx("li",{children:"✅ Can create multi-column output using `-num`."}),e.jsx("li",{children:"✅ Can set custom page length with `-l`."}),e.jsx("li",{children:"✅ Can add a custom header using `-h`."}),e.jsx("li",{children:"✅ Knows that `pr` does not edit files in place."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(b,{title:"Frequently Asked Questions about pr Command",questions:P})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",p," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"}),' Have students use `pr` on a directory listing (`ls -l | pr -3 -h "Directory Contents"`) to see immediate real-world value. Then ask them to pipe the output to `lpr` if a printer is available (or to `pdf` generator).']}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," `pr` is rarely used in modern GUI environments but remains essential for CLI reporting and automated print jobs. Teach it as a bridge between raw text and printer-ready format."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that takes a CSV file, uses `pr` to format it into 2 columns, and adds a timestamp header. Then pipe to `enscript` to produce a PDF report."]})]})]})})]})},oe=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})),z=[{question:"What does the `who` command do?",shortAnswer:"Displays a list of users currently logged into the system.",explanation:"`who` reads the utmp file (/var/run/utmp) and shows each user's name, terminal, login time, and optional remote host.",hint:"Try `who` on any Linux system to see who else is logged in.",level:"basic",codeExample:"who"},{question:"What is the difference between `who` and `w`?",shortAnswer:"`w` shows additional information like system load average, idle time, and current command of each user.",explanation:"`w` is more verbose and shows what each user is doing; `who` is a simpler listing.",hint:"Run both and compare outputs.",level:"basic",codeExample:`w
who`},{question:"How can you display only the usernames of logged-in users?",shortAnswer:"`who | awk '{print $1}'` or `users` command.",explanation:"`users` prints space-separated usernames; `who` can be piped to `cut` or `awk` to extract the first column.",hint:"`who -q` also shows usernames and a count.",level:"intermediate",codeExample:"who | cut -d' ' -f1 | sort -u"},{question:"What does `who -b` display?",shortAnswer:"The last system boot time.",explanation:"`-b` tells when the system was last booted (from utmp's boot record).",hint:"Useful to know uptime without calculating.",level:"basic",codeExample:"who -b"},{question:"How can you see the idle time of logged-in users?",shortAnswer:"`who -u` shows idle time (in minutes) in the third column.",explanation:"A dot (.) means less than 1 minute idle; a colon (:) means idle time > 24h; otherwise a number (e.g., 02:30) indicates hours:minutes idle.",hint:"Idle time is since last keystroke on that terminal.",level:"intermediate",codeExample:"who -u"},{question:"What does `who am i` display?",shortAnswer:"The user associated with the current standard input (the user who ran the command).",explanation:"It shows the login name, terminal, and login time of the user who invoked `who am i`, even within `sudo` or `su`.",hint:"Contrast with `whoami` which prints only the effective username.",level:"advanced",codeExample:`who am i
whoami`},{question:"Where does `who` read its information from?",shortAnswer:"Typically from `/var/run/utmp` (or `/var/log/wtmp` for historical).",explanation:"`/var/run/utmp` contains information about current logins. `/var/log/wtmp` stores historical login/logout records.",hint:"Use `utmpdump` to view raw binary data.",level:"advanced",codeExample:"file /var/run/utmp"},{question:"How do you count the number of logged-in users?",shortAnswer:"`who | wc -l` or `who -q | grep -v '^#' | tail -1`",explanation:"`who -q` outputs usernames then a line like `# users=5`; you can parse that.",hint:"`who -q` is simplest: it prints count at the end.",level:"basic",codeExample:"who -q"},{question:"What is the purpose of `who -r`?",shortAnswer:"Displays the current system runlevel.",explanation:"On Linux, runlevels 0-6; `who -r` shows current runlevel and the time it was entered.",hint:"Runlevel 5 is graphical multi-user; 3 is text multi-user.",level:"intermediate",codeExample:"who -r"},{question:"How can you see which users are logged in from remote hosts?",shortAnswer:"`who | grep -E '\\([0-9]+\\.'` or `who -u` and look for IP addresses in parentheses.",explanation:"Local login terminals (tty) show `(:0)` or `(console)`; remote logins (pts) show an IP address.",hint:"Use `who --lookup` to resolve IPs to hostnames (if configured).",level:"intermediate",codeExample:"who | grep -v '(:0)' | grep -v 'tty[0-9]'"},{question:"What is the difference between `who`, `users`, and `last`?",shortAnswer:"`who` shows current logins; `users` shows only usernames; `last` shows historical logins from wtmp.",explanation:"`last` reads `/var/log/wtmp` and lists login sessions including reboot and shutdown.",hint:"`last | head` gives recent logins.",level:"basic",codeExample:"last -5"},{question:"Can `who` show the PID of the login shell?",shortAnswer:"Yes, with `who -u` it shows the process ID (PID) of the login process.",explanation:"The PID column can be used to signal or monitor the user's shell.",hint:"`ps -p PID` to see more details.",level:"intermediate",codeExample:"who -u"},{question:"What does a plus (+) or minus (-) in the `-T` option output mean?",shortAnswer:"+ means the terminal is writable (messages allowed), - means write permission disabled (e.g., `mesg n`).",explanation:"The `-T` option adds a column showing terminal writability status.",hint:"Use `mesg` command to change your own terminal's writability.",level:"advanced",codeExample:"who -T"},{question:"How can you see only users who have been idle for more than 30 minutes?",shortAnswer:"Parse `who -u` idle times using awk: `who -u | awk '$5 ~ /[0-9]+:[0-9]+/ {split($5, t, \":\"); if(t[1]>=30 || (t[1]==0 && t[2]>=30)) print}'`.",explanation:"Idle times are in hours:minutes format. You need to convert or compare.",hint:"Idle time '01:15' means 1 hour 15 minutes.",level:"expert",codeExample:"who -u | awk '$5 ~ /:/ {if($5+0>0.5) print $1, $5}'   # approximate"},{question:"Why does `who` sometimes show the same user multiple times?",shortAnswer:"Because the user has multiple active sessions (e.g., several terminal windows or SSH connections).",explanation:"Each login session gets its own entry in utmp, even for the same username.",hint:"Use `who | grep username` to see all sessions.",level:"basic",codeExample:"who | grep tuhina"},{question:"What does `who -d` display?",shortAnswer:"Shows dead (zombie) processes that previously had a login.",explanation:"When a process terminates but utmp entry wasn't cleaned, it shows as dead.",hint:"Rarely used; more of a debugging option.",level:"expert",codeExample:"who -d"},{question:"How can you monitor logins in real-time?",shortAnswer:"Use `watch who` or `tail -f /var/log/auth.log` with login entries.",explanation:"`watch` runs `who` every 2 seconds; also `last -f /var/log/wtmp -F` can be tailed.",hint:"`pkill -HUP` on syslogd for immediate updates? Better: `journalctl -f`.",level:"advanced",codeExample:"watch -n 1 who"},{question:"What is the difference between `pts` and `tty` in the terminal column?",shortAnswer:"`tty` (e.g., tty2) is a physical terminal (console); `pts` (pseudo-terminal slave) is used for SSH, terminal emulators, `screen`, `tmux`.",explanation:"PTS stands for pseudo-terminal slave; these are virtual terminals created by terminal multiplexers.",hint:"Most remote logins appear on `pts/*`.",level:"intermediate",codeExample:"who | awk '{print $2}'| sort | uniq -c"},{question:"How do you display the original user who logged in after using `su`?",shortAnswer:"`who am i` still shows the original user; `who` shows the `su` target user.",explanation:"The `su` command changes effective user but utmp retains the original login user.",hint:"`who am i` is the only reliable way to get the real logged-in user.",level:"expert",codeExample:`su - otheruser
who am i
who`},{question:"Can `who` read a different utmp file?",shortAnswer:"Yes, provide the file as argument: `who /var/log/wtmp` for historical logins.",explanation:"Any file in utmp format can be given; `who` will parse it.",hint:"`utmpdump /var/log/wtmp` also works.",level:"advanced",codeExample:"who /var/log/wtmp | head -10"},{question:"What is the significance of the `:0` in the comment field for some users?",shortAnswer:"It indicates a local X11 display (usually the console's graphical session).",explanation:"User logged in via graphical display manager (GDM, LightDM) will show `:0` or `:0.0`.",hint:"Those users are often not interactive on a text terminal.",level:"intermediate",codeExample:"who | grep ':0'"},{question:"How can you send a message to another logged-in user using `write`?",shortAnswer:"`write username ttyname` then type message; end with Ctrl+D.",explanation:"You need the terminal name from `who` and write permission on that terminal (+ in `who -T`).",hint:"`who -T` shows `+` for writable terminals.",level:"advanced",codeExample:`who -T
write tuhina pts/1
Hello, how are you?
Ctrl+D`},{question:"What does `who --ips` do?",shortAnswer:"Displays IP addresses of remote users (GNU `who` extension).",explanation:"Shows remote hostnames or IPs directly instead of masking.",hint:"Not available on BSD/macOS.",level:"expert",codeExample:"who --ips"},{question:"Why might `who` slow down on a busy server?",shortAnswer:"Because it reads the entire utmp file; on systems with thousands of past entries, utmp can be large.",explanation:"Modern systems use `systemd-logind` which may implement `who` differently; still, large wtmp can cause slowdown.",hint:"Use `who -q` for a quick count, or `w` for less overhead.",level:"expert",codeExample:`time who
ls -lh /var/run/utmp`},{question:"How do you show the time since last system boot in a human-readable format?",shortAnswer:"`who -b | awk '{print $3,$4}'` gives boot time; then use `date` to compute difference.",explanation:"Combine with `date` and epoch seconds to get uptime.",hint:"`uptime -s` gives boot time on Linux.",level:"advanced",codeExample:`boot=$(who -b | awk '{print $3,$4}'); date -d "$boot" +%s`},{question:"What is the difference between `who -a` and plain `who`?",shortAnswer:"`-a` is equivalent to `-b -d -l -p -r -t -T -u` (all options).",explanation:"It shows boot time, dead processes, login, runlevel, and more.",hint:"`who -a` produces very verbose output.",level:"advanced",codeExample:"who -a | head -10"},{question:"How do you get the login time of a specific user in seconds since epoch?",shortAnswer:"Parse `who` output for that user, then use `date` to convert.",explanation:"Example: `who | grep username | awk '{print $3,$4}' | xargs -I{} date -d '{}' +%s`",hint:"Assumes GNU date and standard format.",level:"expert",codeExample:`who | grep swadeep | awk '{print $3,$4}' | while read dt; do date -d "$dt" +%s; done`},{question:"What is the purpose of `who -p`?",shortAnswer:"Show active processes spawned by `init` (or systemd).",explanation:"Lists processes that are kept alive by system init (like getty).",hint:"Not commonly used; output may be empty.",level:"expert",codeExample:"who -p"},{question:"Can `who` be used to detect if someone is using `screen` or `tmux`?",shortAnswer:"Indirectly: if a user has multiple `pts` sessions with the same username, they might be using multiplexers.",explanation:"`screen` and `tmux` create pseudo-terminals. `who` will show each window/session as a separate login.",hint:"Use `w` to see command column (e.g., `tmux`).",level:"expert",codeExample:"who | grep -v 'tty' | awk '{print $1}' | sort | uniq -c | sort -nr"},{question:"How would you produce a CSV file of currently logged-in users with username, terminal, and login time?",shortAnswer:'`who | awk \'{print $1 "," $2 "," $3 " " $4}\'`',explanation:"This creates a simple CSV. For more robust handling, use proper CSV quoting.",hint:"Pipe to `> users.csv` and open in spreadsheet.",level:"intermediate",codeExample:`who | awk -v OFS=',' '{print $1, $2, $3 " " $4}'`}],B=`#!/bin/bash
# who_basic.sh - Basic usage of who command

echo "=== Basic who command examples ==="
echo "1. List currently logged-in users:"
who

echo -e "\\n2. Display only usernames and count (quick summary):"
who -q

echo -e "\\n3. Show system boot time:"
who -b

echo -e "\\n4. Show current runlevel (Linux only):"
who -r

echo -e "\\n5. Show your own login session:"
who am i

echo -e "\\n6. Show all available options (help):"
who --help | head -10`,G=`#!/bin/bash
# who_options.sh - Explore different options of who

echo "=== Exploring who options ==="

echo "1. Default output:"
who

echo -e "\\n2. Including idle time and PID (-u):"
who -u

echo -e "\\n3. Short format (-s, same as default on many systems):"
who -s

echo -e "\\n4. Show only names and line (-l, listing terminals):"
who -l

echo -e "\\n5. Show dead processes (-d):"
who -d

echo -e "\\n6. Historical logins (read from wtmp):"
if [ -f /var/log/wtmp ]; then
    who /var/log/wtmp | head -5
else
    echo "wtmp file not accessible"
fi

echo -e "\\n7. Messaging status (-T): shows '+' if terminal writeable, '-' if not:"
who -T`,R=`#!/bin/bash
# who_scripting.sh - Using who in scripts

echo "=== Scripting with who ==="

# Count logged-in users
user_count=$(who | wc -l)
echo "Currently logged-in users: $user_count"

# List only usernames
echo "Usernames: $(who | awk '{print $1}' | sort -u | tr '\\n' ' ')"

# Check if a specific user is online
target_user="swadeep"
if who | grep -q "^$target_user "; then
    echo "$target_user is currently logged in."
else
    echo "$target_user is not logged in."
fi

# Get users logged in from remote IPs (not local)
echo "Remote logins (IP addresses):"
who | grep -E '\\([0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+\\)' | awk '{print $1, $5}'

# Send alert if root is logged in from remote
if who | grep -q "^root.*\\([0-9]"; then
    echo "WARNING: root logged in remotely!" | mail -s "Security Alert" admin@example.com
    echo "Alert triggered."
else
    echo "No remote root login detected."
fi`,J=`#!/bin/bash
# who_monitor.sh - Monitor user logins and send alerts

LOG_FILE="/var/log/user_monitor.log"
ALERT_EMAIL="admin@example.com"

echo "=== User Monitoring Script ==="

# Function to log event
log_event() {
    echo "$(date): $1" >> "$LOG_FILE"
}

# Get current user list
current_users=$(who | awk '{print $1}' | sort -u)

# Compare with previous list (if exists)
if [ -f /tmp/last_users.txt ]; then
    previous_users=$(cat /tmp/last_users.txt)
    new_users=$(comm -23 <(echo "$current_users") <(echo "$previous_users"))
    logout_users=$(comm -13 <(echo "$current_users") <(echo "$previous_users"))
    
    if [ -n "$new_users" ]; then
        log_event "New login(s): $new_users"
        echo "New login(s): $new_users" | mail -s "Login Alert" "$ALERT_EMAIL"
    fi
    
    if [ -n "$logout_users" ]; then
        log_event "Logout(s): $logout_users"
    fi
else
    log_event "First run - recorded current users: $current_users"
fi

# Save current list for next run
echo "$current_users" > /tmp/last_users.txt

# Also show idle time warning if any user idle > 1 hour
who -u | awk '$5 ~ /[0-9]+:[0-9]+/ {split($5, t, ":"); if(t[1]>=1) print "Idle user: " $1 " for " $5}' | while read msg; do
    log_event "$msg"
    echo "$msg" | mail -s "Idle User Alert" "$ALERT_EMAIL"
done

echo "Monitoring completed. See $LOG_FILE"`,V=()=>{const p=new Date().getFullYear()-1998,[s,c]=n.useState("who"),[h,i]=n.useState(""),[x,l]=n.useState(!1),d=[{user:"swadeep",tty:"pts/0",date:"2025-03-18 09:23",idle:"  .",pid:"1234",comment:"(192.168.1.10)"},{user:"tuhina",tty:"pts/1",date:"2025-03-18 10:15",idle:"02:30",pid:"2345",comment:"(192.168.1.11)"},{user:"abhronila",tty:"tty2",date:"2025-03-18 08:00",idle:"  .",pid:"3456",comment:"(:0)"},{user:"debangshu",tty:"pts/3",date:"2025-03-18 11:45",idle:"  .",pid:"4567",comment:"(10.0.0.25)"},{user:"sukanta",tty:"pts/4",date:"2025-03-18 12:00",idle:"  .",pid:"5678",comment:"(teacher)"}];return n.useEffect(()=>{l(!0),setTimeout(()=>l(!1),300),i(s==="who"?d.map(t=>`${t.user}     ${t.tty}         ${t.date} ${t.idle} ${t.pid} ${t.comment}`).join(`
`):s==="who -b"?"system boot  2025-03-18 07:45":s==="who -q"?`swadeep tuhina abhronila debangshu sukanta
# users=5`:s==="who -u"?d.map(t=>`${t.user}     ${t.tty}         ${t.date} ${t.idle} ${t.pid} ${t.comment}`).join(`
`):s==="who -r"?"run-level 5  2025-03-18 07:45":s==="who am i"?"sukanta   pts/4        2025-03-18 12:00 (teacher)":s==="who --version"?`who (GNU coreutils) 9.3
Written by Joseph Arceneaux, David MacKenzie, Michael Stone.`:`Usage: who [OPTION]... [ FILE | ARG1 ARG2 ]
Try 'who --help' for more information.`)},[s,d]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-4",children:"👥 The `who` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Display who is logged into the system — essential for system monitoring, auditing, and user management."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try it live"]}),e.jsx("div",{className:"flex flex-wrap gap-3 mb-6",children:["who","who -b","who -q","who -u","who -r","who am i","who --version"].map(t=>e.jsx("button",{onClick:()=>c(t),className:g("px-4 py-2 rounded-lg font-mono text-sm transition-all",s===t?"bg-blue-600 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"),children:t},t))}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsx("span",{children:s})]}),e.jsx("pre",{className:g("whitespace-pre-wrap transition-opacity duration-300",x?"opacity-70":"opacity-100"),children:h})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 `who` reads from `/var/run/utmp` — the system's user accounting database."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `who`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"who"})," command displays information about users who are currently logged into the system. It reads the ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"/var/run/utmp"})," file (or similar) which tracks login sessions."]}),e.jsx("p",{children:"System administrators use `who` to see who is using the system, from which terminal or IP address, and how long they have been idle. It's a fundamental auditing tool."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"who [OPTION]... [ FILE | ARG1 ARG2 ]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Show who is logged on to the system."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Outputs user list to stdout (exit 0 on success)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," For monitoring, writing login scripts, auditing security, or just curiosity."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Server monitoring:"})," Check how many users are currently logged in before a reboot."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Security auditing:"})," Detect unauthorized logins from unknown IPs."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Teaching environment:"})," In a lab, see which students are logged into which terminal."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Automated reports:"})," Mail a list of logged-in users to the admin every hour."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Idle time tracking:"})," Use `who -u` to see idle times and maybe log out idle users."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Count logged-in users:"})," ",e.jsx("code",{className:"text-sm",children:"who -q | grep -c '^[a-z]'"})," or just ",e.jsx("code",{className:"text-sm",children:"who -q"})," shows count."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Show your own login:"})," ",e.jsx("code",{className:"text-sm",children:"who am i"})," (exact wording)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Boot time:"})," ",e.jsx("code",{className:"text-sm",children:"who -b"})," tells when the system was last rebooted."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Run level:"})," ",e.jsx("code",{className:"text-sm",children:"who -r"})," shows current runlevel (Linux)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Legacy file:"})," Use ",e.jsx("code",{className:"text-sm",children:"who /var/log/wtmp"})," to see historical logins (binary file)."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"📊 How `who` Retrieves User Information"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. User logs in"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"Login process writes to utmp"}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow3)"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. utmp database"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"/var/run/utmp (binary)"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow3)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. who command"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"reads utmp, formats output"}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow3)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Display list"}),e.jsx("text",{x:"810",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"username, tty, time, IP"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow3",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Login → utmp → who → readable user list"}),e.jsx("circle",{cx:"810",cy:"180",r:"15",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"810",y:"184",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Admin"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(o,{fileModule:B,title:"Basic User Listing",highlightLines:[4,9]}),e.jsx(o,{fileModule:G,title:"Exploring Options (-b, -q, -u, -r)",highlightLines:[5,12,18]}),e.jsx(o,{fileModule:R,title:"Scripting with who",highlightLines:[8,15,22]}),e.jsx(o,{fileModule:J,title:"User Monitoring & Alerting",highlightLines:[10,20]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `who` with `w` or `users`:"})," `w` shows more details (load avg, commands); `users` just lists names."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `who` shows remote IPs on all systems:"})," Some configurations hide IPs, or show `:0` for local displays."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Reading `/var/run/utmp` directly without `who`:"})," It's a binary file; use `who` or `utmpdump`."]}),e.jsx("li",{children:e.jsx("strong",{children:"Forgetting that `who am i` shows the user associated with stdin, not necessarily all users."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misinterpreting idle time:"})," A dot (.) means less than 1 minute idle; a colon (:) means idle time ",">"," 24h."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use `who -u` to see idle times:"})," Helps identify inactive sessions for cleanup."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Redirect output to a log file for auditing:"})," ",e.jsx("code",{className:"text-sm",children:"who >> /var/log/userlogins"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `grep` to filter specific users:"})," ",e.jsx("code",{className:"text-sm",children:"who | grep 'swadeep'"})]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `who` in cron jobs to alert on unusual logins (e.g., root from unknown IP)."})}),e.jsx("li",{children:e.jsx("strong",{children:"Prefer `who -q` when you only need a count."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"How would you detect if a specific user (e.g., 'debangshu') is logged in?"}),e.jsx("li",{children:"Why might `who` show a user on `tty2` and another on `pts/0`? What's the difference?"}),e.jsx("li",{children:"What happens to `who` output if the utmp file gets corrupted?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can display currently logged-in users using `who`."}),e.jsx("li",{children:"✅ Can show system boot time with `who -b`."}),e.jsx("li",{children:"✅ Can display idle times using `who -u`."}),e.jsx("li",{children:"✅ Can count logged-in users with `who -q`."}),e.jsx("li",{children:"✅ Knows the difference between `who`, `w`, and `users`."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(b,{title:"Frequently Asked Questions about who Command",questions:z})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",p," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," In a lab with many students, have everyone run `who` and see each other's sessions. Then explain the difference between local (`tty`) and pseudo-terminal (`pts`) sessions. It's a great way to demystify terminal multiplexers like `tmux`."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," `who` reads from `utmp`, which is only updated at login/logout. For real-time monitoring, `w` or `top` may be better. Also, on very busy servers, `who` can be slow because it reads the entire utmp file."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that runs every 5 minutes via cron, checks `who | wc -l`, and if the user count exceeds 10, sends an email alert to the admin. This teaches scheduling and system monitoring."]})]})]})})]})},le=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),X=[{question:"What does the `bc` command stand for and what does it do?",shortAnswer:"Basic Calculator — an arbitrary-precision arithmetic language.",explanation:"`bc` performs arithmetic with numbers of any size, supports decimal, hex, binary, variables, functions, and control flow.",hint:"It's like a programming language just for math.",level:"basic",codeExample:"echo '2^100' | bc"},{question:"How do you perform floating-point division with `bc`?",shortAnswer:"Set the `scale` variable before division, e.g., `scale=2; 10/3`.",explanation:"Default scale is 0, so integer division occurs. Setting scale to positive integer yields that many decimal digits.",hint:"`scale=0; 5/2` gives 2; `scale=3; 5/2` gives 2.500.",level:"basic",codeExample:"echo 'scale=4; 22/7' | bc"},{question:"What is the difference between `bc` and `expr` or `$(( ))`?",shortAnswer:"`bc` handles floating-point and large numbers; shell arithmetic only integers.",explanation:"Shell arithmetic is fast but limited to integers. `bc` is slower but supports decimals, big integers, and math functions.",hint:"Use bc when you need division with decimals or huge numbers.",level:"intermediate",codeExample:"echo 'scale=5; 1/3' | bc vs echo $((1/3))"},{question:"How can you calculate the square root of 2 to 10 decimal places?",shortAnswer:"`echo 'scale=10; sqrt(2)' | bc -l`",explanation:"The `-l` option loads the math library which includes `sqrt()`, `sin()`, `cos()`, `a()` (arctan), `l()` (natural log), `e()` (exponential).",hint:"`-l` also sets scale to 20 by default.",level:"intermediate",codeExample:"echo 'scale=15; sqrt(2)' | bc -l"},{question:"How do you convert a hexadecimal number to decimal using `bc`?",shortAnswer:"Set `ibase=16` then echo the number: `echo 'ibase=16; FF' | bc`",explanation:"`ibase` sets input base (2-16). `obase` sets output base. Default both are 10.",hint:"Set `obase` before `ibase` if both are changed, because `obase` value is interpreted in current `ibase`.",level:"intermediate",codeExample:"echo 'ibase=16; obase=10; FF' | bc"},{question:"What is the purpose of `bc -l`?",shortAnswer:"Loads the standard math library (sine, cosine, arctangent, log, exp) and sets scale to 20.",explanation:"Without `-l`, math functions like `s()`, `c()`, `a()`, `l()`, `e()` are not available.",hint:"`l(x)` is natural log, not log base 10.",level:"advanced",codeExample:"echo 'scale=5; e(1)' | bc -l   # e^1 = 2.71828"},{question:"Why does `echo '10/3' | bc` output 3 instead of 3.333?",shortAnswer:"Because default scale=0, so division results in integer truncation.",explanation:"`bc` does not automatically use floating point; you must set scale explicitly.",hint:"Always set `scale` when expecting decimal results.",level:"basic",codeExample:"echo 'scale=3; 10/3' | bc"},{question:"How can you store the result of a bc calculation in a shell variable?",shortAnswer:"Use command substitution: `result=$(echo '2+2' | bc)`",explanation:"The output of bc is captured, leading/trailing whitespace may appear; use `printf` or trim if needed.",hint:"For floating results, combine with `printf '%.2f'`.",level:"basic",codeExample:"pi=$(echo 'scale=5; 4*a(1)' | bc -l); echo $pi"},{question:"What is the difference between `bc` and `dc`?",shortAnswer:"`bc` is a higher-level language (C-like syntax); `dc` is a reverse-polish notation (RPN) calculator.",explanation:"`bc` is more user-friendly; `dc` is older, uses postfix notation, and is often used internally by `bc`.",hint:"`bc` is essentially a preprocessor for `dc`.",level:"expert",codeExample:"echo '2 3 + p' | dc"},{question:"How can you define a function in `bc`?",shortAnswer:"Use `define name(params) { ... }` syntax.",explanation:"Functions can be recursive, have local variables (with `auto`), and return values with `return`.",hint:"Define factorial or Fibonacci as examples.",level:"expert",codeExample:`bc << 'EOF'
define fact(x) { if (x<=1) return 1; return x*fact(x-1); }
fact(5)
EOF`},{question:"How do you comment in `bc`?",shortAnswer:"Use `/* comment */` for multi-line or `#` for single-line (GNU bc).",explanation:"POSIX bc only supports `/* */`. GNU bc also supports `#` to end of line.",hint:"Comments are useful in bc scripts.",level:"intermediate",codeExample:"echo '/* compute pi */ scale=5; 4*a(1)' | bc -l"},{question:"What does the `last` variable (or `.`) do?",shortAnswer:"It holds the result of the last expression evaluated.",explanation:"GNU bc stores the last result in `last` (or `.` in older versions). You can use it in subsequent calculations.",hint:"`echo '2+3; .*4' | bc` outputs 5 and 20.",level:"advanced",codeExample:"echo '7*6; .+1' | bc"},{question:"How can you repeat an operation many times with `bc`?",shortAnswer:"Use a `for` loop inside bc.",explanation:"`bc` supports `for (init; cond; inc)`, `while`, and `if` statements.",hint:"Useful for summation, factorial, or series.",level:"expert",codeExample:`bc << EOF
sum=0; for(i=1;i<=100;i++) sum+=i; sum
EOF`},{question:"How do you calculate the natural log of 10 using bc?",shortAnswer:"`echo 'l(10)' | bc -l` (since `-l` loads `l()` for natural log).",explanation:"The math library function `l(x)` returns natural logarithm. For base-10, divide by `l(10)`.",hint:"`log10(x) = l(x)/l(10)`.",level:"intermediate",codeExample:"echo 'scale=5; l(100)/l(10)' | bc -l"},{question:"What is the maximum precision (scale) that `bc` can handle?",shortAnswer:"Limited only by memory; you can set scale to thousands or millions.",explanation:"`bc` uses arbitrary-precision arithmetic; huge scales will slow computation and consume memory.",hint:"`scale=10000; 4*a(1)` calculates Pi to 10000 digits (slow but possible).",level:"expert",codeExample:"time echo 'scale=5000; 4*a(1)' | bc -l > pi.txt"},{question:"Why does `bc` treat numbers starting with 0 as octal?",shortAnswer:"By default, bc interprets numbers with leading 0 as octal (0-7).",explanation:"To force decimal, set `ibase=10` before interpreting such numbers, or avoid leading zeros.",hint:"`echo 'ibase=8; 10' | bc` gives 8 decimal; confusing.",level:"advanced",codeExample:"echo '010' | bc   # outputs 8"},{question:"How can you perform bitwise operations in `bc`?",shortAnswer:"Use `&` (AND), `|` (OR), `^` (XOR), `<<` (left shift), `>>` (right shift) — available in GNU bc.",explanation:"Older versions may not support bitwise; GNU bc and most Linux versions do.",hint:"`echo '12 & 5' | bc` → 4 (1100 & 0101 = 0100).",level:"expert",codeExample:"echo 'obase=2; 12 & 5' | bc"},{question:"What is the difference between `bc` and `python` for math?",shortAnswer:"`bc` is lighter, faster for interactive simple math, but `python` is more powerful and easier for complex logic.",explanation:"`bc` is a specialized tool; python is a full language. In scripts, bc is often used for quick calculations.",hint:"For serious numeric computing, use Python with decimal or numpy.",level:"expert",codeExample:"python -c 'print(10/3)'"},{question:"Can `bc` handle scientific notation like 1e-5?",shortAnswer:"No, bc does not support scientific notation natively; you must use scale and small numbers.",explanation:"You can simulate: `scale=10; 0.00001` or use powers: `10^-5`.",hint:"`echo '10^-5' | bc` works (exponentiation).",level:"advanced",codeExample:"echo 'scale=10; 1/100000' | bc"},{question:"How do you print a result without newline in bc?",shortAnswer:"Use `print` statement with no trailing newline: `print result`.",explanation:'`print` outputs exactly what you specify; `print "hello"` without `;` after will not add newline.',hint:"`echo 'print 2+3' | bc` outputs 5 with no newline, but shell may add one.",level:"expert",codeExample:`echo 'print 2+3, " " , 4*5' | bc`},{question:"What is the purpose of the `scale` variable in `bc`?",shortAnswer:"Determines the number of decimal places for division, modulo, and some other operations.",explanation:"Multiplication and addition are not affected by scale (they produce full precision).",hint:"`scale` only affects operation results that involve division or `sqrt`.",level:"intermediate",codeExample:`scale=3; 1/3   # 0.333
scale=6; 1/3   # 0.333333`},{question:"How can you use `bc` to calculate compound interest?",shortAnswer:"`echo 'principal * (1 + rate)^years' | bc`",explanation:"Set scale to appropriate number of decimal places (2 for currency).",hint:'Example: `p=1000; r=0.05; t=5; echo "scale=2; $p * (1 + $r)^$t" | bc`',level:"intermediate",codeExample:"echo 'scale=2; 1000 * (1 + 0.05)^5' | bc"},{question:"What are the magic numbers `0` and `1` in bc's math library?",shortAnswer:"In `bc -l`, `a(1)` returns π/4, `l(1)` returns 0, `e(1)` returns e.",explanation:"These are useful for deriving constants: π = 4*a(1), e = e(1).",hint:"`echo '4*a(1)' | bc -l` gives π.",level:"advanced",codeExample:"echo 'scale=10; 4*a(1)' | bc -l"},{question:"How do you generate a random number in bc?",shortAnswer:"bc does not have built-in random; use shell's `$RANDOM` and pass to bc.",explanation:'You can simulate: `echo "$RANDOM / 32768" | bc -l`.',hint:"Or use `od -An -N2 -i /dev/urandom`.",level:"expert",codeExample:'echo "scale=4; $RANDOM / 32768" | bc -l'},{question:"Why does my `bc` script show 'parse error' when using `^` for exponent?",shortAnswer:"Some older bc versions use `^`, but POSIX requires `^`. GNU bc accepts both `^` and `**`.",explanation:"If you get errors, use `^` and ensure you have GNU bc. Alternatively, use `pow()` if defined.",hint:"Check `bc --version`.",level:"expert",codeExample:"echo '2^10' | bc   # works on GNU"},{question:"How can you use `bc` to compute Fibonacci numbers?",shortAnswer:"Write a recursive or iterative function inside bc.",explanation:"Example iterative: `a=0; b=1; for(i=1;i<=n;i++){c=a+b; a=b; b=c}; a`",hint:"For large n, loops are fine.",level:"advanced",codeExample:`bc << 'EOF'
n=10;a=0;b=1;for(i=1;i<=n;i++){c=a+b;a=b;b=c};a
EOF`},{question:"What is the difference between `bc` and `calc`?",shortAnswer:"`calc` is another arbitrary-precision calculator with more features (e.g., fractions, complex numbers), but not standard on all systems.",explanation:"`calc` is more feature-rich, but `bc` is universally available on Unix.",hint:"For portability, use bc.",level:"expert",codeExample:"calc '2/3'"},{question:"How can you debug a long bc script?",shortAnswer:"Use print statements, or run bc interactively: `bc -q` then load script with `source`.",explanation:"Set `print` inside loops and conditionals. Use comments to trace.",hint:'`bc -l` then `define t(x){print "x=",x,"\\n"; return x*x;}`.',level:"expert",codeExample:`bc -q
t(x)=x*2
print t(5)`},{question:"Can `bc` read input from a file?",shortAnswer:"Yes, `bc filename` executes commands in that file.",explanation:"You can write bc scripts, include function definitions, and run them.",hint:"Make sure to end with `quit` or use `-q`.",level:"intermediate",codeExample:"bc mymath.bc"},{question:"What is the output of `echo '5/2' | bc` without scale?",shortAnswer:"2 (integer division, truncated toward zero).",explanation:"Because scale defaults to 0, division drops the fractional part.",hint:"Not rounding; truncation.",level:"basic",codeExample:"echo '5/2' | bc   # 2"},{question:"How to compute the sine of 30 degrees in bc?",shortAnswer:"Convert degrees to radians: sin(30°) = sin(π/6). Use `s(30 * a(1) / 45)` because a(1)=π/4.",explanation:"Alternatively: `define dtor(d) { return d * a(1) / 45; }`",hint:"`echo 'scale=10; s(30 * a(1) / 45)' | bc -l`.",level:"expert",codeExample:"echo 'scale=6; s(30*4*a(1)/180)' | bc -l"}],Q=`#!/bin/bash
# bc_basic.sh - Basic arithmetic with bc

echo "=== Basic bc Usage ==="

echo "1. Simple addition:"
echo "2 + 3" | bc

echo -e "\\n2. Multiplication and division (integer division by default):"
echo "10 / 3" | bc

echo -e "\\n3. Setting scale for decimal precision:"
echo "scale=2; 10 / 3" | bc

echo -e "\\n4. Using bc in command substitution:"
result=$(echo "scale=4; 22/7" | bc)
echo "22/7 = $result"

echo -e "\\n5. Multiple expressions:"
echo "x=5; y=3; x*y; x^y" | bc

echo -e "\\n6. Using bc with here-document:"
bc <<EOF
scale=3
(10 + 5) / 3
EOF`,Z=`#!/bin/bash
# bc_variables.sh - Using variables and scale

echo "=== Variables and Scale in bc ==="

echo "1. Setting and using variables:"
bc <<EOF
price = 29.99
tax_rate = 0.08
total = price * (1 + tax_rate)
total
EOF

echo -e "\\n2. Scale affects division:"
bc <<EOF
scale=0
5/2
scale=3
5/2
EOF

echo -e "\\n3. Assigning scale inside bc:"
bc -l <<EOF
scale=10
sqrt(2)
EOF

echo -e "\\n4. Using last result variable (dot):"
bc <<EOF
3.5 * 2
. + 1
EOF

echo -e "\\n5. Arrays in bc:"
bc <<EOF
arr[0]=10; arr[1]=20; arr[0] + arr[1]
EOF`,K=`#!/bin/bash
# bc_advanced.sh - Math library, base conversion, functions

echo "=== Advanced bc Features ==="

echo "1. Using bc -l (math library):"
echo "scale=10; s(3.14159/2)" | bc -l
echo "Cosine of 0: c(0)" | bc -l
echo "Arctan(1) * 4 (pi): a(1)*4" | bc -l

echo -e "\\n2. Base conversion (hex to decimal):"
echo "ibase=16; FF" | bc

echo -e "\\n3. Decimal to hex:"
echo "obase=16; 255" | bc

echo -e "\\n4. Binary conversion:"
echo "obase=2; 13" | bc

echo -e "\\n5. Defining a custom function:"
bc <<EOF
define factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n-1);
}
factorial(5)
EOF

echo -e "\\n6. Conditional logic:"
bc <<EOF
x = 42
if (x > 40) print "Large\\n" else print "Small\\n"
EOF`,ee=`#!/bin/bash
# bc_scripting.sh - Practical scripting with bc

echo "=== Scripting Examples ==="

# Example 1: Calculate average of numbers from stdin
echo "1. Average of numbers:"
echo "10 20 30 45 50" | tr ' ' '\\n' | (sum=0; count=0; while read n; do sum=$(echo "$sum + $n" | bc); count=$((count+1)); done; echo "scale=2; $sum / $count" | bc)

# Example 2: Compute compound interest
principal=1000
rate=5
years=3
interest=$(bc <<EOF
scale=2
p = $principal
r = $rate / 100
t = $years
p * (1 + r)^t - p
EOF)
echo "Compound interest on $principal at $rate% for $years years: \\$$interest"

# Example 3: Convert Celsius to Fahrenheit
celsius=25
fahrenheit=$(echo "scale=1; ($celsius * 9/5) + 32" | bc)
echo "$celsius°C = $fahrenheit°F"

# Example 4: Disk usage percentage report
total=500000
used=375000
percent=$(echo "scale=2; ($used / $total) * 100" | bc)
echo "Disk usage: $percent%"

# Example 5: Calculate Pi to 100 digits
echo "Pi to 50 digits:"
echo "scale=50; 4*a(1)" | bc -l`,te=()=>{const p=new Date().getFullYear()-1998,[s,c]=n.useState("10 * 3.14159"),[h,i]=n.useState(2),[x,l]=n.useState(""),[d,r]=n.useState(!1);return n.useEffect(()=>{r(!0),setTimeout(()=>r(!1),300);try{let a=s;a=a.replace(/\^/g,"**");let u;if(a.includes("sqrt(")){const f=a.match(/sqrt\(([^)]+)\)/);f?u=Math.sqrt(parseFloat(f[1])):u=new Function("return ("+a+")")()}else u=new Function("return ("+a+")")();u=u.toFixed(h),l(u)}catch{l("Error: invalid expression")}},[s,h]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent mb-4",children:"🧮 The `bc` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Arbitrary-precision calculator language — perform math from simple arithmetic to complex scripting."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try bc live"]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Expression:"}),e.jsx("input",{type:"text",value:s,onChange:a=>c(a.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono",placeholder:"e.g., 10 * 3.14159"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Scale (decimal places):"}),e.jsx("input",{type:"number",value:h,onChange:a=>i(parseInt(a.target.value)||0),min:"0",max:"20",className:"w-24 px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700"})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:['echo "scale=',h,"; ",s,'" | bc']})]}),e.jsx("pre",{className:g("transition-opacity duration-300",d?"opacity-70":"opacity-100"),children:x})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:'💡 `bc` stands for "basic calculator" — supports variables, functions, and conditionals.'})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `bc`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"bc"})," command is an arbitrary-precision calculator language. It can handle numbers of any size (limited only by memory) and supports decimal, binary, hex, and custom bases."]}),e.jsx("p",{children:"Unlike shell arithmetic (`$(( ))`), `bc` handles floating-point numbers, has variables, loops, functions, and is fully programmable."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"bc [ -hlwsqv ] [long-options] [ file ... ]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Perform arbitrary-precision arithmetic and script math operations."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Outputs calculation result to stdout (exit 0 on success)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," When shell arithmetic is insufficient (floats, large numbers, complex expressions)."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Scientific calculations:"})," Pi to 1000 decimal places: ",e.jsx("code",{className:"text-sm",children:'echo "scale=1000; 4*a(1)" | bc -l'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Financial scripts:"})," Interest calculations with exact decimal precision."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Unit conversions:"})," Temperature, currency, or data size conversions in scripts."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"System monitoring:"})," Calculate average load, memory usage percentages."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Birthday/age calculations:"})," Floating-point division of days."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use `-l` for math library:"})," Loads standard functions (sine, cosine, arctangent, natural log, exponential)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Set scale for decimal precision:"})," ",e.jsx("code",{className:"text-sm",children:"scale=10; 22/7"})," gives 10 decimal digits."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use here-documents for multi-line scripts:"})," ",e.jsx("code",{className:"text-sm",children:"bc << EOF ... EOF"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Change input/output base:"})," ",e.jsx("code",{className:"text-sm",children:"obase=16; ibase=10; 255"})," → FF."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Define custom functions:"})," ",e.jsx("code",{className:"text-sm",children:"define f(x) { return x^2; }"})]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `bc` Processes Expressions"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. User input"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:'echo "10/3" | bc'}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow4)"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. Parse & tokenize"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"variable, number, operator"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow4)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Evaluate"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"arbitrary-precision arithmetic"}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow4)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Output"}),e.jsx("text",{x:"810",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"3.333333..."}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow4",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Input → parsing → arbitrary evaluation → formatted result"}),e.jsx("circle",{cx:"810",cy:"180",r:"15",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"810",y:"184",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Result"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(o,{fileModule:Q,title:"Basic Arithmetic",highlightLines:[4,10]}),e.jsx(o,{fileModule:Z,title:"Variables & Scale",highlightLines:[6,14]}),e.jsx(o,{fileModule:K,title:"Math Library & Base Conversion",highlightLines:[8,16]}),e.jsx(o,{fileModule:ee,title:"Scripting with bc",highlightLines:[12,20]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to set scale:"})," `bc` defaults to scale=0 (integer division). 5/2 = 2, not 2.5."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `ibase` and `obase` order:"})," Set `obase` before `ibase` if they differ, because `ibase` affects how `obase` is read."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `^` for exponentiation:"})," `bc` uses `^` (power), not `**`. However, in POSIX, `^` is used; GNU bc supports both."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not quoting expressions with asterisks:"}),' `*` may be expanded by shell; use quotes or escape: `"3 * 4"`.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `bc -l` loads everything:"})," It loads standard math functions but still uses scale=20; you may need to set scale separately."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always set scale for decimal results:"})," ",e.jsx("code",{className:"text-sm",children:"scale=10"})," before division."]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `bc << EOF ... EOF` for multi-line calculations."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `printf` for formatting:"})," ",e.jsx("code",{className:"text-sm",children:'printf "%.2f\\n" $(bc <<< "scale=2; 10/3")'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Store results in variables:"})," ",e.jsx("code",{className:"text-sm",children:'result=$(bc <<< "10 * 3.14")'})]}),e.jsx("li",{children:e.jsx("strong",{children:"For production scripts, validate inputs to avoid injection."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"What happens if you set `scale=0` and compute 5/2? Why is that useful in some cases?"}),e.jsx("li",{children:"How would you calculate the square root of 2 to 50 decimal places?"}),e.jsx("li",{children:"Why does `bc` treat numbers starting with 0 as octal by default? How to force decimal?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:'✅ Can perform basic arithmetic with `echo "2+2" | bc`.'}),e.jsx("li",{children:"✅ Can set decimal precision using `scale`."}),e.jsx("li",{children:"✅ Can use `bc -l` for advanced math (sqrt, sin, cos, log)."}),e.jsx("li",{children:"✅ Can convert between number bases (hex ↔ decimal)."}),e.jsx("li",{children:"✅ Can write simple bc scripts with variables and conditionals."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(b,{title:"Frequently Asked Questions about bc Command",questions:X})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",p," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," When teaching `bc`, start with a calculator comparison: shell `$((5/2))` gives 2, but `bc` with scale gives 2.5. This immediately highlights why `bc` is needed for real-world math. Then demonstrate calculating compound interest or EMI — students appreciate the financial application."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," `bc` is not just a calculator; it's a programming language. Students can write loops and functions. Introduce them to `for (i=1; i &gt =10; i++)` to generate tables."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a bc script that computes the factorial of a number (n!). Use a loop and recursion. Then compute e^x using Taylor series. This shows bc's power for numerical methods."]})]})]})})]})},de=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));export{o as S,re as T,ie as a,oe as b,le as c,de as d};
