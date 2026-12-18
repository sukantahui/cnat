import{b as m,j as e}from"./vendor-react-core-ChRuzK86.js";import{S as g,C as N,a as b,b as f,A as v,c as y,d as S}from"./study-dsa-009_004b_sorting-algorithms-time-and-space-complexity-mastery-shared-DJOLjsks.js";const w=`#include <stdio.h>
#include <math.h>

/*
 * Chapter 0 Benchmark Preview:
 * Compare how fast O(N^2), O(N log N), and O(N) grow as N increases.
 */
int main(void) {
    int sizes[] = {10, 100, 1000, 10000, 100000};
    printf("%-10s | %-12s | %-12s | %-12s\\n", "N", "O(N)", "O(N log2 N)", "O(N^2)");
    printf("---------------------------------------------------------\\n");
    for (int i = 0; i < 5; i++) {
        double n = sizes[i];
        double nlogn = n * log2(n);
        double n2 = n * n;
        printf("%-10.0f | %-12.0f | %-12.0f | %-12.0f\\n", n, n, nlogn, n2);
    }
    return 0;
}`,T=`CHAPTER 0: ALL SORTING ALGORITHMS — COMPLEXITY OVERVIEW & GROWTH MATRIX
=======================================================================
1. Two Major Worlds of Sorting:
   (A) Comparison-Based Sorts (Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, TimSort, IntroSort):
       - Theoretical Worst-Case Lower Bound = Omega(N log N) because N! permutations
         require a decision tree of height >= log2(N!).
   (B) Non-Comparison Sorts (Counting, Radix, Bucket):
       - Inspect numeric values/digits directly, breaking Omega(N log N) to achieve
         O(N + k) or O(d * (N + b)) when key range k or digit count d is small.

2. Key Evaluation Axes:
   - Best Case (Omega), Average Case (Theta), Worst Case (O) Time
   - Auxiliary Memory Space (O(1) In-Place vs O(log N) Stack vs O(N) Buffer)
   - Stability: Preserves relative input order of equal keys.
`;function O(){const[a,d]=m.useState(1e3),[o,c]=m.useState("random"),[s,p]=m.useState("all"),t=m.useMemo(()=>g.filter(r=>s==="stable"?r.stable.startsWith("Yes"):s==="inplace"?r.inPlace.startsWith("Yes"):s==="fastWorst"?r.worst.includes("log N")||r.worst.includes("+ k")||r.worst.includes("d("):s==="linear"?r.family.startsWith("Non-Comparison"):!0),[s]),u=m.useMemo(()=>{const r=t.map(h=>({...h,ops:h.estimateOps(a,o)})),x=Math.max(1,...r.map(h=>h.ops));return r.map(h=>({...h,logPct:Math.min(100,Math.max(6,Math.round(Math.log10(Math.max(10,h.ops))/Math.log10(Math.max(10,x))*100)))}))},[t,a,o]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(N,{chapterIndex:0,title:"Sorting Time Complexity: The Complete Roadmap",subtitle:"Why sorting speeds range from O(N) to O(N²), how Best/Average/Worst cases change on sorted vs reversed data, and how all 14 sorting algorithms compare.",badges:["14 Sorting Algorithms","Comparison Bound: Ω(N log N)","Linear Sorts: O(N + k)","Interactive Cost Simulator"]}),e.jsx(b,{currentIndex:0}),e.jsx(f,{emoji:"🗂️",title:"Why Do We Have 14 Different Sorting Algorithms?",story:"Imagine organizing exam papers by roll number. If only 15 papers are nearly sorted, quickly sliding a few papers (Insertion Sort) beats setting up a whole sorting machine. If you have 1 Million papers, splitting into halves cleanly (Merge / Quick Sort) takes ~20 Million quick checks instead of 500 Billion checks! And if roll numbers are strictly 1 to 1,000, dropping each paper straight into numbered trays (Counting Sort) finishes in 1 single pass!",takeHome:"Every sorting algorithm trades off 4 metrics: Time on Sorted vs Random vs Reversed input, Extra RAM Space, Stability (keeping tie order), and CPU Cache friendliness."}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Interactive Benchmark Simulator · Log Scale Visualizer"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Compare Exact Operation Counts Across Input Sizes & Orderings"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Items (N):"}),[100,1e3,1e4,1e5].map(r=>e.jsx("button",{onClick:()=>d(r),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===r?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:r.toLocaleString()},r))]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[e.jsx("span",{className:"text-slate-400 self-center mr-1",children:"Input State:"}),[{id:"sorted",label:"Already Sorted (Best-like)"},{id:"random",label:"Random Mix (Average)"},{id:"reverse",label:"Reverse Sorted (Worst-like)"}].map(r=>e.jsx("button",{onClick:()=>c(r.id),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${o===r.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:r.label},r.id))]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{id:"all",label:"All (14)"},{id:"stable",label:"Stable Only"},{id:"inplace",label:"In-Place"},{id:"fastWorst",label:"No O(N²) Worst"},{id:"linear",label:"Linear Non-Cmp"}].map(r=>e.jsx("button",{onClick:()=>p(r.id),className:`px-2.5 py-1.5 rounded-lg border cursor-pointer transition ${s===r.id?"bg-amber-500/20 border-amber-400 text-amber-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:r.label},r.id))})]}),e.jsx("div",{className:"space-y-2.5",children:u.map(r=>{const x=r.ops>a*Math.log2(a)*4;return e.jsxs("div",{className:"rounded-xl bg-slate-950/90 border border-slate-800 px-4 py-2.5 space-y-1.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-white",children:r.name}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400",children:r.family}),e.jsxs("span",{className:`font-bold ${x?"text-rose-400":"text-emerald-300"}`,children:["~",r.ops.toLocaleString()," ops"]})]})]}),e.jsx("div",{className:"h-2.5 w-full rounded-full bg-slate-900 overflow-hidden",children:e.jsx("div",{className:`h-full rounded-full transition-all duration-300 ${x?"bg-gradient-to-r from-amber-500 to-rose-500":"bg-gradient-to-r from-cyan-500 to-emerald-400"}`,style:{width:`${r.logPct}%`}})})]},r.id)})})]}),e.jsx(v,{title:"Master Complexity Table Across Filtered Algorithms",rows:t}),e.jsx(y,{currentIndex:0,questions:S[0],faqTitle:"Chapter 0 Questions: Sorting Foundations & Lower Bounds",demoCode:w,codeTitle:"Chapter 0 C Benchmark: Growth Magnitude Table (N = 10 to 100,000)",noteText:T,noteTitle:"Chapter 0 Study Note: Sorting Complexity Overview",topicName:"Sorting Complexity Overview & Lower Bounds",noteCardTitle:"Sukanta Hui's Roadmap Tip: Reading Any Sorting Complexity Table",mentorAdvice:`"When memorizing sorting complexities, never memorize blindly! Remember 3 anchors: (1) Nested two-loop sorts are O(N²) worst case, though Insertion & Optimized Bubble drop to O(N) on sorted data; (2) Divide-and-conquer comparison sorts hit O(N log N), differing mainly in whether Quick Sort risks O(N²) vs Merge's O(N) RAM vs Heap's O(1) RAM; (3) Counting/Radix bypass comparisons completely using indices!"`})]})}const q=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),k=`#include <stdio.h>

void countElementarySorts(int base[], int n) {
    int a[64], cmp = 0, swaps = 0;

    // 1) Optimized Bubble Sort
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            cmp++;
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swaps++; swapped = 1;
            }
        }
        if (!swapped) break; // O(N) early exit!
    }
    printf("Bubble (opt):    comparisons=%d, swaps=%d\\n", cmp, swaps);

    // 2) Selection Sort (always N(N-1)/2 comparisons, <= N-1 swaps)
    cmp = 0; swaps = 0;
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            cmp++;
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
            swaps++;
        }
    }
    printf("Selection Sort:  comparisons=%d, swaps=%d\\n", cmp, swaps);

    // 3) Insertion Sort (O(N + inversions))
    cmp = 0; swaps = 0;
    for (int i = 0; i < n; i++) a[i] = base[i];
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0) {
            cmp++;
            if (a[j] > key) { a[j + 1] = a[j]; swaps++; j--; }
            else break;
        }
        a[j + 1] = key;
    }
    printf("Insertion Sort:  comparisons=%d, shifts=%d\\n", cmp, swaps);
}

