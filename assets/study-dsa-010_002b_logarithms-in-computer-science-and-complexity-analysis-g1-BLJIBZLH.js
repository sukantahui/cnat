import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{T as N,F as x,P as f}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as b}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{L as u,b as y,a as m}from"./study-dsa-010_002b_logarithms-in-computer-science-and-complexity-analysis-shared-DdQ6ej-X.js";import{C as w}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const v=[{question:"What is the theoretical lower bound for any comparison-based sorting algorithm in the worst case?",options:["Omega(N)","Omega(N log N)","Omega(N^2)","Omega(log N)"],correctAnswer:1,explanation:"Any comparison-based sort forms a binary decision tree with N! leaves. The tree height must be at least log_2(N!) = Omega(N log N)."},{question:"Why can non-comparison sorting algorithms like Counting Sort and Radix Sort achieve O(N) linear time?",options:["Because they violate the laws of mathematics","Because they do NOT use pairwise comparisons to order elements; instead, they use direct array indexing on bounded integer keys","Because they only work on arrays of size 2","Because they run on GPU quantum accelerators"],correctAnswer:1,explanation:"The Omega(N log N) lower bound only applies to comparison-based models. Non-comparison sorts use element values directly as array memory indices."},{question:"Which of the following correctly orders the asymptotic growth rates from slowest to fastest?",options:["O(N) < O(log N) < O(N^2) < O(1)","O(1) < O(log* N) < O(log log N) < O(log N) < O(sqrt(N)) < O(N) < O(N log N) < O(N^2)","O(N!) < O(2^N) < O(N^2) < O(N)","O(sqrt(N)) < O(log N) < O(1)"],correctAnswer:1,explanation:"O(1) is constant, O(log* N) is iterated log, O(log log N) is double log, O(log N) is log, O(sqrt(N)) is sub-linear, O(N) is linear, O(N log N) is linearithmic, and O(N^2) is quadratic."},{question:"How does Stirling's Approximation establish that log_2(N!) = Theta(N log N)?",options:["By calculating ln(N!) ≈ N ln N - N + O(ln N), proving the leading term is N log N","By multiplying N by itself N times","By assuming all elements in the array are equal to 0","By converting the factorial into a linear summation of 1s"],correctAnswer:0,explanation:"Stirling's approximation shows ln(N!) = N ln(N) - N + O(ln N). Converting to base 2 yields log_2(N!) = Theta(N log_2 N), setting the binary decision tree height bound."},{question:"How many leaves must a decision tree contain to correctly sort an array of N distinct elements?",options:["N leaves","2^N leaves","N! leaves (one for each possible input permutation)","N^2 leaves"],correctAnswer:2,explanation:"There are N! possible initial permutations of N items. To produce the correct sorted output for every permutation, the decision tree must have at least N! leaves."},{question:"If a binary decision tree has L leaves, what is the minimum tree height h?",options:["h >= ceil(log_2 L)","h = L / 2","h = sqrt(L)","h = 2^L"],correctAnswer:0,explanation:"A binary tree of height h has at most 2^h leaves. Therefore, 2^h >= L => h >= ceil(log_2 L)."},{question:"What is the minimum number of comparisons needed in the worst case to sort N = 3 elements?",options:["2 comparisons","3 comparisons (ceil(log_2(3!)) = ceil(log_2(6)) = 3)","6 comparisons","1 comparison"],correctAnswer:1,explanation:"3! = 6 permutations. ceil(log_2(6)) = 3. At least 3 comparisons are mathematically required."},{question:"What is the minimum number of comparisons needed in the worst case to sort N = 4 elements?",options:["4 comparisons","5 comparisons (ceil(log_2(4!)) = ceil(log_2(24)) = 5)","6 comparisons","24 comparisons"],correctAnswer:1,explanation:"4! = 24 permutations. Since 2^4 = 16 < 24 <= 32 = 2^5, ceil(log_2(24)) = 5 comparisons."},{question:"What is the minimum number of comparisons needed in the worst case to sort N = 5 elements?",options:["5 comparisons","7 comparisons (ceil(log_2(5!)) = ceil(log_2(120)) = 7)","10 comparisons","120 comparisons"],correctAnswer:1,explanation:"5! = 120 permutations. Since 2^6 = 64 < 120 <= 128 = 2^7, ceil(log_2(120)) = 7 comparisons."},{question:"Why is MergeSort considered an asymptotically optimal comparison sorting algorithm?",options:["Because its worst-case runtime is O(N log N), matching the theoretical lower bound Omega(N log N)","Because it sorts without comparisons","Because it runs in O(N) time on all inputs","Because it uses 0 auxiliary memory"],correctAnswer:0,explanation:"MergeSort achieves worst-case O(N log N) time complexity, which matches the theoretical lower bound Omega(N log N) derived from decision trees."},{question:"Why is HeapSort considered an asymptotically optimal in-place comparison sort?",options:["Because HeapSort runs in O(N log N) time in the worst case and requires only O(1) auxiliary space","Because HeapSort requires an extra array of size N","Because HeapSort is linear time","Because HeapSort never swaps elements"],correctAnswer:0,explanation:"HeapSort achieves O(N log N) worst-case time complexity while operating in-place with O(1) extra space."},{question:"What is the worst-case time complexity of QuickSort with standard deterministic pivot selection?",options:["O(N log N)","O(N^2) (e.g. on already sorted arrays with first/last element pivot)","O(log N)","O(N)"],correctAnswer:1,explanation:"If the pivot splits the array into 0 and N-1 elements at every step, recurrence is T(N) = T(N-1) + O(N) = O(N^2)."},{question:"How does Randomized QuickSort avoid the O(N^2) worst-case in practice?",options:["By picking a random pivot, ensuring a balanced split with high probability, achieving O(N log N) expected time","By converting into MergeSort","By eliminating comparisons","By limiting array size to 10"],correctAnswer:0,explanation:"Choosing a random pivot eliminates adversarial worst-case inputs and guarantees O(N log N) expected time regardless of input ordering."},{question:"In information theory, how much information (in bits) is obtained from a single comparison A[i] < A[j]?",options:["At most 1 bit of information (since answer is binary TRUE or FALSE)","N bits of information","log_2(N) bits","0 bits"],correctAnswer:0,explanation:"A binary comparison has only 2 outcomes (true or false), providing at most 1 bit of information (Shannon entropy). To resolve 1 of N! states requires log_2(N!) bits."},{question:"Why can Counting Sort sort N integers in O(N + K) time where K is the maximum element value?",options:["Because it counts key occurrences in a frequency array and reconstructs sorted output without pairwise comparisons","Because it uses binary trees","Because it skips negative numbers","Because K is always equal to 1"],correctAnswer:0,explanation:"Counting Sort uses integer keys directly as array indices to count frequencies in O(N + K) time, bypassing pairwise comparisons."},{question:"When is Counting Sort inefficient compared to MergeSort/QuickSort?",options:["When the range of keys K is substantially larger than N (e.g. K = N^3 or 32-bit arbitrary integers)","When N is large","When array is already sorted","When elements are floating point"],correctAnswer:0,explanation:"If K = N^3 (e.g. sorting 1,000 numbers with values up to 1 Billion), Counting Sort requires O(N^3) memory and time, making O(N log N) comparison sorts vastly superior."},{question:"What is the time complexity of Radix Sort on N d-digit numbers in base b?",options:["O(d * (N + b))","O(N^d)","O(d * log N)","O(N log N)"],correctAnswer:0,explanation:"Radix Sort applies a stable digit-sort (like Counting Sort) across all d digits, taking O(d * (N + b)) time."},{question:"If we have N numbers in the range [0, N^2 - 1], how can Radix Sort sort them in O(N) linear time?",options:["By representing the numbers in base N, so each number has d = 2 digits, taking 2 * (N + N) = O(N) time","By running binary search","By squaring the array","It is impossible"],correctAnswer:0,explanation:"In base N, any number up to N^2 - 1 has at most 2 digits (d = 2). Radix Sort takes 2 * (N + N) = 4N = O(N) time!"},{question:"What is an adversary argument in algorithmic complexity lower bounds?",options:["A malicious player that dynamically constructs input data during algorithm execution to force the maximum number of comparisons","A compiler that flags errors","A hardware fault simulator","An automated unit test"],correctAnswer:0,explanation:"An adversary provides answers to comparison queries in a way that maximizes the remaining candidate permutations, establishing rigorous lower bounds."},{question:"What is the lower bound for finding the MINIMUM element in an unsorted array of N elements?",options:["Omega(log N)","Omega(N - 1) = Omega(N) comparisons","Omega(N log N)","Omega(1)"],correctAnswer:1,explanation:"Every element except the minimum must lose at least 1 comparison. Therefore, at least N - 1 comparisons are strictly necessary."},{question:"What is the minimum number of comparisons needed to find BOTH the minimum and maximum simultaneously in an array of N elements?",options:["2N - 2 comparisons","ceil(3N / 2) - 2 comparisons","N log N comparisons","N comparisons"],correctAnswer:1,explanation:"By comparing elements in pairs (1 comparison per pair) and then comparing winners with max and losers with min (2 comparisons per pair), total is 3N/2 - 2."},{question:"What is the lower bound for finding the SECOND LARGEST element in an array of N elements using the Tournament Method?",options:["N + ceil(log_2 N) - 2 comparisons","2N comparisons","N log N comparisons","log_2(N) comparisons"],correctAnswer:0,explanation:"The tournament tree finds the maximum in N - 1 comparisons. The second largest must have lost directly to the maximum, requiring log_2(N) - 1 further comparisons."},{question:"Which comparison sort has the minimum number of comparisons among all sorting algorithms (though high bookkeeping overhead)?",options:["Ford-Johnson Merge-Insertion Sort","Bubble Sort","Selection Sort","BogoSort"],correctAnswer:0,explanation:"The Ford-Johnson algorithm (merge-insertion sort) minimizes the total comparison count very close to the theoretical ceil(log_2(N!)) bound."},{question:"Can any comparison-based sorting algorithm sort an already-sorted array in O(N) time?",options:["Yes, algorithms like Insertion Sort, Bubble Sort, and TimSort verify sortedness with N - 1 comparisons in O(N) best-case time","No, all comparison sorts must take Omega(N log N) on every input","Only on quantum computers","Only if N is power of 2"],correctAnswer:0,explanation:"The Omega(N log N) bound is a WORST-CASE lower bound. On specific pre-sorted inputs, algorithms can check sortedness in O(N) best-case time."},{question:"What is TimSort's time complexity across best, average, and worst cases?",options:["Best: O(N), Average: O(N log N), Worst: O(N log N)","Best: O(1), Average: O(N^2), Worst: O(N^2)","Best: O(N log N), Average: O(N^2), Worst: O(N^2)","Best: O(log N), Average: O(N), Worst: O(N log N)"],correctAnswer:0,explanation:"TimSort (used in Python and Java `Arrays.sort()`) identifies existing sorted runs in O(N) time and merges them in O(N log N) worst-case time."},{question:"Which of the following sorting algorithms is UNSTABLE?",options:["MergeSort","QuickSort / HeapSort","Insertion Sort","Counting Sort"],correctAnswer:1,explanation:"Standard QuickSort and HeapSort perform long-distance swaps that can invert the relative order of duplicate elements, making them unstable."},{question:"If an algorithm runs in O(N^2) and another in O(N log N), at what value of N does O(N log N) consistently outperform O(N^2) in practice?",options:["For almost all N >= 30 to 50","Only for N > 10^12","Never","Only for N = 1"],correctAnswer:0,explanation:"While simple O(N^2) algorithms like insertion sort have very low constant factors for tiny N (< 20), O(N log N) algorithms dominate for N >= 30."},{question:"What is the Stirling approximation formula for N!?",options:["N! ≈ sqrt(2 * pi * N) * (N / e)^N","N! ≈ N^N","N! ≈ 2^N","N! ≈ e^N"],correctAnswer:0,explanation:"Stirling's formula is N! ≈ sqrt(2 * pi * N) * (N / e)^N, which provides the asymptotic proof that log(N!) = Theta(N log N)."},{question:"What is the lower bound for searching an element in an UNSORTED array of N elements?",options:["Omega(N)","Omega(log N)","Omega(1)","Omega(N log N)"],correctAnswer:0,explanation:"In an unsorted array, an adversary could place the target in the very last checked slot, requiring Omega(N) comparisons."},{question:"What is the fundamental conclusion of the Decision Tree Lower Bound Theorem?",options:["Comparison-based sorting has a mathematical barrier of Omega(N log N); to achieve linear time, one must exploit the internal structure of keys using non-comparison techniques","All algorithms should be written in Python","Computers can sort in O(1) time with enough RAM","MergeSort is slow"],correctAnswer:0,explanation:"The Omega(N log N) bound proves that pairwise comparisons cannot beat N log N. Breaking this limit requires non-comparison models like Radix or Counting Sort."}],O=`================================================================================
CODER & ACCOTAX - BARRACKPORE COMPUTER SCIENCE & DSA LAB
MODULE: LOGARITHMS IN COMPUTER SCIENCE & DATA STRUCTURES
TOPIC 5: THE ASYMPTOTIC SCALE & DECISION TREE SORTING LOWER BOUND Omega(N log N)
================================================================================

1. THE COMPLETE ASYMPTOTIC GROWTH HIERARCHY
--------------------------------------------------------------------------------
From fastest to slowest growing function:

  O(1) < O(log* N) < O(log log N) < O(log N) < O(sqrt(N)) < O(N) < O(N log N) < O(N^2) < O(2^N) < O(N!)

2. PROOF OF THE COMPARISON SORT LOWER BOUND: Omega(N log N)
--------------------------------------------------------------------------------
Can we sort an array of N items in O(N) time using comparisons? NO!

The Decision Tree Model:
  1) Any comparison algorithm (QuickSort, MergeSort, HeapSort) compares two elements (A[i] < A[j])
     and branches in 2 directions (TRUE or FALSE).
  2) This forms a binary decision tree.
  3) For an input array of N distinct elements, there are N! possible permutations (orderings).
  4) To correctly sort all inputs, the decision tree must contain at least N! leaves.
  5) A binary tree of height 'h' has at most 2^h leaves:
       2^h >= N!
       h >= log_2(N!)

Applying Stirling's Approximation:
  ln(N!) = N * ln(N) - N + O(ln N)
  log_2(N!) = Theta(N * log_2 N)

Therefore:
  Height h >= Omega(N log N).
  Every comparison-based sorting algorithm must execute at least Omega(N log N) comparisons in the worst case!

================================================================================
AUTHORED BY: SUKANTA HUI · CODER & ACCOTAX BARRACKPORE
================================================================================
`,d=`/*
 * File: SortingLowerBoundDemo.c
 * Purpose: Proves the theoretical lower bound Omega(N log N) for comparison sorts
 *          using Decision Tree height h >= log2(N!) and Stirling's Approximation.
 * Mentor: Sukanta Hui (Coder & AccoTax)
 */

#include <stdio.h>
#include <math.h>

// Calculates log2(N!) = sum_{i=1}^N log2(i)
double compute_log2_factorial(int n) {
    double sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += log2((double)i);
    }
    return sum;
}

int main() {
    printf("===================================================================\\n");
    printf("  CODER & ACCOTAX - COMPARISON SORTING LOWER BOUND: Omega(N log N) \\n");
    printf("===================================================================\\n\\n");

    printf("%-10s | %-16s | %-16s | %-16s\\n", "Size N", "Leaves (N!)", "Exact log2(N!)", "N * log2(N)");
    printf("-------------------------------------------------------------------\\n");

    int test_sizes[] = {2, 4, 8, 16, 32, 64, 100};
    int count = sizeof(test_sizes) / sizeof(test_sizes[0]);

    for (int i = 0; i < count; i++) {
        int n = test_sizes[i];
        double exact_log2_nfact = compute_log2_factorial(n);
        double n_log2_n = (double)n * log2((double)n);

        printf("%-10d | %-16s | %-16.2f | %-16.2f\\n",
               n, n <= 10 ? "exact" : "astronomical", exact_log2_nfact, n_log2_n);
    }

    printf("\\nProof Conclusion: Any comparison-based sorting tree must have height\\n");
    printf("h >= ceil(log2(N!)) = Theta(N log N). No comparison sort can ever beat O(N log N)!\\n");
    return 0;
}
`;function _(){const s=a.useRef([]),[i,c]=a.useState(8);let l=0;for(let t=1;t<=i;t++)l+=Math.log2(t);const p=i*Math.log2(i);a.useEffect(()=>{const t=new IntersectionObserver(o=>{o.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(o=>{o&&t.observe(o)}),()=>t.disconnect()},[]);const n=t=>{t&&!s.current.includes(t)&&s.current.push(t)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 10 · Module 3 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"The Asymptotic Scale & Sorting Lower Bound: Ω(N log N)"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Proving the mathematical impossibility of comparison sorting below ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Ω(N log N)"})," via Decision Trees and Stirling's Approximation of ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"log₂(N!)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Proof: Decision Tree Leaves ≥ N!"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Bound: Ω(N log N)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx(u,{currentIndex:5}),e.jsx(y,{emoji:"🗂️",title:"Sorting Exam Papers in Rounds: Why O(N log N) Happens",everydayStory:"Why does searching 1 name take O(log N) while sorting ALL N names takes O(N log N)? When you search ONE name in a sorted list, you throw half away at every step, so almost nobody gets checked. But when you SORT 1,024 unsorted exam papers (MergeSort), you split the stack in half over 10 rounds (log₂ 1024 = 10 rounds), and in EACH round you still have to glance at all 1,024 papers to merge them cleanly. Work = N papers × log N rounds!",comparison:[{label:"Searching 1 Item: O(log N)",detail:"1,024 papers → ~10 steps total (discard half every step)."},{label:"Sorting All N Items: O(N log N)",detail:"1,024 papers × 10 halving rounds ≈ 10,240 quick comparisons (instead of 1,048,576 in O(N²)!)."}],takeaway:"Think of O(N log N) as 'N items passing through log N halving/merging rounds'. For 1 Million items, 20 rounds is dramatically faster than 1,000,000 rounds!"}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/30 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🌲"}),e.jsx("span",{children:"Decision Tree Permutations vs log₂(N!) Studio"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Array Size (N):"}),[4,8,16,32,64,100].map(t=>e.jsxs("button",{onClick:()=>c(t),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${i===t?"bg-cyan-950 border-cyan-500 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"}`,children:["N=",t]},t))]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"Permutations (Leaves)"}),e.jsxs("div",{className:"text-xl font-bold text-cyan-300 mt-1",children:[i,"! permutations"]}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"All possible orderings"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"Min Tree Height ⌈log₂(N!)⌉"}),e.jsxs("div",{className:"text-xl font-bold text-amber-300 mt-1",children:[Math.ceil(l)," comparisons"]}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"Exact decision tree depth"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"N × log₂(N) Metric"}),e.jsxs("div",{className:"text-xl font-bold text-emerald-300 mt-1",children:[p.toFixed(1)," operations"]}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"Asymptotically Θ(N log N)"})]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5",children:[e.jsx("span",{children:"💻"}),e.jsx("span",{children:"C Program: Decision Tree & Stirling's Approximation"})]}),e.jsx(b,{code:d,initialCode:d})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(N,{topicName:"The Asymptotic Scale & Sorting Lower Bound",noteTitle:"Sukanta Hui's Mentor Guide: Why MergeSort & HeapSort Cannot Be Beaten",mentorAdvice:'"Whenever a student tells me they invented an O(N) comparison sort, I show them the Decision Tree proof: To distinguish between N! possible permutations with binary true/false comparisons, the tree MUST have at least N! leaves. A binary tree with N! leaves has height log2(N!) = Theta(N log N). MergeSort and HeapSort achieve O(N log N), making them mathematically optimal. You can only beat N log N by abandoning comparisons altogether (e.g. Radix Sort or Counting Sort)!"'})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(x,{questions:v})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(f,{content:O,title:"Topic 5: Sorting Lower Bound Study Note"})}),e.jsx(m,{currentIndex:5})]})]})}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),S=[{question:"How does the GCC/Clang built-in function `__builtin_clz(n)` calculate floor(log_2 n) in O(1) time?",options:["By running a 32-step while loop in software","By utilizing dedicated single-cycle CPU assembly instructions (such as x86 BSR/LZCNT or ARM CLZ) to count leading zeros in hardware","By looking up values in a hardcoded 4GB hash table","By converting the integer into an ASCII string"],correctAnswer:1,explanation:"`__builtin_clz` maps directly to single-cycle CPU instructions (x86 BSR/LZCNT, ARM CLZ), computing 31 - CLZ(n) = floor(log_2 n) in O(1) hardware time."},{question:"In Range Minimum Query (RMQ) Sparse Tables, why is O(1) query time possible?",options:["Because queries are done on unsorted arrays linearly","Because any interval length (R - L + 1) can be covered by two overlapping power-of-two blocks of length 2^k where k = floor(log_2(len))","Because RMQ tables only work on sorted arrays","Because Sparse Tables recalculate minimums dynamically"],correctAnswer:1,explanation:"Using k = floor(log_2(R - L + 1)), any range [L, R] is the union of [L, L + 2^k - 1] and [R - 2^k + 1, R], enabling O(1) lookup with idempotent operations."},{question:"In tree algorithms, how does Binary Lifting calculate the Lowest Common Ancestor (LCA) in O(log N) query time?",options:["By jumping along precomputed 2^k ancestor pointers (up[node][k]) instead of stepping 1 parent at a time","By flattening the tree into a linked list and running linear search","By running Dijkstra's algorithm on each query","By hashing the leaf nodes"],correctAnswer:0,explanation:"Binary Lifting stores ancestors at powers of two (2^0, 2^1, 2^2, ... 2^k). Any depth difference can be decomposed into binary bits, allowing jumping to the LCA in O(log N) steps."},{question:"Why should competitive programmers avoid calling `log2()` from `<math.h>` inside tight 10^7-iteration loops in C/C++?",options:["Because `log2()` is deprecated in C11","Because `<math.h>` `log2()` involves floating-point conversions and transcendental software approximations, whereas `31 - __builtin_clz(n)` executes in 1 single CPU cycle","Because `log2()` causes memory leaks","Because `<math.h>` only supports base 10"],correctAnswer:1,explanation:"Floating point math library functions incur heavy instruction cycles compared to single-cycle integer bit scan instructions (`__builtin_clz`)."},{question:"What is the return value of `__builtin_clz(1)` on a 32-bit architecture?",options:["0","1","31 (since the single '1' bit is at bit position 0, preceded by 31 leading zeros)","32"],correctAnswer:2,explanation:"The 32-bit representation of 1 is 00000000 00000000 00000000 00000001 (31 zeros followed by 1). Thus `__builtin_clz(1)` returns 31."},{question:"What is the return value of `31 - __builtin_clz(1024)` on a 32-bit system?",options:["9","10 (since 1024 = 2^10, so log_2(1024) = 10)","11","1024"],correctAnswer:1,explanation:"1024 is 2^10. Its leading zeros count is 31 - 10 = 21. `31 - 21` produces exactly 10."},{question:"What is the behavior of `__builtin_clz(0)` in standard GCC/Clang C without hardware support?",options:["Returns 0","Returns 32","Undefined behavior (UB)","Returns -1"],correctAnswer:2,explanation:"Calling `__builtin_clz(0)` is undefined behavior in GCC/Clang because the underlying x86 `BSR` instruction does not define the destination register when the source is 0. Always check `if (n == 0)` first!"},{question:"For a 64-bit unsigned integer `unsigned long long n`, what is the correct GCC intrinsic to compute floor(log_2 n)?",options:["31 - __builtin_clz(n)","63 - __builtin_clzll(n)","__builtin_popcount(n)","__builtin_ctz(n)"],correctAnswer:1,explanation:"`__builtin_clzll` operates on 64-bit integers (`unsigned long long`). The exact log2 is `63 - __builtin_clzll(n)`."},{question:"What does the GCC built-in function `__builtin_ctz(n)` count?",options:["Count Leading Zeros","Count Trailing Zeros (number of consecutive zero bits after the least significant set bit)","Count Total Set Bits","Count CPU clock cycles"],correctAnswer:1,explanation:"`__builtin_ctz` counts trailing zeros, which equals the 0-indexed position of the lowest set bit (e.g. `__builtin_ctz(12)` = 2 since 12 = 1100_2)."},{question:"What does the GCC intrinsic `__builtin_popcount(n)` calculate?",options:["Pop operations on a stack","The Hamming weight (number of set 1-bits in the binary representation of n)","The logarithm of n","The power of 2"],correctAnswer:1,explanation:"`__builtin_popcount` (Population Count) counts the number of 1-bits in n using single-cycle CPU instructions (`POPCNT`)."},{question:"In Sparse Table precomputation for an array of size N, what is the recurrence relation to fill the DP table `st[i][j]` (where `st[i][j]` covers range `[i, i + 2^j - 1]`)?",options:["st[i][j] = st[i][j-1] + st[i+1][j-1]","st[i][j] = min(st[i][j-1], st[i + (1 << (j-1))][j-1])","st[i][j] = st[i/2][j]","st[i][j] = min(st[i][j], st[i][j+1])"],correctAnswer:1,explanation:"A block of length 2^j is split into two halves of length 2^(j-1): from `i` to `i + 2^(j-1) - 1` and from `i + 2^(j-1)` to `i + 2^j - 1`."},{question:"What is the preprocessing time and space complexity to build a Sparse Table for an array of size N?",options:["O(N) time and O(N) space","O(N log N) time and O(N log N) space","O(N^2) time and O(N) space","O(log N) time and O(1) space"],correctAnswer:1,explanation:"The table dimensions are N * (floor(log_2 N) + 1). Each entry is computed in O(1), giving O(N log N) total time and space."},{question:"Which of the following range query operations CANNOT be answered in O(1) time using a standard Sparse Table?",options:["Range Minimum Query (RMQ)","Range Maximum Query","Range Greatest Common Divisor (GCD)","Range Sum Query (without Prefix Sums, with overlapping intervals)"],correctAnswer:3,explanation:"O(1) Sparse Table queries require idempotent operations where f(x, x) = x (like min, max, gcd, bitwise OR/AND). Range Sum is not idempotent (f(x, x) = 2x), so overlapping intervals double-count elements."},{question:"How can Range Sum Queries be answered in O(1) time instead of using a Sparse Table?",options:["Using a 1D Prefix Sum array where Sum(L, R) = prefix[R] - prefix[L - 1]","Using Bubble Sort","Using Dijkstra's algorithm","Using an AVL tree"],correctAnswer:0,explanation:"Prefix sum arrays compute exact non-overlapping interval sums in O(1) time with O(N) preprocessing."},{question:"In C/C++, how do you compute the smallest power of 2 greater than or equal to an integer N in O(1) time?",options:["1 << (32 - __builtin_clz(N - 1))","N * 2","pow(2, N)","N + log(N)"],correctAnswer:0,explanation:"For N > 1, `32 - __builtin_clz(N - 1)` computes ceil(log_2 N), and left-shifting 1 by this exponent gives the exact next power of 2."},{question:"In Binary Lifting for LCA, how is the ancestor table `up[v][k]` defined?",options:["The (2^k)-th ancestor of vertex v","The k-th child of v","The depth of v + k","The weight of edge (v, k)"],correctAnswer:0,explanation:"`up[v][k]` stores the ancestor of node v at a distance of 2^k upwards toward the tree root."},{question:"What is the recurrence relation to build the Binary Lifting table `up[v][k]`?",options:["up[v][k] = up[up[v][k-1]][k-1]","up[v][k] = up[v][k-1] + up[v][k-1]","up[v][k] = up[v-1][k]","up[v][k] = parent[v]"],correctAnswer:0,explanation:"To jump 2^k steps upwards, jump 2^(k-1) steps to `mid = up[v][k-1]`, and then jump another 2^(k-1) steps from `mid`: `up[mid][k-1]`."},{question:"What is the time complexity to query the LCA of any two nodes u and v using Binary Lifting after O(N log N) precomputation?",options:["O(1)","O(log N)","O(N)","O(sqrt(N))"],correctAnswer:1,explanation:"LCA queries first equalize depths in O(log N) jumps, then jump upwards in tandem in O(log N) steps, taking O(log N) total time."},{question:"How does the Farach-Colton & Bender algorithm achieve O(1) LCA queries on trees?",options:["By reducing tree LCA to Euler Tour array RMQ and solving ±1 RMQ with the Method of Four Russians in O(N) precomputation and O(1) query","By storing all pairs in an N*N matrix","By running BFS on every query","By balancing the tree with AVL rotations"],correctAnswer:0,explanation:"Euler tour reduces tree LCA to RMQ on an array where adjacent elements differ by ±1. Sub-blocking with table lookups achieves O(N) build and O(1) query."},{question:"What is the bitwise formula in C to isolate the lowest set 1-bit of an integer x?",options:["x & (-x)","x | (-x)","x ^ (-x)","~x + 1"],correctAnswer:0,explanation:"In two's complement, `-x = ~x + 1`. The bitwise AND `x & (-x)` zeros out all bits except the least significant 1-bit."},{question:"What is the bitwise trick in C to clear the lowest set 1-bit of an integer x?",options:["x & (x - 1) [Brian Kernighan's Algorithm]","x | (x - 1)","x ^ (x - 1)","x << 1"],correctAnswer:0,explanation:"`x & (x - 1)` clears the lowest set bit. Repeating this counts set bits in exactly O(number of 1-bits) iterations."},{question:"What is the bitwise formula in C to check if an integer N is a power of 2 (N > 0)?",options:["(N & (N - 1)) == 0","(N | (N - 1)) == 0","(N ^ (N - 1)) == 0","N % 2 == 0"],correctAnswer:0,explanation:"A power of 2 has exactly one 1-bit (e.g. 8 = 1000_2). Subtracting 1 gives 0111_2. `8 & 7 == 0`."},{question:"How can you iterate through all submasks of a bitmask `mask` of size N in O(3^N) total time?",options:["for (int sub = mask; sub > 0; sub = (sub - 1) & mask)","for (int sub = 0; sub < mask; sub++)","for (int sub = mask; sub > 0; sub--)","for (int sub = 1; sub <= N; sub *= 2)"],correctAnswer:0,explanation:"The elegant idiom `sub = (sub - 1) & mask` visits every submask in descending order. Summing over all masks yields sum_{k=0}^N C(N, k) 2^k = 3^N."},{question:"What is the De Bruijn sequence method used for in integer logarithms?",options:["A software trick that multiplies by a 32-bit De Bruijn constant and uses a 32-element lookup table to find log2 in O(1) without hardware clz instructions","A method to generate random numbers","A fast string searching algorithm","A sorting algorithm for floats"],correctAnswer:0,explanation:"De Bruijn multiplication maps each unique power of 2 to a unique 5-bit index in a 32-entry lookup table in O(1) integer arithmetic."},{question:"In dynamic memory allocators (like `malloc` in glibc), how are free list bins organized to find matching block sizes in O(1) to O(log N) time?",options:["Segregated free lists indexed by power-of-two size classes (2^k bins)","Linear unsorted linked lists","Array scans from index 0","Random memory selection"],correctAnswer:0,explanation:"Segregated free lists use size classes partitioned by powers of 2. Calculating the bin index uses `31 - __builtin_clz(size)` in O(1) time."},{question:"Why is an iterative bitwise Binary Search faster than recursive Binary Search in C benchmarks?",options:["It eliminates function call stack frame allocation, prevents register spilling, and allows the compiler to unroll loops","It has a lower Big-O complexity","It uses base 10","It runs on the GPU"],correctAnswer:0,explanation:"Iterative binary search executes inside a flat loop, enabling registers to be reused without stack frame push/pop overhead."},{question:"What is the memory size of a Sparse Table for N = 1,000,000 32-bit integers?",options:["approx 4 MB","approx 80 MB (1,000,000 * 20 levels * 4 bytes ≈ 80 MB)","approx 1 GB","approx 4 KB"],correctAnswer:1,explanation:"N = 10^6, levels = 20. Total integers = 20 * 10^6 = 20,000,000. At 4 bytes per integer, memory is 80 MB."},{question:"When should you prefer a Segment Tree over a Sparse Table?",options:["When the array undergoes dynamic point updates or range updates (since Segment Trees update in O(log N), whereas Sparse Tables require O(N log N) complete rebuild)","When you only need static queries","When memory is unlimited","When N < 10"],correctAnswer:0,explanation:"Sparse tables are strictly static (updates take O(N log N)). Segment trees handle dynamic point updates and range updates (with lazy propagation) in O(log N)."},{question:"What is the bitwise representation of -1 in two's complement 32-bit signed integer?",options:["0x00000001","0xFFFFFFFF (all 32 bits set to 1)","0x80000000","0x00000000"],correctAnswer:1,explanation:"In two's complement arithmetic, -1 is represented by all bits set to 1 (0xFFFFFFFF)."},{question:"What is the ultimate mastery takeaway of Logarithms in Computer Science and Systems Programming?",options:["Logarithms are only useful for passing math exams","Logarithms are the foundational bridge connecting binary hardware architecture (registers, bit-manipulation) to scalable data structures (trees, divide-and-conquer, RMQ, DSU), enabling handling massive planetary-scale data in milliseconds","Linear algorithms should always be preferred over logarithmic algorithms","Logarithms cannot be implemented in C"],correctAnswer:1,explanation:"Logarithms provide the fundamental mathematical machinery that enables software algorithms to conquer exponential data growth at the physical speed limits of silicon hardware."}],C=`================================================================================
CODER & ACCOTAX - BARRACKPORE COMPUTER SCIENCE & DSA LAB
MODULE: LOGARITHMS IN COMPUTER SCIENCE & DATA STRUCTURES
TOPIC 6: PRACTICAL CODING LAB & HARDWARE BENCHMARKING PROJECTS
================================================================================

1. HARDWARE BIT-SCAN INSTRUCTION: __builtin_clz(N)
--------------------------------------------------------------------------------
Modern CPUs (Intel x86, AMD, ARM) have dedicated hardware instructions to find
the most significant bit in a single clock cycle:
  - x86: BSR (Bit Scan Reverse) / LZCNT (Leading Zero Count)
  - ARM: CLZ (Count Leading Zeros)

In GCC / Clang C:
  int fast_log2 = 31 - __builtin_clz(n);

This computes floor(log_2(n)) in O(1) time without any floating point division
or loop iterations!

2. PRACTICAL DSA APPLICATIONS
--------------------------------------------------------------------------------
Project 1: Range Minimum Query (RMQ) Sparse Table
  Uses fast_log2(R - L + 1) to query precomputed power-of-two intervals in O(1) time.

Project 2: Binary Lifting on Trees (LCA - Lowest Common Ancestor)
  Jumps along 2^k ancestor pointers to find LCA in O(log N) query time.

Project 3: Dynamic Array Vector Doubling
  Calculates next power-of-two buffer capacity in O(1) using hardware log2.

================================================================================
AUTHORED BY: SUKANTA HUI · CODER & ACCOTAX BARRACKPORE
================================================================================
`,g=`/*
 * File: LogarithmBenchmarkLab.c
 * Purpose: Complete C benchmarking suite measuring CPU hardware bit scan (__builtin_clz),
 *          bit-shift halving, and standard math library log2() operations.
 * Course: Data Structures & Algorithms (Master Edition)
 * Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore Lab)
 */

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <math.h>

// Method 1: Hardware Bit-Scan (1 CPU clock cycle using GCC instruction)
int fast_log2_hardware(unsigned int n) {
    if (n == 0) return 0;
    return 31 - __builtin_clz(n);
}

// Method 2: Iterative Bit-Shift Halving
int bitshift_log2(unsigned int n) {
    int log = 0;
    while (n > 1) {
        n >>= 1;
        log++;
    }
    return log;
}

// Method 3: Standard Math Library
int standard_math_log2(unsigned int n) {
    return (int)floor(log2((double)n));
}

int main() {
    printf("===================================================================\\n");
    printf("  CODER & ACCOTAX BARRACKPORE - LOGARITHMIC HARDWARE BENCHMARK LAB \\n");
    printf("===================================================================\\n\\n");

    unsigned int test_samples[] = {1, 2, 7, 8, 15, 16, 255, 256, 1023, 1024, 65535, 1000000, 1073741824};
    int total = sizeof(test_samples) / sizeof(test_samples[0]);

    printf("%-12s | %-15s | %-15s | %-15s | %-8s\\n",
           "Input N", "Hardware clz()", "Bit-Shift >> 1", "math.h log2()", "Status");
    printf("----------------------------------------------------------------------------------\\n");

    for (int i = 0; i < total; i++) {
        unsigned int n = test_samples[i];
        int h_log = fast_log2_hardware(n);
        int s_log = bitshift_log2(n);
        int m_log = standard_math_log2(n);

        printf("%-12u | %-15d | %-15d | %-15d | %-8s\\n",
               n, h_log, s_log, m_log, (h_log == s_log && s_log == m_log) ? "MATCH" : "DIFF");
    }

    printf("\\nBenchmark Summary:\\n");
    printf("1. __builtin_clz() compiles directly to the x86 'BSR' or ARM 'CLZ' assembly instruction (1 cycle).\\n");
    printf("2. Bit-shift '>> 1' executes in exactly floor(log2 N) loop cycles.\\n");
    printf("3. In C DSA implementations, bit operations allow calculating tree depths in O(1) time!\\n");

    return 0;
}
`;function A(){const s=a.useRef([]),[i,c]=a.useState(1024),l=i>0?Math.floor(Math.log2(i))+1:1,p=i>0?Math.floor(Math.log2(i)):0;a.useEffect(()=>{const t=new IntersectionObserver(o=>{o.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(o=>{o&&t.observe(o)}),()=>t.disconnect()},[]);const n=t=>{t&&!s.current.includes(t)&&s.current.push(t)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 10 · Module 3 · Topic 6"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Practical Coding Lab & Hardware Benchmarking Projects"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Industrial C implementer for single-cycle CPU instructions ",e.jsx("code",{className:"text-amber-300 font-mono",children:"__builtin_clz()"}),", Sparse Table Range Minimum Queries (RMQ), and Binary Lifting."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Instruction: __builtin_clz (1 Cycle)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Application: Sparse Tables & RMQ"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx(u,{currentIndex:6}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/30 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Interactive Hardware Bit-Scan & Log₂ Workbench"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Test N:"}),[15,16,255,1024,65535,1048576,1073741824].map(t=>e.jsx("button",{onClick:()=>c(t),className:`px-2.5 py-1 rounded-lg border transition cursor-pointer ${i===t?"bg-cyan-950 border-cyan-500 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"}`,children:t},t))]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"Selected Integer N"}),e.jsx("div",{className:"text-xl font-black text-cyan-300 mt-1",children:i.toLocaleString()}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"32-bit unsigned uint"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"Hardware CLZ Bit Scan"}),e.jsxs("div",{className:"text-xl font-black text-amber-300 mt-1",children:["31 - CLZ(",i,") = ",p]}),e.jsx("div",{className:"text-[10px] text-emerald-400 mt-1",children:"1 CPU cycle latency"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs uppercase text-slate-500",children:"Binary Register Width"}),e.jsxs("div",{className:"text-xl font-black text-emerald-300 mt-1",children:[l," bits"]}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"Active bit count"})]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5",children:[e.jsx("span",{children:"💻"}),e.jsx("span",{children:"C Program: Hardware CLZ vs Bit-Shifts vs Math Library"})]}),e.jsx(b,{code:g,initialCode:g})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(N,{topicName:"Practical Coding Lab & Hardware Benchmarking Projects",noteTitle:"Sukanta Hui's Mentor Guide: The Capstone of Logarithmic Mastery in C",mentorAdvice:'"When writing competitive programming code in C/C++, never call log2() from math.h inside tight loops because floating-point operations incur high overhead. Instead, write (31 - __builtin_clz(n)) or (63 - __builtin_clzll(n)). This single assembly instruction computes the exact floor(log2 N) in 1 nanosecond. Use it for Sparse Tables, LCA binary lifting, and bitmask algorithms. Master the mathematics, and your code will run at the absolute physical speed limit of the silicon chip!"'})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(x,{questions:S})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(f,{content:C,title:"Topic 6: Practical Logarithm Coding Lab Study Note"})}),e.jsx(m,{currentIndex:6})]})]})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),T=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_halving(long long n) {\r
    long long current = n;\r
    int steps = 0;\r
    while (current > 1) {\r
        steps++;\r
        current /= 2;\r
    }\r
    printf("N = %-10lld | Steps = %-3d | floor(log2(N)) = %-3.0f\\n",\r
           n, steps, floor(log2(n)));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_001: BINARY HALVING DEPTH COUNTER\\n");\r
    printf("============================================================\\n");\r
    long long tests[] = {16, 64, 1024, 65536, 1000000, 1073741824};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_halving(tests[i]);\r
    return 0;\r
}`,B=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_merge_sort_passes(int n) {\r
    int depth = (int)ceil(log2(n));\r
    long long total_work = (long long)n * depth;\r
    printf("N = %-6d | Levels = %-2d | Total Work = %-10lld (N * log2 N)\\n",\r
           n, depth, total_work);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_010: DIVIDE-AND-CONQUER N log N ACCUMULATOR\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {16, 64, 256, 1024, 4096, 16384, 65536};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) profile_merge_sort_passes(sizes[i]);\r
    return 0;\r
}`,j=`#include <stdio.h>\r
#include <math.h>\r
\r
void compare_bases(double n) {\r
    double l2 = log2(n);\r
    double l10 = log10(n);\r
    double ln_val = log(n);\r
    printf("N = %-9.0f | log2 = %-6.2f | log10 = %-5.2f | ln = %-6.2f | Ratio(log2/log10) = %.4f\\n",\r
           n, l2, l10, ln_val, l2 / l10);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_002: CHANGE-OF-BASE THEOREM COMPARATOR\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {10.0, 100.0, 1000.0, 10000.0, 100000.0, 1000000.0};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) compare_bases(tests[i]);\r
    return 0;\r
}`,k=`#include <stdio.h>\r
#include <stdint.h>\r
#include <math.h>\r
\r
void profile_bit_length(uint64_t n) {\r
    int shift_bits = 0;\r
    uint64_t temp = n;\r
    while (temp > 0) {\r
        shift_bits++;\r
        temp >>= 1;\r
    }\r
    int log_bits = (n > 0) ? (int)floor(log2(n)) + 1 : 0;\r
    printf("N = %-10llu | Shift Count = %-2d | floor(log2 N)+1 = %-2d | Match = %s\\n",\r
           (unsigned long long)n, shift_bits, log_bits, (shift_bits == log_bits ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_003: INTEGER BIT WIDTH CALCULATOR\\n");\r
    printf("============================================================\\n");\r
    uint64_t tests[] = {1, 7, 8, 255, 256, 1023, 65535, 1000000, 4294967295ULL};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_bit_length(tests[i]);\r
    return 0;\r
}`,L=`#include <stdio.h>\r
\r
int binary_search_counter(const int *arr, int n, int key, int *out_steps) {\r
    int low = 0, high = n - 1;\r
    *out_steps = 0;\r
    while (low <= high) {\r
        (*out_steps)++;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == key) return mid;\r
        if (arr[mid] < key) low = mid + 1;\r
        else high = mid - 1;\r
    }\r
    return -1;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_004: BINARY SEARCH COMPARISON STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {100, 1000, 10000, 100000, 1000000};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        int steps = 0;\r
        int low = 0, high = n - 1;\r
        while (low <= high) {\r
            steps++;\r
            int mid = low + (high - low) / 2;\r
            low = mid + 1; // force worst case path\r
        }\r
        printf("Array Size N = %-7d | Max Binary Search Steps = %-2d\\n", n, steps);\r
    }\r
    return 0;\r
}`,E=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_tree_height(int h) {\r
    long long capacity = (1LL << (h + 1)) - 1;\r
    int calculated_h = (int)ceil(log2(capacity + 1)) - 1;\r
    printf("Height h = %-2d | Max Capacity N = %-12lld | Inverted h = %-2d\\n",\r
           h, capacity, calculated_h);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_005: PERFECT BINARY TREE HEIGHT & CAPACITY\\n");\r
    printf("============================================================\\n");\r
    for (int h = 1; h <= 15; h++) profile_tree_height(h);\r
    return 0;\r
}`,R=`#include <stdio.h>\r
\r
long long power_fast(long long base, long long exp, int *out_steps) {\r
    long long res = 1;\r
    *out_steps = 0;\r
    while (exp > 0) {\r
        (*out_steps)++;\r
        if (exp & 1) res *= base;\r
        base *= base;\r
        exp >>= 1;\r
    }\r
    return res;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_006: FAST BINARY EXPONENTIATION (SQUARING)\\n");\r
    printf("============================================================\\n");\r
    long long exponents[] = {8, 16, 64, 256, 1024, 65536, 1000000};\r
    int count = sizeof(exponents) / sizeof(exponents[0]);\r
    for (int i = 0; i < count; i++) {\r
        int steps = 0;\r
        power_fast(2, exponents[i], &steps);\r
        printf("Exp = %-8lld | Multiplications = %-2d (O(log Exp))\\n", exponents[i], steps);\r
    }\r
    return 0;\r
}`,I=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_double_log(double n) {\r
    double current = n;\r
    int steps = 0;\r
    while (current > 2.0) {\r
        steps++;\r
        current = sqrt(current);\r
    }\r
    printf("N = %-15.0f | Steps = %-2d | log2(log2(N)) = %-5.2f\\n",\r
           n, steps, log2(log2(n)));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_007: DOUBLE LOGARITHMIC STEP SIMULATION\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {16.0, 256.0, 65536.0, 4294967296.0, 1.8446744073709552e+19};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_double_log(tests[i]);\r
    return 0;\r
}`,q=`#include <stdio.h>\r
\r
int heap_bubble_up_steps(int n) {\r
    int idx = n - 1;\r
    int steps = 0;\r
    while (idx > 0) {\r
        steps++;\r
        idx = (idx - 1) / 2;\r
    }\r
    return steps;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_008: HEAP TREE DEPTH & BUBBLE-UP STEPS\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {7, 15, 31, 63, 127, 255, 511, 1023, 65535};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        printf("Heap Nodes N = %-6d | Worst-Case Bubble-Up Steps = %-2d\\n",\r
               n, heap_bubble_up_steps(n));\r
    }\r
    return 0;\r
}`,M=`#include <stdio.h>\r
#include <math.h>\r
\r
int iterated_log(double n) {\r
    int count = 0;\r
    while (n > 1.0) {\r
        count++;\r
        n = log2(n);\r
    }\r
    return count;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_009: ITERATED LOGARITHM log*(N) CALCULATOR\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {2.0, 4.0, 16.0, 65536.0, 1e20, 1e80};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) {\r
        printf("N = %-12.0e | log*(N) = %d\\n", tests[i], iterated_log(tests[i]));\r
    }\r
    return 0;\r
}`,P="DSA Module 10.2b: Logarithms in Computer Science & Complexity Analysis",z="Data Structures & Algorithms in C",H="University & Industrial Standards",D=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],W={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},U=JSON.parse('[{"projectId":"LOG_001","title":"Iterative Division by 2 & Binary Halving Depth Counter","difficulty":"Beginner","description":"Logarithm base 2 fundamentally answers: \'How many times can you divide N by 2 before reaching 1?\' In this project, you will build a binary halving depth counter in C. The loop divides N by 2 iteratively until N <= 1, counting each halving step. You will test N = 1024, 65536, and 1,000,000 to empirically demonstrate the exact correspondence with floor(log2(N)).","learningOutcome":"Binary Halving Mechanics, log2(N) Intuition & Exact Step Verification","exampleText":"Input N = 1024","exampleOutput":"--- Binary Halving Depth Counter ---\\nN = 1024\\nStep 1: 1024 / 2 = 512\\nStep 2: 512 / 2 = 256\\n...\\nStep 10: 2 / 2 = 1 (Halting)\\nTotal Halving Steps: 10 (log2(1024) = 10.00)","logicExplanation":"1. **Repeated Division**: Halving N at each step: N, N/2, N/4, ..., N/2^k.\\n2. **Termination**: When N/2^k <= 1 => 2^k >= N => k = ceil(log2 N).\\n3. **Asymptotic Class**: Theta(log N).","answerFile":"./answers/answer1.c","codeExplanation":"1. `count_halvings(long long n)`: Iteratively divides by 2 while counting steps.\\n2. Compares with `log2(n)`."},{"projectId":"LOG_002","title":"Change-of-Base Theorem Comparator in C (log2 vs log10 vs ln)","difficulty":"Beginner","description":"In CS, why do we write O(log N) without specifying base 2, 10, or e? In this project, you will build a multi-base logarithmic comparison tool. You will compute log2(N), log10(N), and ln(N) across inputs up to 10^9, calculating their conversion constants (e.g. log2 N = 3.3219 * log10 N). This proves that changing the base merely multiplies by a constant factor c, which Big-O notation absorbs.","learningOutcome":"Change-of-Base Theorem, Constant Factor Absorption & Base Invariance in Big-O","exampleText":"Input N = 1000000","exampleOutput":"--- Change-of-Base Logarithmic Comparator ---\\nN = 1,000,000\\nlog2(N)  = 19.9315\\nlog10(N) = 6.0000\\nln(N)    = 13.8155\\nRatio log2(N) / log10(N) = 3.3219 (Constant = 1/log10(2))\\nRatio log2(N) / ln(N)    = 1.4427 (Constant = 1/ln(2))\\nConclusion: All bases belong to the identical asymptotic class O(log N).","logicExplanation":"1. **Log Identity**: `log_b(N) = log_a(N) / log_a(b)`.\\n2. **Constant Multiplier**: `1 / log_a(b)` is a pure constant independent of N.\\n3. **Big-O Absorption**: `O(c * log N) = O(log N)`.","answerFile":"./answers/answer2.c","codeExplanation":"1. Computes mathematical logs using standard C library.\\n2. Derives ratios to verify constant factor invariance."},{"projectId":"LOG_003","title":"Integer Bit Length Calculator via Logarithmic Floor (floor(log2 N) + 1)","difficulty":"Beginner","description":"How many bits are needed to store an integer N in computer hardware? Mathematically, the minimum number of binary bits required is floor(log2(N)) + 1. In this project, you will build an integer bit length counter in C that compares the bitwise right-shift method (N >>= 1) against the logarithmic formula, proving the profound physical link between logarithms and RAM bit representations.","learningOutcome":"Physical CS Connection, Bit Width Computation & floor(log2 N) + 1","exampleText":"Input N = 255 (unsigned byte limit)","exampleOutput":"--- Integer Bit Width Calculator ---\\nNumber N = 255\\nBit Shift Count: 8 bits\\nFormula floor(log2(255)) + 1: 7 + 1 = 8 bits\\nExact Match: YES (Max representable unsigned: 2^8 - 1 = 255)","logicExplanation":"1. **Binary Representation**: An integer `N` requires `k` bits where `2^(k-1) <= N < 2^k`.\\n2. **Log Formula**: Taking log2: `k - 1 <= log2(N) < k` => `k = floor(log2 N) + 1`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `calc_bits_shift(uint64_t n)`: Shifts right until zero.\\n2. `calc_bits_log(uint64_t n)`: Evaluates `floor(log2(n)) + 1`."},{"projectId":"LOG_004","title":"Binary Search Exact Step Counter vs Linear Scan Benchmark","difficulty":"Intermediate","description":"Binary Search is the iconic O(log N) algorithm. In this project, you will create a side-by-side benchmark executing both Linear Search (O(N)) and Binary Search (O(log N)) on a sorted array of 1,000,000 elements. You will measure the exact count of comparisons made. While Linear Search requires 1,000,000 checks in the worst case, Binary Search succeeds in at most 20 comparisons!","learningOutcome":"Binary Search Comparison Invariants, Search Space Halving & O(log N) Profiling","exampleText":"Array Size N = 1000000, Target at last position","exampleOutput":"--- Binary Search vs Linear Search Benchmark ---\\nArray Size N = 1,000,000\\nLinear Search Steps: 1,000,000 comparisons (O(N))\\nBinary Search Steps: 20 comparisons (O(log2 N))\\nSpeedup Factor: 50,000x fewer comparisons!","logicExplanation":"1. **Halving Property**: Search space range `high - low + 1` divides by 2 on each comparison.\\n2. **Max Depth**: `floor(log2 N) + 1 = 19 + 1 = 20` steps max for 10^6 elements.","answerFile":"./answers/answer4.c","codeExplanation":"1. Runs iterative linear search with comparison counter.\\n2. Runs iterative binary search with comparison counter."},{"projectId":"LOG_005","title":"Perfect Binary Tree Height & Capacity Calculator (h = ceil(log2(N+1)) - 1)","difficulty":"Intermediate","description":"In trees, heaps, and hierarchical data structures, height dictates the worst-case operational cost. In this project, you will write a tree geometry analyzer that computes total node capacity for height h (N = 2^(h+1) - 1) and calculates the exact minimal height required to store N elements using ceil(log2(N+1)) - 1. You will verify this relationship across heights from 1 to 30.","learningOutcome":"Binary Tree Geometry, Height Formula & Logarithmic Depth Bounds","exampleText":"Height h = 3","exampleOutput":"--- Binary Tree Height & Capacity Engine ---\\nHeight h = 3:\\nLevel 0: 1 node | Level 1: 2 nodes | Level 2: 4 nodes | Level 3: 8 nodes\\nTotal Capacity N = 2^(3+1) - 1 = 15 nodes\\nInversion: For N = 15, h = ceil(log2(16)) - 1 = 4 - 1 = 3.","logicExplanation":"1. **Geometric Series**: Sum_{i=0}^h 2^i = 2^(h+1) - 1 = N.\\n2. **Height Derivation**: `N + 1 = 2^(h+1)` => `h = log2(N + 1) - 1`.","answerFile":"./answers/answer5.c","codeExplanation":"1. Computes capacities per level.\\n2. Inverts capacity using logarithmic formula to determine minimum tree height."},{"projectId":"LOG_006","title":"Fast Binary Exponentiation (Exponentiation by Squaring) in O(log Exp)","difficulty":"Intermediate","description":"Computing Base^Exp naively with a loop takes O(Exp) multiplications. For a 64-bit exponent, this would take trillions of operations! Exponentiation by squaring exploits binary representation: if Exp is even, Base^Exp = (Base^2)^(Exp/2); if odd, Base * Base^(Exp-1). In this project, you will implement binary modular exponentiation in C, tracking the number of multiplications and showing it takes strictly <= 2 * log2(Exp) steps.","learningOutcome":"Exponentiation by Squaring, Divide-and-Conquer Multiplication & O(log Exp)","exampleText":"Base = 3, Exp = 1000","exampleOutput":"--- Fast Binary Exponentiation Engine ---\\nBase = 3, Exp = 1000\\nNaive Loop Multiplications: 1,000 steps\\nBinary Exponentiation Steps: 15 multiplications (<= 2*log2(1000))\\nEfficiency Improvement: 66x faster!","logicExplanation":"1. **Binary Bits**: Evaluates bits of `Exp` from least to most significant.\\n2. **Squaring**: Base squares on each step (`base = base * base`), halving the exponent.","answerFile":"./answers/answer6.c","codeExplanation":"1. `power_naive`: Loops `exp` times.\\n2. `power_fast`: Uses while loop with bitwise check `exp & 1` and `exp >>= 1`."},{"projectId":"LOG_007","title":"Double Logarithm Step Bounding Simulation (O(log log N))","difficulty":"Advanced","description":"In specialized algorithms like Interpolation Search on uniformly distributed data or Van Emde Boas Priority Queues, operations run in double logarithmic time O(log log N). In this project, you will construct a loop where the search space is square-rooted at each step: N_new = sqrt(N). For N = 4,294,967,296 (2^32), square-rooting reaches <= 2 in just 5 iterations! Your program demonstrates this ultra-flat growth curve.","learningOutcome":"Double Logarithmic Growth, Square-Root Search Shrinking & O(log log N)","exampleText":"Input N = 4294967296 (2^32)","exampleOutput":"--- Double Logarithm Step Bounding (O(log log N)) ---\\nStarting N = 4,294,967,296\\nStep 1: sqrt(N) = 65,536\\nStep 2: sqrt(N) = 256\\nStep 3: sqrt(N) = 16\\nStep 4: sqrt(N) = 4\\nStep 5: sqrt(N) = 2 (Halting)\\nTotal Steps: 5 (log2(log2(2^32)) = log2(32) = 5.00)\\nConclusion: O(log log N) is practically constant for all numbers in computing!","logicExplanation":"1. **Square Root Shrinking**: N -> N^(1/2) -> N^(1/4) -> ... -> N^(1/2^k) = 2.\\n2. **Solving for k**: log2(N^(1/2^k)) = 1 => (1/2^k) * log2 N = 1 => 2^k = log2 N => k = log2(log2 N).","answerFile":"./answers/answer7.c","codeExplanation":"1. Iteratively applies square root to integer.\\n2. Counts steps and compares with `log2(log2(n))`."},{"projectId":"LOG_008","title":"Binary Heap Tree Depth & Bubble-Up Comparison Counter","difficulty":"Intermediate","description":"When inserting an element into a binary heap, the new node bubbles up toward the root along a single parent branch. Because a heap of N elements has a maximum path length of floor(log2 N), insertion executes at most log2(N) swaps. In this project, you will simulate worst-case heap insertions across sizes N = 7, 63, 1023, and 65535, tracking bubble-up comparison counts and verifying the logarithmic ceiling.","learningOutcome":"Heap Tree Path Length, Parent-Child Index Math & Bubble-Up Invariant","exampleText":"Heap with N = 1023 nodes","exampleOutput":"--- Binary Heap Bubble-Up Comparison Counter ---\\nHeap Size N = 1023\\nHeap Depth: 9 levels\\nWorst-Case Bubble-Up Steps: 9 comparisons\\nTheoretical floor(log2(1023)): 9 steps\\nMatch Status: EXACT (O(log N))","logicExplanation":"1. **Heap Indexing**: Parent of node `i` is at `(i - 1) / 2`.\\n2. **Path Depth**: Distance from leaf to root = `floor(log2 N)`.","answerFile":"./answers/answer8.c","codeExplanation":"1. Simulates bubble-up from index `N` to 0.\\n2. Counts comparisons and verifies against logarithmic heap height."},{"projectId":"LOG_009","title":"Iterated Logarithm log*(N) Path Compression Counter","difficulty":"Advanced","description":"The iterated logarithm log*(N) represents the number of times you must apply the log2 function before the result becomes <= 1. It grows so slowly that for any number of atoms in the observable universe (N = 10^80), log*(N) <= 5! In this project, you will implement the iterated logarithm counter in C and test numbers from N = 2 up to N = 10^18, demonstrating why Disjoint Set Union (DSU) operations run in virtually constant time.","learningOutcome":"Iterated Logarithm log*(N), DSU Amortized Complexity & Universal Bounding","exampleText":"Testing N = 2, 4, 16, 65536, 2^65536","exampleOutput":"--- Iterated Logarithm log*(N) Calculator ---\\nN = 2              -> log*(N) = 1\\nN = 4              -> log*(N) = 2\\nN = 16             -> log*(N) = 3\\nN = 65,536         -> log*(N) = 4\\nN = 2^65536        -> log*(N) = 5\\nConclusion: log*(N) never exceeds 5 for any practical input size on planet Earth!","logicExplanation":"1. **Definition**: log*(N) = 0 if N <= 1; 1 + log*(log2 N) if N > 1.\\n2. **Tower of Powers**: log*(2^2^2^... (k times)) = k.","answerFile":"./answers/answer9.c","codeExplanation":"1. `iterated_log(double n)`: Loops applying `log2` until `n <= 1.0`.\\n2. Prints values across power-of-two milestones."},{"projectId":"LOG_010","title":"Divide-and-Conquer N log N Step Accumulator (Merge Sort Pass Profiler)","difficulty":"Advanced","description":"In Merge Sort, an array of size N is divided into 2 halves recursively for log2(N) levels. At each level of the recursion tree, exactly N total elements are compared and merged. In this project, you will construct an exact step accumulator that profiles the recursive splitting and linear merging passes. Your program proves why Merge Sort executes exactly N * log2(N) operations, validating the theoretical lower bound for comparison sorting.","learningOutcome":"Recursion Tree Levels, Linear Work per Level & N log N Lower Bound","exampleText":"Array Size N = 1024","exampleOutput":"--- Merge Sort Pass Profiler ---\\nArray Size N = 1024\\nRecursion Tree Depth: 10 levels (log2(1024))\\nElements Processed per Level: 1024\\nTotal Merge Comparisons: 10,240 steps\\nFormula N * log2(N): 1024 * 10 = 10,240\\nMatch Status: 100% EXACT (Theta(N log N))","logicExplanation":"1. **Tree Depth**: Array halves until size 1 => log2(N) levels.\\n2. **Work per Level**: Sum of merged sub-arrays across all nodes at level `k` = N.\\n3. **Total Work**: `N * log2(N)`.","answerFile":"./answers/answer10.c","codeExplanation":"1. Simulates recursion tree levels.\\n2. Accumulates comparisons per level and verifies against `N log2 N`."}]'),h={projectCategory:P,subject:z,board:H,class:"Computer Science Core / BCA / B.Tech",tools:D,institute:W,projects:U};function F(){const[s,i]=a.useState(null);return a.useEffect(()=>{const c=Object.assign({"./topic7_files/answers/answer1.c":T,"./topic7_files/answers/answer10.c":B,"./topic7_files/answers/answer2.c":j,"./topic7_files/answers/answer3.c":k,"./topic7_files/answers/answer4.c":L,"./topic7_files/answers/answer5.c":E,"./topic7_files/answers/answer6.c":R,"./topic7_files/answers/answer7.c":I,"./topic7_files/answers/answer8.c":q,"./topic7_files/answers/answer9.c":M}),l={};Object.keys(c).forEach(n=>{const t=n.split("/").pop();l[t]=c[n]});const p=h.projects.map(n=>{const o=(n.answerFile||"").split("/").pop(),r=l[o];return r||console.warn(`⚠ Missing C answer file: ${o}`),{...n,answer:r||`// Source file "${o}" not found in answers folder`}});i({...h,projects:p})},[]),s?e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 px-4 pt-8 pb-12",children:[e.jsx(u,{currentIndex:7}),e.jsx(w,{data:s}),e.jsx(m,{currentIndex:7})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Logarithmic Mechanics Practical Lab Projects..."})]})})}const X=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));export{Z as T,V as a,X as b};
