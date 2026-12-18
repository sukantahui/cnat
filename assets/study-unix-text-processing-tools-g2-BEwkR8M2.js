import{b as c,j as e,a9 as i}from"./vendor-react-core-ChRuzK86.js";import{S as n}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const f=()=>{const[a,s]=c.useState(null),[t,o]=c.useState("NR"),[l,x]=c.useState(null),m=new Date().getFullYear()-1998;return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8 transition-colors duration-500",children:[e.jsx("style",{children:`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes variablePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.9;
          }
        }
        
        @keyframes recordHighlight {
          0% {
            stroke: #4b5563;
          }
          50% {
            stroke: #3b82f6;
          }
          100% {
            stroke: #4b5563;
          }
        }
        
        @keyframes fieldFlow {
          0% {
            transform: translateX(0);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateX(200px);
            opacity: 0;
          }
        }
        
        @keyframes separatorFlash {
          0%, 100% {
            fill: #4b5563;
          }
          50% {
            fill: #ef4444;
          }
        }
      `}),e.jsx("header",{className:"max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out] motion-safe:animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("span",{className:"inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-semibold mb-4",children:"Topic 11: awk Internals"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:e.jsx("span",{className:"bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400",children:"Built-in Variables in awk"})}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl",children:"Master NR, NF, FS, OFS, $0, $1... - The internal variables that give awk its power for data processing."})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto",children:[e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.1s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.1s_both]",children:e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500",a==="intro"?"shadow-2xl shadow-purple-500/20 dark:shadow-purple-500/10 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>s("intro"),onMouseLeave:()=>s(null),children:[e.jsxs("div",{className:"flex items-start gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-purple-600 dark:text-purple-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-2",children:"The Engine Room of awk"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 leading-relaxed",children:"Built-in variables are awk's internal state indicators. They track everything from current record number to field count, providing the context needed for intelligent data processing."})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400",children:"What They Are"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300 mb-3",children:"Predefined variables that awk automatically maintains during processing. They update in real-time as awk reads each record."}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-purple-500 rounded-full"}),"Automatically updated by awk"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-purple-500 rounded-full"}),"Provide processing context"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-purple-500 rounded-full"}),"Read-only (except FS, OFS, etc.)"]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-pink-600 dark:text-pink-400",children:"When to Use Them"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full mt-2"}),e.jsx("span",{children:"Need to know line/record number (NR)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full mt-2"}),e.jsx("span",{children:"Processing variable-length records (NF)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full mt-2"}),e.jsx("span",{children:"Customizing input/output formats (FS, OFS)"})]})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.2s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.2s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-center",children:"Interactive Variable Explorer"}),e.jsxs("div",{className:"grid lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold mb-6 text-blue-600 dark:text-blue-400",children:"Core Built-in Variables"}),e.jsx("div",{className:"grid grid-cols-2 gap-4",children:[{id:"NR",name:"NR",desc:"Number of Records",color:"bg-blue-500",hoverColor:"hover:bg-blue-600"},{id:"NF",name:"NF",desc:"Number of Fields",color:"bg-purple-500",hoverColor:"hover:bg-purple-600"},{id:"FS",name:"FS",desc:"Field Separator",color:"bg-green-500",hoverColor:"hover:bg-green-600"},{id:"OFS",name:"OFS",desc:"Output Field Separator",color:"bg-yellow-500",hoverColor:"hover:bg-yellow-600"},{id:"RS",name:"RS",desc:"Record Separator",color:"bg-pink-500",hoverColor:"hover:bg-pink-600"},{id:"ORS",name:"ORS",desc:"Output Record Separator",color:"bg-indigo-500",hoverColor:"hover:bg-indigo-600"},{id:"$0",name:"$0",desc:"Entire Record",color:"bg-red-500",hoverColor:"hover:bg-red-600"},{id:"$N",name:"$1...",desc:"Individual Fields",color:"bg-teal-500",hoverColor:"hover:bg-teal-600"}].map(r=>e.jsxs("button",{className:i("p-4 rounded-lg text-white transition-all duration-300 transform",r.color,r.hoverColor,t===r.id?"ring-4 ring-offset-2 ring-white/50 scale-105":"hover:scale-102"),onClick:()=>o(r.id),onMouseEnter:()=>o(r.id),children:[e.jsx("div",{className:"font-mono font-bold text-lg",children:r.name}),e.jsx("div",{className:"text-xs opacity-90 mt-1",children:r.desc})]},r.id))})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsxs("h3",{className:"text-xl font-bold mb-4",children:[e.jsx("span",{className:i(t==="NR"&&"text-blue-500",t==="NF"&&"text-purple-500",t==="FS"&&"text-green-500",t==="OFS"&&"text-yellow-500",t==="RS"&&"text-pink-500",t==="ORS"&&"text-indigo-500",t==="$0"&&"text-red-500",t==="$N"&&"text-teal-500"),children:t==="$N"?"$1, $2, $3...":t}),e.jsx("span",{className:"text-gray-600 dark:text-gray-300",children:" - Details"})]}),(()=>{const d={NR:{purpose:"Tracks the current record/line number being processed",default:"Starts at 1, increments for each record",example:`awk 'NR == 1 {print "Header:" $0}' file.txt`,usage:"Skip headers, process every nth line, track progress"},NF:{purpose:"Contains the number of fields in the current record",default:"Changes for each record based on field count",example:`awk '{print "Line", NR, "has", NF, "fields"}'`,usage:"Validate data, access last field ($NF), handle variable-length records"},FS:{purpose:"Defines the input field separator",default:'Whitespace (space, tab) or "[ \\t]+"',example:`awk -F, 'BEGIN{FS=","} {print $1}' file.csv`,usage:"Parse CSV, custom delimiters, multiple separators"},OFS:{purpose:"Defines the output field separator for print statements",default:"Single space",example:`awk 'BEGIN{OFS="|"} {print $1, $2, $3}'`,usage:"Create pipe-delimited output, custom formatting"},RS:{purpose:"Defines the input record separator",default:"Newline character (\\n)",example:`awk 'BEGIN{RS=""} {print "Record:" NR}' file.txt`,usage:"Process paragraphs, custom record boundaries"},ORS:{purpose:"Defines the output record separator",default:"Newline character (\\n)",example:`awk 'BEGIN{ORS="\\n\\n"} {print $0}'`,usage:"Double spacing, custom record endings"},$0:{purpose:"Contains the entire current input record",default:"The raw line as read from input",example:`awk '{print "Full record:", $0}'`,usage:"Process entire line, pattern matching, logging"},$N:{purpose:"Field variables: $1 (first field), $2 (second), etc.",default:"Empty string if field doesn't exist",example:`awk '{print "Name:", $1, "Age:", $2}'`,usage:"Column extraction, data transformation, calculations"}}[t];return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-600 dark:text-gray-300 mb-1",children:"Purpose:"}),e.jsx("p",{className:"text-sm",children:d.purpose})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-600 dark:text-gray-300 mb-1",children:"Default Value:"}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded",children:d.default})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-600 dark:text-gray-300 mb-1",children:"Example:"}),e.jsx("pre",{className:"text-sm bg-gray-900 text-gray-100 p-2 rounded overflow-x-auto",children:d.example})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-600 dark:text-gray-300 mb-1",children:"Common Usage:"}),e.jsx("p",{className:"text-sm",children:d.usage})]})]})})()]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold mb-6 text-center",children:"Visualizing awk Variables in Action"}),e.jsxs("div",{className:"relative h-[500px]",children:[e.jsx("svg",{width:"100%",height:"100%",viewBox:"0 0 400 500",className:"overflow-visible",children:e.jsxs("g",{transform:"translate(20, 20)",children:[e.jsx("text",{x:"0",y:"0",fill:"#9ca3af",fontSize:"12",fontWeight:"bold",children:"Input Data Stream:"}),e.jsx("g",{transform:"translate(0, 30)",children:[1,2,3,4].map(r=>e.jsxs("g",{transform:`translate(0, ${(r-1)*40})`,children:[e.jsx("rect",{x:"0",y:"0",width:"360",height:"30",rx:"4",fill:"#1f2937",className:"transition-all duration-300",onMouseEnter:()=>o("NR")}),e.jsxs("text",{x:"10",y:"20",fill:"white",fontSize:"12",dy:".3em",children:[r===1&&"Swadeep,85,92,78,Math",r===2&&"Tuhina,92,88,95,Science",r===3&&"Abhronila,78,85,90,History",r===4&&"Debangshu,65,72,68,English"]}),e.jsxs("g",{transform:"translate(340, 0)",onMouseEnter:()=>o("NR"),children:[e.jsx("rect",{x:"0",y:"0",width:"20",height:"30",fill:"#3b82f6",rx:"4"}),e.jsx("text",{x:"10",y:"15",textAnchor:"middle",fill:"white",fontSize:"10",dy:".3em",children:"NR"}),e.jsx("text",{x:"10",y:"25",textAnchor:"middle",fill:"white",fontSize:"8",dy:".3em",children:r})]}),t==="NR"&&r===2&&e.jsx("rect",{x:"-5",y:"-5",width:"370",height:"40",rx:"6",fill:"none",stroke:"#3b82f6",strokeWidth:"2",strokeDasharray:"5,5"})]},r))}),e.jsxs("g",{transform:"translate(0, 200)",onMouseEnter:()=>o("FS"),children:[e.jsx("text",{x:"0",y:"0",fill:"#9ca3af",fontSize:"12",fontWeight:"bold",children:"Field Separator (FS):"}),e.jsxs("g",{transform:"translate(0, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"360",height:"40",rx:"4",fill:"#374151"}),e.jsx("text",{x:"10",y:"20",fill:"white",fontSize:"12",dy:".3em",children:"Swadeep,85,92,78,Math"}),e.jsx("line",{x1:"70",y1:"5",x2:"70",y2:"35",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3,3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite",begin:"0s"})}),e.jsx("line",{x1:"100",y1:"5",x2:"100",y2:"35",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3,3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("line",{x1:"130",y1:"5",x2:"130",y2:"35",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3,3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("line",{x1:"160",y1:"5",x2:"160",y2:"35",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3,3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite",begin:"1.5s"})}),e.jsx("text",{x:"185",y:"20",fill:"#9ca3af",fontSize:"10",dy:".3em",children:'← FS = ","'})]})]}),e.jsxs("g",{transform:"translate(0, 280)",onMouseEnter:()=>o("$N"),children:[e.jsx("text",{x:"0",y:"0",fill:"#9ca3af",fontSize:"12",fontWeight:"bold",children:"Field Variables ($1, $2...):"}),e.jsxs("g",{transform:"translate(0, 20)",children:[["$1: Swadeep","$2: 85","$3: 92","$4: 78","$5: Math"].map((r,d)=>e.jsxs("g",{transform:`translate(${d*70}, 0)`,children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"30",rx:"4",fill:d===0&&t==="$N"?"#0d9488":"#4b5563",className:"transition-all duration-300"}),e.jsx("text",{x:"30",y:"15",textAnchor:"middle",fill:"white",fontSize:"10",dy:".3em",children:r.split(":")[0]}),e.jsx("text",{x:"30",y:"25",textAnchor:"middle",fill:"#d1d5db",fontSize:"8",dy:".3em",children:r.split(":")[1]})]},d)),e.jsxs("g",{transform:"translate(350, 0)",onMouseEnter:()=>o("NF"),children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"30",fill:"#8b5cf6",rx:"4"}),e.jsx("text",{x:"15",y:"10",textAnchor:"middle",fill:"white",fontSize:"10",dy:".3em",children:"NF"}),e.jsx("text",{x:"15",y:"22",textAnchor:"middle",fill:"white",fontSize:"10",dy:".3em",children:"5"})]})]})]}),e.jsxs("g",{transform:"translate(0, 340)",children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"40",rx:"8",fill:"#059669"}),e.jsx("text",{x:"40",y:"20",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"awk"}),e.jsx("path",{d:"M100,20 L140,20",stroke:"#10b981",strokeWidth:"3",fill:"none"}),e.jsx("polygon",{points:"140,20 130,15 130,25",fill:"#10b981"}),e.jsxs("g",{transform:"translate(150, 0)",onMouseEnter:()=>o("OFS"),children:[e.jsx("rect",{x:"0",y:"0",width:"230",height:"40",rx:"8",fill:"#7c3aed"}),e.jsx("text",{x:"115",y:"20",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"Swadeep | 85 | 92 | 78 | Math"}),e.jsx("text",{x:"115",y:"35",textAnchor:"middle",fill:"#ddd6fe",fontSize:"8",dy:".3em",children:'OFS = " | "'})]})]}),e.jsxs("g",{transform:"translate(0, 400)",onMouseEnter:()=>o("$0"),children:[e.jsx("text",{x:"0",y:"0",fill:"#9ca3af",fontSize:"12",fontWeight:"bold",children:"$0 (Entire Record):"}),e.jsxs("g",{transform:"translate(0, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"40",rx:"4",fill:"#dc2626"}),e.jsx("text",{x:"10",y:"20",fill:"white",fontSize:"12",dy:".3em",children:'"Swadeep,85,92,78,Math"'}),e.jsx("text",{x:"365",y:"20",textAnchor:"end",fill:"#fca5a5",fontSize:"10",dy:".3em",children:"$0"}),t==="$0"&&e.jsx("rect",{x:"-5",y:"-5",width:"390",height:"50",rx:"6",fill:"none",stroke:"#dc2626",strokeWidth:"2",strokeDasharray:"5,5"})]})]})]})}),e.jsx("div",{className:"text-center mt-4 text-sm text-gray-600 dark:text-gray-400",children:"Hover over different colored elements to explore each built-in variable"})]})]})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.3s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.3s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Practical Applications"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-500",l==="validation"?"shadow-xl shadow-blue-500/20 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>x("validation"),onMouseLeave:()=>x(null),children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:e.jsx("svg",{className:"w-6 h-6 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsx("h3",{className:"text-xl font-bold",children:"Data Validation at CNAT Centers"})]}),e.jsxs("p",{className:"mb-4 text-gray-600 dark:text-gray-300",children:["Validating student registration data from ",e.jsx("strong",{children:"CNAT Barrackpore"})," and ",e.jsx("strong",{children:"CNAT Naihati"}),"."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Using NF for Validation:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Check if each record has exactly 5 fields
awk -F',' '{
    if (NF != 5) {
        print "Error at line " NR ": Expected 5 fields, found " NF
        print "Record: " $0
    }
}' students.csv

# Process only valid records
awk -F',' 'NF == 5 {
    print "Processing: " $1 " from " $5
    # Normal processing here
}' students.csv`})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Using NR for Header/Footer:"}),e.jsx("pre",{className:"bg-blue-900/30 text-blue-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Skip header (first line)
awk -F',' 'NR > 1 {print $1, $2}'