int main(void) {
    int rev[] = {8, 7, 6, 5, 4, 3, 2, 1};
    countElementarySorts(rev, 8);
    return 0;
}`,C=`CHAPTER 1: BUBBLE, SELECTION & INSERTION SORT TIME COMPLEXITY
================================================================
1. Bubble Sort:
   - Unoptimized: Always runs outer (N-1) x inner (N-1-i) = N(N-1)/2 -> Theta(N^2) ALWAYS.
   - With 'swapped' flag: Best Case (sorted) exits after Pass 1 -> Omega(N), 0 swaps.
   - Average & Worst (reverse): Theta(N^2) comparisons and N(N-1)/2 swaps.

2. Selection Sort:
   - Scans entire suffix to prove minimum -> N(N-1)/2 comparisons in ALL cases -> Theta(N^2).
   - Swaps at most (N - 1) times -> O(N) writes! Unstable (swaps leap over equal elements).

3. Insertion Sort:
   - Inner while loop stops immediately when a[j] <= key!
   - Best Case (sorted): N-1 comparisons, 0 shifts -> Omega(N).
   - Nearly Sorted (I inversions): Exact Theta(N + I).
   - Worst Case (reverse): 1 + 2 + ... + (N-1) = N(N-1)/2 -> O(N^2).
