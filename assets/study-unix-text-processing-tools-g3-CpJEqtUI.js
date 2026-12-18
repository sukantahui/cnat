import{j as e}from"./vendor-react-core-ChRuzK86.js";import{S as n}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const r=`#!/bin/bash
# Simple pipeline example: Filter → Transform → Count

echo "Basic Pipeline Example"
echo "======================"

# Simulate a log file
cat << 'EOF' | \\
grep "ERROR" | \\
sed 's/.*ERROR: //' | \\
sort | \\
uniq -c | \\
sort -rn
2024-01-15 10:30:45 INFO: Application started
2024-01-15 10:31:22 ERROR: Database connection failed
2024-01-15 10:32:15 WARN: High memory usage
2024-01-15 10:33:01 ERROR: Database connection failed
2024-01-15 10:34:18 ERROR: File not found: /var/log/app.log
2024-01-15 10:35:42 INFO: Processing complete
2024-01-15 10:36:09 ERROR: File not found: /var/log/app.log
2024-01-15 10:37:33 ERROR: Permission denied: /tmp/data.csv
2024-01-15 10:38:56 ERROR: Database connection failed
EOF

echo -e "\\nPipeline explanation:"
echo "1. grep 'ERROR'        - Filter lines containing ERROR"
echo "2. sed 's/.*ERROR: //' - Remove timestamp and 'ERROR: ' prefix"
echo "3. sort                - Sort error messages alphabetically"
echo "4. uniq -c             - Count occurrences of each unique error"
echo "5. sort -rn            - Sort by count (descending)"`,a=`#!/bin/bash
# Real-world log analysis pipeline

echo "Apache Access Log Analysis"
echo "==========================="

# Analyze sample Apache access logs to find top 10 IP addresses
cat << 'EOF' | \\
awk '{print $1}' | \\
sort | \\
uniq -c | \\
sort -rn | \\
head -10
192.168.1.1 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.5 - - [15/Jan/2024:10:31:22 +0530] "GET /about.html HTTP/1.1" 200 5678
192.168.1.1 - - [15/Jan/2024:10:32:15 +0530] "POST /login HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /contact.html HTTP/1.1" 200 3456
192.168.1.1 - - [15/Jan/2024:10:34:18 +0530] "GET /products.html HTTP/1.1" 200 4567
203.0.113.5 - - [15/Jan/2024:10:35:42 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.1 - - [15/Jan/2024:10:36:09 +0530] "GET /about.html HTTP/1.1" 200 5678
203.0.113.5 - - [15/Jan/2024:10:37:33 +0530] "GET /contact.html HTTP/1.1" 200 3456
192.168.1.1 - - [15/Jan/2024:10:38:56 +0530] "POST /logout HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:39:12 +0530] "GET /products.html HTTP/1.1" 200 4567
203.0.113.5 - - [15/Jan/2024:10:40:45 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.1 - - [15/Jan/2024:10:41:22 +0530] "GET /about.html HTTP/1.1" 200 5678
198.51.100.23 - - [15/Jan/2024:10:42:15 +0530] "GET /contact.html HTTP/1.1" 200 3456
EOF

echo -e "\\nThis pipeline:"
echo "1. Extracts IP addresses (first column)"
echo "2. Sorts them alphabetically"
echo "3. Counts unique occurrences"
echo "4. Sorts by frequency (highest first)"
echo "5. Shows top 10 results"`,i=`#!/bin/bash
# Data cleaning pipeline for messy CSV data

echo "CSV Data Cleaning Pipeline"
echo "=========================="

# Process messy CSV data through a cleaning pipeline
cat << 'EOF' | \\
# Stage 1: Normalize delimiters (semicolon to comma)
sed 's/;/,/g' | \\
# Stage 2: Remove quotes and extra spaces
sed 's/"//g; s/^[[:space:]]*//; s/[[:space:]]*$//' | \\
# Stage 3: Clean up multiple spaces within fields
sed 's/,[[:space:]]*/,/g' | \\
# Stage 4: Remove empty lines
grep -v '^[[:space:]]*$' | \\
# Stage 5: Format as proper CSV
awk -F',' '{
    if (NF >= 4) {
        printf("\\"%-10s\\",\\"%-20s\\",%3d,%7.2f\\n", $1, $2, $3, $4)
    } else {
        print "ERROR: Line", NR, "has only", NF, "fields"
    }
}'
"John Doe" ; "123 Main St";25;45000.50
"Jane Smith";"456 Oak Ave, Apt 4B";30;52000.75
"Bob Johnson" ; "789 Pine Rd" ; ; 48000.00
"Alice Brown";"321 Maple St, Kolkata";28;51000.25

"Charlie Davis";"654 Elm St, Barrackpore";35;55000.80
EOF

echo -e "\\nPipeline stages:"
echo "1. sed: Convert semicolons to commas"
echo "2. sed: Remove quotes and trim spaces"
echo "3. sed: Clean internal spacing"
echo "4. grep: Remove empty lines"
echo "5. awk: Validate and format output"`,o=`#!/bin/bash
# Complex multi-stage production pipeline

echo "Production Log Processing Pipeline"
echo "=================================="

# Simulate processing of server logs to generate a security report
cat << 'EOF' | \\
# Stage 1: Extract failed login attempts
grep -i "failed.*login\\|authentication.*failed" | \\
# Stage 2: Remove timestamps and redundant info
sed 's/^[0-9:-]* //; s/\\[.*\\] //' | \\
# Stage 3: Extract IP addresses
grep -oE '[0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+' | \\
# Stage 4: Count occurrences
sort | \\
uniq -c | \\
# Stage 5: Sort by count (descending)
sort -rn | \\
# Stage 6: Format output
awk '{printf("IP: %-15s - Failed attempts: %3d\\n", $2, $1)}' | \\
# Stage 7: Add header and summary
(echo "SECURITY REPORT - Failed Login Attempts"; echo "====================================="; cat; echo -e "\\n--- End of Report ---")
2024-01-15 10:30:45 [INFO] Login successful for user: swadeep from 192.168.1.100
2024-01-15 10:31:22 [ERROR] Failed login attempt from 203.0.113.5
2024-01-15 10:32:15 [ERROR] Authentication failed for user: admin from 192.168.1.50
2024-01-15 10:33:01 [INFO] Login successful for user: tuhina from 192.168.1.101
2024-01-15 10:34:18 [ERROR] Failed login attempt from 203.0.113.5
2024-01-15 10:35:42 [ERROR] Authentication failed for user: root from 198.51.100.23
2024-01-15 10:36:09 [ERROR] Failed login attempt from 203.0.113.5
2024-01-15 10:37:33 [ERROR] Authentication failed for user: admin from 192.168.1.50
2024-01-15 10:38:56 [ERROR] Failed login attempt from 203.0.113.5
2024-01-15 10:39:12 [INFO] Login successful for user: abhronila from 192.168.1.102
2024-01-15 10:40:45 [ERROR] Authentication failed for user: root from 198.51.100.23
2024-01-15 10:41:22 [ERROR] Failed login attempt from 203.0.113.5
EOF

echo -e "\\nThis 7-stage pipeline:"
echo "1. Filters for failed login/authentication events"
echo "2. Cleans timestamps and brackets"
echo "3. Extracts IP addresses"
echo "4-5. Counts and sorts by frequency"
echo "6. Formats output nicely"
echo "7. Adds report header and footer"`,l=`#!/bin/bash
# Performance-optimized pipeline example

echo "Optimized Pipeline for Large Files"
echo "=================================="

echo "Processing strategy for large log files:"
echo "1. Use head to sample data during development"
echo "2. Filter with simple patterns first"
echo "3. Avoid unnecessary sorting until needed"
echo "4. Use efficient regex patterns"

echo -e "\\nExample optimized pipeline:"
echo "------------------------------"

# Optimized pipeline that processes efficiently
cat << 'EOF' | \\
# First, get only relevant lines (reduces data early)
grep "ERROR\\|WARN" | \\
# Extract just the message part (reduce data further)
cut -d' ' -f4- | \\
# Simple transformation (faster than complex regex)
sed 's/^\\[[^]]*\\] //' | \\
# Count occurrences
sort | \\
uniq -c | \\
# Final formatting
awk '{printf("%3d occurrences: %s\\n", $1, $2)}'
[2024-01-15 10:30:45] INFO Application started
[2024-01-15 10:31:22] ERROR Database connection failed
[2024-01-15 10:32:15] WARN High memory usage: 85%
[2024-01-15 10:33:01] ERROR Database connection failed
[2024-01-15 10:34:18] ERROR File not found
[2024-01-15 10:35:42] INFO Processing complete
[2024-01-15 10:36:09] WARN Disk space low: 15% free
[2024-01-15 10:37:33] ERROR Permission denied
[2024-01-15 10:38:56] ERROR Database connection failed
EOF

echo -e "\\nPerformance tips applied:"
echo "• grep filters first (reduces data early)"
echo "• cut extracts needed columns only"
echo "• Simple sed pattern (no backreferences)"
echo "• Sorting done only when necessary"
echo "• awk for final formatting (efficient)"`,d=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-pink-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 5l7 7-7 7M5 5l7 7-7 7"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent",children:"Topic 15: Pipelines - Combining grep, sed, awk"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"The UNIX Philosophy: Do One Thing Well, Chain Them Together"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-indigo-300 mb-2",children:"Core Principle"}),e.jsx("p",{className:"text-sm",children:"Small tools connected by pipes (|) create powerful workflows"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-pink-300 mb-2",children:"Pipeline Symbol"}),e.jsx("p",{className:"text-sm",children:"| (vertical bar) - Connects stdout of one to stdin of next"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-purple-300 mb-2",children:"Real-World Value"}),e.jsx("p",{className:"text-sm",children:"Complex text processing made simple through composition"})]})]})]})]}),e.jsx("style",{children:`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes staggerItem {
                    0% { opacity: 0; transform: translateX(-10px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                @keyframes flowAnimation {
                    0% { stroke-dashoffset: 20; }
                    100% { stroke-dashoffset: 0; }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-indigo-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"The UNIX Pipeline Philosophy"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["The pipe symbol (",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"|"}),") is the glue that connects UNIX tools together. It takes the ",e.jsx("span",{className:"text-indigo-300",children:"standard output (stdout)"}),"of one command and feeds it as ",e.jsx("span",{className:"text-pink-300",children:"standard input (stdin)"})," to the next, creating a ",e.jsx("span",{className:"text-purple-300",children:"processing pipeline"}),"."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-indigo-500",children:[e.jsx("h3",{className:"font-bold text-pink-300 mb-3",children:"Why Pipelines Are Revolutionary"}),e.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:[{icon:"🧩",title:"Modularity",desc:"Each tool does one thing perfectly"},{icon:"⚡",title:"Efficiency",desc:"Process streams without intermediate files"},{icon:"🔀",title:"Flexibility",desc:"Mix and match tools in any order"},{icon:"🧠",title:"Readability",desc:"Left-to-right logical flow"},{icon:"🚀",title:"Performance",desc:"Parallel processing with buffers"},{icon:"🎯",title:"Debugging",desc:"Test each stage independently"}].map((s,t)=>e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800/80 transition-colors duration-300 hover:scale-[1.02]",style:{animationDelay:`${t*.1}s`},children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"text-2xl",children:s.icon}),e.jsx("h4",{className:"font-bold text-indigo-300",children:s.title})]}),e.jsx("p",{className:"text-sm text-gray-300",children:s.desc})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-pink-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"Anatomy of a Pipeline"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"750",height:"280",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"pipeGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#8b5cf6",stopOpacity:1}}),e.jsx("stop",{offset:"33%",style:{stopColor:"#6366f1",stopOpacity:1}}),e.jsx("stop",{offset:"66%",style:{stopColor:"#ec4899",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#f59e0b",stopOpacity:1}})]}),e.jsx("marker",{id:"pipeArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#8b5cf6"})}),e.jsx("pattern",{id:"dataPattern",patternUnits:"userSpaceOnUse",width:"20",height:"20",children:e.jsx("circle",{cx:"10",cy:"10",r:"2",fill:"#6366f1",opacity:"0.6"})})]}),e.jsx("rect",{x:"30",y:"100",width:"120",height:"80",rx:"10",fill:"#1f2937",stroke:"#8b5cf6",strokeWidth:"2",className:"hover:stroke-purple-400 transition-colors duration-300",children:e.jsx("title",{children:"Input File - Raw Data"})}),e.jsx("text",{x:"90",y:"130",textAnchor:"middle",fill:"#c4b5fd",fontSize:"14",fontWeight:"bold",children:"Input"}),e.jsx("text",{x:"90",y:"155",textAnchor:"middle",fill:"#ddd6fe",fontSize:"12",children:"Raw Log File"}),e.jsx("path",{d:"M160,140 L210,140",fill:"none",stroke:"#8b5cf6",strokeWidth:"3",markerEnd:"url(#pipeArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"185",y:"135",textAnchor:"middle",fill:"#a78bfa",fontSize:"11",children:"stdout → stdin"}),e.jsx("rect",{x:"210",y:"100",width:"100",height:"80",rx:"10",fill:"#3730a3",stroke:"#6366f1",strokeWidth:"2",className:"hover:stroke-indigo-400 transition-colors duration-300",children:e.jsx("title",{children:"grep - Filter relevant lines"})}),e.jsx("text",{x:"260",y:"130",textAnchor:"middle",fill:"#818cf8",fontSize:"14",fontWeight:"bold",children:"grep"}),e.jsx("text",{x:"260",y:"155",textAnchor:"middle",fill:"#c7d2fe",fontSize:"11",children:'"ERROR"'}),e.jsx("path",{d:"M320,140 L370,140",fill:"none",stroke:"#6366f1",strokeWidth:"3",markerEnd:"url(#pipeArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"1s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("text",{x:"345",y:"135",textAnchor:"middle",fill:"#818cf8",fontSize:"11",children:"Filtered Data"}),e.jsx("rect",{x:"370",y:"100",width:"100",height:"80",rx:"10",fill:"#701a75",stroke:"#ec4899",strokeWidth:"2",className:"hover:stroke-pink-400 transition-colors duration-300",children:e.jsx("title",{children:"sed - Transform/Replace text"})}),e.jsx("text",{x:"420",y:"130",textAnchor:"middle",fill:"#f472b6",fontSize:"14",fontWeight:"bold",children:"sed"}),e.jsx("text",{x:"420",y:"155",textAnchor:"middle",fill:"#fce7f3",fontSize:"11",children:"s/old/new/g"}),e.jsx("path",{d:"M480,140 L530,140",fill:"none",stroke:"#ec4899",strokeWidth:"3",markerEnd:"url(#pipeArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"1s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("text",{x:"505",y:"135",textAnchor:"middle",fill:"#f472b6",fontSize:"11",children:"Cleaned Data"}),e.jsx("rect",{x:"530",y:"100",width:"100",height:"80",rx:"10",fill:"#78350f",stroke:"#f59e0b",strokeWidth:"2",className:"hover:stroke-yellow-400 transition-colors duration-300",children:e.jsx("title",{children:"awk - Process and format"})}),e.jsx("text",{x:"580",y:"130",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontWeight:"bold",children:"awk"}),e.jsx("text",{x:"580",y:"155",textAnchor:"middle",fill:"#fef3c7",fontSize:"11",children:"'{print $1}'"}),e.jsx("path",{d:"M640,140 L690,140",fill:"none",stroke:"#f59e0b",strokeWidth:"3",markerEnd:"url(#pipeArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"1s",repeatCount:"indefinite",begin:"0.9s"})}),e.jsx("rect",{x:"690",y:"100",width:"120",height:"80",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"2",className:"hover:stroke-emerald-400 transition-colors duration-300",children:e.jsx("title",{children:"Final Output - Processed Results"})}),e.jsx("text",{x:"750",y:"130",textAnchor:"middle",fill:"#34d399",fontSize:"14",fontWeight:"bold",children:"Output"}),e.jsx("text",{x:"750",y:"155",textAnchor:"middle",fill:"#a7f3d0",fontSize:"12",children:"Formatted Report"}),e.jsxs("circle",{cx:"85",cy:"140",r:"4",fill:"#8b5cf6",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"85",to:"750",dur:"4s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"4s",repeatCount:"indefinite"})]}),e.jsxs("circle",{cx:"85",cy:"140",r:"4",fill:"#6366f1",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"85",to:"750",dur:"4s",repeatCount:"indefinite",begin:"1s"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"4s",repeatCount:"indefinite",begin:"1s"})]}),e.jsxs("circle",{cx:"85",cy:"140",r:"4",fill:"#ec4899",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"85",to:"750",dur:"4s",repeatCount:"indefinite",begin:"2s"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"4s",repeatCount:"indefinite",begin:"2s"})]}),e.jsx("text",{x:"375",y:"50",textAnchor:"middle",fill:"#fbbf24",fontSize:"16",fontWeight:"bold",children:"Data Flow: cat file.txt | grep pattern | sed 's/old/new/' | awk '{print $1}' > output.txt"})]})}),e.jsx("div",{className:"grid md:grid-cols-4 gap-4 mt-6",children:[{tool:"grep",color:"indigo",desc:"Filter lines matching pattern"},{tool:"sed",color:"pink",desc:"Stream editor for transformations"},{tool:"awk",color:"amber",desc:"Pattern scanning & processing"},{tool:"|",color:"purple",desc:"Pipe connects them all"}].map((s,t)=>e.jsxs("div",{className:`p-4 bg-${s.color}-900/20 rounded-lg border border-${s.color}-700/50`,children:[e.jsx("h4",{className:`font-bold text-${s.color}-300 mb-2`,children:s.tool}),e.jsx("p",{className:"text-sm",children:s.desc})]},t))})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Simple Pipeline Patterns"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-300",children:"Basic Filtering Pipeline"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-900/50 text-indigo-300 rounded-full text-sm font-semibold",children:"grep → sed → awk"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," needs to extract error messages from logs, clean them up, and count occurrences:"]}),e.jsx(n,{fileModule:r,title:"Basic Pipeline: Filter → Transform → Analyze",highlightLines:[4,5,6]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-300 mb-2",children:"Pipeline Breakdown:"}),e.jsxs("ol",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-indigo-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-indigo-300",children:"1"})}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-gray-900 p-1 rounded",children:'grep "ERROR"'}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:'Extract lines containing "ERROR"'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-pink-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-pink-300",children:"2"})}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-gray-900 p-1 rounded",children:"sed 's/.*ERROR: //'"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:'Remove "ERROR: " prefix from each line'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-amber-300",children:"3"})}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-gray-900 p-1 rounded",children:"sort | uniq -c"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Count unique error messages"})]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Key Benefits:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"No intermediate files needed"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Each tool focuses on one task"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Easy to debug by testing each stage"})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Real-World: Log Analysis Pipeline"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-300",children:"Production Log Analysis"}),e.jsx("span",{className:"px-3 py-1 bg-purple-900/50 text-purple-300 rounded-full text-sm font-semibold",children:"grep → awk → sort → head"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Abhronila"})," at Barrackpore Web Services needs to analyze Apache access logs to find the top 10 IP addresses with most requests:"]}),e.jsx(n,{fileModule:a,title:"Apache Log Analysis Pipeline",highlightLines:[4,5,6,7]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-indigo-900/20 rounded-xl border border-indigo-700/50",children:[e.jsx("h4",{className:"font-bold text-indigo-300 mb-2",children:"Input Log Format"}),e.jsx("pre",{className:"text-xs",children:`192.168.1.1 - - [15/Jan/2024...]
203.0.113.5 - - [15/Jan/2024...]
192.168.1.1 - - [15/Jan/2024...]`})]}),e.jsxs("div",{className:"p-4 bg-pink-900/20 rounded-xl border border-pink-700/50",children:[e.jsx("h4",{className:"font-bold text-pink-300 mb-2",children:"Pipeline Logic"}),e.jsx("p",{className:"text-sm",children:"Extract IP → Count → Sort → Limit"})]}),e.jsxs("div",{className:"p-4 bg-amber-900/20 rounded-xl border border-amber-700/50",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Output"}),e.jsx("pre",{className:"text-xs",children:`45 192.168.1.1
32 203.0.113.5
28 198.51.100.23`})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Data Cleaning & Transformation Pipeline"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-blue-300",children:"CSV Data Pipeline"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-6",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Problem:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Tuhina"})," has messy CSV data from multiple sources that needs cleaning before analysis:"]}),e.jsxs("ul",{className:"text-xs text-gray-400 mt-2 space-y-1",children:[e.jsx("li",{children:"• Mixed delimiters (comma, semicolon)"}),e.jsx("li",{children:"• Extra whitespace"}),e.jsx("li",{children:"• Inconsistent quoting"}),e.jsx("li",{children:"• Missing values"})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Pipeline Strategy:"}),e.jsxs("ol",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-300 font-bold",children:"1."}),e.jsx("span",{children:"sed: Normalize delimiters and remove quotes"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-pink-300 font-bold",children:"2."}),e.jsx("span",{children:"awk: Clean whitespace, handle missing values"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-300 font-bold",children:"3."}),e.jsx("span",{children:"grep: Remove invalid/empty lines"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"4."}),e.jsx("span",{children:"sort: Organize data for processing"})]})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:i,title:"Data Cleaning Pipeline",highlightLines:[4,5,6,7,8,9]}),e.jsxs("div",{className:"mt-4 bg-blue-900/20 p-4 rounded-lg border border-blue-700/50",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Transformation Flow:"}),e.jsx("p",{className:"text-sm",children:"Messy CSV → Clean delimiters → Remove quotes → Fix whitespace → Validate rows → Clean output"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Complex Production Pipeline"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"Multi-Stage Data Processing"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"7-Command Pipeline"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Debangshu"})," at Ichapur Analytics needs to process server logs, extract metrics, calculate statistics, and generate a report:"]}),e.jsx(n,{fileModule:o,title:"Complex Multi-Stage Processing Pipeline",highlightLines:[4,5,6,7,8,9,10]})]}),e.jsx("div",{className:"grid md:grid-cols-4 gap-4",children:[{stage:"1. Extract",tool:"grep",desc:"Get error lines"},{stage:"2. Clean",tool:"sed",desc:"Remove timestamps"},{stage:"3. Parse",tool:"cut",desc:"Extract IPs"},{stage:"4. Count",tool:"sort/uniq",desc:"Frequency count"}].map((s,t)=>e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-400 mb-1",children:s.stage}),e.jsx("div",{className:"font-bold text-amber-300 mb-1",children:s.tool}),e.jsx("div",{className:"text-xs text-gray-300",children:s.desc})]},t))}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-indigo-300 mb-2",children:"Pipeline Thinking:"}),e.jsx("p",{className:"text-sm",children:"Break complex problems into simple steps. Each command does one transformation, making the pipeline easy to understand and modify."})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-pink-300 mb-2",children:"Debugging Tip:"}),e.jsxs("p",{className:"text-sm",children:["Test pipelines incrementally. Start with first command, add pipe, add second command, etc. Use ",e.jsx("code",{children:"tee"})," to save intermediate output."]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pipeline Pitfalls"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Missing Quoting"}),e.jsx("p",{className:"text-sm mb-2",children:"Special characters interpreted by shell"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'echo "test" | grep .*  # * interpreted by shell!'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:`echo "test" | grep '.*'`})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Order Matters"}),e.jsx("p",{className:"text-sm",children:"Wrong command order produces wrong results"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'cat file | sort | uniq -c | grep "error" # Should filter first, then count!'})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Buffering Issues"}),e.jsx("p",{className:"text-sm mb-2",children:"stdout buffering causes incomplete output"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'tail -f log.txt | grep "ERROR"  # May not show immediately'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:'stdbuf -oL tail -f log.txt | grep "ERROR"'})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Exit Codes Lost"}),e.jsx("p",{className:"text-sm",children:"Pipeline returns exit code of last command only"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'grep "pattern" file | wc -l # Exit code is from wc, not grep'})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Pipeline Techniques"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-indigo-300",children:"Optimization Strategies"}),e.jsx(n,{fileModule:l,title:"Performance-Optimized Pipeline",highlightLines:[4,5,6,7,8]}),e.jsxs("div",{className:"mt-4 bg-indigo-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-indigo-300 mb-2",children:"Why This Works:"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{children:["• ",e.jsx("code",{children:"head -1000"}),": Process only needed data"]}),e.jsx("li",{children:"• Early filtering reduces downstream processing"}),e.jsx("li",{children:"• Simple regex patterns are faster"}),e.jsx("li",{children:"• Avoid unnecessary sorting until needed"})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Pipeline Design Principles"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Filter early:"})," Remove unwanted data ASAP"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"One tool, one job:"})," Keep each stage simple"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Test incrementally:"})," Build pipelines step by step"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Document with comments:"})," Explain complex pipelines"]})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Debugging Tools"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"🔍"}),e.jsxs("span",{children:[e.jsx("code",{children:"tee"}),": Save intermediate output to file"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"📝"}),e.jsxs("span",{children:[e.jsx("code",{children:"echo"}),": Test with sample data first"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:[e.jsx("code",{children:"time"}),": Measure pipeline performance"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"🐛"}),e.jsxs("span",{children:[e.jsx("code",{children:"set -x"}),": Debug shell script execution"]})]})]})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-indigo-900/30 to-pink-900/30 border border-indigo-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-indigo-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-indigo-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-pink-300",children:"Remember:"})," The pipe symbol (",e.jsx("code",{children:"|"}),") is the most powerful tool in UNIX. It turns simple commands into",e.jsx("span",{className:"text-yellow-300",children:" programmable data pipelines"}),"."]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"Mental Model for Pipelines:"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-indigo-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-indigo-300",children:"→"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Data Flow"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Left to right, like a factory assembly line"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-pink-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-pink-300",children:"⚙️"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Transformation"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Each stage modifies the data stream"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-purple-300",children:"🎯"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Single Responsibility"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Each tool does one job perfectly"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-amber-300",children:"🧩"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Composition"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Combine tools like LEGO blocks"})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in UNIX Systems"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: Shell Scripting, Pipeline Design, System Administration"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Pipeline Design Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-indigo-300",children:"Design & Implementation"}),e.jsx("div",{className:"space-y-3",children:["Start with end goal - what output do you need?","Break problem into sequential transformations","Choose right tool for each transformation","Test each stage independently first","Use proper quoting for special characters","Consider performance - filter early, reduce data"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-indigo-900/50 rounded-full flex items-center justify-center group-hover:bg-indigo-700 transition-colors duration-300",children:e.jsx("span",{className:"text-indigo-300",children:t+1})}),e.jsx("span",{children:s})]},t))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-pink-300",children:"Testing & Optimization"}),e.jsx("div",{className:"space-y-3",children:["Test with small sample data first","Use tee to save intermediate results","Check exit codes of individual commands","Monitor memory usage for large datasets","Consider parallel processing with xargs","Document pipeline with comments"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-pink-900/50 rounded-full flex items-center justify-center group-hover:bg-pink-700 transition-colors duration-300",children:e.jsx("span",{className:"text-pink-300",children:t+1})}),e.jsx("span",{children:s})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-pink-900/20 to-indigo-900/20 border border-pink-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-pink-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"1s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-pink-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:`"If Swadeep's log analysis pipeline is too slow, where should he look first to optimize performance? Should he filter earlier or process less data?"`})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"What happens when you have a pipeline that produces no output? How would you debug which stage is failing?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"How would you modify a pipeline to handle both uppercase and lowercase error messages without duplicating grep commands?"'})})]}),e.jsx("div",{className:"mt-6 p-4 bg-indigo-900/20 border border-indigo-700/50 rounded-lg",children:e.jsxs("p",{className:"text-indigo-200",children:[e.jsx("strong",{children:"Hint:"})," Build pipelines incrementally. Start with",e.jsx("code",{className:"mx-1 px-1 bg-black/50 rounded",children:"command1 | less"}),"then add",e.jsx("code",{className:"mx-1 px-1 bg-black/50 rounded",children:"command1 | command2 | less"}),"and so on. Use ",e.jsx("code",{children:'echo "test data" | pipeline'})," for testing."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 15: Pipelines - Combining grep, sed, awk"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Text Processing with Pipes and Redirection"})]})})]}),$=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),c=`#!/bin/bash
# Basic redirection examples

echo "Basic Redirection Operators"
echo "==========================="

# Create a test directory
mkdir -p /tmp/redir_test
cd /tmp/redir_test

echo "1. Output Redirection (>):"
echo "--------------------------"
echo "Hello, World!" > output.txt
echo "File contents:"
cat output.txt

echo -e "\\n2. Append Redirection (>>):"
echo "------------------------------"
echo "Second line" >> output.txt
echo "Third line" >> output.txt
echo "File now contains:"
cat output.txt

echo -e "\\n3. Error Redirection (2>):"
echo "-----------------------------"
ls /nonexistent 2> error.log
echo "Error log contents:"
cat error.log

echo -e "\\n4. Input Redirection (<):"
echo "----------------------------"
cat > input.txt << EOF
Apple
Banana
Cherry
Date
EOF
echo "Sorting input from file:"
sort < input.txt

echo -e "\\n5. Here Document (<<):"
echo "------------------------"
wc -l << EOF
Line 1
Line 2
Line 3
Line 4
Line 5
EOF

echo -e "\\n6. Discarding Output:"
echo "----------------------"
echo "This message won't appear" > /dev/null
echo "Check if message was discarded:"
ls /tmp/redir_test > /dev/null && echo "Command succeeded (output discarded)"

# Cleanup
cd ..
rm -rf /tmp/redir_test`,h=`#!/bin/bash
# Advanced redirection techniques

echo "Advanced Redirection Patterns"
echo "============================="

# Create test directory
mkdir -p /tmp/adv_redir
cd /tmp/adv_redir

echo "1. Redirect Both stdout and stderr (&>):"
echo "----------------------------------------"
ls . /nonexistent &> both.log
echo "Both stdout and stderr in same file:"
cat both.log

echo -e "\\n2. Redirect stderr to stdout (2>&1):"
echo "---------------------------------------"
ls . /nonexistent > combined.log 2>&1
echo "Combined output (traditional method):"
cat combined.log

echo -e "\\n3. Pipe Both stdout and stderr (|&):"
echo "--------------------------------------"
ls . /nonexistent |& grep "ls:" | head -2

echo -e "\\n4. Redirect to Multiple Files with tee:"
echo "-----------------------------------------"
echo "Testing tee command" | tee tee1.log tee2.log
echo "tee1.log:"
cat tee1.log
echo "tee2.log:"
cat tee2.log

echo -e "\\n5. Grouping Commands for Single Redirection:"
echo "-----------------------------------------------"
{
    echo "Start of group"
    ls .
    echo "Middle of group"
    ls /nonexistent
    echo "End of group"
} > group_output.log 2>&1
echo "Group output (last 5 lines):"
tail -5 group_output.log

echo -e "\\n6. Using exec for Permanent Redirection:"
echo "------------------------------------------"
exec 3> custom_fd.log
echo "This goes to file descriptor 3" >&3
echo "This also goes to fd 3" >&3
exec 3>&-  # Close fd 3
echo "custom_fd.log contents:"
cat custom_fd.log

# Cleanup
cd ..
rm -rf /tmp/adv_redir`,m=`#!/bin/bash
# Using tee to split output streams

echo "The tee Command: Split Output Streams"
echo "======================================"

# Create test directory
mkdir -p /tmp/tee_test
cd /tmp/tee_test

echo "1. Basic tee usage:"
echo "-------------------"
echo "Original command output:"
ls -la /etc/passwd /etc/group /nonexistent
echo -e "\\nWith tee (errors to stderr still visible):"
ls -la /etc/passwd /etc/group /nonexistent 2>&1 | tee output.log
echo -e "\\nSaved to output.log:"
cat output.log

echo -e "\\n2. Append mode (tee -a):"
echo "--------------------------"
echo "First line" | tee append.log
echo "Second line" | tee -a append.log
echo "Third line" | tee -a append.log
echo "append.log contents:"
cat append.log

echo -e "\\n3. Debugging pipeline with tee:"
echo "----------------------------------"
echo "Data processing pipeline:"
cat << 'EOF' | tee raw_data.log | grep "ERROR" | tee errors.log | wc -l
2024-01-15 INFO: System started
2024-01-15 ERROR: Disk space low
2024-01-15 WARN: High memory usage
2024-01-15 ERROR: Database connection failed
2024-01-15 INFO: Backup completed
EOF
echo -e "\\nRaw data saved in raw_data.log"
echo "Errors saved in errors.log:"
cat errors.log

echo -e "\\n4. Multiple tee commands:"
echo "---------------------------"
echo "Processing data through multiple stages:" | tee stage1.log | \\
    sed 's/Processing/Transforming/' | tee stage2.log | \\
    awk '{print toupper($0)}' | tee stage3.log
echo -e "\\nStage 1:" && cat stage1.log
echo "Stage 2:" && cat stage2.log
echo "Stage 3:" && cat stage3.log

# Cleanup
cd ..
rm -rf /tmp/tee_test`,x=`#!/bin/bash
# Process substitution examples

echo "Process Substitution: <() and >()"
echo "================================="

# Create test files
mkdir -p /tmp/psub_test
cd /tmp/psub_test

cat > file1.txt << EOF
apple
orange
banana
grape
EOF

cat > file2.txt << EOF
banana
grape
kiwi
mango
EOF

echo "1. Compare sorted output of two commands:"
echo "-----------------------------------------"
echo "File1:" && cat file1.txt
echo -e "\\nFile2:" && cat file2.txt
echo -e "\\nCommon lines (intersection):"
comm -12 <(sort file1.txt) <(sort file2.txt)

echo -e "\\n2. Feed command output as file input:"
echo "----------------------------------------"
echo "Using wc on sorted version of file:"
wc -l <(sort file1.txt)
echo "Note: wc sees it as a file!"

echo -e "\\n3. Multiple process substitutions:"
echo "-------------------------------------"
echo "Differences between sorted files:"
diff <(sort file1.txt) <(sort file2.txt)

echo -e "\\n4. Output process substitution:"
echo "----------------------------------"
echo "Sending output to multiple processors:"
echo "test data" > >(grep -o "test") > >(wc -w) > /dev/null
# Note: The above runs in background, need to wait
sleep 0.1

echo -e "\\n5. Real-world example: Find unique users in logs"
echo "---------------------------------------------------"
cat << 'EOF' > log1.txt
user1 logged in
user2 logged in
user1 performed action
user3 logged in
EOF

cat << 'EOF' > log2.txt
user2 logged in
user3 performed action
user4 logged in
user1 logged out
EOF

echo "Log1 users:" && awk '{print $1}' log1.txt | sort -u
echo -e "\\nLog2 users:" && awk '{print $1}' log2.txt | sort -u
echo -e "\\nUsers in either log:"
sort -u <(awk '{print $1}' log1.txt) <(awk '{print $1}' log2.txt)

# Cleanup
cd ..
rm -rf /tmp/psub_test`,p=`#!/bin/bash
# Complete production pipeline with redirection

echo "Production Pipeline with Full Redirection"
echo "========================================="

# Simulate a production log processing script
process_logs() {
    local input_log="$1"
    local output_dir="$2"
    
    echo "Processing: $input_log"
    echo "Output directory: $output_dir"
    echo "================================="
    
    # Create output directory
    mkdir -p "$output_dir"
    
    # Start processing with full error handling and logging
    {
        echo "=== Starting log processing at $(date) ==="
        
        # Extract unique IP addresses with counts
        echo -e "\\n1. Top 10 IP addresses:"
        awk '{print $1}' "$input_log" | \\
            sort | \\
            uniq -c | \\
            sort -rn | \\
            head -10 | \\
            tee "$output_dir/top_ips.txt"
        
        # Extract HTTP status codes
        echo -e "\\n2. HTTP status code distribution:"
        awk '{print $9}' "$input_log" | \\
            grep -E '^[0-9]{3}$' | \\
            sort | \\
            uniq -c | \\
            sort -rn | \\
            tee "$output_dir/status_codes.txt"
        
        # Find error pages (4xx and 5xx)
        echo -e "\\n3. Error pages (4xx and 5xx):"
        awk '$9 ~ /^[45][0-9]{2}$/ {print $7}' "$input_log" | \\
            sort | \\
            uniq -c | \\
            sort -rn | \\
            head -5 | \\
            tee "$output_dir/error_pages.txt"
        
        # Calculate request rate per hour
        echo -e "\\n4. Requests per hour:"
        awk '{print $4}' "$input_log" | \\
            cut -d: -f1,2 | \\
            sort | \\
            uniq -c | \\
            tee "$output_dir/requests_per_hour.txt"
        
        echo -e "\\n=== Processing completed at $(date) ==="
        
    } > "$output_dir/processing.log" 2> "$output_dir/errors.log"
    
    # Summary
    echo -e "\\nProcessing Summary:"
    echo "-------------------"
    echo "Main log: $output_dir/processing.log ($(wc -l < "$output_dir/processing.log") lines)"
    echo "Error log: $output_dir/errors.log ($(wc -l < "$output_dir/errors.log") lines)"
    
    if [ -s "$output_dir/errors.log" ]; then
        echo -e "\\nErrors found (last 5 lines):"
        tail -5 "$output_dir/errors.log"
    else
        echo -e "\\nNo errors encountered."
    fi
}

# Create sample log data
mkdir -p /tmp/prod_logs
cat > /tmp/prod_logs/access.log << 'EOF'
192.168.1.1 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.5 - - [15/Jan/2024:10:31:22 +0530] "GET /about.html HTTP/1.1" 200 5678
192.168.1.1 - - [15/Jan/2024:10:32:15 +0530] "POST /login HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /contact.html HTTP/1.1" 404 3456
192.168.1.1 - - [15/Jan/2024:10:34:18 +0530] "GET /products.html HTTP/1.1" 200 4567
203.0.113.5 - - [15/Jan/2024:10:35:42 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.1 - - [15/Jan/2024:10:36:09 +0530] "GET /about.html HTTP/1.1" 200 5678
203.0.113.5 - - [15/Jan/2024:10:37:33 +0530] "GET /contact.html HTTP/1.1" 500 3456
192.168.1.1 - - [15/Jan/2024:10:38:56 +0530] "POST /logout HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:39:12 +0530] "GET /products.html HTTP/1.1" 200 4567
EOF

# Run the pipeline
process_logs "/tmp/prod_logs/access.log" "/tmp/prod_logs/output"

# Show results
echo -e "\\nGenerated Files:"
echo "----------------"
ls -la /tmp/prod_logs/output/

# Cleanup
rm -rf /tmp/prod_logs`,u=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-rose-900/20 to-sky-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-rose-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-rose-600 to-sky-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-400 to-sky-400 bg-clip-text text-transparent",children:"Topic 16: Text Processing with Pipes & Redirection"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Mastering UNIX I/O Streams: stdin, stdout, stderr"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Core Concept"}),e.jsx("p",{className:"text-sm",children:"Controlling where command input/output goes"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-sky-300 mb-2",children:"Key Operators"}),e.jsx("p",{className:"text-sm",children:">, >>, <, |, 2>, &>, >>, <<"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-blue-300 mb-2",children:"Real-World Use"}),e.jsx("p",{className:"text-sm",children:"Logging, data pipelines, automation scripts"})]})]})]})]}),e.jsx("style",{children:`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes staggerItem {
                    0% { opacity: 0; transform: translateX(-10px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                @keyframes flowAnimation {
                    0% { stroke-dashoffset: 20; }
                    100% { stroke-dashoffset: 0; }
                }
                @keyframes pulseArrow {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-rose-500/50 hover:shadow-lg hover:shadow-rose-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-rose-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Understanding UNIX Streams"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Every UNIX process has three standard streams:",e.jsx("span",{className:"text-rose-300",children:" stdin (0)"})," for input,",e.jsx("span",{className:"text-sky-300",children:" stdout (1)"})," for normal output, and",e.jsx("span",{className:"text-amber-300",children:" stderr (2)"})," for error messages. Redirection controls where these streams go."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-sky-500",children:[e.jsx("h3",{className:"font-bold text-sky-300 mb-3",children:"Why Redirection Matters"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:[{icon:"📁",title:"Save Output",desc:"Store results in files for later use"},{icon:"📝",title:"Log Management",desc:"Separate logs from normal output"},{icon:"⚡",title:"Automation",desc:"Scripts that run without interaction"},{icon:"🔀",title:"Data Flow",desc:"Control where data goes in pipelines"},{icon:"🚫",title:"Error Handling",desc:"Capture and process error messages"},{icon:"🔄",title:"Feedback Loops",desc:"Output becomes input for other commands"}].map((s,t)=>e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800/80 transition-colors duration-300 hover:scale-[1.02]",style:{animationDelay:`${t*.1}s`},children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"text-2xl",children:s.icon}),e.jsx("h4",{className:"font-bold text-rose-300",children:s.title})]}),e.jsx("p",{className:"text-sm text-gray-300",children:s.desc})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-sky-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"The Three Standard Streams"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"800",height:"320",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"stdinGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#f43f5e",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#be185d",stopOpacity:1}})]}),e.jsxs("linearGradient",{id:"stdoutGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#0ea5e9",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#0369a1",stopOpacity:1}})]}),e.jsxs("linearGradient",{id:"stderrGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#f59e0b",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#b45309",stopOpacity:1}})]}),e.jsx("marker",{id:"arrowHead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#0ea5e9"})})]}),e.jsx("rect",{x:"300",y:"100",width:"200",height:"120",rx:"15",fill:"#1e293b",stroke:"#475569",strokeWidth:"3"}),e.jsx("text",{x:"400",y:"140",textAnchor:"middle",fill:"#f8fafc",fontSize:"20",fontWeight:"bold",children:"Command"}),e.jsx("text",{x:"400",y:"170",textAnchor:"middle",fill:"#cbd5e1",fontSize:"14",children:"ls -la"}),e.jsx("path",{d:"M100,160 L300,160",fill:"none",stroke:"url(#stdinGradient)",strokeWidth:"4",strokeDasharray:"10,5",markerEnd:"url(#arrowHead)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"50",y:"130",width:"50",height:"60",rx:"8",fill:"#881337",stroke:"#f43f5e",strokeWidth:"2",children:e.jsx("title",{children:"Standard Input (0)"})}),e.jsx("text",{x:"75",y:"160",textAnchor:"middle",fill:"#fda4af",fontSize:"14",fontWeight:"bold",children:"stdin"}),e.jsx("text",{x:"75",y:"180",textAnchor:"middle",fill:"#fda4af",fontSize:"10",children:"(0)"}),e.jsx("path",{d:"M500,160 L700,160",fill:"none",stroke:"url(#stdoutGradient)",strokeWidth:"4",strokeDasharray:"10,5",markerEnd:"url(#arrowHead)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"15",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("rect",{x:"700",y:"130",width:"50",height:"60",rx:"8",fill:"#0c4a6e",stroke:"#0ea5e9",strokeWidth:"2",children:e.jsx("title",{children:"Standard Output (1)"})}),e.jsx("text",{x:"725",y:"160",textAnchor:"middle",fill:"#7dd3fc",fontSize:"14",fontWeight:"bold",children:"stdout"}),e.jsx("text",{x:"725",y:"180",textAnchor:"middle",fill:"#7dd3fc",fontSize:"10",children:"(1)"}),e.jsx("path",{d:"M500,200 L700,240",fill:"none",stroke:"url(#stderrGradient)",strokeWidth:"4",strokeDasharray:"10,5",markerEnd:"url(#arrowHead)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"15",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("rect",{x:"700",y:"230",width:"50",height:"60",rx:"8",fill:"#78350f",stroke:"#f59e0b",strokeWidth:"2",children:e.jsx("title",{children:"Standard Error (2)"})}),e.jsx("text",{x:"725",y:"260",textAnchor:"middle",fill:"#fcd34d",fontSize:"14",fontWeight:"bold",children:"stderr"}),e.jsx("text",{x:"725",y:"280",textAnchor:"middle",fill:"#fcd34d",fontSize:"10",children:"(2)"}),e.jsxs("g",{transform:"translate(50, 250)",children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"60",rx:"8",fill:"#1e293b",stroke:"#475569",strokeWidth:"2"}),e.jsx("text",{x:"150",y:"20",textAnchor:"middle",fill:"#f8fafc",fontSize:"14",fontWeight:"bold",children:"Redirection Operators"}),e.jsxs("g",{transform:"translate(20, 35)",children:[e.jsx("rect",{x:"0",y:"0",width:"20",height:"20",rx:"4",fill:"#881337"}),e.jsx("text",{x:"10",y:"14",textAnchor:"middle",fill:"#fda4af",fontSize:"10",children:"stdin"}),e.jsx("text",{x:"40",y:"14",textAnchor:"start",fill:"#cbd5e1",fontSize:"12",children:"<, <<"}),e.jsx("rect",{x:"80",y:"0",width:"20",height:"20",rx:"4",fill:"#0c4a6e"}),e.jsx("text",{x:"90",y:"14",textAnchor:"middle",fill:"#7dd3fc",fontSize:"10",children:"stdout"}),e.jsx("text",{x:"120",y:"14",textAnchor:"start",fill:"#cbd5e1",fontSize:"12",children:">, >>, |"}),e.jsx("rect",{x:"180",y:"0",width:"20",height:"20",rx:"4",fill:"#78350f"}),e.jsx("text",{x:"190",y:"14",textAnchor:"middle",fill:"#fcd34d",fontSize:"10",children:"stderr"}),e.jsx("text",{x:"220",y:"14",textAnchor:"start",fill:"#cbd5e1",fontSize:"12",children:"2>, 2>>"})]})]}),e.jsxs("circle",{cx:"100",cy:"160",r:"6",fill:"#f43f5e",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"100",to:"300",dur:"3s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"3s",repeatCount:"indefinite"})]}),e.jsxs("circle",{cx:"500",cy:"160",r:"6",fill:"#0ea5e9",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"500",to:"700",dur:"3s",repeatCount:"indefinite",begin:"1s"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"3s",repeatCount:"indefinite",begin:"1s"})]}),e.jsxs("circle",{cx:"500",cy:"200",r:"6",fill:"#f59e0b",opacity:"0.8",children:[e.jsx("animate",{attributeName:"cx",from:"500",to:"700",dur:"3s",repeatCount:"indefinite",begin:"2s"}),e.jsx("animate",{attributeName:"cy",from:"200",to:"240",dur:"3s",repeatCount:"indefinite",begin:"2s"}),e.jsx("animate",{attributeName:"opacity",values:"0;1;0",dur:"3s",repeatCount:"indefinite",begin:"2s"})]})]})}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4 mt-6",children:[{stream:"stdin (0)",color:"rose",desc:"Standard Input - Keyboard or file input"},{stream:"stdout (1)",color:"sky",desc:"Standard Output - Normal program output"},{stream:"stderr (2)",color:"amber",desc:"Standard Error - Error messages"}].map((s,t)=>e.jsxs("div",{className:`p-4 bg-${s.color}-900/20 rounded-lg border border-${s.color}-700/50`,children:[e.jsx("h4",{className:`font-bold text-${s.color}-300 mb-2`,children:s.stream}),e.jsx("p",{className:"text-sm",children:s.desc})]},t))})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Basic Redirection Operators"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-rose-300",children:"Essential Redirection Patterns"}),e.jsx("span",{className:"px-3 py-1 bg-rose-900/50 text-rose-300 rounded-full text-sm font-semibold",children:">, >>, <, 2>"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," needs to save command output to files, append to logs, and handle errors properly in his automation scripts:"]}),e.jsx(n,{fileModule:c,title:"Basic Redirection Examples",highlightLines:[]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-sky-300 mb-2",children:"Output Redirection:"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:"command > file.txt"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Overwrite file with output"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:"command >> file.txt"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Append output to file"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:"command 2> error.log"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Redirect errors to file"})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-rose-300 mb-2",children:"Input Redirection:"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:"command < input.txt"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Read input from file"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:'command << "EOF"'}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Here document - inline input"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm",children:"command1 | command2"}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:"Pipe stdout to stdin"})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Advanced Redirection Techniques"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Professional Redirection Patterns"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-6",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Real-World Challenge:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Abhronila"})," needs to run scripts that:"]}),e.jsxs("ul",{className:"text-xs text-gray-400 mt-2 space-y-1",children:[e.jsx("li",{children:"• Save both output AND errors to different files"}),e.jsx("li",{children:"• Discard error messages completely"}),e.jsx("li",{children:"• Send output to multiple places simultaneously"}),e.jsx("li",{children:"• Use output as input for other commands"})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Advanced Operators:"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-300 font-bold",children:"&"}),e.jsxs("span",{children:[e.jsx("code",{children:"&>"})," - Redirect both stdout and stderr"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-sky-300 font-bold",children:"|&"}),e.jsxs("span",{children:[e.jsx("code",{children:"|&"})," - Pipe both stdout and stderr"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:">&"}),e.jsxs("span",{children:[e.jsx("code",{children:"2>&1"})," - Redirect stderr to stdout"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-300 font-bold",children:">()"}),e.jsxs("span",{children:[e.jsx("code",{children:">(command)"})," - Process substitution"]})]})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:h,title:"Advanced Redirection Examples",highlightLines:[4,5,6,7,8,9,10,11]}),e.jsxs("div",{className:"mt-4 bg-purple-900/20 p-4 rounded-lg border border-purple-700/50",children:[e.jsx("h4",{className:"font-bold text-purple-300 mb-2",children:"Key Patterns:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"2>&1"}),' is read as "redirect file descriptor 2 (stderr) to where file descriptor 1 (stdout) currently goes"']})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"The Power of tee: Split Streams"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-300",children:"tee - T-shaped Pipe"}),e.jsx("span",{className:"px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-semibold",children:"Split Output"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Tuhina"})," needs to both see output on screen AND save it to a file simultaneously for debugging her scripts:"]}),e.jsx(n,{fileModule:m,title:"Using tee for Output Splitting",highlightLines:[4,5,6,7,8,9]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-rose-300 mb-2",children:"tee file.txt"}),e.jsx("p",{className:"text-sm",children:"Save to file AND pass to next command"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"command | tee output.log"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-sky-300 mb-2",children:"tee -a"}),e.jsx("p",{className:"text-sm",children:"Append instead of overwrite"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"command | tee -a logfile"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-amber-300 mb-2",children:"tee /dev/tty"}),e.jsx("p",{className:"text-sm",children:"Force output to terminal"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"command | tee /dev/tty | wc -l"})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Debugging with tee:"}),e.jsxs("p",{className:"text-sm",children:["Use ",e.jsx("code",{children:"tee"})," in pipelines to save intermediate results. For example: ",e.jsx("code",{children:"grep pattern file | tee filtered.txt | wc -l"}),"saves filtered results while counting lines."]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Process Substitution: Next Level Redirection"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"Treat Output as Files"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"<( ) and >( )"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Debangshu"})," needs to compare output of two commands or feed command output to tools that expect filenames:"]}),e.jsx(n,{fileModule:x,title:"Process Substitution Examples",highlightLines:[]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-rose-300 mb-2",children:"Input Substitution"}),e.jsx("code",{className:"text-sm block bg-gray-900 p-3 rounded mb-2",children:"diff <(sort file1) <(sort file2)"}),e.jsx("p",{className:"text-xs text-gray-400",children:"Compare sorted versions without creating temporary files"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-sky-300 mb-2",children:"Output Substitution"}),e.jsx("code",{className:"text-sm block bg-gray-900 p-3 rounded mb-2",children:"command >(grep pattern) >(wc -l)"}),e.jsx("p",{className:"text-xs text-gray-400",children:"Send output to multiple commands simultaneously"})]})]}),e.jsxs("div",{className:"bg-amber-900/20 p-4 rounded-lg border border-amber-700/50",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"How It Works:"}),e.jsxs("p",{className:"text-sm",children:["Bash creates a named pipe (FIFO) or uses ",e.jsx("code",{children:"/dev/fd"})," to make command output appear as a file. The command inside ",e.jsx("code",{children:"<( )"}),"runs, and its output is presented as a file path that the outer command can read."]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-amber-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Order Matters!"}),e.jsx("p",{className:"text-sm mb-2",children:"Redirection order affects results"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:"command 2>&1 > file.txt  # WRONG!"}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Correct order:"}),e.jsx("code",{className:"text-xs",children:"command > file.txt 2>&1"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Truncating Files"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:">"})," overwrites, ",e.jsx("code",{children:">>"})," appends"]}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'echo "test" > file.txt  # Overwrites entire file!'})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Here Document Traps"}),e.jsx("p",{className:"text-sm",children:"Whitespace matters in here documents"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:`cat << EOF
                                        indented text
                                    EOF  # Includes indentation!`}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:"cat <<-EOF"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Pipe vs Redirect"}),e.jsx("p",{className:"text-sm",children:"Pipes connect processes, redirects connect to files"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:`echo "data" > grep "pattern"  # WRONG!
                                    echo "data" | grep "pattern"  # CORRECT`})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Pipeline Patterns"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-rose-300",children:"Production-Grade Pipelines"}),e.jsx(n,{fileModule:p,title:"Complete Production Pipeline",highlightLines:[4,5,6,7,8,9,10,11,12]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Best Practices:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Always redirect stderr for production scripts"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"tee"})," for debugging complex pipelines"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Clean up temporary files with ",e.jsx("code",{children:"trap"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Use process substitution to avoid temp files"})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Performance Tips:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"&>"})," instead of ",e.jsx("code",{children:"> file 2>&1"})," for brevity"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:[e.jsx("code",{children:"/dev/null"})," discards output efficiently"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Group commands with ",e.jsx("code",{children:"{ }"})," for single redirection"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"exec"})," to redirect all subsequent output"]})]})]})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-rose-900/30 to-sky-900/30 border border-rose-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-rose-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-rose-600 to-sky-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-rose-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-sky-300",children:"Remember:"})," Redirection is about",e.jsx("span",{className:"text-yellow-300",children:" controlling data flow"}),". Think of",e.jsx("code",{children:">"})," and ",e.jsx("code",{children:"<"})," as arrows showing where data goes."]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"Mental Model:"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-rose-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-rose-300",children:"→"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Output Redirection"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Command → File"}),e.jsx("code",{className:"text-xs",children:"ls > files.txt"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-sky-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sky-300",children:"←"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Input Redirection"}),e.jsx("p",{className:"text-sm text-gray-400",children:"File → Command"}),e.jsx("code",{className:"text-xs",children:"sort < data.txt"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-amber-300",children:"⇄"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Pipes"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Command → Command"}),e.jsx("code",{className:"text-xs",children:"ls | wc -l"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-purple-300",children:"↻"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Process Substitution"}),e.jsx("p",{className:"text-sm text-gray-400",children:'Command → "File" → Command'}),e.jsx("code",{className:"text-xs",children:"diff <(cmd1) <(cmd2)"})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in UNIX Systems"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: Shell Scripting, I/O Redirection, System Automation"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Redirection & Pipeline Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-rose-300",children:"Basic Operations"}),e.jsx("div",{className:"space-y-3",children:["> file - Overwrite file with output",">> file - Append output to file","< file - Read input from file","2> file - Redirect errors to file","| command - Pipe output to another command","&> file - Redirect both stdout and stderr"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-rose-900/50 rounded-full flex items-center justify-center group-hover:bg-rose-700 transition-colors duration-300",children:e.jsx("span",{className:"text-rose-300",children:t+1})}),e.jsx("code",{className:"text-sm",children:s})]},t))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-sky-300",children:"Advanced Techniques"}),e.jsx("div",{className:"space-y-3",children:["tee file - Save AND display output","2>&1 - Redirect stderr to stdout","<< EOF - Here document (multiline input)",">(cmd) - Process substitution output","<(cmd) - Process substitution input","exec > file - Redirect all subsequent output"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-sky-900/50 rounded-full flex items-center justify-center group-hover:bg-sky-700 transition-colors duration-300",children:e.jsx("span",{className:"text-sky-300",children:t+1})}),e.jsx("code",{className:"text-sm",children:s})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-sky-900/20 to-rose-900/20 border border-sky-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-sky-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"1s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-sky-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:['"If Swadeep runs ',e.jsx("code",{children:"command > file 2>&1"})," and",e.jsx("code",{children:"command 2>&1 > file"}),`, what's the difference in output?"`]})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"How would you create a pipeline that saves normal output to one file, errors to another, AND displays everything on screen simultaneously?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:['"What happens when you redirect to ',e.jsx("code",{children:"/dev/null"})," vs",e.jsx("code",{children:"/dev/zero"})," vs ",e.jsx("code",{children:"/dev/random"}),'?"']})})]}),e.jsx("div",{className:"mt-6 p-4 bg-rose-900/20 border border-rose-700/50 rounded-lg",children:e.jsxs("p",{className:"text-rose-200",children:[e.jsx("strong",{children:"Hint:"})," Remember the order: redirection happens left to right.",e.jsx("code",{children:"2>&1 > file"}),' means "send stderr to current stdout (terminal), THEN redirect stdout to file". Test with: ',e.jsx("code",{children:"ls nofile > out 2>&1"}),"vs ",e.jsx("code",{children:"ls nofile 2>&1 > out"})]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 16: Text Processing with Pipes and Redirection"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Sorting and Filtering Output Using sort, uniq, wc"})]})})]}),D=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),g=`#!/bin/bash
# sort command examples

echo "sort Command - Data Organization"
echo "================================"

# Create test data
cat > /tmp/products.txt << 'EOF'
Laptop 85000
Mouse 1200
Keyboard 2500
Monitor 22000
Tablet 45000
Mouse 1200
Laptop 85000
Headphones 3500
EOF

echo "1. Basic alphabetical sort:"
echo "---------------------------"
sort /tmp/products.txt

echo -e "\\n2. Reverse sort:"
echo "----------------"
sort -r /tmp/products.txt

echo -e "\\n3. Numerical sort by price (2nd column):"
echo "------------------------------------------"
sort -k2 -n /tmp/products.txt

echo -e "\\n4. Sort and remove duplicates:"
echo "---------------------------------"
sort -u /tmp/products.txt

echo -e "\\n5. Case-insensitive sort:"
echo "---------------------------"
cat > /tmp/case_test.txt << 'EOF'
apple
Banana
cherry
Date
EOF
echo "Before sort:" && cat /tmp/case_test.txt
echo "After sort -f:" && sort -f /tmp/case_test.txt

echo -e "\\n6. Sort by multiple columns:"
echo "------------------------------"
cat > /tmp/students.txt << 'EOF'
John Math 85
Alice Science 92
Bob Math 78
Alice Math 88
John Science 79
EOF
echo "Sort by name, then subject:"
sort -k1,1 -k2,2 /tmp/students.txt

# Cleanup
rm -f /tmp/products.txt /tmp/case_test.txt /tmp/students.txt`,f=`#!/bin/bash
# uniq command examples

echo "uniq Command - Deduplication & Counting"
echo "========================================"

# Create test data with duplicates
cat > /tmp/access_log.txt << 'EOF'
192.168.1.1
192.168.1.2
192.168.1.1
192.168.1.3
192.168.1.1
192.168.1.2
192.168.1.4
192.168.1.1
EOF

echo "1. Basic uniq (requires sorted input):"
echo "--------------------------------------"
echo "Raw data:" && cat /tmp/access_log.txt
echo -e "\\nAfter sort | uniq:"
sort /tmp/access_log.txt | uniq

echo -e "\\n2. Count occurrences (uniq -c):"
echo "---------------------------------"
sort /tmp/access_log.txt | uniq -c

echo -e "\\n3. Show only duplicates (uniq -d):"
echo "-------------------------------------"
sort /tmp/access_log.txt | uniq -d

echo -e "\\n4. Show only unique lines (uniq -u):"
echo "---------------------------------------"
sort /tmp/access_log.txt | uniq -u

echo -e "\\n5. Case-insensitive uniq:"
echo "---------------------------"
cat > /tmp/case_dup.txt << 'EOF'
Apple
apple
Banana
banana
Apple
cherry
EOF
echo "Data:" && cat /tmp/case_dup.txt
echo -e "\\nCase-insensitive uniq:"
sort -f /tmp/case_dup.txt | uniq -i

echo -e "\\n6. Real example: Find duplicate products"
echo "-------------------------------------------"
cat > /tmp/products.txt << 'EOF'
Laptop
Mouse
Keyboard
Laptop
Monitor
Mouse
Tablet
Mouse
EOF
echo "Products with counts:"
sort /tmp/products.txt | uniq -c

# Cleanup
rm -f /tmp/access_log.txt /tmp/case_dup.txt /tmp/products.txt`,b=`#!/bin/bash
# wc command examples

echo "wc Command - Counting Lines, Words, Characters"
echo "=============================================="

# Create test files
cat > /tmp/sample.txt << 'EOF'
The quick brown fox
jumps over the lazy dog
This is a test file
with multiple lines
for counting examples
EOF

echo "1. Basic wc (lines, words, characters):"
echo "---------------------------------------"
wc /tmp/sample.txt

echo -e "\\n2. Count lines only (wc -l):"
echo "------------------------------"
wc -l /tmp/sample.txt

echo -e "\\n3. Count words only (wc -w):"
echo "------------------------------"
wc -w /tmp/sample.txt

echo -e "\\n4. Count characters only (wc -c):"
echo "-----------------------------------"
wc -c /tmp/sample.txt

echo -e "\\n5. Count characters without newlines (wc -m):"
echo "-----------------------------------------------"
wc -m /tmp/sample.txt

echo -e "\\n6. Practical examples:"
echo "-----------------------"
echo "Count number of files in directory:"
ls /bin | wc -l

echo -e "\\nCount words in multiple files:"
cat > /tmp/file1.txt << 'EOF'
Hello world
This is file one
EOF
cat > /tmp/file2.txt << 'EOF'
This is file two
With more words
EOF
wc -w /tmp/file1.txt /tmp/file2.txt

echo -e "\\n7. Using wc in pipelines:"
echo "---------------------------"
echo "Count unique IPs in access log:"
cat > /tmp/access.log << 'EOF'
192.168.1.1
192.168.1.2
192.168.1.1
192.168.1.3
192.168.1.1
EOF
echo "Total entries:" && wc -l < /tmp/access.log
echo "Unique IPs:" && sort /tmp/access.log | uniq | wc -l

# Cleanup
rm -f /tmp/sample.txt /tmp/file1.txt /tmp/file2.txt /tmp/access.log`,j=`#!/bin/bash
# Combined pipeline examples

echo "Combined Pipelines: sort | uniq | wc"
echo "===================================="

# Create comprehensive test data
cat > /tmp/sales_data.txt << 'EOF'
2024-01-15,Laptop,Swadeep,85000
2024-01-15,Mouse,Tuhina,1200
2024-01-16,Laptop,Swadeep,85000
2024-01-16,Keyboard,Abhronila,2500
2024-01-16,Mouse,Debangshu,1200
2024-01-17,Monitor,Tuhina,22000
2024-01-17,Laptop,Swadeep,85000
2024-01-17,Mouse,Abhronila,1200
2024-01-18,Tablet,Debangshu,45000
2024-01-18,Mouse,Tuhina,1200
EOF

echo "1. Most common product sold:"
echo "---------------------------"
cut -d',' -f2 /tmp/sales_data.txt | sort | uniq -c | sort -rn

echo -e "\\n2. Sales count per customer:"
echo "------------------------------"
cut -d',' -f3 /tmp/sales_data.txt | sort | uniq -c | sort -rn

echo -e "\\n3. Daily sales count:"
echo "----------------------"
cut -d',' -f1 /tmp/sales_data.txt | sort | uniq -c

echo -e "\\n4. Total revenue by product:"
echo "------------------------------"
cat /tmp/sales_data.txt | while IFS=',' read date product customer price; do
    echo "$product,$price"
done | sort | awk -F',' '{arr[$1]+=$2} END {for (i in arr) print i, arr[i]}' | sort -k2 -nr

echo -e "\\n5. Complete analysis:"
echo "----------------------"
echo "Total transactions:" && wc -l < /tmp/sales_data.txt
echo -e "\\nUnique products:" && cut -d',' -f2 /tmp/sales_data.txt | sort -u | wc -l
echo -e "\\nUnique customers:" && cut -d',' -f3 /tmp/sales_data.txt | sort -u | wc -l

echo -e "\\n6. Finding duplicate entries:"
echo "-------------------------------"
echo "Checking for duplicate sales entries..."
sort /tmp/sales_data.txt | uniq -d

# Create log analysis example
cat > /tmp/server.log << 'EOF'
ERROR: Database connection failed
INFO: User login successful
WARN: High memory usage
ERROR: Database connection failed
INFO: Backup completed
ERROR: File not found
WARN: Disk space low
ERROR: Database connection failed
INFO: Cache cleared
EOF

echo -e "\\n7. Log file analysis:"
echo "----------------------"
echo "Error frequency:"
grep "ERROR" /tmp/server.log | sort | uniq -c | sort -rn
echo -e "\\nTotal log entries by type:"
cut -d':' -f1 /tmp/server.log | sort | uniq -c | sort -rn

# Cleanup
rm -f /tmp/sales_data.txt /tmp/server.log`,y=`#!/bin/bash
# Real-world analysis pipeline

echo "Real-World Analysis: Web Server Logs"
echo "===================================="

# Create realistic Apache access log
cat > /tmp/access.log << 'EOF'
192.168.1.105 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.42 - - [15/Jan/2024:10:31:22 +0530] "GET /about.html HTTP/1.1" 200 5678
192.168.1.105 - - [15/Jan/2024:10:32:15 +0530] "GET /contact.html HTTP/1.1" 200 3456
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /products.html HTTP/1.1" 200 4567
192.168.1.105 - - [15/Jan/2024:10:34:18 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.42 - - [15/Jan/2024:10:35:42 +0530] "GET /about.html HTTP/1.1" 404 234
192.168.1.105 - - [15/Jan/2024:10:36:09 +0530] "POST /login HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:37:33 +0530] "GET /contact.html HTTP/1.1" 200 3456
192.168.1.220 - - [15/Jan/2024:10:38:56 +0530] "GET /products.html HTTP/1.1" 200 4567
203.0.113.42 - - [15/Jan/2024:10:39:12 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.105 - - [15/Jan/2024:10:40:45 +0530] "GET /about.html HTTP/1.1" 200 5678
192.168.1.220 - - [15/Jan/2024:10:41:22 +0530] "GET /contact.html HTTP/1.1" 200 3456
192.168.1.105 - - [15/Jan/2024:10:42:15 +0530] "GET /products.html HTTP/1.1" 500 678
203.0.113.42 - - [15/Jan/2024:10:43:01 +0530] "POST /logout HTTP/1.1" 302 2345
EOF

echo "Analyzing web server access.log..."
echo "=================================="

echo "1. Total requests:"
echo "------------------"
wc -l < /tmp/access.log

echo -e "\\n2. Top 5 IP addresses:"
echo "----------------------"
awk '{print $1}' /tmp/access.log | sort | uniq -c | sort -rn | head -5

echo -e "\\n3. Most accessed pages:"
echo "-------------------------"
awk '{print $7}' /tmp/access.log | sort | uniq -c | sort -rn | head -5

echo -e "\\n4. HTTP status code distribution:"
echo "-----------------------------------"
awk '{print $9}' /tmp/access.log | sort | uniq -c | sort -rn

echo -e "\\n5. Requests per hour:"
echo "----------------------"
awk '{print $4}' /tmp/access.log | cut -d: -f1,2 | sort | uniq -c

echo -e "\\n6. Error analysis (4xx and 5xx):"
echo "----------------------------------"
awk '$9 ~ /^[45][0-9]{2}$/ {print $7 " - " $9}' /tmp/access.log | sort | uniq -c | sort -rn

echo -e "\\n7. Successful requests (2xx):"
echo "-------------------------------"
awk '$9 ~ /^2[0-9]{2}$/ {count++} END {print count}' /tmp/access.log

echo -e "\\n8. Busiest hour:"
echo "-----------------"
awk '{print $4}' /tmp/access.log | cut -d: -f1,2 | sort | uniq -c | sort -rn | head -1

# Create error log example
cat > /tmp/error.log << 'EOF'
[Wed Jan 15 10:30:45 2024] [error] [client 192.168.1.105] File does not exist: /var/www/favicon.ico
[Wed Jan 15 10:31:22 2024] [error] [client 203.0.113.42] PHP Warning: Invalid argument
[Wed Jan 15 10:32:15 2024] [error] [client 192.168.1.105] File does not exist: /var/www/robots.txt
[Wed Jan 15 10:33:01 2024] [error] [client 192.168.1.105] PHP Warning: Invalid argument
[Wed Jan 15 10:34:18 2024] [error] [client 198.51.100.23] File does not exist: /var/www/favicon.ico
[Wed Jan 15 10:35:42 2024] [error] [client 192.168.1.105] PHP Warning: Invalid argument
EOF

echo -e "\\n9. Error log analysis:"
echo "----------------------"
echo "Top error sources:"
grep -o 'client [0-9.]*' /tmp/error.log | cut -d' ' -f2 | sort | uniq -c | sort -rn
echo -e "\\nMost common error messages:"
grep -o '\\[error\\].*' /tmp/error.log | sed 's/\\[error\\]//' | sort | uniq -c | sort -rn

# Cleanup
rm -f /tmp/access.log /tmp/error.log`,N=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-teal-900/20 to-lime-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-teal-600 to-lime-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-400 to-lime-400 bg-clip-text text-transparent",children:"Topic 17: Sorting & Filtering with sort, uniq, wc"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Data Organization, Deduplication, and Counting Essentials"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-teal-300 mb-2",children:"sort"}),e.jsx("p",{className:"text-sm",children:"Organize data alphabetically or numerically"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-lime-300 mb-2",children:"uniq"}),e.jsx("p",{className:"text-sm",children:"Remove duplicates and count occurrences"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-green-300 mb-2",children:"wc"}),e.jsx("p",{className:"text-sm",children:"Count lines, words, and characters"})]})]})]})]}),e.jsx("style",{children:`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes staggerItem {
                    0% { opacity: 0; transform: translateX(-10px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                @keyframes flowAnimation {
                    0% { stroke-dashoffset: 20; }
                    100% { stroke-dashoffset: 0; }
                }
                @keyframes pulseCount {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-teal-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"The Data Processing Trio"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["These three simple tools—",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"sort"}),",",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"uniq"}),", and",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"wc"}),"—form the backbone of UNIX data processing. They're often used together in pipelines to organize, clean, and analyze text data efficiently."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-lime-500",children:[e.jsx("h3",{className:"font-bold text-lime-300 mb-3",children:"Why These Tools Are Essential"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:[{icon:"📊",title:"Data Organization",desc:"Sort data for better analysis and presentation"},{icon:"🧹",title:"Data Cleaning",desc:"Remove duplicates and clean datasets"},{icon:"🔢",title:"Quick Statistics",desc:"Get basic counts and metrics instantly"},{icon:"⚡",title:"Lightweight",desc:"Process large files efficiently"},{icon:"🔗",title:"Pipeline Friendly",desc:"Combine seamlessly with other tools"},{icon:"🎯",title:"Simple Syntax",desc:"Easy to learn and remember"}].map((s,t)=>e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800/80 transition-colors duration-300 hover:scale-[1.02]",style:{animationDelay:`${t*.1}s`},children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"text-2xl",children:s.icon}),e.jsx("h4",{className:"font-bold text-teal-300",children:s.title})]}),e.jsx("p",{className:"text-sm text-gray-300",children:s.desc})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-lime-500/50 hover:shadow-lg hover:shadow-lime-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-lime-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"How These Tools Transform Data"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"800",height:"320",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"sortGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#0d9488",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#059669",stopOpacity:1}})]}),e.jsxs("linearGradient",{id:"uniqGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#65a30d",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#4d7c0f",stopOpacity:1}})]}),e.jsxs("linearGradient",{id:"wcGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#16a34a",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#15803d",stopOpacity:1}})]}),e.jsx("marker",{id:"toolArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#0d9488"})})]}),e.jsx("rect",{x:"50",y:"50",width:"150",height:"80",rx:"10",fill:"#1f2937",stroke:"#4b5563",strokeWidth:"2"}),e.jsx("text",{x:"125",y:"30",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontWeight:"bold",children:"Raw Data"}),e.jsx("text",{x:"125",y:"70",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",fontFamily:"monospace",children:"banana"}),e.jsx("text",{x:"125",y:"85",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",fontFamily:"monospace",children:"apple"}),e.jsx("text",{x:"125",y:"100",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",fontFamily:"monospace",children:"banana"}),e.jsx("path",{d:"M220,90 L270,90",fill:"none",stroke:"url(#sortGradient)",strokeWidth:"3",markerEnd:"url(#toolArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"2s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"270",y:"50",width:"100",height:"80",rx:"10",fill:"#134e4a",stroke:"#0d9488",strokeWidth:"2",className:"hover:stroke-teal-400 transition-colors duration-300",children:e.jsx("title",{children:"sort - Organizes data"})}),e.jsx("text",{x:"320",y:"70",textAnchor:"middle",fill:"#5eead4",fontSize:"14",fontWeight:"bold",children:"sort"}),e.jsx("text",{x:"320",y:"95",textAnchor:"middle",fill:"#a7f3d0",fontSize:"11",children:"Alphabetical/Numeric"}),e.jsx("path",{d:"M380,90 L430,90",fill:"none",stroke:"url(#uniqGradient)",strokeWidth:"3",markerEnd:"url(#toolArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"2s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("rect",{x:"430",y:"50",width:"100",height:"80",rx:"10",fill:"#14532d",stroke:"#65a30d",strokeWidth:"2",className:"hover:stroke-lime-400 transition-colors duration-300",children:e.jsx("title",{children:"uniq - Removes duplicates"})}),e.jsx("text",{x:"480",y:"70",textAnchor:"middle",fill:"#a3e635",fontSize:"14",fontWeight:"bold",children:"uniq"}),e.jsx("text",{x:"480",y:"95",textAnchor:"middle",fill:"#d9f99d",fontSize:"11",children:"Deduplicate & Count"}),e.jsx("path",{d:"M540,90 L590,90",fill:"none",stroke:"url(#wcGradient)",strokeWidth:"3",markerEnd:"url(#toolArrow)",strokeDasharray:"5,3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"8",dur:"2s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("rect",{x:"590",y:"50",width:"100",height:"80",rx:"10",fill:"#052e16",stroke:"#16a34a",strokeWidth:"2",className:"hover:stroke-green-400 transition-colors duration-300",children:e.jsx("title",{children:"wc - Counts elements"})}),e.jsx("text",{x:"640",y:"70",textAnchor:"middle",fill:"#4ade80",fontSize:"14",fontWeight:"bold",children:"wc"}),e.jsx("text",{x:"640",y:"95",textAnchor:"middle",fill:"#86efac",fontSize:"11",children:"Lines, Words, Chars"}),e.jsxs("g",{transform:"translate(50, 150)",children:[e.jsx("rect",{x:"0",y:"0",width:"150",height:"40",rx:"5",fill:"#374151",stroke:"#6b7280",strokeWidth:"1"}),e.jsx("text",{x:"75",y:"15",textAnchor:"middle",fill:"#d1d5db",fontSize:"11",fontWeight:"bold",children:"Input"}),e.jsx("text",{x:"75",y:"30",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",fontFamily:"monospace",children:"banana\\napple\\nbanana"}),e.jsx("rect",{x:"220",y:"0",width:"100",height:"40",rx:"5",fill:"#0f766e",stroke:"#14b8a6",strokeWidth:"1"}),e.jsx("text",{x:"270",y:"15",textAnchor:"middle",fill:"#99f6e4",fontSize:"11",fontWeight:"bold",children:"After sort"}),e.jsx("text",{x:"270",y:"30",textAnchor:"middle",fill:"#5eead4",fontSize:"10",fontFamily:"monospace",children:"apple\\nbanana\\nbanana"}),e.jsx("rect",{x:"380",y:"0",width:"100",height:"40",rx:"5",fill:"#166534",stroke:"#22c55e",strokeWidth:"1"}),e.jsx("text",{x:"430",y:"15",textAnchor:"middle",fill:"#bbf7d0",fontSize:"11",fontWeight:"bold",children:"After uniq"}),e.jsx("text",{x:"430",y:"30",textAnchor:"middle",fill:"#86efac",fontSize:"10",fontFamily:"monospace",children:"apple\\nbanana"}),e.jsx("rect",{x:"540",y:"0",width:"100",height:"40",rx:"5",fill:"#14532d",stroke:"#4ade80",strokeWidth:"1"}),e.jsx("text",{x:"590",y:"15",textAnchor:"middle",fill:"#86efac",fontSize:"11",fontWeight:"bold",children:"After wc -l"}),e.jsx("text",{x:"590",y:"30",textAnchor:"middle",fill:"#4ade80",fontSize:"10",fontFamily:"monospace",children:"2"})]}),e.jsx("rect",{x:"700",y:"50",width:"50",height:"80",rx:"10",fill:"#1e3a8a",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"725",y:"70",textAnchor:"middle",fill:"#93c5fd",fontSize:"14",fontWeight:"bold",children:"→"}),e.jsx("text",{x:"725",y:"95",textAnchor:"middle",fill:"#bfdbfe",fontSize:"11",children:"Result"}),e.jsxs("circle",{cx:"640",cy:"140",r:"15",fill:"#16a34a",opacity:"0.7",children:[e.jsx("animate",{attributeName:"r",values:"15;20;15",dur:"2s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"640",y:"145",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"2"})]})}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4 mt-6",children:[{tool:"sort",color:"teal",desc:"Organizes lines of text alphabetically or numerically"},{tool:"uniq",color:"lime",desc:"Removes consecutive duplicate lines (requires sorted input)"},{tool:"wc",color:"green",desc:"Counts lines, words, and characters in input"}].map((s,t)=>e.jsxs("div",{className:`p-4 bg-${s.color}-900/20 rounded-lg border border-${s.color}-700/50`,children:[e.jsx("h4",{className:`font-bold text-${s.color}-300 mb-2`,children:s.tool}),e.jsx("p",{className:"text-sm",children:s.desc})]},t))})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Mastering the sort Command"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-teal-300",children:"sort: Data Organization Powerhouse"}),e.jsx("span",{className:"px-3 py-1 bg-teal-900/50 text-teal-300 rounded-full text-sm font-semibold",children:"Alphabetical & Numerical"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," needs to organize product lists, student grades, and log entries for his store in Naihati:"]}),e.jsx(n,{fileModule:g,title:"sort Command Examples",highlightLines:[4,5,6,7,8,9,10,11]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-lime-300 mb-2",children:"Common sort Options:"}),e.jsx("div",{className:"space-y-3",children:[{opt:"-r",desc:"Reverse sort order (descending)"},{opt:"-n",desc:"Numeric sort (not alphabetical)"},{opt:"-k N",desc:"Sort by column N (1-indexed)"},{opt:"-u",desc:"Unique - output only first of equal lines"},{opt:"-f",desc:"Case-insensitive sort"},{opt:"-t','",desc:"Use comma as field separator"}].map((s,t)=>e.jsxs("div",{className:"flex items-center justify-between p-2 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm text-teal-300",children:s.opt}),e.jsx("span",{className:"text-xs text-gray-400",children:s.desc})]},t))})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Real-World Examples:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"sort -nr"})," - Sort numbers in descending order"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"sort -t':' -k3 -n"})," - Sort by 3rd colon-separated field numerically"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"sort -u"})," - Sort and remove duplicates in one pass"]})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"The uniq Command: Deduplication Master"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Understanding uniq"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-6",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"CRITICAL:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"uniq"})," only removes ",e.jsx("span",{className:"text-yellow-300",children:"consecutive"})," duplicate lines. You must ",e.jsx("code",{children:"sort"})," first for complete deduplication!"]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Common uniq Options:"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-lime-300 font-bold",children:"-c"}),e.jsx("span",{children:"Count occurrences of each line"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-lime-300 font-bold",children:"-d"}),e.jsx("span",{children:"Only show duplicate lines"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-lime-300 font-bold",children:"-u"}),e.jsx("span",{children:"Only show unique lines (non-duplicates)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-lime-300 font-bold",children:"-i"}),e.jsx("span",{children:"Case-insensitive comparison"})]})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:f,title:"uniq Command Examples",highlightLines:[4,5,6,7,8,9,10]}),e.jsxs("div",{className:"mt-4 bg-purple-900/20 p-4 rounded-lg border border-purple-700/50",children:[e.jsx("h4",{className:"font-bold text-purple-300 mb-2",children:"Key Insight:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"uniq -c"})," is one of the most powerful combinations. It adds a count column showing how many times each line appeared consecutively."]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"wc: Word Count and Beyond"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-300",children:"Counting Made Simple"}),e.jsx("span",{className:"px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-semibold",children:"Lines, Words, Characters"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Abhronila"})," at Barrackpore College needs to count student submissions, analyze essay lengths, and monitor log file sizes:"]}),e.jsx(n,{fileModule:b,title:"wc Command Examples",highlightLines:[4,5,6,7,8,9]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-teal-300 mb-2",children:"wc -l"}),e.jsx("p",{className:"text-sm",children:"Count lines"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"cat file | wc -l"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-lime-300 mb-2",children:"wc -w"}),e.jsx("p",{className:"text-sm",children:"Count words"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'echo "hello world" | wc -w'})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-green-300 mb-2",children:"wc -c"}),e.jsx("p",{className:"text-sm",children:"Count characters"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'echo "test" | wc -c'})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Pro Tip:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"wc"})," without options shows all three counts:",e.jsx("span",{className:"text-teal-300",children:" lines"}),",",e.jsx("span",{className:"text-lime-300",children:" words"}),", and",e.jsx("span",{className:"text-green-300",children:" characters"}),". Use specific flags when you need just one count."]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Power Combinations"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"Classic UNIX Pipeline Patterns"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"sort | uniq | wc"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Tuhina"}),", the school administrator in Shyamnagar, needs to analyze student data and generate reports using combined tools:"]}),e.jsx(n,{fileModule:j,title:"Combined Pipeline Examples",highlightLines:[4,5,6,7,8,9,10,11,12]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-teal-300 mb-2",children:"Most Common Pipeline:"}),e.jsx("code",{className:"text-sm block bg-gray-900 p-3 rounded mb-2",children:"sort file | uniq -c | sort -nr"}),e.jsx("p",{className:"text-xs text-gray-400",children:"Sort, count occurrences, then sort by count (descending)"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-lime-300 mb-2",children:"Quick Analysis:"}),e.jsx("code",{className:"text-sm block bg-gray-900 p-3 rounded mb-2",children:"cat file | wc -l && sort file | uniq | wc -l"}),e.jsx("p",{className:"text-xs text-gray-400",children:"Count total lines and count unique lines"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"uniq Without sort"}),e.jsx("p",{className:"text-sm mb-2",children:"Expecting uniq to remove all duplicates"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'echo -e "a\\\\nb\\\\na" | uniq # Output: a, b, a (not deduplicated!)'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:'echo -e "a\\\\nb\\\\na" | sort | uniq'})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Wrong Column Sorting"}),e.jsx("p",{className:"text-sm",children:"Not specifying column for tabular data"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:"sort data.csv  # Sorts by first column only"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Alphabetical vs Numeric"}),e.jsx("p",{className:"text-sm mb-2",children:"Using default sort on numbers"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:`echo -e "10\\n2\\n100" | sort
                                    # Output: 10, 100, 2 (alphabetical!)`}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:'echo -e "10\\\\n2\\\\n100" | sort -n'})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"wc Count Includes Filename"}),e.jsx("p",{className:"text-sm",children:"wc output includes filename when given argument"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:`wc -l file.txt  # Output: "3 file.txt"
                                    wc -l < file.txt  # Output: "3" (no filename)`})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Tips & Real-World Use"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-teal-300",children:"Production Analysis"}),e.jsx(n,{fileModule:y,title:"Real-World Log Analysis Pipeline",highlightLines:[]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Pro Tips:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Use <code>sort -u</code> instead of <code>sort | uniq</code> for simple deduplication"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"wc -l"})," is great for counting files: ",e.jsx("code",{children:"ls | wc -l"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Combine with ",e.jsx("code",{children:"find"}),": ",e.jsx("code",{children:'find . -name "*.log" | wc -l'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"sort -rnk2"})," to sort by second column numerically in reverse"]})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Performance Tips:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:[e.jsx("code",{children:"sort"})," can handle very large files with ",e.jsx("code",{children:"-S"})," (buffer size)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"LC_ALL=C"})," before sort for faster ASCII sorting"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:[e.jsx("code",{children:"wc"})," is extremely fast even on multi-gigabyte files"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Pipe to ",e.jsx("code",{children:"head"})," or ",e.jsx("code",{children:"tail"})," to limit output"]})]})]})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-teal-900/30 to-lime-900/30 border border-teal-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-teal-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-teal-600 to-lime-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-teal-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-lime-300",children:"Remember:"})," These three tools are the",e.jsx("span",{className:"text-yellow-300",children:" Swiss Army knife"})," of data analysis. Master them, and you can solve 80% of text processing problems."]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"Mental Model:"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-teal-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-teal-300",children:"⇅"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"sort first"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Always sort before uniq"}),e.jsx("code",{className:"text-xs",children:"sort | uniq"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-lime-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-lime-300",children:"🔢"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Count with -c"}),e.jsx("p",{className:"text-sm text-gray-400",children:"uniq -c adds counts"}),e.jsx("code",{className:"text-xs",children:"uniq -c"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-green-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-green-300",children:"📊"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"wc for metrics"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Quick line/word counts"}),e.jsx("code",{className:"text-xs",children:"wc -l"})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in Data Analysis"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: Data Processing, Log Analysis, Statistics"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Essential Commands Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-teal-300",children:"Command Options"}),e.jsx("div",{className:"space-y-3",children:["sort -n: Numerical sort","sort -r: Reverse order","sort -u: Unique (sort & deduplicate)","uniq -c: Count occurrences","uniq -d: Show duplicates only","wc -l: Count lines","wc -w: Count words","wc -c: Count characters"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-teal-900/50 rounded-full flex items-center justify-center group-hover:bg-teal-700 transition-colors duration-300",children:e.jsx("span",{className:"text-teal-300",children:t+1})}),e.jsx("code",{className:"text-sm",children:s})]},t))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-lime-300",children:"Common Pipelines"}),e.jsx("div",{className:"space-y-3",children:["sort file | uniq: Remove duplicates","sort file | uniq -c | sort -nr: Frequency analysis","wc -l file: Count lines in file","sort -t',' -k2 -n: Sort CSV by 2nd column","uniq -c | sort -rn: Count and sort by frequency","find . -name '*.txt' | wc -l: Count matching files","cat file | wc -w: Count words in file","sort | uniq -d: Find duplicate lines"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-lime-900/50 rounded-full flex items-center justify-center group-hover:bg-lime-700 transition-colors duration-300",children:e.jsx("span",{className:"text-lime-300",children:t+1})}),e.jsx("code",{className:"text-sm",children:s})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-lime-900/20 to-teal-900/20 border border-lime-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-lime-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"1s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-lime-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"If Swadeep has a log file with timestamps, how can he count how many entries occurred each hour using only sort, uniq, and wc?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:[`"What's the difference between `,e.jsx("code",{children:"sort -u"})," and",e.jsx("code",{children:"sort | uniq"}),'? When would you use one over the other?"']})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"How would you find the most common word in a text file using only these three commands and basic shell tools?"'})})]}),e.jsx("div",{className:"mt-6 p-4 bg-teal-900/20 border border-teal-700/50 rounded-lg",children:e.jsxs("p",{className:"text-teal-200",children:[e.jsx("strong",{children:"Hint:"})," Remember that ",e.jsx("code",{children:"uniq"})," works on consecutive lines. For timestamp analysis: extract the hour field, sort, then ",e.jsx("code",{children:"uniq -c"}),". For word frequency: convert to one word per line, sort, then ",e.jsx("code",{children:"uniq -c | sort -nr"}),"."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 17: Sorting and Filtering Output Using sort, uniq, wc"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Log File Analysis Using grep and awk"})]})})]}),M=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),v=`#!/bin/bash