# Process only first 10 records
awk 'NR <= 10 {print NR ": " $0}'

# Process every other record (odd lines)
awk 'NR % 2 == 1 {print "Odd line " NR ": " $1}'`})]})]})]}),e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-500",l==="formatting"?"shadow-xl shadow-green-500/20 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>x("formatting"),onMouseLeave:()=>x(null),children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"p-2 bg-green-100 dark:bg-green-900/30 rounded-lg",children:e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})})}),e.jsx("h3",{className:"text-xl font-bold",children:"Format Transformation"})]}),e.jsxs("p",{className:"mb-4 text-gray-600 dark:text-gray-300",children:["Converting between different data formats for ",e.jsx("strong",{children:"Swadeep"}),"'s and ",e.jsx("strong",{children:"Tuhina"}),"'s records."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Customizing FS and OFS:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# CSV to Pipe-delimited
awk 'BEGIN{FS=","; OFS="|"} {print $1, $2, $3, $4}'

# Space-delimited to CSV
awk 'BEGIN{OFS=","} {print $1, $2, $3, $4}'

# Multi-character separators
awk 'BEGIN{FS="[ :]+"; OFS="	"} {print $1, $2, $3}'`})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Using $NF for Last Field:"}),e.jsx("pre",{className:"bg-green-900/30 text-green-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Always get the last field (regardless of field count)
awk '{print "Last field: " $NF}'

# Get second last field
awk '{print "Second last: " $(NF-1)}'

# Remove last field
awk '{NF--; print $0}'  # CAUTION: modifies NF!

# Safe removal of last field
awk '{for(i=1; i<NF; i++) printf "%s ", $i; print ""}'`})]})]})]})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.4s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.4s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-red-500/10 to-orange-500/10 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-red-100 dark:bg-red-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-2xl font-bold",children:"Critical Mistakes with awk Variables"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Modifying NF Incorrectly"}),e.jsxs("p",{className:"text-sm",children:["Changing NF directly can truncate or extend $0 unexpectedly. At ",e.jsx("strong",{children:"CNAT Shyamnagar"}),", a student lost data by setting ",e.jsx("code",{children:"NF=3"})," on a 5-field record."]}),e.jsxs("pre",{className:"bg-red-900/30 text-red-100 p-2 rounded mt-2 text-xs",children:["# DANGEROUS: awk '{NF=3; print $0}'  # Truncates record!","# SAFER: awk '{print $1, $2, $3}'   # Explicit fields"]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Forgetting to Set FS/OFS in BEGIN"}),e.jsx("p",{className:"text-sm",children:"Setting FS/OFS in the main block affects only subsequent records. First record uses default separator."}),e.jsxs("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded mt-2 text-xs",children:[`# WRONG: awk '{FS=","; print $1}'  # First line uses space!`,`# CORRECT: awk 'BEGIN{FS=","} {print $1}'`]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"$0 vs Field Assignment Confusion"}),e.jsx("p",{className:"text-sm",children:`Assigning to a field ($1="new") updates $0, but assigning to $0 doesn't update fields. They get out of sync.`}),e.jsxs("pre",{className:"bg-red-900/30 text-red-100 p-2 rounded mt-2 text-xs",children:[`awk '{$1="NEW"; print $0}'   # $0 updated`,`awk '{$0="NEW"; print $1}'   # $1 is "NEW", but fields not parsed!`]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"NR in END Block Pitfall"}),e.jsx("p",{className:"text-sm",children:"In END block, NR has total records processed. Don't use it to reference specific records."}),e.jsxs("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded mt-2 text-xs",children:["# WRONG: END{print $NR}  # Tries to print field $[total]","# CORRECT: Store in array during processing"]})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.5s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.5s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Professional Best Practices"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-blue-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"Always Initialize in BEGIN"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"Set FS, OFS, RS, ORS in BEGIN block. This ensures they're applied to all records from the start."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-green-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"Use NF for Validation"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"Check NF early to handle malformed data. Use $NF to access last field when column count varies."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-purple-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"Leverage NR for Processing"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"Use NR to skip headers, process specific ranges, or track progress through large files."})]})]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-purple-600 dark:text-purple-400",children:"Professional Pattern: Robust awk Script"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm",children:`#!/usr/bin/awk -f
# Professional awk script template
BEGIN {
    # Always set separators in BEGIN
    FS = ","
    OFS = "|"
    
    # Initialize counters
    valid_count = 0
    error_count = 0
    
    # Print header
    print "Processing Report"
    print "================="
}

# Main processing with validation
{
    # Validate using NF
    if (NF != expected_fields) {
        printf "ERROR [Line %d]: Expected %d fields, got %d\\n", 
               NR, expected_fields, NF >> "/dev/stderr"
        error_count++
        next  # Skip to next record
    }
    
    # Process valid records
    # Use $NF for last field, $(NF-1) for second last, etc.
    grade = $(NF-1)
    name = $1
    
    # Track statistics
    if (grade >= 90) A_count++
    else if (grade >= 80) B_count++
    
    valid_count++
}

END {
    # Generate summary using NR (total records processed)
    print "================="
    printf "Total Records: %d\\n", NR
    printf "Valid Records: %d\\n", valid_count
    printf "Errors: %d\\n", error_count
    print "================="
}`})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.6s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.6s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-green-500/10 to-emerald-500/10 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6",children:"What Students Should Remember"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-green-600 dark:text-green-400",children:"✓ Essential Variables"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"1"}),e.jsxs("span",{children:[e.jsx("code",{children:"NR"}),": Current record number (line number)"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"2"}),e.jsxs("span",{children:[e.jsx("code",{children:"NF"}),": Number of fields in current record"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"3"}),e.jsxs("span",{children:[e.jsx("code",{children:"$0"}),": Entire input record"]})]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-emerald-600 dark:text-emerald-400",children:"✓ Critical Rules"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"4"}),e.jsxs("span",{children:["Set ",e.jsx("code",{children:"FS"}),", ",e.jsx("code",{children:"OFS"})," in ",e.jsx("code",{children:"BEGIN"})," block only"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"5"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"$NF"})," to access last field (safe for variable columns)"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"6"}),e.jsxs("span",{children:["Validate data with ",e.jsx("code",{children:"NF"})," before processing"]})]})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.7s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.7s_both]",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10",children:e.jsxs("div",{className:"flex flex-col md:flex-row md:items-start gap-6",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center",children:e.jsx("span",{className:"text-white text-2xl font-bold",children:"SH"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("svg",{className:"w-6 h-6 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),e.jsx("h2",{className:"text-2xl font-bold",children:"Teacher's Note"})]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("h3",{className:"font-bold text-lg mb-2",children:"Understanding awk's Internal State"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["When teaching awk at ",e.jsx("strong",{children:"CNAT Ichapur"}),", I compare built-in variables to a car's dashboard.",e.jsx("code",{children:"NR"})," is the odometer (total records), ",e.jsx("code",{children:"NF"})," is the gear indicator (current field count), and ",e.jsx("code",{children:"$0"}),"/",e.jsx("code",{children:"$1"})," are the steering wheel (controlling what you work with)."]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"Teaching Drill:"}),e.jsxs("p",{className:"text-sm",children:["Have students like ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"}),' process CNAT student data while printing NR and NF for each record. This helps them visualize how awk processes data and understand when each variable updates. Always emphasize: "Set FS in BEGIN, validate with NF, track with NR."']})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"sukantahui@codernaccotax.co.in"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:[m," years experience"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold mb-1",children:"Expertise:"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Programming Languages, RDBMS, Operating Systems, Web Development"})]})]})]})]})})})}),e.jsx("section",{children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.8s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.8s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-yellow-500/10 to-amber-500/10 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl p-8",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-yellow-600 dark:text-yellow-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h1m0 0h-1m1 0v4m0 0l2 2m-2-2l-2 2M9 7h6m4 0a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h2m4 0V5a1 1 0 00-1-1H8a1 1 0 00-1 1v2h6z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Think About This..."}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300",children:"Developing debugging intuition"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Observe Carefully:"}),e.jsxs("p",{className:"text-sm",children:["What happens to ",e.jsx("code",{children:"$0"})," when you assign a value to ",e.jsx("code",{children:"$1"}),"? Try it with ",e.jsx("strong",{children:"Tuhina"}),"'s student record. Now try the reverse."]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Try Changing This:"}),e.jsxs("p",{className:"text-sm",children:["Process a file with inconsistent field counts. How does ",e.jsx("code",{children:"NF"})," help you handle this? What happens if you try to access ",e.jsx("code",{children:"$10"})," when ",e.jsx("code",{children:"NF"})," is 5?"]})]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Consider This Scenario:"}),e.jsxs("p",{className:"text-sm mb-3",children:["At ",e.jsx("strong",{children:"CNAT Shyamnagar"}),", you're processing exam results where:"]}),e.jsxs("ul",{className:"text-sm space-y-1 mb-3",children:[e.jsx("li",{children:"• First line is a header (should be skipped)"}),e.jsx("li",{children:"• Some records have 5 fields (normal), some have 6 (with remarks)"}),e.jsx("li",{children:"• Last 2 lines are summary statistics (should be processed differently)"})]}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Challenge:"})," Design an awk script using NR and NF to handle all these cases correctly. How would you identify which lines are headers, which are data, and which are summaries?"]})]})]})]})})})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-16 pt-8 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"text-center text-gray-500 dark:text-gray-400 text-sm",children:[e.jsx("p",{children:"Topic 11: Built-in Variables in awk (NR, NF, FS, OFS, $0, $1...) • Next: Conditional Logic and Loops in awk"}),e.jsx("p",{className:"mt-2",children:"Interactive Learning System • Mastering awk Internals • Designed for CNAT Computer Centers"})]})})]})},V=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`# WRONG: Only print statement is conditional
if (condition)
    print "True"
    process_data()  # ALWAYS executes!

# CORRECT: Use braces
if (condition) {
    print "True"
    process_data()
}`,j=`if (condition) {
    # Code if true
    statement1;
    statement2;
} else if (another_condition) {
    # Alternative condition
    statement3;
} else {
    # Default case
    statement4;
}`,N=`# Compact if-else
result = (condition) ? value_if_true : value_if_false;

# Example: Grade classification
grade = ($3 >= 90) ? "A" : 
        ($3 >= 80) ? "B" : 
        ($3 >= 70) ? "C" : "D";`,y=`# Multi-way branching
switch (expression) {
    case value1:
        # Code for value1
        break;
    case value2:
    case value3:
        # Code for value2 or value3
        break;
    default:
        # Default code
}

# Example: Department codes
switch ($5) {
    case "CS":
        dept = "Computer Science";
        break;
    case "MA":
        dept = "Mathematics";
        break;
    case "PH":
        dept = "Physics";
        break;
    default:
        dept = "General";
}`,v=`awk -F',' '{
    # Calculate average of 5 subjects
    total = $2 + $3 + $4 + $5 + $6
    avg = total / 5
    
    # Multi-level grade classification
    if (avg >= 90) {
        grade = "A+"
        category = "Excellent"
    } else if (avg >= 80) {
        grade = "A"
        category = "Very Good"
    } else if (avg >= 70) {
        grade = "B+"
        category = "Good"
    } else if (avg >= 60) {
        grade = "B"
        category = "Above Average"
    } else if (avg >= 50) {
        grade = "C"
        category = "Average"
    } else if (avg >= 40) {
        grade = "D"
        category = "Below Average"
    } else {
        grade = "F"
        category = "Fail"
    }
    
    # Additional conditions
    if ($2 < 40 || $3 < 40 || $4 < 40 || $5 < 40 || $6 < 40) {
        grade = "F"
        category = "Fail in one or more subjects"
    }
    
    print $1, "Average:", avg, "Grade:", grade, "Category:", category
}' students.txt`,k=`#!/usr/bin/awk -f
# Professional awk script with conditionals and loops

BEGIN {
    FS = ","
    OFS = "|"

    # Initialize counters
    excellent = 0
    good = 0
    average_count = 0
    poor = 0
    failures = 0

    print "Student Analysis Report"
    print "======================="
}

# Main processing
{
    # Validate record
    if (NF < 5) {
        printf "ERROR: Record %d has only %d fields\\n", NR, NF >> "/dev/stderr"
        next
    }

    total = 0
    subject_count = 0

    # Process subject columns (fields 2–5)
    for (i = 2; i <= 5; i++) {
        if ($i >= 0 && $i <= 100) {
            total += $i
            subject_count++
        } else {
            printf "WARNING: Invalid mark %s for %s\\n", $i, $1 >> "/dev/stderr"
        }
    }

    # Skip if no valid marks
    if (subject_count == 0) {
        next
    }

    average_mark = total / subject_count

    # Grading logic
    if (average_mark >= 90) {
        grade = "A+"
        excellent++
        comment = "Outstanding!"
    } else if (average_mark >= 80) {
        grade = "A"
        good++
        comment = "Very Good"
    } else if (average_mark >= 70) {
        grade = "B+"
        average_count++
        comment = "Good"
    } else if (average_mark >= 60) {
        grade = "B"
        average_count++
        comment = "Above Average"
    } else if (average_mark >= 50) {
        grade = "C"
        poor++
        comment = "Needs Improvement"
    } else {
        grade = "F"
        failures++
        comment = "Failed - Requires attention"
    }

    # Output result
    printf "%-20s %6.2f %-4s %-20s\\n", $1, average_mark, grade, comment
}

