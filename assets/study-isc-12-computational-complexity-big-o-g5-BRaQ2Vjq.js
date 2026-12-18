import{b as c,j as e,a9 as t}from"./vendor-react-core-ChRuzK86.js";import{F as h,T as m}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const u=`/**\r
 * Naive Fibonacci — O(2ⁿ) time.\r
 * Each call branches into two calls, leading to exponential growth.\r
 * For n=40, this takes seconds; for n=50, it takes hours.\r
 */\r
public class FibonacciExponential {\r
    private static long callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        System.out.println("Naive Fibonacci (O(2ⁿ))");\r
        System.out.println("n = " + n);\r
        \r
        long start = System.nanoTime();\r
        long result = fib(n);\r
        long end = System.nanoTime();\r
\r
        System.out.println("fib(" + n + ") = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Time: " + (end - start) + " ns");\r
        System.out.println("Expected calls: " + (int)(Math.pow(2, n) - 1));\r
\r
        // Show the explosion\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 0; i <= 15; i++) {\r
            callCount = 0;\r
            fib(i);\r
            System.out.println("fib(" + i + ") calls: " + callCount);\r
        }\r
\r
        System.out.println("\\nFor n=40, fib(40) would make about " + (long)Math.pow(2, 40) + " calls.");\r
        System.out.println("This is why naive Fibonacci is O(2ⁿ) and impractical for large n.");\r
    }\r
\r
    public static long fib(int n) {\r
        callCount++;\r
        if (n <= 1) return n;\r
        return fib(n - 1) + fib(n - 2);\r
    }\r
}`,y=`import java.util.ArrayList;\r
import java.util.List;\r
\r
/**\r
 * Subset Generation — O(2ⁿ) time.\r
 * Generates all subsets of a set of n elements.\r
 * There are exactly 2ⁿ subsets.\r
 */\r
public class SubsetGeneration {\r
    private static int subsetCount = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 5;\r
        int[] set = new int[n];\r
        for (int i = 0; i < n; i++) set[i] = i + 1;\r
\r
        System.out.println("Subset Generation (O(2ⁿ))");\r
        System.out.println("Set: " + java.util.Arrays.toString(set));\r
        System.out.println("All subsets:");\r
\r
        subsetCount = 0;\r
        List<List<Integer>> subsets = generateSubsets(set, 0);\r
        \r
        for (List<Integer> subset : subsets) {\r
            System.out.println(subset);\r
        }\r
        System.out.println("Total subsets: " + subsets.size() + " (should be 2^" + n + " = " + (1 << n) + ")");\r
        System.out.println("Time complexity: O(2ⁿ)");\r
\r
        // Show growth\r
        System.out.println("\\nNumber of subsets for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            System.out.println("n=" + i + " → 2^" + i + " = " + (1 << i) + " subsets");\r
        }\r
        System.out.println("For n=30, there are 2^30 ≈ 1 billion subsets — impossible to generate.");\r
    }\r
\r
    public static List<List<Integer>> generateSubsets(int[] set, int index) {\r
        List<List<Integer>> result = new ArrayList<>();\r
        if (index == set.length) {\r
            result.add(new ArrayList<>());\r
            return result;\r
        }\r
\r
        // Generate subsets without current element\r
        List<List<Integer>> without = generateSubsets(set, index + 1);\r
        result.addAll(without);\r
\r
        // Generate subsets with current element\r
        for (List<Integer> list : without) {\r
            List<Integer> with = new ArrayList<>(list);\r
            with.add(0, set[index]);\r
            result.add(with);\r
        }\r
\r
        subsetCount = result.size();\r
        return result;\r
    }\r
}`,f=`/**\r
 * Tower of Hanoi — O(2ⁿ) time.\r
 * The number of moves required is exactly 2ⁿ - 1.\r
 * For n disks, the time is exponential.\r
 */\r
public class TowerOfHanoi {\r
    private static int moveCount = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 4; // Small n for demonstration\r
\r
        System.out.println("Tower of Hanoi (O(2ⁿ))");\r
        System.out.println("Number of disks: " + n);\r
        System.out.println("Moves required: " + (int)(Math.pow(2, n) - 1));\r
        System.out.println("\\nSolving Tower of Hanoi with " + n + " disks:");\r
\r
        moveCount = 0;\r
        towerOfHanoi(n, 'A', 'C', 'B');\r
\r
        System.out.println("Total moves: " + moveCount);\r
        System.out.println("Expected moves: " + (int)(Math.pow(2, n) - 1));\r
\r
        // Show growth\r
        System.out.println("\\nMoves required for different numbers of disks:");\r
        for (int i = 1; i <= 10; i++) {\r
            long moves = (1L << i) - 1; // 2^i - 1\r
            System.out.println("n=" + i + " → " + moves + " moves");\r
        }\r
        System.out.println("\\nFor n=64, moves = 2^64 - 1 ≈ 1.8 × 10^19 moves.");\r
        System.out.println("Even at 1 billion moves per second, it would take over 580 years!");\r
        System.out.println("This is why Tower of Hanoi is O(2ⁿ) — exponential time.");\r
    }\r
\r
    public static void towerOfHanoi(int n, char from, char to, char aux) {\r
        if (n == 1) {\r
            moveCount++;\r
            System.out.println("  Move disk 1 from " + from + " to " + to);\r
            return;\r
        }\r
        towerOfHanoi(n - 1, from, aux, to);\r
        moveCount++;\r
        System.out.println("  Move disk " + n + " from " + from + " to " + to);\r
        towerOfHanoi(n - 1, aux, to, from);\r
    }\r
}`,b=[{question:"What does O(2ⁿ) mean in time complexity?",shortAnswer:"Exponential time — the runtime doubles with each additional input element.",explanation:"Each new element doubles the work. For n=20, 2²⁰ ≈ 1 million operations.",hint:"Think of branching recursion where each call makes two calls.",level:"basic",codeExample:"// fib(n) = fib(n-1) + fib(n-2)"},{question:"What is an example of an O(2ⁿ) algorithm?",shortAnswer:"Naive Fibonacci, Tower of Hanoi, subset generation.",explanation:"These algorithms make multiple recursive calls (usually 2) per function call.",hint:"Branching recursion.",level:"basic",codeExample:"// naive Fibonacci"},{question:"What is the time complexity of naive Fibonacci?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"Each call makes two recursive calls, leading to an exponential number of calls.",hint:"T(n) = T(n-1) + T(n-2) + O(1).",level:"intermediate",codeExample:"// fib(n) = fib(n-1) + fib(n-2)"},{question:"What is the time complexity of Tower of Hanoi?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"The number of moves is 2ⁿ - 1, which is O(2ⁿ).",hint:"T(n) = 2T(n-1) + O(1).",level:"intermediate",codeExample:"// tower of hanoi"},{question:"What is the number of subsets of a set with n elements?",shortAnswer:"2ⁿ subsets.",explanation:"Each element is either included or not, giving 2 choices per element.",hint:"Power set.",level:"basic",codeExample:"// 2^n subsets"},{question:"Why is O(2ⁿ) considered intractable for large n?",shortAnswer:"Because 2ⁿ grows astronomically fast — for n=50, 2⁵⁰ ≈ 10¹⁵, which is impossible.",explanation:"Even for n=30, 2³⁰ ≈ 1 billion operations — too slow for most applications.",hint:"Exponential explosion.",level:"basic",codeExample:"// 2^30 ≈ 1,073,741,824"},{question:"How does O(2ⁿ) compare to O(n²)?",shortAnswer:"O(2ⁿ) is much worse than O(n²) for large n.",explanation:"For n=20, n²=400, 2ⁿ=1,048,576. The difference is huge.",hint:"Exponential vs quadratic.",level:"intermediate",codeExample:"// 2^n >> n^2 for large n"},{question:"Can O(2ⁿ) be optimized to O(n) using DP?",shortAnswer:"Yes, many exponential problems can be optimized with dynamic programming.",explanation:"Naive Fibonacci (O(2ⁿ)) can be optimized to O(n) with memoization.",hint:"Memoization.",level:"intermediate",codeExample:"// DP Fibonacci O(n)"},{question:"What is the recurrence for naive Fibonacci?",shortAnswer:"T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1).",explanation:"Each call makes two calls, leading to exponential growth.",hint:"Two branches.",level:"intermediate",codeExample:"// T(n) = T(n-1) + T(n-2) + 1"},{question:"What is the recurrence for Tower of Hanoi?",shortAnswer:"T(n) = 2T(n-1) + O(1), T(1)=O(1).",explanation:"Each call makes two calls on n-1, plus a constant move.",hint:"Two branches.",level:"intermediate",codeExample:"// T(n) = 2T(n-1) + 1"},{question:"How many moves are required for Tower of Hanoi with n disks?",shortAnswer:"2ⁿ - 1 moves.",explanation:"This is the minimum number of moves required to solve the puzzle.",hint:"Exponential.",level:"basic",codeExample:"// moves = 2^n - 1"},{question:"What is the time complexity of generating all subsets of a set?",shortAnswer:"O(2ⁿ) — because there are 2ⁿ subsets to generate.",explanation:"Generating each subset takes O(n) time, so total is O(n·2ⁿ).",hint:"Power set.",level:"intermediate",codeExample:"// generating all subsets"},{question:"Can O(2ⁿ) algorithms be practical for n=10?",shortAnswer:"Yes, for n=10, 2¹⁰ = 1024 — very fast.",explanation:"Exponential algorithms are practical for n ≤ 20.",hint:"Small n.",level:"basic",codeExample:"// 2^10 = 1024"},{question:"Can O(2ⁿ) algorithms be practical for n=50?",shortAnswer:"No, 2⁵⁰ ≈ 1.1 × 10¹⁵ — impossible for any computer.",explanation:"At 1 billion operations per second, it would take over 12 days for n=50? Actually 10^15 / 10^9 = 10^6 seconds ≈ 11.5 days.",hint:"Impossible.",level:"intermediate",codeExample:"// Not feasible"},{question:"What is the space complexity of naive Fibonacci?",shortAnswer:"O(n) — due to recursion stack depth.",explanation:"Although time is exponential, space is linear due to the recursion depth.",hint:"Recursion stack.",level:"intermediate",codeExample:"// O(n) space"},{question:"What is the space complexity of Tower of Hanoi?",shortAnswer:"O(n) — due to recursion stack depth.",explanation:"The recursion depth is n, so space is O(n).",hint:"Recursion depth.",level:"intermediate",codeExample:"// O(n) space"},{question:"Can O(2ⁿ) be reduced to O(n) with memoization?",shortAnswer:"Yes, for problems with overlapping subproblems like Fibonacci.",explanation:"Memoization stores computed values, reducing the time to O(n).",hint:"Overlapping subproblems.",level:"intermediate",codeExample:"// DP with memoization"},{question:"What is the difference between O(2ⁿ) and O(n!)?",shortAnswer:"O(n!) grows even faster than O(2ⁿ). n! is the worst of the common classes.",explanation:"For n=10, 2¹⁰=1024, 10!≈3.6×10⁶. n! is much worse.",hint:"Factorial growth.",level:"advanced",codeExample:"// O(n!) > O(2ⁿ)"},{question:"What is the time complexity of the traveling salesman problem (brute force)?",shortAnswer:"O(n!) — factorial time.",explanation:"There are n! possible routes to check.",hint:"Permutations.",level:"advanced",codeExample:"// TSP brute force O(n!)"},{question:"What is the time complexity of the knapsack problem (brute force)?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"There are 2ⁿ subsets of items to check.",hint:"Subset sum.",level:"advanced",codeExample:"// knapsack brute force O(2ⁿ)"},{question:"How does pruning help exponential algorithms?",shortAnswer:"Pruning removes branches that cannot lead to a solution, reducing the search space.",explanation:"This can significantly reduce the number of recursive calls in practice.",hint:"Branch and bound.",level:"advanced",codeExample:"// alpha-beta pruning"},{question:"What is the time complexity of finding all paths in a graph?",shortAnswer:"O(2ⁿ) in worst case (exponential).",explanation:"The number of paths between two nodes can be exponential in the number of nodes.",hint:"All paths.",level:"advanced",codeExample:"// All paths DFS"},{question:"Can exponential algorithms be used for machine learning?",shortAnswer:"No, machine learning uses polynomial time algorithms (O(n³) or less).",explanation:"Exponential algorithms are too slow for the large datasets used in ML.",hint:"Too slow.",level:"intermediate",codeExample:"// Not used"},{question:"What is the time complexity of the n-queens problem (backtracking)?",shortAnswer:"O(n!) — factorial time in the worst case.",explanation:"The number of possible placements is n! in the worst case.",hint:"Permutations.",level:"advanced",codeExample:"// n-queens O(n!)"},{question:"What is the time complexity of the permutation generation?",shortAnswer:"O(n!) — factorial time.",explanation:"There are n! permutations of n elements.",hint:"n! permutations.",level:"advanced",codeExample:"// all permutations O(n!)"},{question:"Can exponential algorithms be parallelized to handle larger n?",shortAnswer:"Yes, but only to a limited extent. Parallelization gives a constant factor speedup, not exponential.",explanation:"If you have 1000 processors, you can handle n about 10 larger (2¹⁰ = 1024).",hint:"Limited improvement.",level:"advanced",codeExample:"// Parallelization helps a bit"},{question:"What is the time complexity of the Boolean satisfiability problem (SAT)?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"There are 2ⁿ possible assignments to n variables.",hint:"Exponential.",level:"advanced",codeExample:"// SAT O(2ⁿ)"},{question:"Can O(2ⁿ) be faster than O(n²) for small n?",shortAnswer:"Yes, for very small n, 2ⁿ can be less than n².",explanation:"For n=2, 2²=4, n²=4 (equal). For n=3, 8 > 9? Actually 8 < 9.",hint:"Small n.",level:"intermediate",codeExample:"// Depends on n"},{question:"What is the time complexity of the subset sum problem (brute force)?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"There are 2ⁿ subsets to check.",hint:"Subsets.",level:"advanced",codeExample:"// subset sum O(2ⁿ)"},{question:"How can you tell if an algorithm is O(2ⁿ)?",shortAnswer:"Look for recursion that branches into multiple calls (usually 2) and has overlapping subproblems.",explanation:"If each call makes multiple recursive calls on smaller input, it's likely exponential.",hint:"Branching recursion.",level:"intermediate",codeExample:"// multiple recursive calls"},{question:"What is the time complexity of the graph coloring problem (brute force)?",shortAnswer:"O(kⁿ) — where k is the number of colors and n is the number of vertices.",explanation:"For k=2 (2-coloring), it's O(2ⁿ) — exponential.",hint:"kⁿ.",level:"advanced",codeExample:"// graph coloring"}],v=()=>{const[s,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 25"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Complexity Classes"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"O(2ⁿ) – Exponential Time"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["The ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"danger zone"})," of algorithms — where each additional input element doubles the work, quickly making problems intractable."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," What is O(2ⁿ) – Exponential Time?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"O(2ⁿ)"}),` — pronounced "order two to the n" — means the algorithm's runtime`,e.jsx("strong",{children:"doubles"})," with each additional input element. This growth is ",e.jsx("strong",{children:"explosive"}),": if n increases by 1, the runtime doubles; if n increases by 10, the runtime increases by over 1000 times (2¹⁰ = 1024)."]}),e.jsxs("p",{children:["Exponential time algorithms are typically ",e.jsx("strong",{children:"recursive algorithms with branching"}),", where each call makes ",e.jsx("strong",{children:"multiple recursive calls"})," (usually two or more). Classic examples include the naive Fibonacci sequence (T(n) = T(n-1) + T(n-2)), subset generation, and the Tower of Hanoi."]}),e.jsx("p",{children:"Think of it like a virus spreading: each infected person infects two more. After 10 generations, you have 1,024 infected people. After 20 generations, over 1 million. After 30, over 1 billion. That's exponential growth — and it's why these algorithms become infeasible quickly."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common O(2ⁿ) Operations"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"🌀",title:"Naive Fibonacci",desc:"Each call branches into two calls: T(n) = T(n-1) + T(n-2) + O(1).",example:"fib(n) { return fib(n-1) + fib(n-2); }"},{icon:"📋",title:"Subset Generation",desc:"Generating all subsets of a set — each element is either included or not.",example:"2ⁿ subsets for n elements."},{icon:"🗼",title:"Tower of Hanoi",desc:"Each disk requires moving n-1 disks twice: T(n) = 2T(n-1) + O(1).",example:"T(n) = 2ⁿ - 1 moves."},{icon:"🧩",title:"Brute-force Search",desc:"Checking all possibilities for combinatorial problems.",example:"Traveling salesman (brute force), knapsack (brute force)."},{icon:"🎯",title:"Exhaustive Search",desc:"Trying all combinations of inputs to find the optimal solution.",example:"All paths in a graph, all subsets, all permutations."},{icon:"🔬",title:"Decision Trees",desc:"Algorithms that explore all possible outcomes.",example:"Game trees (chess, tic-tac-toe)."}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsx("div",{className:"text-2xl mb-1",children:r.icon}),e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-gray-100",children:r.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc}),e.jsx("p",{className:"text-xs font-mono text-red-600 dark:text-red-400 mt-1",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Visual Intuition: Exponential Explosion"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Exponential growth",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow25",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsxs("g",{stroke:"#d1d5db",strokeWidth:"0.5",opacity:"0.3",className:"dark:stroke-gray-700",children:[e.jsx("line",{x1:"60",y1:"50",x2:"760",y2:"50"}),e.jsx("line",{x1:"60",y1:"100",x2:"760",y2:"100"}),e.jsx("line",{x1:"60",y1:"150",x2:"760",y2:"150"}),e.jsx("line",{x1:"60",y1:"200",x2:"760",y2:"200"}),e.jsx("line",{x1:"60",y1:"250",x2:"760",y2:"250"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"300"}),e.jsx("line",{x1:"207",y1:"50",x2:"207",y2:"300"}),e.jsx("line",{x1:"354",y1:"50",x2:"354",y2:"300"}),e.jsx("line",{x1:"501",y1:"50",x2:"501",y2:"300"}),e.jsx("line",{x1:"648",y1:"50",x2:"648",y2:"300"})]}),e.jsx("line",{x1:"60",y1:"280",x2:"760",y2:"280",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"280",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("text",{x:"400",y:"310",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",children:"n"}),e.jsx("text",{x:"20",y:"180",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",transform:"rotate(-90,20,180)",children:"Operations"}),e.jsx("path",{d:"M60 270 L80 268 L100 265 L120 260 L140 250 L160 235 L180 215 L200 190 L220 160 L240 125 L260 90 L280 65 L300 55 L320 52 L340 50 L360 50 L380 50 L400 50 L420 50 L440 50 L460 50 L480 50 L500 50 L520 50 L540 50 L560 50 L580 50 L600 50 L620 50 L640 50 L660 50 L680 50 L700 50 L720 50 L740 50 L760 50",fill:"none",stroke:"#f87171",strokeWidth:"3",strokeLinecap:"round"}),e.jsx("text",{x:"770",y:"55",fontSize:"12",fill:"#f87171",fontWeight:"bold",children:"O(2ⁿ)"}),e.jsxs("circle",{cx:"300",cy:"55",r:"8",fill:"#f87171",children:[e.jsx("animate",{attributeName:"cx",values:"60;700;60",dur:"5s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"cy",values:"270;50;270",dur:"5s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"100",y:"275",fontSize:"10",fill:"#6b7280",children:"n=2"}),e.jsx("text",{x:"140",y:"260",fontSize:"10",fill:"#6b7280",children:"n=3"}),e.jsx("text",{x:"200",y:"210",fontSize:"10",fill:"#6b7280",children:"n=5"}),e.jsx("text",{x:"280",y:"90",fontSize:"10",fill:"#6b7280",children:"n=10"}),e.jsx("text",{x:"380",y:"55",fontSize:"10",fill:"#6b7280",children:"n=15"}),e.jsx("path",{d:"M60 270 L760 50 L760 280 L60 280 Z",fill:"url(#expGrad25)",opacity:"0.15"}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"expGrad25",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#f87171",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#f87171",stopOpacity:"0.0"})]})})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"O(2ⁿ) grows so fast that it's practically vertical. For n=20, 2²⁰ ≈ 1 million. For n=30, 2³⁰ ≈ 1 billion. For n=50, 2⁵⁰ ≈ 1.1 × 10¹⁵ — impossible for any computer."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," When Do They Become Impossible?"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"n"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"2ⁿ"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Feasibility"})]})}),e.jsx("tbody",{children:[["10","1,024","Instant"],["15","32,768","Instant"],["20","1,048,576","~1 second"],["25","33,554,432","~30 seconds"],["30","1,073,741,824","~17 minutes"],["35","34,359,738,368","~12 hours"],["40","1,099,511,627,776","~1.3 months"],["45","35,184,372,088,832","~111 years"],["50","1,125,899,906,842,624","~3,500 years"]].map(([r,a,x],d)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-mono",children:r}),e.jsx("td",{className:"px-4 py-2 font-mono",children:a}),e.jsx("td",{className:t("px-4 py-2",d<3?"text-emerald-600 dark:text-emerald-400":d<5?"text-amber-600 dark:text-amber-400":"text-red-600 dark:text-red-400"),children:x})]},d))})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"For n > 30, O(2ⁿ) algorithms become impractical for any real-world application. This is why exponential algorithms are only used for very small inputs (n ≤ 20)."})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Virus Spread:"})," ","If each infected person infects 2 new people, after n generations you have 2ⁿ infected people. After 20 generations, over 1 million — that's exponential growth."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Chess AI:"})," ","In chess, the number of possible moves from a position is about 30. Looking ahead n moves gives 30ⁿ possibilities — a huge number. This is why chess AIs use pruning (alpha-beta)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"DNA Sequencing:"})," ","Brute-force finding a pattern in DNA sequences by trying all possibilities is exponential in the pattern length — you need smarter algorithms like BLAST."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," is trying all possible seating arrangements for 20 students. That's 20! ≈ 2.4 × 10¹⁸ arrangements — impossible! He needs a better algorithm."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Avoid O(2ⁿ) for large n",desc:"For n > 20, O(2ⁿ) is usually too slow. Look for polynomial alternatives."},{tip:"Use dynamic programming",desc:"Many exponential problems (like Fibonacci) can be reduced to O(n) with DP."},{tip:"Consider approximation algorithms",desc:"For NP-hard problems, often a good approximation is better than exact solution."},{tip:"Use pruning (branch and bound)",desc:"In search algorithms, prun branches that cannot lead to an optimal solution."}].map((r,a)=>e.jsxs("div",{className:t(i(a+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsxs("p",{className:"font-semibold text-red-600 dark:text-red-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Underestimating exponential growth:"}),` Many beginners think 2²⁰ is "about 20", when it's actually 1,048,576. 2⁵⁰ is 1.1 × 10¹⁵ — impossible.`]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using exponential algorithms when DP works:"})," Naive Fibonacci (O(2ⁿ)) can be reduced to O(n) with DP. Always look for overlapping subproblems."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming exponential is only for very large n:"})," Even for n=30, 2³⁰ ≈ 1 billion operations — too slow for most applications."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing O(2ⁿ) with O(n²):"})," For n=100, n²=10,000, but 2¹⁰⁰ is astronomically larger (≈ 10³⁰). Exponential is much, much worse than quadratic."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that exponential algorithms can be optimized with memoization:"}),"Memoization turns exponential Fibonacci into O(n) by storing subproblem results.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Tuhina"})," once ran naive Fibonacci for n=50 and waited 10 minutes. Then she learned about memoization and got the result instantly."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use dynamic programming"})," to convert exponential problems to polynomial time."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use memoization"})," to avoid recomputing overlapping subproblems."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use pruning"})," to reduce the search space (e.g., alpha-beta pruning in game trees)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Know when to use approximation"})," — sometimes a near-optimal solution is good enough."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you identify O(2ⁿ) algorithms (branching recursion)?","✅ Do you know the classic examples (Fibonacci, Tower of Hanoi, subsets)?","✅ Do you understand why O(2ⁿ) becomes infeasible quickly?","✅ Can you distinguish O(2ⁿ) from O(n²)?","✅ Do you know how to optimize exponential algorithms (DP, memoization)?","✅ Can you compute 2ⁿ for typical input sizes?"].map((r,a)=>e.jsx("div",{className:t(i(a+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," In naive Fibonacci, how many calls are made for fib(5)? It's 15 calls. For fib(10), it's 177 calls. For fib(30), it's 2.6 million calls. That's exponential growth!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you add memoization to Fibonacci? The number of calls becomes O(n) — a huge improvement!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 30 students. If the principal wants to try all possible seating arrangements (30!), that's 2.65 × 10³² arrangements — impossible! This is why we use better scheduling algorithms."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Naive Fibonacci — Classic O(2ⁿ)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Naive Fibonacci has exponential complexity because each call branches into two calls. Shows the explosion in call count."}),e.jsx(o,{fileModule:u,title:"FibonacciExponential.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Subset Generation — O(2ⁿ) Subsets"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Generates all subsets of a set. There are exactly 2ⁿ subsets for n elements."}),e.jsx(o,{fileModule:y,title:"SubsetGeneration.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tower of Hanoi — O(2ⁿ) Moves"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"The Tower of Hanoi puzzle requires exactly 2ⁿ - 1 moves for n disks — exponential time."}),e.jsx(o,{fileModule:f,title:"TowerOfHanoi.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(h,{title:"O(2ⁿ) – Exponential Time — FAQs",questions:b})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:"Exponential time is the danger zone of algorithms. I emphasize to students that O(2ⁿ) is a red flag — if you see a recursive algorithm that branches into two or more calls, you need to be careful. The classic example is Fibonacci: the naive version is O(2ⁿ), but with memoization it becomes O(n). This shows the power of dynamic programming. I also use the Tower of Hanoi to illustrate exponential growth: 64 disks would take 5.8 × 10¹⁹ moves — impossible for any computer. Have students experiment with the call count for different values of n in the Fibonacci example — they'll see the explosion firsthand. Remind them that exponential algorithms are only useful for very small inputs (n ≤ 20) and that they should always look for polynomial alternatives."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 25 · O(2ⁿ) – Exponential Time · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeSlideUp_.*\\] {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),w=`import java.util.ArrayList;\r
import java.util.List;\r
\r
/**\r
 * Generates all permutations of an array — O(n!) time.\r
 * For n elements, there are n! permutations.\r
 */\r
public class PermutationGeneration {\r
    private static int permutationCount = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {1, 2, 3, 4}; // n=4 → 4! = 24 permutations\r
        System.out.println("Generating all permutations of: " + arrayToString(arr));\r
        System.out.println("Expected permutations: " + factorial(arr.length));\r
\r
        long start = System.nanoTime();\r
        List<int[]> permutations = generatePermutations(arr);\r
        long end = System.nanoTime();\r
\r
        System.out.println("Total permutations generated: " + permutations.size());\r
        System.out.println("Time: " + (end - start) + " ns");\r
        System.out.println("Time complexity: O(n!)");\r
\r
        // Show a few permutations\r
        System.out.println("\\nFirst 5 permutations:");\r
        for (int i = 0; i < Math.min(5, permutations.size()); i++) {\r
            int[] p = permutations.get(i);\r
            System.out.println("  " + arrayToString(p));\r
        }\r
        if (permutations.size() > 5) {\r
            System.out.println("  ...");\r
        }\r
\r
        // Show growth\r
        System.out.println("\\nNumber of permutations for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            System.out.println("n=" + i + " → " + factorial(i) + " permutations");\r
        }\r
        System.out.println("For n=10, 10! ≈ 3.6 million permutations — still feasible.");\r
        System.out.println("For n=20, 20! ≈ 2.4 × 10^18 permutations — impossible.");\r
    }\r
\r
    public static List<int[]> generatePermutations(int[] arr) {\r
        List<int[]> result = new ArrayList<>();\r
        permutationCount = 0;\r
        boolean[] used = new boolean[arr.length];\r
        int[] current = new int[arr.length];\r
        generate(arr, used, current, 0, result);\r
        return result;\r
    }\r
\r
    private static void generate(int[] arr, boolean[] used, int[] current, int pos, List<int[]> result) {\r
        if (pos == arr.length) {\r
            result.add(current.clone());\r
            permutationCount++;\r
            return;\r
        }\r
        for (int i = 0; i < arr.length; i++) {\r
            if (!used[i]) {\r
                used[i] = true;\r
                current[pos] = arr[i];\r
                generate(arr, used, current, pos + 1, result);\r
                used[i] = false;\r
            }\r
        }\r
    }\r
\r
    public static long factorial(int n) {\r
        long result = 1;\r
        for (int i = 2; i <= n; i++) result *= i;\r
        return result;\r
    }\r
\r
    public static String arrayToString(int[] arr) {\r
        StringBuilder sb = new StringBuilder("[");\r
        for (int i = 0; i < arr.length; i++) {\r
            sb.append(arr[i]);\r
            if (i < arr.length - 1) sb.append(", ");\r
        }\r
        sb.append("]");\r
        return sb.toString();\r
    }\r
}`,j=`/**\r
 * Demonstrates factorial growth compared to exponential and quadratic growth.\r
 * Shows why O(n!) is the worst common complexity.\r
 */\r
public class FactorialTimeDemo {\r
    public static void main(String[] args) {\r
        System.out.println("n\\t\\tn²\\t\\t2ⁿ\\t\\tn!\\t\\tfeasible?");\r
        System.out.println("---------------------------------------------------------------");\r
\r
        for (int n = 1; n <= 12; n++) {\r
            long nSquared = (long)n * n;\r
            long twoPowN = 1L << n; // 2^n\r
            long factorial = factorial(n);\r
\r
            String feasible;\r
            if (n <= 7) feasible = "✅ instant";\r
            else if (n <= 10) feasible = "⚡ feasible";\r
            else feasible = "❌ impossible";\r
\r
            System.out.printf("%d\\t\\t%d\\t\\t%d\\t\\t%d\\t\\t%s\\n",\r
                n, nSquared, twoPowN, factorial, feasible);\r
        }\r
\r
        System.out.println("\\nFor n=20, 20! ≈ 2.4 × 10^18 — this is more than the number of");\r
        System.out.println("seconds since the Big Bang (~10^17 seconds).");\r
        System.out.println("This is why O(n!) is considered 'intractable'.");\r
    }\r
\r
    public static long factorial(int n) {\r
        long result = 1;\r
        for (int i = 2; i <= n; i++) result *= i;\r
        return result;\r
    }\r
}`,k=`/**\r
 * Traveling Salesman Problem — Brute Force (O(n!))\r
 * Tries all possible routes (permutations) to find the shortest path.\r
 * Only feasible for n ≤ 10.\r
 */\r
public class TSPBruteForce {\r
    private static int bestDistance = Integer.MAX_VALUE;\r
    private static int[] bestRoute;\r
\r
    public static void main(String[] args) {\r
        // Distance matrix (symmetric) for 5 cities\r
        int[][] dist = {\r
            {0, 10, 15, 20, 25},\r
            {10, 0, 35, 25, 30},\r
            {15, 35, 0, 30, 20},\r
            {20, 25, 30, 0, 40},\r
            {25, 30, 20, 40, 0}\r
        };\r
\r
        int n = dist.length;\r
        System.out.println("TSP Brute Force (O(n!))");\r
        System.out.println("Number of cities: " + n);\r
        System.out.println("Expected routes: " + factorial(n) + " permutations");\r
\r
        long start = System.nanoTime();\r
        int[] cities = new int[n];\r
        for (int i = 0; i < n; i++) cities[i] = i;\r
        boolean[] used = new boolean[n];\r
        int[] current = new int[n];\r
        bestDistance = Integer.MAX_VALUE;\r
        bestRoute = null;\r
\r
        permute(dist, cities, used, current, 0);\r
\r
        long end = System.nanoTime();\r
\r
        System.out.println("Best distance: " + bestDistance);\r
        System.out.print("Best route: ");\r
        if (bestRoute != null) {\r
            for (int city : bestRoute) System.out.print(city + " ");\r
            System.out.println();\r
        }\r
        System.out.println("Time: " + (end - start) + " ns");\r
        System.out.println("Time complexity: O(n!)");\r
\r
        // Show growth\r
        System.out.println("\\nRoutes for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            System.out.println("n=" + i + " → " + factorial(i) + " routes");\r
        }\r
        System.out.println("For n=10, 10! = 3.6 million routes — still feasible.");\r
        System.out.println("For n=15, 15! ≈ 1.3 × 10^12 routes — too many.");\r
    }\r
\r
    public static void permute(int[][] dist, int[] cities, boolean[] used, int[] current, int pos) {\r
        if (pos == cities.length) {\r
            // Calculate total distance\r
            int total = 0;\r
            for (int i = 0; i < cities.length - 1; i++) {\r
                total += dist[current[i]][current[i + 1]];\r
            }\r
            // Return to start\r
            total += dist[current[cities.length - 1]][current[0]];\r
            if (total < bestDistance) {\r
                bestDistance = total;\r
                bestRoute = current.clone();\r
            }\r
            return;\r
        }\r
\r
        for (int i = 0; i < cities.length; i++) {\r
            if (!used[i]) {\r
                used[i] = true;\r
                current[pos] = cities[i];\r
                permute(dist, cities, used, current, pos + 1);\r
                used[i] = false;\r
            }\r
        }\r
    }\r
\r
    public static long factorial(int n) {\r
        long result = 1;\r
        for (int i = 2; i <= n; i++) result *= i;\r
        return result;\r
    }\r
}`,N=[{question:"What does O(n!) mean in time complexity?",shortAnswer:"Factorial time — the runtime grows as n! (n factorial).",explanation:"n! = n × (n-1) × ... × 1. It grows even faster than 2ⁿ and is the worst common complexity.",hint:"Think of all permutations of n elements.",level:"basic",codeExample:"// generating all permutations"},{question:"What is an example of an O(n!) algorithm?",shortAnswer:"Brute-force Traveling Salesman Problem (TSP), generating all permutations.",explanation:"These algorithms try every possible ordering of n elements.",hint:"Permutation problems.",level:"basic",codeExample:"// TSP brute force"},{question:"How many permutations of n items are there?",shortAnswer:"n! permutations.",explanation:"There are n choices for the first position, (n-1) for the second, etc.",hint:"Factorial.",level:"basic",codeExample:"// n! permutations"},{question:"Why is O(n!) worse than O(2ⁿ)?",shortAnswer:"Because n! grows faster than 2ⁿ for n > 3.",explanation:"For n=10, 2¹⁰=1024, 10!≈3.6×10⁶. For larger n, the gap widens.",hint:"Compare growth rates.",level:"intermediate",codeExample:"// n! >> 2^n for large n"},{question:"What is the time complexity of generating all permutations of an array?",shortAnswer:"O(n!) — factorial time.",explanation:"There are n! permutations to generate.",hint:"All arrangements.",level:"intermediate",codeExample:"// all permutations O(n!)"},{question:"Is O(n!) feasible for n=10?",shortAnswer:"Yes, 10! = 3,628,800 — manageable.",explanation:"3.6 million operations is feasible in a fraction of a second.",hint:"10! ≈ 3.6 million.",level:"basic",codeExample:"// 10! = 3,628,800"},{question:"Is O(n!) feasible for n=20?",shortAnswer:"No, 20! ≈ 2.4 × 10¹⁸ — impossible.",explanation:"2.4 quintillion operations is far beyond any computer's capability.",hint:"Astronomically large.",level:"intermediate",codeExample:"// 20! = 2.43e18"},{question:"What is the time complexity of the brute-force TSP?",shortAnswer:"O(n!) — factorial time.",explanation:"There are n! possible routes to check.",hint:"All permutations of cities.",level:"intermediate",codeExample:"// TSP brute force O(n!)"},{question:"Can DP improve TSP complexity?",shortAnswer:"Yes, DP gives O(n²·2ⁿ), which is still exponential but better than O(n!).",explanation:"DP stores states of subsets, reducing the search space.",hint:"Held-Karp algorithm.",level:"advanced",codeExample:"// DP TSP O(n²·2ⁿ)"},{question:"What is the time complexity of the n-queens problem (backtracking)?",shortAnswer:"O(n!) in the worst case.",explanation:"Backtracking can explore all placements, which is O(n!).",hint:"Worst-case.",level:"advanced",codeExample:"// n-queens worst O(n!)"},{question:"What is the time complexity of the assignment problem (brute force)?",shortAnswer:"O(n!) — trying all assignments.",explanation:"There are n! ways to assign n tasks to n workers.",hint:"All matchings.",level:"advanced",codeExample:"// assignment brute force O(n!)"},{question:"What is the time complexity of determinant (naive Laplace expansion)?",shortAnswer:"O(n!) — factorial time.",explanation:"Laplace expansion recursively computes determinants in O(n!) time.",hint:"Naive determinant.",level:"advanced",codeExample:"// determinant O(n!)"},{question:"How does factorial growth compare to exponential growth for n=5?",shortAnswer:"5! = 120, 2⁵ = 32 — factorial is larger.",explanation:"Factorial overtakes exponential at n=4? 4! = 24, 2⁴ = 16. For n≥4, n! > 2ⁿ.",hint:"Factorial wins.",level:"basic",codeExample:"// 5! = 120 > 32"},{question:"Can O(n!) algorithms be parallelized effectively?",shortAnswer:"Not effectively; parallelization gives a constant factor speedup, not exponential.",explanation:"Even with 1000 processors, you can only handle slightly larger n.",hint:"Limited improvement.",level:"advanced",codeExample:"// Not a solution."},{question:"What is the time complexity of the traveling salesman problem using DP?",shortAnswer:"O(n²·2ⁿ) — still exponential, but much better than O(n!).",explanation:"Held-Karp algorithm is O(n²·2ⁿ).",hint:"DP TSP.",level:"advanced",codeExample:"// O(n²·2ⁿ)"},{question:"What is the space complexity of DP TSP?",shortAnswer:"O(n·2ⁿ) — stores DP table for all subsets.",explanation:"The table size is n × 2ⁿ.",hint:"Space is exponential.",level:"advanced",codeExample:"// O(n·2ⁿ)"},{question:"Why do we study O(n!) if it's so impractical?",shortAnswer:"To understand the limits of brute-force and to motivate better algorithms.",explanation:"Knowing O(n!) helps us recognize when we need heuristics or approximations.",hint:"Motivation for optimization.",level:"basic",codeExample:"// Educational purpose."},{question:"What is the time complexity of finding the shortest Hamiltonian path (brute force)?",shortAnswer:"O(n!) — same as TSP.",explanation:"You need to try all permutations of vertices.",hint:"All paths.",level:"advanced",codeExample:"// Hamiltonian path O(n!)"},{question:"What is the time complexity of generating all permutations with duplicates?",shortAnswer:"O(n!) in the worst case, but fewer if duplicates exist.",explanation:"Duplicates reduce the number of unique permutations.",hint:"Unique permutations.",level:"intermediate",codeExample:"// fewer if duplicates"},{question:"Can O(n!) be reduced to O(n·2ⁿ) for TSP?",shortAnswer:"Yes, using DP (Held-Karp).",explanation:"DP trades space for time.",hint:"DP optimization.",level:"advanced",codeExample:"// Held-Karp"},{question:"What is the time complexity of the brute-force subset sum?",shortAnswer:"O(2ⁿ) — exponential, not factorial.",explanation:"Subset sum checks all subsets (2ⁿ), not permutations.",hint:"Subsets not permutations.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the time complexity of the brute-force knapsack?",shortAnswer:"O(2ⁿ) — exponential.",explanation:"Checks all subsets of items.",hint:"Subsets.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the time complexity of the traveling salesman with nearest neighbor heuristic?",shortAnswer:"O(n²) — polynomial.",explanation:"Heuristic algorithms are polynomial and give good approximations.",hint:"Approximation.",level:"advanced",codeExample:"// O(n²)"},{question:"Can we solve TSP for n=100 exactly?",shortAnswer:"No, exact solution is impossible for n=100 with current algorithms.",explanation:"TSP is NP-hard; exact solution requires exponential time.",hint:"NP-hard.",level:"advanced",codeExample:"// Not possible."},{question:"What is the time complexity of the Hungarian algorithm for assignment?",shortAnswer:"O(n³) — polynomial.",explanation:"The Hungarian algorithm solves the assignment problem in polynomial time.",hint:"Assignment solved in O(n³).",level:"advanced",codeExample:"// Hungarian O(n³)"},{question:"Why is O(n!) considered intractable?",shortAnswer:"Because it grows faster than any polynomial and even faster than 2ⁿ.",explanation:"For n=30, 30! ≈ 2.6×10³² — impossible.",hint:"Unimaginably large.",level:"basic",codeExample:"// intractable"},{question:"What is the time complexity of the brute-force graph coloring?",shortAnswer:"O(kⁿ) — where k is the number of colors. For k=2, it's O(2ⁿ) — exponential, not factorial.",explanation:"Graph coloring checks kⁿ assignments, not permutations.",hint:"Not factorial.",level:"advanced",codeExample:"// O(kⁿ)"},{question:"What is the time complexity of the naive determinant using Cramer's rule?",shortAnswer:"O(n! · n²) — worse.",explanation:"Cramer's rule involves n+1 determinants, each O(n!), so O(n!·n²).",hint:"Even worse.",level:"advanced",codeExample:"// O(n!·n²)"},{question:"How many seconds would it take to compute 15! operations at 1 GHz?",shortAnswer:"15! ≈ 1.3×10¹² operations. At 1 GHz (10⁹ ops/s), it would take ~1300 seconds ≈ 22 minutes.",explanation:"15! is feasible, but 20! is not.",hint:"Calculate.",level:"intermediate",codeExample:"// 15! ≈ 1.3e12"},{question:"What is the time complexity of the brute-force n-queens?",shortAnswer:"O(n!) in the worst case.",explanation:"The backtracking algorithm can explore all placements in the worst case.",hint:"Worst-case.",level:"advanced",codeExample:"// O(n!)"},{question:"What is the time complexity of the traveling salesman with branch and bound?",shortAnswer:"Usually much less than O(n!) in practice, but worst-case is O(n!).",explanation:"Branch and bound prunes many branches, but worst-case is still factorial.",hint:"Pruning.",level:"advanced",codeExample:"// Branch and bound"}],S=()=>{const[s,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 26"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Complexity Classes"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"O(n!) – Factorial Time"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["The ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"worst of the worst"})," — algorithms that grow faster than exponential, only feasible for the tiniest inputs."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," What is O(n!) – Factorial Time?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"O(n!)"}),` — pronounced "order n factorial" — means the algorithm's runtime grows as the `,e.jsx("strong",{children:"factorial"})," of the input size: n! = n × (n-1) × (n-2) × ... × 1. This is the ",e.jsx("strong",{children:"worst"})," of all common complexity classes, growing even faster than exponential (2ⁿ)."]}),e.jsxs("p",{children:["Factorial time algorithms typically involve ",e.jsx("strong",{children:"generating all permutations"})," of a set, or solving problems by ",e.jsx("strong",{children:"trying every possible ordering"}),". Classic examples include the brute-force Traveling Salesman Problem (TSP), generating all permutations of an array, and the n-queens problem (in the worst case)."]}),e.jsx("p",{children:"Think of it like arranging books on a shelf: for 5 books, there are 120 arrangements. For 10 books, there are 3,628,800 arrangements. For 20 books, there are over 2.4 × 10¹⁸ — more than the number of seconds since the Big Bang! That's factorial growth."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common O(n!) Operations"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"🔀",title:"Permutation Generation",desc:"Generating all possible orderings of n elements — exactly n! permutations.",example:"for each permutation of {1,2,...,n}"},{icon:"🗺️",title:"Traveling Salesman (Brute Force)",desc:"Checking all possible routes (n! permutations) to find the shortest.",example:"bruteForceTSP(distances);"},{icon:"👑",title:"N-Queens (Worst Case)",desc:"Backtracking can be O(n!) in the worst case (all placements).",example:"nQueens(n);"},{icon:"🧩",title:"Assignment Problem (Brute Force)",desc:"Trying all possible assignments of n tasks to n workers.",example:"allAssignments();"},{icon:"🔢",title:"Determinant Calculation (Naive)",desc:"Naive determinant using Laplace expansion is O(n!).",example:"determinant(matrix);"},{icon:"🧮",title:"Brute-force Search in Permutation Space",desc:"Problems that require checking all possible orderings.",example:"allHamiltonianPaths();"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsx("div",{className:"text-2xl mb-1",children:r.icon}),e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-gray-100",children:r.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc}),e.jsx("p",{className:"text-xs font-mono text-red-600 dark:text-red-400 mt-1",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Visual Intuition: Factorial Explosion"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Factorial growth",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow26",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsxs("g",{stroke:"#d1d5db",strokeWidth:"0.5",opacity:"0.3",className:"dark:stroke-gray-700",children:[e.jsx("line",{x1:"60",y1:"50",x2:"760",y2:"50"}),e.jsx("line",{x1:"60",y1:"100",x2:"760",y2:"100"}),e.jsx("line",{x1:"60",y1:"150",x2:"760",y2:"150"}),e.jsx("line",{x1:"60",y1:"200",x2:"760",y2:"200"}),e.jsx("line",{x1:"60",y1:"250",x2:"760",y2:"250"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"300"}),e.jsx("line",{x1:"207",y1:"50",x2:"207",y2:"300"}),e.jsx("line",{x1:"354",y1:"50",x2:"354",y2:"300"}),e.jsx("line",{x1:"501",y1:"50",x2:"501",y2:"300"}),e.jsx("line",{x1:"648",y1:"50",x2:"648",y2:"300"})]}),e.jsx("line",{x1:"60",y1:"280",x2:"760",y2:"280",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"280",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("text",{x:"400",y:"310",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",children:"n"}),e.jsx("text",{x:"20",y:"180",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",transform:"rotate(-90,20,180)",children:"Operations"}),e.jsx("path",{d:"M60 270 L80 265 L100 255 L120 235 L140 200 L160 150 L180 90 L200 55 L220 50 L240 50 L260 50 L280 50 L300 50 L320 50 L340 50 L360 50 L380 50 L400 50 L420 50 L440 50 L460 50 L480 50 L500 50 L520 50 L540 50 L560 50 L580 50 L600 50 L620 50 L640 50 L660 50 L680 50 L700 50 L720 50 L740 50 L760 50",fill:"none",stroke:"#f87171",strokeWidth:"3",strokeLinecap:"round",strokeDasharray:"8 4"}),e.jsx("text",{x:"770",y:"55",fontSize:"12",fill:"#f87171",fontWeight:"bold",children:"O(n!)"}),e.jsxs("circle",{cx:"300",cy:"55",r:"8",fill:"#f87171",children:[e.jsx("animate",{attributeName:"cx",values:"60;700;60",dur:"6s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"cy",values:"270;50;270",dur:"6s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"80",y:"275",fontSize:"10",fill:"#6b7280",children:"n=1"}),e.jsx("text",{x:"110",y:"260",fontSize:"10",fill:"#6b7280",children:"n=2"}),e.jsx("text",{x:"140",y:"235",fontSize:"10",fill:"#6b7280",children:"n=3"}),e.jsx("text",{x:"180",y:"195",fontSize:"10",fill:"#6b7280",children:"n=4"}),e.jsx("text",{x:"220",y:"100",fontSize:"10",fill:"#6b7280",children:"n=5"}),e.jsx("text",{x:"260",y:"60",fontSize:"10",fill:"#6b7280",children:"n=6"}),e.jsx("text",{x:"320",y:"55",fontSize:"10",fill:"#6b7280",children:"n≥7"}),e.jsx("path",{d:"M60 270 L760 50 L760 280 L60 280 Z",fill:"url(#factGrad)",opacity:"0.15"}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"factGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#f87171",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#f87171",stopOpacity:"0.0"})]})})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"O(n!) grows even faster than O(2ⁿ). For n=10, 10! ≈ 3.6 × 10⁶, while 2¹⁰ = 1024. For n=20, 20! ≈ 2.4 × 10¹⁸ — astronomical. Factorial algorithms are only useful for n ≤ 10."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Comparison: n! vs 2ⁿ vs n²"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"n"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"n²"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"2ⁿ"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"n!"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Feasibility"})]})}),e.jsx("tbody",{children:[["1","1","2","1","Instant"],["3","9","8","6","Instant"],["5","25","32","120","Instant"],["7","49","128","5040","Instant"],["10","100","1024","3,628,800","~0.1s"],["12","144","4096","479,001,600","~1s"],["15","225","32,768","1.3×10¹²","~1 day"],["20","400","1,048,576","2.4×10¹⁸","Impossible"]].map(([r,a,x,d,g],p)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-mono",children:r}),e.jsx("td",{className:"px-4 py-2 font-mono",children:a}),e.jsx("td",{className:"px-4 py-2 font-mono",children:x}),e.jsx("td",{className:"px-4 py-2 font-mono",children:d}),e.jsx("td",{className:t("px-4 py-2",p<4?"text-emerald-600 dark:text-emerald-400":p<6?"text-amber-600 dark:text-amber-400":"text-red-600 dark:text-red-400"),children:g})]},p))})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Factorial time is the worst common complexity. For n > 10, it becomes infeasible quickly."})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Traveling Salesman:"})," ","A salesman must visit 10 cities and wants the shortest route. Brute force checking all 10! = 3.6 million routes — feasible once. For 20 cities, 20! ≈ 2.4 × 10¹⁸ — impossible."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"DNA Sequencing:"})," ","Trying all possible orderings of DNA fragments to assemble a sequence — for 10 fragments, 10! = 3.6 million possibilities; for 20, it's impossible."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Scheduling:"})," ","Assigning 15 employees to 15 different shifts by trying all assignments — 15! = 1.3 × 10¹² possibilities — too many."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Debangshu"})," wants to arrange 10 students in a line for a photo. There are 10! = 3.6 million arrangements. If he tries them all, it'll take a while!"]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Avoid O(n!) at all costs",desc:"For n > 10, O(n!) is completely infeasible. Look for better algorithms."},{tip:"Use approximation algorithms",desc:"For TSP, use heuristics like nearest neighbor or genetic algorithms."},{tip:"Use dynamic programming for TSP",desc:"The DP solution for TSP is O(n²·2ⁿ), which is better than O(n!) for large n."},{tip:"Consider branch and bound",desc:"Prune branches that cannot lead to a better solution, reducing effective search space."}].map((r,a)=>e.jsxs("div",{className:t(i(a+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsxs("p",{className:"font-semibold text-red-600 dark:text-red-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Underestimating factorial growth:"})," 20! ≈ 2.4 × 10¹⁸ — that's 2.4 quintillion. For perspective, there are about 10¹⁷ seconds since the Big Bang. 20! is 24 times that!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing n! with 2ⁿ:"})," n! grows much faster. For n=10, 2¹⁰=1024, 10!=3.6×10⁶. For n=20, 2²⁰≈1×10⁶, 20!≈2.4×10¹⁸."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using O(n!) when O(n·2ⁿ) is possible:"})," DP for TSP reduces complexity from O(n!) to O(n²·2ⁿ), which is still exponential but much better."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming recursion for permutations is always O(n!):"})," It is O(n!) for generating all permutations, but you can often avoid generating all by using heuristics."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using pruning:"})," In backtracking algorithms, pruning can reduce the effective complexity significantly, sometimes making them feasible for n=20 or more.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Swadeep"})," once tried to generate all permutations of 15 elements and ran out of memory. He learned to use backtracking with pruning instead."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Avoid generating all permutations"})," — use backtracking with pruning instead."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use dynamic programming"})," for combinatorial optimization (e.g., TSP)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use approximation algorithms"})," when exact solutions are not required."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use branch and bound"})," to prune the search space in backtracking."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you identify O(n!) algorithms (permutation problems)?","✅ Do you know the classic examples (TSP, permutations, n-queens)?","✅ Do you understand why O(n!) is even worse than O(2ⁿ)?","✅ Can you distinguish O(n!) from O(2ⁿ) and O(n²)?","✅ Do you know when O(n!) is feasible (n ≤ 10)?","✅ Can you think of better alternatives (DP, heuristics, pruning)?"].map((r,a)=>e.jsx("div",{className:t(i(a+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," 5! = 120, 6! = 720, 7! = 5040. How does the growth compare to doubling? 2⁵ = 32, 2⁶ = 64, 2⁷ = 128. Factorial is much faster!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use dynamic programming for TSP instead of brute force? The complexity becomes O(n²·2ⁿ), which is still exponential but much better than O(n!)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 8 students. The principal wants to arrange them in all possible ways for a group photo. That's 8! = 40,320 arrangements. Feasible! But for 15 students, it's 1.3 trillion arrangements — impossible."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Permutation Generation — O(n!) Time"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Generates all permutations of an array. There are exactly n! permutations."}),e.jsx(o,{fileModule:w,title:"PermutationGeneration.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Factorial Time Demo — Growth Comparison"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares factorial growth with exponential and quadratic growth for various n."}),e.jsx(o,{fileModule:j,title:"FactorialTimeDemo.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Traveling Salesman (Brute Force) — O(n!)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Brute-force solution for TSP that tries all permutations of cities — O(n!) time."}),e.jsx(o,{fileModule:k,title:"TSPBruteForce.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(h,{title:"O(n!) – Factorial Time — FAQs",questions:N})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:"O(n!) is the worst-case complexity you'll encounter in algorithm analysis. I tell my students: 'If you see n!, run away!' But seriously, understanding factorial growth is important because it demonstrates why we need better algorithms. The Traveling Salesman Problem is the classic example — brute force is O(n!), but with dynamic programming it's O(n²·2ⁿ), and with heuristics it's even better. Have students calculate 10! and compare it to 2¹⁰ and 10². They'll see the astronomical difference. Also, emphasize that for n > 10, O(n!) is completely impractical, so we must use approximation or heuristic methods. This topic is a great lead-in to discussions about NP-hard problems."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 26 · O(n!) – Factorial Time · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeSlideUp_.*\\] {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `})]})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),O=`/**\r
 * Binary Search — Iterative Implementation\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(1)\r
 */\r
public class BinarySearchIterative {\r
    public static void main(String[] args) {\r
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};\r
        int target = 13;\r
\r
        System.out.println("Array: " + java.util.Arrays.toString(arr));\r
        System.out.println("Searching for: " + target);\r
\r
        int index = binarySearch(arr, target);\r
\r
        if (index != -1) {\r
            System.out.println("Found at index " + index);\r
        } else {\r
            System.out.println("Not found.");\r
        }\r
\r
        // Show steps for different targets\r
        System.out.println("\\nSearching for different targets:");\r
        for (int t : new int[]{1, 11, 21, 25}) {\r
            int idx = binarySearchWithSteps(arr, t);\r
            System.out.println("Target " + t + " found at index " + idx);\r
        }\r
    }\r
\r
    // Iterative binary search with overflow-safe mid calculation\r
    public static int binarySearch(int[] arr, int target) {\r
        int low = 0;\r
        int high = arr.length - 1;\r
\r
        while (low <= high) {\r
            // Avoid overflow: low + (high - low) / 2\r
            int mid = low + (high - low) / 2;\r
\r
            if (arr[mid] == target) {\r
                return mid;\r
            } else if (arr[mid] < target) {\r
                low = mid + 1;\r
            } else {\r
                high = mid - 1;\r
            }\r
        }\r
        return -1;\r
    }\r
\r
    // Version that counts steps\r
    public static int binarySearchWithSteps(int[] arr, int target) {\r
        int low = 0;\r
        int high = arr.length - 1;\r
        int steps = 0;\r
\r
        while (low <= high) {\r
            steps++;\r
            int mid = low + (high - low) / 2;\r
            if (arr[mid] == target) {\r
                System.out.println("  Found in " + steps + " steps.");\r
                return mid;\r
            } else if (arr[mid] < target) {\r
                low = mid + 1;\r
            } else {\r
                high = mid - 1;\r
            }\r
        }\r
        System.out.println("  Not found after " + steps + " steps.");\r
        return -1;\r
    }\r
}`,T=`/**\r
 * Binary Search — Recursive Implementation\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) due to recursion stack\r
 */\r
public class BinarySearchRecursive {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};\r
        int target = 13;\r
\r
        System.out.println("Array: " + java.util.Arrays.toString(arr));\r
        System.out.println("Searching for: " + target);\r
\r
        callCount = 0;\r
        int index = binarySearch(arr, target, 0, arr.length - 1);\r
\r
        if (index != -1) {\r
            System.out.println("Found at index " + index);\r
        } else {\r
            System.out.println("Not found.");\r
        }\r
        System.out.println("Number of recursive calls: " + callCount);\r
\r
        // Show recursion depth\r
        System.out.println("\\nRecursion depth for n=" + arr.length + ": " + (int)(Math.log(arr.length) / Math.log(2)) + " levels");\r
        System.out.println("Space complexity: O(log n) due to stack.");\r
    }\r
\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        callCount++;\r
\r
        // Base case: element not found\r
        if (low > high) {\r
            return -1;\r
        }\r
\r
        int mid = low + (high - low) / 2;\r
\r
        // Base case: found\r
        if (arr[mid] == target) {\r
            return mid;\r
        }\r
\r
        // Recursive cases\r
        if (arr[mid] < target) {\r
            return binarySearch(arr, target, mid + 1, high);\r
        } else {\r
            return binarySearch(arr, target, low, mid - 1);\r
        }\r
    }\r
}`,A=`/**\r
 * Compares Binary Search (O(log n)) with Linear Search (O(n)).\r
 * Shows the dramatic difference in steps for large inputs.\r
 */\r
public class BinarySearchAnalysis {\r
    public static void main(String[] args) {\r
        int[] sizes = {10, 100, 1000, 10000, 100000, 1000000, 10000000};\r
\r
        System.out.println("n\\t\\tBinary Search (log₂ n)\\tLinear Search (n)");\r
        System.out.println("---------------------------------------------------------");\r
\r
        for (int n : sizes) {\r
            int binarySteps = (int)(Math.log(n) / Math.log(2)) + 1;\r
            int linearSteps = n;\r
            System.out.printf("%d\\t\\t%d\\t\\t\\t%d\\n", n, binarySteps, linearSteps);\r
        }\r
\r
        System.out.println("\\nFor n = 1,000,000:");\r
        System.out.println("Binary search: ~20 comparisons");\r
        System.out.println("Linear search: 1,000,000 comparisons");\r
        System.out.println("Binary search is 50,000x faster!");\r
\r
        // Simulate actual search on a large array\r
        System.out.println("\\nSimulating search on array of 1,000,000 elements:");\r
        int[] arr = new int[1_000_000];\r
        for (int i = 0; i < arr.length; i++) arr[i] = i;\r
\r
        // Binary search\r
        long start = System.nanoTime();\r
        int result = BinarySearchIterative.binarySearch(arr, 999_999);\r
        long end = System.nanoTime();\r
        System.out.println("Binary search time: " + (end - start) + " ns");\r
\r
        // Linear search\r
        start = System.nanoTime();\r
        result = linearSearch(arr, 999_999);\r
        end = System.nanoTime();\r
        System.out.println("Linear search time: " + (end - start) + " ns");\r
    }\r
\r
    public static int linearSearch(int[] arr, int target) {\r
        for (int i = 0; i < arr.length; i++) {\r
            if (arr[i] == target) return i;\r
        }\r
        return -1;\r
    }\r
}`,q=[{question:"What is the time complexity of binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"Each step halves the search space, so the number of comparisons is log₂(n).",hint:"Halving the input each step.",level:"basic",codeExample:"// binary search O(log n)"},{question:"What is the recurrence relation for binary search?",shortAnswer:"T(n) = T(n/2) + O(1), T(1) = O(1)",explanation:"Each call halves the input and does constant work.",hint:"Halving recurrence.",level:"intermediate",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the best-case time complexity of binary search?",shortAnswer:"Ω(1) — constant time.",explanation:"If the target is at the middle, it's found in the first comparison.",hint:"Target at mid.",level:"basic",codeExample:"// arr[mid] == target → Ω(1)"},{question:"What is the worst-case time complexity of binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"In the worst case, you need to halve the array until one element remains.",hint:"Target at end or not found.",level:"basic",codeExample:"// O(log n)"},{question:"What is the average-case time complexity of binary search?",shortAnswer:"Θ(log n) — logarithmic time.",explanation:"On average, the target is found after about log₂(n) comparisons.",hint:"Average is also logarithmic.",level:"intermediate",codeExample:"// Θ(log n)"},{question:"What is the space complexity of iterative binary search?",shortAnswer:"O(1) — constant space.",explanation:"It uses only a few variables (low, high, mid).",hint:"No recursion stack.",level:"intermediate",codeExample:"// O(1) space"},{question:"What is the space complexity of recursive binary search?",shortAnswer:"O(log n) — due to recursion stack.",explanation:"The recursion depth is O(log n), so stack space is O(log n).",hint:"Recursion depth.",level:"intermediate",codeExample:"// O(log n) space"},{question:"Why does binary search require a sorted array?",shortAnswer:"Because it relies on the ordering to decide which half to discard.",explanation:"If the array is not sorted, you can't guarantee that the target is in one half.",hint:"Ordering is essential.",level:"basic",codeExample:"// array must be sorted"},{question:"How many comparisons does binary search need for n=1,000,000?",shortAnswer:"At most 20 comparisons.",explanation:"log₂(1,000,000) ≈ 20.",hint:"2^20 ≈ 1,048,576.",level:"basic",codeExample:"// ~20 comparisons"},{question:"How do you avoid integer overflow in mid calculation?",shortAnswer:"Use mid = low + (high - low) / 2 instead of (low + high) / 2.",explanation:"low + high can overflow for large arrays; the difference approach is safe.",hint:"Safe mid calculation.",level:"intermediate",codeExample:"// mid = low + (high - low) / 2"},{question:"What is the difference between iterative and recursive binary search?",shortAnswer:"Iterative uses O(1) space; recursive uses O(log n) space for the stack.",explanation:"Both have O(log n) time, but space differs.",hint:"Space complexity difference.",level:"intermediate",codeExample:"// iterative O(1), recursive O(log n)"},{question:"Can binary search be used on a linked list?",shortAnswer:"Not efficiently — binary search requires O(1) random access, which arrays provide.",explanation:"Linked lists require O(n) to access the middle, making binary search O(n) instead of O(log n).",hint:"Random access needed.",level:"intermediate",codeExample:"// Use arrays, not linked lists"},{question:"What is the lower bound for comparison-based search?",shortAnswer:"Ω(log n) — the same as binary search.",explanation:"Binary search achieves the optimal lower bound for comparison-based search in a sorted array.",hint:"Optimal.",level:"advanced",codeExample:"// Ω(log n) lower bound"},{question:"How does binary search handle duplicates?",shortAnswer:"It finds one occurrence; for first/last occurrence, you need to modify the algorithm.",explanation:"Standard binary search stops at any match; to find the first or last, you continue searching.",hint:"Duplicates.",level:"advanced",codeExample:"// first/last occurrence"},{question:"What is the time complexity of finding the first occurrence in a sorted array with duplicates?",shortAnswer:"O(log n) — still logarithmic.",explanation:"You continue searching left after finding a match.",hint:"Continue searching left.",level:"advanced",codeExample:"// first occurrence O(log n)"},{question:"What is the time complexity of finding the last occurrence in a sorted array with duplicates?",shortAnswer:"O(log n) — still logarithmic.",explanation:"You continue searching right after finding a match.",hint:"Continue searching right.",level:"advanced",codeExample:"// last occurrence O(log n)"},{question:"Can binary search be used on a rotated sorted array?",shortAnswer:"Yes, with modifications to handle the rotation.",explanation:"You need to check which part is sorted and search accordingly.",hint:"Modified binary search.",level:"advanced",codeExample:"// search in rotated sorted array"},{question:"What is the time complexity of searching in a rotated sorted array?",shortAnswer:"O(log n) — with modified binary search.",explanation:"The rotation adds a check, but time remains logarithmic.",hint:"Still O(log n).",level:"advanced",codeExample:"// O(log n)"},{question:"What is the time complexity of Java's Arrays.binarySearch()?",shortAnswer:"O(log n) — it uses the standard binary search algorithm.",explanation:"It's optimized and handles edge cases.",hint:"Built-in binary search.",level:"basic",codeExample:"// Arrays.binarySearch(arr, key)"},{question:"What does Arrays.binarySearch() return when the element is not found?",shortAnswer:"-(insertion point) - 1, where insertion point is the index where the element would be inserted.",explanation:"This allows you to find where to insert the element to maintain sorted order.",hint:"Negative value.",level:"intermediate",codeExample:"// returns -(insertionPoint) - 1"},{question:"What is the time complexity of binary search compared to linear search?",shortAnswer:"Binary search is O(log n), linear search is O(n) — much faster for large n.",explanation:"For n=1,000,000, binary search uses 20 comparisons, linear search uses 1,000,000.",hint:"Much faster.",level:"basic",codeExample:"// O(log n) vs O(n)"},{question:"Can binary search be used for floating-point numbers?",shortAnswer:"Yes, binary search works for any comparable data type.",explanation:"Arrays of double or float can be searched as long as they are sorted.",hint:"Any comparable type.",level:"intermediate",codeExample:"// double[] arr"},{question:"What is the time complexity of binary search on an array of size 2^n?",shortAnswer:"O(n) — because log₂(2^n) = n.",explanation:"The number of steps is equal to n.",hint:"n steps.",level:"intermediate",codeExample:"// n comparisons"},{question:"Can binary search be parallelized?",shortAnswer:"Yes, but it's not common because it's already logarithmic and parallelization adds overhead.",explanation:"You could search multiple ranges in parallel, but the overhead usually outweighs the benefit.",hint:"Not usually needed.",level:"advanced",codeExample:"// Not typical"},{question:"What is the time complexity of interpolation search?",shortAnswer:"O(log log n) average, O(n) worst-case.",explanation:"Interpolation search is faster on average for uniformly distributed data.",hint:"Better on average.",level:"advanced",codeExample:"// O(log log n) average"},{question:"How does binary search compare to hash table lookup?",shortAnswer:"Hash table lookup is O(1) average, but requires a hash function and more memory.",explanation:"Binary search is O(log n) and needs sorted data; hash tables are O(1) but use more memory.",hint:"Trade-off.",level:"intermediate",codeExample:"// HashMap get() O(1)"},{question:"What is the time complexity of binary search with a ternary search tree?",shortAnswer:"O(log n) — similar to binary search.",explanation:"Ternary search trees are used for string searching and have logarithmic height.",hint:"Logarithmic.",level:"advanced",codeExample:"// O(log n)"},{question:"What is the time complexity of exponential search?",shortAnswer:"O(log n) — finds the range first, then binary search.",explanation:"It doubles the index until the target is surpassed, then binary searches within the range.",hint:"O(log n).",level:"advanced",codeExample:"// exponential search O(log n)"},{question:"How many elements can be searched with 20 comparisons in binary search?",shortAnswer:"Up to 2^20 = 1,048,576 elements.",explanation:"With k comparisons, binary search can handle up to 2^k elements.",hint:"2^20 elements.",level:"basic",codeExample:"// 1,048,576 elements"},{question:"What is the time complexity of binary search in terms of Big-O?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The number of operations is proportional to log₂(n).",hint:"Logarithmic.",level:"basic",codeExample:"// O(log n)"},{question:"Why is binary search considered an optimal search algorithm for sorted arrays?",shortAnswer:"Because it achieves the theoretical lower bound of Ω(log n) for comparison-based search.",explanation:"No comparison-based search can do better than O(log n) on a sorted array.",hint:"Optimal lower bound.",level:"advanced",codeExample:"// Ω(log n) lower bound"}],E=()=>{const[s,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 27"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Algorithm Analysis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Binary Search Complexity Analysis"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["A deep dive into the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(log n)"})," ","complexity of binary search — the classic divide-and-conquer algorithm that changed how we think about search."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Binary Search?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Binary search"})," is a classic algorithm for finding a target value in a",e.jsx("strong",{children:"sorted array"}),". It works by repeatedly dividing the search interval in half: compare the target with the middle element, and if it's not found, eliminate the half where the target cannot be. This leads to a ",e.jsx("strong",{children:"logarithmic"})," time complexity: O(log n)."]}),e.jsx("p",{children:"The algorithm is simple yet powerful. It's used in many applications: searching in databases, finding elements in sorted lists, implementing `Arrays.binarySearch()` in Java, and more. It's also a foundational concept for understanding divide-and-conquer algorithms."}),e.jsx("p",{children:"Think of it like finding a word in a dictionary: you don't read every page; you open the book in the middle, compare the word, and decide whether to go left or right. With a dictionary of 1,000,000 words, you need only about 20 page turns. That's the magic of O(log n)."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Binary Search Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"Step 1: Initialize",desc:"Set low = 0, high = n-1 (the entire array range).",icon:"🔧"},{step:"Step 2: Calculate Mid",desc:"mid = (low + high) / 2. This is the middle index.",icon:"📐"},{step:"Step 3: Compare",desc:"If arr[mid] == target → found! If target < arr[mid] → search left. If target > arr[mid] → search right.",icon:"🔍"},{step:"Step 4: Repeat",desc:"Update low or high and repeat until found or low > high (not found).",icon:"🔄"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{case:"Best Case (Ω(1))",desc:"Target is at the middle of the array. Found in the first comparison.",example:"arr[mid] == target at first step."},{case:"Worst Case (O(log n))",desc:"Target is at the ends or not present. Need to halve until 1 element remains.",example:"log₂(n) comparisons needed."},{case:"Average Case (Θ(log n))",desc:"On average, the target is found after about log₂(n) comparisons.",example:"Expected comparisons ≈ log₂(n)."}].map((r,a)=>e.jsxs("div",{className:t(i(a+4),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:r.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Halving the Search Space"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full h-auto max-h-72",role:"img","aria-label":"Binary search visualization",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow27",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"30",textAnchor:"middle",fontSize:"14",fill:"#374151",className:"dark:fill-gray-300",children:"Sorted Array: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31"}),e.jsx("rect",{x:"80",y:"50",width:"640",height:"30",rx:"4",fill:"none",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"45",fontSize:"10",fill:"#818cf8",children:"low"}),e.jsx("text",{x:"720",y:"45",fontSize:"10",fill:"#818cf8",children:"high"}),e.jsx("text",{x:"400",y:"95",textAnchor:"middle",fontSize:"12",fill:"#6b7280",children:"Step 1: Search entire array"}),e.jsx("rect",{x:"80",y:"110",width:"640",height:"30",rx:"4",fill:"none",stroke:"#34d399",strokeWidth:"2"}),e.jsx("rect",{x:"360",y:"110",width:"20",height:"30",rx:"4",fill:"#34d399",opacity:"0.8"}),e.jsx("text",{x:"370",y:"130",textAnchor:"middle",fontSize:"10",fill:"white",fontWeight:"bold",children:"15"}),e.jsx("text",{x:"400",y:"155",textAnchor:"middle",fontSize:"12",fill:"#6b7280",children:"Step 2: Check mid = 15"}),e.jsx("rect",{x:"80",y:"170",width:"300",height:"30",rx:"4",fill:"none",stroke:"#f472b6",strokeWidth:"2"}),e.jsx("rect",{x:"360",y:"170",width:"360",height:"30",rx:"4",fill:"#f472b6",opacity:"0.3"}),e.jsx("text",{x:"230",y:"190",textAnchor:"middle",fontSize:"10",fill:"#f472b6",fontWeight:"bold",children:"Search left"}),e.jsx("text",{x:"400",y:"215",textAnchor:"middle",fontSize:"12",fill:"#6b7280",children:"Step 3: Target &lt 15 → search left half"}),e.jsx("rect",{x:"80",y:"230",width:"300",height:"30",rx:"4",fill:"none",stroke:"#fbbf24",strokeWidth:"2"}),e.jsx("rect",{x:"230",y:"230",width:"20",height:"30",rx:"4",fill:"#fbbf24",opacity:"0.8"}),e.jsx("text",{x:"240",y:"250",textAnchor:"middle",fontSize:"10",fill:"white",fontWeight:"bold",children:"7"}),e.jsx("text",{x:"400",y:"275",textAnchor:"middle",fontSize:"12",fill:"#6b7280",children:"Step 4: Check mid = 7"}),e.jsx("rect",{x:"80",y:"290",width:"180",height:"30",rx:"4",fill:"none",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("rect",{x:"140",y:"290",width:"20",height:"30",rx:"4",fill:"#a78bfa",opacity:"0.8"}),e.jsx("text",{x:"150",y:"310",textAnchor:"middle",fontSize:"10",fill:"white",fontWeight:"bold",children:"5"}),e.jsx("text",{x:"400",y:"335",textAnchor:"middle",fontSize:"12",fill:"#6b7280",children:"Step 5: Found 5! (Took 4 comparisons for n=16 → log₂(16)=4)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Binary search halves the search space each step. For n elements, at most log₂(n) comparisons are needed."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n/2) + O(1),   T(1) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (comparison) and reduces the problem size by half."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = T(n/2) + 1 = T(n/4) + 2 = ... = T(1) + log₂(n) = O(log n)"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity (Iterative): ",e.jsx("span",{className:"font-mono",children:"O(1)"})," "," ","(Recursive: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})," due to stack)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always use sorted data",desc:"Binary search only works on sorted arrays. Sorting costs O(n log n)."},{tip:"Watch for overflow in mid calculation",desc:"Use mid = low + (high - low) / 2 instead of (low + high) / 2 to avoid overflow."},{tip:"Prefer iterative over recursive",desc:"Iterative binary search uses O(1) space; recursive uses O(log n) stack space."},{tip:"Use Java's built-in binary search",desc:"Arrays.binarySearch() is optimized and handles edge cases."}].map((r,a)=>e.jsxs("div",{className:t(i(a+8),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that the array must be sorted:"})," Binary search gives incorrect results on unsorted data."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Off-by-one errors:"})," Using low < high vs low <= high, or updating mid incorrectly. This is a classic source of bugs."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Integer overflow in mid calculation:"})," (low + high) / 2 can overflow for large arrays. Use low + (high - low) / 2."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling duplicates correctly:"})," Binary search finds one occurrence; for duplicates, you may need to find the first or last occurrence."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the space complexity of recursion:"})," Recursive binary search uses O(log n) stack space, which can be a problem for very large arrays.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Susmita"})," once wrote a recursive binary search for an array of 10 million elements and got a StackOverflowError. She switched to iterative and it worked perfectly."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative implementation"})," for O(1) space complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use mid = low + (high - low) / 2"})," to avoid integer overflow."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Test edge cases"}),": empty array, single element, target at ends, target not present."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use Java's built-in binary search"})," when possible for reliability."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you explain how binary search works?","✅ Do you know the time complexity (O(log n)) and why?","✅ Can you write both iterative and recursive implementations?","✅ Do you know how to avoid integer overflow in mid calculation?","✅ Can you identify the base case and recurrence?","✅ Do you know the space complexity of both implementations?"].map((r,a)=>e.jsx("div",{className:t(i(a+12),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For an array of size 1,000,000, how many comparisons does binary search need in the worst case? It's log₂(1,000,000) ≈ 20."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the array is sorted in descending order instead of ascending? How would you modify the algorithm?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a sorted list of 32,768 student roll numbers. Binary search can find any roll number in at most 15 comparisons. Linear search would need up to 32,768 comparisons."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Search — Iterative (O(log n) Time, O(1) Space)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Iterative implementation of binary search using a while loop. Uses O(1) extra space."}),e.jsx(o,{fileModule:O,title:"BinarySearchIterative.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Search — Recursive (O(log n) Time, O(log n) Space)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation of binary search. Uses O(log n) stack space."}),e.jsx(o,{fileModule:T,title:"BinarySearchRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Search Analysis — Steps Comparison"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the number of steps for binary search vs linear search for different input sizes."}),e.jsx(o,{fileModule:A,title:"BinarySearchAnalysis.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(h,{title:"Binary Search Complexity Analysis — FAQs",questions:q})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:"Binary search is the perfect example of O(log n) complexity. I emphasize to students that understanding binary search is not just about memorizing the code — it's about understanding the power of divide-and-conquer. The recurrence T(n) = T(n/2) + O(1) is the simplest and most important recurrence in algorithm analysis. I make sure students can write both iterative and recursive implementations and explain why the iterative version uses O(1) space and the recursive uses O(log n). Also, the off-by-one error in binary search is a classic bug — I have students trace through the algorithm with different inputs to catch it. Finally, I remind them that binary search only works on sorted data, which is a crucial precondition."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 27 · Binary Search Complexity Analysis · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeSlideUp_.*\\] {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Merge Sort — Recursive Implementation\r
 * Time Complexity: O(n log n) in all cases\r
 * Space Complexity: O(n) for temporary array\r
 */\r
public class MergeSortRecursive {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {38, 27, 43, 3, 9, 82, 10};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        mergeSort(arr, 0, arr.length - 1);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Time Complexity: O(n log n)");\r
        System.out.println("Space Complexity: O(n)");\r
    }\r
\r
    public static void mergeSort(int[] arr, int left, int right) {\r
        if (left < right) {\r
            int mid = left + (right - left) / 2;\r
            mergeSort(arr, left, mid);\r
            mergeSort(arr, mid + 1, right);\r
            merge(arr, left, mid, right);\r
        }\r
    }\r
\r
    public static void merge(int[] arr, int left, int mid, int right) {\r
        int n1 = mid - left + 1;\r
        int n2 = right - mid;\r
\r
        // Create temporary arrays\r
        int[] leftArr = new int[n1];\r
        int[] rightArr = new int[n2];\r
\r
        // Copy data to temp arrays\r
        for (int i = 0; i < n1; i++) leftArr[i] = arr[left + i];\r
        for (int j = 0; j < n2; j++) rightArr[j] = arr[mid + 1 + j];\r
\r
        // Merge the two arrays\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            comparisons++;\r
            if (leftArr[i] <= rightArr[j]) {\r
                arr[k++] = leftArr[i++];\r
            } else {\r
                arr[k++] = rightArr[j++];\r
            }\r
        }\r
\r
        // Copy remaining elements\r
        while (i < n1) arr[k++] = leftArr[i++];\r
        while (j < n2) arr[k++] = rightArr[j++];\r
    }\r
\r
    public static String arrayToString(int[] arr) {\r
        StringBuilder sb = new StringBuilder("[");\r
        for (int i = 0; i < arr.length; i++) {\r
            sb.append(arr[i]);\r
            if (i < arr.length - 1) sb.append(", ");\r
        }\r
        sb.append("]");\r
        return sb.toString();\r
    }\r
}`,W=`/**\r
 * Merge Sort — Iterative (Bottom-up) Implementation\r
 * Time Complexity: O(n log n) in all cases\r
 * Space Complexity: O(n) for temporary array\r
 * No recursion stack overhead.\r
 */\r
public class MergeSortIterative {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {38, 27, 43, 3, 9, 82, 10};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        mergeSortIterative(arr);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Time Complexity: O(n log n)");\r
        System.out.println("Space Complexity: O(n)");\r
        System.out.println("Recursion stack space: O(1)");\r
    }\r
\r
    public static void mergeSortIterative(int[] arr) {\r
        int n = arr.length;\r
        int[] temp = new int[n];\r
\r
        // currSize = size of subarrays to be merged\r
        // Starts with 1, doubles each time\r
        for (int currSize = 1; currSize < n; currSize *= 2) {\r
            for (int left = 0; left < n - currSize; left += 2 * currSize) {\r
                int mid = left + currSize - 1;\r
                int right = Math.min(left + 2 * currSize - 1, n - 1);\r
                merge(arr, temp, left, mid, right);\r
            }\r
        }\r
    }\r
\r
    public static void merge(int[] arr, int[] temp, int left, int mid, int right) {\r
        int i = left;\r
        int j = mid + 1;\r
        int k = left;\r
\r
        while (i <= mid && j <= right) {\r
            comparisons++;\r
            if (arr[i] <= arr[j]) {\r
                temp[k++] = arr[i++];\r
            } else {\r
                temp[k++] = arr[j++];\r
            }\r
        }\r
\r
        while (i <= mid) temp[k++] = arr[i++];\r
        while (j <= right) temp[k++] = arr[j++];\r
\r
        // Copy back from temp to arr\r
        for (int idx = left; idx <= right; idx++) {\r
            arr[idx] = temp[idx];\r
        }\r
    }\r
\r
    public static String arrayToString(int[] arr) {\r
        StringBuilder sb = new StringBuilder("[");\r
        for (int i = 0; i < arr.length; i++) {\r
            sb.append(arr[i]);\r
            if (i < arr.length - 1) sb.append(", ");\r
        }\r
        sb.append("]");\r
        return sb.toString();\r
    }\r
}`,z=`/**\r
 * Compares Merge Sort (O(n log n)) with other sorting algorithms.\r
 * Shows the performance differences for various input sizes.\r
 */\r
public class MergeSortAnalysis {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        int[] sizes = {100, 500, 1000, 2000, 5000};\r
\r
        System.out.println("n\\t\\tMerge Sort (n log n)\\tBubble Sort (n²)");\r
        System.out.println("--------------------------------------------------------");\r
\r
        for (int n : sizes) {\r
            long mergeSteps = (long)(n * (Math.log(n) / Math.log(2)));\r
            long bubbleSteps = (long)n * n;\r
            System.out.printf("%d\\t\\t%d\\t\\t\\t%d\\n", n, mergeSteps, bubbleSteps);\r
            System.out.printf("\\t\\tRatio: %.1f\\n", (double)bubbleSteps / mergeSteps);\r
        }\r
\r
        // Simulate actual sorting on random arrays\r
        System.out.println("\\nSimulating sorts on n=10,000:");\r
        int n = 10000;\r
        int[] arr = generateRandomArray(n);\r
\r
        // Merge sort\r
        long start = System.nanoTime();\r
        int[] mergeArr = arr.clone();\r
        comparisons = 0;\r
        MergeSortRecursive.mergeSort(mergeArr, 0, mergeArr.length - 1);\r
        long end = System.nanoTime();\r
        System.out.println("Merge sort time: " + (end - start) / 1_000_000 + " ms");\r
\r
        // Insertion sort (only for small n, but we'll use n=1000)\r
        System.out.println("\\nFor n=1000, comparing with insertion sort:");\r
        n = 1000;\r
        arr = generateRandomArray(n);\r
\r
        // Merge sort\r
        start = System.nanoTime();\r
        mergeArr = arr.clone();\r
        comparisons = 0;\r
        MergeSortRecursive.mergeSort(mergeArr, 0, mergeArr.length - 1);\r
        end = System.nanoTime();\r
        System.out.println("Merge sort time: " + (end - start) / 1_000_000 + " ms");\r
\r
        // Insertion sort\r
        start = System.nanoTime();\r
        int[] insertArr = arr.clone();\r
        insertionSort(insertArr);\r
        end = System.nanoTime();\r
        System.out.println("Insertion sort time: " + (end - start) / 1_000_000 + " ms");\r
        System.out.println("Merge sort is stable and O(n log n), but insertion sort can be faster for small n.");\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        java.util.Random rand = new java.util.Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
\r
    public static void insertionSort(int[] arr) {\r
        for (int i = 1; i < arr.length; i++) {\r
            int key = arr[i];\r
            int j = i - 1;\r
            while (j >= 0 && arr[j] > key) {\r
                arr[j + 1] = arr[j];\r
                j--;\r
            }\r
            arr[j + 1] = key;\r
        }\r
    }\r
}`,I=[{question:"What is the time complexity of merge sort?",shortAnswer:"O(n log n) in all cases (best, worst, average).",explanation:"Merge sort always divides and merges, giving O(n log n).",hint:"Divide and conquer with O(n) work per level.",level:"basic",codeExample:"// merge sort O(n log n)"},{question:"What is the recurrence relation for merge sort?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Two recursive calls on half the input, plus O(n) work to merge.",hint:"Divide and conquer.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the space complexity of merge sort?",shortAnswer:"O(n) — for the temporary array used during merging.",explanation:"The merge step requires an auxiliary array of size n.",hint:"Auxiliary array.",level:"intermediate",codeExample:"// O(n) space"},{question:"Is merge sort stable?",shortAnswer:"Yes, merge sort is stable.",explanation:"Equal elements preserve their relative order during merging.",hint:"Stable sort.",level:"intermediate",codeExample:"// stable"},{question:"What is the best-case time complexity of merge sort?",shortAnswer:"Θ(n log n) — the same as worst-case.",explanation:"Merge sort always divides and merges, regardless of input order.",hint:"All cases same.",level:"basic",codeExample:"// Θ(n log n)"},{question:"What is the worst-case time complexity of merge sort?",shortAnswer:"Θ(n log n) — the same as best-case.",explanation:"No matter the input, merge sort performs O(n log n) comparisons.",hint:"Guaranteed.",level:"basic",codeExample:"// Θ(n log n)"},{question:"How many comparisons does merge sort make for n elements?",shortAnswer:"About n log₂(n) comparisons in all cases.",explanation:"The exact number is between (n log₂(n))/2 and n log₂(n) - n.",hint:"n log n.",level:"intermediate",codeExample:"// ~n log n comparisons"},{question:"What is the main advantage of merge sort over quicksort?",shortAnswer:"Merge sort has guaranteed O(n log n) performance and is stable.",explanation:"Quicksort can be O(n²) in the worst case; merge sort is always O(n log n).",hint:"Guaranteed performance.",level:"intermediate",codeExample:"// merge sort is guaranteed"},{question:"What is the main disadvantage of merge sort?",shortAnswer:"It uses O(n) extra space, unlike quicksort which is in-place.",explanation:"The temporary array doubles the memory usage.",hint:"Extra space.",level:"basic",codeExample:"// O(n) space"},{question:"How does merge sort work?",shortAnswer:"Divide the array into halves, recursively sort each half, then merge them.",explanation:"This is the classic divide-and-conquer approach.",hint:"Divide and conquer.",level:"basic",codeExample:"// split, sort, merge"},{question:"What is the iterative version of merge sort?",shortAnswer:"Bottom-up merge sort that merges subarrays of size 1, 2, 4, etc.",explanation:"It avoids recursion by using nested loops.",hint:"Bottom-up.",level:"advanced",codeExample:"// iterative merge sort"},{question:"What is the space complexity of recursive merge sort?",shortAnswer:"O(n) for the array plus O(log n) for the recursion stack.",explanation:"The recursion depth is O(log n), so stack space is O(log n).",hint:"Stack space.",level:"intermediate",codeExample:"// O(n + log n) = O(n)"},{question:"What is the space complexity of iterative merge sort?",shortAnswer:"O(n) for the temporary array, but O(1) stack space.",explanation:"Iterative merge sort avoids the recursion stack.",hint:"No recursion stack.",level:"intermediate",codeExample:"// O(n) space"},{question:"Can merge sort be used for linked lists?",shortAnswer:"Yes, merge sort works well on linked lists.",explanation:"For linked lists, merge sort is O(n log n) with O(1) extra space.",hint:"Works on linked lists.",level:"advanced",codeExample:"// linked list merge sort"},{question:"Why is merge sort preferred for linked lists?",shortAnswer:"Because it doesn't require random access and uses O(1) extra space on linked lists.",explanation:"Arrays require O(n) space for merging; linked lists can be merged in place.",hint:"No random access needed.",level:"advanced",codeExample:"// O(1) space for linked lists"},{question:"What is Timsort?",shortAnswer:"A hybrid sorting algorithm that uses merge sort and insertion sort.",explanation:"Timsort is used in Java and Python; it's efficient for real-world data.",hint:"Hybrid sort.",level:"advanced",codeExample:"// Arrays.sort() uses Timsort"},{question:"What is the time complexity of Timsort?",shortAnswer:"O(n log n) worst-case, O(n) best-case (for already sorted data).",explanation:"Timsort is adaptive and fast on nearly sorted data.",hint:"Adaptive.",level:"advanced",codeExample:"// O(n log n) worst, O(n) best"},{question:"How does merge sort compare to heap sort?",shortAnswer:"Both are O(n log n), but merge sort is stable and uses O(n) space; heap sort is in-place but unstable.",explanation:"Heap sort uses O(1) space, merge sort uses O(n) space.",hint:"Stability vs space.",level:"advanced",codeExample:"// merge sort stable, heap sort in-place"},{question:"How many levels are in the merge sort recursion tree?",shortAnswer:"log₂(n) levels.",explanation:"Each level divides the array into halves, so depth is log₂(n).",hint:"log₂(n) levels.",level:"intermediate",codeExample:"// log₂(n) levels"},{question:"How much work is done at each level of merge sort?",shortAnswer:"O(n) work at each level.",explanation:"At each level, the total work of merging is O(n).",hint:"n work per level.",level:"intermediate",codeExample:"// O(n) per level"},{question:"What is the total work in merge sort?",shortAnswer:"n × log₂(n) = O(n log n).",explanation:"O(n) work per level × log₂(n) levels.",hint:"n × log n.",level:"intermediate",codeExample:"// O(n log n)"},{question:"Can merge sort be parallelized?",shortAnswer:"Yes, merge sort is easy to parallelize because the subproblems are independent.",explanation:"The two halves can be sorted in parallel.",hint:"Easy to parallelize.",level:"advanced",codeExample:"// parallel merge sort"},{question:"What is the time complexity of parallel merge sort?",shortAnswer:"O(n) with enough processors, or O(n log n / p) with p processors.",explanation:"Parallel merge sort can be significantly faster on multi-core systems.",hint:"Parallel speedup.",level:"advanced",codeExample:"// O(n) with enough processors"},{question:"What is the lower bound for comparison-based sorting?",shortAnswer:"Ω(n log n).",explanation:"Merge sort achieves this lower bound.",hint:"Optimal lower bound.",level:"advanced",codeExample:"// Ω(n log n)"},{question:"Is merge sort an in-place sorting algorithm?",shortAnswer:"No, it uses O(n) extra space for the temporary array.",explanation:"In-place merge sort is possible but complex and rarely used.",hint:"Not in-place.",level:"basic",codeExample:"// not in-place"},{question:"What is the memory usage of merge sort for an array of size n?",shortAnswer:"O(n) for the temporary array + O(log n) for recursion stack = O(n).",explanation:"The temporary array is the main memory consumer.",hint:"O(n) total.",level:"intermediate",codeExample:"// O(n) memory"},{question:"How does merge sort handle large datasets?",shortAnswer:"It works well for large datasets, but the O(n) space can be a limitation.",explanation:"For very large datasets, external merge sort is used (sorting on disk).",hint:"Works for large data.",level:"advanced",codeExample:"// external merge sort"},{question:"What is external merge sort?",shortAnswer:"A version of merge sort that sorts data that doesn't fit in memory.",explanation:"It uses disk storage and multiple passes.",hint:"Sorting on disk.",level:"advanced",codeExample:"// external sort"},{question:"What is the time complexity of external merge sort?",shortAnswer:"O(n log n) but with I/O costs, the constant factor is much larger.",explanation:"The number of passes over the data is O(log n).",hint:"I/O cost.",level:"advanced",codeExample:"// O(n log n) with I/O"},{question:"Why is merge sort considered a 'divide and conquer' algorithm?",shortAnswer:"Because it divides the problem into smaller subproblems and conquers them recursively.",explanation:"The divide step splits the array; the conquer step sorts and merges.",hint:"Divide, conquer, combine.",level:"basic",codeExample:"// divide and conquer"}],F=()=>{const[s,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 28"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Algorithm Analysis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Merge Sort Complexity Analysis"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["A deep dive into the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n log n)"})," ","complexity of merge sort — the classic divide-and-conquer sorting algorithm with guaranteed performance."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Merge Sort?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Merge sort"})," is a classic ",e.jsx("strong",{children:"divide-and-conquer"})," sorting algorithm that divides the array into two halves, recursively sorts each half, and then merges the sorted halves back together. It's known for its ",e.jsx("strong",{children:"guaranteed O(n log n)"})," time complexity in all cases (best, worst, and average)."]}),e.jsx("p",{children:"The algorithm works in three phases:"}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Divide:"})," Split the array into two halves."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Conquer:"})," Recursively sort each half."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine:"})," Merge the two sorted halves back together."]})]}),e.jsx("p",{children:"Think of it like organizing a deck of cards: split the deck in half, sort each half (recursively), then merge them by comparing the top cards of each half. It's the algorithm behind Java's `Arrays.sort()` for objects (Timsort is a hybrid of merge sort and insertion sort)."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Merge Sort Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{step:"1. Divide",desc:"Split the array into two halves. If the array has 1 element, it's already sorted (base case).",icon:"✂️"},{step:"2. Conquer",desc:"Recursively sort each half. This creates a recursion tree of depth log₂(n).",icon:"🔄"},{step:"3. Merge",desc:"Merge the two sorted halves by comparing elements from each half and placing them in order.",icon:"🔗"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-3xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{case:"Best Case (Θ(n log n))",desc:"Even if the array is already sorted, merge sort still does all the work.",example:"n log n comparisons."},{case:"Worst Case (Θ(n log n))",desc:"Merge sort is always O(n log n), even in the worst case.",example:"n log n comparisons."},{case:"Average Case (Θ(n log n))",desc:"The average case is also O(n log n).",example:"n log n comparisons."}].map((r,a)=>e.jsxs("div",{className:t(i(a+3),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:r.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Merge Sort Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full h-auto max-h-72",role:"img","aria-label":"Merge sort visualization",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow28",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Original Array: [38, 27, 43, 3, 9, 82, 10]"}),e.jsx("rect",{x:"150",y:"35",width:"200",height:"25",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"250",y:"53",textAnchor:"middle",fontSize:"11",fill:"white",children:"[38, 27, 43, 3]"}),e.jsx("rect",{x:"450",y:"35",width:"200",height:"25",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"550",y:"53",textAnchor:"middle",fontSize:"11",fill:"white",children:"[9, 82, 10]"}),e.jsx("rect",{x:"100",y:"75",width:"120",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"160",y:"91",textAnchor:"middle",fontSize:"10",fill:"white",children:"[38, 27]"}),e.jsx("rect",{x:"230",y:"75",width:"120",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"290",y:"91",textAnchor:"middle",fontSize:"10",fill:"white",children:"[43, 3]"}),e.jsx("rect",{x:"420",y:"75",width:"90",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"465",y:"91",textAnchor:"middle",fontSize:"10",fill:"white",children:"[9, 82]"}),e.jsx("rect",{x:"520",y:"75",width:"90",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"565",y:"91",textAnchor:"middle",fontSize:"10",fill:"white",children:"[10]"}),e.jsx("rect",{x:"60",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"85",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[38]"}),e.jsx("rect",{x:"120",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"145",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[27]"}),e.jsx("rect",{x:"200",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"225",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[43]"}),e.jsx("rect",{x:"260",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"285",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[3]"}),e.jsx("rect",{x:"390",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"415",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[9]"}),e.jsx("rect",{x:"450",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"475",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[82]"}),e.jsx("rect",{x:"530",y:"115",width:"50",height:"18",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"555",y:"129",textAnchor:"middle",fontSize:"9",fill:"white",children:"[10]"}),e.jsx("line",{x1:"250",y1:"60",x2:"160",y2:"75",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"250",y1:"60",x2:"290",y2:"75",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"160",y1:"97",x2:"85",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"160",y1:"97",x2:"145",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"290",y1:"97",x2:"225",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"290",y1:"97",x2:"285",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("text",{x:"400",y:"155",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"↓ Merging (O(n) per level) ↓"}),e.jsx("rect",{x:"80",y:"170",width:"140",height:"22",rx:"4",fill:"#fbbf24",opacity:"0.7"}),e.jsx("text",{x:"150",y:"186",textAnchor:"middle",fontSize:"10",fill:"white",children:"[27, 38]"}),e.jsx("rect",{x:"230",y:"170",width:"100",height:"22",rx:"4",fill:"#fbbf24",opacity:"0.7"}),e.jsx("text",{x:"280",y:"186",textAnchor:"middle",fontSize:"10",fill:"white",children:"[3, 43]"}),e.jsx("rect",{x:"400",y:"170",width:"120",height:"22",rx:"4",fill:"#fbbf24",opacity:"0.7"}),e.jsx("text",{x:"460",y:"186",textAnchor:"middle",fontSize:"10",fill:"white",children:"[9, 82]"}),e.jsx("rect",{x:"530",y:"170",width:"80",height:"22",rx:"4",fill:"#fbbf24",opacity:"0.7"}),e.jsx("text",{x:"570",y:"186",textAnchor:"middle",fontSize:"10",fill:"white",children:"[10]"}),e.jsx("rect",{x:"120",y:"210",width:"220",height:"22",rx:"4",fill:"#a78bfa",opacity:"0.7"}),e.jsx("text",{x:"230",y:"226",textAnchor:"middle",fontSize:"10",fill:"white",children:"[3, 27, 38, 43]"}),e.jsx("rect",{x:"410",y:"210",width:"180",height:"22",rx:"4",fill:"#a78bfa",opacity:"0.7"}),e.jsx("text",{x:"500",y:"226",textAnchor:"middle",fontSize:"10",fill:"white",children:"[9, 10, 82]"}),e.jsx("rect",{x:"150",y:"250",width:"500",height:"25",rx:"4",fill:"#f87171",opacity:"0.8"}),e.jsx("text",{x:"400",y:"268",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"[3, 9, 10, 27, 38, 43, 82]"}),e.jsx("text",{x:"400",y:"310",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"There are log₂(n) levels, and each level does O(n) work → O(n log n)"}),e.jsx("text",{x:"400",y:"330",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Space complexity: O(n) for the temporary array used during merging."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Merge sort creates a recursion tree with log₂(n) levels. At each level, the total work is O(n), giving O(n log n) time. It uses O(n) extra space for the merge step."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = 2T(n/2) + O(n),   T(1) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(n) work (merging) and makes two recursive calls on half the input."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Solving the recurrence (Master Theorem, Case 2):",e.jsx("span",{className:"block font-mono",children:"T(n) = n · log₂(n) = O(n log n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"Θ(n log n)"})," (all cases)"]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (auxiliary array for merging)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Merge sort is stable",desc:"It preserves the relative order of equal elements, which is useful for sorting by multiple keys."},{tip:"Use insertion sort for small subarrays",desc:"Timsort (Java's sort) uses insertion sort for small subarrays to improve performance."},{tip:"Watch the space complexity",desc:"Merge sort uses O(n) extra space, which can be a problem for very large arrays."},{tip:"Prefer iterative for memory efficiency",desc:"Iterative merge sort uses less stack space than recursive (O(1) vs O(log n))."}].map((r,a)=>e.jsxs("div",{className:t(i(a+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that merge sort needs extra space:"})," The merge step requires a temporary array of size O(n). This can be a memory issue for large datasets."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Incorrectly implementing the merge step:"})," Off-by-one errors in the merge loop are common. Always test with small arrays first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming merge sort is the fastest sorting algorithm:"})," For small arrays, insertion sort is faster. For large arrays, quicksort is often faster in practice (though merge sort has guaranteed performance)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misunderstanding the complexity:"})," Some think merge sort is O(n) because it does O(n) work per level. But there are O(log n) levels, so total is O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling large arrays:"})," The O(n) space complexity means merge sort can be memory-intensive for very large arrays (e.g., > 100 million elements).",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once tried to sort an array of 50 million integers using merge sort and ran out of memory. He switched to quicksort with in-place partitioning."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use merge sort when stability is required"})," — it preserves the order of equal elements."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative merge sort"})," to avoid recursion stack overhead."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use insertion sort for small subarrays"})," (n ≤ 50) to improve performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use in-place merging when possible"})," to reduce space complexity (though rare in practice)."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you explain the divide-conquer-merge approach?","✅ Do you know the time complexity (O(n log n)) and why?","✅ Can you write both recursive and iterative implementations?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you identify the recurrence T(n) = 2T(n/2) + O(n)?","✅ Do you know when to use merge sort vs other sorts?"].map((r,a)=>e.jsx("div",{className:t(i(a+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For merge sort, how many levels are there in the recursion tree? What is the work done at each level? That's log₂(n) levels, O(n) work each → O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if merge sort used a 3-way split instead of 2-way? The recurrence would be T(n) = 3T(n/3) + O(n), which still solves to O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 10,000 student records that need to be sorted. Merge sort will use about 10,000 × log₂(10,000) ≈ 140,000 comparisons. Bubble sort would use 100,000,000 comparisons. The difference is huge!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Merge Sort — Recursive (O(n log n) Time, O(n) Space)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation of merge sort using divide-and-conquer."}),e.jsx(o,{fileModule:C,title:"MergeSortRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Merge Sort — Iterative (O(n log n) Time, O(n) Space)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Iterative (bottom-up) implementation of merge sort. Avoids recursion stack overhead."}),e.jsx(o,{fileModule:W,title:"MergeSortIterative.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Merge Sort Analysis — Comparing with Other Sorts"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares merge sort with quicksort and insertion sort for different input sizes."}),e.jsx(o,{fileModule:z,title:"MergeSortAnalysis.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(h,{title:"Merge Sort Complexity Analysis — FAQs",questions:I})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:"Merge sort is the quintessential divide-and-conquer algorithm. I emphasize to students that it's the 'guaranteed' O(n log n) sort — it doesn't have a bad case like quicksort. The recurrence T(n) = 2T(n/2) + O(n) is a classic example of the Master Theorem. I make sure students understand why the space complexity is O(n) — the temporary array used during merging. Also, I highlight that merge sort is stable, which is important for multi-key sorting. Have students practice both recursive and iterative implementations and compare them. Finally, remind them that Timsort (used in Java) is a hybrid of merge sort and insertion sort, showing the practical importance of this algorithm."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 28 · Merge Sort Complexity Analysis · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeSlideUp_.*\\] {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `})]})},G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),L=`/**\r
 * Quick Sort — Recursive Implementation\r
 * Average Time Complexity: O(n log n)\r
 * Worst Time Complexity: O(n²) (when pivot is bad)\r
 * Space Complexity: O(log n) (recursion stack)\r
 */\r
public class QuickSortRecursive {\r
    private static int comparisons = 0;\r
    private static int swaps = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {10, 7, 8, 9, 1, 5};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        swaps = 0;\r
        quickSort(arr, 0, arr.length - 1);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Number of swaps: " + swaps);\r
        System.out.println("Time Complexity: O(n log n) average, O(n²) worst");\r
        System.out.println("Space Complexity: O(log n)");\r
    }\r
\r
    public static void quickSort(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int pivotIndex = partition(arr, low, high);\r
            quickSort(arr, low, pivotIndex - 1);\r
            quickSort(arr, pivotIndex + 1, high);\r
        }\r
    }\r
\r
    // Partition using last element as pivot\r
    public static int partition(int[] arr, int low, int high) {\r
        int pivot = arr[high];\r
        int i = low - 1;\r
\r
        for (int j = low; j < high; j++) {\r
            comparisons++;\r
            if (arr[j] <= pivot) {\r
                i++;\r
                swap(arr, i, j);\r
            }\r
        }\r
        // Place pivot in correct position\r
        swap(arr, i + 1, high);\r
        return i + 1;\r
    }\r
\r
    public static void swap(int[] arr, int i, int j) {\r
        if (i != j) {\r
            int temp = arr[i];\r
            arr[i] = arr[j];\r
            arr[j] = temp;\r
            swaps++;\r
        }\r
    }\r
\r
    public static String arrayToString(int[] arr) {\r
        StringBuilder sb = new StringBuilder("[");\r
        for (int i = 0; i < arr.length; i++) {\r
            sb.append(arr[i]);\r
            if (i < arr.length - 1) sb.append(", ");\r
        }\r
        sb.append("]");\r
        return sb.toString();\r
    }\r
}`,B=`import java.util.Random;\r
\r
/**\r
 * Compares quicksort performance with different pivot choices and input types.\r
 * Shows the difference between best-case and worst-case scenarios.\r
 */\r
