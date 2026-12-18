import{b as i,j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{S as a}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const x=`#!/bin/bash
# Basic here document example
cat <<EOF
Hello, Tuhina!
This text comes from a here document.
Line breaks are preserved.
EOF`,m=`#!/bin/bash
# Variable expansion in here documents
student="Swadeep"
city="Barrackpore"

echo "With variable expansion:"
cat <<EOF
Student: $student
City: $city
Date: $(date)
EOF

echo -e "\\nWithout variable expansion:"
cat <<'EOF'
Student: $student
City: $city
Date: $(date)
EOF`,h=`#!/bin/bash
# Here document with command substitution
# Generate a student report
student_count=25
average_score=78.5

cat <<REPORT
================================
    STUDENT PERFORMANCE REPORT
================================
Generated: $(date)
School: Naihati High School
--------------------------------
Total Students: $student_count
Average Score: $average_score
--------------------------------
Top Performers:
1. Tuhina - 95%
2. Debangshu - 92%
3. Abhronila - 89%
================================
REPORT`,g=`#!/bin/bash
# Basic here string examples

# Count characters in a string
wc -c <<< "Hello from Ichapur"

# Convert to uppercase
tr 'a-z' 'A-Z' <<< "bash scripting"

# Search for pattern
grep "script" <<< "This is about bash scripting"`,p=`#!/bin/bash
# Practical here string usage

# Simple math calculation
bc <<< "5 + 3 * 2"

# Check if string contains digits
grep -q "[0-9]" <<< "Student123" && echo "Contains numbers"

# String manipulation
rev <<< "Debangshu"  # Reverse string

# Compare two values
[[ $(bc <<< "5.5 > 3.2") -eq 1 ]] && echo "5.5 is greater"`,u=`#!/bin/bash
# Practical example: Database configuration script
# For Barrackpore College student management

DB_NAME="student_db"
TABLE_NAME="students_2024"
ADMIN_EMAIL="admin@barrackporecollege.edu"

# Generate SQL script using here document
cat <<SQL_SCRIPT
-- Database: $DB_NAME
-- Generated: $(date)
-- Admin: $ADMIN_EMAIL

CREATE DATABASE IF NOT EXISTS \\\`$DB_NAME\\\`;
USE \\\`$DB_NAME\\\`;

CREATE TABLE IF NOT EXISTS \\\`$TABLE_NAME\\\` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    department VARCHAR(50),
    enrollment_date DATE DEFAULT (CURRENT_DATE),
    email VARCHAR(100),
    phone VARCHAR(15),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample data for Shyamnagar branch
INSERT INTO \\\`$TABLE_NAME\\\` 
    (student_id, full_name, department, email, phone)
VALUES
    ('2024BC001', 'Tuhina Das', 'Computer Science', 'tuhina@student.bc.edu', '9876543210'),
    ('2024BC002', 'Swadeep Roy', 'Mathematics', 'swadeep@student.bc.edu', '9876543211'),
    ('2024BC003', 'Abhronila Sen', 'Physics', 'abhronila@student.bc.edu', '9876543212'),
    ('2024BC004', 'Debangshu Ghosh', 'Chemistry', 'debangshu@student.bc.edu', '9876543213');

-- Create indexes for better performance
CREATE INDEX idx_department ON \\\`$TABLE_NAME\\\`(department);
CREATE INDEX idx_enrollment_date ON \\\`$TABLE_NAME\\\`(enrollment_date);

-- Generate report
SELECT 
    department,
    COUNT(*) as total_students,
    MIN(enrollment_date) as first_enrollment,
    MAX(enrollment_date) as latest_enrollment
FROM \\\`$TABLE_NAME\\\`
GROUP BY department
ORDER BY total_students DESC;
SQL_SCRIPT

echo "SQL script generated successfully!"
echo "Use: mysql -u root -p < this_script.sql"`,b=()=>{const[r,d]=i.useState(!1);return i.useEffect(()=>{const n=setTimeout(()=>d(!0),100);return()=>clearTimeout(n)},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8",children:[e.jsx("style",{jsx:!0,children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulseGentle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        @keyframes highlightFlow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
      `}),e.jsxs("div",{className:s("max-w-6xl mx-auto mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]"),children:[e.jsxs("div",{className:"flex items-center space-x-4 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent",children:"Topic 20: Here Documents & Here Strings"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:"Multi-line input and inline string feeding techniques"})]})]}),e.jsx("div",{className:"bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"leading-relaxed",children:["Here Documents (",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"<<EOF"}),") and Here Strings (",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"<<<"}),") are powerful redirection features that allow feeding multi-line or single-line text directly to commands without creating temporary files. They're essential for creating self-contained scripts with embedded data."]})})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Conceptual Foundation"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-500 hover:border-blue-300 dark:hover:border-blue-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 font-bold",children:"<<"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Here Document (<< EOF)"})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Feeds multi-line input to a command until a specified delimiter is encountered. Perfect for scripts that need to include formatted text, SQL queries, or configuration blocks."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Preserves line breaks and formatting"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Variable expansion depends on quoting"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-500 hover:border-purple-300 dark:hover:border-purple-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-300 font-bold",children:"<<<"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Here String (<<<)"})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:["Feeds a single string to a command's standard input. A cleaner alternative to ",e.jsx("code",{className:"text-sm",children:'echo "text" | command'})," for simple cases."]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Single line input only"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"No delimiter needed"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 mb-8 border border-gray-300 dark:border-gray-700",children:[e.jsx("h4",{className:"text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Data Flow Visualization"}),e.jsx("div",{className:"flex flex-col items-center",children:e.jsxs("svg",{width:"100%",height:"120",className:"overflow-visible",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#3b82f6"})})}),e.jsx("rect",{x:"5%",y:"30",width:"20%",height:"60",rx:"8",fill:"#dbeafe",stroke:"#3b82f6",strokeWidth:"2",className:"hover:fill-blue-200 transition-colors duration-300"}),e.jsx("text",{x:"15%",y:"70",textAnchor:"middle",fill:"#1e40af",className:"text-sm font-semibold",children:"Script"}),e.jsx("text",{x:"15%",y:"90",textAnchor:"middle",fill:"#4b5563",className:"text-xs",children:"<< EOF"}),e.jsx("rect",{x:"35%",y:"30",width:"30%",height:"60",rx:"8",fill:"#f3f4f6",stroke:"#6b7280",strokeWidth:"2",className:"hover:fill-gray-200 transition-colors duration-300"}),e.jsx("text",{x:"50%",y:"70",textAnchor:"middle",fill:"#374151",className:"text-sm font-semibold",children:"Multi-line Text"}),e.jsx("text",{x:"50%",y:"90",textAnchor:"middle",fill:"#6b7280",className:"text-xs",children:"Until delimiter EOF"}),e.jsx("rect",{x:"75%",y:"30",width:"20%",height:"60",rx:"8",fill:"#dcfce7",stroke:"#10b981",strokeWidth:"2",className:"hover:fill-green-200 transition-colors duration-300"}),e.jsx("text",{x:"85%",y:"70",textAnchor:"middle",fill:"#065f46",className:"text-sm font-semibold",children:"Command"}),e.jsx("text",{x:"85%",y:"90",textAnchor:"middle",fill:"#047857",className:"text-xs",children:"stdin"}),e.jsx("path",{d:"M150,60 L270,60",stroke:"#3b82f6",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})})]})})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[200ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Here Document Syntax & Examples"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Basic Here Document"}),e.jsx(a,{fileModule:x,title:"Simple Here Document",highlightLines:[2,3,4,5,6,7]}),e.jsxs("div",{className:"mt-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4 border border-blue-200 dark:border-blue-700",children:[e.jsx("p",{className:"text-blue-800 dark:text-blue-300 font-medium mb-2",children:"Output Explanation:"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded p-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"Hello, Tuhina!"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"This text comes from a here document."}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"Line breaks are preserved."})]})]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Variable Expansion in Here Docs"}),e.jsx(a,{fileModule:m,title:"Variable Expansion",highlightLines:[2,3,4,5,6,7,8,9,10]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700",children:[e.jsxs("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Important: Quoting the Delimiter"]}),e.jsxs("div",{className:"space-y-2 text-sm",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded mr-3",children:"<< EOF"}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300",children:"Variables expand"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded mr-3",children:'<< "EOF"'}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300",children:"Variables expand (same as above)"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded mr-3",children:"<< 'EOF'"}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300",children:"No variable expansion (literal text)"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded mr-3",children:"<< EOF"}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300",children:"No variable expansion (backslash escapes)"})]})]})]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Here Document with Command Substitution"}),e.jsx(a,{fileModule:h,title:"Dynamic Here Document",highlightLines:[2,3,4,5,6,7,8]}),e.jsx("div",{className:"mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700",children:e.jsx("p",{className:"text-green-800 dark:text-green-300 font-medium mb-2",children:"Real-world Use: Abhronila uses this pattern to generate dynamic SQL scripts for student data processing in Naihati schools."})})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[300ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Here String Examples"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Basic Here String"}),e.jsx(a,{fileModule:g,title:"Here String Usage",highlightLines:[1,2,3]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Here String vs Echo Pipeline"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Here String (Preferred)"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-3 rounded",children:'grep "pattern" <<< "search text"'}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["• No subshell created",e.jsx("br",{}),"• More efficient",e.jsx("br",{}),"• Cleaner syntax"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Echo Pipeline (Older Style)"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-3 rounded",children:'echo "search text" | grep "pattern"'}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["• Creates subshell",e.jsx("br",{}),"• Extra process overhead",e.jsx("br",{}),"• More verbose"]})]})]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Practical Here String Usage"}),e.jsx(a,{fileModule:p,title:"Math with Here Strings",highlightLines:[1,2,3,4,5,6]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[400ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-indigo-700 dark:text-indigo-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"Practical Application"]}),e.jsx(a,{fileModule:u,title:"Database Configuration Script",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl p-6 border border-indigo-200 dark:border-indigo-700",children:[e.jsx("h4",{className:"text-lg font-bold text-indigo-800 dark:text-indigo-300 mb-3",children:"Scenario: Barrackpore College Student Database"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Debangshu needs to create MySQL configuration for 500 students across different departments. Using here documents allows him to:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 text-sm",children:"1"})}),e.jsx("span",{children:"Embed SQL directly in the script"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 text-sm",children:"2"})}),e.jsx("span",{children:"Use variables for dynamic table names"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 text-sm",children:"3"})}),e.jsx("span",{children:"Generate reports with proper formatting"})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[500ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-xl p-5 border border-red-200 dark:border-red-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Pitfall 1: Incorrect Delimiter Spacing"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:"cat <<  EOF   # Wrong: Extra spaces"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:"cat <<EOF     # Correct: No spaces"})]}),e.jsx("p",{className:"text-red-700 dark:text-red-400 mt-2 text-sm",children:"Many students in Shyamnagar make this mistake when first learning here documents."})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-200 dark:border-amber-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Pitfall 2: Tabs vs Spaces"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-amber-100 dark:bg-amber-900 p-2 rounded",children:["cat <<-EOF",e.jsx("br",{}),"↹Text with tabs","  ",e.jsx("br",{}),"EOF"]}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400 text-sm",children:["Use ",e.jsx("code",{className:"text-sm",children:"<<-EOF"})," to allow leading tabs (not spaces!) for indentation."]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Pitfall 3: Delimiter in Text"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:["cat <<EOF",e.jsx("br",{}),"Text with EOF inside","  ",e.jsx("br",{}),"EOF  # Premature termination!"]}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:["Solution: Use unique delimiters like ",e.jsx("code",{className:"text-sm",children:"_EOF_"})," or ",e.jsx("code",{className:"text-sm",children:"END_CONFIG"})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[600ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Naming Conventions"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use uppercase delimiters: ",e.jsx("code",{className:"text-sm",children:"EOF, END, STOP"})]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Add prefix for context: ",e.jsx("code",{className:"text-sm",children:"SQL_EOF, CONFIG_END"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Performance Tips"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Use here strings instead of echo | pipe"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Keep here documents under 100 lines for readability"})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[700ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-6 border border-purple-300 dark:border-purple-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-purple-800 dark:text-purple-300",children:"Teacher's Note"}),e.jsx("p",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Sukanta Hui • 27 years experience • Programming Languages, RDBMS"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Professional Insight:"})," In my 27 years of teaching students across Ichapur and Barrackpore, I've seen here documents transform messy scripts into clean, maintainable code. The key is understanding",e.jsx("em",{children:"when"})," to use them versus external files."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Remember This:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-purple-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["Here documents are ",e.jsx("strong",{children:"in-memory"})," - great for small to medium text blocks"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-purple-500 mt-2 mr-3 flex-shrink-0"}),e.jsx("span",{children:"For large data (>1000 lines), use external files for better performance"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-purple-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["The delimiter must be alone on its own line, with no leading spaces (unless using ",e.jsx("code",{className:"text-sm",children:"<<-"}),")"]})]})]})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Pro Tip:"})," When debugging scripts with here documents, add ",e.jsx("code",{className:"text-sm",children:"set -x"}),"to see how the document is being passed to commands. This helped Swadeep debug a complex database migration script."]})]}),e.jsx("div",{className:"mt-4 pt-4 border-t border-purple-200 dark:border-purple-700",children:e.jsx("p",{className:"text-sm text-purple-700 dark:text-purple-400",children:"Email: sukantahui@codernaccotax.co.in • Mobile: 7003756860"})})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[800ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"What You Should Remember"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Syntax Rules"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-sm",children:"<<DELIMITER"})," vs ",e.jsx("code",{className:"text-sm",children:'<<< "string"'})]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Quoting Matters"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-sm",children:"<<'EOF'"})," prevents expansion, ",e.jsx("code",{className:"text-sm",children:"<<EOF"})," allows it"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"When to Use Which"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Multi-line: Here Document",e.jsx("br",{}),"Single line: Here String"]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-400 font-bold",children:"4"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Common Pitfall"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Delimiter matching is case-sensitive and must be alone on its line"})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[900ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-300 dark:border-cyan-700",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-800 dark:text-cyan-300 mb-4 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you use a here document with a command that doesn't read from stdin? Try ",e.jsx("code",{className:"text-sm",children:"ls <<EOF"})," and see what occurs."]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing this:"})," In the variable expansion example, what if you change",e.jsx("code",{className:"text-sm",children:"<<EOF"})," to ",e.jsxs("code",{className:"text-sm",children:[" ","<<'EOF'"]}),"? How does the output differ for students like Tuhina and Debangshu?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," When would you choose a here document over a separate configuration file for the Barrackpore College student management system?"]})]})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1000ms]"),children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300",children:"Professional Tips & Tricks"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Performance Hack"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Use here strings instead of echo pipelines. For example, ",e.jsx("code",{className:"text-sm",children:'bc <<< "5+3"'}),"is faster than ",e.jsx("code",{className:"text-sm",children:'echo "5+3" | bc'}),"."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),"Debugging Trick"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["To see what's being passed, use ",e.jsx("code",{className:"text-sm",children:"cat -A <<EOF"})," to show invisible characters like tabs and line endings."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-purple-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Production Tip"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["For configuration scripts in Shyamnagar schools, I use descriptive delimiters like",e.jsx("code",{className:"text-sm",children:"END_STUDENT_CONFIG"})," to make scripts self-documenting."]})]})]})]})]}),e.jsx("div",{className:s("max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1100ms]"),children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Topic 20: Here Documents & Here Strings"}),e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{className:"px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-300",children:"Previous: Redirection"}),e.jsx("button",{className:"px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-300",children:"Next: Process Management"})]})]})})]})},z=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`#!/bin/bash
# Basic process monitoring script
# For Barrackpore College server monitoring

echo "=== System Process Monitor ==="
echo "Generated: $(date)"
echo "=============================="

# 1. Show top 10 CPU-consuming processes
echo -e "\\n🔍 Top 10 CPU Consumers:"
ps aux --sort=-%cpu | head -11

# 2. Show top 10 memory-consuming processes  
echo -e "\\n💾 Top 10 Memory Consumers:"
ps aux --sort=-%mem | head -11

# 3. Check specific service status
echo -e "\\n🔧 Service Status:"
services=("nginx" "mysql" "redis" "postgres")
for service in "\${services[@]}"; do
    if pgrep -x "$service" > /dev/null; then
        echo "✅ $service: RUNNING (PID: $(pgrep -x $service))"
    else
        echo "❌ $service: STOPPED"
    fi
done

# 4. Zombie process check
zombies=$(ps aux | awk '$8=="Z" {print $2}')
if [ -n "$zombies" ]; then
    echo -e "\\n🧟 Zombie Processes Found:"
    echo "$zombies"
else
    echo -e "\\n✅ No zombie processes"
fi

# 5. System load average
echo -e "\\n📊 System Load:"
uptime | awk -F'load average:' '{print $2}'`,j=`#!/bin/bash
# Parallel job execution with wait
# Used by Tuhina for batch student data processing

echo "Starting parallel data processing jobs..."

# Start multiple background jobs
echo "Job 1: Processing mathematics data..."
process_math.sh &
job1_pid=$!

echo "Job 2: Processing physics data..."
process_physics.sh &
job2_pid=$!

echo "Job 3: Processing chemistry data..."
process_chemistry.sh &
job3_pid=$!

echo "Job 4: Generating reports..."
generate_reports.sh &
job4_pid=$!

echo -e "\\nAll jobs started in background."
echo "Job PIDs: $job1_pid, $job2_pid, $job3_pid, $job4_pid"

# Wait for all jobs to complete
echo -e "\\n⏳ Waiting for all jobs to complete..."
wait $job1_pid
math_exit=$?

wait $job2_pid
physics_exit=$?

wait $job3_pid
chemistry_exit=$?

wait $job4_pid
report_exit=$?

# Check results
echo -e "\\n📋 Job Results:"
echo "Mathematics: $([ $math_exit -eq 0 ] && echo "✅ Success" || echo "❌ Failed")"
echo "Physics: $([ $physics_exit -eq 0 ] && echo "✅ Success" || echo "❌ Failed")"
echo "Chemistry: $([ $chemistry_exit -eq 0 ] && echo "✅ Success" || echo "❌ Failed")"
echo "Reports: $([ $report_exit -eq 0 ] && echo "✅ Success" || echo "❌ Failed")"

# Final status
if [ $math_exit -eq 0 ] && [ $physics_exit -eq 0 ] && [ $chemistry_exit -eq 0 ] && [ $report_exit -eq 0 ]; then
    echo -e "\\n🎉 All jobs completed successfully!"
else
    echo -e "\\n⚠️ Some jobs failed. Check logs for details."
    exit 1
fi`,k=`#!/bin/bash
# Graceful shutdown with signal handling
# For Naihati High School database maintenance

# Trap signals for graceful shutdown
trap 'cleanup_and_exit' SIGTERM SIGINT SIGQUIT

cleanup_and_exit() {
    echo -e "\\n⚠️ Received shutdown signal"
    echo "Stopping database connections..."
    
    # Gracefully stop background processes
    if [ -n "$backup_pid" ]; then
        echo "Stopping backup process (PID: $backup_pid)..."
        kill -TERM $backup_pid 2>/dev/null
        wait $backup_pid 2>/dev/null
    fi
    
    if [ -n "$index_pid" ]; then
        echo "Stopping index process (PID: $index_pid)..."
        kill -TERM $index_pid 2>/dev/null
        wait $index_pid 2>/dev/null
    fi
    
    echo "Closing database connections..."
    # Actual cleanup code here
    sleep 2
    
    echo "✅ Cleanup complete. Exiting."
    exit 0
}

# Main process
echo "Starting database maintenance..."

# Start background tasks
echo "1. Starting database backup..."
backup_database.sh &
backup_pid=$!

echo "2. Starting index optimization..."
optimize_indexes.sh &
index_pid=$!

echo "3. Starting log rotation..."
rotate_logs.sh &
log_pid=$!

echo -e "\\n📊 Process Status:"
echo "Backup PID: $backup_pid"
echo "Index PID: $index_pid"
echo "Log PID: $log_pid"

# Wait for all processes
echo -e "\\n⏳ Monitoring processes..."
wait $backup_pid
backup_status=$?

wait $index_pid
index_status=$?

wait $log_pid
log_status=$?

echo -e "\\n✅ Maintenance completed"
exit 0`,N=`#!/bin/bash
# Advanced process monitoring with alerts
# Used by Swadeep for Ichapur school server

threshold_cpu=80
threshold_mem=70
log_file="/var/log/process_monitor.log"

log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> "$log_file"
}

check_processes() {
    echo "=== Advanced Process Monitor ==="
    echo "Time: $(date)"
    echo "CPU Threshold: \${threshold_cpu}%"
    echo "Memory Threshold: \${threshold_mem}%"
    echo "================================"
    
    # Check high CPU processes
    high_cpu=$(ps aux --sort=-%cpu | awk -v threshold=$threshold_cpu 'NR>1 && $3 > threshold')
    if [ -n "$high_cpu" ]; then
        echo -e "\\n⚠️ HIGH CPU PROCESSES:"
        echo "$high_cpu"
        log_message "High CPU alert: $high_cpu"
        
        # Optional: Send notification
        # echo "High CPU alert" | mail -s "Server Alert" admin@school.edu
    fi
    
    # Check high memory processes
    high_mem=$(ps aux --sort=-%mem | awk -v threshold=$threshold_mem 'NR>1 && $4 > threshold')
    if [ -n "$high_mem" ]; then
        echo -e "\\n⚠️ HIGH MEMORY PROCESSES:"
        echo "$high_mem"
        log_message "High memory alert: $high_mem"
    fi
    
    # Process count by user
    echo -e "\\n👤 Processes per user:"
    ps -eo user= | sort | uniq -c | sort -rn | head -5
    
    # Long running processes
    echo -e "\\n⏱️ Long running processes (>30 minutes):"
    ps -eo pid,etime,cmd | awk '$2 ~ /^[0-9]+:[0-9]+:[0-9]+/ {print $0}' | head -5
    
    # Orphaned processes (PPID = 1 but not init/systemd)
    echo -e "\\n👻 Orphaned processes check:"
    ps -eo pid,ppid,cmd | awk '$2 == 1 && $3 !~ /^\\[/ {print $0}' | head -5
}

# Run check every 5 minutes in background
while true; do
    check_processes
    echo -e "\\nSleeping for 300 seconds...\\n"
    sleep 300
done`,y=`#!/bin/bash
# Production service manager
# For Barrackpore College web services

SERVICES=("web_server" "api_service" "cache_service" "database_proxy")
LOG_DIR="/var/log/services"
PID_DIR="/var/run/services"

# Create directories if they don't exist
mkdir -p "$LOG_DIR" "$PID_DIR"

start_service() {
    local service=$1
    local script="./\${service}.sh"
    
    if [ ! -f "$script" ]; then
        echo "❌ Script not found: $script"
        return 1
    fi
    
    if [ -f "\${PID_DIR}/\${service}.pid" ]; then
        local pid=$(cat "\${PID_DIR}/\${service}.pid")
        if kill -0 "$pid" 2>/dev/null; then
            echo "⚠️ $service is already running (PID: $pid)"
            return 0
        fi
    fi
    
    echo "🚀 Starting $service..."
    nohup "$script" > "\${LOG_DIR}/\${service}.log" 2>&1 &
    local pid=$!
    
    echo $pid > "\${PID_DIR}/\${service}.pid"
    echo "✅ $service started with PID: $pid"
    return 0
}

stop_service() {
    local service=$1
    
    if [ ! -f "\${PID_DIR}/\${service}.pid" ]; then
        echo "⚠️ $service is not running (no PID file)"
        return 0
    fi
    
    local pid=$(cat "\${PID_DIR}/\${service}.pid")
    
    echo "🛑 Stopping $service (PID: $pid)..."
    
    # Try graceful shutdown first
    if kill -0 "$pid" 2>/dev/null; then
        kill -TERM "$pid"
        
        # Wait for graceful shutdown
        local timeout=30
        while kill -0 "$pid" 2>/dev/null && [ $timeout -gt 0 ]; do
            sleep 1
            ((timeout--))
        done
        
        # Force kill if still running
        if kill -0 "$pid" 2>/dev/null; then
            echo "⚠️ Force killing $service..."
            kill -KILL "$pid"
            sleep 2
        fi
    fi
    
    rm -f "\${PID_DIR}/\${service}.pid"
    echo "✅ $service stopped"
}

check_service() {
    local service=$1
    
    if [ ! -f "\${PID_DIR}/\${service}.pid" ]; then
        echo "❌ $service: NOT RUNNING (no PID file)"
        return 1
    fi
    
    local pid=$(cat "\${PID_DIR}/\${service}.pid")
    
    if kill -0 "$pid" 2>/dev/null; then
        echo "✅ $service: RUNNING (PID: $pid)"
        # Check memory usage
        local mem_usage=$(ps -p "$pid" -o %mem= 2>/dev/null || echo "N/A")
        echo "   Memory usage: \${mem_usage}%"
        return 0
    else
        echo "❌ $service: STOPPED (stale PID file)"
        rm -f "\${PID_DIR}/\${service}.pid"
        return 1
    fi
}

case "$1" in
    start)
        echo "Starting all services..."
        for service in "\${SERVICES[@]}"; do
            start_service "$service" &
        done
        wait
        echo "All services started"
        ;;
    stop)
        echo "Stopping all services..."
        for service in "\${SERVICES[@]}"; do
            stop_service "$service"
        done
        echo "All services stopped"
        ;;
    restart)
        echo "Restarting all services..."
        for service in "\${SERVICES[@]}"; do
            stop_service "$service"
            start_service "$service" &
        done
        wait
        echo "All services restarted"
        ;;
    status)
        echo "Service Status:"
        for service in "\${SERVICES[@]}"; do
            check_service "$service"
        done
        ;;
    *)
        echo "Usage: $0 {start|stop|restart|status}"
        exit 1
        ;;