END {
    print "\\n======================="
    print "SUMMARY STATISTICS"
    print "======================="
    printf "Excellent (A+): %d\\n", excellent
    printf "Good (A): %d\\n", good
    printf "Average (B): %d\\n", average_count
    printf "Poor (C): %d\\n", poor
    printf "Failures (F): %d\\n", failures
    printf "Total Students: %d\\n", NR
}
`,w=()=>{const[a,s]=c.useState(null),[t,o]=c.useState("if"),[l,x]=c.useState(0),[g,m]=c.useState(null),d=new Date().getFullYear()-1998,p=["Initialization","Condition Check","Execute Body","Update/Increment","Condition Check","Exit Loop"];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8 transition-colors duration-500",children:[e.jsx("style",{children:`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes decisionFlow {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(100px);
            opacity: 0;
          }
        }
        
        @keyframes loopPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        @keyframes codeExecution {
          0% {
            background-color: rgba(59, 130, 246, 0);
          }
          50% {
            background-color: rgba(59, 130, 246, 0.3);
          }
          100% {
            background-color: rgba(59, 130, 246, 0);
          }
        }
        
        @keyframes branchFlow {
          0% {
            stroke-dashoffset: 100;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}),e.jsx("header",{className:"max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out] motion-safe:animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("span",{className:"inline-block px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4",children:"Topic 12: awk Programming"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:e.jsx("span",{className:"bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600 dark:from-indigo-400 dark:to-pink-400",children:"Conditional Logic and Loops in awk"})}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl",children:"Master decision-making and repetition in awk to create sophisticated data processing scripts."})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto",children:[e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.1s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.1s_both]",children:e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500",a==="intro"?"shadow-2xl shadow-indigo-500/20 dark:shadow-indigo-500/10 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>s("intro"),onMouseLeave:()=>s(null),children:[e.jsxs("div",{className:"flex items-start gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-2",children:"Programmatic Power in awk"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 leading-relaxed",children:"awk isn't just for one-liners - it's a full programming language with C-style conditionals and loops. These constructs transform awk from a simple filter into a powerful data processing engine."})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-indigo-600 dark:text-indigo-400",children:"Conditional Statements"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("code",{children:"if-else"})," - Decision making"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("code",{children:"?:"})," - Ternary operator"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("code",{children:"switch"})," - Multi-way branching"]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-pink-600 dark:text-pink-400",children:"Looping Constructs"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full"}),e.jsx("code",{children:"for"})," - Counter-based iteration"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full"}),e.jsx("code",{children:"while"})," - Condition-based iteration"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-500 rounded-full"}),e.jsx("code",{children:"do-while"})," - Execute then check"]})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.2s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.2s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-center",children:"Decision Making in awk"}),e.jsxs("div",{className:"grid lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between mb-6",children:[e.jsx("h3",{className:"text-xl font-bold text-green-600 dark:text-green-400",children:"if-else Statement Flow"}),e.jsxs("div",{className:"flex space-x-2",children:[e.jsx("button",{className:i("px-3 py-1 text-sm rounded-full transition-all",t==="if"?"bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400":"bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400"),onClick:()=>o("if"),children:"if-else"}),e.jsx("button",{className:i("px-3 py-1 text-sm rounded-full transition-all",t==="ternary"?"bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400":"bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400"),onClick:()=>o("ternary"),children:"Ternary"})]})]}),e.jsx("div",{className:"relative h-64 mb-6",children:e.jsxs("svg",{width:"100%",height:"100%",viewBox:"0 0 400 250",className:"overflow-visible",children:[e.jsxs("g",{transform:"translate(150, 20)",onMouseEnter:()=>o("if"),children:[e.jsx("polygon",{points:"0,-30 30,0 0,30 -30,0",fill:"#10b981",stroke:"#059669",strokeWidth:"2",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"0",y:"0",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"Condition"}),e.jsx("text",{x:"0",y:"15",textAnchor:"middle",fill:"#a7f3d0",fontSize:"10",dy:".3em",children:"$3 > 75"}),e.jsx("circle",{cx:"0",cy:"0",r:"4",fill:"#f59e0b",children:e.jsx("animate",{attributeName:"r",values:"4;8;4",dur:"2s",repeatCount:"indefinite"})})]}),e.jsxs("g",{transform:"translate(250, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"100",height:"40",rx:"8",fill:"#3b82f6"}),e.jsx("text",{x:"50",y:"20",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"True Block"}),e.jsx("text",{x:"50",y:"32",textAnchor:"middle",fill:"#dbeafe",fontSize:"9",dy:".3em",children:'print "Pass"'}),e.jsx("path",{d:"M170,60 Q200,60 200,80 T230,100",fill:"none",stroke:"#10b981",strokeWidth:"3",strokeDasharray:t==="if"?"0":"5,5",className:"transition-all duration-500",children:t==="if"&&e.jsx("animate",{attributeName:"stroke-dashoffset",values:"100;0",dur:"3s",repeatCount:"indefinite"})})]}),e.jsxs("g",{transform:"translate(50, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"100",height:"40",rx:"8",fill:"#ef4444"}),e.jsx("text",{x:"50",y:"20",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"False Block"}),e.jsx("text",{x:"50",y:"32",textAnchor:"middle",fill:"#fee2e2",fontSize:"9",dy:".3em",children:'print "Fail"'}),e.jsx("path",{d:"M130,60 Q100,60 100,80 T70,100",fill:"none",stroke:"#ef4444",strokeWidth:"3",strokeDasharray:t==="if"?"0":"5,5",className:"transition-all duration-500",children:t==="if"&&e.jsx("animate",{attributeName:"stroke-dashoffset",values:"100;0",dur:"3s",repeatCount:"indefinite",begin:"1.5s"})})]}),e.jsxs("g",{transform:"translate(150, 180)",children:[e.jsx("circle",{cx:"0",cy:"0",r:"30",fill:"#6b7280"}),e.jsx("text",{x:"0",y:"0",textAnchor:"middle",fill:"white",fontSize:"12",dy:".3em",children:"Continue"}),e.jsx("path",{d:"M180,100 L180,150",stroke:"#6b7280",strokeWidth:"2",fill:"none"}),e.jsx("path",{d:"M120,100 L120,150",stroke:"#6b7280",strokeWidth:"2",fill:"none"})]}),t==="if"&&e.jsxs("circle",{cx:"150",cy:"-10",r:"6",fill:"#f59e0b",children:[e.jsx("animate",{attributeName:"cy",values:"-10;200",dur:"3s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"cx",values:"150;250;150",dur:"3s",repeatCount:"indefinite",keyTimes:"0;0.3;1"})]})]})}),e.jsx("div",{className:"space-y-4",children:t==="if"?e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"font-semibold text-green-600 dark:text-green-400",children:"if-else Syntax:"}),e.jsx("div",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-sm",children:e.jsx(n,{fileModule:j,title:"Forgetting braces for multi-statement blocks",highlightLines:[]})})]}):e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"font-semibold text-blue-600 dark:text-blue-400",children:"Ternary Operator:"}),e.jsx("div",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-sm",children:e.jsx(n,{fileModule:N,title:"Forgetting braces for multi-statement blocks",highlightLines:[]})})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-600 dark:text-purple-400",children:"switch Statement"}),e.jsx("div",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx(n,{fileModule:y,title:"Switch Eeample",highlightLines:[]})})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold mb-6 text-center text-pink-600 dark:text-pink-400",children:"Loop Execution Flow"}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex justify-between mb-4",children:[e.jsx("h4",{className:"font-semibold",children:"Loop Steps:"}),e.jsx("button",{className:"px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full text-sm",onClick:()=>x((l+1)%6),children:"Next Step →"})]}),e.jsx("div",{className:"grid grid-cols-3 gap-2 mb-6",children:p.map((u,h)=>e.jsxs("div",{className:i("p-3 rounded-lg text-center transition-all duration-300",l===h?"bg-pink-100 dark:bg-pink-900/30 border-2 border-pink-500":h<l?"bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800":"bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"),children:[e.jsx("div",{className:i("w-6 h-6 rounded-full mx-auto mb-2 flex items-center justify-center text-xs font-bold",l===h?"bg-pink-500 text-white animate-[loopPulse_1s_ease-in-out_infinite]":h<l?"bg-green-500 text-white":"bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400"),children:h+1}),e.jsx("div",{className:"text-xs",children:u})]},h))})]}),e.jsx("div",{className:"relative h-64",children:e.jsx("svg",{width:"100%",height:"100%",viewBox:"0 0 400 250",className:"overflow-visible",children:e.jsxs("g",{transform:"translate(100, 30)",children:[e.jsxs("g",{transform:"translate(100, 0)",className:i(l>=0&&"animate-[codeExecution_1s_ease-in-out]"),children:[e.jsx("rect",{x:"0",y:"0",width:"100",height:"30",rx:"6",fill:"#3b82f6"}),e.jsx("text",{x:"50",y:"15",textAnchor:"middle",fill:"white",fontSize:"11",dy:".3em",children:"i = 1"})]}),e.jsxs("g",{transform:"translate(100, 50)",className:i(l>=1&&"animate-[codeExecution_1s_ease-in-out]"),children:[e.jsx("polygon",{points:"0,-15 15,0 0,15 -15,0",fill:"#10b981",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"0",y:"0",textAnchor:"middle",fill:"white",fontSize:"10",dy:".3em",children:"i <= 5"})]}),e.jsxs("g",{transform:"translate(100, 100)",className:i(l>=2&&"animate-[codeExecution_1s_ease-in-out]"),children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"40",rx:"8",fill:"#8b5cf6"}),e.jsx("text",{x:"60",y:"20",textAnchor:"middle",fill:"white",fontSize:"11",dy:".3em",children:"Process $i"})]}),e.jsxs("g",{transform:"translate(100, 160)",className:i(l>=3&&"animate-[codeExecution_1s_ease-in-out]"),children:[e.jsx("rect",{x:"0",y:"0",width:"100",height:"30",rx:"6",fill:"#f59e0b"}),e.jsx("text",{x:"50",y:"15",textAnchor:"middle",fill:"white",fontSize:"11",dy:".3em",children:"i++"})]}),e.jsx("path",{d:"M160,140 Q200,140 200,80 T160,50",fill:"none",stroke:"#8b5cf6",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("path",{d:"M40,50 Q0,50 0,200 T40,190",fill:"none",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsxs("g",{transform:"translate(0, 190)",className:i(l>=5&&"animate-[codeExecution_1s_ease-in-out]"),children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"30",rx:"6",fill:"#059669"}),e.jsx("text",{x:"40",y:"15",textAnchor:"middle",fill:"white",fontSize:"11",dy:".3em",children:"Exit Loop"})]}),e.jsxs("g",{transform:"translate(220, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"30",rx:"6",fill:"#374151"}),e.jsxs("text",{x:"30",y:"15",textAnchor:"middle",fill:"white",fontSize:"11",dy:".3em",children:["i = ",l<5?Math.floor(l/2)+1:6]})]})]})})}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold mb-3 text-pink-600 dark:text-pink-400",children:"Loop Types in awk:"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"font-medium text-sm mb-1",children:"for loop"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`for (i=1; i<=NF; i++)
    print $i`})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-medium text-sm mb-1",children:"while loop"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`i = 1
while (i <= NF) {
    print $i
    i++
}`})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-medium text-sm mb-1",children:"do-while"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`i = 1
do {
    print $i
    i++
} while (i <= NF)`})]})]})]})]})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.3s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.3s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Practical Applications at CNAT Centers"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-500",g==="grades"?"shadow-xl shadow-blue-500/20 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>m("grades"),onMouseLeave:()=>m(null),children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:e.jsx("svg",{className:"w-6 h-6 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})})}),e.jsx("h3",{className:"text-xl font-bold",children:"Student Grade Classification"})]}),e.jsxs("p",{className:"mb-4 text-gray-600 dark:text-gray-300",children:["Processing marks for ",e.jsx("strong",{children:"Swadeep"}),", ",e.jsx("strong",{children:"Tuhina"}),", and ",e.jsx("strong",{children:"Abhronila"}),"at ",e.jsx("strong",{children:"CNAT Barrackpore"})," with complex grading rules."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Complex if-else Ladder:"}),e.jsx("div",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs",children:e.jsx(n,{fileModule:v,title:"if else ladder",highlightLines:[]})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Using switch for Performance:"}),e.jsx("pre",{className:"bg-blue-900/30 text-blue-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Convert numeric grade to letter grade using switch
switch(int(avg/10)) {
    case 10:
    case 9:
        letter = "A";
        break;
    case 8:
        letter = "B";
        break;
    case 7:
        letter = "C";
        break;
    case 6:
        letter = "D";
        break;
    default:
        letter = "F";
}`})]})]})]}),e.jsxs("div",{className:i("bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-500",g==="processing"?"shadow-xl shadow-green-500/20 -translate-y-1":"hover:shadow-xl"),onMouseEnter:()=>m("processing"),onMouseLeave:()=>m(null),children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"p-2 bg-green-100 dark:bg-green-900/30 rounded-lg",children:e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})})}),e.jsx("h3",{className:"text-xl font-bold",children:"Advanced Data Processing"})]}),e.jsxs("p",{className:"mb-4 text-gray-600 dark:text-gray-300",children:["Processing complex student records from ",e.jsx("strong",{children:"CNAT Naihati"})," with nested loops and conditions."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"Field Processing with for loop:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Process all fields in each record
awk '{
    print "Processing record", NR
    print "Number of fields:", NF
    
    # Loop through all fields
    for (i = 1; i <= NF; i++) {
        printf "Field %d: %s\\n", i, $i
        
        # Nested condition within loop
        if ($i ~ /^[0-9]+$/) {
            printf "  → Numeric field, value: %d\\n", $i
            
            # Further nested logic
            if ($i > 90) {
                print "  → Excellent score!"
            }
        }
    }
    
    print "--- End of record ---\\n"
}' data.txt`})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2 text-sm text-gray-500 dark:text-gray-400",children:"while with break/continue:"}),e.jsx("pre",{className:"bg-green-900/30 text-green-100 p-3 rounded-lg overflow-x-auto text-xs",children:`# Process until certain condition
awk '{
    i = 1
    total = 0
    count = 0
    
    while (i <= NF) {
        # Skip non-numeric fields
        if ($i !~ /^[0-9]+$/) {
            i++
            continue  # Skip to next iteration
        }
        
        # Stop if we find a negative number
        if ($i < 0) {
            print "Found negative number at field", i
            break  # Exit loop immediately
        }
        
        total += $i
        count++
        i++
    }
    
    if (count > 0) {
        print "Average of numeric fields:", total/count
    }
}' records.txt`})]})]})]})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.4s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.4s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Control Flow Statements"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-red-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"break Statement"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300 mb-3",children:"Immediately exits the innermost loop. Useful for stopping processing when a condition is met."}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`for (i=1; i<=NF; i++) {
    if ($i == "STOP") {
        break  # Exit loop
    }
    print $i
}`})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-yellow-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"continue Statement"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300 mb-3",children:"Skips the rest of the current loop iteration and moves to the next one."}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`for (i=1; i<=NF; i++) {
    if ($i == "") {
        continue  # Skip empty fields
    }
    process($i)
}`})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("div",{className:"text-purple-500 mb-4",children:e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z",clipRule:"evenodd"})})}),e.jsx("h3",{className:"font-bold text-lg mb-3",children:"exit Statement"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300 mb-3",children:"Immediately stops awk execution. Can return an exit code to the shell."}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded text-xs",children:`if (NF < 5) {
    print "Error: Insufficient fields"
    exit 1  # Exit with error code
}
# Normal processing...`})]})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.5s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.5s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-red-500/10 to-orange-500/10 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-red-100 dark:bg-red-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-2xl font-bold",children:"Common Logic Errors in awk"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Missing Braces"}),e.jsx("p",{className:"text-sm",children:"Forgetting braces for multi-statement blocks causes only the first statement to be conditional."}),e.jsx("div",{className:"bg-red-900/30 text-red-100 p-2 rounded mt-2 text-xs",children:e.jsx(n,{fileModule:b,title:"Forgetting braces for multi-statement blocks",highlightLines:[]})})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Infinite Loops"}),e.jsxs("p",{className:"text-sm",children:["Forgetting to update loop counter or using wrong condition. At ",e.jsx("strong",{children:"CNAT Shyamnagar"}),", a student's script ran forever because ",e.jsxs("code",{children:["while (","i <= NF",")"]})," had no ",e.jsx("code",{children:"i++"}),"."]}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded mt-2 text-xs",children:`# INFINITE LOOP:
i = 1
while (i <= NF) {
    print $i
    # Missing: i++
}`})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Wrong Comparison Operators"}),e.jsxs("p",{className:"text-sm",children:["Using ",e.jsx("code",{children:"="})," (assignment) instead of ",e.jsx("code",{children:"=="})," (comparison). This changes variable values unexpectedly."]}),e.jsx("pre",{className:"bg-red-900/30 text-red-100 p-2 rounded mt-2 text-xs",children:`# WRONG: Assigns 5 to x, always true
if (x = 5) { ... }