`;function M(a,d){const o=Array.from({length:a},(l,n)=>d==="sorted"?n+1:d==="reverse"?a-n:d==="nearly"?n%5===4&&n>0?n:n+1:(n*37+13)%a+1),c=[...o];let s=0,p=0;for(let l=0;l<a-1;l++){let n=!1;for(let i=0;i<a-1-l;i++)s++,c[i]>c[i+1]&&([c[i],c[i+1]]=[c[i+1],c[i]],p++,n=!0);if(!n)break}const t=[...o];let u=0,r=0;for(let l=0;l<a-1;l++){let n=l;for(let i=l+1;i<a;i++)u++,t[i]<t[n]&&(n=i);n!==l&&([t[l],t[n]]=[t[n],t[l]],r++)}const x=[...o];let h=0,j=0;for(let l=1;l<a;l++){const n=x[l];let i=l-1;for(;i>=0&&(h++,x[i]>n);)x[i+1]=x[i],j++,i--;x[i+1]=n}return{theoreticalMax:a*(a-1)/2,results:[{name:"Bubble Sort (early-exit flag)",cmp:s,writes:p,label:"Swaps",complexityNote:d==="sorted"?"Ω(N) — 1 pass!":"Θ(N²)"},{name:"Selection Sort",cmp:u,writes:r,label:"Swaps",complexityNote:"Always Θ(N²) cmps, ≤ N-1 swaps"},{name:"Insertion Sort",cmp:h,writes:j,label:"Shifts",complexityNote:d==="sorted"||d==="nearly"?"Ω(N + I) Linear!":"Θ(N²)"}]}}function E(){const[a,d]=m.useState(20),[o,c]=m.useState("sorted"),s=m.useMemo(()=>M(a,o),[a,o]),p=g.filter(t=>["bubble","selection","insertion"].includes(t.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(N,{chapterIndex:1,title:"Bubble, Selection & Insertion Sort: The O(N²) Family",subtitle:"Why three algorithms with the same O(N²) worst case behave completely differently on sorted arrays, nearly sorted arrays, and write-expensive hardware.",badges:["Bubble: Ω(N) Best / O(N²) Worst","Selection: Always Θ(N²) cmps, O(N) swaps","Insertion: Θ(N + Inversions)","Space: O(1) In-Place"]}),e.jsx(b,{currentIndex:1}),e.jsx(f,{emoji:"🃏",title:"Sorting Playing Cards in Your Hand vs Scanning the Whole Table",story:"When you sort playing cards in your hand (Insertion Sort), if they are already nearly in order, you barely move anything! When you use Selection Sort, even if the cards are ALREADY sorted, you nervously check every single remaining card just to be 100% sure nothing smaller is hiding — still doing N(N-1)/2 checks, though at least you only swap once per slot!",takeHome:"On sorted/nearly-sorted data, Insertion Sort & Optimized Bubble run in O(N). Selection Sort NEVER gets a best-case shortcut for comparisons, ONLY for minimal swaps!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Live Deterministic Execution Lab · Exact Counters"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Watch Exact Comparisons & Swaps on Sorted vs Reverse Data"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Array Size N:"}),[10,20,40,64].map(t=>e.jsxs("button",{onClick:()=>d(t),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===t?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",t]},t))]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[[{id:"sorted",label:"Already Sorted [1,2,3...]"},{id:"nearly",label:"Nearly Sorted (Few Inversions)"},{id:"random",label:"Pseudo-Random Mix"},{id:"reverse",label:"Reverse Sorted [N..1] (Worst)"}].map(t=>e.jsx("button",{onClick:()=>c(t.id),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${o===t.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:t.label},t.id)),e.jsxs("span",{className:"ml-auto text-slate-400 self-center",children:["N(N-1)/2 = ",e.jsx("strong",{className:"text-amber-300",children:s.theoreticalMax})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:s.results.map(t=>e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3",children:[e.jsx("div",{className:"text-sm font-bold text-white",children:t.name}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 font-mono text-center",children:[e.jsxs("div",{className:"rounded-lg bg-slate-900 p-3 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Comparisons"}),e.jsx("div",{className:"text-xl font-black text-cyan-300 mt-0.5",children:t.cmp})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900 p-3 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:t.label}),e.jsx("div",{className:"text-xl font-black text-amber-300 mt-0.5",children:t.writes})]})]}),e.jsx("div",{className:"text-xs font-mono text-emerald-300",children:t.complexityNote})]},t.name))})]}),e.jsx(v,{title:"Side-by-Side Complexity Breakdown",rows:p}),e.jsx(y,{currentIndex:1,questions:S[1],faqTitle:"Chapter 1 Questions: Bubble, Selection & Insertion Sort",demoCode:k,codeTitle:"C Lab: Counting Exact Comparisons & Swaps Across Elementary Sorts",noteText:C,noteTitle:"Chapter 1 Study Note: Elementary Sorts",topicName:"Bubble, Selection & Insertion Sort Time Complexity",noteCardTitle:"Sukanta Hui's Lab Insight: Why Insertion Sort Lives Inside Modern Compilers",mentorAdvice:`"Don't dismiss Insertion Sort just because it says O(N²) in the textbook! For N <= 16 or nearly sorted arrays where inversions k = O(N), Insertion Sort takes O(N) with zero function calls and zero allocations. That is literally why Python TimSort and C++ IntroSort call Insertion Sort at the bottom of their recursion!"`})]})}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),A=`#include <stdio.h>
#include <stdlib.h>