esac`,v=()=>{const[r,d]=i.useState(!1),[n,o]=i.useState("ps");return i.useEffect(()=>{const t=setTimeout(()=>d(!0),100);return()=>clearTimeout(t)},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8",children:[e.jsx("style",{jsx:!0,children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes processFlow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes pulseSignal {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      `}),e.jsxs("div",{className:s("max-w-6xl mx-auto mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]"),children:[e.jsxs("div",{className:"flex items-center space-x-4 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent",children:"Topic 21: Process Management"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:"Monitoring, controlling, and managing system processes like a professional"})]})]}),e.jsx("div",{className:"bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"leading-relaxed",children:["Process management is the art of creating, monitoring, and controlling processes in Unix/Linux systems. From simple background jobs (",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"&"}),") to sophisticated signal handling with ",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"kill"}),"and ",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"wait"}),", mastering these tools is essential for any shell scripter working with long-running tasks, parallel execution, or resource management."]})})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Process Lifecycle & States"]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 mb-8 shadow-lg border border-gray-200 dark:border-gray-700",children:[e.jsx("div",{className:"flex flex-col items-center",children:e.jsxs("svg",{width:"100%",height:"200",className:"overflow-visible",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10b981"})}),e.jsxs("linearGradient",{id:"processGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#059669"})]})]}),e.jsxs("g",{className:"hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"5%",y:"30",width:"20%",height:"40",rx:"8",fill:"#dcfce7",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"15%",y:"55",textAnchor:"middle",fill:"#065f46",className:"text-sm font-semibold",children:"Created"}),e.jsx("text",{x:"15%",y:"70",textAnchor:"middle",fill:"#047857",className:"text-xs",children:"Forked"})]}),e.jsxs("g",{className:"hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"30%",y:"30",width:"20%",height:"40",rx:"8",fill:"#fef3c7",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"40%",y:"55",textAnchor:"middle",fill:"#92400e",className:"text-sm font-semibold",children:"Running"}),e.jsx("text",{x:"40%",y:"70",textAnchor:"middle",fill:"#b45309",className:"text-xs",children:"CPU Active"})]}),e.jsxs("g",{className:"hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"55%",y:"30",width:"20%",height:"40",rx:"8",fill:"#dbeafe",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"65%",y:"55",textAnchor:"middle",fill:"#1e40af",className:"text-sm font-semibold",children:"Sleeping"}),e.jsx("text",{x:"65%",y:"70",textAnchor:"middle",fill:"#1d4ed8",className:"text-xs",children:"Waiting"})]}),e.jsxs("g",{className:"hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"80%",y:"30",width:"15%",height:"40",rx:"8",fill:"#fee2e2",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("text",{x:"87.5%",y:"55",textAnchor:"middle",fill:"#991b1b",className:"text-sm font-semibold",children:"Zombie"}),e.jsx("text",{x:"87.5%",y:"70",textAnchor:"middle",fill:"#dc2626",className:"text-xs",children:"Exited"})]}),e.jsx("path",{d:"M130,50 L210,50",stroke:"#10b981",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M270,50 L350,50",stroke:"#10b981",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M410,50 L480,50",stroke:"#10b981",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"1s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"30%",y:"120",width:"40%",height:"40",rx:"8",fill:"#f5f3ff",stroke:"#8b5cf6",strokeWidth:"2"}),e.jsx("text",{x:"50%",y:"145",textAnchor:"middle",fill:"#5b21b6",className:"text-sm font-semibold",children:"Background Job (&)"}),e.jsx("text",{x:"50%",y:"160",textAnchor:"middle",fill:"#7c3aed",className:"text-xs",children:"Running detached"}),e.jsx("circle",{cx:"50%",cy:"120",r:"8",fill:"#8b5cf6",children:e.jsx("animate",{attributeName:"opacity",values:"1;0.5;1",dur:"2s",repeatCount:"indefinite"})})]})}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2",children:"Process ID (PID)"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Unique identifier assigned to each process. View with ",e.jsx("code",{className:"text-sm",children:"ps"})," or ",e.jsx("code",{className:"text-sm",children:"echo $$"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"Parent PID (PPID)"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["The PID of the process that created this process. View with ",e.jsx("code",{className:"text-sm",children:"ps -f"}),"."]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[200ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Essential Process Commands"]}),e.jsx("div",{className:"flex space-x-2 mb-6 overflow-x-auto",children:["ps","top","kill","wait","jobs","&"].map(t=>e.jsx("button",{onClick:()=>o(t),className:s("px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap",n===t?"bg-emerald-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:t==="&"?"Background (&)":t},t))}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700",children:[n==="ps"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"ps - Process Status"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Displays information about active processes. Essential for monitoring what's running on your system."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"ps"}),e.jsx("span",{children:"Basic process list for current terminal"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"ps aux"}),e.jsx("span",{children:"All processes with detailed information (BSD style)"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"ps -ef"}),e.jsx("span",{children:"All processes with full format (System V style)"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"ps -p PID"}),e.jsx("span",{children:"Check specific process by PID"})]})]}),e.jsxs("div",{className:"mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Real Example in Barrackpore Lab"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Tuhina uses ",e.jsx("code",{className:"text-sm",children:"ps aux | grep python"})," to find all Python processes running on the college server before deploying new scripts."]})]})]}),n==="top"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"top - Real-time Process Monitor"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Interactive command that provides a dynamic real-time view of system processes, CPU, and memory usage."}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Interactive Commands"}),e.jsxs("ul",{className:"space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("code",{className:"text-xs",children:"k"})," - Kill a process"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-xs",children:"r"})," - Renice a process"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-xs",children:"P"})," - Sort by CPU"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-xs",children:"M"})," - Sort by memory"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-xs",children:"q"})," - Quit"]})]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"Batch Mode"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"top -b -n 1 > process_snapshot.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Swadeep uses this for automated monitoring of the Ichapur school server."})]})]})]}),n==="kill"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"kill - Send Signals to Processes"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sends signals to processes to terminate, pause, or resume execution. Different signals have different effects."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-red-100 dark:bg-red-900 px-3 py-1 rounded mr-3",children:"kill -9 PID"}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-red-700 dark:text-red-300",children:"SIGKILL (9)"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Forceful termination - cannot be caught or ignored"})]})]}),e.jsxs("div",{className:"flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-green-100 dark:bg-green-900 px-3 py-1 rounded mr-3",children:"kill -15 PID"}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-green-700 dark:text-green-300",children:"SIGTERM (15)"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Graceful termination - allows cleanup"})]})]}),e.jsxs("div",{className:"flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded mr-3",children:"kill -STOP PID"}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-blue-700 dark:text-blue-300",children:"SIGSTOP"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Pause process execution"})]})]})]})]}),n==="wait"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"wait - Synchronize Process Execution"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Waits for background processes to complete before continuing. Essential for script synchronization."}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Basic Usage"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-3 rounded",children:`#!/bin/bash
sleep 10 &
sleep_pid=$!
echo "Waiting for sleep to finish..."
wait $sleep_pid
echo "All done!"`})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-teal-800 dark:text-teal-300 mb-2",children:"Real-world Scenario"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Abhronila uses ",e.jsx("code",{className:"text-sm",children:"wait"})," in backup scripts to ensure database dump completes before starting file compression at Naihati High School."]})]})]})]}),n==="jobs"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"jobs - Manage Background Jobs"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Lists and manages jobs running in the background of the current shell session."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"jobs"}),e.jsx("span",{children:"List all background jobs"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"fg %1"}),e.jsx("span",{children:"Bring job 1 to foreground"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"bg %2"}),e.jsx("span",{children:"Send job 2 to background"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded mr-3",children:"kill %3"}),e.jsx("span",{children:"Terminate job 3"})]})]})]}),n==="&"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"Background Execution (&)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Runs a command in the background, allowing the shell to continue processing without waiting."}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Basic Syntax"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-3 rounded",children:`# Run command in background
long_running_task.sh &

# Run multiple commands in parallel
process_data.sh &
generate_report.sh &
send_email.sh &

# Store the PID
backup_script.sh &
backup_pid=$!`})]}),e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-indigo-800 dark:text-indigo-300 mb-2",children:"Important Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Background jobs will be terminated when you log out unless you use ",e.jsx("code",{className:"text-sm",children:"nohup"}),"or ",e.jsx("code",{className:"text-sm",children:"disown"})," to detach them from the terminal."]})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[300ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"Practical Script Examples"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Process Monitoring Script"}),e.jsx(a,{fileModule:f,title:"System Process Monitor",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15]}),e.jsxs("div",{className:"mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-lg border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h4",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2",children:"Use Case: Shyamnagar Server"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Debangshu runs this script daily to monitor critical services on the college web server. It helps identify memory leaks and hung processes before they affect students."})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Job Control Script"}),e.jsx(a,{fileModule:j,title:"Parallel Job Execution",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Signal Handling Script"}),e.jsx(a,{fileModule:k,title:"Graceful Process Termination",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[400ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})}),"Advanced Monitoring Techniques"]}),e.jsx(a,{fileModule:N,title:"Advanced Process Monitor",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Process Trees"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"pstree -p"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Visualize parent-child relationships"})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Resource Limits"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"ulimit -a"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"View system resource limits per process"})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Process Priority"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"nice -n 10 script.sh"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Run with adjusted priority (-20 to 19)"})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[500ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Production-Ready Script"]}),e.jsx(a,{fileModule:y,title:"Production Service Manager",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border border-purple-200 dark:border-purple-700",children:[e.jsx("h4",{className:"text-lg font-bold text-purple-800 dark:text-purple-300 mb-3",children:"Scenario: Barrackpore College Web Services"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"This script manages multiple web services for the college portal. Swadeep uses it to:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 text-sm",children:"1"})}),e.jsx("span",{children:"Start all services in parallel for faster boot time"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 text-sm",children:"2"})}),e.jsx("span",{children:"Monitor service health and restart if failed"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 text-sm",children:"3"})}),e.jsx("span",{children:"Gracefully stop services during maintenance"})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[600ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-xl p-5 border border-red-200 dark:border-red-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Pitfall 1: Zombie Processes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"text-red-700 dark:text-red-400",children:"When parent doesn't wait for child process termination"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:`# Creates zombie if parent doesn't wait
./child_process.sh &
# Missing: wait $!`}),e.jsxs("p",{className:"text-red-700 dark:text-red-400 text-sm",children:[e.jsx("strong",{children:"Solution:"})," Always use ",e.jsx("code",{className:"text-sm",children:"wait"})," or implement signal handlers"]})]})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-200 dark:border-amber-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Pitfall 2: kill -9 Abuse"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400",children:"Using SIGKILL when SIGTERM would be sufficient"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/30 rounded",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"kill -9 PID"}),e.jsxs("p",{className:"text-xs text-red-600 dark:text-red-400 mt-1",children:["• No cleanup possible",e.jsx("br",{}),"• Resource leaks"]})]}),e.jsxs("div",{className:"p-3 bg-green-50 dark:bg-green-900/30 rounded",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"kill -15 PID"}),e.jsxs("p",{className:"text-xs text-green-600 dark:text-green-400 mt-1",children:["• Graceful shutdown",e.jsx("br",{}),"• Cleanup handlers run"]})]})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Pitfall 3: Background Job Limitations"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:`# This job dies when terminal closes
./long_job.sh &`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:`# Survives terminal closure
nohup ./long_job.sh &`}),e.jsx("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:"Students in Ichapur often lose their background jobs when SSH session drops."})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[700ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Process Safety"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Always trap SIGTERM for graceful shutdown"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Store PIDs in variables for later reference"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-sm",children:"wait"})," to prevent zombies"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Monitoring Guidelines"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Monitor CPU and memory with ",e.jsx("code",{className:"text-sm",children:"ps aux --sort=-%cpu"})]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-sm",children:"timeout"})," for runaway processes"]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Log process activities for debugging"})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[800ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/30 dark:to-emerald-900/30 rounded-2xl p-6 border border-teal-300 dark:border-teal-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-teal-800 dark:text-teal-300",children:"Teacher's Note"}),e.jsx("p",{className:"text-sm text-teal-600 dark:text-teal-400",children:"Sukanta Hui • 27 years experience • Operating Systems, Web Development"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Professional Insight:"})," In my decades of teaching students from Barrackpore to Shyamnagar, I've seen process management make or break production systems. The difference between a junior and senior developer is often how they handle process lifecycle."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Critical Knowledge:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-teal-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-sm",children:"kill -9"})," should be your ",e.jsx("em",{children:"last"})," resort, not your first choice"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-teal-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["Background jobs (",e.jsx("code",{className:"text-sm",children:"&"}),") are tied to your terminal session - use ",e.jsx("code",{className:"text-sm",children:"nohup"})," or ",e.jsx("code",{className:"text-sm",children:"screen"})," for long-running tasks"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-teal-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["Always check process return codes with ",e.jsx("code",{className:"text-sm",children:"wait"})," to detect failures"]})]})]})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Pro Tip:"})," When Tuhina manages the college database server, she uses",e.jsx("code",{className:"text-sm",children:" ps -eo pid,ppid,cmd,%mem,%cpu --sort=-%mem"})," to identify memory-hungry processes. This single command has prevented three server crashes this semester."]})]}),e.jsx("div",{className:"mt-4 pt-4 border-t border-teal-200 dark:border-teal-700",children:e.jsx("p",{className:"text-sm text-teal-700 dark:text-teal-400",children:"Email: sukantahui@codernaccotax.co.in • Mobile: 7003756860"})})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[900ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"What You Should Remember"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Process States"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Running, Sleeping, Zombie, Stopped"})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Essential Commands"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"ps, top, kill, jobs, bg, fg, wait"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Background Jobs"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Use ",e.jsx("code",{className:"text-sm",children:"&"}),", manage with ",e.jsx("code",{className:"text-sm",children:"jobs"})]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-400 font-bold",children:"4"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Signal Priority"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"SIGTERM (15) before SIGKILL (9)"})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1000ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-300 dark:border-cyan-700",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-800 dark:text-cyan-300 mb-4 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you run ",e.jsx("code",{className:"text-sm",children:"sleep 60 &"}),"and then immediately close your terminal? Why does the process sometimes continue and sometimes die?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing this:"})," In the production script example, what if Abhronila changes the signal from ",e.jsx("code",{className:"text-sm",children:"SIGTERM"})," to ",e.jsx("code",{className:"text-sm",children:"SIGKILL"})," for stopping services? What could break in the Ichapur school portal?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," How would you modify the process monitoring script to alert Debangshu when any service uses more than 80% CPU for more than 5 minutes?"]})]})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1100ms]"),children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300",children:"Professional Tips & Tricks"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Process Tree Hack"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Kill an entire process tree:",e.jsx("code",{className:"text-sm block mt-1",children:"pkill -TERM -P $parent_pid"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),"Monitoring Shortcut"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Watch processes in real-time:",e.jsx("code",{className:"text-sm block mt-1",children:"watch -n 2 'ps aux --sort=-%cpu | head -20'"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-purple-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Production Trick"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["For critical services in Barrackpore, I use:",e.jsx("code",{className:"text-sm block mt-1",children:"timeout 300 ./critical_script.sh"})]})]})]})]})]}),e.jsx("div",{className:s("max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1200ms]"),children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Topic 21: Process Management"}),e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{className:"px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors duration-300",children:"Previous: Here Documents"}),e.jsx("button",{className:"px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-300",children:"Next: Command-line Option Parsing"})]})]})})]})},H=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),w=`#!/bin/bash
# Basic getopts example for Barrackpore College scripts

# Default values
INPUT_FILE=""
OUTPUT_FILE="output.txt"
VERBOSE=0

# Help function
usage() {
    echo "Usage: $0 [-f input_file] [-o output_file] [-v] [arguments...]"
    echo "Options:"
    echo "  -f FILE    Input file (required)"
    echo "  -o FILE    Output file (default: output.txt)"
    echo "  -v         Verbose mode"
    echo "  -h         Show this help message"
    echo ""
    echo "Example: $0 -f students.csv -o report.txt -v"
    exit 1
}

# Parse command line options
while getopts ":f:o:vh" opt; do
    case $opt in
        f)
            INPUT_FILE="$OPTARG"
            ;;
        o)
            OUTPUT_FILE="$OPTARG"
            ;;
        v)
            VERBOSE=1
            ;;
        h)
            usage
            ;;
        \\?)
            echo "Invalid option: -$OPTARG" >&2
            usage
            ;;
        :)
            echo "Option -$OPTARG requires an argument." >&2
            usage
            ;;
    esac