# CORRECT: Compares x with 5
if (x == 5) { ... }`})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Off-by-One Errors"}),e.jsxs("p",{className:"text-sm",children:["Starting loops at 0 instead of 1 for fields, or using ",e.jsx("code",{children:"<="})," when ",e.jsx("code",{children:"<"})," is correct."]}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-2 rounded mt-2 text-xs",children:`# WRONG: $0 is entire record, not first field
for (i=0; i<NF; i++) print $i

# CORRECT: Fields start at 1
for (i=1; i<=NF; i++) print $i`})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsxs("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.6s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.6s_both]",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Professional awk Programming Practices"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-green-600 dark:text-green-400",children:"✓ Code Organization"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"•"}),e.jsxs("span",{children:["Always use braces ",e.jsx("code",{})," even for single statements"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"•"}),e.jsx("span",{children:"Indent nested blocks consistently (2 or 4 spaces)"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"•"}),e.jsx("span",{children:"Comment complex logic, especially nested loops"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-blue-600 dark:text-blue-400",children:"✓ Performance & Safety"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"next"})," statement to skip unnecessary processing early"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"•"}),e.jsx("span",{children:"Avoid deep nesting - refactor into functions if needed"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"•"}),e.jsx("span",{children:"Initialize loop counters before use, validate bounds"})]})]})]})]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-indigo-600 dark:text-indigo-400",children:"Professional Pattern: Complex Data Processing"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx(n,{fileModule:k,title:"Complex Data Processing",highlightLines:[]})})]})]})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.7s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.7s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-green-500/10 to-emerald-500/10 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6",children:"What Students Should Remember"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-green-600 dark:text-green-400",children:"✓ Conditionals"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"1"}),e.jsxs("span",{children:["Always use braces ",e.jsx("code",{})," for multi-statement blocks"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"2"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"=="})," for comparison, not ",e.jsx("code",{children:"="})," (assignment)"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"3"}),e.jsxs("span",{children:[e.jsx("code",{children:"switch"})," is efficient for multiple exact matches"]})]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-emerald-600 dark:text-emerald-400",children:"✓ Loops"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"4"}),e.jsxs("span",{children:["Fields start at 1: ",e.jsx("code",{children:"for (i=1; i<=NF; i++)"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"5"}),e.jsx("span",{children:"Always update loop counters to avoid infinite loops"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm mt-0.5",children:"6"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"break"})," to exit, ",e.jsx("code",{children:"continue"})," to skip iterations"]})]})]})]})]})]})})}),e.jsx("section",{className:"mb-12",children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.8s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.8s_both]",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10",children:e.jsxs("div",{className:"flex flex-col md:flex-row md:items-start gap-6",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center",children:e.jsx("span",{className:"text-white text-2xl font-bold",children:"SH"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("svg",{className:"w-6 h-6 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),e.jsx("h2",{className:"text-2xl font-bold",children:"Teacher's Note"})]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("h3",{className:"font-bold text-lg mb-2",children:"Teaching Programming Thinking in awk"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["At ",e.jsx("strong",{children:"CNAT Ichapur"}),`, I emphasize that awk's conditionals and loops are where students transition from "command users" to "programmers." When `,e.jsx("strong",{children:"Debangshu"}),"learns to use ",e.jsx("code",{children:"if-else"})," for student classification, he's learning algorithmic thinking."]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"Teaching Strategy:"}),e.jsxs("p",{className:"text-sm",children:["Start with simple ",e.jsx("code",{children:"if"})," statements on single fields, progress to ",e.jsx("code",{children:"if-else"})," ladders for grading, then introduce loops for processing all fields. Always trace execution on paper first - have students predict what ",e.jsx("code",{children:"for (i=1; i<=NF; i++) print $i"})," will do before running it."]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"sukantahui@codernaccotax.co.in"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:[d," years experience"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold mb-1",children:"Expertise:"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Programming Languages, RDBMS, Operating Systems, Web Development"})]})]})]})]})})})}),e.jsx("section",{children:e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s_both] motion-safe:animate-[fadeInUp_0.8s_ease-out_0.9s_both]",children:e.jsxs("div",{className:"bg-gradient-to-r from-yellow-500/10 to-amber-500/10 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl p-8",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-yellow-600 dark:text-yellow-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h1m0 0h-1m1 0v4m0 0l2 2m-2-2l-2 2M9 7h6m4 0a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h2m4 0V5a1 1 0 00-1-1H8a1 1 0 00-1 1v2h6z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Think About This..."}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300",children:"Developing algorithmic thinking"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Observe Carefully:"}),e.jsxs("p",{className:"text-sm",children:["What's the difference between ",e.jsx("code",{children:"while (i <= NF)</code> and <code>do { ... } while (i <= NF)"}),"? Try both with ",e.jsx("strong",{children:"Tuhina"}),"'s student record when ",e.jsx("code",{children:"i"})," starts at ",e.jsx("code",{children:"NF + 1"}),"."]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Try Changing This:"}),e.jsxs("p",{className:"text-sm",children:["Modify the grade classification to use a ",e.jsx("code",{children:"switch"})," statement instead of ",e.jsx("code",{children:"if-else"})," ladder. Which is more readable? Which is more efficient for many exact matches?"]})]})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Consider This Scenario:"}),e.jsxs("p",{className:"text-sm mb-3",children:["At ",e.jsx("strong",{children:"CNAT Barrackpore"}),", you need to process student marks where:"]}),e.jsxs("ul",{className:"text-sm space-y-1 mb-3",children:[e.jsx("li",{children:"• Each student has 6 subject marks (fields 2-7)"}),e.jsx("li",{children:"• You need to find the highest and lowest marks for each student"}),e.jsx("li",{children:"• Skip students with any mark below 40 (failures)"}),e.jsx("li",{children:"• Calculate average of remaining students"})]}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Challenge:"})," Write an awk script using loops and conditionals to process this data. Think about where to initialize variables, how to handle early exits, and how to structure nested logic."]})]})]})]})})})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-16 pt-8 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"text-center text-gray-500 dark:text-gray-400 text-sm",children:[e.jsx("p",{children:"Topic 12: Conditional Logic and Loops in awk • Next: Formatting Output Using awk printf"}),e.jsx("p",{className:"mt-2",children:"Interactive Learning System • Mastering awk Programming • Designed for CNAT Computer Centers"})]})})]})},G=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),S=`#!/bin/bash
# Student marks report using awk printf
# Data: Name, Physics, Chemistry, Maths

cat << 'EOF' | awk '
BEGIN {
    printf("%-20s %8s %8s %8s %8s\\n", "Student Name", "Physics", "Chem", "Maths", "Total")
    printf("%-20s %8s %8s %8s %8s\\n", "-----------", "-------", "----", "-----", "-----")
}
{
    total = $2 + $3 + $4
    printf("%-20s %8.2f %8.2f %8.2f %8.2f\\n", $1, $2, $3, $4, total)
}
'
Tuhina 85.5 78.0 92.5
Swadeep 92.0 88.5 95.0
Abhronila 78.5 82.0 75.5
Debangshu 65.0 72.5 68.0
EOF`,_=`#!/bin/bash
# Professional table formatting with borders

echo "Creating formatted table..."
echo ""

awk '
BEGIN {
    # Print table header with borders
    printf("| %-10s | %3s | %6s | %5s |\\n", "Name", "Age", "Score", "Grade")
    printf("|------------|-----|-------|-------|\\n")
}
{
    # Determine grade based on score
    grade = ($3 >= 90) ? "A" : ($3 >= 80) ? "B+" : ($3 >= 70) ? "B" : ($3 >= 60) ? "C" : "D"
    
    # Format each row
    printf("| %-10s | %3d | %6.1f | %5s |\\n", $1, $2, $3, grade)
}
' << 'EOF'
Tuhina 20 85.5
Swadeep 21 92.0
Abhronila 19 78.5
Debangshu 22 65.5
EOF`,C=`#!/bin/bash
# Sales report with currency formatting

echo "Monthly Sales Report - Shyamnagar Store"
echo "========================================"

awk '
BEGIN {
    printf("%-15s %12s %12s %12s\\n", "Product", "Quantity", "Price", "Total")
    printf("%-15s %12s %12s %12s\\n", "-------", "--------", "-----", "-----")
    grand_total = 0
}
{
    total = $2 * $3
    grand_total += total
    
    # Format with currency symbol and proper alignment
    printf("%-15s %12d ₹%10.2f ₹%10.2f\\n", $1, $2, $3, total)
}
END {
    printf("\\n%-15s %12s %12s %12s\\n", "", "", "", "-----------")
    printf("%-15s %12s %12s ₹%10.2f\\n", "GRAND TOTAL", "", "", grand_total)
}
' << 'EOF'
Laptop 15 45999.99
Mouse 120 849.50
Keyboard 85 1299.00
Monitor 42 15499.75
EOF`,F=`#!/bin/bash
# Temperature conversion table (Celsius to Fahrenheit)

echo "Temperature Conversion Table"
echo "Celsius  Fahrenheit"
echo "-------  ----------"

awk '
BEGIN {
    # Print from -40°C to 100°C in steps of 10
    for (c = -40; c <= 100; c += 10) {
        f = (c * 9/5) + 32
        # Right align numbers, 2 decimal places for Fahrenheit
        printf("%7.1f°C %10.1f°F\\n", c, f)
    }
}
'`,$=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent",children:"Topic 12: Formatting Output Using awk printf"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Professional-grade text formatting for readable reports"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-blue-300 mb-2",children:"Prototype"}),e.jsx("code",{className:"text-sm bg-gray-800 p-2 rounded block",children:"printf(format, item1, item2, ...)"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-purple-300 mb-2",children:"Return Type"}),e.jsx("p",{className:"text-sm",children:"Formatted string output (returns nothing, prints directly)"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-green-300 mb-2",children:"Purpose"}),e.jsx("p",{className:"text-sm",children:"Precise control over output formatting and layout"})]})]})]})]}),e.jsx("style",{children:`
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
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Conceptual Explanation"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["The ",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"printf"})," function in awk provides C-style formatted output, giving you precise control over the appearance of your data. Unlike ",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"print"}),", which simply outputs values separated by OFS, ",e.jsx("code",{children:"printf"})," allows you to specify exact widths, alignments, decimal precision, and formatting types."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-yellow-500",children:[e.jsx("h3",{className:"font-bold text-yellow-300 mb-3",children:"Why Use printf Over print?"}),e.jsx("ul",{className:"space-y-3 pl-5",children:["Precise column alignment in tables","Control over decimal places (e.g., 2 decimal places for currency)","Right/left/center alignment of data","Fixed-width columns for readable reports","Custom separators and padding","Formatting numbers with commas/thousands separators"].map((a,s)=>e.jsxs("li",{className:"flex items-center gap-3 animate-[staggerItem_0.3s_ease-out_forwards]",style:{animationDelay:`${s*.1}s`},children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),a]},s))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Format Specifiers Deep Dive"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-900/70",children:[e.jsx("th",{className:"p-4 text-left border-b border-gray-700",children:"Specifier"}),e.jsx("th",{className:"p-4 text-left border-b border-gray-700",children:"Purpose"}),e.jsx("th",{className:"p-4 text-left border-b border-gray-700",children:"Example"}),e.jsx("th",{className:"p-4 text-left border-b border-gray-700",children:"Output"})]})}),e.jsx("tbody",{children:[{spec:"%s",purpose:"String",example:'printf("%s", "Hello")',output:"Hello"},{spec:"%d",purpose:"Integer",example:'printf("%d", 42)',output:"42"},{spec:"%f",purpose:"Floating point",example:'printf("%.2f", 3.14159)',output:"3.14"},{spec:"%5d",purpose:"Min width 5 chars",example:'printf("%5d", 42)',output:"&nbsp;&nbsp;&nbsp;42"},{spec:"%-10s",purpose:"Left-aligned string",example:'printf("%-10s", "Name")',output:"Name&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"},{spec:"%10s",purpose:"Right-aligned string",example:'printf("%10s", "Name")',output:"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Name"},{spec:"%0.3f",purpose:"3 decimal places",example:'printf("%0.3f", 2.71828)',output:"2.718"}].map((a,s)=>e.jsxs("tr",{className:"border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors duration-200",children:[e.jsx("td",{className:"p-4 font-mono text-blue-400",children:a.spec}),e.jsx("td",{className:"p-4",children:a.purpose}),e.jsx("td",{className:"p-4 font-mono text-sm bg-gray-900/50 rounded",children:a.example}),e.jsx("td",{className:"p-4 font-mono text-green-400",dangerouslySetInnerHTML:{__html:a.output}})]},s))})]})}),e.jsxs("div",{className:"mt-8 bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-yellow-300",children:"printf Format String Anatomy"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{width:"600",height:"120",className:"hover:scale-105 transition-transform duration-300",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"formatGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#60a5fa",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#c084fc",stopOpacity:1}})]})}),e.jsx("rect",{x:"50",y:"50",width:"500",height:"40",rx:"8",fill:"#1f2937",stroke:"#4b5563",strokeWidth:"2"}),e.jsx("rect",{x:"60",y:"55",width:"40",height:"30",rx:"4",fill:"#3b82f6",className:"hover:fill-blue-400 transition-colors duration-300",children:e.jsx("title",{children:"Percent sign - starts format specifier"})}),e.jsx("text",{x:"80",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontFamily:"monospace",children:"%"}),e.jsx("rect",{x:"110",y:"55",width:"40",height:"30",rx:"4",fill:"#8b5cf6",className:"hover:fill-purple-400 transition-colors duration-300",children:e.jsx("title",{children:"Alignment flag: - for left, empty for right"})}),e.jsx("text",{x:"130",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontFamily:"monospace",children:"-"}),e.jsx("rect",{x:"160",y:"55",width:"60",height:"30",rx:"4",fill:"#10b981",className:"hover:fill-emerald-400 transition-colors duration-300",children:e.jsx("title",{children:"Minimum width in characters"})}),e.jsx("text",{x:"190",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontFamily:"monospace",children:"10"}),e.jsx("rect",{x:"230",y:"55",width:"60",height:"30",rx:"4",fill:"#f59e0b",className:"hover:fill-yellow-400 transition-colors duration-300",children:e.jsx("title",{children:"Precision (.2 for 2 decimal places)"})}),e.jsx("text",{x:"260",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontFamily:"monospace",children:".2"}),e.jsx("rect",{x:"300",y:"55",width:"40",height:"30",rx:"4",fill:"#ef4444",className:"hover:fill-red-400 transition-colors duration-300",children:e.jsx("title",{children:"Type: s=string, d=integer, f=float"})}),e.jsx("text",{x:"320",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontFamily:"monospace",children:"f"}),e.jsx("text",{x:"80",y:"40",textAnchor:"middle",fill:"#93c5fd",fontSize:"12",children:"Start"}),e.jsx("text",{x:"130",y:"40",textAnchor:"middle",fill:"#a78bfa",fontSize:"12",children:"Alignment"}),e.jsx("text",{x:"190",y:"40",textAnchor:"middle",fill:"#34d399",fontSize:"12",children:"Width"}),e.jsx("text",{x:"260",y:"40",textAnchor:"middle",fill:"#fbbf24",fontSize:"12",children:"Precision"}),e.jsx("text",{x:"320",y:"40",textAnchor:"middle",fill:"#f87171",fontSize:"12",children:"Type"}),e.jsx("path",{d:"M380,90 L450,90 L450,30 L520,30",fill:"none",stroke:"#9ca3af",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("polygon",{points:"520,30 530,30 525,20 525,40",fill:"#9ca3af"}),e.jsx("text",{x:"480",y:"20",textAnchor:"middle",fill:"#9ca3af",fontSize:"12",children:'Result: "   3.14"'})]})})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Real-World Examples"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-blue-300",children:"Student Marks Report"}),e.jsxs("p",{className:"mb-4",children:["When ",e.jsx("strong",{children:"Abhronila"})," from Barrackpore prepares student reports, she needs proper alignment for readability. Here's how printf helps:"]}),e.jsx(n,{fileModule:S,title:"Student Report Formatter",highlightLines:[3,4,5]})]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Sales Data Formatting"}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Debangshu"})," at Ichapur Electronics needs to format sales data with currency symbols and proper decimal places:"]}),e.jsx(n,{fileModule:C,title:"Sales Report Generator",highlightLines:[2,3,4]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Advanced Formatting Techniques"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-300",children:"Column-Based Tables"}),e.jsx(n,{fileModule:_,title:"Professional Table Formatting",highlightLines:[4,5,6]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mt-4",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Output Preview:"}),e.jsx("pre",{className:"text-sm font-mono",children:`| Name       | Age | Score | Grade |
|------------|-----|-------|-------|
| Tuhina     |  20 |  85.5 | B+    |
| Swadeep    |  21 |  92.0 | A     |
| Abhronila  |  19 |  78.5 | C+    |`})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-300",children:"Scientific Data"}),e.jsx(n,{fileModule:F,title:"Temperature Conversion Table",highlightLines:[3,4,5]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-3",children:"Pro Tips:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"%-20s"})," for left-aligned labels in reports"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),e.jsxs("span",{children:[e.jsx("code",{children:"printf"})," doesn't add newline automatically - add ",e.jsx("code",{children:"\\n"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),e.jsxs("span",{children:["Combine multiple specifiers: ",e.jsx("code",{children:'"%-15s %6.2f %8d\\n"'})]})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Mistakes"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Missing Newline"}),e.jsxs("p",{className:"text-sm",children:["Forgetting ",e.jsx("code",{children:"\\n"})," causes all output on one line"]}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'printf("Hello") printf("World")  # Output: HelloWorld'})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Type Mismatch"}),e.jsxs("p",{className:"text-sm",children:["Using ",e.jsx("code",{children:"%d"})," for float truncates decimal part"]}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'printf("%d", 3.14)  # Output: 3 (decimal lost!)'})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Argument Count Mismatch"}),e.jsx("p",{className:"text-sm",children:"More specifiers than arguments causes undefined behavior"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'printf("%s %d", "Hello")  # Second value missing!'})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Precision with Strings"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"%.3s"})," truncates strings, not pads them"]}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'printf("%.3s", "Debangshu")  # Output: Deb'})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-blue-300",children:"Professional Habits"}),e.jsx("ul",{className:"space-y-3",children:["Always include \\n at the end of format strings","Use variables for format strings in complex scripts","Test with edge cases: very long strings, negative numbers","Document column widths and alignments in comments","Use consistent padding across related outputs"].map((a,s)=>e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),a]},s))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Debugging Tips"}),e.jsx("ul",{className:"space-y-3",children:["First test with simple print, then convert to printf","Check argument count matches specifier count","Verify decimal precision with sample data","Test alignment with varying data lengths","Use escape sequences (\\t, \\n) for readability"].map((a,s)=>e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-purple-500 rounded-full"}),a]},s))})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-blue-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-blue-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-yellow-300",children:"Remember:"})," ",e.jsx("code",{children:"printf"})," is your Swiss Army knife for formatted output. While ",e.jsx("code",{children:"print"})," is great for quick debugging, ",e.jsx("code",{children:"printf"})," is what you use when presentation matters."]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Key Takeaways:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["• ",e.jsx("code",{children:"printf"})," gives you pixel-perfect control over output layout"]}),e.jsx("li",{children:"• Always match format specifiers with variable types"}),e.jsx("li",{children:"• Use width and precision for professional-looking tables"}),e.jsxs("li",{children:["• Remember: ",e.jsx("code",{children:"printf"})," doesn't add newlines automatically!"]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in Programming"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: Shell Scripting, awk, sed, Linux"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"What Students Should Remember"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-green-300",children:"Syntax Essentials"}),e.jsx("div",{className:"space-y-3",children:["printf(format, arguments...) syntax","Common specifiers: %s, %d, %f","Width: %10s, Alignment: %-10s","Precision: %.2f for 2 decimal places","Escape sequences: \\n, \\t"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("span",{className:"text-blue-400 font-bold",children:[s+1,"."]}),e.jsx("span",{children:a})]},s))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"Practical Applications"}),e.jsx("div",{className:"space-y-3",children:["Generate formatted reports from CSV data","Create aligned tables for data display","Format currency values with proper decimals","Produce readable log file summaries","Create consistent output in shell scripts"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("span",{className:"text-purple-400 font-bold",children:[s+1,"."]}),e.jsx("span",{children:a})]},s))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"If Swadeep from Naihati needs to display prices with exactly 2 decimal places and ₹ symbol before each, how would you format this using printf?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:['"Observe what happens when you use ',e.jsx("code",{children:"%5.2f"}),' on the number 123.456. Where does truncation occur?"']})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"Try creating a formatted report where student names are left-aligned in 20-character columns and scores are right-aligned in 8-character columns with 2 decimal places."'})})]}),e.jsx("div",{className:"mt-6 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg",children:e.jsxs("p",{className:"text-yellow-200",children:[e.jsx("strong",{children:"Hint:"})," Start with simple examples, then add complexity. Test each formatting option separately before combining them."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 12: Formatting Output Using awk printf"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Aggregations (sum, average, min, max using awk)"})]})})]}),H=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),A=`#!/bin/bash
# Sum aggregation example - Sales data
# Data: Product, Quantity, Price

echo "Sales Total Calculator"
echo "======================"

awk '
BEGIN {
    total_sales = 0
    printf("%-15s %10s %12s %12s\\n", "Product", "Quantity", "Price", "Subtotal")
    printf("%-15s %10s %12s %12s\\n", "-------", "--------", "-----", "--------")
}
{
    subtotal = $2 * $3
    total_sales += subtotal  # Accumulate running total
    
    printf("%-15s %10d ₹%10.2f ₹%10.2f\\n", $1, $2, $3, subtotal)
}
END {
    printf("\\n%-15s %10s %12s %12s\\n", "", "", "", "-----------")
    printf("%-15s %10s %12s ₹%10.2f\\n", "TOTAL SALES", "", "", total_sales)
}
' << 'EOF'
Laptop 5 45999.99
Mouse 25 849.50
Keyboard 12 1299.00
Monitor 8 15499.75
EOF`,M=`#!/bin/bash
# Average calculation - Student marks
# Data: StudentName, Marks

echo "Class Average Calculator - Barrackpore School"
echo "=============================================="

awk '
BEGIN {
    sum = 0
    count = 0
    printf("%-20s %10s\\n", "Student", "Marks")
    printf("%-20s %10s\\n", "-------", "-----")
}
{
    printf("%-20s %10d\\n", $1, $2)
    sum += $2      # Add to running sum
    count++        # Increment count
}
END {
    if (count > 0) {
        average = sum / count
        printf("\\n%-20s %10s\\n", "---------------", "----------")
        printf("%-20s %10d\\n", "Total Students:", count)
        printf("%-20s %10d\\n", "Sum of Marks:", sum)
        printf("%-20s %10.2f\\n", "Class Average:", average)
    } else {
        print "No data found"
    }
}
' << 'EOF'
Abhronila 85
Swadeep 92
Tuhina 78
Debangshu 65
Rohit 88
Priya 95
EOF`,L=`#!/bin/bash
# Min/Max calculation - Temperature data
# Data: City, Temperature

echo "Temperature Extremes - Ichapur Weather Station"
echo "=============================================="

awk '
BEGIN {
    # Initialize with unrealistic values
    min_temp = 1000   # Very high initial value
    max_temp = -1000  # Very low initial value
    min_city = ""
    max_city = ""
    
    printf("%-15s %12s\\n", "City", "Temperature")
    printf("%-15s %12s\\n", "----", "-----------")
}
{
    temp = $2
    printf("%-15s %10.1f°C\\n", $1, temp)
    
    # Update minimum
    if (temp < min_temp) {
        min_temp = temp
        min_city = $1
    }
    
    # Update maximum
    if (temp > max_temp) {
        max_temp = temp
        max_city = $1
    }
}
END {
    printf("\\n%-15s %12s\\n", "------------", "-----------")
    printf("%-15s %10.1f°C (%s)\\n", "Minimum:", min_temp, min_city)
    printf("%-15s %10.1f°C (%s)\\n", "Maximum:", max_temp, max_city)
    printf("%-15s %10.1f°C\\n", "Range:", max_temp - min_temp)
}
' << 'EOF'
Kolkata 32.5
Delhi 41.2
Mumbai 35.8
Chennai 38.4
Shillong 24.6
Jaipur 39.8
EOF`,E=`#!/bin/bash
# Comprehensive aggregation - All statistics
# Data: Student, Physics, Chemistry, Maths

echo "Complete Student Performance Analysis"
echo "====================================="

awk '
BEGIN {
    # Initialize all aggregation variables
    phys_sum = chem_sum = math_sum = 0
    phys_min = chem_min = math_min = 100  # Start with perfect score
    phys_max = chem_max = math_max = 0    # Start with zero
    count = 0
    
    printf("%-12s %8s %8s %8s %8s\\n", "Student", "Physics", "Chem", "Maths", "Total")
    printf("%-12s %8s %8s %8s %8s\\n", "-------", "-------", "----", "-----", "-----")
}
{
    total = $2 + $3 + $4
    count++
    
    # Update sums
    phys_sum += $2
    chem_sum += $3
    math_sum += $4
    
    # Update minimums
    if ($2 < phys_min) phys_min = $2
    if ($3 < chem_min) chem_min = $3
    if ($4 < math_min) math_min = $4
    
    # Update maximums
    if ($2 > phys_max) phys_max = $2
    if ($3 > chem_max) chem_max = $3
    if ($4 > math_max) math_max = $4
    
    printf("%-12s %8.1f %8.1f %8.1f %8.1f\\n", $1, $2, $3, $4, total)
}
END {
    if (count > 0) {
        phys_avg = phys_sum / count
        chem_avg = chem_sum / count
        math_avg = math_sum / count
        overall_avg = (phys_avg + chem_avg + math_avg) / 3
        
        printf("\\n%-12s %8s %8s %8s\\n", "STATISTICS", "Physics", "Chem", "Maths")
        printf("%-12s %8s %8s %8s\\n", "----------", "-------", "----", "-----")
        printf("%-12s %8.1f %8.1f %8.1f\\n", "Average:", phys_avg, chem_avg, math_avg)
        printf("%-12s %8.1f %8.1f %8.1f\\n", "Minimum:", phys_min, chem_min, math_min)
        printf("%-12s %8.1f %8.1f %8.1f\\n", "Maximum:", phys_max, chem_max, math_max)
        printf("\\n%-12s %8.1f\\n", "Overall Avg:", overall_avg)
        printf("%-12s %8d\\n", "Students:", count)
    }
}
' << 'EOF'
Tuhina 85 78 92
Swadeep 92 88 95
Abhronila 78 82 75
Debangshu 65 72 68
Priya 88 85 90
Rohit 75 79 82
EOF`,T=`#!/bin/bash
# Group-wise aggregation example
# Data: Class, Student, Marks

echo "Group-wise Average by Class"
echo "============================"

awk '
BEGIN {
    printf("%-10s %-15s %10s\\n", "Class", "Student", "Marks")
    printf("%-10s %-15s %10s\\n", "-----", "-------", "-----")
    
    # Variables for current group
    current_class = ""
    class_sum = 0
    class_count = 0
}
{
    # Check if class changed
    if (current_class != "" && current_class != $1) {
        # Print statistics for previous class
        class_avg = (class_count > 0) ? class_sum / class_count : 0
        printf("%-10s %-15s %10.2f  (Avg: %.2f)\\n", 
               "", "Class Average", "", class_avg)
        printf("%-10s %-15s %10s\\n", "", "", "---")
        
        # Reset for new class
        class_sum = 0
        class_count = 0
    }
    
    current_class = $1
    printf("%-10s %-15s %10d\\n", $1, $2, $3)
    
    # Update group aggregates
    class_sum += $3
    class_count++
}
END {
    # Print final class statistics
    if (class_count > 0) {
        class_avg = class_sum / class_count
        printf("%-10s %-15s %10.2f  (Avg: %.2f)\\n", 
               "", "Class Average", "", class_avg)
    }
}
' << 'EOF'
10A Tuhina 85
10A Swadeep 92
10A Abhronila 78
10B Debangshu 65
10B Priya 88
10B Rohit 75
10C Aniket 82
10C Sneha 91
EOF`,R=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-cyan-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-emerald-600 to-cyan-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent",children:"Topic 13: Aggregations Using awk"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Sum, Average, Min, Max - Data Analysis Made Simple"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"Core Concept"}),e.jsx("p",{className:"text-sm",children:"Aggregating data across records using awk variables"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-cyan-300 mb-2",children:"Key Operations"}),e.jsx("p",{className:"text-sm",children:"SUM, AVG, MIN, MAX, COUNT with real-time calculation"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-green-300 mb-2",children:"Applications"}),e.jsx("p",{className:"text-sm",children:"Reports, Statistics, Data Analysis, Log Processing"})]})]})]})]}),e.jsx("style",{children:`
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
                @keyframes pulseGlow {
                    0%, 100% { box-shadow: 0 0 5px currentColor; }
                    50% { box-shadow: 0 0 20px currentColor; }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Conceptual Foundation"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Aggregation in awk involves ",e.jsx("span",{className:"text-emerald-300",children:"accumulating values"})," across multiple records to produce summary statistics. Unlike simple calculations that work on individual rows, aggregations require ",e.jsx("span",{className:"text-cyan-300",children:"state maintenance"})," between records using variables in ",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"BEGIN"}),", main processing, and",e.jsx("code",{className:"bg-gray-900 px-2 py-1 rounded",children:"END"})," blocks."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-emerald-500",children:[e.jsx("h3",{className:"font-bold text-cyan-300 mb-3",children:"Why Aggregations Matter in Real World"}),e.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:[{icon:"💰",title:"Financial Reports",desc:"Total sales, average revenue per customer"},{icon:"📊",title:"Academic Analysis",desc:"Class average, highest score, pass percentage"},{icon:"🖥️",title:"System Monitoring",desc:"Average CPU usage, max memory consumption"},{icon:"📈",title:"Business Intelligence",desc:"Monthly growth, year-over-year comparisons"}].map((a,s)=>e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"text-2xl",children:a.icon}),e.jsx("h4",{className:"font-bold text-emerald-300",children:a.title})]}),e.jsx("p",{className:"text-sm text-gray-300",children:a.desc})]},s))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"Aggregation Variables Flow"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"700",height:"300",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"flowGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#10b981",stopOpacity:1}}),e.jsx("stop",{offset:"50%",style:{stopColor:"#06b6d4",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#8b5cf6",stopOpacity:1}})]}),e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#06b6d4"})})]}),e.jsxs("rect",{x:"50",y:"100",width:"120",height:"80",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"2",className:"hover:animate-[pulseGlow_2s_ease-in-out_infinite] hover:stroke-emerald-400 transition-all duration-300",children:[e.jsx("title",{children:"BEGIN Block - Initialize aggregation variables"}),e.jsx("animate",{attributeName:"stroke-width",values:"2;3;2",dur:"3s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"110",y:"130",textAnchor:"middle",fill:"#a7f3d0",fontSize:"14",fontWeight:"bold",children:"BEGIN"}),e.jsx("text",{x:"110",y:"155",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:"sum=0; count=0"}),e.jsx("text",{x:"110",y:"170",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:"min=9999; max=0"}),e.jsx("path",{d:"M180,140 L230,140 L230,40 L320,40",fill:"none",stroke:"#06b6d4",strokeWidth:"2",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"10",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"35",textAnchor:"middle",fill:"#67e8f9",fontSize:"11",children:"Record Processing"}),e.jsxs("rect",{x:"320",y:"20",width:"150",height:"60",rx:"8",fill:"#155e75",stroke:"#06b6d4",strokeWidth:"2",className:"hover:animate-[pulseGlow_2s_ease-in-out_infinite] hover:stroke-cyan-400 transition-all duration-300",children:[e.jsx("title",{children:"Main Processing - Update aggregations per record"}),e.jsx("animate",{attributeName:"stroke-width",values:"2;3;2",dur:"3s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("text",{x:"395",y:"40",textAnchor:"middle",fill:"#a5f3fc",fontSize:"14",fontWeight:"bold",children:"For Each Record"}),e.jsx("text",{x:"395",y:"55",textAnchor:"middle",fill:"#cffafe",fontSize:"11",children:"sum += $3; count++"}),e.jsxs("g",{transform:"translate(320, 90)",children:[e.jsx("rect",{x:"0",y:"0",width:"150",height:"160",rx:"8",fill:"#1e3a8a",stroke:"#4f46e5",strokeWidth:"2",className:"hover:stroke-blue-500 transition-colors duration-300"}),e.jsx("text",{x:"75",y:"20",textAnchor:"middle",fill:"#818cf8",fontSize:"14",fontWeight:"bold",children:"Variable States"}),e.jsxs("g",{className:"hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"20",y:"40",width:"110",height:"30",rx:"6",fill:"#312e81",children:e.jsx("animate",{attributeName:"fill",values:"#312e81;#3730a3;#312e81",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"75",y:"60",textAnchor:"middle",fill:"#c7d2fe",fontSize:"12",children:"sum: 0 → 100 → 250"})]}),e.jsxs("g",{className:"hover:scale-105 transition-transform duration-300",style:{animationDelay:"0.5s"},children:[e.jsx("rect",{x:"20",y:"80",width:"110",height:"30",rx:"6",fill:"#312e81",children:e.jsx("animate",{attributeName:"fill",values:"#312e81;#3730a3;#312e81",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("text",{x:"75",y:"100",textAnchor:"middle",fill:"#c7d2fe",fontSize:"12",children:"count: 0 → 1 → 5"})]}),e.jsxs("g",{className:"hover:scale-105 transition-transform duration-300",style:{animationDelay:"1s"},children:[e.jsx("rect",{x:"20",y:"120",width:"110",height:"30",rx:"6",fill:"#312e81",children:e.jsx("animate",{attributeName:"fill",values:"#312e81;#3730a3;#312e81",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("text",{x:"75",y:"140",textAnchor:"middle",fill:"#c7d2fe",fontSize:"12",children:"avg: sum/count"})]})]}),e.jsx("path",{d:"M470,140 L520,140 L520,100 L580,100",fill:"none",stroke:"#8b5cf6",strokeWidth:"2",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"10",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsxs("rect",{x:"580",y:"60",width:"120",height:"80",rx:"10",fill:"#4c1d95",stroke:"#8b5cf6",strokeWidth:"2",className:"hover:animate-[pulseGlow_2s_ease-in-out_infinite] hover:stroke-purple-400 transition-all duration-300",children:[e.jsx("title",{children:"END Block - Calculate and display final results"}),e.jsx("animate",{attributeName:"stroke-width",values:"2;3;2",dur:"3s",repeatCount:"indefinite",begin:"2s"})]}),e.jsx("text",{x:"640",y:"90",textAnchor:"middle",fill:"#e9d5ff",fontSize:"14",fontWeight:"bold",children:"END"}),e.jsx("text",{x:"640",y:"115",textAnchor:"middle",fill:"#f3e8ff",fontSize:"12",children:"avg = sum/count"}),e.jsx("text",{x:"640",y:"130",textAnchor:"middle",fill:"#f3e8ff",fontSize:"12",children:"print sum, avg"})]})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-emerald-900/20 rounded-lg border border-emerald-700/50",children:[e.jsx("h4",{className:"font-bold text-emerald-300 mb-2",children:"Initialization"}),e.jsx("p",{className:"text-sm",children:"Variables start in BEGIN block (sum=0, count=0)"})]}),e.jsxs("div",{className:"p-4 bg-cyan-900/20 rounded-lg border border-cyan-700/50",children:[e.jsx("h4",{className:"font-bold text-cyan-300 mb-2",children:"Accumulation"}),e.jsx("p",{className:"text-sm",children:"Each record updates variables (sum += value)"})]}),e.jsxs("div",{className:"p-4 bg-purple-900/20 rounded-lg border border-purple-700/50",children:[e.jsx("h4",{className:"font-bold text-purple-300 mb-2",children:"Finalization"}),e.jsx("p",{className:"text-sm",children:"END block calculates results (avg = sum/count)"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Basic Aggregation Operations"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"SUM Operation"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"Running Total"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," from Naihati needs to calculate total sales for his store. SUM aggregation helps track cumulative totals:"]}),e.jsx(n,{fileModule:A,title:"Summing Sales Data",highlightLines:[5,6,8]})]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-cyan-300",children:"AVERAGE Operation"}),e.jsx("span",{className:"px-3 py-1 bg-cyan-900/50 text-cyan-300 rounded-full text-sm font-semibold",children:"Mean Calculation"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Abhronila"}),", the class representative at Barrackpore school, needs to calculate average marks for the class:"]}),e.jsx(n,{fileModule:M,title:"Calculating Class Average",highlightLines:[5,6,8,9]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Finding Extremes: MIN & MAX"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-yellow-300",children:"MIN (Minimum Value)"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-4",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Initialization Strategy:"}),e.jsx("p",{className:"text-sm mb-3",children:"Initialize min with a very large number so first comparison works"}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded",children:"min = 999999  # Or use min = $1 for first record"})]}),e.jsx("h3",{className:"text-xl font-bold mb-4 text-red-300",children:"MAX (Maximum Value)"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Initialization Strategy:"}),e.jsx("p",{className:"text-sm mb-3",children:"Initialize max with 0 or a very small number"}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded",children:"max = 0  # Works for positive numbers"})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:L,title:"Finding Min/Max in Temperature Data",highlightLines:[5,6,7,8,12,13]}),e.jsxs("div",{className:"mt-4 bg-blue-900/20 p-4 rounded-lg border border-blue-700/50",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Real-World Scenario:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Debangshu"})," at Ichapur weather station uses this to find daily temperature extremes from hourly readings."]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Comprehensive Aggregation Example"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-emerald-300",children:"Complete Student Analysis"}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Tuhina"}),", a teacher in Shyamnagar, needs a complete analysis of her class performance including all statistics:"]}),e.jsx(n,{fileModule:E,title:"Complete Student Performance Analysis",highlightLines:[5,6,7,8,9,10,18,19,20]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-emerald-900/20 rounded-xl border border-emerald-700/50",children:[e.jsx("div",{className:"text-2xl font-bold text-emerald-300 mb-2",children:"87.5"}),e.jsx("p",{className:"text-sm text-emerald-200",children:"Average Score"})]}),e.jsxs("div",{className:"p-4 bg-red-900/20 rounded-xl border border-red-700/50",children:[e.jsx("div",{className:"text-2xl font-bold text-red-300 mb-2",children:"65"}),e.jsx("p",{className:"text-sm text-red-200",children:"Minimum Score"})]}),e.jsxs("div",{className:"p-4 bg-blue-900/20 rounded-xl border border-blue-700/50",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-300 mb-2",children:"98"}),e.jsx("p",{className:"text-sm text-blue-200",children:"Maximum Score"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Division by Zero"}),e.jsx("p",{className:"text-sm mb-2",children:"Calculating average when count is zero"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:"avg = sum / count  # ERROR if count = 0"}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:"avg = (count > 0) ? sum/count : 0"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Uninitialized Variables"}),e.jsx("p",{className:"text-sm",children:"Using variables before initialization"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:"sum += $2  # sum is undefined!"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Wrong MIN/MAX Init"}),e.jsx("p",{className:"text-sm mb-2",children:"Initializing min with 0 when all values are positive"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:"min = 0  # Will never update if all values > 0"}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Better:"}),e.jsx("code",{className:"text-xs",children:"min = $1  # Use first record's value"})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"String vs Number"}),e.jsx("p",{className:"text-sm",children:"Treating string columns as numbers"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'sum += $1  # ERROR if $1 contains "N/A"'})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Tips & Tricks"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-emerald-300",children:"Industry Best Practices"}),e.jsx("ul",{className:"space-y-3",children:["Always initialize aggregation variables in BEGIN block","Use printf in END for formatted output","Check for empty files before division operations","Use descriptive variable names (total_sales, avg_score)","Include count along with average for context","Handle edge cases (negative numbers, zero values)"].map((a,s)=>e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-emerald-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-emerald-300 text-sm",children:s+1})}),e.jsx("span",{children:a})]},s))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-cyan-300",children:"Advanced Techniques"}),e.jsx(n,{fileModule:T,title:"Group-wise Aggregation Pattern",highlightLines:[5,6,7,8,9,10]}),e.jsxs("div",{className:"mt-4 bg-cyan-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-cyan-300 mb-2",children:"Group-wise Analysis"}),e.jsx("p",{className:"text-sm",children:"This pattern allows calculating statistics per group (by class, department, etc.) by resetting variables when group changes."})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-emerald-900/30 to-cyan-900/30 border border-emerald-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-emerald-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-emerald-600 to-cyan-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-emerald-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-300",children:"Remember:"})," Aggregations transform raw data into meaningful insights. The pattern is always the same: ",e.jsx("span",{className:"text-yellow-300",children:"Initialize → Accumulate → Calculate → Report"}),". This fundamental pattern applies to everything from simple sums to complex statistical analyses."]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"Key Insight:"}),e.jsxs("p",{className:"mb-2",children:["Think of aggregation variables as ",e.jsx("span",{className:"text-emerald-300",children:"memory cells"}),"that remember information across records. They're the bridge between individual data points and overall patterns."]}),e.jsxs("ul",{className:"space-y-1 text-sm",children:[e.jsxs("li",{children:["• ",e.jsx("code",{children:"sum"})," remembers the running total"]}),e.jsxs("li",{children:["• ",e.jsx("code",{children:"count"})," remembers how many items"]}),e.jsxs("li",{children:["• ",e.jsx("code",{children:"min/max"})," remember extremes seen so far"]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in Data Processing"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: awk, Data Analysis, Statistical Computing"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Aggregation Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-emerald-300",children:"Must-Do Steps"}),e.jsx("div",{className:"space-y-3",children:["Initialize variables in BEGIN block","Update aggregations for each record","Calculate final results in END block","Handle division by zero for averages","Format output with meaningful labels","Test with sample data first"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-emerald-900/50 rounded-full flex items-center justify-center group-hover:bg-emerald-700 transition-colors duration-300",children:e.jsx("span",{className:"text-emerald-300",children:s+1})}),e.jsx("span",{children:a})]},s))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-cyan-300",children:"Common Use Cases"}),e.jsx("div",{className:"space-y-3",children:["Sales totals and averages","Student performance statistics","System resource utilization","Website traffic analysis","Inventory level tracking","Financial report generation"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-cyan-900/50 rounded-full flex items-center justify-center group-hover:bg-cyan-700 transition-colors duration-300",children:e.jsx("span",{className:"text-cyan-300",children:s+1})}),e.jsx("span",{children:a})]},s))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-cyan-900/20 to-emerald-900/20 border border-cyan-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:[`"If Swadeep's store has days with zero sales, how would you calculate the`,e.jsx("span",{className:"text-emerald-300",children:" average daily sales"}),' without getting division by zero errors?"']})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:['"How would you modify the MIN/MAX logic to also track',e.jsx("span",{className:"text-red-300",children:" which student"}),' got the highest and lowest scores?"']})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsxs("p",{className:"italic text-lg",children:['"What happens to your aggregations if the input file is',e.jsx("span",{className:"text-yellow-300",children:" sorted differently"}),'? Should aggregation results depend on sorting?"']})})]}),e.jsx("div",{className:"mt-6 p-4 bg-emerald-900/20 border border-emerald-700/50 rounded-lg",children:e.jsxs("p",{className:"text-emerald-200",children:[e.jsx("strong",{children:"Hint:"})," Start with sum and count. Once those work, add min/max. Always test with small datasets before running on large files."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 13: Aggregations Using awk (Sum, Average, Min, Max)"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Working with CSV and Delimited Files"})]})})]}),Y=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),P=`#!/bin/bash
# Basic CSV processing example
# Data: Product,Quantity,Price,Date

echo "Basic CSV Processing - Sales Report"
echo "==================================="

awk '
BEGIN {
    FS = ","  # Set field separator to comma
    total_sales = 0
    printf("%-15s %8s %10s %12s %12s\\n", 
           "Product", "Qty", "Price", "Date", "Subtotal")
    printf("%-15s %8s %10s %12s %12s\\n", 
           "-------", "---", "-----", "----", "--------")
}
NR == 1 { next }  # Skip header row
{
    quantity = $2
    price = $3
    date = $4
    subtotal = quantity * price
    total_sales += subtotal
    
    # Format output with proper alignment
    printf("%-15s %8d ₹%9.2f %12s ₹%11.2f\\n", 
           $1, quantity, price, date, subtotal)
}
END {
    printf("\\n%-15s %8s %10s %12s %12s\\n", 
           "", "", "", "", "-----------")
    printf("%-15s %8s %10s %12s ₹%11.2f\\n", 
           "TOTAL", "", "", "", total_sales)
}
' << 'EOF'
Product,Quantity,Price,Date
Laptop,5,45999.99,2024-01-15
Mouse,25,849.50,2024-01-15
Keyboard,12,1299.00,2024-01-16
Monitor,8,15499.75,2024-01-16
Tablet,15,28999.00,2024-01-17
EOF`,D=`#!/bin/bash
# Processing CSV with quoted fields containing commas

echo "Processing Quoted CSV Fields"
echo "============================="

awk '
BEGIN {
    # FPAT defines what a field looks like (not what separates them)
    # Pattern: Either non-comma sequence OR quoted string
    FPAT = "([^,]*)|(\\"[^\\"]*\\")"
    print "Number of fields per row:"
    print "-------------------------"
}
{
    # Remove quotes from fields for display
    for (i = 1; i <= NF; i++) {
        # Remove surrounding quotes if present
        gsub(/^"|"$/, "", $i)
    }
    
    printf("Row %2d: %s, %s, %s\\n", NR, $1, $2, $3)
}
' << 'EOF'
Name,Address,Age
John Doe,"123 Main St, Apt 4B",25
Jane Smith,"456 Oak Ave, Springfield",30
"Deb, Roy","789 Pine Rd, Kolkata",35
EOF`,I=`#!/bin/bash
# Handling multiple delimiter formats

echo "Multi-Delimiter CSV Processing"
echo "==============================="

# Example 1: Comma-separated
echo "1. Standard CSV (comma):"
echo "------------------------"
awk 'BEGIN {FS=","} {printf("%-10s | %-10s | %-10s\\n", $1, $2, $3)}' << 'EOF'
Product,Qty,Price
Laptop,5,45999
Mouse,25,849
EOF

echo -e "\\n2. Pipe-separated:"
echo "------------------"
awk 'BEGIN {FS="|"} {printf("%-10s | %-10s | %-10s\\n", $1, $2, $3)}' << 'EOF'
Product|Qty|Price
Laptop|5|45999
Mouse|25|849
EOF

echo -e "\\n3. Tab-separated (TSV):"
echo "------------------------"
awk 'BEGIN {FS="\\t"} {printf("%-10s | %-10s | %-10s\\n", $1, $2, $3)}' << 'EOF'
Product	Qty	Price
Laptop	5	45999
Mouse	25	849
EOF

echo -e "\\n4. Mixed delimiters (comma or semicolon):"
echo "-------------------------------------------"
awk '
BEGIN {
    # Regular expression: comma OR semicolon
    FS = "[,;]"
    print "Processing mixed-format data:"
}
{
    if (NF == 3) {
        printf("  %-10s (Qty: %2s) = ₹%6s\\n", $1, $2, $3)
    } else {
        printf("  ERROR: Expected 3 fields, got %d\\n", NF)
    }
}
' << 'EOF'
Laptop,5,45999
Mouse;25,849  # Mixed - will cause error!
Keyboard,12,1299
Monitor;8,15499
EOF`,B=`#!/bin/bash
# Real-world CSV processing with multiple challenges

echo "School Database Processing - Shyamnagar High School"
echo "==================================================="

awk '
BEGIN {
    # Try to auto-detect delimiter
    print "Processing student records..."
    print "-----------------------------"
    
    # Variables for statistics
    student_count = 0
    total_age = 0
    max_age = 0
    min_age = 100
}
NR == 1 {
    # Analyze first line to detect delimiter
    if (index($0, "|") > 0) {
        FS = "|"
        print "Detected pipe delimiter (|)"
    } else if (index($0, ",") > 0) {
        FS = ","
        print "Detected comma delimiter (,)"
    } else if (index($0, ";") > 0) {
        FS = ";"
        print "Detected semicolon delimiter (;)"
    } else {
        FS = " "  # Fallback to space
        print "Using space delimiter"
    }
    next  # Skip header
}
{
    student_count++
    
    # Clean and normalize data
    gsub(/^[ \\t]+|[ \\t]+$/, "", $1)  # Trim spaces
    gsub(/^[ \\t]+|[ \\t]+$/, "", $2)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $3)
    
    # Remove quotes if present
    gsub(/^"|"$/, "", $1)
    gsub(/^"|"$/, "", $2)
    
    # Convert age to number, handle empty values
    if ($3 == "") {
        age = 0
        missing_age_count++
    } else {
        age = $3 + 0  # Force numeric conversion
    }
    
    total_age += age
    
    # Track min/max
    if (age > max_age && age > 0) max_age = age
    if (age < min_age && age > 0) min_age = age
    
    # Format and print
    printf("%2d. %-15s | %-20s | %3d years\\n", 
           student_count, $1, $2, age)
}
END {
    print "\\nStatistics:"
    print "-----------"
    printf("Total students: %d\\n", student_count)
    if (student_count > 0 && total_age > 0) {
        printf("Average age: %.1f years\\n", total_age/student_count)
        printf("Age range: %d - %d years\\n", min_age, max_age)
    }
    if (missing_age_count > 0) {
        printf("Warning: %d records missing age data\\n", missing_age_count)
    }
}
' << 'EOF'
Name|Address|Age
"Tuhina Das"|"12 College St, Barrackpore"|17
Swadeep Roy|"45 Gopal Nagar, Naihati"|16
Abhronila Sen|"78 Station Road, Ichapur"|
"Deb, Roy"|"90 Lake Town, Kolkata"|18
Priya Sharma|"23 Park Street, Shyamnagar"|17
Rohit Verma|"56 Mall Road"|16
EOF`,z=`#!/bin/bash
# Advanced CSV processing with validation and error handling

echo "Robust CSV Processing with Validation"
echo "====================================="

awk '
BEGIN {
    FS = ","
    OFS = "|"  # Convert to pipe-separated output
    
    # Counters
    valid_records = 0
    invalid_records = 0
    warnings = 0
    
    print "Processing log file..."
    print "======================"
}
NR == 1 {
    # Store header
    header = $0
    gsub(/,/, OFS, header)  # Convert header to output format
    print "HEADER: " header
    print "-------" 
    next
}
{
    # Skip empty lines
    if (NF == 0 || $0 ~ /^[[:space:]]*$/) {
        print "WARNING: Empty line at row " NR " - Skipping"
        warnings++
        next
    }
    
    # Validate field count (expected 4 fields)
    if (NF != 4) {
        print "ERROR: Row " NR " has " NF " fields (expected 4)"
        invalid_records++
        next
    }
    
    # Clean and validate each field
    errors = ""
    
    # Field 1: Username (non-empty)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $1)
    if ($1 == "") {
        errors = errors "Empty username; "
    }
    
    # Field 2: Email (basic validation)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $2)
    if ($2 !~ /@/) {
        errors = errors "Invalid email; "
    }
    
    # Field 3: Age (numeric, 1-120)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $3)
    if ($3 !~ /^[0-9]+$/) {
        errors = errors "Age not numeric; "
    } else if ($3 < 1 || $3 > 120) {
        errors = errors "Age out of range; "
    }
    
    # Field 4: Score (numeric, 0-100)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $4)
    if ($4 !~ /^[0-9]+(\\.[0-9]+)?$/) {
        errors = errors "Score not numeric; "
    } else if ($4 < 0 || $4 > 100) {
        errors = errors "Score out of range; "
    }
    
    if (errors != "") {
        print "ERROR: Row " NR " - " errors
        invalid_records++
    } else {
        # All valid - output in pipe-separated format
        print $1, $2, $3, $4
        valid_records++
    }
}
END {
    print "\\nProcessing Complete:"
    print "===================="
    printf("Valid records:     %d\\n", valid_records)
    printf("Invalid records:   %d\\n", invalid_records)
    printf("Warnings:          %d\\n", warnings)
    printf("Success rate:      %.1f%%\\n", 
           (valid_records/(valid_records+invalid_records))*100)
}
' << 'EOF'
Username,Email,Age,Score
tuhina_das,tuhina@school.edu,17,85.5
swadeep_roy,swadeep@school.edu,16,92.0
abhronila,abhronila@college.edu,18,78.5
deb_roy,deb@work.com,35,65.0
priya,priya@gmail.com,,88.0  # Missing age
rohit,rohit@yahoo.com,25,105 # Invalid score
,empty@test.com,30,75.0      # Empty username
sam,sam@test,28,82.5         # Invalid email
EOF`,W=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-200 p-6 md:p-8 lg:p-12 font-sans dark",children:[e.jsxs("header",{className:"max-w-6xl mx-auto mb-12 relative",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-3xl blur-xl"}),e.jsxs("div",{className:`relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 \r
                    transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-900/30 \r
                    animate-[fadeIn_0.8s_ease-out]`,style:{animation:"fadeIn 0.8s ease-out"},children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent",children:"Topic 14: CSV & Delimited Files in awk"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Mastering structured data processing with field separators"})]})]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-amber-300 mb-2",children:"Core Concept"}),e.jsx("p",{className:"text-sm",children:"Field separation: CSV, TSV, custom delimiters"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-orange-300 mb-2",children:"Key Variables"}),e.jsx("p",{className:"text-sm",children:"FS (Field Separator), OFS (Output Field Separator)"})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-semibold text-yellow-300 mb-2",children:"Real-World Use"}),e.jsx("p",{className:"text-sm",children:"Data import/export, ETL pipelines, reports"})]})]})]})]}),e.jsx("style",{children:`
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
                @keyframes delimiterPulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.1); opacity: 0.8; }
                }
            `}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-amber-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Understanding Delimited Files"]}),e.jsxs("div",{className:"space-y-6 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Delimited files use specific ",e.jsx("span",{className:"text-amber-300",children:"separator characters"})," to distinguish between fields (columns). While space is awk's default separator, real-world data uses various delimiters like commas, tabs, pipes, or custom characters."]}),e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl border-l-4 border-orange-500",children:[e.jsx("h3",{className:"font-bold text-orange-300 mb-3",children:"Common Delimited File Formats"}),e.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:[{type:"CSV",delimiter:",",desc:"Comma Separated Values - Most common for spreadsheets",color:"bg-green-900/30"},{type:"TSV",delimiter:"\\t",desc:"Tab Separated Values - Common in logs and databases",color:"bg-blue-900/30"},{type:"PSV",delimiter:"|",desc:"Pipe Separated Values - Used in database exports",color:"bg-purple-900/30"},{type:"SSV",delimiter:";",desc:"Semicolon Separated - European CSV alternative",color:"bg-red-900/30"}].map((a,s)=>e.jsxs("div",{className:`p-4 rounded-lg border ${a.color} hover:scale-[1.02] transition-all duration-300`,children:[e.jsxs("div",{className:"flex justify-between items-center mb-2",children:[e.jsx("h4",{className:"font-bold text-lg text-white",children:a.type}),e.jsx("code",{className:"px-2 py-1 bg-gray-800 rounded text-sm",children:a.delimiter})]}),e.jsx("p",{className:"text-sm text-gray-300",children:a.desc})]},s))})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-orange-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"})}),"How Field Separation Works"]}),e.jsxs("div",{className:"bg-gray-900/50 p-6 rounded-xl",children:[e.jsx("div",{className:"flex justify-center mb-8",children:e.jsxs("svg",{width:"700",height:"250",className:"hover:scale-[1.02] transition-transform duration-500",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"csvGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#f59e0b",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#f97316",stopOpacity:1}})]}),e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})]}),e.jsx("rect",{x:"50",y:"50",width:"600",height:"40",rx:"8",fill:"#1f2937",stroke:"#4b5563",strokeWidth:"2"}),e.jsx("text",{x:"350",y:"30",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontWeight:"bold",children:"Raw CSV Line"}),e.jsx("text",{x:"80",y:"75",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontFamily:"monospace",children:"John"}),e.jsx("text",{x:"80",y:"95",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Field 1"}),e.jsx("text",{x:"150",y:"75",textAnchor:"middle",fill:"#f59e0b",fontSize:"16",fontWeight:"bold",children:","}),e.jsxs("circle",{cx:"150",cy:"70",r:"15",fill:"none",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"5,5",children:[e.jsx("animate",{attributeName:"r",values:"15;20;15",dur:"2s",repeatCount:"indefinite"}),e.jsx("title",{children:"Field Separator (comma)"})]}),e.jsx("text",{x:"220",y:"75",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontFamily:"monospace",children:"Doe"}),e.jsx("text",{x:"220",y:"95",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Field 2"}),e.jsx("text",{x:"290",y:"75",textAnchor:"middle",fill:"#f59e0b",fontSize:"16",fontWeight:"bold",children:","}),e.jsx("circle",{cx:"290",cy:"70",r:"15",fill:"none",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"r",values:"15;20;15",dur:"2s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("text",{x:"360",y:"75",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontFamily:"monospace",children:"25"}),e.jsx("text",{x:"360",y:"95",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Field 3"}),e.jsx("text",{x:"430",y:"75",textAnchor:"middle",fill:"#f59e0b",fontSize:"16",fontWeight:"bold",children:","}),e.jsx("circle",{cx:"430",cy:"70",r:"15",fill:"none",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"r",values:"15;20;15",dur:"2s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("text",{x:"500",y:"75",textAnchor:"middle",fill:"#fbbf24",fontSize:"14",fontFamily:"monospace",children:'"New York, NY"'}),e.jsx("text",{x:"500",y:"95",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Field 4 (quoted)"}),e.jsx("path",{d:"M350,100 L350,150",fill:"none",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"10",dur:"2s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"50",y:"180",width:"600",height:"40",rx:"8",fill:"#064e3b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"350",y:"160",textAnchor:"middle",fill:"#34d399",fontSize:"14",fontWeight:"bold",children:'After FS="," Processing'}),e.jsxs("g",{children:[e.jsx("rect",{x:"60",y:"185",width:"60",height:"30",rx:"4",fill:"#065f46",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065f46;#047857;#065f46",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"90",y:"205",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:'$1="John"'})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"140",y:"185",width:"60",height:"30",rx:"4",fill:"#065f46",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065f46;#047857;#065f46",dur:"3s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("text",{x:"170",y:"205",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:'$2="Doe"'})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"220",y:"185",width:"60",height:"30",rx:"4",fill:"#065f46",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065f46;#047857;#065f46",dur:"3s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("text",{x:"250",y:"205",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:'$3="25"'})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"300",y:"185",width:"120",height:"30",rx:"4",fill:"#065f46",className:"hover:fill-emerald-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#065f46;#047857;#065f46",dur:"3s",repeatCount:"indefinite",begin:"0.9s"})}),e.jsx("text",{x:"360",y:"205",textAnchor:"middle",fill:"#d1fae5",fontSize:"12",children:'$4="New York, NY"'}),e.jsx("text",{x:"360",y:"220",textAnchor:"middle",fill:"#86efac",fontSize:"8",children:"(comma preserved in quotes)"})]})]})}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mt-6",children:[e.jsxs("div",{className:"p-4 bg-amber-900/20 rounded-lg border border-amber-700/50",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"FS - Field Separator"}),e.jsx("p",{className:"text-sm mb-2",children:"Tells awk how to split input lines into fields"}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded",children:'BEGIN { FS = "," }  # CSV files'}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded mt-1",children:'BEGIN { FS = "\\t" }  # TSV files'})]}),e.jsxs("div",{className:"p-4 bg-orange-900/20 rounded-lg border border-orange-700/50",children:[e.jsx("h4",{className:"font-bold text-orange-300 mb-2",children:"OFS - Output Field Separator"}),e.jsx("p",{className:"text-sm mb-2",children:"Controls separator when printing multiple fields"}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded",children:'BEGIN { OFS = "|" }  # Output as PSV'}),e.jsx("code",{className:"text-xs block bg-gray-800 p-2 rounded mt-1",children:"print $1, $2, $3  # Uses OFS between fields"})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Basic CSV Processing"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-amber-300",children:"Simple CSV Reading"}),e.jsx("span",{className:"px-3 py-1 bg-amber-900/50 text-amber-300 rounded-full text-sm font-semibold",children:'FS = ","'})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Swadeep"})," from Naihati has a CSV export from his store's POS system. He needs to process sales data:"]}),e.jsx(n,{fileModule:P,title:"Basic CSV Processing with awk",highlightLines:[3,5,6,7]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-300 mb-2",children:"Input CSV Structure"}),e.jsx("pre",{className:"text-sm font-mono bg-gray-900 p-3 rounded",children:`Product,Quantity,Price,Date
