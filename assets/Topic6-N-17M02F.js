import{b as i,j as t}from"./vendor-react-core-B-R9HE-Z.js";import{S as c,C as h,a as p,b as m,A as u,c as S,d as x}from"./sortComplexityShared-BXJTWwoO.js";import"./TeacherSukantaHui-B4pvtV7J.js";import"./vendor-icons-JkhsCBm6.js";import"./FAQTemplate-16IfroqC.js";import"./PlainTextPrint-C6NaUtnE.js";import"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const g=`#include <stdio.h>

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
}`,b=`CHAPTER 6: SHELL SORT, TIMSORT & INTROSORT (PRODUCTION HYBRIDS)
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
`;function I(){const[e,n]=i.useState(1e5),[s,l]=i.useState("sorted"),o=2*Math.floor(Math.log2(e)),a=i.useMemo(()=>s==="sorted"?{timsort:`~${e.toLocaleString()} ops (1 single natural run! → Ω(N))`,introsort:`~${Math.round(e*Math.log2(e)).toLocaleString()} ops (Θ(N log N))`,shell:`~${Math.round(e*Math.log2(e)).toLocaleString()} ops (Θ(N log N))`}:s==="adversarial"?{timsort:`~${Math.round(e*Math.log2(e)).toLocaleString()} ops (Θ(N log N) guaranteed)`,introsort:`Depth hits ${o} → Heap fallback saves it at Θ(N log N)!`,shell:`~${Math.round(Math.pow(e,1.5)).toLocaleString()} ops (Knuth O(N^1.5))`}:{timsort:`~${Math.round(e*Math.log2(e)).toLocaleString()} ops (Stable Merge Runs)`,introsort:`~${Math.round(.95*e*Math.log2(e)).toLocaleString()} ops (Fastest Cache Scan!)`,shell:`~${Math.round(Math.pow(e,1.28)).toLocaleString()} ops (O(1) RAM, tiny code)`},[e,s,o]),d=c.filter(r=>["shell","timsort","introsort"].includes(r.id));return t.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[t.jsx(h,{chapterIndex:6,title:"Shell Sort, TimSort & IntroSort: Why Real Languages Use Hybrids",subtitle:"Why C++ std::sort blends 3 algorithms (IntroSort), why Python/Java love natural runs (TimSort), and how Knuth gaps fix Shell Sort's O(N²) worst case.",badges:["Python/Java: TimSort (Ω(N) Best)","C++ std::sort: IntroSort (No O(N²))","Shell Knuth: O(N^1.5) Worst / O(1) RAM"]}),t.jsx(p,{currentIndex:6}),t.jsx(m,{emoji:"🏎️",title:"Hybrid Cars for Data: Combining Two Engines to Eliminate Every Weakness",story:"Pure Quick Sort is a Formula-1 car that crashes on icy adversarial roads (O(N²)). Pure Heap Sort never crashes, but feels sluggish on straightaways. So C++ IntroSort drives Quick Sort by default — and if recursion depth crosses 2·log₂(N) danger lines, it automatically shifts into Heap Sort safety gear! Meanwhile, Python's TimSort checks first if the road is already paved in ordered runs, cruising already-sorted data in O(N)!",takeHome:"Real-world libraries combine algorithms so you get O(N) on lucky runs (TimSort) or O(N log N) worst-case safety + Insertion Sort speed for small slices!"}),t.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[t.jsxs("div",{children:[t.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Production Runtime Decision Lab"}),t.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Inspect How Hybrids Handle Sorted, Random & Adversarial Inputs"})]}),t.jsx("div",{className:"flex gap-2 text-xs font-mono",children:[1e3,1e4,1e5].map(r=>t.jsxs("button",{onClick:()=>n(r),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${e===r?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",r.toLocaleString()]},r))})]}),t.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[{id:"sorted",label:"Pre-Sorted / Real-World Runs"},{id:"random",label:"Uniform Random Data"},{id:"adversarial",label:"Anti-QuickSort Adversarial Input"}].map(r=>t.jsx("button",{onClick:()=>l(r.id),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${s===r.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:r.label},r.id))}),t.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono",children:[t.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[t.jsx("div",{className:"text-xs font-bold text-emerald-300",children:"TimSort (Python / Java Objects)"}),t.jsx("div",{className:"text-xs text-slate-200 pt-1",children:a.timsort})]}),t.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[t.jsxs("div",{className:"text-xs font-bold text-cyan-300",children:["IntroSort (Depth Guard = ",o,")"]}),t.jsx("div",{className:"text-xs text-slate-200 pt-1",children:a.introsort})]}),t.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[t.jsx("div",{className:"text-xs font-bold text-amber-300",children:"Shell Sort (Knuth Gaps)"}),t.jsx("div",{className:"text-xs text-slate-200 pt-1",children:a.shell})]})]})]}),t.jsx(u,{title:"Shell Sort, TimSort & IntroSort Complexity",rows:d}),t.jsx(S,{currentIndex:6,questions:x[6],faqTitle:"Chapter 6 Questions: Shell Sort, TimSort & IntroSort",demoCode:g,codeTitle:"C Lab: Shell Sort with Knuth Gap Sequence (3h + 1)",noteText:b,noteTitle:"Chapter 6 Study Note: Hybrid Sorting",topicName:"Shell Sort, TimSort & IntroSort Complexity",noteCardTitle:"Sukanta Hui's Architecture Rule: Know What Your Standard Library Calls!",mentorAdvice:'"Never guess what sort() does behind the scenes: Python sorted() guarantees O(N) on already sorted data and stability (TimSort). C++ std::sort() is blazing fast in-place O(N log N) worst-case (IntroSort) but NOT stable — call std::stable_sort() if tie order matters!"'})]})}export{I as default};