done

# Shift processed options out
shift $((OPTIND - 1))

# Validate required options
if [ -z "$INPUT_FILE" ]; then
    echo "Error: Input file (-f) is required." >&2
    usage
fi

if [ ! -f "$INPUT_FILE" ]; then
    echo "Error: Input file '$INPUT_FILE' not found." >&2
    exit 1
fi

# Display settings if verbose
if [ $VERBOSE -eq 1 ]; then
    echo "=== Script Configuration ==="
    echo "Input file: $INPUT_FILE"
    echo "Output file: $OUTPUT_FILE"
    echo "Verbose mode: ON"
    echo "Additional arguments: $@"
    echo "============================"
fi

# Process remaining arguments (if any)
for arg in "$@"; do
    if [ $VERBOSE -eq 1 ]; then
        echo "Processing argument: $arg"
    fi
done

echo "Processing complete. Output saved to $OUTPUT_FILE"`,E=`#!/bin/bash
# Advanced getopts example with multiple features
# Used by Swadeep in Naihati school administration

# Initialize variables
INPUT_FILES=()
OUTPUT_DIR="."
COMPRESS=0
EXTRACT=0
FORCE=0
LOG_LEVEL="INFO"

# Parse options
while getopts ":i:o:cefvl:" opt; do
    case $opt in
        i)
            # Multiple -i options allowed
            INPUT_FILES+=("$OPTARG")
            ;;
        o)
            OUTPUT_DIR="$OPTARG"
            ;;
        c)
            COMPRESS=1
            ;;
        e)
            EXTRACT=1
            ;;
        f)
            FORCE=1
            ;;
        v)
            # Multiple -v increases verbosity
            if [ "$LOG_LEVEL" = "INFO" ]; then
                LOG_LEVEL="DEBUG"
            elif [ "$LOG_LEVEL" = "DEBUG" ]; then
                LOG_LEVEL="TRACE"
            fi
            ;;
        l)
            case "$OPTARG" in
                error|ERROR) LOG_LEVEL="ERROR" ;;
                warn|WARN)   LOG_LEVEL="WARN"  ;;
                info|INFO)   LOG_LEVEL="INFO"  ;;
                debug|DEBUG) LOG_LEVEL="DEBUG" ;;
                trace|TRACE) LOG_LEVEL="TRACE" ;;
                *)
                    echo "Invalid log level: $OPTARG" >&2
                    echo "Valid levels: error, warn, info, debug, trace" >&2
                    exit 1
                    ;;
            esac
            ;;
        \\?)
            echo "Invalid option: -$OPTARG" >&2
            exit 1
            ;;
        :)
            echo "Option -$OPTARG requires an argument." >&2
            exit 1
            ;;
    esac
done

shift $((OPTIND - 1))

# Validate inputs
if [ \${#INPUT_FILES[@]} -eq 0 ]; then
    echo "Error: At least one input file (-i) is required." >&2
    exit 1
fi

# Check for conflicting options
if [ $COMPRESS -eq 1 ] && [ $EXTRACT -eq 1 ]; then
    echo "Error: Cannot use -c (compress) and -e (extract) together." >&2
    exit 1
fi

# Validate output directory
if [ ! -d "$OUTPUT_DIR" ]; then
    if [ $FORCE -eq 1 ]; then
        mkdir -p "$OUTPUT_DIR"
        echo "Created output directory: $OUTPUT_DIR"
    else
        echo "Error: Output directory '$OUTPUT_DIR' doesn't exist." >&2
        echo "Use -f to create it automatically." >&2
        exit 1
    fi
fi

# Log based on level
log() {
    local level="$1"
    local message="$2"
    
    case "$LOG_LEVEL" in
        ERROR) [[ "$level" =~ ^(ERROR)$ ]] && echo "[$level] $message" >&2 ;;
        WARN)  [[ "$level" =~ ^(ERROR|WARN)$ ]] && echo "[$level] $message" >&2 ;;
        INFO)  [[ "$level" =~ ^(ERROR|WARN|INFO)$ ]] && echo "[$level] $message" ;;
        DEBUG) [[ "$level" =~ ^(ERROR|WARN|INFO|DEBUG)$ ]] && echo "[$level] $message" ;;
        TRACE) echo "[$level] $message" ;;
    esac
}

# Process files
log "INFO" "Starting processing with log level: $LOG_LEVEL"
log "DEBUG" "Output directory: $OUTPUT_DIR"
log "DEBUG" "Force mode: $FORCE"
log "DEBUG" "Compress: $COMPRESS, Extract: $EXTRACT"

for file in "\${INPUT_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        log "ERROR" "Input file not found: $file"
        continue
    fi
    
    log "INFO" "Processing: $file"
    
    if [ $COMPRESS -eq 1 ]; then
        log "DEBUG" "Compressing $file"
        # Compression logic here
    elif [ $EXTRACT -eq 1 ]; then
        log "DEBUG" "Extracting $file"
        # Extraction logic here
    else
        log "DEBUG" "Copying $file to $OUTPUT_DIR"
        cp "$file" "$OUTPUT_DIR/"
    fi
done

log "INFO" "Processing complete"`,$=`#!/bin/bash
# Production-ready backup script with comprehensive option handling
# Used by Abhronila for Barrackpore College backups

set -euo pipefail

# Default configuration
BACKUP_DIR="/backups/college"
COMPRESSION_LEVEL=6
RETENTION_DAYS=30
DRY_RUN=0
QUIET=0
LOG_FILE="/var/log/backup.log"
DEPARTMENT="all"

# Logging function
log() {
    local level="$1"
    local message="$2"
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    
    if [ $QUIET -eq 0 ]; then
        echo "[$timestamp] [$level] $message"
    fi
    
    echo "[$timestamp] [$level] $message" >> "$LOG_FILE"
}

# Display usage
usage() {
    cat << EOF
Usage: $0 [OPTIONS] [SOURCE_DIRS...]

Backup script for Barrackpore College data.

OPTIONS:
  -d, --department NAME   Department to backup (default: all)
  -o, --output DIR        Backup directory (default: $BACKUP_DIR)
  -c, --compress LEVEL    Compression level 0-9 (default: $COMPRESSION_LEVEL)
  -r, --retention DAYS    Keep backups for N days (default: $RETENTION_DAYS)
  -l, --log FILE          Log file (default: $LOG_FILE)
  -q, --quiet             Suppress console output
  -n, --dry-run           Show what would be done without doing it
  -h, --help              Show this help message

EXAMPLES:
  $0 -d physics -c 9 /home/physics/data
  $0 --department "computer science" --retention 60 /var/www
  $0 -q -o /mnt/backup /home /etc

SOURCE_DIRS:
  One or more directories to backup. If not specified, defaults to
  department-specific directories.
EOF
    exit 0
}

# Parse long options as arguments
for arg in "$@"; do
    shift
    case "$arg" in
        "--help")      set -- "$@" "-h" ;;
        "--department") set -- "$@" "-d" ;;
        "--output")    set -- "$@" "-o" ;;
        "--compress")  set -- "$@" "-c" ;;
        "--retention") set -- "$@" "-r" ;;
        "--log")       set -- "$@" "-l" ;;
        "--quiet")     set -- "$@" "-q" ;;
        "--dry-run")   set -- "$@" "-n" ;;
        *)             set -- "$@" "$arg" ;;
    esac
done

# Parse options with getopts
while getopts ":d:o:c:r:l:qnh" opt; do
    case $opt in
        d)
            DEPARTMENT="$OPTARG"
            ;;
        o)
            BACKUP_DIR="$OPTARG"
            ;;
        c)
            if [[ ! "$OPTARG" =~ ^[0-9]$ ]] || [ "$OPTARG" -gt 9 ]; then
                echo "Error: Compression level must be 0-9" >&2
                exit 1
            fi
            COMPRESSION_LEVEL="$OPTARG"
            ;;
        r)
            if [[ ! "$OPTARG" =~ ^[0-9]+$ ]] || [ "$OPTARG" -lt 1 ]; then
                echo "Error: Retention days must be positive integer" >&2
                exit 1
            fi
            RETENTION_DAYS="$OPTARG"
            ;;
        l)
            LOG_FILE="$OPTARG"
            ;;
        q)
            QUIET=1
            ;;
        n)
            DRY_RUN=1
            log "INFO" "DRY RUN MODE ENABLED - No changes will be made"
            ;;
        h)
            usage
            ;;
        \\?)
            echo "Invalid option: -$OPTARG" >&2
            usage
            ;;
        :)
            echo "Option -$OPTARG requires an argument." >&2
            usage
            ;;
    esac
done

shift $((OPTIND - 1))

# Get source directories
if [ $# -eq 0 ]; then
    # Default directories based on department
    case "$DEPARTMENT" in
        physics)    SOURCE_DIRS=("/home/physics" "/var/physics_data") ;;
        maths)      SOURCE_DIRS=("/home/maths" "/opt/maths_app") ;;
        cs|"computer science")
                    SOURCE_DIRS=("/home/cs" "/var/www" "/opt/labs") ;;
        all)        SOURCE_DIRS=("/home" "/etc" "/var/www") ;;
        *)
            echo "Error: Unknown department: $DEPARTMENT" >&2
            echo "Available: physics, maths, cs, all" >&2
            exit 1
            ;;
    esac
else
    SOURCE_DIRS=("$@")
fi

# Validate
for dir in "\${SOURCE_DIRS[@]}"; do
    if [ ! -d "$dir" ]; then
        echo "Error: Source directory not found: $dir" >&2
        exit 1
    fi
done

if [ ! -d "$BACKUP_DIR" ] && [ $DRY_RUN -eq 0 ]; then
    mkdir -p "$BACKUP_DIR"
    log "INFO" "Created backup directory: $BACKUP_DIR"
fi

# Create log directory if needed
LOG_DIR=$(dirname "$LOG_FILE")
if [ ! -d "$LOG_DIR" ] && [ $DRY_RUN -eq 0 ]; then
    mkdir -p "$LOG_DIR"
fi

# Main backup logic
log "INFO" "Starting backup for department: $DEPARTMENT"
log "INFO" "Source directories: \${SOURCE_DIRS[*]}"
log "INFO" "Backup directory: $BACKUP_DIR"
log "INFO" "Compression level: $COMPRESSION_LEVEL"

TIMESTAMP=$(date '+%Y%m%d_%H%M%S')
BACKUP_NAME="\${DEPARTMENT}_backup_\${TIMESTAMP}.tar.gz"

if [ $DRY_RUN -eq 1 ]; then
    log "INFO" "Would create: $BACKUP_DIR/$BACKUP_NAME"
    log "INFO" "Would compress with level: $COMPRESSION_LEVEL"
    log "INFO" "Would clean backups older than $RETENTION_DAYS days"
else
    # Actual backup
    tar czf "$BACKUP_DIR/$BACKUP_NAME" \\
        --exclude="*.tmp" \\
        --exclude="*.log" \\
        --exclude="cache/*" \\
        -C / \\
        "\${SOURCE_DIRS[@]}" 2>&1 | while read line; do
        log "DEBUG" "tar: $line"
    done
    
    # Verify backup
    if [ -f "$BACKUP_DIR/$BACKUP_NAME" ]; then
        SIZE=$(du -h "$BACKUP_DIR/$BACKUP_NAME" | cut -f1)
        log "INFO" "Backup created: $BACKUP_NAME ($SIZE)"
    else
        log "ERROR" "Backup failed to create"
        exit 1
    fi
    
    # Clean old backups
    find "$BACKUP_DIR" -name "\${DEPARTMENT}_backup_*.tar.gz" -mtime +$RETENTION_DAYS -delete 2>/dev/null || true
fi

log "INFO" "Backup process completed"`,S=`#!/bin/bash
# Comparison of different option parsing methods

echo "=== Method Comparison: Parsing '-f file.txt -v' ==="
echo

# Method 1: Manual parsing (not recommended)
echo "1. MANUAL PARSING (Error-prone):"
cat << 'EOF'
while [ $# -gt 0 ]; do
    case $1 in
        -f)
            if [ -z "$2" ]; then
                echo "Error: -f requires argument"
                exit 1
            fi
            FILE="$2"
            shift 2
            ;;
        -v)
            VERBOSE=1
            shift
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done
EOF
echo "Issues: No support for -vf, messy error handling"
echo

# Method 2: getopts (recommended for short options)
echo "2. GETOPTS (Built-in, Portable):"
cat << 'EOF'
while getopts ":f:v" opt; do
    case $opt in
        f) FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        ?) echo "Invalid option" >&2; exit 1 ;;
        :) echo "Option requires argument" >&2; exit 1 ;;
    esac
done
shift $((OPTIND - 1))
EOF
echo "Pros: Portable, handles -vf, good error handling"
echo "Cons: No long option support"
echo

# Method 3: getopt (external, more features)
echo "3. GETOPT (External, More Features):"
cat << 'EOF'
TEMP=$(getopt -o f:v --long file:,verbose -n "$0" -- "$@")
eval set -- "$TEMP"

while true; do
    case "$1" in
        -f|--file)
            FILE="$2"
            shift 2
            ;;
        -v|--verbose)
            VERBOSE=1
            shift
            ;;
        --)
            shift
            break
            ;;
        *)
            echo "Internal error!"
            exit 1
            ;;
    esac
done
EOF
echo "Pros: Long option support, more Unix-like"
echo "Cons: Not always available, external dependency"
echo

