import{b as c,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{S as p,C as m,a as N,b as g,A as u,c as f,d as b}from"./sortComplexityShared-BXJTWwoO.js";import"./TeacherSukantaHui-B4pvtV7J.js";import"./vendor-icons-JkhsCBm6.js";import"./FAQTemplate-16IfroqC.js";import"./PlainTextPrint-C6NaUtnE.js";import"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const S=`#include <stdio.h>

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
}`,v=`CHAPTER 4: HEAP SORT & TREE SORT COMPLEXITY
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
`;function B(){const[a,d]=c.useState(1024),o=c.useMemo(()=>{const t=Math.floor(Math.log2(a)),r=[];let i=0;for(let s=0;s<=t;s++){const l=Math.max(1,Math.floor(a/Math.pow(2,s+1))),n=l*s;i+=n,r.push({h:s,nodesAtH:l,maxShifts:s,workAtH:n})}const h=Math.round(a*Math.log2(a));return{height:t,levels:r,buildCost:i,extractCost:h}},[a]),x=p.filter(t=>["heap","tree"].includes(t.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(m,{chapterIndex:4,title:"Heap Sort & Tree Sort: O(N) Heap Build vs Θ(N log N) Extraction",subtitle:"Discover why building a Max-Heap bottom-up surprisingly costs O(N), why sorting still costs Θ(N log N), and why Heap Sort needs zero extra RAM.",badges:["Build Heap: O(N) (Not N log N!)","Best / Avg / Worst: Θ(N log N)","Auxiliary Space: O(1) In-Place","BST Tree Sort Worst: O(N²)"]}),e.jsx(N,{currentIndex:4}),e.jsx(g,{emoji:"🏔️",title:"Why Building the Pyramid Is Cheap (O(N)), While Emptying the Top Takes O(N log N)",story:"Think of a pyramid of managers. Half the employees are at the very bottom row (leaves) — they have NOBODY below them to check (0 steps!). Only 1 CEO sits at the very top who could ever travel all the way down. That's why building a heap bottom-up takes just O(N) steps! Next, pulling the biggest boss off the top 1,000 times forces each replacement to sink down the full pyramid — that's O(N log N).",takeHome:"Heap Sort is the ONLY standard comparison sort that gives BOTH guaranteed Θ(N log N) worst-case time AND O(1) auxiliary space!"}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Bottom-Up buildMaxHeap Exact Geometric Sum"}),e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["Level-by-Level Work Proof for N = ",a.toLocaleString()," Nodes"]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[64,256,1024,4096].map(t=>e.jsxs("button",{onClick:()=>d(t),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===t?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",t.toLocaleString()]},t))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Phase 1: buildMaxHeap()"}),e.jsxs("div",{className:"text-2xl font-black text-emerald-300 mt-1",children:["≤ ",o.buildCost.toLocaleString()," shifts"]}),e.jsxs("div",{className:"text-[11px] text-emerald-400 mt-1",children:["Ratio to N = ",(o.buildCost/a).toFixed(2),"× (always ≤ 1–2× → O(N)!)"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Phase 2: N Extractions"}),e.jsxs("div",{className:"text-2xl font-black text-amber-300 mt-1",children:["~",o.extractCost.toLocaleString()," shifts"]}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Dominates → Θ(N log N)"})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Auxiliary RAM Used"}),e.jsx("div",{className:"text-2xl font-black text-cyan-300 mt-1",children:"O(1)"}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"In-place iterative siftDown"})]})]}),e.jsx("div",{className:"max-h-56 overflow-y-auto space-y-1.5",children:o.levels.map(t=>e.jsxs("div",{className:"rounded-lg bg-slate-950 border border-slate-800 px-4 py-2 flex flex-wrap justify-between text-xs font-mono",children:[e.jsxs("span",{className:"text-cyan-300 font-bold",children:["Height ",t.h]}),e.jsxs("span",{className:"text-slate-300",children:["~",t.nodesAtH.toLocaleString()," nodes × ",t.maxShifts," max shifts"]}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:["= ",t.workAtH.toLocaleString()," shifts"]})]},t.h))})]}),e.jsx(u,{title:"Heap Sort vs Tree Sort Complexity",rows:x}),e.jsx(f,{currentIndex:4,questions:b[4],faqTitle:"Chapter 4 Questions: Heap Sort & Tree Sort",demoCode:S,codeTitle:"C Lab: Proving O(N) Build-Heap + O(N log N) Extraction With O(1) Space",noteText:v,noteTitle:"Chapter 4 Study Note: Heap & Tree Sort",topicName:"Heap Sort & Tree Sort Time Complexity",noteCardTitle:"Sukanta Hui's Hardware Note: Why Quick Sort Beats Heap Sort Despite Same Big-O",mentorAdvice:`"Both Quick Sort and Heap Sort run in Θ(N log N) average time, yet real CPU benchmarks favor Quick Sort 2–3× faster! Why? Quick Sort walks sequentially through contiguous memory (L1 cache paradise), while Heap Sort's 2*i+1 hops jump across distant cache lines."`})]})}export{B as default};
