import{b as o,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{S as p,C as u,a as g,b as m,A as b,c as h,d as N}from"./sortComplexityShared-BXJTWwoO.js";import"./TeacherSukantaHui-B4pvtV7J.js";import"./vendor-icons-JkhsCBm6.js";import"./FAQTemplate-16IfroqC.js";import"./PlainTextPrint-C6NaUtnE.js";import"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const S=`#include <stdio.h>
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
}`,f=`CHAPTER 5: NON-COMPARISON LINEAR SORTS (COUNTING, RADIX & BUCKET)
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
`;function B(){const[a,r]=o.useState(1e4),[i,n]=o.useState(500),s=o.useMemo(()=>{const t=Math.round(a*Math.log2(a)),d=2*a+i,c=(i*4/(1024*1024)).toFixed(2),x=4*(a+256);return{mergeOps:t,countingOps:d,countingMemMB:c,radixOps:x}},[a,i]),l=p.filter(t=>["counting","radix","bucket"].includes(t.id));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans",children:[e.jsx(u,{chapterIndex:5,title:"Counting, Radix & Bucket Sort: Breaking the Ω(N log N) Barrier",subtitle:"Learn when O(N + k) and O(d(N + b)) beat O(N log N) in linear time — and when a massive value range k crashes Counting Sort.",badges:["Counting: Θ(N + k) Time & RAM","Radix (Base 256): Θ(4N) Linear","Bucket: Θ(N + k) Avg / O(N²) Worst","Stable: Yes"]}),e.jsx(g,{currentIndex:5}),e.jsx(m,{emoji:"📬",title:"Sorting Postcards Into Numbered P.O. Boxes Without Ever Comparing Two Cards",story:"Suppose 500 exam grades range strictly from 0 to 100. Instead of comparing students against each other, just line up 101 numbered boxes (0 to 100) and drop every grade directly into its box! Total work = 500 drops + 101 boxes = linear O(N + k)! What if the IDs go up to 1 Billion? You can't build 1 Billion boxes — so Radix Sort solves it in 4 tiny passes of 256 boxes, one byte-digit at a time!",takeHome:"Non-comparison sorts are ONLY faster than O(N log N) when key range k isn't gigantic (for Counting Sort) or values have fixed-width digits (for Radix Sort)."}),e.jsxs("section",{className:"max-w-6xl mx-auto mb-10 rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-cyan-400",children:"Counting Sort (N + k) vs Radix Sort vs Merge Sort (N log N)"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Watch What Happens When Key Range k Grows Much Larger Than N"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[1e3,1e4,1e5].map(t=>e.jsxs("button",{onClick:()=>r(t),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${a===t?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:["N = ",t.toLocaleString()]},t))})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Max Key Value (k):"}),[{val:100,label:"k = 100 (Scores)"},{val:1e4,label:"k = 10,000"},{val:5e6,label:"k = 5,000,000 (Sparse IDs!)"},{val:1e8,label:"k = 100,000,000 (32-bit sparse!)"}].map(t=>e.jsx("button",{onClick:()=>n(t.val),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${i===t.val?"bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:t.label},t.val))]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Counting Sort (N + k)"}),e.jsxs("div",{className:`text-xl font-black ${s.countingOps>s.mergeOps?"text-rose-400":"text-emerald-300"}`,children:[s.countingOps.toLocaleString()," ops"]}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["count[] RAM: ",s.countingMemMB," MB"," ",s.countingOps>s.mergeOps?"— TOO SPARSE!":"— Linear Winner!"]})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Radix Sort (4-pass base 256)"}),e.jsxs("div",{className:"text-xl font-black text-emerald-300",children:[s.radixOps.toLocaleString()," ops"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Immune to huge sparse k!"})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1",children:[e.jsx("div",{className:"text-[11px] uppercase text-slate-500",children:"Merge Sort (N log₂ N)"}),e.jsxs("div",{className:"text-xl font-black text-cyan-300",children:[s.mergeOps.toLocaleString()," ops"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Works on ANY comparable type"})]})]})]}),e.jsx(b,{title:"Counting vs Radix vs Bucket Sort Breakdown",rows:l}),e.jsx(h,{currentIndex:5,questions:N[5],faqTitle:"Chapter 5 Questions: Counting, Radix & Bucket Sort",demoCode:S,codeTitle:"C Lab: Stable Byte-Wise Base-256 Radix Sort (4 Linear Passes)",noteText:f,noteTitle:"Chapter 5 Study Note: Linear Non-Comparison Sorts",topicName:"Counting, Radix & Bucket Sort Complexity",noteCardTitle:"Sukanta Hui's Radix Rule: Stability Is Not Optional — It Is Required!",mentorAdvice:'"Students ask: why does Radix Sort crash when we replace stable Counting Sort with Quick Sort per digit? Because sorting by the tens digit destroys the order already established by the ones digit whenever tens digits match! Without a backward-looping stable pass, Radix Sort produces garbage."'})]})}export{B as default};