# Method 4: Modern approach with shift
echo "4. MODERN MANUAL (Simple cases only):"
cat << 'EOF'
while [[ $# -gt 0 ]]; do
    case $1 in
        -f|--file)
            FILE="$2"
            shift 2
            ;;
        -v|--verbose)
            VERBOSE=1
            shift
            ;;
        -*)
            echo "Unknown option: $1"
            exit 1
            ;;
        *)
            # Non-option argument
            break
            ;;
    esac
done
EOF
echo "Use: Simple scripts, when getopts is overkill"
echo

echo "=== RECOMMENDATION ==="
echo "• Use getopts for portable scripts with short options"
echo "• Use getopt if you need long options and can rely on it"
echo "• Use manual parsing only for trivial cases"`,_=`#!/bin/bash
# Real-world student database management system
# Used across Barrackpore, Shyamnagar, and Ichapur schools

set -euo pipefail

# Configuration
DB_FILE="\${HOME}/.student_db.csv"
BACKUP_DIR="\${HOME}/student_backups"

# Ensure database exists
init_db() {
    if [ ! -f "$DB_FILE" ]; then
        echo "id,name,age,department,email,grade,enrollment_date" > "$DB_FILE"
    fi
}

# Backup database
backup_db() {
    local timestamp=$(date '+%Y%m%d_%H%M%S')
    local backup_file="$BACKUP_DIR/backup_$timestamp.csv"
    
    mkdir -p "$BACKUP_DIR"
    cp "$DB_FILE" "$backup_file"
    echo "Backup created: $backup_file"
}

# Add student
add_student() {
    local name age department email grade
    
    # Parse add command options
    while getopts ":n:a:d:e:g:" opt; do
        case $opt in
            n) name="$OPTARG" ;;
            a) age="$OPTARG" ;;
            d) department="$OPTARG" ;;
            e) email="$OPTARG" ;;
            g) grade="$OPTARG" ;;
            ?) echo "Invalid option for add command" >&2; return 1 ;;
            :) echo "Option requires argument" >&2; return 1 ;;
        esac
    done
    shift $((OPTIND - 1))
    
    # Validate
    if [ -z "$name" ] || [ -z "$age" ] || [ -z "$department" ]; then
        echo "Error: Name, age, and department are required" >&2
        return 1
    fi
    
    # Generate ID
    local next_id=1
    if [ -f "$DB_FILE" ] && [ $(wc -l < "$DB_FILE") -gt 1 ]; then
        next_id=$(($(tail -1 "$DB_FILE" | cut -d, -f1) + 1))
    fi
    
    # Defaults
    : \${email:="unknown@school.edu"}
    : \${grade:="N/A"}
    local enrollment_date=$(date '+%Y-%m-%d')
    
    # Add to database
    echo "$next_id,$name,$age,$department,$email,$grade,$enrollment_date" >> "$DB_FILE"
    echo "Added student: $name (ID: $next_id)"
}

# Search students
search_students() {
    local department grade
    
    while getopts ":d:g:" opt; do
        case $opt in
            d) department="$OPTARG" ;;
            g) grade="$OPTARG" ;;
            ?) echo "Invalid option for search command" >&2; return 1 ;;
        esac
    done
    shift $((OPTIND - 1))
    
    echo "Search results:"
    echo "==============="
    
    # Build grep pattern
    local grep_pattern=""
    [ -n "$department" ] && grep_pattern="\${grep_pattern}.*$department.*"
    [ -n "$grade" ] && grep_pattern="\${grep_pattern}.*$grade.*"
    
    if [ -n "$grep_pattern" ]; then
        grep -i "$grep_pattern" "$DB_FILE" | column -t -s,
    else
        # Show all if no filters
        tail -n +2 "$DB_FILE" | column -t -s,
    fi
}

# Generate report
generate_report() {
    local format="text"
    local output_file="report_$(date '+%Y%m%d').txt"
    
    # Parse report options
    while getopts ":f:o:" opt; do
        case $opt in
            f) format="$OPTARG" ;;
            o) output_file="$OPTARG" ;;
            ?) echo "Invalid option for report command" >&2; return 1 ;;
            :) echo "Option requires argument" >&2; return 1 ;;
        esac
    done
    shift $((OPTIND - 1))
    
    case "$format" in
        text)
            echo "Student Database Report" > "$output_file"
            echo "Generated: $(date)" >> "$output_file"
            echo "======================" >> "$output_file"
            awk -F, 'NR>1 {dept[$4]++; total++} END {
                print "Total students:", total
                print "\\nBy department:"
                for (d in dept) printf "  %-20s: %d\\n", d, dept[d]
            }' "$DB_FILE" >> "$output_file"
            echo "Text report saved to: $output_file"
            ;;
        csv)
            cp "$DB_FILE" "$output_file"
            echo "CSV report saved to: $output_file"
            ;;
        *)
            echo "Unknown format: $format" >&2
            echo "Available formats: text, csv" >&2
            return 1
            ;;
    esac
}

# Main command dispatcher
main() {
    init_db
    
    if [ $# -eq 0 ]; then
        echo "Usage: $0 COMMAND [OPTIONS]"
        echo "Commands:"
        echo "  add     - Add new student"
        echo "  search  - Search students"
        echo "  report  - Generate report"
        echo "  backup  - Backup database"
        echo "  help    - Show help"
        exit 1
    fi
    
    local command="$1"
    shift
    
    case "$command" in
        add)
            add_student "$@"
            ;;
        search)
            search_students "$@"
            ;;
        report)
            generate_report "$@"
            ;;
        backup)
            backup_db "$@"
            ;;
        help|--help|-h)
            cat << EOF
Student Database Management System
==================================

Commands:
  add     -n NAME -a AGE -d DEPARTMENT [-e EMAIL] [-g GRADE]
  search  [-d DEPARTMENT] [-g GRADE]
  report  [-f FORMAT] [-o OUTPUT_FILE]
  backup

Examples:
  $0 add -n "Tuhina Das" -a 18 -d "Computer Science"
  $0 search -d "Physics" -g A
  $0 report -f csv -o physics_report.csv
EOF
            ;;
        *)
            echo "Unknown command: $command" >&2
            echo "Use: add, search, report, backup, help" >&2
            exit 1
            ;;
    esac
}

# Run main function
main "$@"`,L=()=>{const[r,d]=i.useState(!1),[n,o]=i.useState("basic");return i.useEffect(()=>{const t=setTimeout(()=>d(!0),100);return()=>clearTimeout(t)},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-violet-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8",children:[e.jsx("style",{jsx:!0,children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes optionFlow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes highlightOption {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}),e.jsxs("div",{className:s("max-w-6xl mx-auto mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]"),children:[e.jsxs("div",{className:"flex items-center space-x-4 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent",children:"Topic 22: Command-line Option Parsing with getopts"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:"Professional argument handling for robust, user-friendly shell scripts"})]})]}),e.jsx("div",{className:"bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"getopts"})," is the professional's choice for parsing command-line options in shell scripts. Unlike manual parsing with",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"$1, $2, ..."}),", getopts provides built-in support for short options (",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"-h"}),"), long options (",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"--help"}),"), option arguments, error handling, and more. It's essential for creating production-quality scripts that follow Unix/Linux conventions."]})})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-violet-700 dark:text-violet-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Why Use getopts Instead of Manual Parsing?"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-red-200 dark:border-red-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 font-bold text-xl",children:"✗"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Manual Parsing ($1, $2...)"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{className:"text-sm",children:"Error-prone and verbose"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{className:"text-sm",children:"No built-in validation"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{className:"text-sm",children:"Hard to handle combined options (-xvf)"})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg",children:e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300",children:`# Manual parsing example (messy!)
while [ "$1" != "" ]; do
    case $1 in
        -f) shift; FILE=$1 ;;
        -v) VERBOSE=1 ;;
        *) echo "Unknown option"; exit 1 ;;
    esac
    shift
done`})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-green-200 dark:border-green-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 font-bold text-xl",children:"✓"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"getopts (Built-in)"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Standardized and reliable"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Built-in error handling"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Supports combined short options (-xvf)"})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg",children:e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300",children:`# getopts example (clean!)
while getopts ":f:v" opt; do
    case $opt in
        f) FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        ?) echo "Invalid option"; exit 1 ;;
    esac
done`})})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-violet-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 mb-8 border border-gray-300 dark:border-gray-700",children:[e.jsx("h4",{className:"text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"getopts Data Flow"}),e.jsx("div",{className:"flex flex-col items-center",children:e.jsxs("svg",{width:"100%",height:"180",className:"overflow-visible",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#8b5cf6"})})}),e.jsx("rect",{x:"5%",y:"20",width:"25%",height:"50",rx:"8",fill:"#f5f3ff",stroke:"#8b5cf6",strokeWidth:"2",className:"hover:fill-violet-200 transition-colors duration-300"}),e.jsx("text",{x:"17.5%",y:"45",textAnchor:"middle",fill:"#5b21b6",className:"text-sm font-semibold",children:"Command Line"}),e.jsx("text",{x:"17.5%",y:"62",textAnchor:"middle",fill:"#7c3aed",className:"text-xs",children:"script.sh -f file.txt -v"}),e.jsx("rect",{x:"35%",y:"20",width:"25%",height:"50",rx:"8",fill:"#dbeafe",stroke:"#3b82f6",strokeWidth:"2",className:"hover:fill-blue-200 transition-colors duration-300"}),e.jsx("text",{x:"47.5%",y:"45",textAnchor:"middle",fill:"#1e40af",className:"text-sm font-semibold",children:"getopts"}),e.jsx("text",{x:"47.5%",y:"62",textAnchor:"middle",fill:"#1d4ed8",className:"text-xs",children:"Parser & Validator"}),e.jsx("rect",{x:"65%",y:"20",width:"30%",height:"50",rx:"8",fill:"#dcfce7",stroke:"#10b981",strokeWidth:"2",className:"hover:fill-green-200 transition-colors duration-300"}),e.jsx("text",{x:"80%",y:"45",textAnchor:"middle",fill:"#065f46",className:"text-sm font-semibold",children:"Script Variables"}),e.jsx("text",{x:"80%",y:"62",textAnchor:"middle",fill:"#047857",className:"text-xs",children:'FILE="file.txt", VERBOSE=1'}),e.jsx("path",{d:"M150,45 L240,45",stroke:"#8b5cf6",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M340,45 L430,45",stroke:"#8b5cf6",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsxs("g",{transform:"translate(0, 100)",children:[e.jsx("rect",{x:"10%",y:"0",width:"15%",height:"30",rx:"6",fill:"#fef3c7",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"17.5%",y:"18",textAnchor:"middle",fill:"#92400e",className:"text-xs font-semibold",children:"Short"}),e.jsx("text",{x:"17.5%",y:"28",textAnchor:"middle",fill:"#b45309",className:"text-xs",children:"-f file"}),e.jsx("rect",{x:"30%",y:"0",width:"15%",height:"30",rx:"6",fill:"#fce7f3",stroke:"#db2777",strokeWidth:"2"}),e.jsx("text",{x:"37.5%",y:"18",textAnchor:"middle",fill:"#9d174d",className:"text-xs font-semibold",children:"Combined"}),e.jsx("text",{x:"37.5%",y:"28",textAnchor:"middle",fill:"#be185d",className:"text-xs",children:"-xvf"}),e.jsx("rect",{x:"50%",y:"0",width:"15%",height:"30",rx:"6",fill:"#e0e7ff",stroke:"#4f46e5",strokeWidth:"2"}),e.jsx("text",{x:"57.5%",y:"18",textAnchor:"middle",fill:"#3730a3",className:"text-xs font-semibold",children:"Long"}),e.jsx("text",{x:"57.5%",y:"28",textAnchor:"middle",fill:"#4338ca",className:"text-xs",children:"--file"}),e.jsx("rect",{x:"70%",y:"0",width:"20%",height:"30",rx:"6",fill:"#f0f9ff",stroke:"#0ea5e9",strokeWidth:"2"}),e.jsx("text",{x:"80%",y:"18",textAnchor:"middle",fill:"#075985",className:"text-xs font-semibold",children:"With Args"}),e.jsx("text",{x:"80%",y:"28",textAnchor:"middle",fill:"#0369a1",className:"text-xs",children:"-o output"})]})]})})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[200ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-violet-700 dark:text-violet-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"getopts Basic Syntax"]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 mb-8 shadow-lg border border-gray-200 dark:border-gray-700",children:[e.jsx("div",{className:"flex space-x-4 mb-6 overflow-x-auto",children:["basic","syntax","variables","colon"].map(t=>e.jsx("button",{onClick:()=>o(t),className:s("px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap",n===t?"bg-violet-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:t==="colon"?"Colon Magic":t.charAt(0).toUpperCase()+t.slice(1)},t))}),e.jsxs("div",{children:[n==="basic"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Basic Loop Structure"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-4 rounded",children:`while getopts ":o:v" opt; do
    case $opt in
        o) OUTPUT_FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        ?) echo "Invalid option: -$OPTARG" >&2; exit 1 ;;
    esac
done`})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-800 dark:text-blue-300 mb-1",children:"getopts string"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-xs",children:'":o:v"'})," - Options specification"]})]}),e.jsxs("div",{className:"p-3 bg-green-50 dark:bg-green-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-1",children:"opt variable"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-xs",children:"opt"})," - Current option character"]})]}),e.jsxs("div",{className:"p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-purple-800 dark:text-purple-300 mb-1",children:"OPTARG"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-xs",children:"$OPTARG"})," - Argument for current option"]})]})]})]}),n==="syntax"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Option Specification String"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg",children:[e.jsx("code",{className:"text-lg font-mono text-blue-700 dark:text-blue-300",children:'":f:vo:"'}),e.jsxs("div",{className:"mt-2 space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-full bg-blue-500 mr-2"}),e.jsxs("span",{className:"text-sm",children:[e.jsx("code",{className:"text-xs",children:"f:"})," - Option f with required argument"]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-full bg-green-500 mr-2"}),e.jsxs("span",{className:"text-sm",children:[e.jsx("code",{className:"text-xs",children:"v"})," - Option v without argument"]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-full bg-purple-500 mr-2"}),e.jsxs("span",{className:"text-sm",children:[e.jsx("code",{className:"text-xs",children:"o:"})," - Option o with required argument"]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Character Meanings"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-sm",children:[e.jsxs("div",{children:[e.jsx("code",{className:"text-xs bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"a:"}),e.jsx("span",{className:"ml-2",children:"Option 'a' requires argument"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-xs bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"b"}),e.jsx("span",{className:"ml-2",children:"Option 'b' takes no argument"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-xs bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:":"}),e.jsx("span",{className:"ml-2",children:"First char: silent error reporting"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-xs bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"?"}),e.jsx("span",{className:"ml-2",children:"Invalid option placeholder"})]})]})]})]})]}),n==="variables"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Built-in Variables"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("code",{className:"text-lg font-mono text-green-700 dark:text-green-300 mr-3",children:"$OPTARG"}),e.jsx("span",{className:"text-sm bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-2 py-1 rounded",children:"Read-Only"})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Contains the argument for the current option. Only set for options that require arguments."}),e.jsxs("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded mt-2",children:['# When parsing "-f file.txt", inside case for "f":',e.jsx("br",{}),'f) filename="$OPTARG" ;;  # OPTARG contains "file.txt"']})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("code",{className:"text-lg font-mono text-purple-700 dark:text-purple-300 mr-3",children:"$OPTIND"}),e.jsx("span",{className:"text-sm bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-300 px-2 py-1 rounded",children:"Index Variable"})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"The index of the next argument to be processed. Essential for accessing non-option arguments after getopts."}),e.jsxs("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-purple-100 dark:bg-purple-900 p-2 rounded mt-2",children:["# After getopts loop:",e.jsx("br",{}),"shift $((OPTIND - 1))  # Remove processed options",e.jsx("br",{}),"# Now $1, $2... contain non-option arguments"]})]})]})]}),n==="colon"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"The Magic of Colon"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-700",children:[e.jsx("h5",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Without Leading Colon"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-3 rounded",children:`while getopts "f:v" opt; do
    case $opt in
        f) FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        ?) echo "Invalid option" ;;
    esac
done`}),e.jsxs("p",{className:"text-sm text-red-700 dark:text-red-400 mt-2",children:["• getopts shows default error messages",e.jsx("br",{}),"• Script continues on errors",e.jsx("br",{}),"• Harder to customize"]})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"With Leading Colon"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-3 rounded",children:`while getopts ":f:v" opt; do
    case $opt in
        f) FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        ?) echo "Invalid option: -$OPTARG" ;;
        :) echo "Option -$OPTARG requires argument" ;;
    esac