long long mergeCalls = 0, mergeCopies = 0;

void merge(int a[], int l, int m, int r, int tmp[]) {
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        mergeCopies++;
        if (a[i] <= a[j]) tmp[k++] = a[i++]; // <= keeps stability!
        else tmp[k++] = a[j++];
    }
    while (i <= m) { mergeCopies++; tmp[k++] = a[i++]; }
    while (j <= r) { mergeCopies++; tmp[k++] = a[j++]; }
    for (int x = l; x <= r; x++) a[x] = tmp[x];
}

void mergeSort(int a[], int l, int r, int tmp[]) {
    mergeCalls++;
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m, tmp);
    mergeSort(a, m + 1, r, tmp);
    merge(a, l, m, r, tmp);
}

int main(void) {
    int n = 16;
    int a[16] = {16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1};
    int *tmp = (int *)malloc(sizeof(int) * n);
    mergeSort(a, 0, n - 1, tmp);
    printf("N=%d | recursiveCalls=%lld | mergeCopies=%lld (Theta(N log N))\\n", n, mergeCalls, mergeCopies);
    free(tmp);
    return 0;
}`,I=`CHAPTER 2: MERGE SORT TIME & SPACE COMPLEXITY
==============================================
1. Recurrence Relation:
   T(n) = 2 * T(n/2) + Theta(n)
   Master Theorem: a = 2, b = 2 -> n^(log2 2) = n.
   Since f(n) = Theta(n) = Theta(n^1) -> Case 2 -> Theta(N log N).

2. Why All Three Cases (Best, Average, Worst) Are Identical:
   - Regardless of whether input is sorted or reversed, Merge Sort ALWAYS splits
     recursively down to size-1 chunks (log2 N levels) and merges N elements per level.
   - Total Work = (N work per level) x (log2 N levels) = Theta(N log N).

3. Space Complexity & Stability:
   - Arrays: O(N) auxiliary scratch array + O(log N) recursion stack -> O(N) space.
   - Singly Linked Lists: O(1) auxiliary heap space (pointer relinking) + O(log N) stack.
   - Stable: Yes, using left[i] <= right[j] preserves tie order.
