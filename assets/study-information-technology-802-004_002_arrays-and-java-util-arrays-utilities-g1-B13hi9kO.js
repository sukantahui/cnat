import{j as e,b as x}from"./vendor-react-core-ChRuzK86.js";import{F as h,P as u,T as p}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{g as b,cP as S,ag as j,_ as w,c as v,bw as I,k as f,j as y,bV as T,D as g,s as C,V as R,a9 as A,e as k,a3 as E}from"./vendor-icons-DglONwLN.js";const O=[{question:"In what order does `Arrays.sort(array)` arrange elements in Java?",options:["Ascending order (smallest to largest)","Descending order","Random order","Reverse insertion order"],correctAnswer:0,explanation:"By default, `Arrays.sort()` arranges elements in ascending natural order (numerical order for numbers, alphabetical lexicographical order for strings).",marks:1},{question:"Given `int[] arr = {45, 12, 85, 32, 10};`, what are the contents of `arr` after executing `Arrays.sort(arr);`?",options:["{10, 12, 32, 45, 85}","{85, 45, 32, 12, 10}","{12, 45, 85, 32, 10}","{10, 12, 45, 32, 85}"],correctAnswer:0,explanation:"Elements are sorted into ascending order: 10, 12, 32, 45, 85.",marks:2},{question:"Does `Arrays.sort()` modify the original array in-place or create a new array?",answer:"It modifies the original array in-place. The existing array elements are rearranged directly in heap memory.",marks:2,hint:"In-place modification vs new array."}],_=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
TOPIC 5: SORTING ARRAYS USING ARRAYS.SORT() IN ASCENDING ORDER\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT IS ARRAYS.SORT()?\r
--------------------------------------------------------------------------------\r
The \`Arrays.sort()\` method is an optimized in-place sorting utility provided \r
by \`java.util.Arrays\`.\r
\r
Syntax:\r
    import java.util.Arrays;\r
    ...\r
    Arrays.sort(array_name);\r
\r
2. WORKING WITH NUMERIC & STRING ARRAYS\r
--------------------------------------------------------------------------------\r
A. Numeric Arrays (Integers, Doubles):\r
   int[] marks = {88, 42, 95, 60, 75};\r
   Arrays.sort(marks);\r
   // Result: [42, 60, 75, 88, 95]\r
\r
B. String Arrays (Alphabetical Lexicographical Sort):\r
   String[] cities = {"Kolkata", "Barrackpore", "Delhi", "Chennai"};\r
   Arrays.sort(cities);\r
   // Result: ["Barrackpore", "Chennai", "Delhi", "Kolkata"]\r
\r
3. KEY CHARACTERISTICS\r
--------------------------------------------------------------------------------\r
* In-place Sorting: Modifies the original array directly without allocating extra array objects.\r
* Natural Ordering: Ascending order (lowest to highest).\r
* Prerequisite for Binary Search: You MUST sort an array before calling \`Arrays.binarySearch()\`.\r
================================================================================\r
`,B=()=>{const[a,s]=x.useState([88,42,95,60,75,12]),[l,o]=x.useState(!1),i=()=>{const r=[...a].sort((t,d)=>t-d);s(r),o(!0)},n=()=>{const r=[88,42,95,60,75,12].sort(()=>Math.random()-.5);s(r),o(!1)};return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2",children:[e.jsx(S,{className:"w-3.5 h-3.5"})," In-Place Sorting Simulator"]}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:["Sorting Arrays via ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Arrays.sort()"})]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:i,className:"bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2 px-3.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-950",children:[e.jsx(S,{className:"w-3.5 h-3.5"})," Execute `Arrays.sort()`"]}),e.jsxs("button",{onClick:n,className:"bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2 px-3 rounded-xl transition flex items-center gap-1 cursor-pointer",children:[e.jsx(j,{className:"w-3.5 h-3.5"})," Shuffle"]})]})]}),e.jsxs("div",{className:"space-y-2 mb-6",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["Array State: ",e.jsx("strong",{className:l?"text-emerald-400":"text-amber-400",children:l?"Ascending Sorted":"Unsorted"})]}),e.jsxs("span",{className:"font-mono",children:["Length: ",a.length]})]}),e.jsx("div",{className:"grid grid-cols-6 gap-2",children:a.map((r,t)=>e.jsxs("div",{className:`p-4 rounded-2xl border text-center transition ${l?"bg-emerald-500/10 border-emerald-500/40 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-500 block mb-1",children:["Index [",t,"]"]}),e.jsx("span",{className:"text-xl font-black font-mono",children:r})]},t))})]}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Java Sorting Execution Code:"}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`import java.util.Arrays;

int[] marks = { ${a.join(", ")} };
Arrays.sort(marks); // Sorts array in-place into ascending order!

// Resulting elements:
// [${a.join(", ")}]`})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2",children:"Ascending Order Guarantee:"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"`Arrays.sort()` rearranges elements in natural ascending sequence ($O(N \\log N)$ average time). Once sorted, array elements are ready for lightning-fast Binary Search operations."})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400",children:["💡 Minimum element is now at ",e.jsx("code",{className:"text-white font-mono",children:"marks[0]"}),", and maximum element is at ",e.jsx("code",{className:"text-white font-mono",children:"marks[marks.length - 1]"}),"."]})]})]})]})},P=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 004_002 • Topic 5"]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:["Sorting Arrays using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Arrays.sort(array)"})," in Ascending Order"]}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Understand in-place ascending sorting of numeric and string arrays using the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Arrays.sort()"})," static utility method."]})]}),e.jsx(B,{}),e.jsx(h,{title:"Frequently Asked Questions • Arrays.sort() Method",questions:O}),e.jsx(u,{content:_,title:"CBSE Class XII IT 802 – Arrays.sort() Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 5 Note (.txt)",downloadFileName:"004_002_topic5_note.txt"}),e.jsx(p,{note:"Remember: `Arrays.sort()` sorts in ASCENDING order by default. After sorting, the minimum value is always at index 0, and the maximum value is at index `length - 1`! — Sukanta Hui"})]})}),re=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),D=[{question:"What does `Arrays.binarySearch(array, key)` return if the key is found in the array?",answer:"It returns the 0-based integer index where the search key is located within the sorted array.",marks:1,hint:"The 0-based index of the found element."},{question:"What does `Arrays.binarySearch(array, key)` return if the search key is NOT present in the sorted array?",answer:"It returns a negative integer calculated as: `-(insertion_point) - 1`, where `insertion_point` is the index at which the key would be inserted to maintain sorted order.",marks:2,hint:"Negative insertion point formula: -(insertion point) - 1."},{question:"Given the sorted array `int[] a = {10, 20, 30, 40, 50};`, what is the return value of `Arrays.binarySearch(a, 30);`?",options:["2","3","1","-3"],correctAnswer:0,explanation:"30 is located at index 2 (0-based indexing: a[0]=10, a[1]=20, a[2]=30). Returns 2.",marks:1},{question:"Given `int[] a = {10, 20, 30, 40, 50};`, what is the return value of `Arrays.binarySearch(a, 25);`?",options:["-3","-2","2","-1"],correctAnswer:0,explanation:"25 would be inserted at index 2 (between 20 and 30). Formula: -(insertion_point) - 1 = -(2) - 1 = -3.",marks:2}],U=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
TOPIC 6: BINARY SEARCH USING ARRAYS.BINARYSEARCH() & RETURN VALUE RULES\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT IS ARRAYS.BINARYSEARCH()?\r
--------------------------------------------------------------------------------\r
\`Arrays.binarySearch()\` is a fast logarithmic search algorithm ($O(\\log N)$) \r
that searches a sorted array for a specified target key.\r
\r
Import Requirement:\r
    import java.util.Arrays;\r
\r
2. RETURN VALUE RULES\r
--------------------------------------------------------------------------------\r
Case 1: Key is Found in Array\r
Returns the positive or zero index where \`arr[index] == key\`.\r
Example: \`int[] a = {10, 20, 30, 40, 50};\`\r
\`Arrays.binarySearch(a, 30)\` -> Returns \`2\` (Index 2).\r
\r
Case 2: Key is NOT Found in Array\r
Returns a negative value indicating where it would be inserted:\r
Formula:\r
    return_value = -(insertion_point) - 1\r
\r
Example: Searching for 25 in \`{10, 20, 30, 40, 50}\`:\r
- 25 belongs between 20 (index 1) and 30 (index 2).\r
- Insertion point = index 2.\r
- Return value = -(2) - 1 = \`-3\`.\r
\r
3. WHY -(INSERTION_POINT) - 1?\r
--------------------------------------------------------------------------------\r
If Java returned \`-insertion_point\`, an element belonging at index 0 would return \r
\`-0 = 0\`, which would be confused with a successful match at index 0! \r
The \`- 1\` guarantees that all unfound elements return negative values strictly \`<= -1\`.\r
================================================================================\r
`,L=()=>{const a=[10,20,30,40,50,60,70],[s,l]=x.useState(30),o=a.indexOf(s);let i=o,n=0;if(o===-1){let r=0;for(;r<a.length&&a[r]<s;)r++;n=r,i=-n-1}return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-2",children:[e.jsx(w,{className:"w-3.5 h-3.5"})," Binary Search & Insertion Point Explorer"]}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:["Predicting ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Arrays.binarySearch()"})," Return Values"]})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"`int idx = Arrays.binarySearch(a, key);`"})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 w-full sm:w-auto",children:[e.jsx("label",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap",children:"Search Target Key:"}),e.jsx("input",{type:"number",value:s,onChange:r=>l(Number(r.target.value)),className:"w-28 bg-slate-900 text-sky-300 font-mono text-base font-bold px-3 py-1.5 rounded-xl border border-slate-700 text-center"})]}),e.jsx("div",{className:"flex gap-1.5 flex-wrap",children:[10,25,30,45,70,85].map(r=>e.jsxs("button",{onClick:()=>l(r),className:`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${s===r?"bg-sky-500 text-slate-950 font-bold":"bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"}`,children:["key=",r]},r))})]}),e.jsx("div",{className:"grid grid-cols-7 gap-2 mb-6",children:a.map((r,t)=>e.jsxs("div",{className:`p-3 rounded-2xl border text-center transition ${r===s?"bg-emerald-500/20 border-emerald-500 text-white shadow-lg shadow-emerald-950":"bg-slate-950/70 border-slate-800 text-slate-400"}`,children:[e.jsxs("div",{className:"text-[10px] font-mono text-slate-500",children:["[",t,"]"]}),e.jsx("div",{className:"text-base font-bold font-mono text-slate-200",children:r})]},t))}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Java Binary Search Statement:"}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`import java.util.Arrays;

int[] a = { 10, 20, 30, 40, 50, 60, 70 };
int key = ${s};

int result = Arrays.binarySearch(a, key);
// Result: ${i}`})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:`p-4 rounded-xl border text-xs space-y-1.5 ${o!==-1?"bg-emerald-500/10 border-emerald-500/30 text-emerald-300":"bg-amber-500/10 border-amber-500/30 text-amber-300"}`,children:[e.jsxs("div",{className:"flex items-center gap-2 font-bold text-sm",children:[e.jsx(v,{className:"w-4 h-4"}),e.jsxs("span",{children:["Return Value: ",e.jsx("strong",{className:"font-mono text-lg",children:i})]})]}),e.jsx("p",{className:"text-[11px] leading-relaxed",children:o!==-1?`Key ${s} is found at index ${o}.`:`Key ${s} not found. Insertion point = ${n}. Formula: -(${n}) - 1 = ${i}.`})]}),e.jsxs("div",{className:"text-[11px] text-slate-400 pt-2 border-t border-slate-800/80",children:["CBSE Golden Formula: ",e.jsx("code",{className:"text-amber-400 font-mono font-bold",children:"return = -insertion_point - 1"}),"."]})]})]})]})},M=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 004_002 • Topic 6"]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:["Binary Search using ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Arrays.binarySearch(array, key)"})]}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Master the logarithmic binary search algorithm in Java, explore return values for found vs missing keys, and calculate negative insertion points accurately."})]}),e.jsx(L,{}),e.jsx(h,{title:"Frequently Asked Questions • Arrays.binarySearch() Method",questions:D}),e.jsx(u,{content:U,title:"CBSE Class XII IT 802 – Binary Search Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 6 Note (.txt)",downloadFileName:"004_002_topic6_note.txt"}),e.jsx(p,{note:"In CBSE board exams, when a search key is NOT found, remember the exact formula: `-(insertion_point) - 1`. If an element belongs at index 2, the return value is -3. If it belongs at index 0, the return value is -1! — Sukanta Hui"})]})}),te=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),q=[{question:"What is the mandatory prerequisite before calling `Arrays.binarySearch(array, key)` on an array?",answer:"The array MUST be sorted in ascending order (typically using `Arrays.sort(array)`) prior to calling `Arrays.binarySearch()`. If the array is unsorted, the binary search results are undefined and unpredictable.",marks:2,hint:"Array must be sorted in ascending order."},{question:"What happens if you invoke `Arrays.binarySearch()` on an UNSORTED array in Java?",options:["The result is undefined and may fail to find elements that actually exist in the array.","The Java compiler automatically sorts the array first.","A compilation error occurs.","It throws an UnsortedArrayException at runtime."],correctAnswer:0,explanation:"Binary search relies on sorted partition logic ($middle < key$). In an unsorted array, it discards the wrong half, producing undefined/wrong results.",marks:1}],F=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
TOPIC 7: PREREQUISITE FOR BINARY SEARCH: WHY SORTING IS MANDATORY\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. THE FUNDAMENTAL MECHANISM OF BINARY SEARCH\r
--------------------------------------------------------------------------------\r
Binary search operates by repeatedly dividing the search interval in half:\r
1. Examine the element at the middle index: \`mid = (low + high) / 2\`.\r
2. If \`arr[mid] == key\`: Search is successful.\r
3. If \`key > arr[mid]\`: Eliminate the entire LEFT half (\`low = mid + 1\`).\r
4. If \`key < arr[mid]\`: Eliminate the entire RIGHT half (\`high = mid - 1\`).\r
\r
2. WHY UNSORTED ARRAYS FAIL DISASTROUSLY\r
--------------------------------------------------------------------------------\r
The elimination of an entire half of the array relies 100% on the guarantee \r
that all elements to the left of \`mid\` are smaller and all elements to the right \r
are larger.\r
\r
If the array is unsorted (e.g. \`{80, 10, 45, 90, 20}\`):\r
- Searching for \`10\` -> mid is index 2 (\`45\`).\r
- Since \`10 < 45\`, binary search discards the right half.\r
- But if \`10\` happened to be on the right half or out of place, binary search \r
  would eliminate it entirely and report that \`10\` does not exist!\r
\r
3. THE STANDARD 2-STEP SEARCH PATTERN IN JAVA\r
--------------------------------------------------------------------------------\r
Step 1: Sort the array\r
    Arrays.sort(marks);\r
\r
Step 2: Perform binary search\r
    int index = Arrays.binarySearch(marks, targetScore);\r
================================================================================\r
`,H=()=>e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-2",children:[e.jsx(I,{className:"w-3.5 h-3.5"})," Algorithmic Invariant Visualizer"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Why Binary Search Fails on Unsorted Arrays"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"The Two-Step Pattern"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-rose-500/30 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider",children:[e.jsx(f,{className:"w-4 h-4"})," 1. Flawed Workflow (Unsorted Array)"]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 leading-relaxed",children:`int[] a = { 80, 10, 45, 90, 20 };
// ❌ WRONG: Forgot to sort first!
int idx = Arrays.binarySearch(a, 10);
// Result: UNDEFINED / WRONG INDEX!`}),e.jsx("p",{className:"text-xs text-rose-300/90 leading-relaxed",children:"Binary search checks middle element (45). Since 10 < 45, it discards the right half. But in unsorted data, elements can be anywhere, causing false negative search results!"})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-emerald-500/30 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider",children:[e.jsx(y,{className:"w-4 h-4"})," 2. Standard Pattern (Sort then Search)"]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 leading-relaxed",children:`int[] a = { 80, 10, 45, 90, 20 };

// Step 1: Mandatory Sort
Arrays.sort(a); // [10, 20, 45, 80, 90]

// Step 2: Reliable Binary Search
int idx = Arrays.binarySearch(a, 10);
// Result: Index 0 (Accurate & Fast!)`}),e.jsx("p",{className:"text-xs text-emerald-300/90 leading-relaxed",children:"Sorting restores the monotonic invariant. Binary search now accurately eliminates halves, guaranteeing $O(\\log N)$ logarithmic speed."})]})]})]}),Y=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 004_002 • Topic 7"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Prerequisite for Binary Search: Why Sorting is Mandatory"}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Understand why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Arrays.binarySearch()"})," strictly requires an ascending sorted array, and master the two-step Sort-then-Search pattern."]})]}),e.jsx(H,{}),e.jsx(h,{title:"Frequently Asked Questions • Binary Search Prerequisites",questions:q}),e.jsx(u,{content:F,title:"CBSE Class XII IT 802 – Binary Search Prerequisite Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 7 Note (.txt)",downloadFileName:"004_002_topic7_note.txt"}),e.jsx(p,{note:"Whenever a CBSE board question asks you to write code for Binary Search using `java.util.Arrays`, ALWAYS write `Arrays.sort(array);` right before `Arrays.binarySearch(array, key);`. Leaving out `Arrays.sort()` is a guaranteed deduction of 1 mark! — Sukanta Hui"})]})}),ae=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),$=[{question:`Complete the missing statements in the following CBSE Board Question:
// Statement-1: ____________
public class LanguageSearch {
    public static void main(String[] args) {
        String[] languages = {"Java", "Python", "C++", "Ruby"};
        Arrays.sort(languages);
        // Statement-2: Search for "Python"
        int index = ____________;
        System.out.println("Found at index: " + index);
    }
}`,answer:'Statement-1: `import java.util.Arrays;`\nStatement-2: `Arrays.binarySearch(languages, "Python")`',marks:4,hint:'Statement-1 is the import; Statement-2 is Arrays.binarySearch(languages, "Python").'},{question:'In the code completion problem above, what index is printed for "Python" after sorting `{"Java", "Python", "C++", "Ruby"}`?',options:["2","1","3","0"],correctAnswer:0,explanation:'After sorting, the array becomes: `["C++", "Java", "Python", "Ruby"]`. Index of "Python" is 2.',marks:2}],J=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
TOPIC 8: CBSE BOARD CODE COMPLETION DRILLS (STATEMENTS 1 & 2)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. THE CLASSIC 4-MARK CODE COMPLETION BOARD QUESTION\r
--------------------------------------------------------------------------------\r
In CBSE Class XII IT (802), a standard Section B question provides an incomplete \r
program and asks students to write Statement-1 (the import statement) and \r
Statement-2 (the method invocation).\r
\r
Problem Template:\r
    // Statement-1: Write statement to import the required array utility class\r
    ...\r
    public class Demo {\r
        public static void main(String[] args) {\r
            String[] langs = {"Java", "Python", "C++", "Ruby"};\r
            Arrays.sort(langs);\r
            \r
            // Statement-2: Search for "Python" using the Arrays class\r
            int pos = ________________________________;\r
            System.out.println("Position: " + pos);\r
        }\r
    }\r
\r
2. EXACT SOLUTIONS\r
--------------------------------------------------------------------------------\r
Statement-1 Solution:\r
    import java.util.Arrays;\r
\r
Statement-2 Solution:\r
    Arrays.binarySearch(langs, "Python");\r
\r
3. STEP-BY-STEP TRACE\r
--------------------------------------------------------------------------------\r
Initial Array:  ["Java", "Python", "C++", "Ruby"]\r
After \`sort()\`: ["C++", "Java", "Python", "Ruby"]\r
Indices:          0       1        2         3\r
\r
\`Arrays.binarySearch(langs, "Python")\` locates "Python" at index \`2\`.\r
================================================================================\r
`,K=()=>{const[a,s]=x.useState(""),[l,o]=x.useState(""),[i,n]=x.useState(!1),r=a.trim().replace(/;$/,"")==="import java.util.Arrays",t=l.trim().replace(/;$/,"").replace(/\s+/g,"")==='Arrays.binarySearch(languages,"Python")',d=()=>{n(!0)},c=()=>{s("import java.util.Arrays;"),o('Arrays.binarySearch(languages, "Python");'),n(!0)};return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2",children:[e.jsx(T,{className:"w-3.5 h-3.5"})," CBSE Board Exam Interactive Drill"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Code Completion: Java Language Search Problem"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"Section B (4 Marks)"})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"space-y-3 font-mono text-xs text-slate-300",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block mb-1 font-sans text-xs",children:"// Statement-1: Write statement to import the required array utility class:"}),e.jsx("input",{type:"text",placeholder:"e.g. import java.util.Arrays;",value:a,onChange:m=>{s(m.target.value),n(!1)},className:"w-full bg-slate-900 text-emerald-400 px-3 py-2 rounded-xl border border-slate-700 font-mono"})]}),e.jsx("pre",{className:"text-slate-400 py-1",children:`public class LanguageSearch {
    public static void main(String[] args) {
        String[] languages = {"Java", "Python", "C++", "Ruby"};
        Arrays.sort(languages);`}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block mb-1 font-sans text-xs",children:'// Statement-2: Search for "Python" using the Arrays utility class:'}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-slate-400",children:"int index ="}),e.jsx("input",{type:"text",placeholder:'e.g. Arrays.binarySearch(languages, "Python");',value:l,onChange:m=>{o(m.target.value),n(!1)},className:"flex-1 bg-slate-900 text-emerald-400 px-3 py-2 rounded-xl border border-slate-700 font-mono"})]})]}),e.jsx("pre",{className:"text-slate-400 py-1",children:`        System.out.println("Found at index: " + index);
    }
}`})]}),e.jsxs("div",{className:"flex gap-2 pt-2 border-t border-slate-800",children:[e.jsx("button",{onClick:d,className:"bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer",children:"Check Answers"}),e.jsx("button",{onClick:c,className:"bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 px-3 rounded-xl transition cursor-pointer",children:"Show Solution"})]}),i&&e.jsxs("div",{className:"space-y-2 pt-2",children:[e.jsxs("div",{className:`p-3 rounded-xl border text-xs flex items-center gap-2 ${r?"bg-emerald-500/10 border-emerald-500/30 text-emerald-300":"bg-rose-500/10 border-rose-500/30 text-rose-300"}`,children:[r?e.jsx(y,{className:"w-4 h-4 text-emerald-400"}):e.jsx(f,{className:"w-4 h-4 text-rose-400"}),e.jsxs("span",{children:["Statement-1: ",r?"Correct! (import java.util.Arrays;)":"Incorrect. Expected: import java.util.Arrays;"]})]}),e.jsxs("div",{className:`p-3 rounded-xl border text-xs flex items-center gap-2 ${t?"bg-emerald-500/10 border-emerald-500/30 text-emerald-300":"bg-rose-500/10 border-rose-500/30 text-rose-300"}`,children:[t?e.jsx(y,{className:"w-4 h-4 text-emerald-400"}):e.jsx(f,{className:"w-4 h-4 text-rose-400"}),e.jsxs("span",{children:["Statement-2: ",t?"Correct! Output is index 2.":'Incorrect. Expected: Arrays.binarySearch(languages, "Python");']})]})]})]})]})},G=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 004_002 • Topic 8"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Code Completion Drills for Java Array Operations"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Practice authentic CBSE Class XII IT 802 board exam code completion problems requiring import statements and binary search invocations."})]}),e.jsx(K,{}),e.jsx(h,{title:"Frequently Asked Questions • Code Completion Drills",questions:$}),e.jsx(u,{content:J,title:"CBSE Class XII IT 802 – Code Completion Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 8 Note (.txt)",downloadFileName:"004_002_topic8_note.txt"}),e.jsx(p,{note:"In Section B questions requiring code completion, pay close attention to exact variable names (like `languages`) and quotes around search strings (`'Python'`). Full marks depend on syntactical precision! — Sukanta Hui"})]})}),se=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),W=[{question:"What core array skills are reviewed in the Module 004_002 Revision Pack?",answer:"1D array concepts, contiguous heap allocation, literal list initialization, arithmetic evaluations (a[5]-a[0]), bounds checking, java.util.Arrays utilities (sort, binarySearch, toString, equals), and board exam code completion drills.",marks:2,hint:"Complete array curriculum review."}],N=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
TOPIC 9: DOWNLOADABLE DOCUMENTS & REVISION PACK\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
Download reference materials and 10-point checklist for Module 004_002 here.\r
================================================================================\r
`,X=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 004_002: ARRAYS & JAVA.UTIL.ARRAYS UTILITIES\r
MASTER REVISION SUMMARY & BOARD EXAMINATION CHEATSHEET\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE ARRAY FUNDAMENTALS\r
--------------------------------------------------------------------------------\r
* 1D Arrays: Homogeneous elements stored in contiguous heap memory.\r
* Length Property: \`arr.length\` (Property, no parentheses).\r
* Index Range: \`0\` to \`arr.length - 1\`.\r
* Literal Initialization: \`double[] Marks = {93.0, 87.5, 97.5, 65.0, 70.0};\`\r
\r
2. JAVA.UTIL.ARRAYS UTILITIES\r
--------------------------------------------------------------------------------\r
* Package Import: \`import java.util.Arrays;\`\r
* Sorting: \`Arrays.sort(arr);\` (In-place ascending order).\r
* Binary Search: \`Arrays.binarySearch(arr, key);\` (Requires sorted array).\r
* Return values of Binary Search:\r
  - If found: Returns 0-based index.\r
  - If not found: \`-(insertion_point) - 1\`.\r
\r
3. 10-POINT CBSE BOARD EXAM CHECKLIST\r
--------------------------------------------------------------------------------\r
1. Array length property vs String length() method.\r
2. Contiguous memory structure and 0-based index math (\`a[5] - a[0]\`).\r
3. Correct array literal syntax (no size in brackets).\r
4. \`ArrayIndexOutOfBoundsException\` causes and loop bounds (\`i < arr.length\`).\r
5. Importing \`java.util.Arrays\`.\r
6. Invoking static methods (\`Arrays.sort(arr)\` vs \`arr.sort()\`).\r
7. Ascending order sorting mechanics.\r
8. Binary search prerequisite (must sort first).\r
9. Exact formula for unfound binary search keys: \`-(insertion_point) - 1\`.\r
10. Code completion statements for Section B 4-mark questions.\r
================================================================================\r
`,V=()=>{const[a,s]=x.useState({}),l=[{id:1,text:"Array Definition: State that 1D arrays store homogeneous elements in contiguous heap memory."},{id:2,text:"Length Property: Know that arrays use .length (field), not .length() (method)."},{id:3,text:"Literal Syntax: Write 'double[] Marks = {93.0, 87.5, ...};' without specifying size in brackets."},{id:4,text:"Arithmetic Lookups: Calculate expressions like 'a[5] - a[0]' correctly with 0-based indexing."},{id:5,text:"Bounds Safety: Identify that indices < 0 or >= length throw ArrayIndexOutOfBoundsException."},{id:6,text:"Import Statement: Write 'import java.util.Arrays;' before using array utility methods."},{id:7,text:"Static Invocations: Call 'Arrays.sort(arr)' rather than 'arr.sort()'."},{id:8,text:"Sorting Order: Understand that Arrays.sort() rearranges elements in natural ascending order."},{id:9,text:"Binary Search Rule: Always sort the array before invoking Arrays.binarySearch()."},{id:10,text:"Missing Key Formula: Calculate negative returns as '-(insertion_point) - 1'."}],o=t=>{s(d=>({...d,[t]:!d[t]}))},i=Object.values(a).filter(Boolean).length,n=Math.round(i/l.length*100),r=(t,d)=>{const c=document.createElement("a"),m=new Blob([d],{type:"text/plain;charset=utf-8"});c.href=URL.createObjectURL(m),c.download=t,document.body.appendChild(c),c.click(),document.body.removeChild(c)};return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8 mb-12",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-wider uppercase",children:[e.jsx(g,{className:"w-4 h-4"}),e.jsx("span",{children:"Master Revision & Download Center"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-black text-white mt-1",children:"Downloadable Revision Sheets & 10-Point CBSE Exam Checklist"})]}),e.jsx("div",{className:"text-xs font-mono px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300",children:"Module 004_002 Master Revision Pack"})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 w-fit",children:e.jsx(C,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Master Revision Cheatsheet (.txt)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Complete theoretical summary of 1D arrays, indexing, java.util.Arrays sorting, and binary search formulas."})]}),e.jsxs("button",{onClick:()=>r("004_002_arrays_master_summary.txt",X),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-950/40",children:[e.jsx(g,{className:"w-3.5 h-3.5"})," Download Master Cheatsheet"]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 w-fit",children:e.jsx(R,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Top 10 Exam Golden Rules (.txt)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"High-yield review sheet highlighting .length vs .length(), binary search prerequisites, and code completion tips."})]}),e.jsxs("button",{onClick:()=>r("004_002_arrays_exam_golden_rules.txt",N),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-sky-950/40",children:[e.jsx(g,{className:"w-3.5 h-3.5"})," Download Golden Rules"]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 w-fit",children:e.jsx(A,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Printable Reference Card"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Quick print-ready revision sheet for last-minute review before practical lab exams."})]}),e.jsxs("button",{onClick:()=>window.print(),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-emerald-950/40",children:[e.jsx(A,{className:"w-3.5 h-3.5"})," Print Revision Pack"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"w-4 h-4 text-emerald-400"}),"10-Point CBSE IT (802) Exam Readiness Checklist"]}),e.jsxs("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:[i," / ",l.length," Completed (",n,"%)"]})]}),e.jsx("div",{className:"w-full bg-slate-900 h-2 rounded-full overflow-hidden",children:e.jsx("div",{className:"bg-emerald-500 h-full transition-all duration-300 rounded-full",style:{width:`${n}%`}})}),e.jsx("div",{className:"grid gap-2.5 pt-2",children:l.map(t=>e.jsxs("div",{onClick:()=>o(t.id),className:`p-3 rounded-xl border text-xs flex items-start gap-3 cursor-pointer transition ${a[t.id]?"bg-emerald-500/10 border-emerald-500/30 text-slate-200":"bg-slate-900/60 border-slate-800/80 text-slate-400 hover:bg-slate-900"}`,children:[e.jsx("div",{className:"mt-0.5",children:a[t.id]?e.jsx(y,{className:"w-4 h-4 text-emerald-400 shrink-0"}):e.jsx(E,{className:"w-4 h-4 text-slate-600 shrink-0"})}),e.jsx("span",{className:"leading-relaxed",children:t.text})]},t.id))})]})]})},z=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 004_002 • Topic 9"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Downloadable Documents & Revision Center"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Access downloadable summary sheets, top 10 CBSE examination tips, and an interactive 10-point checklist for Module 004_002."})]}),e.jsx(V,{}),e.jsx(h,{title:"Frequently Asked Questions • Module 004_002 Downloads",questions:W}),e.jsx(u,{content:N,title:"CBSE Class XII IT 802 – Module 004_002 Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 9 Note (.txt)",downloadFileName:"004_002_topic9_note.txt"}),e.jsx(p,{note:"Make sure to download the Arrays Master Cheatsheet and practice writing the two-step binary search pattern! — Sukanta Hui"})]})}),ne=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"}));export{re as T,te as a,ae as b,se as c,ne as d};