done`}),e.jsxs("p",{className:"text-sm text-green-700 dark:text-green-400 mt-2",children:["• Silent error reporting",e.jsx("br",{}),"• Custom error handling",e.jsx("br",{}),"• Better user experience"]})]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Real Example from Barrackpore"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Tuhina uses the leading colon in all her scripts at Barrackpore College. When a student types ",e.jsx("code",{className:"text-xs",children:"backup.sh -f"})," without a filename, her script shows:",e.jsx("code",{className:"text-xs block bg-blue-100 dark:bg-blue-900 p-2 rounded mt-2",children:"Error: Option -f requires a filename argument"}),"instead of the generic getopts error."]})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[300ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-violet-700 dark:text-violet-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Basic getopts Example"]}),e.jsx(a,{fileModule:w,title:"Basic Option Parsing Script",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Test Commands"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"./script.sh -f students.csv -o report.txt -v"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"./script.sh --help"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-900 p-2 rounded",children:"./script.sh -f data.txt"})]})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"What This Does"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-green-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Parses -f (file) with required argument"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-green-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Handles -o (output) optional argument"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-green-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Sets -v (verbose) flag"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-green-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Shows help with --help or -h"})]})]})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Key Learning"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Notice the ",e.jsx("code",{className:"text-xs",children:"shift $((OPTIND - 1))"})," on line 22. This removes all processed options, leaving only non-option arguments in ",e.jsx("code",{className:"text-xs",children:"$@"}),"."]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[400ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Advanced getopts Features"]}),e.jsx(a,{fileModule:E,title:"Advanced Option Parsing",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]}),e.jsxs("div",{className:"mt-6 space-y-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Advanced Techniques Demonstrated"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"text-sm font-semibold text-amber-700 dark:text-amber-400",children:"Option Grouping"}),e.jsxs("code",{className:"text-xs text-gray-700 dark:text-gray-300 bg-amber-100 dark:bg-amber-900 p-2 rounded block",children:["-xvf","  # Equivalent to -x -v -f"]})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"text-sm font-semibold text-amber-700 dark:text-amber-400",children:"Multiple Arguments"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 bg-amber-100 dark:bg-amber-900 p-2 rounded block",children:"-i file1 -i file2 -i file3"})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"text-sm font-semibold text-amber-700 dark:text-amber-400",children:"Validation"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 bg-amber-100 dark:bg-amber-900 p-2 rounded block",children:"Check if argument is a valid file"})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"text-sm font-semibold text-amber-700 dark:text-amber-400",children:"Mutual Exclusion"}),e.jsxs("code",{className:"text-xs text-gray-700 dark:text-gray-300 bg-amber-100 dark:bg-amber-900 p-2 rounded block",children:["-c"," and ","-d"," cannot be used together"]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Real Usage in Naihati Schools"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Swadeep uses this pattern for the student grade processing system. Teachers can combine options like:",e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded mt-2",children:"process_grades.sh -c maths -i students.csv -i grades.csv -o report.pdf -v"}),"This processes multiple input files for the maths class and generates a verbose PDF report."]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[500ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})}),"getopts vs getopt vs Manual Parsing"]}),e.jsx(a,{fileModule:S,title:"Comparison of Different Methods",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-green-800 dark:text-green-300 mb-3",children:"getopts (Built-in)"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-green-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Built into bash/shell"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-green-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Portable across systems"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-red-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{children:"No long option support"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3",children:"getopt (External)"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-green-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Supports long options"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-green-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"More features"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-red-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{children:"External dependency"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-red-200 dark:border-red-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-3",children:"Manual Parsing"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-green-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Full control"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-red-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{children:"Error prone"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-4 h-4 text-red-500 mr-2 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{children:"Verbose code"})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[600ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Production-Ready Script"]}),e.jsx(a,{fileModule:$,title:"Production Backup Script with getopts",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-xl p-6 border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h4",{className:"text-lg font-bold text-emerald-800 dark:text-emerald-300 mb-3",children:"Scenario: Barrackpore College Backup System"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Abhronila uses this script for daily backups across multiple departments. The getopts implementation allows:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"1"})}),e.jsxs("span",{children:["Faculty to specify department with ",e.jsx("code",{className:"text-sm",children:"-d"})]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"2"})}),e.jsxs("span",{children:["IT staff to set compression level with ",e.jsx("code",{className:"text-sm",children:"-c"})]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"3"})}),e.jsxs("span",{children:["Automated scripts to run silently with ",e.jsx("code",{className:"text-sm",children:"-q"})]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"4"})}),e.jsxs("span",{children:["Dry runs for testing with ",e.jsx("code",{className:"text-sm",children:"-n"})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[700ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-rose-700 dark:text-rose-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"Real-World Application"]}),e.jsx(a,{fileModule:_,title:"Student Database Management System",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/30 dark:to-pink-900/30 rounded-xl border border-rose-200 dark:border-rose-700",children:[e.jsx("h4",{className:"font-bold text-rose-800 dark:text-rose-300 mb-2",children:"How This Script is Used"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-rose-100 dark:bg-rose-900 px-3 py-1 rounded mr-3",children:'./student_db.sh add -n "Tuhina Das" -a 18 -d "Computer Science" -e tuhina@barrackpore.edu'}),e.jsx("span",{className:"text-sm text-rose-700 dark:text-rose-400",children:"Add new student"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-rose-100 dark:bg-rose-900 px-3 py-1 rounded mr-3",children:'./student_db.sh search -d "Physics" -g A'}),e.jsx("span",{className:"text-sm text-rose-700 dark:text-rose-400",children:"Search physics students with grade A"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 bg-rose-100 dark:bg-rose-900 px-3 py-1 rounded mr-3",children:"./student_db.sh report --format pdf --output annual_report.pdf"}),e.jsx("span",{className:"text-sm text-rose-700 dark:text-rose-400",children:"Generate PDF report"})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[800ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-xl p-5 border border-red-200 dark:border-red-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Pitfall 1: Forgetting to Shift"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:`# WRONG: Non-option arguments still contain processed options
while getopts ":f:v" opt; do ... done
echo "First arg: $1"  # Still shows "-f" if called with "-f file other"`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:`# RIGHT: Shift processed options out
while getopts ":f:v" opt; do ... done
shift $((OPTIND - 1))
echo "First arg: $1"  # Now shows "other"`}),e.jsx("p",{className:"text-red-700 dark:text-red-400 text-sm",children:"Many students in Ichapur forget this step and wonder why their scripts behave strangely."})]})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-200 dark:border-amber-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Pitfall 2: Missing Colon in Option String"}),e.jsx("div",{className:"space-y-3",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/30 rounded",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:'"f:v"'}),e.jsxs("p",{className:"text-xs text-red-600 dark:text-red-400 mt-1",children:["• Shows default error messages",e.jsx("br",{}),"• Hard to customize"]})]}),e.jsxs("div",{className:"p-3 bg-green-50 dark:bg-green-900/30 rounded",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:'":f:v"'}),e.jsxs("p",{className:"text-xs text-green-600 dark:text-green-400 mt-1",children:["• Silent error reporting",e.jsx("br",{}),"• Custom error handling"]})]})]})})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Pitfall 3: Case Sensitivity"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:`# 'f' and 'F' are different options!
while getopts ":f:F:" opt; do
    case $opt in
        f) input_file="$OPTARG" ;;
        F) filter="$OPTARG" ;;
    esac
done`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:["Debangshu spent hours debugging why ",e.jsx("code",{className:"text-xs",children:"-F"})," wasn't working before realizing he was checking for ",e.jsx("code",{className:"text-xs",children:"f"})," (lowercase) in his case statement."]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[900ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Option Design"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Use lowercase for common options, uppercase for special cases"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Always include ",e.jsx("code",{className:"text-sm",children:"-h"})," or ",e.jsx("code",{className:"text-sm",children:"--help"})]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Validate option arguments immediately"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"Code Organization"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Define defaults before option parsing"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Group related options in the case statement"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-sm",children:"shift $((OPTIND - 1))"})," consistently"]})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1000ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/30 dark:to-purple-900/30 rounded-2xl p-6 border border-violet-300 dark:border-violet-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-violet-800 dark:text-violet-300",children:"Teacher's Note"}),e.jsx("p",{className:"text-sm text-violet-600 dark:text-violet-400",children:"Sukanta Hui • 27 years experience • Programming Languages, Web Development"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Professional Insight:"})," In my 27 years of teaching across Barrackpore and Shyamnagar, I've seen getopts transform amateur scripts into professional tools. The difference is immediately visible in how users interact with your scripts."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Remember These Golden Rules:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["Always start your option string with a colon (",e.jsx("code",{className:"text-sm",children:'":"'}),") for silent error reporting"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:["Never forget ",e.jsx("code",{className:"text-sm",children:"shift $((OPTIND - 1))"})," after your getopts loop"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"}),e.jsx("span",{children:"Validate option arguments immediately in the case statement - don't defer validation"})]})]})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Pro Tip:"})," When Swadeep builds scripts for Ichapur schools, he creates a",e.jsx("code",{className:"text-sm",children:" usage()"})," function that's called from the ",e.jsx("code",{className:"text-sm",children:"-h"}),"option AND when option parsing fails. This ensures users always get helpful information, reducing support calls by 80%."]})]}),e.jsx("div",{className:"mt-4 pt-4 border-t border-violet-200 dark:border-violet-700",children:e.jsx("p",{className:"text-sm text-violet-700 dark:text-violet-400",children:"Email: sukantahui@codernaccotax.co.in • Mobile: 7003756860"})})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"What You Should Remember"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-violet-600 dark:text-violet-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Option String Syntax"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-sm",children:":o:v"})," - colon silent, o requires arg, v doesn't"]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Key Variables"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-sm",children:"$OPTARG"}),", ",e.jsx("code",{className:"text-sm",children:"$OPTIND"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Must-Do Step"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("code",{className:"text-sm",children:"shift $((OPTIND - 1))"})," after parsing"]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-400 font-bold",children:"4"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Error Cases"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Handle ",e.jsx("code",{className:"text-sm",children:"\\?"})," and ",e.jsx("code",{className:"text-sm",children:":"})," in case"]})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1200ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-300 dark:border-cyan-700",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-800 dark:text-cyan-300 mb-4 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you run the basic script with",e.jsx("code",{className:"text-sm",children:" ./script.sh -f -v"}),"? Why does ",e.jsx("code",{className:"text-sm",children:"-v"}),"become the argument to ",e.jsx("code",{className:"text-sm",children:"-f"}),"? How could you prevent this?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing this:"})," In the production script, what if Abhronila wants to add a ",e.jsx("code",{className:"text-sm",children:"--dry-run"})," option alongside ",e.jsx("code",{className:"text-sm",children:"-n"}),"? How would you modify the getopts string and case statement?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," How would you modify the student database script to allow",e.jsx("code",{className:"text-sm",children:' --department="Computer Science"'})," (with equals sign) in addition to ",e.jsx("code",{className:"text-sm",children:' -d "Computer Science"'}),"?"]})]})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1300ms]"),children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300",children:"Professional Tips & Tricks"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-violet-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Option Validation Hack"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Validate file arguments immediately:",e.jsx("code",{className:"text-sm block mt-1 bg-violet-100 dark:bg-violet-900 p-2 rounded",children:`f) [ -f "$OPTARG" ] || { echo "File not found: $OPTARG"; exit 1; }
   FILE="$OPTARG" ;;`})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),"Debugging Shortcut"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Add debug option to see parsed values:",e.jsx("code",{className:"text-sm block mt-1 bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"D) set -x ;;  # Enable debug mode"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Production Trick"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["For Barrackpore scripts, I use descriptive error messages:",e.jsx("code",{className:"text-sm block mt-1 bg-emerald-100 dark:bg-emerald-900 p-2 rounded",children:':) echo "Option -$OPTARG requires an argument. See --help." >&2'})]})]})]})]})]}),e.jsx("div",{className:s("max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1400ms]"),children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Topic 22: Command-line Option Parsing with getopts"}),e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{className:"px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-lg transition-colors duration-300",children:"Previous: Process Management"}),e.jsx("button",{className:"px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-300",children:"Next: Using sed and awk"})]})]})})]})},q=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})),T=`#!/bin/bash
# Basic sed operations for Barrackpore College data processing

echo "=== Basic sed Examples ==="
echo

# Create sample file
cat > sample.txt << 'EOF'
Student Records - Barrackpore College
======================================
1. Tuhina Das - Computer Science - 92%
2. Swadeep Roy - Mathematics - 88%
3. Abhronila Sen - Physics - 95%
4. Debangshu Ghosh - Chemistry - 87%
5. John Doe - Unknown - 75%
EOF

echo "Original file:"
cat sample.txt
echo

echo "1. Replace first occurrence:"
sed 's/ - /, /' sample.txt
echo

echo "2. Replace all occurrences (global):"
sed 's/ - /, /g' sample.txt
echo

echo "3. Delete lines containing 'Unknown':"
sed '/Unknown/d' sample.txt
echo

echo "4. Extract lines 2-4:"
sed -n '2,4p' sample.txt
echo

echo "5. Append text after line 3:"
sed '3a\\--- Intermediate Report ---' sample.txt
echo

echo "6. Insert text before line 3:"
sed '3i\\--- Start of Data ---' sample.txt
echo

echo "7. Change line 5:"
sed '5c\\5. Anonymous Student - Undeclared - 70%' sample.txt
echo

echo "8. Multiple commands (using -e):"
sed -e 's/Barrackpore/BPC/' -e 's/%/ percent/' sample.txt
echo

echo "9. In-place edit with backup:"
cp sample.txt sample_backup.txt
sed -i.bak 's/College/University/' sample_backup.txt
echo "Backup created: sample_backup.txt.bak"
echo "Modified:"
cat sample_backup.txt`,R=`#!/bin/bash
# Advanced sed examples for Naihati school data processing

echo "=== Advanced sed Techniques ==="
echo

# Create sample CSV
cat > students.csv << 'EOF'
ID,Name,Department,Score,Email
101,Tuhina Das,Computer Science,92,tuhina@barrackpore.edu
102,Swadeep Roy,Mathematics,88,swadeep@barrackpore.edu
103,Abhronila Sen,Physics,95,abhronila@naihati.edu
104,Debangshu Ghosh,Chemistry,87,debangshu@shyamnagar.edu
105,John Doe,Unknown,75,john@example.com
EOF

echo "Original CSV:"
cat students.csv
echo

echo "1. Swap first two fields:"
sed 's/^\\([^,]*\\),\\([^,]*\\)/\\2,\\1/' students.csv
echo

echo "2. Convert to uppercase:"
sed 's/[a-z]/\\U&/g' students.csv
echo

echo "3. Add quotes around names:"
sed 's/,\\([^,]*\\),/,"\\1",/2' students.csv
echo

echo "4. Extract email domains:"
sed 's/.*@\\(.*\\)$/\\1/' students.csv | tail -n +2
echo

echo "5. Conditional replacement (score > 90):"
sed '/9[0-9]%/s/\\(.*\\) - \\(.*\\)/\\1 - EXCELLENT - \\2/' students.csv 2>/dev/null || echo "Score format different"
echo

echo "6. Number lines:"
sed = students.csv | sed 'N;s/\\n/, /'
echo

echo "7. Remove trailing commas:"
echo "field1,field2,field3," | sed 's/,*$//'
echo

echo "8. Complex pattern (students with @barrackpore.edu):"
sed -n '/@barrackpore\\.edu/{s/\\(.*\\),.*,\\(.*\\)@barrackpore\\.edu/\\1 (\\2)/p}' students.csv
echo

echo "9. Multi-line pattern (using hold space):"
cat > multi.txt << 'EOF'
Start
Tuhina: 92
Swadeep: 88
End
EOF
sed -n '/Tuhina:/{N;s/Tuhina: \\(.*\\)\\nSwadeep: \\(.*\\)/Tuhina+\\Swadeep: \\1+\\2/p}' multi.txt`,C=`#!/bin/bash
# Basic awk operations for student data processing

echo "=== Basic awk Examples ==="
echo

# Create sample data
cat > grades.txt << 'EOF'
Tuhina Das Computer_Science 92 88 95
Swadeep Roy Mathematics 85 90 88
Abhronila Sen Physics 95 92 98
Debangshu Ghosh Chemistry 87 85 90
John Doe Unknown 75 70 72
EOF

cat > students.csv << 'EOF'
ID,Name,Age,Department,Grade
101,Tuhina Das,18,Computer Science,A
102,Swadeep Roy,19,Mathematics,B+
103,Abhronila Sen,18,Physics,A+
104,Debangshu Ghosh,19,Chemistry,B
105,John Doe,20,Unknown,C
EOF

echo "Sample data created: grades.txt and students.csv"
echo

echo "1. Print entire file:"
awk '{print}' grades.txt
echo

echo "2. Print first field (default whitespace separator):"
awk '{print $1}' grades.txt
echo

echo "3. Print first and last field:"
awk '{print $1, $NF}' grades.txt
echo

echo "4. Print line number with content:"
awk '{print NR ": " $0}' grades.txt
echo

echo "5. Sum of third column:"
awk '{sum += $3} END {print "Total: " sum}' grades.txt
echo

echo "6. Average of third column:"
awk '{sum += $3; count++} END {print "Average: " sum/count}' grades.txt
echo

echo "7. Lines where third column > 90:"
awk '$3 > 90 {print $1 " scored " $3}' grades.txt
echo

echo "8. CSV processing with comma separator:"
awk -F, '{print $2 " is in " $4}' students.csv
echo

echo "9. BEGIN and END blocks:"
awk 'BEGIN {print "Student Report"; print "=============="} 
     {print NR ": " $1} 
     END {print "==============\\nTotal: " NR " students"}' grades.txt
echo

echo "10. Field count per line:"
awk '{print NR " has " NF " fields"}' grades.txt`,P=`#!/bin/bash
# Advanced awk with built-in functions for Barrackpore College

echo "=== Advanced awk with Functions ==="
echo

# Create detailed sample
cat > student_details.csv << 'EOF'
ID,Name,Department,Score,Email,EnrollmentDate
101,Tuhina Das,Computer Science,92,tuhina.das@barrackpore.edu,2023-08-15
102,Swadeep Roy,Mathematics,88,swadeep.roy@barrackpore.edu,2023-08-16
103,Abhronila Sen,Physics,95,abhronila.sen@naihati.edu,2023-08-14
104,Debangshu Ghosh,Chemistry,87,debangshu.ghosh@shyamnagar.edu,2023-08-17
105,John Doe,Unknown,75,john.doe@example.com,2023-08-18
EOF

echo "Data:"
cat student_details.csv
echo

echo "1. String functions - uppercase names:"
awk -F, 'NR>1 {print toupper($2)}' student_details.csv
echo

echo "2. String functions - extract first name:"
awk -F, 'NR>1 {split($2, names, " "); print names[1]}' student_details.csv
echo

echo "3. String functions - email username:"
awk -F, 'NR>1 {print "Username: " substr($5, 1, index($5, "@")-1)}' student_details.csv
echo

echo "4. Math functions - rounded scores:"
awk -F, 'NR>1 {printf "%s: %.0f\\n", $2, $4}' student_details.csv
echo

echo "5. Arrays - count by department:"
awk -F, 'NR>1 {dept[$3]++} END {for (d in dept) print d ": " dept[d] " students"}' student_details.csv
echo

echo "6. Arrays - average score by department:"
awk -F, 'NR>1 {sum[$3] += $4; count[$3]++} 
        END {for (d in sum) printf "%s: %.1f\\n", d, sum[d]/count[d]}' student_details.csv
echo

echo "7. Custom field separator with regex:"
echo "Tuhina:Das:92|Swadeep:Roy:88" | awk -F'[:|]' '{print $1, $3, $5}'
echo

echo "8. Formatting with printf:"
awk -F, 'NR>1 {printf "%-15s %-20s %4d\\n", $2, $3, $4}' student_details.csv
echo

echo "9. Condition with regex:"
awk -F, '$5 ~ /barrackpore/ {print $2 " - barrackpore student"}' student_details.csv
echo

echo "10. Complex processing - grade assignment:"
awk -F, 'NR>1 {
    if ($4 >= 90) grade = "A";
    else if ($4 >= 80) grade = "B";
    else if ($4 >= 70) grade = "C";
    else grade = "F";
    print $2 " (" $4 "): " grade;
}' student_details.csv`,M=`#!/bin/bash
# Combined sed and awk pipeline for Shyamnagar school data

echo "=== sed + awk Pipeline Processing ==="
echo