`;function B(){const[a,d]=m.useState(32),o=m.useMemo(()=>{const s=[],p=Math.round(Math.log2(a));for(let t=0;t<p;t++){const u=Math.pow(2,t),r=Math.round(a/u);s.push({level:t,subarrays:u,subSize:r,levelWork:u*r})}return{maxLvl:p,out:s,totalWork:p*a}},[a]),c=g.filter(s=>s.id==="merge");return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(N,{chapterIndex:2,title:"Merge Sort: T(n) = 2T(n/2) + Θ(n) → Always Θ(N log N)",subtitle:"See level-by-level why halving N down to single cards takes log₂(N) levels and why every single level does exact N merge work.",badges:["Best / Avg / Worst: Θ(N log N)","Master Theorem: Case 2","Array Space: O(N) | Linked List: O(1) aux","Stable: Yes"]}),e.jsx(b,{currentIndex:2}),e.jsx(f,{emoji:"🧬",title:"Divide the Exam Papers in Half, Merge Pairs Back Up in Rounds",story:"Suppose 32 students drop their exam sheets on the floor. You split them in half (16 + 16), split again (8s), again (4s), again (2s), until each person holds 1 sheet (a 1-sheet pile is already sorted!). Now merge back up: Round 1 zips 16 pairs (32 sheets touched). Round 2 zips 8 pairs (32 sheets touched). After 5 rounds (log₂ 32 = 5), all 32 sheets are sorted! Total work = 5 rounds × 32 sheets = 160 quick checks.",takeHome:"Merge Sort NEVER gets lucky in O(N) on sorted data, and NEVER panics into O(N²) on reversed data — it runs in predictable Θ(N log N) every single time!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Recursion Tree Work-Per-Level Explorer"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Proof by Sight: Every Level Performs Exact N Merge Operations"})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[8,16,32,64,1024].map(s=>e.jsxs("button",{onClick:()=>d(s),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===s?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",s]},s))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Tree Levels (log₂ N)"}),e.jsxs("div",{className:"text-2xl font-black text-cyan-300 mt-1",children:[o.maxLvl," levels"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Work Per Level"}),e.jsxs("div",{className:"text-2xl font-black text-amber-300 mt-1",children:[a.toLocaleString()," ops"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Total Merge Work (N log₂ N)"}),e.jsxs("div",{className:"text-2xl font-black text-emerald-300 mt-1",children:[o.totalWork.toLocaleString()," ops"]})]})]}),e.jsx("div",{className:"space-y-2",children:o.out.map(s=>e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-cyan-300 font-bold",children:["Level ",s.level]}),e.jsxs("span",{className:"text-slate-300",children:[s.subarrays.toLocaleString()," merges × ",s.subSize.toLocaleString()," items each"]}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:["= ",s.levelWork.toLocaleString()," total ops"]})]},s.level))})]}),e.jsx(v,{title:"Merge Sort Complexity & Memory Summary",rows:c}),e.jsx(y,{currentIndex:2,questions:S[2],faqTitle:"Chapter 2 Questions: Merge Sort Recurrence & Memory",demoCode:A,codeTitle:"C Lab: Merge Sort Call Counter & Single Pre-Allocated Scratch Buffer",noteText:I,noteTitle:"Chapter 2 Study Note: Merge Sort",topicName:"Merge Sort Time & Space Complexity",noteCardTitle:"Sukanta Hui's Bug Alert: Never malloc Inside merge()!",mentorAdvice:'"A classic student mistake in C is calling malloc() inside merge() at every recursive step. Even though asymptotic space looks like O(N), repeated heap allocations thrash performance and cause fragmentation. Allocate ONE tmp[N] buffer outside mergeSort() before recursion begins and free it once!"'})]})}const $=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),L=`#include <stdio.h>

long long cmpCount = 0;

