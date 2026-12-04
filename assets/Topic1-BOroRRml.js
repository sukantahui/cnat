import{b as p,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{S as u,C as f,a as S,b as y,A as w,c as j,d as g}from"./sortComplexityShared-BXJTWwoO.js";import"./TeacherSukantaHui-B4pvtV7J.js";import"./vendor-icons-JkhsCBm6.js";import"./FAQTemplate-16IfroqC.js";import"./PlainTextPrint-C6NaUtnE.js";import"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const v=`#include <stdio.h>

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
}`,I=`CHAPTER 1: BUBBLE, SELECTION & INSERTION SORT TIME COMPLEXITY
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
`;function C(i,o){const l=Array.from({length:i},(a,r)=>o==="sorted"?r+1:o==="reverse"?i-r:o==="nearly"?r%5===4&&r>0?r:r+1:(r*37+13)%i+1),n=[...l];let d=0,m=0;for(let a=0;a<i-1;a++){let r=!1;for(let s=0;s<i-1-a;s++)d++,n[s]>n[s+1]&&([n[s],n[s+1]]=[n[s+1],n[s]],m++,r=!0);if(!r)break}const t=[...l];let x=0,b=0;for(let a=0;a<i-1;a++){let r=a;for(let s=a+1;s<i;s++)x++,t[s]<t[r]&&(r=s);r!==a&&([t[a],t[r]]=[t[r],t[a]],b++)}const c=[...l];let h=0,N=0;for(let a=1;a<i;a++){const r=c[a];let s=a-1;for(;s>=0&&(h++,c[s]>r);)c[s+1]=c[s],N++,s--;c[s+1]=r}return{theoreticalMax:i*(i-1)/2,results:[{name:"Bubble Sort (early-exit flag)",cmp:d,writes:m,label:"Swaps",complexityNote:o==="sorted"?"Ω(N) — 1 pass!":"Θ(N²)"},{name:"Selection Sort",cmp:x,writes:b,label:"Swaps",complexityNote:"Always Θ(N²) cmps, ≤ N-1 swaps"},{name:"Insertion Sort",cmp:h,writes:N,label:"Shifts",complexityNote:o==="sorted"||o==="nearly"?"Ω(N + I) Linear!":"Θ(N²)"}]}}function M(){const[i,o]=p.useState(20),[l,n]=p.useState("sorted"),d=p.useMemo(()=>C(i,l),[i,l]),m=u.filter(t=>["bubble","selection","insertion"].includes(t.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(f,{chapterIndex:1,title:"Bubble, Selection & Insertion Sort: The O(N²) Family",subtitle:"Why three algorithms with the same O(N²) worst case behave completely differently on sorted arrays, nearly sorted arrays, and write-expensive hardware.",badges:["Bubble: Ω(N) Best / O(N²) Worst","Selection: Always Θ(N²) cmps, O(N) swaps","Insertion: Θ(N + Inversions)","Space: O(1) In-Place"]}),e.jsx(S,{currentIndex:1}),e.jsx(y,{emoji:"🃏",title:"Sorting Playing Cards in Your Hand vs Scanning the Whole Table",story:"When you sort playing cards in your hand (Insertion Sort), if they are already nearly in order, you barely move anything! When you use Selection Sort, even if the cards are ALREADY sorted, you nervously check every single remaining card just to be 100% sure nothing smaller is hiding — still doing N(N-1)/2 checks, though at least you only swap once per slot!",takeHome:"On sorted/nearly-sorted data, Insertion Sort & Optimized Bubble run in O(N). Selection Sort NEVER gets a best-case shortcut for comparisons, ONLY for minimal swaps!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Live Deterministic Execution Lab · Exact Counters"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Watch Exact Comparisons & Swaps on Sorted vs Reverse Data"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Array Size N:"}),[10,20,40,64].map(t=>e.jsxs("button",{onClick:()=>o(t),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${i===t?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",t]},t))]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[[{id:"sorted",label:"Already Sorted [1,2,3...]"},{id:"nearly",label:"Nearly Sorted (Few Inversions)"},{id:"random",label:"Pseudo-Random Mix"},{id:"reverse",label:"Reverse Sorted [N..1] (Worst)"}].map(t=>e.jsx("button",{onClick:()=>n(t.id),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${l===t.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:t.label},t.id)),e.jsxs("span",{className:"ml-auto text-slate-400 self-center",children:["N(N-1)/2 = ",e.jsx("strong",{className:"text-amber-300",children:d.theoreticalMax})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:d.results.map(t=>e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3",children:[e.jsx("div",{className:"text-sm font-bold text-white",children:t.name}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 font-mono text-center",children:[e.jsxs("div",{className:"rounded-lg bg-slate-900 p-3 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:"Comparisons"}),e.jsx("div",{className:"text-xl font-black text-cyan-300 mt-0.5",children:t.cmp})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900 p-3 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-500",children:t.label}),e.jsx("div",{className:"text-xl font-black text-amber-300 mt-0.5",children:t.writes})]})]}),e.jsx("div",{className:"text-xs font-mono text-emerald-300",children:t.complexityNote})]},t.name))})]}),e.jsx(w,{title:"Side-by-Side Complexity Breakdown",rows:m}),e.jsx(j,{currentIndex:1,questions:g[1],faqTitle:"Chapter 1 Questions: Bubble, Selection & Insertion Sort",demoCode:v,codeTitle:"C Lab: Counting Exact Comparisons & Swaps Across Elementary Sorts",noteText:I,noteTitle:"Chapter 1 Study Note: Elementary Sorts",topicName:"Bubble, Selection & Insertion Sort Time Complexity",noteCardTitle:"Sukanta Hui's Lab Insight: Why Insertion Sort Lives Inside Modern Compilers",mentorAdvice:`"Don't dismiss Insertion Sort just because it says O(N²) in the textbook! For N <= 16 or nearly sorted arrays where inversions k = O(N), Insertion Sort takes O(N) with zero function calls and zero allocations. That is literally why Python TimSort and C++ IntroSort call Insertion Sort at the bottom of their recursion!"`})]})}export{M as default};