# Create messy input data
cat > raw_data.txt << 'EOF'
# Student data - needs cleaning
NAME: Tuhina Das; SCORE: 92; DEPARTMENT: CS; EMAIL: tuhina@bpc.edu
NAME: Swadeep Roy; SCORE: 88; DEPARTMENT: MATH; EMAIL: swadeep@bpc.edu  
NAME: Abhronila Sen; SCORE: 95; DEPARTMENT: PHYSICS; EMAIL: abhronila@naihati.edu
NAME: Debangshu Ghosh; SCORE: 87; DEPARTMENT: CHEM; EMAIL: debangshu@shyamnagar.edu
# Invalid entry
NAME: John Doe; SCORE: NA; DEPARTMENT: UNKNOWN; EMAIL: john@example.com
EOF

echo "Raw input data:"
cat raw_data.txt
echo

echo "Processing pipeline:"
echo "1. sed - Remove comments and trim spaces"
echo "2. sed - Convert to CSV format"
echo "3. awk - Filter valid scores and calculate"
echo "4. sed - Format final output"
echo

echo "Final processed output:"
# Pipeline: Clean -> Convert -> Process -> Format
sed '/^#/d' raw_data.txt |                    # Remove comment lines
sed 's/; /,/g' |                              # Replace ; with ,
sed 's/NAME: //g; s/ SCORE: //g; s/ DEPARTMENT: //g; s/ EMAIL: //g' |
sed 's/^ *//; s/ *$//' |                      # Trim spaces
awk -F, '$2 != "NA" && $2 ~ /^[0-9]+$/ {      # Filter valid scores
    sum += $2; count++; 
    print $1 "," $2 "," $3 "," $4
} END { 
    print "Total students: " count
    print "Average score: " (count ? sum/count : 0)
}' |
sed '1i\\Name,Score,Department,Email' |        # Add header
sed 's/CS/Computer Science/; s/MATH/Mathematics/; s/PHYSICS/Physics/; s/CHEM/Chemistry/'`,I=`#!/bin/bash
# Production-grade student grade processing system
# Used across Barrackpore, Shyamnagar, and Ichapur schools

set -euo pipefail

# Default configuration
INPUT_FILE=""
OUTPUT_FILE="report_$(date +%Y%m%d).txt"
TITLE="Student Grade Report"
MIN_SCORE=0
MAX_SCORE=100
VERBOSE=0

# Help function
usage() {
    cat << EOF
Student Grade Processor v2.0

Usage: $0 -i INPUT_FILE [OPTIONS]

Options:
  -i FILE     Input CSV file (required)
  -o FILE     Output report file (default: report_DATE.txt)
  -t TITLE    Report title (default: Student Grade Report)
  -min N      Minimum valid score (default: 0)
  -max N      Maximum valid score (default: 100)
  -v          Verbose output
  -h          Show this help

Input CSV format:
  Name,Department,Score1,Score2,Score3,Email

Example:
  $0 -i grades.csv -o march_report.txt -t "March 2024 Results" -v
EOF
    exit 1
}

# Parse arguments
while getopts ":i:o:t:min:max:vh" opt; do
    case $opt in
        i) INPUT_FILE="$OPTARG" ;;
        o) OUTPUT_FILE="$OPTARG" ;;
        t) TITLE="$OPTARG" ;;
        min) MIN_SCORE="$OPTARG" ;;
        max) MAX_SCORE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        h) usage ;;
        ?) echo "Invalid option: -$OPTARG" >&2; usage ;;
        :) echo "Option -$OPTARG requires argument" >&2; usage ;;
    esac
done

shift $((OPTIND - 1))

# Validate input
if [ -z "$INPUT_FILE" ] || [ ! -f "$INPUT_FILE" ]; then
    echo "Error: Input file required and must exist" >&2
    usage
fi

if [ $VERBOSE -eq 1 ]; then
    echo "=== Starting Grade Processing ==="
    echo "Input: $INPUT_FILE"
    echo "Output: $OUTPUT_FILE"
    echo "Title: $TITLE"
    echo "Score Range: $MIN_SCORE-$MAX_SCORE"
    echo
fi

# Temporary files
CLEANED_FILE=$(mktemp)
SUMMARY_FILE=$(mktemp)

# Cleanup trap
trap 'rm -f "$CLEANED_FILE" "$SUMMARY_FILE"' EXIT

# Step 1: Clean and validate data with sed
if [ $VERBOSE -eq 1 ]; then
    echo "Step 1: Cleaning input data..."
fi

sed '
# Remove empty lines
/^$/d
# Remove leading/trailing spaces
s/^[[:space:]]*//
s/[[:space:]]*$//
# Replace multiple commas with single comma
s/,,*/,/g
# Remove lines with insufficient fields (less than 6)
/^[^,]*\\(,[^,]*\\)\\{4\\}/!d
' "$INPUT_FILE" > "$CLEANED_FILE"

# Step 2: Process with awk for analysis
if [ $VERBOSE -eq 1 ]; then
    echo "Step 2: Analyzing data with awk..."
fi

awk -F, -v min="$MIN_SCORE" -v max="$MAX_SCORE" '
BEGIN {
    print "DEPARTMENT,COUNT,AVERAGE,HIGHEST,LOWEST,TOP_STUDENT"
    dept_count = 0
    total_students = 0
    overall_sum = 0
}

NR == 1 { next }  # Skip header if exists

{
    name = $1
    department = $2
    score1 = $3 + 0  # Force numeric
    score2 = $4 + 0
    score3 = $5 + 0
    email = $6
    
    # Validate scores
    if (score1 < min || score1 > max || 
        score2 < min || score2 > max || 
        score3 < min || score3 > max) {
        invalid++
        next
    }
    
    avg_score = (score1 + score2 + score3) / 3
    total_students++
    overall_sum += avg_score
    
    # Department statistics
    dept_count[department]++
    dept_sum[department] += avg_score
    
    if (avg_score > dept_high[department]) {
        dept_high[department] = avg_score
        dept_top_student[department] = name
    }
    
    if (dept_low[department] == 0 || avg_score < dept_low[department]) {
        dept_low[department] = avg_score
    }
    
    # Store for student ranking
    student_avg[name] = avg_score
    student_dept[name] = department
}

END {
    # Print department summary
    for (dept in dept_count) {
        avg = dept_sum[dept] / dept_count[dept]
        printf "%s,%d,%.1f,%.1f,%.1f,%s\\n", 
            dept, dept_count[dept], avg, 
            dept_high[dept], dept_low[dept], 
            dept_top_student[dept]
    }
    
    # Overall statistics
    print ""
    print "OVERALL_STATISTICS"
    printf "Total students:,%d\\n", total_students
    printf "Overall average:,.1f\\n", (total_students ? overall_sum / total_students : 0)
    printf "Invalid records:,%d\\n", invalid
    
    # Top 5 students
    print ""
    print "TOP_5_STUDENTS,AVERAGE,DEPARTMENT"
    n = asorti(student_avg, sorted, "@val_num_desc")
    for (i = 1; i <= (n < 5 ? n : 5); i++) {
        student = sorted[i]
        printf "%s,%.1f,%s\\n", student, student_avg[student], student_dept[student]
    }
}' "$CLEANED_FILE" > "$SUMMARY_FILE"

# Step 3: Format final report with sed
if [ $VERBOSE -eq 1 ]; then
    echo "Step 3: Formatting final report..."
fi

{
    # Header
    echo "========================================="
    echo "    $TITLE"
    echo "    Generated: $(date)"
    echo "    Source: $INPUT_FILE"
    echo "========================================="
    echo
    
    # Department summary
    echo "DEPARTMENT SUMMARY"
    echo "------------------"
    sed -n '2,/^$/p' "$SUMMARY_FILE" | sed 's/,/ | /g'
    echo
    
    # Overall statistics
    sed -n '/OVERALL_STATISTICS/,/^$/p' "$SUMMARY_FILE" | 
        sed 's/,/ : /; /^$/d; s/OVERALL_STATISTICS/Overall Statistics/'
    echo
    
    # Top students
    sed -n '/TOP_5_STUDENTS/,/^$/p' "$SUMMARY_FILE" | 
        sed 's/,/ | /g; s/TOP_5_STUDENTS/Top 5 Students/; /^$/d'
    echo
    
    # Footer
    echo "========================================="
    echo "Processed by: Barrackpore College System"
    echo "========================================="
} > "$OUTPUT_FILE"

# Step 4: Final output
if [ $VERBOSE -eq 1 ]; then
    echo "Step 4: Generating output..."
    echo "Report saved to: $OUTPUT_FILE"
    echo
    echo "=== Report Preview ==="
    head -20 "$OUTPUT_FILE"
    echo "..."
fi

echo "Processing complete. Report generated: $OUTPUT_FILE"`,A=()=>{const[r,d]=i.useState(!1),[n,o]=i.useState("sed"),[t,c]=i.useState("basic");return i.useEffect(()=>{const l=setTimeout(()=>d(!0),100);return()=>clearTimeout(l)},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 px-4 py-8",children:[e.jsx("style",{jsx:!0,children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes textFlow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes pulseTransform {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}),e.jsxs("div",{className:s("max-w-6xl mx-auto mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]"),children:[e.jsxs("div",{className:"flex items-center space-x-4 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent",children:"Topic 23: Using sed and awk within Shell Scripts"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:"Mastering text processing powerhouses for data manipulation and transformation"})]})]}),e.jsx("div",{className:"bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"sed"})," (Stream Editor) and",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"awk"})," (Aho, Weinberger, Kernighan) are the Swiss Army knives of Unix text processing. While ",e.jsx("strong",{children:"sed"})," excels at line-by-line editing and pattern substitution, ",e.jsx("strong",{children:"awk"})," is a full-fledged programming language for columnar data processing. Together, they can handle 90% of text processing tasks without resorting to heavier tools like Python or Perl."]})})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-amber-700 dark:text-amber-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"sed vs awk: When to Use Which?"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-blue-200 dark:border-blue-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 font-bold text-xl",children:"sed"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Stream Editor"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Line-by-line text transformation"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Pattern matching and substitution"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Simple, single-line commands"})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Best For:"}),e.jsxs("ul",{className:"text-sm space-y-1",children:[e.jsx("li",{children:"• Search and replace in files"}),e.jsx("li",{children:"• Removing or adding text"}),e.jsx("li",{children:"• Simple text filtering"}),e.jsx("li",{children:"• In-place file editing"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-green-200 dark:border-green-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 font-bold text-xl",children:"awk"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Pattern Scanning & Processing"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Column/field-based processing"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Built-in variables and functions"})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mt-1 mr-3 flex-shrink-0",children:e.jsx("svg",{className:"w-4 h-4 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{className:"text-sm",children:"Arithmetic and string operations"})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Best For:"}),e.jsxs("ul",{className:"text-sm space-y-1",children:[e.jsx("li",{children:"• CSV/TSV data processing"}),e.jsx("li",{children:"• Column calculations and reports"}),e.jsx("li",{children:"• Data aggregation and summaries"}),e.jsx("li",{children:"• Complex text transformations"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-amber-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 mb-8 border border-gray-300 dark:border-gray-700",children:[e.jsx("h4",{className:"text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Text Processing Flow"}),e.jsx("div",{className:"flex flex-col items-center",children:e.jsxs("svg",{width:"100%",height:"180",className:"overflow-visible",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})}),e.jsx("rect",{x:"5%",y:"30",width:"20%",height:"50",rx:"8",fill:"#fef3c7",stroke:"#f59e0b",strokeWidth:"2",className:"hover:fill-amber-200 transition-colors duration-300"}),e.jsx("text",{x:"15%",y:"55",textAnchor:"middle",fill:"#92400e",className:"text-sm font-semibold",children:"Input File"}),e.jsx("text",{x:"15%",y:"70",textAnchor:"middle",fill:"#b45309",className:"text-xs",children:"students.csv"}),e.jsx("rect",{x:"30%",y:"30",width:"20%",height:"50",rx:"8",fill:"#dbeafe",stroke:"#3b82f6",strokeWidth:"2",className:"hover:fill-blue-200 transition-colors duration-300"}),e.jsx("text",{x:"40%",y:"55",textAnchor:"middle",fill:"#1e40af",className:"text-sm font-semibold",children:"sed"}),e.jsx("text",{x:"40%",y:"70",textAnchor:"middle",fill:"#1d4ed8",className:"text-xs",children:"Clean & Transform"}),e.jsx("rect",{x:"55%",y:"30",width:"20%",height:"50",rx:"8",fill:"#dcfce7",stroke:"#10b981",strokeWidth:"2",className:"hover:fill-green-200 transition-colors duration-300"}),e.jsx("text",{x:"65%",y:"55",textAnchor:"middle",fill:"#065f46",className:"text-sm font-semibold",children:"awk"}),e.jsx("text",{x:"65%",y:"70",textAnchor:"middle",fill:"#047857",className:"text-xs",children:"Analyze & Report"}),e.jsx("rect",{x:"80%",y:"30",width:"15%",height:"50",rx:"8",fill:"#f5f3ff",stroke:"#8b5cf6",strokeWidth:"2",className:"hover:fill-purple-200 transition-colors duration-300"}),e.jsx("text",{x:"87.5%",y:"55",textAnchor:"middle",fill:"#5b21b6",className:"text-sm font-semibold",children:"Output"}),e.jsx("text",{x:"87.5%",y:"70",textAnchor:"middle",fill:"#7c3aed",className:"text-xs",children:"report.txt"}),e.jsx("path",{d:"M150,55 L210,55",stroke:"#f59e0b",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M270,55 L330,55",stroke:"#f59e0b",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M390,55 L450,55",stroke:"#f59e0b",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"1s",repeatCount:"indefinite"})}),e.jsxs("g",{transform:"translate(0, 110)",children:[e.jsx("rect",{x:"10%",y:"0",width:"15%",height:"30",rx:"6",fill:"#fef3c7",stroke:"#f59e0b",strokeWidth:"1"}),e.jsx("text",{x:"17.5%",y:"18",textAnchor:"middle",fill:"#92400e",className:"text-xs",children:"John,Math,85"}),e.jsx("rect",{x:"30%",y:"0",width:"15%",height:"30",rx:"6",fill:"#dbeafe",stroke:"#3b82f6",strokeWidth:"1"}),e.jsx("text",{x:"37.5%",y:"18",textAnchor:"middle",fill:"#1e40af",className:"text-xs",children:"JOHN,Math,85"}),e.jsx("rect",{x:"50%",y:"0",width:"15%",height:"30",rx:"6",fill:"#dcfce7",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"57.5%",y:"18",textAnchor:"middle",fill:"#065f46",className:"text-xs",children:"Math: 85"}),e.jsx("rect",{x:"70%",y:"0",width:"15%",height:"30",rx:"6",fill:"#f5f3ff",stroke:"#8b5cf6",strokeWidth:"1"}),e.jsx("text",{x:"77.5%",y:"18",textAnchor:"middle",fill:"#5b21b6",className:"text-xs",children:"Math Avg: 85"})]})]})})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[200ms]"),children:[e.jsx("div",{className:"flex space-x-4 mb-6 overflow-x-auto",children:["sed","awk"].map(l=>e.jsx("button",{onClick:()=>o(l),className:s("px-6 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap",n===l?l==="sed"?"bg-blue-500 text-white shadow-lg":"bg-green-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:l.toUpperCase()},l))}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700",children:[n==="sed"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 font-bold text-xl",children:"sed"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"sed - Stream Editor"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Reads input line by line, applies commands, outputs results"})]})]}),e.jsx("div",{className:"flex space-x-2 mb-6 overflow-x-auto",children:["basic","substitution","deletion","transformation"].map(l=>e.jsx("button",{onClick:()=>c(l),className:s("px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap text-sm",t===l?"bg-blue-500 text-white shadow":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:l.charAt(0).toUpperCase()+l.slice(1)},l))}),e.jsxs("div",{children:[t==="basic"&&e.jsx(a,{fileModule:T,title:"Basic sed Operations",highlightLines:[2,3,4,5,6,7,8,9,10,11,12]}),t==="substitution"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Substitution Commands"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed 's/old/new/' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Replace first occurrence per line"})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed 's/old/new/g' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Replace all occurrences (global)"})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed 's/old/new/2' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Replace second occurrence only"})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed 's/old/new/I' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Case-insensitive replacement"})]})]})]}),t==="deletion"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Deletion Commands"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:"sed '5d' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Delete line 5"})]}),e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:"sed '1,3d' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Delete lines 1-3"})]}),e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:"sed '/pattern/d' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Delete lines matching pattern"})]}),e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/30 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:"sed '/start/,/end/d' file.txt"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Delete range between patterns"})]})]})]}),t==="transformation"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Advanced Transformations"}),e.jsx(a,{fileModule:R,title:"Advanced sed Examples",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]})]})]})]}),n==="awk"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 font-bold text-xl",children:"awk"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-700 dark:text-gray-300",children:"awk - Pattern Scanning Language"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Processes input as records and fields with built-in programming"})]})]}),e.jsx("div",{className:"flex space-x-2 mb-6 overflow-x-auto",children:["basic","fields","patterns","functions"].map(l=>e.jsx("button",{onClick:()=>c(l),className:s("px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap text-sm",t===l?"bg-green-500 text-white shadow":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:l.charAt(0).toUpperCase()+l.slice(1)},l))}),e.jsxs("div",{children:[t==="basic"&&e.jsx(a,{fileModule:C,title:"Basic awk Operations",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15]}),t==="fields"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Field-Based Processing"}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/30 rounded-lg mb-4",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Built-in Variables"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-3",children:[e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"$0"}),e.jsx("span",{className:"text-sm ml-2",children:"Entire line"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"$1"}),e.jsx("span",{className:"text-sm ml-2",children:"First field"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"$NF"}),e.jsx("span",{className:"text-sm ml-2",children:"Last field"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"NR"}),e.jsx("span",{className:"text-sm ml-2",children:"Record number"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"NF"}),e.jsx("span",{className:"text-sm ml-2",children:"Number of fields"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-2 py-1 rounded",children:"FS"}),e.jsx("span",{className:"text-sm ml-2",children:"Field separator"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:["# Print first and last field of each line",e.jsx("br",{}),"awk '{print $1, $NF}' students.csv"]})}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:["# Sum values in third column",e.jsx("br",{}),`awk '{sum += $3} END {print "Total:", sum}' data.txt`]})}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:["# Count lines with more than 5 fields",e.jsx("br",{}),"awk 'NF > 5 {count++} END {print count}' file.txt"]})})]})]}),t==="patterns"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Pattern Matching"}),e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg mb-4",children:[e.jsx("h5",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Pattern Types"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"/regex/"}),e.jsx("span",{className:"text-sm ml-2",children:"Regular expression"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"$3 > 50"}),e.jsx("span",{className:"text-sm ml-2",children:"Field comparison"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"BEGIN"}),e.jsx("span",{className:"text-sm ml-2",children:"Before processing"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded",children:"END"}),e.jsx("span",{className:"text-sm ml-2",children:"After processing"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:['# Process only lines containing "Math"',e.jsx("br",{}),"awk '/Math/ {print $1, $3}' students.csv"]})}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:["# Students with score > 80",e.jsx("br",{}),`awk '$3 > 80 {print $1, ":", $3}' grades.txt`]})}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700",children:e.jsxs("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:["# Add header and footer",e.jsx("br",{}),`awk 'BEGIN {print "Student Report"}
                                 {print $0}
                                 END {print "Total:", NR, "students"}' file.txt`]})})]})]}),t==="functions"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300",children:"Built-in Functions"}),e.jsx(a,{fileModule:P,title:"Advanced awk with Functions",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[300ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"sed + awk: Power Combination"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx(a,{fileModule:M,title:"Combined sed and awk Processing",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]}),e.jsxs("div",{className:"mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6 border border-purple-200 dark:border-purple-700",children:[e.jsx("h4",{className:"text-lg font-bold text-purple-800 dark:text-purple-300 mb-3",children:"Pipeline Strategy for Barrackpore College"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Tuhina uses this pipeline approach for processing student data:"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium",children:"sed cleans the data:"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-purple-100 dark:bg-purple-900 p-1 rounded mt-1",children:"Remove extra spaces, fix formatting, standardize names"})]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium",children:"awk analyzes the data:"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-purple-100 dark:bg-purple-900 p-1 rounded mt-1",children:"Calculate averages, generate reports, filter results"})]})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium",children:"sed formats the output:"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-purple-100 dark:bg-purple-900 p-1 rounded mt-1",children:"Add headers, adjust spacing, create final presentation"})]})]})]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-blue-300 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"sed First"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed 's/,,/,NA,/g' | awk -F, '{...}'"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Clean data before processing with awk"})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-green-300 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"awk First"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:"awk '{print $1}' | sed 's/.$//'"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Extract data then clean with sed"})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-purple-300 dark:border-purple-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"Both Together"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-purple-100 dark:bg-purple-900 p-2 rounded",children:"sed -n '10,20p' | awk 'NR%2==0'"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Extract range with sed, filter with awk"})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[400ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"Production-Ready Example"]}),e.jsx(a,{fileModule:I,title:"Student Grade Processing System",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-xl border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h4",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2",children:"Real Usage in Shyamnagar"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Swadeep runs this script monthly to process grades for 500+ students:",e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-emerald-100 dark:bg-emerald-900 p-2 rounded mt-2",children:'./grade_processor.sh -i raw_grades.csv -o report_2024_03.pdf -t "March Report"'})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-xl border border-amber-200 dark:border-amber-700",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Key Techniques Used"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"sed for data cleaning and standardization"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"awk for calculations and aggregation"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Pipeline chaining for efficiency"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-2 flex-shrink-0"}),e.jsx("span",{children:"Error handling and validation"})]})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[500ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Performance Optimization"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-red-200 dark:border-red-700",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-3",children:"Common Performance Issues"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{children:"Too many sed/awk calls in loops"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{children:"Reading same file multiple times"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),e.jsx("span",{children:"Using shell loops instead of awk arrays"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700",children:[e.jsx("h4",{className:"font-bold text-green-800 dark:text-green-300 mb-3",children:"Optimization Tips"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsxs("span",{children:["Combine multiple sed commands with ",e.jsx("code",{className:"text-xs",children:"-e"})]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{children:"Use awk arrays for grouping instead of sort|uniq"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})})}),e.jsx("span",{children:"Process data in single pass when possible"})]})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl border border-blue-200 dark:border-blue-700",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Performance Comparison"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"text-center p-3 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-red-600 dark:text-red-400",children:"10s"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Shell loop with grep"})]}),e.jsxs("div",{className:"text-center p-3 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-amber-600 dark:text-amber-400",children:"2s"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Single sed command"})]}),e.jsxs("div",{className:"text-center p-3 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-green-600 dark:text-green-400",children:"0.5s"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Optimized awk"})]})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-3",children:"Abhronila reduced grade processing time from 10 minutes to 30 seconds by replacing shell loops with optimized awk scripts for Ichapur school data."})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[600ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-xl p-5 border border-red-200 dark:border-red-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Pitfall 1: Unquoted Special Characters"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-red-100 dark:bg-red-900 p-2 rounded",children:`# WRONG: &, /, $ need escaping