int partitionLomuto(int a[], int low, int high) {
    int pivot = a[high]; // Fixed last-element pivot!
    int i = low - 1;
    for (int j = low; j < high; j++) {
        cmpCount++;
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[high]; a[high] = t;
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    while (low < high) { // Tail-recursion elimination bounds stack to O(log N) if smaller side recursed!
        int pi = partitionLomuto(a, low, high);
        if (pi - low < high - pi) {
            quickSort(a, low, pi - 1);
            low = pi + 1;
        } else {
            quickSort(a, pi + 1, high);
            high = pi - 1;
        }
    }
}

int main(void) {
    int sorted[16];
    for (int i = 0; i < 16; i++) sorted[i] = i + 1;
    quickSort(sorted, 0, 15);
    printf("Sorted input with fixed last-pivot -> worst-case comparisons = %lld (N(N-1)/2 = 120)\\n", cmpCount);
    return 0;
}`,R=`CHAPTER 3: QUICK SORT BEST, AVERAGE & WORST-CASE COMPLEXITY
=============================================================
1. Partition Cost: Always Theta(n) to scan subarray [low..high].
2. Balanced Split (Best / Average):
   T(n) = 2*T(n/2) + Theta(n) -> Theta(N log N). Stack depth = O(log N).
   Even an asymmetric 99%-1% split gives T(n) = T(0.99n) + T(0.01n) + n = Theta(N log N)!
3. Worst-Case Trap (Fixed First/Last Pivot on Sorted/Reverse/All-Equal Input):
   T(n) = T(0) + T(n-1) + Theta(n) -> N(N-1)/2 -> Theta(N^2)!
   Stack depth = O(N) unless tail-recursion recurses strictly into smaller side.
4. Production Fixes:
   - Randomized Pivot or Median-of-3 avoids sorted-input O(N^2) trap.
   - 3-Way Dutch National Flag partition handles all-duplicate arrays in O(N).
`;function P(){const[a,d]=m.useState(1024),[o,c]=m.useState("balanced"),s=m.useMemo(()=>{if(o==="balanced"){const t=Math.round(Math.log2(a));return{recurrence:"T(n) = 2T(n/2) + Θ(n)",depth:`${t} levels (O(log N))`,totalOps:Math.round(a*t),verdict:"Θ(N log N) — Best / Expected",color:"text-emerald-300",detail:"Every partition splits remaining array cleanly in half (50% / 50%). Tree stops after log₂(N) levels."}}if(o==="skewed90"){const t=Math.round(Math.log(a)/Math.log(1.1111111111111112));return{recurrence:"T(n) = T(0.9n) + T(0.1n) + Θ(n)",depth:`~${t} levels (still O(log N)!)`,totalOps:Math.round(a*t*.65),verdict:"Θ(N log N) — Still Logarithmic Depth!",color:"text-amber-300",detail:"Surprisingly, even a 90%/10% unbalanced split EVERY step shrinks at base 10/9, staying Θ(N log N)!"}}return{recurrence:"T(n) = T(n - 1) + Θ(n)",depth:`${a} frames! (O(N) Stack Overflow risk)`,totalOps:Math.round(a*(a-1)/2),verdict:"Θ(N²) — Adversarial Pivot Trap!",color:"text-rose-400",detail:"Picking first/last element on sorted/reverse arrays only shrinks size by 1 element per pass, just like Selection Sort!"}},[a,o]),p=g.filter(t=>["quick","rquick"].includes(t.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(N,{chapterIndex:3,title:"Quick Sort: How Pivot Choice Turns Θ(N log N) Into Θ(N²)",subtitle:"Understand Best, Average, and Worst-Case Quick Sort recurrences, recursion stack overflow traps, and 3-way partitioning on duplicates.",badges:["Best / Avg: Θ(N log N)","Worst: O(N²) Fixed Pivot Trap","Space: O(log N) avg / O(N) worst","Stable: No"]}),e.jsx(b,{currentIndex:3}),e.jsx(f,{emoji:"⚖️",title:"Picking a Team Captain: Splitting Down the Middle vs Shaving Off 1 Person at a Time",story:"Quick Sort picks one person as 'Pivot' and puts everyone shorter on the left, taller on the right. If the pivot is near median height, the group splits in half each round (~10 rounds for 1,000 people!). But if you pick the SHORTEST person every single time (like choosing index 0 on an already sorted line!), 0 people go left and 999 stay right — forcing 1,000 slow rounds = O(N²)!",takeHome:"Randomizing the pivot (or picking Median-of-3) makes the O(N²) trap astronomically rare in real systems."}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Interactive Recurrence & Stack Depth Simulator"}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["Compare Partition Split Ratios on N = ",a.toLocaleString()," Items"]})]}),e.jsx("div",{className:"flex gap-2 text-xs font-mono",children:[256,1024,4096,1e4].map(t=>e.jsxs("button",{onClick:()=>d(t),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===t?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",t.toLocaleString()]},t))})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[{id:"balanced",label:"50% / 50% Balanced Split (Best)"},{id:"skewed90",label:"90% / 10% Constant Skew (Avg)"},{id:"badSorted",label:"0 / (N-1) Fixed Pivot on Sorted (Worst!)"}].map(t=>e.jsx("button",{onClick:()=>c(t.id),className:`px-3.5 py-2 rounded-lg border cursor-pointer transition ${o===t.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:t.label},t.id))}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Recurrence"}),e.jsx("div",{className:"text-sm font-bold text-cyan-300 mt-1",children:s.recurrence})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Max Recursion Depth"}),e.jsx("div",{className:"text-sm font-bold text-amber-300 mt-1",children:s.depth})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Approx Comparisons"}),e.jsx("div",{className:`text-lg font-black mt-1 ${s.color}`,children:s.totalOps.toLocaleString()})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Asymptotic Class"}),e.jsx("div",{className:`text-sm font-bold mt-1 ${s.color}`,children:s.verdict})]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:s.detail})]}),e.jsx(v,{title:"Fixed Pivot vs Randomized Quick Sort",rows:p}),e.jsx(y,{currentIndex:3,questions:S[3],faqTitle:"Chapter 3 Questions: Quick Sort Pivots & Stack Space",demoCode:L,codeTitle:"C Lab: Demonstrating Worst-Case Partition & Tail-Recursion Stack Bounding",noteText:R,noteTitle:"Chapter 3 Study Note: Quick Sort",topicName:"Quick Sort Best, Average & Worst-Case Complexity",noteCardTitle:"Sukanta Hui's Interview Secret: All-Equal Arrays Break Naive Lomuto Quick Sort!",mentorAdvice:'"Even if you shuffle or pick a middle pivot, what happens if an array has 100,000 identical 7s? Standard Lomuto partitioning scans <= pivot and creates a 0 vs 99,999 worst-case O(N²) split! Always know Hoare partition or 3-Way Dutch National Flag Quick Sort for duplicate-heavy inputs."'})]})}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),W=`#include <stdio.h>

long long siftBuild = 0, siftExtract = 0;

void siftDown(int a[], int n, int i, long long *counter) {
    while (1) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n) { (*counter)++; if (a[l] > a[largest]) largest = l; }
        if (r < n) { (*counter)++; if (a[r] > a[largest]) largest = r; }
        if (largest == i) break;
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        i = largest;
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, n, i, &siftBuild); // O(N)!
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        siftDown(a, i, 0, &siftExtract); // O(N log N)
    }
}

int main(void) {
    int n = 64, a[64];
    for (int i = 0; i < n; i++) a[i] = i + 1;
    heapSort(a, n);
    printf("N=%d | buildMaxHeap cmps=%lld (<= 2N!) | extract cmps=%lld (O(N log N))\\n", n, siftBuild, siftExtract);
    return 0;
}`,H=`CHAPTER 4: HEAP SORT & TREE SORT COMPLEXITY
============================================
1. Heap Sort (2 Phases):
   - Phase 1 (Bottom-Up buildMaxHeap): Half of all nodes are leaves (height 0, 0 shifts),
     1/4 are at height 1 (<=1 shift), 1/8 at height 2 (<=2 shifts)...
     Summation <= 2N -> Strictly O(N) Time!
   - Phase 2 (N - 1 Extractions): Swap root a[0] to end, iterative siftDown(O(log N)).
     Total Extraction Cost -> O(N log N) Time!
   - Total: O(N) + O(N log N) = Theta(N log N) in ALL cases (Best, Average, Worst).
   - Space: O(1) strictly In-Place (using while loop siftDown). Unstable.

2. Tree Sort:
   - Inserts all N keys into a Binary Search Tree, then runs In-Order traversal O(N).
   - Unbalanced BST on sorted input forms a skewed chain -> O(N^2) worst case!
   - Balanced AVL / Red-Black Tree guarantees Theta(N log N) worst case + O(N) space.
`;function _(){const[a,d]=m.useState(1024),o=m.useMemo(()=>{const s=Math.floor(Math.log2(a)),p=[];let t=0;for(let r=0;r<=s;r++){const x=Math.max(1,Math.floor(a/Math.pow(2,r+1))),h=x*r;t+=h,p.push({h:r,nodesAtH:x,maxShifts:r,workAtH:h})}const u=Math.round(a*Math.log2(a));return{height:s,levels:p,buildCost:t,extractCost:u}},[a]),c=g.filter(s=>["heap","tree"].includes(s.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(N,{chapterIndex:4,title:"Heap Sort & Tree Sort: O(N) Heap Build vs Θ(N log N) Extraction",subtitle:"Discover why building a Max-Heap bottom-up surprisingly costs O(N), why sorting still costs Θ(N log N), and why Heap Sort needs zero extra RAM.",badges:["Build Heap: O(N) (Not N log N!)","Best / Avg / Worst: Θ(N log N)","Auxiliary Space: O(1) In-Place","BST Tree Sort Worst: O(N²)"]}),e.jsx(b,{currentIndex:4}),e.jsx(f,{emoji:"🏔️",title:"Why Building the Pyramid Is Cheap (O(N)), While Emptying the Top Takes O(N log N)",story:"Think of a pyramid of managers. Half the employees are at the very bottom row (leaves) — they have NOBODY below them to check (0 steps!). Only 1 CEO sits at the very top who could ever travel all the way down. That's why building a heap bottom-up takes just O(N) steps! Next, pulling the biggest boss off the top 1,000 times forces each replacement to sink down the full pyramid — that's O(N log N).",takeHome:"Heap Sort is the ONLY standard comparison sort that gives BOTH guaranteed Θ(N log N) worst-case time AND O(1) auxiliary space!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Bottom-Up buildMaxHeap Exact Geometric Sum"}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["Level-by-Level Work Proof for N = ",a.toLocaleString()," Nodes"]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[64,256,1024,4096].map(s=>e.jsxs("button",{onClick:()=>d(s),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===s?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",s.toLocaleString()]},s))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Phase 1: buildMaxHeap()"}),e.jsxs("div",{className:"text-2xl font-black text-emerald-300 mt-1",children:["≤ ",o.buildCost.toLocaleString()," shifts"]}),e.jsxs("div",{className:"text-[11px] text-emerald-400 mt-1",children:["Ratio to N = ",(o.buildCost/a).toFixed(2),"× (always ≤ 1–2× → O(N)!)"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Phase 2: N Extractions"}),e.jsxs("div",{className:"text-2xl font-black text-amber-300 mt-1",children:["~",o.extractCost.toLocaleString()," shifts"]}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Dominates → Θ(N log N)"})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Auxiliary RAM Used"}),e.jsx("div",{className:"text-2xl font-black text-cyan-300 mt-1",children:"O(1)"}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"In-place iterative siftDown"})]})]}),e.jsx("div",{className:"max-h-56 overflow-y-auto space-y-1.5",children:o.levels.map(s=>e.jsxs("div",{className:"rounded-lg bg-slate-950 border border-slate-800 px-4 py-2 flex flex-wrap justify-between text-xs font-mono",children:[e.jsxs("span",{className:"text-cyan-300 font-bold",children:["Height ",s.h]}),e.jsxs("span",{className:"text-slate-300",children:["~",s.nodesAtH.toLocaleString()," nodes × ",s.maxShifts," max shifts"]}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:["= ",s.workAtH.toLocaleString()," shifts"]})]},s.h))})]}),e.jsx(v,{title:"Heap Sort vs Tree Sort Complexity",rows:c}),e.jsx(y,{currentIndex:4,questions:S[4],faqTitle:"Chapter 4 Questions: Heap Sort & Tree Sort",demoCode:W,codeTitle:"C Lab: Proving O(N) Build-Heap + O(N log N) Extraction With O(1) Space",noteText:H,noteTitle:"Chapter 4 Study Note: Heap & Tree Sort",topicName:"Heap Sort & Tree Sort Time Complexity",noteCardTitle:"Sukanta Hui's Hardware Note: Why Quick Sort Beats Heap Sort Despite Same Big-O",mentorAdvice:`"Both Quick Sort and Heap Sort run in Θ(N log N) average time, yet real CPU benchmarks favor Quick Sort 2–3× faster! Why? Quick Sort walks sequentially through contiguous memory (L1 cache paradise), while Heap Sort's 2*i+1 hops jump across distant cache lines."`})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"}));export{q as T,Q as a,$ as b,Y as c,F as d};