Laptop,5,45999.99,2024-01-15
Mouse,25,849.50,2024-01-15
Keyboard,12,1299.00,2024-01-16`})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Key Points"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:'FS = ","'})," tells awk to split on commas"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:[e.jsx("code",{children:"$1, $2, $3"})," now refer to comma-separated columns"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Header row (",e.jsx("code",{children:"NR == 1"}),") can be skipped if needed"]})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})}),"Advanced: Quoted Fields & Escaping"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-purple-300",children:"The Quoted CSV Problem"}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg mb-6",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Problematic CSV:"}),e.jsx("pre",{className:"text-sm font-mono",children:`Name,Address,Age
John Doe,"123 Main St, Apt 4B",25
Jane Smith,"456 Oak Ave, Springfield",30`}),e.jsx("p",{className:"text-sm text-gray-400 mt-2",children:'The comma in "123 Main St, Apt 4B" should NOT be treated as a field separator!'})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Solution Approaches:"}),e.jsxs("ol",{className:"space-y-3 pl-5",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"1."}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"FPAT"})," (Field Pattern) for complex CSV"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"2."}),e.jsxs("span",{children:["Pre-process with ",e.jsx("code",{children:"sed"})," to handle quotes"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"3."}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"gawk"}),"'s ",e.jsx("code",{children:"--csv"})," option (GNU awk 4.2+)"]})]})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{fileModule:D,title:"Processing Quoted CSV Fields",highlightLines:[4,5,6,7,8]}),e.jsxs("div",{className:"mt-4 bg-purple-900/20 p-4 rounded-lg border border-purple-700/50",children:[e.jsx("h4",{className:"font-bold text-purple-300 mb-2",children:"How FPAT Works:"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"FPAT"})," defines what a field looks like rather than what separates fields. The pattern ",e.jsx("code",{children:'[^,]*|"[^"]*"'}),' means: "non-comma sequence OR quoted string".']})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Multiple & Custom Delimiters"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-blue-300",children:"Complex Data Formats"}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Abhronila"})," at Barrackpore College receives data from different systems with various delimiter formats. She needs a flexible solution:"]}),e.jsx(n,{fileModule:I,title:"Handling Multiple Delimiter Formats",highlightLines:[4,5,6,7,8,9,10]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-amber-300 mb-2",children:'FS = ","'}),e.jsx("p",{className:"text-sm",children:"Standard CSV format"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'a,b,c → $1="a", $2="b", $3="c"'})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-green-300 mb-2",children:'FS = "[:;]"'}),e.jsx("p",{className:"text-sm",children:"Colon OR semicolon"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'a:b;c → $1="a", $2="b", $3="c"'})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-300 mb-2",children:'FS = "\\\\t"'}),e.jsx("p",{className:"text-sm",children:"Tab-separated (TSV)"}),e.jsx("code",{className:"text-xs block mt-2 bg-gray-900 p-2 rounded",children:'a\\\\tb\\\\tc → $1="a", $2="b", $3="c"'})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Real-World: Student Database Processing"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/60 p-6 rounded-xl hover:bg-gray-900/80 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-300",children:"School Database Export"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-semibold",children:"Production Scenario"})]}),e.jsxs("p",{className:"mb-4",children:[e.jsx("strong",{children:"Tuhina"}),", the school administrator in Shyamnagar, needs to process student data exported from their legacy system with mixed formats:"]}),e.jsx(n,{fileModule:B,title:"School Database Processing Pipeline",highlightLines:[4,5,6,10,11,12,13,14,15]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-300 mb-2",children:"Input Challenges:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsx("span",{children:"Mixed delimiters (comma, pipe)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsx("span",{children:"Missing values (empty fields)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsx("span",{children:"Inconsistent quoting"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-400",children:"•"}),e.jsx("span",{children:"Header rows to skip"})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-800/50 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Processing Strategy:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Detect delimiter automatically"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Handle missing values gracefully"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Clean and normalize data"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-400",children:"•"}),e.jsx("span",{children:"Generate formatted reports"})]})]})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.338 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Forgot to Set FS"}),e.jsx("p",{className:"text-sm mb-2",children:"Using default space separator on CSV data"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'John,Doe,25 → $1="John,Doe,25", $2="", $3=""'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Solution:"}),e.jsx("code",{className:"text-xs",children:'BEGIN { FS = "," }'})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Commas in Quoted Fields"}),e.jsx("p",{className:"text-sm",children:"Field splitting breaks quoted fields with commas"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'"New York, NY" → $1="\\"New York", $2=" NY\\""'})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Empty/Null Fields"}),e.jsx("p",{className:"text-sm mb-2",children:"Missing values shift field numbering"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded",children:'a,,c → $1="a", $2="", $3="c"'}),e.jsxs("div",{className:"mt-2 p-2 bg-gray-800 rounded",children:[e.jsx("p",{className:"text-xs text-green-300",children:"Check:"}),e.jsx("code",{className:"text-xs",children:'if ($3 == "") print "Field 3 is empty"'})]})]}),e.jsxs("div",{className:"bg-red-900/20 border border-red-700/50 p-4 rounded-xl hover:border-red-500 transition-colors duration-300",children:[e.jsx("h4",{className:"font-bold text-red-300 mb-2",children:"Trailing Delimiters"}),e.jsx("p",{className:"text-sm",children:"Extra delimiter creates empty last field"}),e.jsx("code",{className:"text-xs block bg-gray-900 p-2 rounded mt-2",children:'a,b, → $1="a", $2="b", $3=""'})]})]})]})]}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.7s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Professional Tips & Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-amber-300",children:"Industry Best Practices"}),e.jsx(n,{fileModule:z,title:"Robust CSV Processing Script",highlightLines:[4,5,6,7,8,9,10,15,16,17]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-300 mb-2",children:"Validation Checklist"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Always check ",e.jsx("code",{children:"NF"})," (Number of Fields) for consistency"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"OFS"})," for consistent output formatting"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Handle header rows separately (",e.jsx("code",{children:"NR == 1"}),")"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Validate data types (strings vs numbers)"})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-300 mb-2",children:"Performance Tips"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300",children:"⚡"}),e.jsx("span",{children:"Set FS/OFS in BEGIN block (not per record)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300",children:"⚡"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"getline"})," for very large files"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-300",children:"⚡"}),e.jsx("span",{children:"Process files in chunks for memory efficiency"})]})]})]})]})]})]}),e.jsx("section",{className:`bg-gradient-to-br from-amber-900/30 to-orange-900/30 border border-amber-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-amber-900/30\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-amber-300",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-orange-300",children:"Remember:"})," CSV processing is 90% about understanding your data's structure. Before writing any awk code,",e.jsx("span",{className:"text-yellow-300",children:" inspect sample data"})," to identify:"]}),e.jsxs("div",{className:"bg-black/30 p-4 rounded-lg border border-gray-700",children:[e.jsx("h4",{className:"font-bold text-yellow-300 mb-2",children:"Data Inspection Checklist:"}),e.jsxs("ul",{className:"grid md:grid-cols-2 gap-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"What delimiter is used?"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"Are fields quoted?"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"Any embedded delimiters?"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"Missing/empty fields?"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"Header row present?"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{children:"Consistent field count?"})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-bold",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-gray-400",children:"27 years experience in Data Processing"}),e.jsx("p",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in | 7003756860"})]}),e.jsx("div",{className:"text-right",children:e.jsx("p",{className:"text-sm text-gray-400",children:"Skills: awk, CSV Processing, ETL, Data Migration"})})]})]})]})]})}),e.jsxs("section",{className:`bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"0.9s"},children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"CSV Processing Checklist"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-amber-300",children:"Setup & Configuration"}),e.jsx("div",{className:"space-y-3",children:["Set FS to correct delimiter (comma, tab, pipe, etc.)","Configure OFS for output formatting","Handle header row if present (NR > 1)","Validate field count consistency (check NF)","Initialize variables in BEGIN block","Test with small sample first"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-900/50 rounded-full flex items-center justify-center group-hover:bg-amber-700 transition-colors duration-300",children:e.jsx("span",{className:"text-amber-300",children:s+1})}),e.jsx("span",{children:a})]},s))})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-orange-300",children:"Data Quality & Handling"}),e.jsx("div",{className:"space-y-3",children:["Check for quoted fields with embedded delimiters","Handle empty/missing fields gracefully","Validate data types (string vs numeric)","Clean and normalize string values","Handle different character encodings","Log processing errors for debugging"].map((a,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/80 transition-colors duration-300 group",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-900/50 rounded-full flex items-center justify-center group-hover:bg-orange-700 transition-colors duration-300",children:e.jsx("span",{className:"text-orange-300",children:s+1})}),e.jsx("span",{children:a})]},s))})]})]})]}),e.jsxs("section",{className:`bg-gradient-to-br from-orange-900/20 to-amber-900/20 border border-orange-700/50 rounded-2xl p-8\r
                    transform transition-all duration-300 hover:shadow-xl hover:shadow-orange-900/20\r
                    motion-safe:animate-[slideUp_0.6s_ease-out]`,style:{animationDelay:"1s"},children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-orange-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"If Debangshu receives CSV data where some fields contain the delimiter character (like addresses with commas), how can he process it without breaking fields?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"What happens when you have a CSV file with inconsistent delimiters (some lines use comma, others use semicolon)? How would you detect and handle this?"'})}),e.jsx("div",{className:"p-4 bg-black/30 rounded-lg",children:e.jsx("p",{className:"italic text-lg",children:'"How would you convert a pipe-delimited file to CSV format while preserving any pipes that might appear within the actual data fields?"'})})]}),e.jsx("div",{className:"mt-6 p-4 bg-amber-900/20 border border-amber-700/50 rounded-lg",children:e.jsxs("p",{className:"text-amber-200",children:[e.jsx("strong",{children:"Hint:"})," Start by examining a few lines of your data with",e.jsx("code",{className:"mx-1 px-1 bg-black/50 rounded",children:"head -n 5 file.csv"}),"and",e.jsx("code",{className:"mx-1 px-1 bg-black/50 rounded",children:"cat -A file.csv"}),"(shows invisible characters)."]})})]})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800",children:e.jsxs("div",{className:"text-center text-gray-500 text-sm",children:[e.jsx("p",{children:"Topic 14: Working with CSV and Delimited Files Using awk"}),e.jsx("p",{className:"mt-2",children:"Next Topic: Pipelines - Combining grep, sed, awk"})]})})]}),q=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));export{V as T,G as a,H as b,Y as c,q as d};