public class QuickSortAnalysis {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10000;\r
\r
        System.out.println("Quick Sort Analysis (n = " + n + ")");\r
        System.out.println("==================================");\r
\r
        // 1. Best case: random array with random pivot\r
        int[] randomArr = generateRandomArray(n);\r
        comparisons = 0;\r
        long start = System.nanoTime();\r
        quickSortRandomPivot(randomArr, 0, randomArr.length - 1);\r
        long end = System.nanoTime();\r
        System.out.println("Random pivot, random data: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
\r
        // 2. Worst case: sorted array with first-element pivot\r
        int[] sortedArr = new int[n];\r
        for (int i = 0; i < n; i++) sortedArr[i] = i;\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortFirstPivot(sortedArr, 0, sortedArr.length - 1);\r
        end = System.nanoTime();\r
        System.out.println("First-element pivot, sorted data: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
\r
        // 3. Random pivot on sorted data\r
        sortedArr = new int[n];\r
        for (int i = 0; i < n; i++) sortedArr[i] = i;\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortRandomPivot(sortedArr, 0, sortedArr.length - 1);\r
        end = System.nanoTime();\r
        System.out.println("Random pivot, sorted data: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
\r
        // Show theoretical values\r
        double avgComparisons = n * (Math.log(n) / Math.log(2));\r
        double worstComparisons = (double)n * n / 2;\r
        System.out.println("\\nTheoretical: O(n log n) ≈ " + (int)avgComparisons + " comparisons");\r
        System.out.println("Theoretical worst: O(n²) ≈ " + (int)worstComparisons + " comparisons");\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        Random rand = new Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
\r
    // Quick sort with last-element pivot (worst-case for sorted data)\r
    public static void quickSortFirstPivot(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int pivotIndex = partitionFirstPivot(arr, low, high);\r
            quickSortFirstPivot(arr, low, pivotIndex - 1);\r
            quickSortFirstPivot(arr, pivotIndex + 1, high);\r
        }\r
    }\r
\r
    public static int partitionFirstPivot(int[] arr, int low, int high) {\r
        int pivot = arr[low];\r
        int i = low + 1;\r
        for (int j = low + 1; j <= high; j++) {\r
            comparisons++;\r
            if (arr[j] < pivot) {\r
                swap(arr, i, j);\r
                i++;\r
            }\r
        }\r
        swap(arr, low, i - 1);\r
        return i - 1;\r
    }\r
\r
    // Quick sort with random pivot\r
    public static void quickSortRandomPivot(int[] arr, int low, int high) {\r
        if (low < high) {\r
            // Choose random pivot\r
            int randomIndex = low + new Random().nextInt(high - low + 1);\r
            swap(arr, randomIndex, high);\r
            int pivotIndex = partitionRandomPivot(arr, low, high);\r
            quickSortRandomPivot(arr, low, pivotIndex - 1);\r
            quickSortRandomPivot(arr, pivotIndex + 1, high);\r
        }\r
    }\r
\r
    public static int partitionRandomPivot(int[] arr, int low, int high) {\r
        int pivot = arr[high];\r
        int i = low - 1;\r
        for (int j = low; j < high; j++) {\r
            comparisons++;\r
            if (arr[j] <= pivot) {\r
                i++;\r
                swap(arr, i, j);\r
            }\r
        }\r
        swap(arr, i + 1, high);\r
        return i + 1;\r
    }\r
\r
    public static void swap(int[] arr, int i, int j) {\r
        int temp = arr[i];\r
        arr[i] = arr[j];\r
        arr[j] = temp;\r
    }\r
}`,P=`/**\r
 * Quick Sort — Optimized Implementation\r
 * - Median-of-three pivot selection\r
 * - Insertion sort for small subarrays (n < 20)\r
 * - Random pivot fallback\r
 */\r
public class QuickSortOptimized {\r
    private static int comparisons = 0;\r
    private static final int INSERTION_THRESHOLD = 20;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {10, 7, 8, 9, 1, 5, 3, 2, 6, 4};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        quickSortOptimized(arr, 0, arr.length - 1);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Using median-of-three pivot + insertion sort for small subarrays");\r
        System.out.println("Time Complexity: O(n log n) average, O(n²) worst (rare with median-of-three)");\r
    }\r
\r
    public static void quickSortOptimized(int[] arr, int low, int high) {\r
        // Use insertion sort for small subarrays\r
        if (high - low + 1 <= INSERTION_THRESHOLD) {\r
            insertionSort(arr, low, high);\r
            return;\r
        }\r
\r
        if (low < high) {\r
            int pivotIndex = partitionMedianOfThree(arr, low, high);\r
            quickSortOptimized(arr, low, pivotIndex - 1);\r
            quickSortOptimized(arr, pivotIndex + 1, high);\r
        }\r
    }\r
\r
    // Median-of-three pivot selection\r
    public static int partitionMedianOfThree(int[] arr, int low, int high) {\r
        int mid = low + (high - low) / 2;\r
\r
        // Order low, mid, high to find median\r
        if (arr[low] > arr[mid]) swap(arr, low, mid);\r
        if (arr[low] > arr[high]) swap(arr, low, high);\r
        if (arr[mid] > arr[high]) swap(arr, mid, high);\r
\r
        // Pivot is at mid, swap with high-1\r
        swap(arr, mid, high - 1);\r
        int pivot = arr[high - 1];\r
\r
        int i = low;\r
        int j = high - 1;\r
\r
        while (true) {\r
            while (++i < high && arr[i] < pivot) comparisons++;\r
            while (--j > low && arr[j] > pivot) comparisons++;\r
            if (i >= j) break;\r
            swap(arr, i, j);\r
        }\r
\r
        // Place pivot in correct position\r
        swap(arr, i, high - 1);\r
        return i;\r
    }\r
\r
    // Insertion sort for small subarrays\r
    public static void insertionSort(int[] arr, int low, int high) {\r
        for (int i = low + 1; i <= high; i++) {\r
            int key = arr[i];\r
            int j = i - 1;\r
            while (j >= low) {\r
                comparisons++;\r
                if (arr[j] > key) {\r
                    arr[j + 1] = arr[j];\r
                    j--;\r
                } else {\r
                    break;\r
                }\r
            }\r
            arr[j + 1] = key;\r
        }\r
    }\r
\r
    public static void swap(int[] arr, int i, int j) {\r
        int temp = arr[i];\r
        arr[i] = arr[j];\r
        arr[j] = temp;\r
    }\r
\r
    public static String arrayToString(int[] arr) {\r
        StringBuilder sb = new StringBuilder("[");\r
        for (int i = 0; i < arr.length; i++) {\r
            sb.append(arr[i]);\r
            if (i < arr.length - 1) sb.append(", ");\r
        }\r
        sb.append("]");\r
        return sb.toString();\r
    }\r
}`,M=[{question:"What is the average-case time complexity of quicksort?",shortAnswer:"O(n log n) — linearithmic time.",explanation:"With good pivot selection, quicksort divides the array into roughly equal halves.",hint:"Average case is n log n.",level:"basic",codeExample:"// quicksort average O(n log n)"},{question:"What is the worst-case time complexity of quicksort?",shortAnswer:"O(n²) — quadratic time.",explanation:"When the pivot is always the smallest or largest element, partitions are unbalanced.",hint:"Bad pivot selection.",level:"basic",codeExample:"// quicksort worst O(n²)"},{question:"What is the best-case time complexity of quicksort?",shortAnswer:"Ω(n log n) — linearithmic time.",explanation:"When the pivot always splits the array into two equal halves.",hint:"Balanced partitions.",level:"intermediate",codeExample:"// quicksort best Ω(n log n)"},{question:"What is the recurrence for quicksort in the best/average case?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Two recursive calls on balanced halves, plus O(n) work for partitioning.",hint:"Balanced partitions.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for quicksort in the worst case?",shortAnswer:"T(n) = T(n-1) + O(n), T(1) = O(1)",explanation:"One empty partition, one partition of size n-1, plus O(n) work for partitioning.",hint:"Unbalanced partitions.",level:"intermediate",codeExample:"// T(n) = T(n-1) + n"},{question:"What is the space complexity of quicksort?",shortAnswer:"O(log n) — for the recursion stack in the average case.",explanation:"The recursion depth is O(log n) when partitions are balanced.",hint:"Recursion stack.",level:"intermediate",codeExample:"// O(log n) space"},{question:"What is the worst-case space complexity of quicksort?",shortAnswer:"O(n) — for the recursion stack in the worst case.",explanation:"When partitions are unbalanced, recursion depth can be O(n).",hint:"Worst-case recursion depth.",level:"advanced",codeExample:"// O(n) worst-case space"},{question:"Is quicksort an in-place algorithm?",shortAnswer:"Yes, quicksort sorts the array in place with O(log n) extra space.",explanation:"No additional arrays are created; all sorting happens within the original array.",hint:"In-place.",level:"basic",codeExample:"// in-place"},{question:"Is quicksort stable?",shortAnswer:"No, quicksort is not stable.",explanation:"Equal elements may not preserve their relative order.",hint:"Unstable.",level:"intermediate",codeExample:"// not stable"},{question:"Why does pivot choice affect quicksort performance?",shortAnswer:"A bad pivot leads to unbalanced partitions and O(n²) time.",explanation:"The pivot determines how the array is split; unbalanced splits cause many recursive calls.",hint:"Pivot decides balance.",level:"intermediate",codeExample:"// pivot matters"},{question:"What is the median-of-three pivot strategy?",shortAnswer:"Choosing the median of the first, middle, and last elements as the pivot.",explanation:"This reduces the chance of worst-case behavior.",hint:"Median of three.",level:"advanced",codeExample:"// median-of-three pivot"},{question:"How does random pivot selection help quicksort?",shortAnswer:"It eliminates the O(n²) worst-case for sorted or nearly sorted data.",explanation:"Randomizing the pivot makes the probability of worst-case behavior negligible.",hint:"Randomization.",level:"intermediate",codeExample:"// random pivot"},{question:"Why do optimized quicksorts switch to insertion sort for small subarrays?",shortAnswer:"Insertion sort has lower overhead and is faster for small n (n < 20).",explanation:"The recursive overhead of quicksort outweighs the benefits for small arrays.",hint:"Overhead reduction.",level:"advanced",codeExample:"// switch to insertion sort for n < 20"},{question:"What is the time complexity of quicksort with random pivot?",shortAnswer:"O(n log n) with very high probability.",explanation:"Random pivot selection makes worst-case O(n²) extremely unlikely.",hint:"High probability.",level:"advanced",codeExample:"// O(n log n) expected"},{question:"How does quicksort compare to merge sort?",shortAnswer:"Quicksort is faster in practice but has O(n²) worst-case; merge sort is O(n log n) guaranteed but uses O(n) space.",explanation:"Quicksort is in-place and usually faster, but merge sort is stable and guaranteed.",hint:"Speed vs guarantee.",level:"intermediate",codeExample:"// quicksort vs merge sort"},{question:"What is the time complexity of quicksort on an already sorted array?",shortAnswer:"O(n²) if pivot is the first or last element; O(n log n) with random or median-of-three pivot.",explanation:"Sorted array causes unbalanced partitions with first/last pivot.",hint:"Depends on pivot.",level:"intermediate",codeExample:"// sorted array with first pivot → O(n²)"},{question:"What is the time complexity of quicksort on a reverse-sorted array?",shortAnswer:"O(n²) if pivot is the first or last element; O(n log n) with random or median-of-three pivot.",explanation:"Reverse sorted also causes unbalanced partitions with first/last pivot.",hint:"Same as sorted.",level:"intermediate",codeExample:"// reverse sorted with first pivot → O(n²)"},{question:"What is the partition function in quicksort?",shortAnswer:"It rearranges the array so that all elements < pivot are on the left and all > pivot on the right.",explanation:"The partition step is O(n) and is the key to quicksort's divide-and-conquer approach.",hint:"Rearranges around pivot.",level:"basic",codeExample:"// partition(arr, low, high)"},{question:"How many recursive calls does quicksort make in the worst case?",shortAnswer:"O(n) recursive calls.",explanation:"In the worst case, each partition reduces the size by 1, leading to n recursive calls.",hint:"Unbalanced partitions.",level:"advanced",codeExample:"// O(n) recursive calls"},{question:"How many recursive calls does quicksort make in the best case?",shortAnswer:"O(log n) recursive calls (depth).",explanation:"Balanced partitions lead to a recursion depth of O(log n).",hint:"Balanced partitions.",level:"advanced",codeExample:"// O(log n) depth"},{question:"What is the dual-pivot quicksort?",shortAnswer:"A variant that uses two pivots and partitions the array into three parts.",explanation:"Used in Java's Arrays.sort() for primitives; it's faster than single-pivot quicksort.",hint:"Two pivots.",level:"advanced",codeExample:"// Java's Arrays.sort() uses dual-pivot"},{question:"What is the time complexity of dual-pivot quicksort?",shortAnswer:"O(n log n) average, O(n²) worst-case.",explanation:"Dual-pivot quicksort has better constants and works well on average.",hint:"Same complexity, faster in practice.",level:"advanced",codeExample:"// O(n log n) average"},{question:"Can quicksort be implemented iteratively?",shortAnswer:"Yes, using an explicit stack to manage subarray ranges.",explanation:"Iterative quicksort avoids recursion depth issues.",hint:"Explicit stack.",level:"advanced",codeExample:"// iterative quicksort"},{question:"What is the space complexity of iterative quicksort?",shortAnswer:"O(n) in the worst case (for the stack) and O(log n) on average.",explanation:"The explicit stack stores subarray ranges.",hint:"Stack space.",level:"advanced",codeExample:"// O(n) worst-case stack"},{question:"Why is quicksort preferred over merge sort for in-place sorting?",shortAnswer:"Because quicksort uses O(log n) space vs merge sort's O(n) space.",explanation:"Quicksort sorts in place, making it more memory efficient.",hint:"Memory efficiency.",level:"intermediate",codeExample:"// quicksort is in-place"},{question:"What is the time complexity of quicksort with median-of-three pivot on average?",shortAnswer:"O(n log n) — similar to standard quicksort.",explanation:"Median-of-three improves the average case but doesn't change the asymptotic complexity.",hint:"Still O(n log n).",level:"advanced",codeExample:"// O(n log n)"},{question:"What is the worst-case time complexity of quicksort with median-of-three pivot?",shortAnswer:"O(n²) — but it's extremely rare.",explanation:"Median-of-three makes worst-case much less likely but doesn't eliminate it.",hint:"Rare but possible.",level:"advanced",codeExample:"// O(n²) possible"},{question:"What is the time complexity of quicksort on random data with random pivot?",shortAnswer:"O(n log n) expected.",explanation:"Random pivot on random data gives good average-case performance.",hint:"Expected O(n log n).",level:"intermediate",codeExample:"// O(n log n)"},{question:"What is the lower bound for comparison-based sorting?",shortAnswer:"Ω(n log n).",explanation:"Quicksort achieves this lower bound on average.",hint:"Lower bound.",level:"advanced",codeExample:"// Ω(n log n)"},{question:"What is the time complexity of quicksort on an array with all equal elements?",shortAnswer:"O(n²) with naive partition, O(n log n) with a partition that handles duplicates.",explanation:"A naive partition puts all equal elements on one side, causing O(n²).",hint:"Handles duplicates.",level:"advanced",codeExample:"// can be O(n²) or O(n log n)"}],H=()=>{const[s,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 29"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Algorithm Analysis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Quick Sort Complexity Analysis"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Understanding the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n log n)"})," ","average-case and ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"O(n²)"})," worst-case complexity of quicksort — the fastest comparison-based sort in practice."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Quick Sort?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Quick sort"})," is a highly efficient ",e.jsx("strong",{children:"divide-and-conquer"})," sorting algorithm. It works by selecting a ",e.jsx("strong",{children:"pivot"})," element and partitioning the array into two subarrays: elements less than the pivot and elements greater than the pivot. The subarrays are then recursively sorted."]}),e.jsxs("p",{children:["Quick sort is known for its ",e.jsx("strong",{children:"excellent average-case performance"})," — O(n log n) — and its ",e.jsx("strong",{children:"in-place"})," nature (O(log n) extra space for recursion). However, it has a ",e.jsx("strong",{children:"worst-case O(n²)"})," complexity when the pivot selection is poor."]}),e.jsx("p",{children:"Think of it like organizing a library: you pick a book (the pivot), put all books with titles before it on the left, and all books after it on the right. Then you repeat this process on each side. It's fast and efficient in practice."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Quick Sort Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{step:"1. Choose Pivot",desc:"Select a pivot element (commonly the first, last, middle, or random element).",icon:"🎯"},{step:"2. Partition",desc:"Rearrange the array so all elements < pivot are on the left, all > pivot are on the right.",icon:"📊"},{step:"3. Recurse",desc:"Recursively apply quicksort to the left and right subarrays.",icon:"🔄"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-3xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{case:"Best Case (Ω(n log n))",desc:"When the pivot always divides the array into two equal halves.",example:"Pivot is always the median."},{case:"Worst Case (O(n²))",desc:"When the pivot is always the smallest or largest element (unbalanced).",example:"Sorted array with first/last pivot."},{case:"Average Case (Θ(n log n))",desc:"With random pivot, the expected complexity is O(n log n).",example:"Random pivot selection."}].map((r,a)=>e.jsxs("div",{className:t(i(a+3),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:r.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Partitioning"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Quick sort visualization",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow29",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Original Array: [10, 7, 8, 9, 1, 5]"}),e.jsx("text",{x:"400",y:"45",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Step 1: Choose pivot (last element: 5)"}),e.jsx("rect",{x:"370",y:"55",width:"60",height:"25",rx:"4",fill:"#f87171",opacity:"0.8"}),e.jsx("text",{x:"400",y:"73",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"5"}),e.jsx("text",{x:"400",y:"100",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Step 2: Partition around pivot"}),e.jsx("rect",{x:"150",y:"115",width:"120",height:"25",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"210",y:"133",textAnchor:"middle",fontSize:"11",fill:"white",children:"[1]"}),e.jsx("rect",{x:"300",y:"115",width:"60",height:"25",rx:"4",fill:"#f87171",opacity:"0.8"}),e.jsx("text",{x:"330",y:"133",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"5"}),e.jsx("rect",{x:"390",y:"115",width:"250",height:"25",rx:"4",fill:"#f472b6",opacity:"0.7"}),e.jsx("text",{x:"515",y:"133",textAnchor:"middle",fontSize:"11",fill:"white",children:"[10, 7, 8, 9]"}),e.jsx("text",{x:"400",y:"165",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Step 3: Recurse on left and right subarrays"}),e.jsx("rect",{x:"100",y:"180",width:"140",height:"25",rx:"4",fill:"#818cf8",opacity:"0.7"}),e.jsx("text",{x:"170",y:"198",textAnchor:"middle",fontSize:"11",fill:"white",children:"[1] ✓"}),e.jsx("rect",{x:"440",y:"180",width:"250",height:"25",rx:"4",fill:"#a78bfa",opacity:"0.7"}),e.jsx("text",{x:"565",y:"198",textAnchor:"middle",fontSize:"11",fill:"white",children:"[10, 7, 8, 9]"}),e.jsx("text",{x:"400",y:"225",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Step 4: Recursively sort [10, 7, 8, 9] ..."}),e.jsx("text",{x:"400",y:"265",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Sorted: [1, 5, 7, 8, 9, 10]"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Quick sort partitions around a pivot, then recursively sorts each side. The average case is O(n log n), but worst-case O(n²) when partitions are unbalanced."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"Best/Average: T(n) = 2T(n/2) + O(n)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Balanced partitions → O(n log n)"})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("p",{className:"font-mono text-lg text-center text-red-600 dark:text-red-400",children:"Worst: T(n) = T(n-1) + O(n)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Unbalanced partitions → O(n²)"})]})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n log n)"})," average,",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:" O(n²)"})," worst-case"]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})," (recursion stack in average case)"]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use random pivot",desc:"Random pivot selection eliminates the O(n²) worst-case for sorted data."},{tip:"Use median-of-three",desc:"Choosing the median of first, middle, and last elements improves performance."},{tip:"Switch to insertion sort for small subarrays",desc:"For n < 50, insertion sort is faster due to lower overhead."},{tip:"Quicksort is in-place",desc:"It uses O(log n) extra space for recursion, not O(n) like merge sort."}].map((r,a)=>e.jsxs("div",{className:t(i(a+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Choosing a bad pivot:"})," If you always choose the first or last element, a sorted array becomes O(n²). Always use random or median-of-three pivot."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Off-by-one errors in partition:"})," The partition function is tricky; off-by-one errors are common. Test with small arrays."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Quicksort must stop when the subarray size ≤ 1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overlooking that quicksort is unstable:"})," Equal elements may not maintain their relative order. Use merge sort if stability is required."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using quicksort on very small arrays:"})," For small subarrays (n &lt 20), insertion sort is often faster. Many optimized implementations switch to insertion sort.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once used quicksort on an already sorted array with first-element pivot and got O(n²) time. She learned to use random pivot."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use random pivot"})," to avoid worst-case O(n²) behavior."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use median-of-three pivot"})," for better average performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Switch to insertion sort"})," for subarrays with size &lt 20 for better performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative quicksort"})," to avoid recursion depth issues for very large arrays."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you explain the divide-and-conquer approach of quicksort?","✅ Do you know the average (O(n log n)) and worst (O(n²)) complexity?","✅ Can you write a recursive quicksort implementation?","✅ Do you understand why the pivot choice matters?","✅ Can you identify the recurrence for best and worst cases?","✅ Do you know when to use quicksort vs merge sort?"].map((r,a)=>e.jsx("div",{className:t(i(a+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For an already sorted array with the first element as pivot, how many partitions are needed? n partitions → O(n²). With a random pivot, it becomes O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use median-of-three pivot selection? How does it affect the worst-case performance?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 10,000 student records. Quicksort with random pivot will sort them in about 10,000 × log₂(10,000) ≈ 140,000 operations, but with a bad pivot, it could be 100,000,000 operations. Pivot choice matters!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Quick Sort — Recursive (Average O(n log n), Worst O(n²))"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive implementation of quicksort with last-element pivot."}),e.jsx(o,{fileModule:L,title:"QuickSortRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Quick Sort Analysis — Best vs Worst Case"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares quicksort performance with different pivot choices and input types."}),e.jsx(o,{fileModule:B,title:"QuickSortAnalysis.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Quick Sort Optimized — Median-of-Three Pivot"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Optimized quicksort with median-of-three pivot selection and insertion sort for small subarrays."}),e.jsx(o,{fileModule:P,title:"QuickSortOptimized.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(h,{title:"Quick Sort Complexity Analysis — FAQs",questions:M})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:"Quicksort is the fastest comparison-based sort in practice, but its worst-case O(n²) complexity makes it a fascinating study. I emphasize to students that the pivot choice is critical — random pivot selection effectively eliminates the worst-case behavior in practice. The recurrence for quicksort is a great example of how input distribution affects complexity: balanced partitions give O(n log n), unbalanced give O(n²). I also highlight that quicksort is in-place (O(log n) space) which makes it more memory-efficient than merge sort. Have students compare quicksort with merge sort on different input types to see the differences. Finally, remind them that Java's `Arrays.sort()` uses a dual-pivot quicksort for primitives, showing the practical importance of this algorithm."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 29 · Quick Sort Complexity Analysis · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeSlideUp_.*\\] {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));export{U as T,Q as a,Y as b,G as c,J as d};