# Basic log analysis examples

echo "Basic Log Analysis with grep and awk"
echo "===================================="

# Create sample Apache access log
cat > /tmp/access.log << 'EOF'
192.168.1.1 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.5 - - [15/Jan/2024:10:31:22 +0530] "GET /about.html HTTP/1.1" 404 234
192.168.1.1 - - [15/Jan/2024:10:32:15 +0530] "POST /login HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /products.html HTTP/1.1" 200 4567
192.168.1.1 - - [15/Jan/2024:10:34:18 +0530] "GET /admin.php HTTP/1.1" 403 345
203.0.113.5 - - [15/Jan/2024:10:35:42 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.1 - - [15/Jan/2024:10:36:09 +0530] "GET /contact.html HTTP/1.1" 200 3456
203.0.113.5 - - [15/Jan/2024:10:37:33 +0530] "GET /api/data HTTP/1.1" 500 678
192.168.1.1 - - [15/Jan/2024:10:38:56 +0530] "POST /logout HTTP/1.1" 302 2345
198.51.100.23 - - [15/Jan/2024:10:39:12 +0530] "GET /products.html HTTP/1.1" 200 4567
EOF

echo "1. Count total requests:"
echo "------------------------"
wc -l /tmp/access.log

echo -e "\\n2. Extract all IP addresses:"
echo "-----------------------------"
awk '{print $1}' /tmp/access.log

echo -e "\\n3. Find all errors (4xx and 5xx):"
echo "-----------------------------------"
awk '$9 ~ /^[45][0-9]{2}$/ {print $0}' /tmp/access.log

echo -e "\\n4. Count requests per IP:"
echo "---------------------------"
awk '{print $1}' /tmp/access.log | sort | uniq -c | sort -rn

echo -e "\\n5. List unique HTTP status codes:"
echo "-----------------------------------"
awk '{print $9}' /tmp/access.log | sort | uniq -c

echo -e "\\n6. Find requests to specific paths:"
echo "-------------------------------------"
grep -E "(admin|api)" /tmp/access.log

echo -e "\\n7. Extract timestamps and IPs of errors:"
echo "------------------------------------------"
awk '$9 ~ /^[45][0-9]{2}$/ {print $4, $1}' /tmp/access.log

echo -e "\\n8. Calculate total bytes transferred:"
echo "---------------------------------------"
awk '{sum += $10} END {print "Total bytes:", sum}' /tmp/access.log

# Create sample error log
cat > /tmp/error.log << 'EOF'
[Wed Jan 15 10:30:45 2024] [error] [client 192.168.1.1] File does not exist: /var/www/favicon.ico
[Wed Jan 15 10:31:22 2024] [error] [client 203.0.113.5] PHP Warning: Invalid argument supplied for foreach()
[Wed Jan 15 10:32:15 2024] [error] [client 192.168.1.1] File does not exist: /var/www/robots.txt
[Wed Jan 15 10:33:01 2024] [error] [client 192.168.1.1] PHP Fatal error: Call to undefined function mysql_connect()
[Wed Jan 15 10:34:18 2024] [error] [client 198.51.100.23] File does not exist: /var/www/favicon.ico
EOF

echo -e "\\n9. Analyze error log:"
echo "----------------------"
echo "Error types:"
grep -o '\\[error\\].*' /tmp/error.log | cut -d']' -f2- | sort | uniq -c

# Cleanup
rm -f /tmp/access.log /tmp/error.log`,k=`#!/bin/bash
# Error analysis techniques

echo "Advanced Error Analysis"
echo "======================="

# Create comprehensive error log
cat > /tmp/app_errors.log << 'EOF'
2024-01-15 10:30:45 ERROR [Database] Connection failed: timeout after 30s
2024-01-15 10:31:22 WARN  [Cache] Memory usage at 85%
2024-01-15 10:32:15 ERROR [API] Invalid response from payment gateway
2024-01-15 10:33:01 INFO  [System] Backup completed successfully
2024-01-15 10:34:18 ERROR [Database] Deadlock detected on table 'orders'
2024-01-15 10:35:42 WARN  [Network] High latency detected: 450ms
2024-01-15 10:36:09 ERROR [API] Authentication failed for user: admin
2024-01-15 10:37:33 ERROR [Database] Connection failed: timeout after 30s
2024-01-15 10:38:56 INFO  [System] Scheduled maintenance started
2024-01-15 10:39:12 ERROR [API] Rate limit exceeded for IP: 203.0.113.5
2024-01-15 10:40:45 ERROR [Database] Connection failed: timeout after 30s
2024-01-15 10:41:22 WARN  [Disk] Storage at 92% capacity
2024-01-15 10:42:15 ERROR [API] Invalid response from payment gateway
EOF

echo "1. Error frequency by type:"
echo "---------------------------"
grep -i "error" /tmp/app_errors.log | awk '{print $4}' | sort | uniq -c | sort -rn

echo -e "\\n2. Error timeline (last 10 errors):"
echo "-------------------------------------"
grep -i "error" /tmp/app_errors.log | tail -10

echo -e "\\n3. Most common error messages:"
echo "--------------------------------"
grep -i "error" /tmp/app_errors.log | cut -d']' -f2- | sort | uniq -c | sort -rn

echo -e "\\n4. Errors by hour:"
echo "-------------------"
grep -i "error" /tmp/app_errors.log | awk '{print $2}' | cut -d: -f1 | sort | uniq -c

echo -e "\\n5. Find recurring errors (same error > 2 times):"
echo "--------------------------------------------------"
grep -i "error" /tmp/app_errors.log | cut -d']' -f2- | sort | uniq -c | awk '$1 > 2'

echo -e "\\n6. Extract error details with context:"
echo "----------------------------------------"
grep -B1 -A1 "timeout" /tmp/app_errors.log

echo -e "\\n7. Calculate error rate over time:"
echo "------------------------------------"
total_lines=$(wc -l < /tmp/app_errors.log)
error_count=$(grep -c -i "error" /tmp/app_errors.log)
warn_count=$(grep -c -i "warn" /tmp/app_errors.log)
echo "Total log entries: $total_lines"
echo "Errors: $error_count"
echo "Warnings: $warn_count"
echo "Error rate: $(( (error_count * 100) / total_lines ))%"

# Create authentication error log
cat > /tmp/auth_errors.log << 'EOF'
2024-01-15 10:30:45 Failed login for user: admin from IP: 192.168.1.1
2024-01-15 10:31:22 Failed login for user: admin from IP: 192.168.1.1
2024-01-15 10:32:15 Failed login for user: admin from IP: 192.168.1.1
2024-01-15 10:33:01 Failed login for user: admin from IP: 203.0.113.5
2024-01-15 10:34:18 Successful login for user: tuhina from IP: 192.168.1.105
2024-01-15 10:35:42 Failed login for user: root from IP: 192.168.1.1
2024-01-15 10:36:09 Account locked: admin from IP: 192.168.1.1
2024-01-15 10:37:33 Failed login for user: admin from IP: 203.0.113.5
EOF

echo -e "\\n8. Security analysis - Failed login attempts:"
echo "----------------------------------------------"
echo "Top IPs with failed logins:"
grep "Failed login" /tmp/auth_errors.log | awk '{print $NF}' | sort | uniq -c | sort -rn
echo -e "\\nTop usernames with failed logins:"
grep "Failed login" /tmp/auth_errors.log | awk -F"user: " '{print $2}' | awk '{print $1}' | sort | uniq -c | sort -rn

# Cleanup
rm -f /tmp/app_errors.log /tmp/auth_errors.log`,w=`#!/bin/bash
# Performance analysis script

echo "Performance Analysis from Logs"
echo "=============================="

# Create performance log with response times
cat > /tmp/performance.log << 'EOF'
192.168.1.1 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234 0.045
203.0.113.5 - - [15/Jan/2024:10:31:22 +0530] "GET /api/users HTTP/1.1" 200 5678 1.234
192.168.1.1 - - [15/Jan/2024:10:32:15 +0530] "POST /login HTTP/1.1" 302 2345 0.125
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /products.html HTTP/1.1" 200 4567 0.089
192.168.1.1 - - [15/Jan/2024:10:34:18 +0530] "GET /admin/dashboard HTTP/1.1" 200 3456 2.567
203.0.113.5 - - [15/Jan/2024:10:35:42 +0530] "GET /index.html HTTP/1.1" 200 1234 0.042
192.168.1.1 - - [15/Jan/2024:10:36:09 +0530] "GET /api/products HTTP/1.1" 200 34567 1.890
203.0.113.5 - - [15/Jan/2024:10:37:33 +0530] "GET /contact.html HTTP/1.1" 200 3456 0.067
192.168.1.1 - - [15/Jan/2024:10:38:56 +0530] "POST /api/order HTTP/1.1" 200 5678 3.456
198.51.100.23 - - [15/Jan/2024:10:39:12 +0530] "GET /products.html HTTP/1.1" 200 4567 0.091
EOF

echo "1. Response time statistics (last field):"
echo "----------------------------------------"
awk '{print $NF}' /tmp/performance.log | sort -n | awk '
    NR == 1 {min = $1}
    {sum += $1; sumsq += $1*$1}
    NR == 1 || $1 < min {min = $1}
    NR == 1 || $1 > max {max = $1}
    END {
        print "Min:", min "s";
        print "Max:", max "s";
        print "Avg:", sum/NR "s";
        print "Std Dev:", sqrt(sumsq/NR - (sum/NR)**2) "s"
    }
'

echo -e "\\n2. Slowest endpoints (> 1 second):"
echo "-----------------------------------"
awk '$NF > 1 {print $7, $NF "s"}' /tmp/performance.log | sort -k2 -nr

echo -e "\\n3. Average response time by endpoint:"
echo "---------------------------------------"
awk '{endpoint=$7; time=$NF; count[endpoint]++; sum[endpoint]+=time} 
     END {for (e in sum) print e, sum[e]/count[e] "s"}' /tmp/performance.log | sort -k2 -nr

echo -e "\\n4. Requests per minute:"
echo "-------------------------"
awk '{print $4}' /tmp/performance.log | cut -d: -f1,2 | sort | uniq -c

echo -e "\\n5. Throughput analysis:"
echo "-------------------------"
echo "Total requests:" $(wc -l < /tmp/performance.log)
echo "Total response time:" $(awk '{sum+=$NF} END {print sum "s"}' /tmp/performance.log)
echo "Requests per second:" $(awk 'END {print NR/600}' /tmp/performance.log)

echo -e "\\n6. Performance by HTTP method:"
echo "--------------------------------"
awk '{method=$6; gsub(/"/, "", method); time=$NF; count[method]++; sum[method]+=time} 
     END {for (m in sum) print m, sum[m]/count[m] "s", "(" count[m] " requests)"}' /tmp/performance.log

# Create database query log
cat > /tmp/db_performance.log << 'EOF'
2024-01-15 10:30:45 SELECT * FROM users WHERE id=1 - 0.045s
2024-01-15 10:31:22 SELECT * FROM orders WHERE user_id=42 - 1.234s
2024-01-15 10:32:15 UPDATE users SET last_login=NOW() WHERE id=1 - 0.125s
2024-01-15 10:33:01 SELECT * FROM products WHERE category='electronics' - 2.567s
2024-01-15 10:34:18 SELECT COUNT(*) FROM orders WHERE status='pending' - 0.089s
2024-01-15 10:35:42 INSERT INTO logs (message) VALUES ('test') - 0.042s
2024-01-15 10:36:09 SELECT * FROM products JOIN categories ON products.category_id=categories.id - 3.456s
EOF

echo -e "\\n7. Database query analysis:"
echo "----------------------------"
echo "Slow queries (> 1s):"
grep -E '[0-9]+\\.[0-9]+s$' /tmp/db_performance.log | awk '{if ($NF+0 > 1) print $0}'
echo -e "\\nQuery types:"
awk '{print $4}' /tmp/db_performance.log | sort | uniq -c | sort -rn

# Cleanup
rm -f /tmp/performance.log /tmp/db_performance.log`,T=`#!/bin/bash
# Security analysis script

echo "Security Analysis from Logs"
echo "==========================="

# Create web server log with suspicious activity
cat > /tmp/security.log << 'EOF'
192.168.1.1 - - [15/Jan/2024:10:30:45 +0530] "GET /index.html HTTP/1.1" 200 1234
203.0.113.5 - - [15/Jan/2024:10:31:22 +0530] "GET /admin HTTP/1.1" 403 234
192.168.1.1 - - [15/Jan/2024:10:32:15 +0530] "GET /wp-login.php HTTP/1.1" 404 345
198.51.100.23 - - [15/Jan/2024:10:33:01 +0530] "GET /../../../etc/passwd HTTP/1.1" 400 456
192.168.1.1 - - [15/Jan/2024:10:34:18 +0530] "GET /index.html?param=<script>alert(1)<\/script> HTTP/1.1" 200 1234
203.0.113.5 - - [15/Jan/2024:10:35:42 +0530] "POST /login HTTP/1.1" 401 234
192.168.1.1 - - [15/Jan/2024:10:36:09 +0530] "GET /api/users?admin=1' OR '1'='1 HTTP/1.1" 500 678
203.0.113.5 - - [15/Jan/2024:10:37:33 +0530] "GET /cgi-bin/test.cgi HTTP/1.1" 404 345
192.168.1.1 - - [15/Jan/2024:10:38:56 +0530] "GET /backup.zip HTTP/1.1" 403 456
198.51.100.23 - - [15/Jan/2024:10:39:12 +0530] "GET /phpmyadmin HTTP/1.1" 404 567
192.168.1.105 - - [15/Jan/2024:10:40:45 +0530] "GET /index.html HTTP/1.1" 200 1234
192.168.1.1 - - [15/Jan/2024:10:41:22 +0530] "GET /test_diagnostics.html?action=list HTTP/1.1" 404 345
EOF

echo "1. Suspicious requests (common attack patterns):"
echo "----------------------------------------------"
echo "Directory traversal attempts:"
grep -E "\\.\\./|\\.\\.\\\\\\\\" /tmp/security.log
echo -e "\\nSQL injection patterns:"
grep -i -E "union.*select|select.*from|' OR '1'='1" /tmp/security.log
echo -e "\\nXSS attempts:"
grep -i "<script>" /tmp/security.log
echo -e "\\nSensitive file access:"
grep -i -E "(passwd|config|backup|\\.zip|\\.sql)" /tmp/security.log
echo -e "\\nAdmin/login page probes:"
grep -i -E "(admin|login|wp-login|phpmyadmin)" /tmp/security.log

echo -e "\\n2. Failed authentication attempts:"
echo "------------------------------------"
grep " 401 \\| 403 " /tmp/security.log | awk '{print $1, $7}' | sort | uniq -c | sort -rn

echo -e "\\n3. Most active suspicious IPs:"
echo "--------------------------------"
awk '$9 ~ /^[45][0-9]{2}$/ {print $1}' /tmp/security.log | sort | uniq -c | sort -rn | head -5

echo -e "\\n4. Request patterns by hour:"
echo "------------------------------"
awk '{print $4}' /tmp/security.log | cut -d: -f1,2 | sort | uniq -c

echo -e "\\n5. Blocked requests analysis:"
echo "-------------------------------"
echo "Total requests:" $(wc -l < /tmp/security.log)
blocked=$(grep -c " 403 \\| 400 \\| 404 " /tmp/security.log)
echo "Blocked/suspicious requests: $blocked"
echo "Block rate: $(( (blocked * 100) / $(wc -l < /tmp/security.log) ))%"

# Create SSH authentication log
cat > /tmp/ssh_auth.log << 'EOF'
Jan 15 10:30:45 server sshd[1234]: Failed password for root from 192.168.1.1 port 22 ssh2
Jan 15 10:31:22 server sshd[1235]: Failed password for admin from 192.168.1.1 port 22 ssh2
Jan 15 10:32:15 server sshd[1236]: Failed password for root from 192.168.1.1 port 22 ssh2
Jan 15 10:33:01 server sshd[1237]: Accepted password for tuhina from 192.168.1.105 port 22 ssh2
Jan 15 10:34:18 server sshd[1238]: Failed password for root from 203.0.113.5 port 22 ssh2
Jan 15 10:35:42 server sshd[1239]: Failed password for ubuntu from 192.168.1.1 port 22 ssh2
Jan 15 10:36:09 server sshd[1240]: Failed password for root from 192.168.1.1 port 22 ssh2
Jan 15 10:37:33 server sshd[1241]: Failed password for admin from 203.0.113.5 port 22 ssh2
Jan 15 10:38:56 server sshd[1242]: PAM 5 more authentication failures; logname= uid=0 euid=0 tty=ssh ruser= rhost=192.168.1.1
Jan 15 10:39:12 server sshd[1243]: Failed password for root from 192.168.1.1 port 22 ssh2
EOF

echo -e "\\n6. SSH brute force analysis:"
echo "-----------------------------"
echo "Failed SSH attempts by IP:"
grep "Failed password" /tmp/ssh_auth.log | awk '{print $11}' | sort | uniq -c | sort -rn
echo -e "\\nFailed SSH attempts by username:"
grep "Failed password" /tmp/ssh_auth.log | awk -F"for " '{print $2}' | awk '{print $1}' | sort | uniq -c | sort -rn
echo -e "\\nIPs with > 3 failed attempts (potential brute force):"
grep "Failed password" /tmp/ssh_auth.log | awk '{print $11}' | sort | uniq -c | awk '$1 > 3'

# Cleanup
rm -f /tmp/security.log /tmp/ssh_auth.log`,E=`#!/bin/bash
# Production log analysis pipeline

echo "Production Log Analysis Pipeline"
echo "================================"

# Create realistic multi-source log data
cat > /tmp/production_access.log << 'EOF'
192.168.1.105 - tuhina [15/Jan/2024:10:30:45 +0530] "GET /dashboard HTTP/1.1" 200 5432 "-" "Mozilla/5.0" 0.045
203.0.113.42 - - [15/Jan/2024:10:31:22 +0530] "GET /api/users HTTP/1.1" 200 2345 "-" "python-requests/2.28" 1.234
192.168.1.105 - tuhina [15/Jan/2024:10:32:15 +0530] "POST /api/order HTTP/1.1" 201 3456 "-" "Mozilla/5.0" 0.567
198.51.100.23 - swadeep [15/Jan/2024:10:33:01 +0530] "GET /products HTTP/1.1" 200 4567 "-" "Mozilla/5.0" 0.089
192.168.1.220 - - [15/Jan/2024:10:34:18 +0530] "GET /admin HTTP/1.1" 403 234 "-" "curl/7.68" 0.023
203.0.113.42 - - [15/Jan/2024:10:35:42 +0530] "GET /api/products HTTP/1.1" 200 12345 "-" "python-requests/2.28" 0.456
192.168.1.105 - tuhina [15/Jan/2024:10:36:09 +0530] "GET /profile HTTP/1.1" 200 3456 "-" "Mozilla/5.0" 0.034
203.0.113.42 - - [15/Jan/2024:10:37:33 +0530] "POST /api/auth HTTP/1.1" 401 123 "-" "python-requests/2.28" 0.125
192.168.1.105 - tuhina [15/Jan/2024:10:38:56 +0530] "GET /logout HTTP/1.1" 302 234 "-" "Mozilla/5.0" 0.045
198.51.100.23 - swadeep [15/Jan/2024:10:39:12 +0530] "GET /cart HTTP/1.1" 200 3456 "-" "Mozilla/5.0" 0.067
192.168.1.220 - - [15/Jan/2024:10:40:45 +0530] "GET /wp-login.php HTTP/1.1" 404 456 "-" "curl/7.68" 0.032
192.168.1.105 - abhronila [15/Jan/2024:10:41:22 +0530] "GET /dashboard HTTP/1.1" 200 5432 "-" "Mozilla/5.0" 0.041
203.0.113.42 - - [15/Jan/2024:10:42:15 +0530] "GET /api/orders?limit=1000 HTTP/1.1" 200 23456 "-" "python-requests/2.28" 2.345
EOF

echo "PRODUCTION LOG ANALYSIS REPORT"
echo "=============================="
echo "Generated: $(date)"
echo "Log file: /tmp/production_access.log"
echo ""

# Complete analysis pipeline
{
    echo "1. EXECUTIVE SUMMARY"
    echo "-------------------"
    total_requests=$(wc -l < /tmp/production_access.log)
    successful_requests=$(awk '$9 == 200 || $9 == 201 {count++} END {print count}' /tmp/production_access.log)
    error_requests=$(awk '$9 ~ /^[45][0-9]{2}$/ {count++} END {print count}' /tmp/production_access.log)
    
    echo "Total requests: $total_requests"
    echo "Successful (2xx): $successful_requests"
    echo "Errors (4xx/5xx): $error_requests"
    echo "Success rate: $(( (successful_requests * 100) / total_requests ))%"
    echo "Error rate: $(( (error_requests * 100) / total_requests ))%"
    
    echo -e "\\n2. TRAFFIC ANALYSIS"
    echo "-------------------"
    echo "Requests per hour:"
    awk '{print $4}' /tmp/production_access.log | cut -d: -f1,2 | sort | uniq -c
    
    echo -e "\\nTop 5 IP addresses:"
    awk '{print $1}' /tmp/production_access.log | sort | uniq -c | sort -rn | head -5
    
    echo -e "\\nAuthenticated vs Anonymous:"
    awk '{if ($3 != "-") auth++; else anon++} END {print "Authenticated:", auth; print "Anonymous:", anon}' /tmp/production_access.log
    
    echo -e "\\n3. PERFORMANCE METRICS"
    echo "----------------------"
    echo "Response time statistics (seconds):"
    awk '{print $NF}' /tmp/production_access.log | sort -n | awk '
        NR == 1 {min = $1}
        {sum += $1; sumsq += $1*$1}
        NR == 1 || $1 < min {min = $1}
        NR == 1 || $1 > max {max = $1}
        END {
            print "  Min:", sprintf("%.3f", min);
            print "  Max:", sprintf("%.3f", max);
            print "  Avg:", sprintf("%.3f", sum/NR);
            print "  95th percentile:", sprintf("%.3f", int(NR*0.95) == NR*0.95 ? a[int(NR*0.95)] : a[int(NR*0.95)+1])
        }' a="$(awk '{print $NF}' /tmp/production_access.log | sort -n)"
    
    echo -e "\\nSlow endpoints (> 1s):"
    awk '$NF > 1 {print $7, sprintf("%.3fs", $NF)}' /tmp/production_access.log | sort -k2 -nr
    
    echo -e "\\n4. ERROR ANALYSIS"
    echo "-----------------"
    echo "HTTP status code distribution:"
    awk '{print $9}' /tmp/production_access.log | sort | uniq -c | sort -rn
    
    echo -e "\\nError details (4xx/5xx):"
    awk '$9 ~ /^[45][0-9]{2}$/ {print $1, $7, $9, $NF "s"}' /tmp/production_access.log
    
    echo -e "\\n5. SECURITY MONITORING"
    echo "----------------------"
    echo "Suspicious activity detected:"
    grep -i -E "(admin|login\\\\.php|wp-|cgi-bin|\\.\\\\./)" /tmp/production_access.log | \\
        awk '{print "  [" $4 "] " $1 " -> " $7 " (" $9 ")"}'
    
    echo -e "\\nFailed authentication attempts:"
    awk '$9 == 401 {print $1, $7}' /tmp/production_access.log | sort | uniq -c | sort -rn
    
    echo -e "\\n6. API USAGE"
    echo "------------"
    echo "API requests vs Web requests:"
    awk '{if ($7 ~ /^\\/api\\//) api++; else web++} END {print "API:", api; print "Web:", web}' /tmp/production_access.log
    
    echo -e "\\nTop API endpoints:"
    awk '$7 ~ /^\\/api\\// {print $7}' /tmp/production_access.log | sort | uniq -c | sort -rn
    
    echo -e "\\n7. USER ACTIVITY"
    echo "---------------"
    echo "Active users (by username):"
    awk '$3 != "-" {print $3}' /tmp/production_access.log | sort | uniq -c | sort -rn
    
    echo -e "\\nUser session analysis:"
    awk '$3 != "-" {user=$3; ip=$1; count[user]++; ips[user]=ip} 
         END {for (u in count) print u " (" ips[u] "): " count[u] " requests"}' /tmp/production_access.log | sort -k3 -nr
    
    echo -e "\\n8. DATA TRANSFER"
    echo "---------------"
    total_bytes=$(awk '{sum += $(NF-1)} END {print sum}' /tmp/production_access.log)
    avg_bytes=$(awk '{sum += $(NF-1)} END {print sum/NR}' /tmp/production_access.log)
    echo "Total bytes transferred: $total_bytes"
    echo "Average response size: $(printf "%.0f" $avg_bytes) bytes"
    
    echo -e "\\nLargest responses:"
    awk '{print $7, $(NF-1) " bytes"}' /tmp/production_access.log | sort -k2 -nr | head -5
    
    echo -e "\\n--- END OF REPORT ---"
    
} | tee /tmp/log_analysis_report.txt

echo -e "\\nReport saved to: /tmp/log_analysis_report.txt"
echo "Top 10 lines of report:"
head -10 /tmp/log_analysis_report.txt

# Create monitoring script
cat > /tmp/monitor_logs.sh << 'EOF'
#!/bin/bash
# Real-time log monitoring script

LOG_FILE="/tmp/production_access.log"
ALERT_FILE="/tmp/security_alerts.txt"
ERROR_THRESHOLD=5  # Alert if more than 5 errors in 1 minute
SLOW_THRESHOLD=2   # Alert if response time > 2 seconds

echo "Starting real-time log monitoring..."
echo "Monitoring: $LOG_FILE"
echo "Alert file: $ALERT_FILE"
echo ""

tail -f "$LOG_FILE" | while read line; do
    timestamp=$(echo "$line" | awk '{print $4}' | tr -d '[]')
    ip=$(echo "$line" | awk '{print $1}')
    status=$(echo "$line" | awk '{print $9}')
    response_time=$(echo "$line" | awk '{print $NF}')
    endpoint=$(echo "$line" | awk '{print $7}')
    
    # Check for errors
    if [[ "$status" =~ ^[45][0-9]{2}$ ]]; then
        echo "[$(date)] ERROR: $ip -> $endpoint ($status)" | tee -a "$ALERT_FILE"
    fi
    
    # Check for slow responses
    if (( $(echo "$response_time > $SLOW_THRESHOLD" | bc -l) )); then
        echo "[$(date)] SLOW: $endpoint took \${response_time}s" | tee -a "$ALERT_FILE"
    fi
    
    # Check for suspicious patterns
    if [[ "$endpoint" =~ (admin|login\\\\.php|wp-|\\\\.\\\\./) ]]; then
        echo "[$(date)] SUSPICIOUS: $ip accessed $endpoint" | tee -a "$ALERT_FILE"
    fi
done
EOF

chmod +x /tmp/monitor_logs.sh

echo -e "\\nReal-time monitoring script created: /tmp/monitor_logs.sh"
echo "To use: ./tmp/monitor_logs.sh"

# Cleanup
rm -f /tmp/production_access.log`,C=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-violet-900/20 to-fuchsia-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent",children:"Topic 18: Log File Analysis Using grep and awk"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Professional System Monitoring and Debugging Techniques"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-violet-300 mb-2",children:"Real-World Application"}),e.jsx("p",{className:"text-sm",children:"System monitoring, debugging, security auditing"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-fuchsia-300 mb-2",children:"Key Tools"}),e.jsx("p",{className:"text-sm",children:"grep for filtering, awk for processing"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray700",children:[e.jsx("h3",{className:"font-semibold text-purple-300 mb-2",children:"Production Value"}),e.jsx("p",{className:"text-sm",children:"Proactive monitoring, incident response, performance tuning"})]})]})]})]}),e.jsx("style",{children:`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes staggerItem {
                    0% { opacity: 0; transform: translateX(-10px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                @keyframes pulseLog {
                    0%, 100% { opacity: 0.7; }
                    50% { opacity: 1; }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-violet-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"The Art of Log Analysis"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Log files are the ",e.jsx("span",{className:"text-violet-300",children:"black boxes"})," of computing systems. They record everything that happens, from routine operations to critical errors. Mastering log analysis with ",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"grep"})," and",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"awk"})," turns you from a passive observer into an active ",e.jsx("span",{className:"text-fuchsia-300",children:"system detective"}),"."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-fuchsia-500",children:[e.jsx("h3",{className:"font-bold text-fuchsia-300 mb-3",children:"Why Log Analysis is Crucial"}),e.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:[{icon:"🔍",title:"Debugging",desc:"Find root causes of system failures"},{icon:"🛡️",title:"Security",desc:"Detect intrusion attempts and breaches"},{icon:"⚡",title:"Performance",desc:"Identify bottlenecks and optimize systems"},{icon:"📈",title:"Compliance",desc:"Meet audit and regulatory requirements"},{icon:"🚨",title:"Monitoring",desc:"Proactive alerting before issues escalate"},{icon:"📊",title:"Analytics",desc:"Understand user behavior and system usage"}].map((s,t)=>e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800/80 transition-colors duration-300 hover:scale-[1.02]",style:{animationDelay:`${t*.1}s`},children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"text-2xl",children:s.icon}),e.jsx("h4",{className:"font-bold text-violet-300",children:s.title})]}),e.jsx("p",{className:"text-sm text-gray-300",children:s.desc})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-fuchsia-500/50 hover:shadow-lg hover:shadow-fuchsia-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-fuchsia-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"Anatomy of a Log Entry"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"800",height:"320",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"logGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#8b5cf6",stopOpacity:1}}),e.jsx("stop",{offset:"25%",style:{stopColor:"#7c3aed",stopOpacity:1}}),e.jsx("stop",{offset:"50%",style:{stopColor:"#d946ef",stopOpacity:1}}),e.jsx("stop",{offset:"75%",style:{stopColor:"#ec4899",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#f43f5e",stopOpacity:1}})]}),e.jsx("marker",{id:"logArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#8b5cf6"})})]}),e.jsx("rect",{x:"50",y:"50",width:"700",height:"60",rx:"10",fill:"#1f2937",stroke:"#4b5563",strokeWidth:"2"}),e.jsx("text",{x:"400",y:"30",textAnchor:"middle",fill:"#fbbf24",fontSize:"16",fontWeight:"bold",children:"Apache Access Log Entry"}),e.jsxs("rect",{x:"60",y:"55",width:"140",height:"50",rx:"5",fill:"#5b21b6",stroke:"#7c3aed",strokeWidth:"2",className:"hover:stroke-violet-400 transition-colors duration-300",children:[e.jsx("title",{children:"Timestamp - When the event occurred"}),e.jsx("animate",{attributeName:"fill",values:"#5b21b6;#7c3aed;#5b21b6",dur:"3s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"130",y:"80",textAnchor:"middle",fill:"#c4b5fd",fontSize:"12",children:"[15/Jan/2024:10:30:45]"}),e.jsx("text",{x:"130",y:"95",textAnchor:"middle",fill:"#a78bfa",fontSize:"10",children:"Timestamp"}),e.jsxs("rect",{x:"210",y:"55",width:"100",height:"50",rx:"5",fill:"#7c2d12",stroke:"#ea580c",strokeWidth:"2",className:"hover:stroke-orange-400 transition-colors duration-300",children:[e.jsx("title",{children:"Client IP Address - Who made the request"}),e.jsx("animate",{attributeName:"fill",values:"#7c2d12;#ea580c;#7c2d12",dur:"3s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsx("text",{x:"260",y:"80",textAnchor:"middle",fill:"#fdba74",fontSize:"12",children:"192.168.1.1"}),e.jsx("text",{x:"260",y:"95",textAnchor:"middle",fill:"#fb923c",fontSize:"10",children:"IP Address"}),e.jsxs("rect",{x:"320",y:"55",width:"60",height:"50",rx:"5",fill:"#065f46",stroke:"#059669",strokeWidth:"2",className:"hover:stroke-emerald-400 transition-colors duration-300",children:[e.jsx("title",{children:"HTTP Method - What action was requested"}),e.jsx("animate",{attributeName:"fill",values:"#065f46;#059669;#065f46",dur:"3s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("text",{x:"350",y:"80",textAnchor:"middle",fill:"#6ee7b7",fontSize:"12",children:"GET"}),e.jsx("text",{x:"350",y:"95",textAnchor:"middle",fill:"#34d399",fontSize:"10",children:"Method"}),e.jsxs("rect",{x:"390",y:"55",width:"140",height:"50",rx:"5",fill:"#3730a3",stroke:"#4f46e5",strokeWidth:"2",className:"hover:stroke-indigo-400 transition-colors duration-300",children:[e.jsx("title",{children:"Requested URL - What resource was accessed"}),e.jsx("animate",{attributeName:"fill",values:"#3730a3;#4f46e5;#3730a3",dur:"3s",repeatCount:"indefinite",begin:"1.5s"})]}),e.jsx("text",{x:"460",y:"80",textAnchor:"middle",fill:"#a5b4fc",fontSize:"12",children:"/index.html"}),e.jsx("text",{x:"460",y:"95",textAnchor:"middle",fill:"#818cf8",fontSize:"10",children:"URL"}),e.jsxs("rect",{x:"540",y:"55",width:"60",height:"50",rx:"5",fill:"#7c2d12",stroke:"#dc2626",strokeWidth:"2",className:"hover:stroke-red-400 transition-colors duration-300",children:[e.jsx("title",{children:"HTTP Status Code - Result of the request"}),e.jsx("animate",{attributeName:"fill",values:"#7c2d12;#dc2626;#7c2d12",dur:"3s",repeatCount:"indefinite",begin:"2s"})]}),e.jsx("text",{x:"570",y:"80",textAnchor:"middle",fill:"#fca5a5",fontSize:"12",children:"200"}),e.jsx("text",{x:"570",y:"95",textAnchor:"middle",fill:"#f87171",fontSize:"10",children:"Status"}),e.jsxs("rect",{x:"610",y:"55",width:"80",height:"50",rx:"5",fill:"#4338ca",stroke:"#6366f1",strokeWidth:"2",className:"hover:stroke-blue-400 transition-colors duration-300",children:[e.jsx("title",{children:"Response Size - How much data was sent"}),e.jsx("animate",{attributeName:"fill",values:"#4338ca;#6366f1;#4338ca",dur:"3s",repeatCount:"indefinite",begin:"2.5s"})]}),e.jsx("text",{x:"650",y:"80",textAnchor:"middle",fill:"#93c5fd",fontSize:"12",children:"1234"}),e.jsx("text",{x:"650",y:"95",textAnchor:"middle",fill:"#60a5fa",fontSize:"10",children:"Bytes"}),e.jsxs("g",{transform:"translate(50, 150)",children:[e.jsx("text",{x:"350",y:"0",textAnchor:"middle",fill:"#fbbf24",fontSize:"16",fontWeight:"bold",children:"Log Analysis Pipeline"}),e.jsx("rect",{x:"50",y:"20",width:"120",height:"60",rx:"10",fill:"#5b21b6",stroke:"#8b5cf6",strokeWidth:"2",children:e.jsx("title",{children:"grep - Filter relevant log entries"})}),e.jsx("text",{x:"110",y:"45",textAnchor:"middle",fill:"#c4b5fd",fontSize:"14",fontWeight:"bold",children:"grep"}),e.jsx("text",{x:"110",y:"65",textAnchor:"middle",fill:"#ddd6fe",fontSize:"10",children:'"ERROR\\|WARN"'}),e.jsx("rect",{x:"200",y:"20",width:"120",height:"60",rx:"10",fill:"#7c3aed",stroke:"#a78bfa",strokeWidth:"2",children:e.jsx("title",{children:"awk - Extract and process fields"})}),e.jsx("text",{x:"260",y:"45",textAnchor:"middle",fill:"#ddd6fe",fontSize:"14",fontWeight:"bold",children:"awk"}),e.jsx("text",{x:"260",y:"65",textAnchor:"middle",fill:"#ede9fe",fontSize:"10",children:"'{print $1, $9}'"}),e.jsx("rect",{x:"350",y:"20",width:"120",height:"60",rx:"10",fill:"#d946ef",stroke:"#f0abfc",strokeWidth:"2",children:e.jsx("title",{children:"sort - Organize results"})}),e.jsx("text",{x:"410",y:"45",textAnchor:"middle",fill:"#fae8ff",fontSize:"14",fontWeight:"bold",children:"sort"}),e.jsx("text",{x:"410",y:"65",textAnchor:"middle",fill:"#fce7f3",fontSize:"10",children:"| uniq -c"}),e.jsx("rect",{x:"500",y:"20",width:"120",height:"60",rx:"10",fill:"#ec4899",stroke:"#f9a8d4",strokeWidth:"2",children:e.jsx("title",{children:"head - Limit output"})}),e.jsx("text",{x:"560",y:"45",textAnchor:"middle",fill:"#fce7f3",fontSize:"14",fontWeight:"bold",children:"head"}),e.jsx("text",{x:"560",y:"65",textAnchor:"middle",fill:"#fdf2f8",fontSize:"10",children:"-10"}),e.jsx("path",{d:"M180,50 L200,50",fill:"none",stroke:"#8b5cf6",strokeWidth:"2",markerEnd:"url(#logArrow)"}),e.jsx("path",{d:"M330,50 L350,50",fill:"none",stroke:"#a78bfa",strokeWidth:"2",markerEnd:"url(#logArrow)"}),e.jsx("path",{d:"M480,50 L500,50",fill:"none",stroke:"#f0abfc",strokeWidth:"2",markerEnd:"url(#logArrow)"})]}),e.jsxs("rect",{x:"60",y:"120",width:"20",height:"10",rx:"2",fill:"#8b5cf6",opacity:"0.7",children:[e.jsx("animate",{attributeName:"x",from:"60",to:"700",dur:"4s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"4s",repeatCount:"indefinite"})]})]})}),e.jsx("div",{className:"grid md:grid-cols-4 gap-4 mt-6",children:[{field:"Timestamp",color:"violet",desc:"When event occurred"},{field:"IP Address",color:"orange",desc:"Source of request"},{field:"Status Code",color:"red",desc:"Success/Error indicator"},{field:"Response Size",color:"blue",desc:"Data transferred"}].map((s,t)=>e.jsxs("div",{className:`p-4 bg-${s.color}-900/20 rounded-lg border border-${s.color}-700/50`,children:[e.jsx("h4",{className:`font-bold text-${s.color}-300 mb-2`,children:s.field}),e.jsx("p",{className:"text-sm",children:s.desc})]},t))})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Basic Log Analysis Techniques"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-violet-300",children:"Essential grep + awk Patterns"}),e.jsx("span",{className:"px-3 py-1 bg-violet-900/50 text-violet-300 rounded-full text-sm font-semibold",children:"Filter → Extract → Analyze"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," needs to monitor his web server in Naihati and quickly identify issues before they affect customers:"]}),e.jsx(n,{fileModule:v,title:"Basic Log Analysis Commands",highlightLines:[4,5,6,7,8,9,10,11]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-300 mb-2",children:"Common Log Patterns:"}),e.jsx("div",{className:"space-y-3",children:[{pattern:"ERROR.*",desc:"Find error messages"},{pattern:"\\[error\\]",desc:"Apache error logs"},{pattern:"status [45][0-9]{2}",desc:"HTTP 4xx/5xx errors"},{pattern:"Failed.*password",desc:"Failed login attempts"}].map((s,t)=>e.jsxs("div",{className:"p-3 bg-gray-900/50 rounded",children:[e.jsx("code",{className:"text-sm text-violet-300",children:s.pattern}),e.jsx("p",{className:"text-xs text-gray-400 mt-1",children:s.desc})]},t))})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Key awk Fields for Logs:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"$1"})," - IP address (Apache logs)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"$9"})," - HTTP status code"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"$7"})," - Requested URL"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"$4"})," - Timestamp (bracketed)"]})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Error Analysis and Debugging"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Systematic Error Investigation"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-6",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"The Debugging Mindset:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Abhronila"})," at Barrackpore College needs to debug application failures systematically:"]}),e.jsxs("ol",{className:"text-xs text-gray-400 mt-2 space-y-1 pl-5",children:[e.jsx("li",{children:"1. Identify error patterns"}),e.jsx("li",{children:"2. Find most frequent errors"}),e.jsx("li",{children:"3. Trace error sources"}),e.jsx("li",{children:"4. Monitor error trends over time"})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Error Severity Levels:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"ERROR"}),e.jsx("span",{children:"Critical failures requiring immediate attention"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-yellow-500 font-bold",children:"WARN"}),e.jsx("span",{children:"Potential issues that need monitoring"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 font-bold",children:"INFO"}),e.jsx("span",{children:"Normal operational messages"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-gray-500 font-bold",children:"DEBUG"}),e.jsx("span",{children:"Detailed information for troubleshooting"})]})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:k,title:"Error Analysis Techniques",highlightLines:[4,5,6,7,8,9,10]}),e.jsxs("div",{className:"mt-4 bg-purple-900/20 p-4 rounded-lg border border-purple-700/50",children:[e.jsx("h4",{className:"font-bold text-purple-300 mb-2",children:"Pro Tip:"}),e.jsxs("p",{className:"text-sm",children:["Use ",e.jsx("code",{children:"tail -f"})," to monitor logs in real-time:",e.jsx("code",{children:' tail -f error.log | grep --color=auto "ERROR"'})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Performance Analysis"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-300",children:"Identifying Performance Bottlenecks"}),e.jsx("span",{className:"px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-semibold",children:"Response Times, Throughput, Errors"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Tuhina"})," needs to optimize her school's web server in Shyamnagar by analyzing performance metrics:"]}),e.jsx(n,{fileModule:w,title:"Performance Analysis Script",highlightLines:[]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-teal-300 mb-2",children:"Response Time"}),e.jsx("p",{className:"text-sm",children:"Time between request and response"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"awk '{print $(NF-1)}' | sort -n"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-amber-300 mb-2",children:"Throughput"}),e.jsx("p",{className:"text-sm",children:"Requests per minute/second"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"cut -d: -f2 | uniq -c"})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-red-300 mb-2",children:"Error Rate"}),e.jsx("p",{className:"text-sm",children:"Percentage of failed requests"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:"awk '$9 ~ /^[45]/' | wc -l"})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Performance Metrics to Track:"}),e.jsx("p",{className:"text-sm",children:"• 95th percentile response time • Error rate by endpoint • Slowest endpoints • Traffic patterns by hour/day • Geographic distribution of errors"})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Security Monitoring and Intrusion Detection"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"Detecting Suspicious Activity"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"Security Auditing"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Debangshu"})," at Ichapur Systems needs to monitor for security breaches and suspicious patterns:"]}),e.jsx(n,{fileModule:T,title:"Security Analysis Script",highlightLines:[4,5,6,7,8,9,10,11]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Common Attack Patterns:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsxs("span",{children:["SQL injection attempts (",e.jsx("code",{children:"UNION SELECT"}),")"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsxs("span",{children:["Directory traversal (",e.jsx("code",{children:"../.."}),")"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsx("span",{children:"Brute force attacks (many 401/403 errors)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsxs("span",{children:["XSS attempts (",e.jsx("code",{children:"<script>"}),")"]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Security Monitoring:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Failed authentication attempts"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Access to sensitive files"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Unusual request patterns"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Geographic anomalies"})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Log Analysis Pitfalls"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Ignoring Time Zones"}),e.jsx("p",{className:"text-sm mb-2",children:"Logs from different servers in different time zones"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:"[15/Jan/2024:10:30:45 +0000]  # UTC [15/Jan/2024:16:00:45 +0530] # IST"}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:"Convert to UTC before analysis"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Missing Context"}),e.jsx("p",{className:"text-sm",children:"Analyzing errors without surrounding log entries"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'grep -A5 -B5 "ERROR" logfile  # Get context!'})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Assuming Log Format"}),e.jsx("p",{className:"text-sm mb-2",children:"Different applications use different log formats"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'# Apache: 192.168.1.1 - - [date] "GET" 200 # Nginx: 192.168.1.1 - - [date] "GET" 200 # Custom: [date] INFO [module] message'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Always:"}),e.jsx("code",{className:"text-xs",children:"head -20 logfile | cat -A"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Not Rotating Logs"}),e.jsx("p",{className:"text-sm",children:"Running out of disk space from unchecked log growth"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:"du -sh /var/log/*  # Monitor log sizes find /var/log -size +1G  # Find large logs"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Production Pipeline"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-violet-300",children:"Enterprise Log Analysis"}),e.jsx(n,{fileModule:E,title:"Production Log Analysis Pipeline",highlightLines:[4,5,6,7,8,9,10,11,12,13]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Best Practices:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Use log rotation to manage file sizes"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Standardize log formats across applications"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Include correlation IDs for tracing requests"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Monitor log analysis performance itself"})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Advanced Techniques:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"parallel"})," for multi-file analysis"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsx("span",{children:"Create daily/weekly automated reports"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsx("span",{children:"Set up real-time alerts for critical errors"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"logwatch"})," or ",e.jsx("code",{children:"logcheck"})," for automated monitoring"]})]})]})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 border border-violet-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-violet-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-violet-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-fuchsia-300",children:"Remember:"})," Log analysis is",e.jsx("span",{className:"text-yellow-300",children:" detective work"}),". You're looking for patterns, anomalies, and stories in the data. Start with the",e.jsx("span",{className:"text-teal-300",children:` "5 W's"`}),":"]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"The 5 W's of Log Analysis:"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-violet-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-violet-300",children:"W"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"WHAT happened?"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Error message, status code"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-fuchsia-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-fuchsia-300",children:"W"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"WHEN did it happen?"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Timestamp, frequency"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-purple-300",children:"W"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"WHERE did it happen?"}),e.jsx("p",{className:"text-sm text-gray-400",children:"IP address, endpoint"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-pink-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-pink-300",children:"W"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"WHO was involved?"}),e.jsx("p",{className:"text-sm text-gray-400",children:"User, service, process"})]})]}),e.jsxs("div",{className:"flex items-start gap-2 col-span-2",children:[e.jsx("div",{className:"w-6 h-6 bg-rose-900/50 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-rose-300",children:"W"})}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"WHY did it happen?"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Root cause analysis"})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in System Administration"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: Log Analysis, Security Monitoring, Performance Tuning"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Log Analysis Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-violet-300",children:"Basic Commands"}),e.jsx("div",{className:"space-y-3",children:["grep -i error logfile - Find errors (case-insensitive)","awk '{print $9}' - Extract HTTP status codes","tail -f logfile - Real-time monitoring","grep -c pattern - Count occurrences","awk '$9 ~ /^[45]/' - Find 4xx/5xx errors","sort | uniq -c - Count unique occurrences","cut -d' ' -f1 - Extract first field (IP)","grep -A5 -B5 pattern - Get context around matches"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-violet-900/50 rounded-full flex items-center justify-center group-hover:bg-violet-700 transition-colors duration-300",children:e.jsx("span",{className:"text-violet-300",children:t+1})}),e.jsx("code",{className:"text-sm",children:s})]},t))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-fuchsia-300",children:"Analysis Tasks"}),e.jsx("div",{className:"space-y-3",children:["Find most frequent errors","Identify top IP addresses","Calculate error rates over time","Monitor response times","Detect security threats","Track resource usage patterns","Create daily summary reports","Set up automated alerts"].map((s,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-fuchsia-900/50 rounded-full flex items-center justify-center group-hover:bg-fuchsia-700 transition-colors duration-300",children:e.jsx("span",{className:"text-fuchsia-300",children:t+1})}),e.jsx("span",{children:s})]},t))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-fuchsia-900/20 to-violet-900/20 border border-fuchsia-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-fuchsia-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"1s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-fuchsia-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:`"If Swadeep's web server suddenly shows a spike in 500 errors, what would be your step-by-step investigation process using grep and awk?"`})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"How would you differentiate between a DDoS attack and normal traffic surge by analyzing access logs?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"What patterns would you look for to detect a compromised user account from authentication logs?"'})})]}),e.jsx("div",{className:"mt-6 p-4 bg-violet-900/20 border border-violet-700/50 rounded-lg",children:e.jsxs("p",{className:"text-violet-200",children:[e.jsx("strong",{children:"Hint:"})," Start with broad patterns, then narrow down. First check error rates over time, then isolate specific time periods, then examine individual requests. Use ",e.jsx("code",{children:"grep -v"})," to exclude known-good traffic and focus on anomalies."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 18: Log File Analysis Using grep and awk"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Data Cleanup and Normalization Using sed"})]})})]}),W=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),S=`#!/bin/bash
# Basic Data Cleanup Example
# This script demonstrates common data cleanup operations using sed

echo "=== Example 1: Cleaning Student Data ==="
echo "Original data with inconsistencies:"
cat << 'EOF'
Name , Age , Grade ,City
John  DOE ,15,A, New York  
Jane Smith,16 ,B,Los Angeles
Bob  Johnson ,14 , A , Chicago
EOF

echo ""
echo "Step 1: Remove extra spaces around commas"
echo "sed 's/\\\\s*,\\\\s*/,/g' - removes spaces before/after commas"
echo "Result:"
sed 's/\\s*,\\s*/,/g' << 'EOF'
Name , Age , Grade ,City
John  DOE ,15,A, New York  
Jane Smith,16 ,B,Los Angeles
Bob  Johnson ,14 , A , Chicago
EOF

echo ""
echo "Step 2: Trim extra spaces between words"
echo "sed 's/\\\\s\\\\+/ /g' - reduces multiple spaces to single space"
echo "Result:"
sed -e 's/\\s*,\\s*/,/g' -e 's/\\s\\+/ /g' << 'EOF'
Name , Age , Grade ,City
John  DOE ,15,A, New York  
Jane Smith,16 ,B,Los Angeles
Bob  Johnson ,14 , A , Chicago
EOF

echo ""
echo "Step 3: Standardize column names to title case"
echo "sed 's/^[a-z]/\\U&/' - capitalizes first letter of each line"
echo "Final Clean Data:"
sed -e 's/\\s*,\\s*/,/g' -e 's/\\s\\+/ /g' -e 's/^[a-z]/\\U&/' << 'EOF'
Name , Age , Grade ,City
John  DOE ,15,A, New York  
Jane Smith,16 ,B,Los Angeles
Bob  Johnson ,14 , A , Chicago
EOF`,P=`#!/bin/bash
# Advanced Data Normalization Example
# Standardizing product data with mixed formats

echo "=== Example 2: Product Data Normalization ==="
echo "Original inconsistent product data:"
cat << 'EOF'
product: Laptop, price: $999.99, date: 04-12-2023
PRODUCT: MOUSE, PRICE: $49.50, DATE: 2023/12/04
Product: Keyboard, Price: $79, Date: Dec 4, 2023
EOF

echo ""
echo "Step 1: Normalize product name casing"
echo "sed 's/^[Pp]RODUCT:/Product:/' - standardizes 'product:' prefix"
sed 's/^[Pp]RODUCT:/Product:/' << 'EOF'
product: Laptop, price: $999.99, date: 04-12-2023
PRODUCT: MOUSE, PRICE: $49.50, DATE: 2023/12/04
Product: Keyboard, Price: $79, Date: Dec 4, 2023
EOF

echo ""
echo "Step 2: Remove currency symbols and standardize price format"
echo "sed 's/\\\\$//g' - removes dollar signs"
sed -e 's/^[Pp]RODUCT:/Product:/' -e 's/\\$//g' << 'EOF'
product: Laptop, price: $999.99, date: 04-12-2023
PRODUCT: MOUSE, PRICE: $49.50, DATE: 2023/12/04
Product: Keyboard, Price: $79, Date: Dec 4, 2023
EOF

echo ""
echo "Step 3: Standardize date format to YYYY-MM-DD"
echo "Multiple sed commands for different date formats"
cat > /tmp/normalize_dates.sed << 'EOF'
# Convert DD-MM-YYYY to YYYY-MM-DD
s/\\([0-9]\\{2\\}\\)-\\([0-9]\\{2\\}\\)-\\([0-9]\\{4\\}\\)/\\3-\\2-\\1/
# Convert YYYY/MM/DD to YYYY-MM-DD
s|\\([0-9]\\{4\\}\\)/\\([0-9]\\{2\\}\\)/\\([0-9]\\{2\\}\\)|\\1-\\2-\\3|
# Convert Month D, YYYY to YYYY-MM-DD (simplified)
s/Jan \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-01-\\1/
s/Feb \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-02-\\1/
s/Mar \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-03-\\1/
s/Apr \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-04-\\1/
s/May \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-05-\\1/
s/Jun \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-06-\\1/
s/Jul \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-07-\\1/
s/Aug \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-08-\\1/
s/Sep \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-09-\\1/
s/Oct \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-10-\\1/
s/Nov \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-11-\\1/
s/Dec \\([0-9]\\{1,2\\}\\), \\([0-9]\\{4\\}\\)/\\2-12-\\1/
EOF

echo ""
echo "Step 4: Complete normalization pipeline"
echo "Final normalized data:"
sed -e 's/^[Pp]RODUCT:/Product:/' \\
    -e 's/\\$//g' \\
    -e 's/price:/Price:/g' \\
    -e 's/date:/Date:/g' \\
    -e 's/PRICE:/Price:/g' \\
    -e 's/DATE:/Date:/g' \\
    -f /tmp/normalize_dates.sed << 'EOF'
product: Laptop, price: $999.99, date: 04-12-2023
PRODUCT: MOUSE, PRICE: $49.50, DATE: 2023/12/04
Product: Keyboard, Price: $79, Date: Dec 4, 2023
EOF`,R=`#!/bin/bash
# Multi-step Cleanup Pipeline Example
# Demonstrating complex data transformation pipeline

echo "=== Multi-step Cleanup Pipeline ==="
echo "Creating a complex cleanup script with multiple sed operations"

cat > cleanup_pipeline.sed << 'EOF'
# Cleanup Pipeline Script
# Step 1: Remove leading/trailing whitespace
s/^[[:space:]]*//
s/[[:space:]]*$//

# Step 2: Convert all text to lowercase first (for case normalization)
s/.*/\\L&/

# Step 3: Capitalize first letter of each word (for proper names)
s/\\b\\(.\\)/\\u\\1/g

# Step 4: Fix date formats (MM/DD/YYYY to YYYY-MM-DD)
s#\\([0-9]\\{1,2\\}\\)/\\([0-9]\\{1,2\\}\\)/\\([0-9]\\{4\\}\\)#\\3-\\1-\\2#
s#\\([0-9]\\{4\\}\\)-\\([0-9]\\{1\\}\\)-\\([0-9]\\{1,2\\}\\)#\\3-0\\2-0\\1#
s#\\([0-9]\\{4\\}\\)-\\([0-9]\\{2\\}\\)-\\([0-9]\\{1\\}\\)#\\3-0\\2-\\1#
s#\\([0-9]\\{4\\}\\)-\\([0-9]\\{1\\}\\)-\\([0-9]\\{2\\}\\)#\\3-0\\2-\\1#

# Step 5: Clean currency values (remove $ and add .00 if needed)
s/\\$\\([0-9]\\+\\.[0-9]\\{2\\}\\)/\\1/
s/\\$\\([0-9]\\+\\)/\\1.00/

# Step 6: Remove duplicate whitespace
s/[[:space:]]\\+/ /g

# Step 7: Normalize delimiters (ensure comma-space separation)
s/[[:space:]]*,[[:space:]]*/, /g

# Step 8: Remove empty lines
/^$/d
EOF

echo "Pipeline script created. Sample data processing:"
echo ""
echo "Original messy data:"
cat << 'EOF'
  john smith  , $100 , 1/5/2023  ,new york

JANE DOE,$150.50,2023-01-05,BOSTON  
  bob  jones,$75,2023-1-5,chicago
EOF

echo ""
echo "After applying cleanup pipeline:"
sed -f cleanup_pipeline.sed << 'EOF'
  john smith  , $100 , 1/5/2023  ,new york

JANE DOE,$150.50,2023-01-05,BOSTON  
  bob  jones,$75,2023-1-5,chicago
EOF`,L=`#!/bin/bash
# Pattern Validation Example
# Validating and cleaning data based on patterns

echo "=== Data Validation with sed ==="
echo "Validating email addresses, phone numbers, and dates"

cat > validate_data.sed << 'EOF'
# Validation and Cleanup Script
# Email validation and formatting
/^[^@]*@[^@]*\\.[^@]*$/ {
    s/[[:space:]]*//g
    s/\\(.*\\)/\\L\\1/
    s/$/ [VALID_EMAIL]/
}

# Phone number validation (10 digits, various formats)
/[0-9]\\{3\\}[-. ][0-9]\\{3\\}[-. ][0-9]\\{4\\}/ {
    s/[^0-9]//g
    s/\\([0-9]\\{3\\}\\)\\([0-9]\\{3\\}\\)\\([0-9]\\{4\\}\\)/(\\1) \\2-\\3 [VALID_PHONE]/
}

# Date validation and standardization
/[0-9]\\{1,2\\}[\\/.-][0-9]\\{1,2\\}[\\/.-][0-9]\\{4\\}/ {
    # Convert to YYYY-MM-DD
    s#\\([0-9]\\{1,2\\}\\)[\\/.-]\\([0-9]\\{1,2\\}\\)[\\/.-]\\([0-9]\\{4\\}\\)#\\3-\\1-\\2#
    s/$/ [VALID_DATE]/
}

# Mark invalid entries
/^[^@]*@[^@]*\\.[^@]*$/! {
    /@.*@/ s/$/ [INVALID_EMAIL]/
}

/[0-9]\\{3\\}[-. ][0-9]\\{3\\}[-. ][0-9]\\{4\\}/! {
    /[0-9]\\{10,\\}/ s/$/ [INVALID_PHONE_FORMAT]/
}
EOF

echo "Sample data for validation:"
cat << 'EOF'
john.doe@example.com
invalid.email@com
555-123-4567
1234567890
01/15/2023
15-01-2023
invalid-date-2023
jane.smith@company.co.in
(555) 987-6543
EOF

echo ""
echo "Validation results:"
sed -f validate_data.sed << 'EOF'
john.doe@example.com
invalid.email@com
555-123-4567
1234567890
01/15/2023
15-01-2023
invalid-date-2023
jane.smith@company.co.in
(555) 987-6543
EOF`,A=`#!/bin/bash
# Batch File Processing Example
# Processing multiple files with sed

echo "=== Batch Processing Multiple Files ==="
echo "Creating sample data files..."

# Create sample data files
mkdir -p /tmp/sed_demo

cat > /tmp/sed_demo/data1.txt << 'EOF'
Student,Score,Date
John,85,04-12-2023
Jane,92,2023/12/04
Bob,78,Dec 4, 2023
EOF

cat > /tmp/sed_demo/data2.txt << 'EOF'
Employee,Department,Salary
Alice,IT,$75000
Bob,HR,$65000
Charlie,Sales,$80000
EOF

cat > /tmp/sed_demo/data3.txt << 'EOF'
Product,Price,Stock
Laptop,$999,50
Mouse,$49,200
Keyboard,$79,150
EOF

echo "Original files created in /tmp/sed_demo/"
echo ""
echo "Processing all text files in batch:"

# Create cleanup script
cat > /tmp/cleanup_script.sed << 'EOF'
# Common cleanup operations
s/\\$//g
s/, /,/g
s/ ,/,/g
s/^[[:space:]]*//
s/[[:space:]]*$//
EOF

echo ""
echo "1. Clean all files (remove $ and fix commas):"
for file in /tmp/sed_demo/*.txt; do
    echo "Processing $(basename $file)..."
    sed -f /tmp/cleanup_script.sed "$file" | head -3
    echo "---"
done

echo ""
echo "2. Create backup and modify files in-place:"
echo "sed -i.bak -f /tmp/cleanup_script.sed /tmp/sed_demo/*.txt"
echo "(This would create backup files with .bak extension)"

echo ""
echo "3. Process and output to new directory:"
mkdir -p /tmp/sed_demo/cleaned
for file in /tmp/sed_demo/*.txt; do
    base=$(basename "$file" .txt)
    sed -f /tmp/cleanup_script.sed "$file" > "/tmp/sed_demo/cleaned/\${base}_cleaned.txt"
    echo "Created: \${base}_cleaned.txt"
done

echo ""
echo "4. Log all changes made:"
echo "Processing with logging..."
for file in /tmp/sed_demo/*.txt; do
    echo "=== Processing $(basename $file) ===" >> /tmp/sed_demo/processing.log
    sed -f /tmp/cleanup_script.sed "$file" | tee -a "/tmp/sed_demo/cleaned/$(basename $file)" >> /tmp/sed_demo/processing.log
    echo "---" >> /tmp/sed_demo/processing.log
done
echo "Log saved to /tmp/sed_demo/processing.log"`,O=()=>e.jsxs("div",{className:"dark min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-gray-100 p-4 md:p-8",children:[e.jsx("style",{children:`
                @keyframes fadeSlideUp {
                    0% {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes pulseSubtle {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.8;
                    }
                }
                
                @keyframes svgFlow {
                    0% {
                        stroke-dashoffset: 1000;
                    }
                    100% {
                        stroke-dashoffset: 0;
                    }
                }
                `}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.8s_ease-out] mb-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-3 h-8 bg-blue-500 rounded-full"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent",children:"Topic 19: Data Cleanup and Normalization Using sed"})]}),e.jsx("p",{className:"text-xl text-gray-300 leading-relaxed animate-[fadeSlideUp_1s_ease-out]",children:"Master the art of cleaning and standardizing data using sed's powerful text transformation capabilities"})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1s_ease-out] mb-12 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/10",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-4 text-blue-300 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Why Data Cleanup Matters"]}),e.jsx("p",{className:"text-gray-300 leading-relaxed mb-4",children:"In real-world data processing, raw data is often messy, inconsistent, and requires standardization before analysis. Swadeep from Barrackpore recently struggled with inconsistent student data where names, dates, and scores were formatted differently across files."}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-green-500/30 transition-all duration-300",children:[e.jsx("h3",{className:"font-semibold text-green-300 mb-2",children:"Common Data Issues"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Inconsistent date formats"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Mixed case entries"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Extra whitespace"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Inconsistent delimiters"]})]})]}),e.jsxs("div",{className:"bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-yellow-500/30 transition-all duration-300",children:[e.jsx("h3",{className:"font-semibold text-yellow-300 mb-2",children:"sed Solution Benefits"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Batch processing capabilities"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Consistent transformations"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Non-interactive automation"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Pattern-based cleanup"]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Understanding Data Cleanup Patterns"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-cyan-200",children:"What is Data Cleanup?"}),e.jsx("p",{className:"text-gray-300 leading-relaxed",children:'Data cleanup involves transforming raw, inconsistent data into a standardized format. When Abhronila from Shyamnagar collected survey data, she found entries like "12-04-2023", "April 12, 2023", and "2023/04/12" all referring to the same date.'})]}),e.jsxs("div",{className:"bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-purple-500/40 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-purple-200",children:"Normalization Goals"}),e.jsxs("ul",{className:"space-y-2 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-400 mt-1",children:"•"}),"Standardize date/time formats across dataset"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-400 mt-1",children:"•"}),"Convert text to consistent case (lower/upper)"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-400 mt-1",children:"•"}),"Remove unnecessary whitespace and characters"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-400 mt-1",children:"•"}),"Replace inconsistent delimiters with standard ones"]})]})]})]}),e.jsx("div",{className:"relative",children:e.jsxs("div",{className:"bg-gray-800/30 rounded-xl p-6 border border-gray-700 hover:border-blue-500/40 transition-all duration-300 h-full",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-blue-200",children:"Cleanup Process Flow"}),e.jsxs("svg",{viewBox:"0 0 400 300",className:"w-full h-64",children:[e.jsx("rect",{x:"20",y:"40",width:"80",height:"40",rx:"5",fill:"#4B5563",stroke:"#6B7280",strokeWidth:"2",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#4B5563;#6B7280;#4B5563",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"60",y:"65",textAnchor:"middle",fill:"#D1D5DB",fontSize:"12",children:"Raw Data"}),e.jsx("path",{d:"M110,60 L150,60",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"150,60 142,55 142,65",fill:"#9CA3AF"}),e.jsx("rect",{x:"160",y:"40",width:"80",height:"40",rx:"5",fill:"#1E40AF",stroke:"#3B82F6",strokeWidth:"2",className:"hover:fill-blue-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"opacity",values:"1;0.8;1",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"200",y:"65",textAnchor:"middle",fill:"#E5E7EB",fontSize:"12",children:"sed Processing"}),e.jsx("path",{d:"M250,60 L290,60",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("polygon",{points:"290,60 282,55 282,65",fill:"#9CA3AF"}),e.jsx("rect",{x:"300",y:"40",width:"80",height:"40",rx:"5",fill:"#065F46",stroke:"#10B981",strokeWidth:"2",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065F46;#10B981;#065F46",dur:"3s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("text",{x:"340",y:"65",textAnchor:"middle",fill:"#E5E7EB",fontSize:"12",children:"Clean Data"}),e.jsxs("g",{transform:"translate(0, 100)",children:[e.jsx("rect",{x:"20",y:"40",width:"360",height:"120",rx:"8",fill:"#1F2937",stroke:"#374151",strokeWidth:"1"}),e.jsx("text",{x:"40",y:"70",fill:"#9CA3AF",fontSize:"10",children:'Input: "John  DOE , NewYork  " (messy)'}),e.jsx("path",{d:"M40,80 L360,80",stroke:"#4B5563",strokeWidth:"1",strokeDasharray:"2,2"}),e.jsx("text",{x:"40",y:"110",fill:"#9CA3AF",fontSize:"10",children:"sed command: s/\\\\s\\\\+,/,/g; s/\\\\s\\\\+/ /g"}),e.jsx("path",{d:"M40,120 L360,120",stroke:"#4B5563",strokeWidth:"1",strokeDasharray:"2,2"}),e.jsx("text",{x:"40",y:"150",fill:"#10B981",fontSize:"10",children:'Output: "John DOE,NewYork" (clean)'})]})]}),e.jsx("p",{className:"text-sm text-gray-400 mt-4 text-center",children:"The flow shows how sed transforms inconsistent data into standardized format"})]})})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.4s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-emerald-300 border-b border-emerald-800 pb-2",children:"Practical sed Cleanup Examples"}),e.jsx("div",{className:"mb-8",children:e.jsxs("div",{className:"bg-gray-800/50 p-5 rounded-xl border border-gray-700 hover:border-emerald-500/40 transition-all duration-300 mb-6",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-emerald-200",children:"Example 1: Basic Data Cleanup"}),e.jsx("p",{className:"text-gray-300 mb-4",children:"When Debangshu was preparing student data from Ichapur schools, he encountered inconsistent spacing and formatting. Here's how to fix it:"}),e.jsx(n,{fileModule:S,title:"Basic Data Cleanup Script",highlightLines:[3,6,9,12]}),e.jsxs("div",{className:"mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-2",children:"Expected Output:"}),e.jsxs("pre",{className:"text-sm text-gray-300 font-mono",children:["Name,Age,Grade,City",`
`,"John Doe,15,A,New York",`
`,"Jane Smith,16,B,Los Angeles",`
`,"Bob Johnson,14,A,Chicago"]})]})]})}),e.jsx("div",{className:"mb-8",children:e.jsxs("div",{className:"bg-gray-800/50 p-5 rounded-xl border border-gray-700 hover:border-blue-500/40 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Example 2: Advanced Normalization"}),e.jsx("p",{className:"text-gray-300 mb-4",children:"Tuhina from Naihati needed to standardize product data with mixed case, inconsistent date formats, and varying units:"}),e.jsx(n,{fileModule:P,title:"Data Normalization Script",highlightLines:[4,8,12,16,20]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg border border-red-500/20",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-2",children:"Before Normalization:"}),e.jsxs("pre",{className:"text-xs text-gray-400",children:["product: Laptop, price: $999.99, date: 04-12-2023",`
`,"PRODUCT: MOUSE, PRICE: $49.50, DATE: 2023/12/04",`
`,"Product: Keyboard, Price: $79, Date: Dec 4, 2023"]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg border border-green-500/20",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-2",children:"After Normalization:"}),e.jsxs("pre",{className:"text-xs text-gray-300",children:["Product: Laptop, Price: 999.99, Date: 2023-12-04",`
`,"Product: Mouse, Price: 49.50, Date: 2023-12-04",`
`,"Product: Keyboard, Price: 79.00, Date: 2023-12-04"]})]})]})]})})]}),e.jsx("div",{className:"animate-[fadeSlideUp_1.6s_ease-out] mb-12",children:e.jsxs("div",{className:"bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-purple-300 border-b border-purple-800 pb-2",children:"Complex Cleanup Pipeline"}),e.jsx(n,{fileModule:R,title:"Multi-step Cleanup Pipeline",highlightLines:[2,4,6,8,10,12]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/40 rounded-xl",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-cyan-200",children:"Pipeline Breakdown"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-green-400 mb-1",children:"Step 1"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Trim extra spaces"})]}),e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-blue-400 mb-1",children:"Step 2"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Standardize case"})]}),e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-yellow-400 mb-1",children:"Step 3"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Fix date formats"})]}),e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-purple-400 mb-1",children:"Step 4"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Clean currency"})]}),e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-pink-400 mb-1",children:"Step 5"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Remove duplicates"})]}),e.jsxs("div",{className:"bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800/70 transition-all duration-300",children:[e.jsx("div",{className:"text-sm font-semibold text-red-400 mb-1",children:"Step 6"}),e.jsx("div",{className:"text-xs text-gray-300",children:"Final validation"})]})]})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.8s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-yellow-300 border-b border-yellow-800 pb-2",children:"Pattern Validation & Error Detection"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-yellow-500/40 transition-all duration-300",children:[e.jsx(n,{fileModule:L,title:"Data Validation Script",highlightLines:[3,6,9,12,15,18]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-yellow-200",children:"Validation Rules Applied"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500"}),e.jsx("span",{className:"text-gray-300",children:"Email format validation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-blue-500"}),e.jsx("span",{className:"text-gray-300",children:"Phone number pattern matching"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-purple-500"}),e.jsx("span",{className:"text-gray-300",children:"Date format standardization"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500"}),e.jsx("span",{className:"text-gray-300",children:"Marking invalid entries"})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Batch File Processing"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300",children:[e.jsx(n,{fileModule:A,title:"Batch Processing Multiple Files",highlightLines:[2,4,6,8,10]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-3",children:"File Processing Flow"}),e.jsxs("svg",{viewBox:"0 0 300 200",className:"w-full",children:[e.jsx("rect",{x:"20",y:"20",width:"60",height:"40",rx:"5",fill:"#4B5563",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("animate",{attributeName:"y",values:"20;25;20",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"50",y:"45",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"data1.txt"}),e.jsx("rect",{x:"20",y:"80",width:"60",height:"40",rx:"5",fill:"#4B5563",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("animate",{attributeName:"y",values:"80;85;80",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("text",{x:"50",y:"105",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"data2.txt"}),e.jsx("rect",{x:"20",y:"140",width:"60",height:"40",rx:"5",fill:"#4B5563",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("animate",{attributeName:"y",values:"140;145;140",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("text",{x:"50",y:"165",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"data3.txt"}),e.jsx("path",{d:"M90,40 L140,40 M90,100 L140,100 M90,160 L140,160",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"4,4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"3s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"150",y:"60",width:"80",height:"80",rx:"10",fill:"#1E40AF",className:"hover:fill-blue-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"opacity",values:"1;0.7;1",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"190",y:"105",textAnchor:"middle",fill:"#E5E7EB",fontSize:"12",children:"sed"}),e.jsx("path",{d:"M240,100 L290,100",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"4,4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"3s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("rect",{x:"300",y:"60",width:"80",height:"80",rx:"10",fill:"#065F46",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065F46;#10B981;#065F46",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"340",y:"105",textAnchor:"middle",fill:"#E5E7EB",fontSize:"12",children:"Clean Files"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gray-900/40 p-3 rounded-lg hover:bg-gray-900/60 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Wildcard Processing"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Process all .txt files in directory"})]}),e.jsxs("div",{className:"bg-gray-900/40 p-3 rounded-lg hover:bg-gray-900/60 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-1",children:"Backup Creation"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Automatic backup before modification"})]}),e.jsxs("div",{className:"bg-gray-900/40 p-3 rounded-lg hover:bg-gray-900/60 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-1",children:"Log Generation"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Track all changes made"})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-red-300 border-b border-red-800 pb-2",children:"Common Pitfalls & Solutions"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-5 rounded-xl border border-red-700/30 hover:border-red-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-red-200",children:"Beginner Mistakes"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg hover:bg-red-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"No Backup Copies"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Editing files without backup using -i flag"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Always use sed -i.bak or keep original copies"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg hover:bg-red-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Greedy Patterns"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Using .* without considering boundaries"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Use non-greedy patterns or specific character classes"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg hover:bg-red-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Case Sensitivity"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Forgetting to handle different text cases"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Use /I flag or convert to lowercase first"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-5 rounded-xl border border-yellow-700/30 hover:border-yellow-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-yellow-200",children:"Professional Tips"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg hover:bg-yellow-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Test First, Apply Later"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Always test sed commands without -i flag first"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: sed 's/pattern/replacement/' file | head -5"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg hover:bg-yellow-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Use Script Files"}),e.jsx("p",{className:"text-sm text-gray-300",children:"For complex transformations, use sed -f script.sed"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Maintain reusable sed script libraries"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg hover:bg-yellow-900/30 transition-all duration-300",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Log Changes"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Always log what changes were made and when"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Use tee to log while processing"})]})]})]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_2.4s_ease-out] mb-12",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-6 border border-cyan-700/50 hover:border-cyan-500/50 transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"bg-gradient-to-br from-blue-600 to-cyan-500 p-3 rounded-xl group-hover:scale-105 transition-transform duration-300",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z",opacity:"0.5"})]})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-cyan-300",children:"Teacher's Note"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-900/40 rounded-xl border border-gray-700",children:e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"Dear students, data cleanup is 80% of data analysis work. I've seen many students, including Swadeep and Tuhina, spend hours manually cleaning data when a few sed commands could do it in seconds. Remember: Always backup, test on sample data first, and document your transformation rules."})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-300",children:"Sukanta Hui"}),e.jsx("div",{className:"text-sm text-gray-400",children:"27 years experience"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-green-300",children:"Contact"}),e.jsx("div",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-purple-300",children:"Expertise"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Data Processing, Automation"})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-yellow-200",children:"Pro Tip for Exams"}),e.jsx("p",{className:"text-gray-300",children:"In practical exams, always show your work: 1) Original data sample, 2) Your sed command, 3) Output sample. This demonstrates understanding even if the result isn't perfect."})]})]})]})})}),e.jsx("div",{className:"animate-[fadeSlideUp_2.6s_ease-out]",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-green-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-green-300 border-b border-green-800 pb-2",children:"What to Remember"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-green-200",children:"Always Backup"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Use -i.bak or keep original copies before editing"})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-blue-200",children:"Test Incrementally"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Test each sed command separately before combining"})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-purple-200",children:"Order Matters"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Apply sed commands in logical sequence (clean → format → validate)"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"4"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-yellow-200",children:"Document Patterns"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Keep a cheat sheet of common sed patterns for data cleanup"})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"5"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-red-200",children:"Handle Edge Cases"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Consider empty lines, special characters, and unexpected formats"})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:"6"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-cyan-200",children:"Validate Results"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Always check output for consistency and completeness"})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Hint Section"}),e.jsx("p",{className:"text-gray-300 italic",children:"Think about: How would you handle data where some entries use tabs and others use spaces as delimiters? Observe carefully: What patterns emerge in messy data that can be exploited for cleanup? Try changing this: Instead of multiple sed commands, can you use a single command with multiple expressions?"})]})]})})]})]}),q=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));export{$ as T,D as a,M as b,W as c,q as d};