sed s/old/new/ file.txt`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:`# RIGHT: Use different delimiters or escape
sed 's|old|new|' file.txt
sed 's/old\\/path/new\\/path/' file.txt`}),e.jsx("p",{className:"text-red-700 dark:text-red-400 text-sm",children:"Students in Barrackpore often struggle with paths containing slashes."})]})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-200 dark:border-amber-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Pitfall 2: Forgetting sed -i Extension"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-amber-100 dark:bg-amber-900 p-2 rounded",children:`# WRONG: No backup, dangerous on macOS
sed -i 's/old/new/' important.txt`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:`# RIGHT: Always provide backup extension
sed -i.bak 's/old/new/' important.txt
# Or test first
sed 's/old/new/' important.txt > test.txt`})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-700 hover:shadow-lg transition-shadow duration-300",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Pitfall 3: awk Field Number Confusion"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-blue-100 dark:bg-blue-900 p-2 rounded",children:`# WRONG: Assuming fixed number of fields
awk '{print $5}' file.txt  # Might be empty!`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-green-100 dark:bg-green-900 p-2 rounded",children:`# RIGHT: Check NF or use $NF
awk 'NF >= 5 {print $5}' file.txt
awk '{print $(NF-1)}' file.txt  # Second from last`}),e.jsx("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:"Debangshu spent hours debugging why his reports were empty before discovering some lines had fewer fields."})]})]})]})]}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[700ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Best Practices"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"sed Best Practices"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Always quote sed expressions"})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-sm",children:"-i.bak"})," for in-place editing"]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Test with ",e.jsx("code",{className:"text-sm",children:"sed -n"})," before making changes"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3",children:"awk Best Practices"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Set ",e.jsx("code",{className:"text-sm",children:"FS"})," and ",e.jsx("code",{className:"text-sm",children:"OFS"})," explicitly"]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-sm",children:"BEGIN"})," for initialization"]})]}),e.jsxs("li",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{children:"Store complex scripts in separate files"})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[800ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl p-6 border border-amber-300 dark:border-amber-700 hover:shadow-2xl transition-all duration-500 group",children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-amber-800 dark:text-amber-300",children:"Teacher's Note"}),e.jsx("p",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Sukanta Hui • 27 years experience • Programming Languages, RDBMS"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Professional Insight:"})," In my 27 years teaching across Barrackpore, Shyamnagar, and Ichapur, I've seen sed and awk separate amateur scripters from professionals. These tools are not just commands—they're complete text processing languages that can replace hundreds of lines of Python or Java code."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-2",children:"Golden Rules for Mastery:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("strong",{children:"sed is for editing, awk is for processing."})," Use sed when you need to change text, awk when you need to analyze it."]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Always test with sample data first."})," Create a small test file before running on production data. Tuhina keeps a ",e.jsx("code",{className:"text-sm",children:"test_samples/"})," directory for this."]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("div",{className:"w-2 h-2 rounded-full bg-amber-500 mt-2 mr-3 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Learn regular expressions well."})," Both tools rely heavily on regex. Spend time mastering patterns—it pays back exponentially."]})]})]})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Pro Tip:"})," When Swadeep processes Naihati school data, he writes complex awk scripts to files (",e.jsx("code",{className:"text-sm",children:"process.awk"}),") and runs them with ",e.jsx("code",{className:"text-sm",children:"awk -f process.awk data.csv"}),". This makes them readable, reusable, and much easier to debug than one-liners."]})]}),e.jsx("div",{className:"mt-4 pt-4 border-t border-amber-200 dark:border-amber-700",children:e.jsx("p",{className:"text-sm text-amber-700 dark:text-amber-400",children:"Email: sukantahui@codernaccotax.co.in • Mobile: 7003756860"})})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[900ms]"),children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"What You Should Remember"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"sed Syntax"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:e.jsx("code",{className:"text-sm",children:"sed 's/pattern/replacement/flags'"})})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"awk Structure"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:e.jsx("code",{className:"text-sm",children:"pattern { action }"})})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Key Variables"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["sed: ",e.jsx("code",{className:"text-sm",children:"&"}),", ",e.jsx("code",{className:"text-sm",children:"\\1"}),e.jsx("br",{}),"awk: ",e.jsx("code",{className:"text-sm",children:"$0"}),", ",e.jsx("code",{className:"text-sm",children:"$1"}),", ",e.jsx("code",{className:"text-sm",children:"NR"}),", ",e.jsx("code",{className:"text-sm",children:"NF"})]})]})]}),e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-400 font-bold",children:"4"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-700 dark:text-gray-300",children:"Safety First"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Always backup: ",e.jsx("code",{className:"text-sm",children:"sed -i.bak"})]})]})]})]})]})]}),e.jsx("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1000ms]"),children:e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-300 dark:border-cyan-700",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-800 dark:text-cyan-300 mb-4 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you run ",e.jsx("code",{className:"text-sm",children:"sed 's/.*/\\U&/' file.txt"}),"? Why does ",e.jsx("code",{className:"text-sm",children:"\\U"})," work in GNU sed but not BSD sed? How would you make it portable?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing this:"})," In the production script, what if Abhronila needs to handle CSV files with quoted fields containing commas? How would you modify the awk field separator?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," How would you combine sed and awk to extract all email addresses from a mixed-format log file and count how many are from the ",e.jsx("code",{className:"text-sm",children:"@barrackpore.edu"})," domain?"]})]})]})}),e.jsxs("section",{className:s("mb-12",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1100ms]"),children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300",children:"Professional Tips & Tricks"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"sed Portability Hack"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["For case-insensitive search across sed versions:",e.jsx("code",{className:"text-sm block mt-1 bg-blue-100 dark:bg-blue-900 p-2 rounded",children:"sed '/[Pp][Aa][Tt][Tt][Ee][Rr][Nn]/d'"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),"awk Debugging Trick"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Print debugging info without stopping:",e.jsx("code",{className:"text-sm block mt-1 bg-green-100 dark:bg-green-900 p-2 rounded",children:`awk '{print NR ": " $0 > "/dev/stderr"; print $1}'`})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1",children:[e.jsxs("h4",{className:"font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-amber-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"})}),"Production Trick"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["For Barrackpore data, I pipe through tee to debug:",e.jsx("code",{className:"text-sm block mt-1 bg-amber-100 dark:bg-amber-900 p-2 rounded",children:"sed '...' | tee /tmp/debug.log | awk '...'"})]})]})]})]})]}),e.jsx("div",{className:s("max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700",r&&"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] motion-safe:animation-delay-[1200ms]"),children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Topic 23: Using sed and awk within Shell Scripts"}),e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{className:"px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors duration-300",children:"Previous: Command-line Option Parsing"}),e.jsx("button",{className:"px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors duration-300",children:"Next: Debugging Techniques"})]})]})})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),O=`#!/bin/bash\r
# debug_example1.sh - Basic set -x demonstration\r
# Shows how set -x prints each command before execution\r
\r
echo "Starting backup process..."\r
\r
# Enable debug mode\r
set -x\r
\r
USER="abhronila"\r
echo "Backing up files for user: $USER"\r
\r
BACKUP_DIR="/home/$USER/backups"\r
echo "Backup completed at: $(date)"\r
\r
# Turn off debug mode\r
set +x\r
\r
echo "Backup process finished."`,D=`#!/bin/bash\r
# debug_example2.sh - set -e demonstration\r
# Script exits immediately when any command fails\r
\r
set -e  # Exit on error\r
\r
echo "Processing file: data1.txt"\r
# Simulate successful processing\r
sleep 0.1\r
echo "File processed successfully"\r
\r
echo "Processing file: data2.txt"\r
# Another successful operation\r
sleep 0.1\r
echo "File processed successfully"\r
\r
echo "Processing file: /nonexistent"\r
# This command will fail\r
ls /nonexistent\r
\r
# This line will never execute because of set -e\r
echo "This message will not appear"\r
\r
# Note: The script exits with the exit code of the failed command`,B=`#!/bin/bash\r
# debug_example3.sh - Combined set -ex\r
# Shows both trace and exit-on-error behavior\r
\r
set -ex  # Enable both trace mode and exit on error\r
\r
# Function to process user data\r
process_user() {\r
    local username="$1"\r
    local home_dir="/home/$username"\r
    \r
    echo "Processing user: $username"\r
    \r
    # Check if user home exists\r
    if [ ! -d "$home_dir" ]; then\r
        echo "Error: Home directory not found for $username"\r
        return 1\r
    fi\r
    \r
    # Count files in user's home\r
    file_count=$(find "$home_dir" -type f -name "*.txt" 2>/dev/null | wc -l)\r
    echo "Found $file_count text files"\r
    \r
    return 0\r
}\r
\r
# Main script\r
echo "Starting user data processing..."\r
\r
# Process multiple users\r
process_user "swadeep"\r
process_user "tuhina"\r
\r
# This will fail and exit the script\r
process_user "nonexistentuser"\r
\r
echo "Processing complete"  # This won't execute`,U=`#!/bin/bash\r
# debug_example4.sh - Script to test with bash -x\r
# Run with: bash -x debug_example4.sh <username>\r
\r
# Check if username is provided\r
if [ $# -eq 0 ]; then\r
    echo "Usage: $0 <username>"\r
    echo "Example: $0 swadeep"\r
    exit 1\r
fi\r
\r
USERNAME="$1"\r
BASE_DIR="/tmp/backup_test"\r
\r
echo "Starting backup simulation for user: $USERNAME"\r
\r
# Create backup directory\r
mkdir -p "$BASE_DIR/$USERNAME"\r
\r
# Create some test files\r
for i in {1..3}; do\r
    echo "Test file $i for $USERNAME" > "$BASE_DIR/$USERNAME/file$i.txt"\r
done\r
\r
# List created files\r
echo "Created files:"\r
ls -la "$BASE_DIR/$USERNAME/"\r
\r
# Calculate total size\r
total_size=$(du -sh "$BASE_DIR/$USERNAME" | cut -f1)\r
echo "Total backup size: $total_size"\r
\r
# Cleanup (comment out for debugging)\r
# rm -rf "$BASE_DIR/$USERNAME"\r
\r
echo "Backup simulation completed."`,F=`#!/bin/bash\r
# debug_example5.sh - Custom debug function with levels\r
# Shows professional debugging approach\r
\r
# Debug levels\r
DEBUG_LEVEL=\${DEBUG_LEVEL:-0}  # 0=off, 1=error, 2=warning, 3=info, 4=debug\r
\r
# Custom debug function\r
debug() {\r
    local level="$1"\r
    local message="$2"\r
    \r
    if [ "$DEBUG_LEVEL" -ge "$level" ]; then\r
        case "$level" in\r
            1) prefix="[ERROR] " ;;\r
            2) prefix="[WARN]  " ;;\r
            3) prefix="[INFO]  " ;;\r
            4) prefix="[DEBUG] " ;;\r
            *) prefix="" ;;\r
        esac\r
        \r
        # Print with timestamp and script name\r
        echo "$(date '+%Y-%m-%d %H:%M:%S') \${prefix}\${BASH_SOURCE[0]##*/}:\${BASH_LINENO[0]} - $message" >&2\r
    fi\r
}\r
\r
# Main processing function\r
process_data() {\r
    local input_file="$1"\r
    local output_file="$2"\r
    \r
    debug 3 "Starting to process $input_file"\r
    \r
    # Check if input file exists\r
    if [ ! -f "$input_file" ]; then\r
        debug 1 "Input file not found: $input_file"\r
        return 1\r
    fi\r
    \r
    # Count lines in input file\r
    line_count=$(wc -l < "$input_file")\r
    debug 4 "File has $line_count lines"\r
    \r
    # Process each line\r
    local processed=0\r
    while IFS= read -r line; do\r
        # Skip empty lines\r
        if [ -z "$line" ]; then\r
            debug 4 "Skipping empty line"\r
            continue\r
        fi\r
        \r
        # Process the line (example: convert to uppercase)\r
        echo "$line" | tr '[:lower:]' '[:upper:]' >> "$output_file"\r
        processed=$((processed + 1))\r
        \r
        debug 4 "Processed line: $line"\r
    done < "$input_file"\r
    \r
    debug 3 "Processed $processed lines from $input_file"\r
    return 0\r
}\r
\r
# Main script\r
debug 3 "Script started with DEBUG_LEVEL=$DEBUG_LEVEL"\r
\r
# Create test data\r
TEST_INPUT="/tmp/test_input.txt"\r
TEST_OUTPUT="/tmp/test_output.txt"\r
\r
cat > "$TEST_INPUT" << EOF\r
Hello from Barrackpore\r
Greetings from Shyamnagar\r
Welcome from Ichapur\r
EOF\r
\r
debug 4 "Created test input file: $TEST_INPUT"\r
\r
# Process the data\r
if process_data "$TEST_INPUT" "$TEST_OUTPUT"; then\r
    debug 3 "Data processing completed successfully"\r
    echo "Output file contents:"\r
    cat "$TEST_OUTPUT"\r
else\r
    debug 1 "Data processing failed"\r
    exit 1\r
