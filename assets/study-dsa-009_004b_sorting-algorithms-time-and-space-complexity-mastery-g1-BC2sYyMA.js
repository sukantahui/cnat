import{b as n,j as e}from"./vendor-react-core-ChRuzK86.js";import{S as d,C as g,a as m,b as N,A as b,c as S,d as f}from"./study-dsa-009_004b_sorting-algorithms-time-and-space-complexity-mastery-shared-DJOLjsks.js";const y=`#include <stdio.h>
#include <stdlib.h>

// Counting Sort pass by single byte (base 256) used inside Radix Sort!
void countPassBase256(unsigned int a[], int n, int shift) {
    unsigned int *out = (unsigned int *)malloc(sizeof(unsigned int) * n);
    int count[256] = {0};

    for (int i = 0; i < n; i++) count[(a[i] >> shift) & 0xFF]++;
    for (int c = 1; c < 256; c++) count[c] += count[c - 1];
    for (int i = n - 1; i >= 0; i--) { // Backward loop preserves stability!
        int digit = (a[i] >> shift) & 0xFF;
        out[--count[digit]] = a[i];
    }
    for (int i = 0; i < n; i++) a[i] = out[i];
    free(out);
}

void radixSort32(unsigned int a[], int n) {
    for (int shift = 0; shift < 32; shift += 8) // d = 4 passes -> O(4*(N+256)) = O(N)
        countPassBase256(a, n, shift);
}

int main(void) {
    unsigned int arr[] = {170000, 45, 750, 90000000, 802, 24, 2, 66};
    int n = 8;
    radixSort32(arr, n);
    for (int i = 0; i < n; i++) printf("%u ", arr[i]);
    printf("\\nSorted 32-bit integers linearly in 4 passes!\\n");
    return 0;
}`,v=`CHAPTER 5: NON-COMPARISON LINEAR SORTS (COUNTING, RADIX & BUCKET)
==================================================================
1. Why Omega(N log N) Does Not Apply:
   - Comparison sorts only ask 'a[i] < a[j]?', getting 1 bit of information per step.
   - Non-comparison sorts jump directly to array slot a[val] or group by digits/ranges.

2. Counting Sort:
   - Time: Theta(N + k), Space: Theta(N + k), Stable: YES (backward output fill).
   - Trap: If N = 1,000 and max value k = 1,000,000,000 -> Theta(10^9) disaster!

3. Radix Sort (LSD):
   - Sorts d digits of base b using a STABLE inner Counting Sort.
   - Time: Theta(d * (N + b)), Space: Theta(N + b).
   - For 32-bit ints with base 256: d = 4 passes -> practically O(N) regardless of huge values!

4. Bucket Sort:
   - Uniformly distributes [0, 1) numbers across k buckets: Avg Theta(N + k).
   - Worst Case if all elements hit 1 bucket: O(N^2) (if bucket uses Insertion Sort).
`;function j(){const[t,x]=n.useState(1e4),[a,c]=n.useState(500),o=n.useMemo(()=>{const s=Math.round(t*Math.log2(t)),r=2*t+a,i=(a*4/(1024*1024)).toFixed(2),p=4*(t+256);return{mergeOps:s,countingOps:r,countingMemMB:i,radixOps:p}},[t,a]),l=d.filter(s=>["counting","radix","bucket"].includes(s.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(g,{chapterIndex:5,title:"Counting, Radix & Bucket Sort: Breaking the Ω(N log N) Barrier",subtitle:"Learn when O(N + k) and O(d(N + b)) beat O(N log N) in linear time — and when a massive value range k crashes Counting Sort.",badges:["Counting: Θ(N + k) Time & RAM","Radix (Base 256): Θ(4N) Linear","Bucket: Θ(N + k) Avg / O(N²) Worst","Stable: Yes"]}),e.jsx(m,{currentIndex:5}),e.jsx(N,{emoji:"📬",title:"Sorting Postcards Into Numbered P.O. Boxes Without Ever Comparing Two Cards",story:"Suppose 500 exam grades range strictly from 0 to 100. Instead of comparing students against each other, just line up 101 numbered boxes (0 to 100) and drop every grade directly into its box! Total work = 500 drops + 101 boxes = linear O(N + k)! What if the IDs go up to 1 Billion? You can't build 1 Billion boxes — so Radix Sort solves it in 4 tiny passes of 256 boxes, one byte-digit at a time!",takeHome:"Non-comparison sorts are ONLY faster than O(N log N) when key range k isn't gigantic (for Counting Sort) or values have fixed-width digits (for Radix Sort)."}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Counting Sort (N + k) vs Radix Sort vs Merge Sort (N log N)"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Watch What Happens When Key Range k Grows Much Larger Than N"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[1e3,1e4,1e5].map(s=>e.jsxs("button",{onClick:()=>x(s),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${t===s?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",s.toLocaleString()]},s))})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Max Key Value (k):"}),[{val:100,label:"k = 100 (Scores)"},{val:1e4,label:"k = 10,000"},{val:5e6,label:"k = 5,000,000 (Sparse IDs!)"},{val:1e8,label:"k = 100,000,000 (32-bit sparse!)"}].map(s=>e.jsx("button",{onClick:()=>c(s.val),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===s.val?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:s.label},s.val))]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Counting Sort (N + k)"}),e.jsxs("div",{className:`text-xl font-black ${o.countingOps>o.mergeOps?"text-rose-400":"text-emerald-300"}`,children:[o.countingOps.toLocaleString()," ops"]}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["count[] RAM: ",o.countingMemMB," MB"," ",o.countingOps>o.mergeOps?"— TOO SPARSE!":"— Linear Winner!"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Radix Sort (4-pass base 256)"}),e.jsxs("div",{className:"text-xl font-black text-emerald-300",children:[o.radixOps.toLocaleString()," ops"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Immune to huge sparse k!"})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Merge Sort (N log₂ N)"}),e.jsxs("div",{className:"text-xl font-black text-cyan-300",children:[o.mergeOps.toLocaleString()," ops"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Works on ANY comparable type"})]})]})]}),e.jsx(b,{title:"Counting vs Radix vs Bucket Sort Breakdown",rows:l}),e.jsx(S,{currentIndex:5,questions:f[5],faqTitle:"Chapter 5 Questions: Counting, Radix & Bucket Sort",demoCode:y,codeTitle:"C Lab: Stable Byte-Wise Base-256 Radix Sort (4 Linear Passes)",noteText:v,noteTitle:"Chapter 5 Study Note: Linear Non-Comparison Sorts",topicName:"Counting, Radix & Bucket Sort Complexity",noteCardTitle:"Sukanta Hui's Radix Rule: Stability Is Not Optional — It Is Required!",mentorAdvice:'"Students ask: why does Radix Sort crash when we replace stable Counting Sort with Quick Sort per digit? Because sorting by the tens digit destroys the order already established by the ones digit whenever tens digits match! Without a backward-looping stable pass, Radix Sort produces garbage."'})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),k=`#include <stdio.h>

void insertionRange(int a[], int l, int r) {
    for (int i = l + 1; i <= r; i++) {
        int key = a[i], j = i - 1;
        while (j >= l && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
}

void shellSortKnuth(int a[], int n) {
    int gap = 1;
    while (gap < n / 3) gap = gap * 3 + 1; // Knuth sequence: 1, 4, 13, 40... -> O(N^1.5)
    while (gap >= 1) {
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) { a[j] = a[j - gap]; j -= gap; }
            a[j] = tmp;
        }
        gap /= 3;
    }
}

int main(void) {
    int arr[] = {35, 12, 43, 8, 51, 2, 19, 27, 4, 10};
    shellSortKnuth(arr, 10);
    for (int i = 0; i < 10; i++) printf("%d ", arr[i]);
    printf("\\nSorted with Knuth gaps (3k+1) in O(N^1.5) worst case!\\n");
    return 0;
}`,C=`CHAPTER 6: SHELL SORT, TIMSORT & INTROSORT (PRODUCTION HYBRIDS)
=================================================================
1. Shell Sort (Diminishing Gap Insertion):
   - Naive gaps (N/2, N/4, ...): O(N^2) worst case (powers of 2 skip odd indices).
   - Knuth sequence (3*h + 1 -> 1, 4, 13, 40...): Proven O(N^1.5) worst case, O(1) space.

2. TimSort (Python sorted(), Java Object Arrays, V8 JS):
   - Scans input once for natural ascending/descending runs -> O(N) Best Case!
   - Extends short runs via Insertion Sort, merges runs stably using a size invariant stack.
   - Avg & Worst: Theta(N log N), Space: O(N), Stable: YES.

3. IntroSort (C++ std::sort):
   - Starts with Quick Sort (fast cache locality).
   - Tracks recursion depth: if depth > 2 * floor(log2 N), switches to Heap Sort!
     -> Guarantees strictly O(N log N) Worst-Case!
   - Switches to Insertion Sort for small partitions (N <= 16).
   - Space: O(log N), Stable: NO.
`;function T(){const[t,x]=n.useState(1e5),[a,c]=n.useState("sorted"),o=2*Math.floor(Math.log2(t)),l=n.useMemo(()=>a==="sorted"?{timsort:`~${t.toLocaleString()} ops (1 single natural run! → Ω(N))`,introsort:`~${Math.round(t*Math.log2(t)).toLocaleString()} ops (Θ(N log N))`,shell:`~${Math.round(t*Math.log2(t)).toLocaleString()} ops (Θ(N log N))`}:a==="adversarial"?{timsort:`~${Math.round(t*Math.log2(t)).toLocaleString()} ops (Θ(N log N) guaranteed)`,introsort:`Depth hits ${o} → Heap fallback saves it at Θ(N log N)!`,shell:`~${Math.round(Math.pow(t,1.5)).toLocaleString()} ops (Knuth O(N^1.5))`}:{timsort:`~${Math.round(t*Math.log2(t)).toLocaleString()} ops (Stable Merge Runs)`,introsort:`~${Math.round(.95*t*Math.log2(t)).toLocaleString()} ops (Fastest Cache Scan!)`,shell:`~${Math.round(Math.pow(t,1.28)).toLocaleString()} ops (O(1) RAM, tiny code)`},[t,a,o]),s=d.filter(r=>["shell","timsort","introsort"].includes(r.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(g,{chapterIndex:6,title:"Shell Sort, TimSort & IntroSort: Why Real Languages Use Hybrids",subtitle:"Why C++ std::sort blends 3 algorithms (IntroSort), why Python/Java love natural runs (TimSort), and how Knuth gaps fix Shell Sort's O(N²) worst case.",badges:["Python/Java: TimSort (Ω(N) Best)","C++ std::sort: IntroSort (No O(N²))","Shell Knuth: O(N^1.5) Worst / O(1) RAM"]}),e.jsx(m,{currentIndex:6}),e.jsx(N,{emoji:"🏎️",title:"Hybrid Cars for Data: Combining Two Engines to Eliminate Every Weakness",story:"Pure Quick Sort is a Formula-1 car that crashes on icy adversarial roads (O(N²)). Pure Heap Sort never crashes, but feels sluggish on straightaways. So C++ IntroSort drives Quick Sort by default — and if recursion depth crosses 2·log₂(N) danger lines, it automatically shifts into Heap Sort safety gear! Meanwhile, Python's TimSort checks first if the road is already paved in ordered runs, cruising already-sorted data in O(N)!",takeHome:"Real-world libraries combine algorithms so you get O(N) on lucky runs (TimSort) or O(N log N) worst-case safety + Insertion Sort speed for small slices!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Production Runtime Decision Lab"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Inspect How Hybrids Handle Sorted, Random & Adversarial Inputs"})]}),e.jsx("div",{className:"flex gap-2 text-xs font-mono",children:[1e3,1e4,1e5].map(r=>e.jsxs("button",{onClick:()=>x(r),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${t===r?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",r.toLocaleString()]},r))})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[{id:"sorted",label:"Pre-Sorted / Real-World Runs"},{id:"random",label:"Uniform Random Data"},{id:"adversarial",label:"Anti-QuickSort Adversarial Input"}].map(r=>e.jsx("button",{onClick:()=>c(r.id),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===r.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:r.label},r.id))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-xs font-bold text-emerald-300",children:"TimSort (Python / Java Objects)"}),e.jsx("div",{className:"text-xs text-slate-200 pt-1",children:l.timsort})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsxs("div",{className:"text-xs font-bold text-cyan-300",children:["IntroSort (Depth Guard = ",o,")"]}),e.jsx("div",{className:"text-xs text-slate-200 pt-1",children:l.introsort})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-xs font-bold text-amber-300",children:"Shell Sort (Knuth Gaps)"}),e.jsx("div",{className:"text-xs text-slate-200 pt-1",children:l.shell})]})]})]}),e.jsx(b,{title:"Shell Sort, TimSort & IntroSort Complexity",rows:s}),e.jsx(S,{currentIndex:6,questions:f[6],faqTitle:"Chapter 6 Questions: Shell Sort, TimSort & IntroSort",demoCode:k,codeTitle:"C Lab: Shell Sort with Knuth Gap Sequence (3h + 1)",noteText:C,noteTitle:"Chapter 6 Study Note: Hybrid Sorting",topicName:"Shell Sort, TimSort & IntroSort Complexity",noteCardTitle:"Sukanta Hui's Architecture Rule: Know What Your Standard Library Calls!",mentorAdvice:'"Never guess what sort() does behind the scenes: Python sorted() guarantees O(N) on already sorted data and stability (TimSort). C++ std::sort() is blazing fast in-place O(N log N) worst-case (IntroSort) but NOT stable — call std::stable_sort() if tie order matters!"'})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),w=`#include <stdio.h>

/*
 * Chapter 7 Quick Decision Helper Output Printout
 */
int main(void) {
    printf("Sorting Selection Rulebook:\\n");
    printf("1. Small or nearly sorted (N <= 32)  -> Insertion Sort: O(N)\\n");
    printf("2. Strictly O(1) RAM + O(N log N)    -> Heap Sort\\n");
    printf("3. Linked List / External Disk       -> Merge Sort (O(N log N), Stable)\\n");
    printf("4. General Primitive Array (C++)     -> IntroSort / std::sort\\n");
    printf("5. General Stable Object Sort        -> TimSort (O(N) best, O(N log N) worst)\\n");
    printf("6. Bounded Integer Keys (small k)    -> Counting Sort O(N + k) or Radix O(d*(N+b))\\n");
    return 0;
}`,M=`CHAPTER 7: MASTER SORTING COMPLEXITY CHEAT SHEET
==================================================
Alg Name       | Best       | Average    | Worst      | Space       | Stable
---------------+------------+------------+------------+-------------+-------
Bubble (opt)   | O(N)       | O(N^2)     | O(N^2)     | O(1)        | Yes
Selection      | O(N^2)     | O(N^2)     | O(N^2)     | O(1)        | No
Insertion      | O(N)       | O(N^2)     | O(N^2)     | O(1)        | Yes
Merge Sort     | O(N log N) | O(N log N) | O(N log N) | O(N)        | Yes
Quick Sort     | O(N log N) | O(N log N) | O(N^2)     | O(log N)    | No
Heap Sort      | O(N log N) | O(N log N) | O(N log N) | O(1)        | No
Counting Sort  | O(N + k)   | O(N + k)   | O(N + k)   | O(N + k)    | Yes
Radix Sort     | O(d(N+b))  | O(d(N+b))  | O(d(N+b))  | O(N + b)    | Yes
Bucket Sort    | O(N + k)   | O(N + k)   | O(N^2)     | O(N + k)    | Yes
Shell (Knuth)  | O(N log N) | O(N^1.3)   | O(N^1.5)   | O(1)        | No
TimSort        | O(N)       | O(N log N) | O(N log N) | O(N)        | Yes
IntroSort      | O(N log N) | O(N log N) | O(N log N) | O(log N)    | No
`,R=[{id:"worst",label:"Test Worst-Case Time"},{id:"best",label:"Test Best-Case Time"},{id:"space",label:"Test Auxiliary Space"}],h={worst:["O(N²)","O(N log N)","O(N + k)","O(d(N + b))","O(N^1.5)","O(N²) (BST) / O(N log N) (AVL)","O(N²) (negligible)"],best:["Ω(N)","Ω(N²)","Ω(N log N)","Ω(N + k)","Ω(d(N + b))"],space:["O(1)","O(log N)","O(log N) / O(N)","O(N)","O(N + k)","O(N + b)"]};function I(){const[t,x]=n.useState("worst"),[a,c]=n.useState({}),o=n.useMemo(()=>d.reduce((s,r)=>{const i=a[`${t}:${r.id}`],p=r[t];return s+(i===p?1:0)},0),[a,t]),l=(s,r)=>{c(i=>({...i,[`${t}:${s}`]:r}))};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(g,{chapterIndex:7,title:"Master Decision Matrix & 14-Algorithm Complexity Challenge",subtitle:"Test your mastery across Best-Case, Worst-Case, and Space Complexity for every sorting algorithm — and keep the printable reference sheet.",badges:["14 Algorithms Tested","Interactive Self-Scorer","Complete Printable Table"]}),e.jsx(m,{currentIndex:7}),e.jsx(N,{emoji:"🎯",title:"One-Glance Engineering Selector: Which Sort Should You Pick?",story:"Real interviews rarely ask 'code Bubble Sort'. They ask: 'Sort 50 Million 32-bit zip codes with tight latency' (Radix Sort), or 'Sort a Singly Linked List in O(1) extra heap' (Merge Sort), or 'Ensure worst-case never exceeds O(N log N) in 64KB embedded RAM' (Heap Sort).",takeHome:"Practice predicting Worst-Case, Best-Case, and Space across all 14 algorithms below until every choice clicks instantly!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35 border border-cyan-500/40 p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Interactive Mastery Check · Instant Feedback"}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["Self-Check Quiz Across All ",d.length," Sorting Algorithms"]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-sm font-extrabold",children:["Score: ",o," / ",d.length]}),e.jsx("button",{onClick:()=>c({}),className:"px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-slate-300 hover:border-cyan-400 cursor-pointer",children:"Reset Quiz"})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:R.map(s=>e.jsx("button",{onClick:()=>x(s.id),className:`px-3.5 py-2 rounded-lg border cursor-pointer transition ${t===s.id?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:s.label},s.id))}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:d.map(s=>{const r=s[t],i=a[`${t}:${s.id}`],p=h[t].includes(r)?h[t]:[r,...h[t].slice(0,4)],O=i&&i===r;return e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:"font-bold text-sm text-white",children:s.name}),e.jsx("span",{className:"text-[10px] font-mono text-slate-400",children:s.family})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:p.map(u=>e.jsx("button",{onClick:()=>l(s.id,u),className:`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer transition ${i===u?u===r?"bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold":"bg-rose-500/25 border-rose-400 text-rose-200 font-bold":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:u},u))}),i&&e.jsxs("div",{className:`text-xs leading-relaxed ${O?"text-emerald-300":"text-rose-300"}`,children:[O?"Correct! ":`Expected ${r}. `,e.jsx("span",{className:"text-slate-300",children:s.keyInsight})]})]},s.id)})})]}),e.jsx(b,{title:"Complete 14-Algorithm Master Reference Matrix",rows:d}),e.jsx(S,{currentIndex:7,questions:f[7],faqTitle:"Chapter 7 Questions: Scenario Selection & Interview Synthesis",demoCode:w,codeTitle:"C Summary Printout: Scenario-to-Algorithm Decision Rules",noteText:M,noteTitle:"Chapter 7 Master Printable Cheat Sheet",topicName:"Master Sorting Complexity Decision Matrix",noteCardTitle:"Sukanta Hui's Final Sorting Checklist Before Any Coding Interview",mentorAdvice:'"Always ask 4 clarifying questions before picking a sort: (1) How big is N? (2) Are keys small integers or fixed digits? (3) Is the array already mostly sorted? (4) Do equal keys need Stability or strict O(1) RAM? Answer those 4 and the optimal algorithm picks itself!"'})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{B as T,L as a,P as b};