fi\r
\r
# Cleanup\r
rm -f "$TEST_INPUT" "$TEST_OUTPUT"\r
debug 3 "Cleanup completed"\r
\r
debug 3 "Script finished"`;function W(){const[r,d]=i.useState(!1);return i.useEffect(()=>{d(!0)},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-100 p-4 md:p-8 dark",children:[e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16","transform transition-all duration-700",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300",children:"Topic 24: Debugging Techniques"}),e.jsx("p",{className:"text-xl text-gray-300 mb-6",children:"Mastering the art of troubleshooting shell scripts with professional debugging tools"}),e.jsxs("div",{className:"flex flex-wrap gap-4 mb-8",children:[e.jsx("span",{className:"px-4 py-2 bg-blue-900/50 rounded-full text-blue-300 border border-blue-700/50",children:"set -x"}),e.jsx("span",{className:"px-4 py-2 bg-purple-900/50 rounded-full text-purple-300 border border-purple-700/50",children:"set -e"}),e.jsx("span",{className:"px-4 py-2 bg-green-900/50 rounded-full text-green-300 border border-green-700/50",children:"bash -x"}),e.jsx("span",{className:"px-4 py-2 bg-red-900/50 rounded-full text-red-300 border border-red-700/50",children:"Debug Traps"})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-150 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-cyan-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})}),"Why Debugging Matters"]}),e.jsxs("p",{className:"text-lg text-gray-300 mb-6 leading-relaxed",children:["Debugging is the process of finding and fixing errors in your shell scripts. Even experienced developers like ",e.jsx("span",{className:"text-cyan-300",children:"Debangshu"})," from Barrackpore spend significant time debugging. A script that works on your machine might fail on",e.jsx("span",{className:"text-cyan-300",children:"Tuhina's"})," system in Shyamnagar due to different environments."]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-blue-300",children:"The Debugging Mindset"}),e.jsxs("ul",{className:"space-y-2 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsx("span",{children:"Assume nothing works until proven"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsx("span",{children:"Isolate the problem step by step"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsx("span",{children:"Read error messages carefully"})]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-purple-300",children:"Common Debugging Scenarios"}),e.jsxs("ul",{className:"space-y-2 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),e.jsx("span",{children:"Variable not expanding as expected"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),e.jsx("span",{children:"Script exits without error message"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),e.jsx("span",{children:"Permission or path issues"})]})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-300 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-blue-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z",clipRule:"evenodd"})}),"set -x: Print Each Command Before Execution"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-gray-200",children:"Concept Explanation"}),e.jsxs("p",{className:"text-lg text-gray-300 mb-6 leading-relaxed",children:["When you add ",e.jsx("code",{className:"text-blue-300",children:"set -x"})," (or ",e.jsx("code",{className:"text-blue-300",children:"set -o xtrace"}),") at the beginning of your script, Bash will print each command to stderr before executing it. This is invaluable for understanding the flow of execution and seeing exactly what's happening."]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-green-300",children:"How It Works"}),e.jsxs("ul",{className:"space-y-3 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Shows expanded variables (after substitution)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Reveals actual command being executed"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:["Prefixes each line with ",e.jsx("code",{className:"text-green-300",children:"+"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:["Can be turned off with ",e.jsx("code",{className:"text-green-300",children:"set +x"})]})]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-amber-300",children:"Real-World Use Case"}),e.jsxs("p",{className:"text-gray-300 mb-3",children:["Imagine ",e.jsx("span",{className:"text-amber-300",children:"Swadeep"})," is debugging a backup script that's failing only when run from cron. With ",e.jsx("code",{className:"text-amber-300",children:"set -x"}),", he can see:"]}),e.jsxs("ul",{className:"text-gray-300 space-y-2",children:[e.jsx("li",{children:"• What paths are being used"}),e.jsx("li",{children:"• How variables expand in different environments"}),e.jsx("li",{children:"• Which specific command fails"})]})]})]})]}),e.jsx(a,{fileModule:O,title:"Basic Debug Example with set -x",highlightLines:[2,3,4,5,6,7]}),e.jsxs("div",{className:"mt-6 p-4 bg-blue-900/20 rounded-lg border border-blue-700/30",children:[e.jsx("h4",{className:"text-lg font-semibold mb-2 text-blue-300",children:"Expected Output:"}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/50 p-4 rounded",children:`+ echo 'Starting backup process...'
Starting backup process...
+ USER=abhronila
+ echo 'Backing up files for user: abhronila'
Backing up files for user: abhronila
+ BACKUP_DIR=/home/abhronila/backups
+ date
+ echo 'Backup completed at: Mon Dec 12 14:30:45 IST 2023'
Backup completed at: Mon Dec 12 14:30:45 IST 2023`})]}),e.jsxs("div",{className:"mt-6 p-4 bg-purple-900/20 rounded-lg border border-purple-700/30",children:[e.jsx("h4",{className:"text-lg font-semibold mb-2 text-purple-300",children:"Hint Section"}),e.jsxs("p",{className:"text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Think about:"})," Why does ",e.jsx("code",{className:"text-purple-300",children:"set -x"}),"show the command ",e.jsx("em",{children:"after"})," variable expansion? Try running the same script without",e.jsx("code",{className:"text-purple-300",children:"set -x"})," and compare the outputs."]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-450 hover:border-red-500/30 hover:shadow-2xl hover:shadow-red-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-red-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",clipRule:"evenodd"})}),"set -e: Exit Immediately on Error"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-gray-200",children:"Concept Explanation"}),e.jsxs("p",{className:"text-lg text-gray-300 mb-6 leading-relaxed",children:["The ",e.jsx("code",{className:"text-red-300",children:"set -e"})," option (or ",e.jsx("code",{className:"text-red-300",children:"set -o errexit"}),") tells Bash to exit immediately if any command exits with a non-zero status. This prevents scripts from continuing after an error, which could cause more damage."]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-green-300",children:"When to Use set -e"}),e.jsxs("ul",{className:"space-y-3 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Production scripts where failure should stop execution"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Critical operations like database updates"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"When you want to know the first point of failure"})]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-amber-300",children:"When NOT to Use set -e"}),e.jsxs("ul",{className:"space-y-3 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Interactive scripts where you want to handle errors manually"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"When using commands that may fail intentionally"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"During cleanup operations in traps"})]})]})]})]})]}),e.jsx(a,{fileModule:D,title:"set -e: Exit on Error Example",highlightLines:[2,3,4,5,6,7,8,9]}),e.jsxs("div",{className:"mt-6 p-4 bg-red-900/20 rounded-lg border border-red-700/30",children:[e.jsx("h4",{className:"text-lg font-semibold mb-2 text-red-300",children:"Expected Behavior:"}),e.jsxs("p",{className:"text-gray-300 mb-2",children:["The script will exit at line 6 because ",e.jsx("code",{className:"text-red-300",children:"ls /nonexistent"}),"returns a non-zero exit code. Line 7 will never execute."]}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/50 p-4 rounded",children:`Processing file: data1.txt
File processed successfully
Processing file: data2.txt
File processed successfully
Processing file: /nonexistent
ls: cannot access '/nonexistent': No such file or directory
[Script exits here with code 2]`})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-600 hover:border-green-500/30 hover:shadow-2xl hover:shadow-green-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-green-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z",clipRule:"evenodd"})}),"Combining Debug Options: set -ex"]}),e.jsxs("div",{className:"mb-8",children:[e.jsxs("p",{className:"text-lg text-gray-300 mb-6 leading-relaxed",children:["Professional shell scripters often combine debugging options. The most common combination is",e.jsx("code",{className:"text-green-300",children:"set -ex"}),", which enables both trace mode and exit-on-error. This gives you the best of both worlds: detailed execution tracing and automatic error detection."]}),e.jsx(a,{fileModule:B,title:"Combined set -ex Example",highlightLines:[2,4,5,6,7,8]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-cyan-300",children:"Professional Tip"}),e.jsxs("p",{className:"text-gray-300",children:["Use ",e.jsx("code",{className:"text-cyan-300",children:"set -euxo pipefail"})," for maximum safety:"]}),e.jsxs("ul",{className:"mt-3 space-y-2 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-cyan-300",children:"-e"}),": Exit on error"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-cyan-300",children:"-u"}),": Exit on undefined variables"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-cyan-300",children:"-x"}),": Print commands"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-cyan-300",children:"-o pipefail"}),": Catch pipe failures"]})]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-amber-300",children:"Temporary Debugging"}),e.jsx("p",{className:"text-gray-300 mb-3",children:"Sometimes you only want debugging for specific sections:"}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/70 p-3 rounded",children:`#!/bin/bash
# Normal execution here
set -x  # Start debugging
# Debug this section
set +x  # Stop debugging
# Continue normally`})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-750 hover:border-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.114-.035l1.063-1.063A3 3 0 009 8.172z",clipRule:"evenodd"})}),"bash -x: Debugging Without Modifying Scripts"]}),e.jsxs("div",{className:"mb-8",children:[e.jsxs("p",{className:"text-lg text-gray-300 mb-6 leading-relaxed",children:["You can debug scripts without editing them by using ",e.jsx("code",{className:"text-yellow-300",children:"bash -x"}),"on the command line. This is especially useful when:"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-green-300",children:"Command Line Debugging"}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/70 p-4 rounded",children:`# Debug entire script
bash -x script.sh

# Debug specific script with arguments
bash -x backup.sh /home/tuhina/data

# Debug from stdin
bash -x << 'EOF'
echo "Hello from stdin"
ls /tmp
EOF

# Combine with other options
bash -ex script.sh  # -e for exit on error too`})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-blue-300",children:"Practical Example"}),e.jsxs("p",{className:"text-gray-300 mb-3",children:["When ",e.jsx("span",{className:"text-blue-300",children:"Abhronila"})," gets a script from her colleague in Ichapur that's failing, she can debug it without risking changes:"]}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/70 p-4 rounded",children:`$ bash -x problematic_script.sh
+ check_dependencies
+ which docker
+ echo 'Docker found at: /usr/bin/docker'
Docker found at: /usr/bin/docker
+ backup_files
+ tar czf backup.tar.gz /important/data
tar: /important/data: Cannot stat: No such file or directory
[Script fails here]`})]})]}),e.jsx(a,{fileModule:U,title:"Script to Debug with bash -x",highlightLines:[]}),e.jsxs("div",{className:"mt-6 p-4 bg-yellow-900/20 rounded-lg border border-yellow-700/30",children:[e.jsx("h4",{className:"text-lg font-semibold mb-2 text-yellow-300",children:"Exercise:"}),e.jsxs("p",{className:"text-gray-300",children:["Run this script with: ",e.jsx("code",{className:"text-yellow-300",children:"bash -x topic24_files/debug_example4.sh Swadeep"}),e.jsx("br",{}),e.jsx("span",{className:"font-semibold",children:"Observe carefully:"})," How does the variable ",e.jsx("code",{className:"text-yellow-300",children:"$1"}),"expand in the debug output?"]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-900 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-900/20",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-purple-300 flex items-center gap-3",children:[e.jsx("svg",{className:"w-8 h-8",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{d:"M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zm4.657 2.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zm3 6v-1h4v1a2 2 0 11-4 0zm4-2c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z"})}),"Advanced Debugging Techniques"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx(a,{fileModule:F,title:"Custom Debug Function with Levels",highlightLines:[3,4,5,6,7,8,10,11,12,13,16,17,22,23]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-green-300",children:"Debug Function Benefits"}),e.jsxs("ul",{className:"space-y-3 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Can be turned on/off with environment variable"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Adds timestamps and script name automatically"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Can write to log file instead of stderr"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"}),e.jsx("span",{children:"Supports different debug levels (INFO, DEBUG, ERROR)"})]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-blue-300",children:"Using PS4 for Custom Debug Output"}),e.jsxs("p",{className:"text-gray-300 mb-3",children:["The ",e.jsx("code",{className:"text-blue-300",children:"PS4"})," variable controls what's printed before each debug line when using ",e.jsx("code",{className:"text-blue-300",children:"set -x"}),":"]}),e.jsx("pre",{className:"text-sm text-gray-300 bg-gray-900/70 p-3 rounded",children:"# Show line numbers and function names\nexport PS4='+ ${BASH_SOURCE}:${LINENO}: ${FUNCNAME[0]:+${FUNCNAME[0]}(): }'\n\n# Show timestamp and script name\nexport PS4='+ $(date \"+%T\"): [${BASH_SOURCE##*/}:${LINENO}] '"})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-red-900/10 backdrop-blur-sm border border-red-700/30","transform transition-all duration-700 delay-1050",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsx("h2",{className:"text-3xl font-bold mb-6 text-red-300",children:"Common Pitfalls & Mistakes"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 bg-red-900/20 rounded-xl border border-red-700/30",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-red-300",children:"Beginner Mistakes"}),e.jsxs("ul",{className:"space-y-4 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Forgetting set +x:"})," Leaving debug mode on in production"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Overusing set -e:"})," Breaking scripts that handle errors intentionally"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Ignoring pipefail:"})," Missing errors in pipelines like",e.jsx("code",{className:"text-red-300 mx-1",children:"cmd1 | cmd2 | cmd3"})]})]})]})]}),e.jsxs("div",{className:"p-6 bg-red-900/20 rounded-xl border border-red-700/30",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-amber-300",children:"Conceptual Misunderstandings"}),e.jsxs("ul",{className:"space-y-4 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"!"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"set -x shows commands before execution:"}),"It shows the command that ",e.jsx("em",{children:"will be"})," executed, not what you typed"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"!"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Debug output goes to stderr:"}),"This is why you can redirect normal output separately"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-sm font-bold",children:"!"})}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"bash -x works on any script:"}),"Even scripts without shebang or permission issues"]})]})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-green-900/10 backdrop-blur-sm border border-green-700/30","transform transition-all duration-700 delay-1200",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsx("h2",{className:"text-3xl font-bold mb-6 text-green-300",children:"Best Practices"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-green-300",children:"Coding Standards"}),e.jsxs("ul",{className:"space-y-4 text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsxs("span",{children:["Always start production scripts with ",e.jsx("code",{className:"text-green-300",children:"set -euo pipefail"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsxs("span",{children:["Use a debug flag: ",e.jsx("code",{className:"text-green-300",children:"DEBUG=${DEBUG:-false}"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-green-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),e.jsx("span",{children:"Log to both console and file in production"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-blue-300",children:"Debugging Workflow"}),e.jsxs("ol",{className:"space-y-4 text-gray-300 list-decimal pl-5",children:[e.jsx("li",{children:"First, run script normally to see the error"}),e.jsxs("li",{children:["Add ",e.jsx("code",{className:"text-blue-300",children:"set -x"})," at the top"]}),e.jsxs("li",{children:["Run with ",e.jsx("code",{className:"text-blue-300",children:"bash -x script.sh"})," if needed"]}),e.jsx("li",{children:"Isolate the failing command"}),e.jsx("li",{children:"Test the command manually"}),e.jsx("li",{children:"Fix and remove debug code before commit"})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto mb-16 p-8 rounded-2xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-700/30","transform transition-all duration-700 delay-1350 hover:border-blue-500/50",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsxs("div",{className:"flex items-start gap-4 mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xl font-bold",children:"SH"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-blue-300",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4 text-gray-300",children:[e.jsxs("p",{className:"text-lg",children:["Debugging is not just about finding errors—it's about understanding how your code actually runs versus how you think it runs. I've seen students like ",e.jsx("span",{className:"text-blue-300",children:"Swadeep"})," from Naihati spend hours on problems that",e.jsx("code",{className:"text-blue-300",children:"set -x"})," would solve in minutes."]}),e.jsxs("div",{className:"p-4 bg-blue-900/30 rounded-lg border border-blue-700/30",children:[e.jsx("h4",{className:"text-lg font-semibold mb-2 text-blue-300",children:"Remember This:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})}),e.jsxs("span",{children:[e.jsx("code",{className:"text-yellow-300",children:"set -x"})," shows the command ",e.jsx("em",{children:"after"})," all expansions and substitutions"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-yellow-300",children:"bash -n script.sh"})," to check syntax without executing"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})}),e.jsx("span",{children:"Always test scripts as the user who will run them (cron runs as different user!)"})]})]})]}),e.jsxs("p",{className:"text-lg",children:["When ",e.jsx("span",{className:"text-purple-300",children:"Tuhina"})," submits her assignment from Shyamnagar, I always check if she's used proper debugging techniques. A well-debugged script tells me the student understands not just the syntax, but the execution flow."]}),e.jsxs("div",{className:"flex flex-wrap gap-4 pt-4 border-t border-blue-700/30",children:[e.jsxs("div",{className:"px-4 py-2 bg-gray-800/50 rounded-lg",children:[e.jsx("span",{className:"text-gray-400",children:"Email: "}),e.jsx("span",{className:"text-blue-300",children:"sukantahui@codernaccotax.co.in"})]}),e.jsxs("div",{className:"px-4 py-2 bg-gray-800/50 rounded-lg",children:[e.jsx("span",{className:"text-gray-400",children:"Mobile: "}),e.jsx("span",{className:"text-blue-300",children:"7003756860"})]})]})]})]}),e.jsxs("section",{className:s("max-w-6xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50","transform transition-all duration-700 delay-1500",r?"translate-y-0 opacity-100":"translate-y-8 opacity-0"),children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-cyan-300",children:"What to Remember"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-green-500/30 transition-all duration-300",children:[e.jsx("div",{className:"w-12 h-12 bg-green-900/50 rounded-lg flex items-center justify-center mb-4 mx-auto",children:e.jsx("span",{className:"text-2xl",children:"📝"})}),e.jsx("h4",{className:"text-xl font-semibold mb-3 text-center text-green-300",children:"Basic Commands"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 text-center",children:[e.jsxs("li",{children:[e.jsx("code",{className:"text-green-300",children:"set -x"})," for trace mode"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-green-300",children:"set -e"})," to exit on error"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-green-300",children:"bash -x"})," for external debugging"]})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300",children:[e.jsx("div",{className:"w-12 h-12 bg-blue-900/50 rounded-lg flex items-center justify-center mb-4 mx-auto",children:e.jsx("span",{className:"text-2xl",children:"🔧"})}),e.jsx("h4",{className:"text-xl font-semibold mb-3 text-center text-blue-300",children:"Professional Setup"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 text-center",children:[e.jsx("li",{children:e.jsx("code",{className:"text-blue-300",children:"set -euxo pipefail"})}),e.jsx("li",{children:"Custom debug functions"}),e.jsx("li",{children:"Proper error logging"})]})]}),e.jsxs("div",{className:"p-6 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-purple-500/30 transition-all duration-300",children:[e.jsx("div",{className:"w-12 h-12 bg-purple-900/50 rounded-lg flex items-center justify-center mb-4 mx-auto",children:e.jsx("span",{className:"text-2xl",children:"🚨"})}),e.jsx("h4",{className:"text-xl font-semibold mb-3 text-center text-purple-300",children:"Common Pitfalls"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 text-center",children:[e.jsx("li",{children:"Debug output to stderr"}),e.jsx("li",{children:"Test as actual user"}),e.jsx("li",{children:"Remove debug in production"})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-gray-900/30 rounded-xl border border-gray-700/50",children:[e.jsx("h4",{className:"text-xl font-semibold mb-3 text-amber-300",children:"Next Steps:"}),e.jsxs("p",{className:"text-gray-300",children:["Practice debugging the scripts you've written earlier. Try breaking them intentionally and using these techniques to find the problems. Remember what ",e.jsx("span",{className:"text-amber-300",children:"Debangshu"}),"learned: The best debugger is the one that helps you understand, not just fix."]})]})]})]})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));export{z as T,H as a,q as b,Y as c,K as d};
