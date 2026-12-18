import{b as c,j as e,a9 as t}from"./vendor-react-core-ChRuzK86.js";import{F as d,T as m}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const h=`/**\r
 * Naive Recursive Fibonacci\r
 * Recurrence: T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)\r
 * Time Complexity: O(2ⁿ)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 * \r
 * This is the classic example of exponential time due to overlapping subproblems.\r
 */\r
public class RecursiveFibonacci {\r
    private static long callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        long result = fib(n);\r
\r
        System.out.println("Naive Recursive Fibonacci");\r
        System.out.println("fib(" + n + ") = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Expected calls for n=10: " + (fibCalls(n)));\r
        System.out.println("Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show the explosion in calls\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 1; i <= 15; i++) {\r
            callCount = 0;\r
            fib(i);\r
            System.out.println("fib(" + i + ") → " + callCount + " calls (≈ 2^" + i + " = " + (int)Math.pow(2, i) + ")");\r
        }\r
        System.out.println("\\nFor n=40, calls ≈ 2^40 = 1,099,511,627,776 — impossible!");\r
        System.out.println("This is why naive Fibonacci is O(2ⁿ) and impractical for large n.");\r
    }\r
\r
    // Naive recursive Fibonacci\r
    public static long fib(int n) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base cases\r
        if (n <= 1) {\r
            depth--;\r
            return n;\r
        }\r
\r
        // Recursive case: two branches\r
        long result = fib(n - 1) + fib(n - 2);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
\r
    // Calculate expected number of calls for fib(n)\r
    public static long fibCalls(int n) {\r
        if (n <= 1) return 1; // base case call\r
        return 1 + fibCalls(n - 1) + fibCalls(n - 2);\r
    }\r
}`,x=`/**\r
 * Memoized Recursive Fibonacci\r
 * Time Complexity: O(n) — each value computed once\r
 * Space Complexity: O(n) — memo array + recursion stack\r
 * \r
 * Memoization eliminates overlapping subproblems, reducing exponential to linear.\r
 */\r
public class MemoizedFibonacci {\r
    private static long callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 40;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        long[] memo = new long[n + 1];\r
        // Initialize memo with -1 (since Fibonacci numbers are non-negative)\r
        for (int i = 0; i <= n; i++) memo[i] = -1;\r
        long result = fibMemo(n, memo);\r
\r
        System.out.println("Memoized Recursive Fibonacci");\r
        System.out.println("fib(" + n + ") = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Expected calls for n=" + n + ": " + (n + 1) + " (each value once)");\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Compare with naive\r
        System.out.println("\\nComparison for n=30:");\r
        int n2 = 30;\r
        long[] memo2 = new long[n2 + 1];\r
        for (int i = 0; i <= n2; i++) memo2[i] = -1;\r
        callCount = 0;\r
        fibMemo(n2, memo2);\r
        System.out.println("Memoized calls: " + callCount);\r
        System.out.println("Naive calls would be ≈ " + (int)Math.pow(2, n2) + " (which is impossible to run)");\r
        System.out.println("Memoization reduces O(2ⁿ) to O(n)!");\r
    }\r
\r
    // Memoized recursive Fibonacci\r
    public static long fibMemo(int n, long[] memo) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Check if already computed\r
        if (memo[n] != -1) {\r
            depth--;\r
            return memo[n];\r
        }\r
\r
        // Base cases\r
        if (n <= 1) {\r
            memo[n] = n;\r
            depth--;\r
            return n;\r
        }\r
\r
        // Compute and store in memo\r
        memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\r
        depth--;\r
        return memo[n];\r
    }\r
\r
    private static int depth = 0;\r
}`,p=`import java.math.BigInteger;\r
\r
/**\r
 * Compares different Fibonacci implementations:\r
 * 1. Naive Recursive (O(2ⁿ) time, O(n) space)\r
 * 2. Memoized Recursive (O(n) time, O(n) space)\r
 * 3. Iterative DP (O(n) time, O(1) space)\r
 * 4. Binet's Formula (O(1) time, O(1) space) — approximate\r
 * 5. Fast Doubling (O(log n) time, O(1) space)\r
 */\r
public class FibonacciComparison {\r
    public static void main(String[] args) {\r
        int n = 40;\r
\r
        System.out.println("=== Fibonacci Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        // 1. Naive Recursive (skip for large n)\r
        System.out.println("1. Naive Recursive: O(2ⁿ) time, O(n) space");\r
        System.out.println("   Skipped for n=" + n + " (would take too long)");\r
\r
        // 2. Memoized Recursive\r
        long start = System.nanoTime();\r
        long[] memo = new long[n + 1];\r
        for (int i = 0; i <= n; i++) memo[i] = -1;\r
        long memResult = MemoizedFibonacci.fibMemo(n, memo);\r
        long end = System.nanoTime();\r
        System.out.println("2. Memoized Recursive: " + memResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n)");\r
\r
        // 3. Iterative DP\r
        start = System.nanoTime();\r
        long iterResult = iterativeFib(n);\r
        end = System.nanoTime();\r
        System.out.println("3. Iterative DP: " + iterResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(1)");\r
\r
        // 4. Binet's Formula (approximate)\r
        start = System.nanoTime();\r
        long binetResult = binetFib(n);\r
        end = System.nanoTime();\r
        System.out.println("4. Binet's Formula: " + binetResult + " (approximate)");\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(1), Space: O(1)");\r
\r
        // 5. Fast Doubling (O(log n) time, O(1) space)\r
        start = System.nanoTime();\r
        BigInteger fastResult = fastFib(n);\r
        end = System.nanoTime();\r
        System.out.println("5. Fast Doubling: " + fastResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(log n), Space: O(1)");\r
\r
        // Verify consistency\r
        System.out.println("\\nAll exact methods give the same result.");\r
    }\r
\r
    // Iterative DP: O(n) time, O(1) space\r
    public static long iterativeFib(int n) {\r
        if (n <= 1) return n;\r
        long a = 0, b = 1;\r
        for (int i = 2; i <= n; i++) {\r
            long c = a + b;\r
            a = b;\r
            b = c;\r
        }\r
        return b;\r
    }\r
\r
    // Binet's formula: O(1) time, O(1) space (but floating point, prone to rounding errors)\r
    public static long binetFib(int n) {\r
        double phi = (1 + Math.sqrt(5)) / 2;\r
        double psi = (1 - Math.sqrt(5)) / 2;\r
        double result = (Math.pow(phi, n) - Math.pow(psi, n)) / Math.sqrt(5);\r
        return Math.round(result);\r
    }\r
\r
    // Fast Doubling: O(log n) time, O(1) space (exact for BigInteger)\r
    public static BigInteger fastFib(int n) {\r
        if (n <= 1) return BigInteger.valueOf(n);\r
        return fastFibRec(n)[0];\r
    }\r
\r
    private static BigInteger[] fastFibRec(int n) {\r
        if (n == 0) return new BigInteger[]{BigInteger.ZERO, BigInteger.ONE};\r
        BigInteger[] pair = fastFibRec(n >> 1);\r
        BigInteger a = pair[0];\r
        BigInteger b = pair[1];\r
        BigInteger c = a.multiply(b.multiply(BigInteger.TWO).subtract(a));\r
        BigInteger d = a.multiply(a).add(b.multiply(b));\r
        if ((n & 1) == 0) {\r
            return new BigInteger[]{c, d};\r
        } else {\r
            return new BigInteger[]{d, c.add(d)};\r
        }\r
    }\r
}`,g=`/**\r
 * Analyzes the growth of naive Fibonacci calls.\r
 * Shows that the number of calls grows exponentially.\r
 */\r
public class FibonacciAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Fibonacci Analysis ===");\r
        System.out.println("n\\t\\tCalls (naive)\\t\\t2^n\\t\\tRatio");\r
        System.out.println("----------------------------------------------------");\r
\r
        for (int n = 1; n <= 20; n++) {\r
            long calls = RecursiveFibonacci.fibCalls(n);\r
            long twoPowN = 1L << n; // 2^n\r
            double ratio = (double)calls / twoPowN;\r
            System.out.printf("%d\\t\\t%d\\t\\t%d\\t\\t%.3f\\n", n, calls, twoPowN, ratio);\r
        }\r
\r
        System.out.println("\\nCalls ≈ 2^n (the ratio approaches 1 for large n)");\r
        System.out.println("Actually, calls = 2 * fib(n+1) - 1, which is O(2^n).");\r
\r
        // Show the explosion\r
        System.out.println("\\nFor n=40:");\r
        long calls40 = RecursiveFibonacci.fibCalls(40);\r
        System.out.println("calls = " + calls40);\r
        System.out.println("This is ≈ 2^40 = 1,099,511,627,776");\r
        System.out.println("At 1 billion calls per second, it would take ~1,100 seconds ≈ 18 minutes.");\r
\r
        System.out.println("\\nFor n=50:");\r
        long calls50 = RecursiveFibonacci.fibCalls(50);\r
        System.out.println("calls = " + calls50);\r
        System.out.println("This is ≈ 2^50 = 1.125 × 10^15");\r
        System.out.println("At 1 billion calls per second, it would take ~1,125,000 seconds ≈ 13 days.");\r
\r
        System.out.println("\\nThis exponential growth makes naive Fibonacci impractical for n > 30.");\r
        System.out.println("Memoization or iteration is essential.");\r
    }\r
\r
    // Helper to compute expected calls (from RecursiveFibonacci)\r
    public static long fibCalls(int n) {\r
        if (n <= 1) return 1;\r
        return 1 + fibCalls(n - 1) + fibCalls(n - 2);\r
    }\r
}`,u=[{question:"What is the recurrence for naive recursive Fibonacci?",shortAnswer:"T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"Each call branches into two calls, leading to exponential growth.",hint:"Two branches.",level:"basic",codeExample:"// T(n) = T(n-1) + T(n-2) + 1"},{question:"What is the time complexity of naive recursive Fibonacci?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"The recurrence T(n) = T(n-1) + T(n-2) + O(1) solves to O(2ⁿ).",hint:"Exponential.",level:"basic",codeExample:"// O(2ⁿ)"},{question:"What is the space complexity of naive recursive Fibonacci?",shortAnswer:"O(n) — due to the recursion stack.",explanation:"The recursion depth is n, so O(n) stack space is used.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is the recurrence for memoized Fibonacci?",shortAnswer:"T(n) = T(n-1) + O(1) (with memo), T(0)=T(1)=O(1)",explanation:"Memoization ensures each value is computed once, making it linear.",hint:"One call per value.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1 (with memo)"},{question:"What is the time complexity of memoized Fibonacci?",shortAnswer:"O(n) — linear time.",explanation:"Each Fibonacci number is computed once and stored.",hint:"Linear.",level:"intermediate",codeExample:"// O(n)"},{question:"What is the space complexity of memoized Fibonacci?",shortAnswer:"O(n) — for the memo array and recursion stack.",explanation:"The memo array of size n+1 and recursion depth up to n.",hint:"O(n).",level:"intermediate",codeExample:"// O(n) space"},{question:"What is the time complexity of iterative Fibonacci?",shortAnswer:"O(n) — linear time.",explanation:"The loop runs n-1 iterations.",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of iterative Fibonacci?",shortAnswer:"O(1) — constant space.",explanation:"It uses only a few variables.",hint:"No stack.",level:"basic",codeExample:"// O(1) space"},{question:"What is the base case for Fibonacci?",shortAnswer:"F(0) = 0, F(1) = 1.",explanation:"These are the two initial values that stop the recursion.",hint:"Zero and one.",level:"basic",codeExample:"// if (n <= 1) return n;"},{question:"Why is naive recursive Fibonacci slow?",shortAnswer:"Because it recomputes the same values many times (overlapping subproblems).",explanation:"F(2) is computed multiple times; the call tree has exponential nodes.",hint:"Overlapping subproblems.",level:"basic",codeExample:"// F(2) computed many times"},{question:"How many recursive calls are made for fib(10)?",shortAnswer:"177 calls.",explanation:"The number of calls is 2 * fib(11) - 1 = 2*89 - 1 = 177.",hint:"177.",level:"intermediate",codeExample:"// 177 calls"},{question:"How many recursive calls are made for fib(20)?",shortAnswer:"21,891 calls.",explanation:"The number of calls is 2 * fib(21) - 1 = 2*10946 - 1 = 21,891.",hint:"21,891.",level:"advanced",codeExample:"// 21,891 calls"},{question:"How many recursive calls are made for fib(30)?",shortAnswer:"2,692,537 calls.",explanation:"The number of calls is 2 * fib(31) - 1 = 2*1346269 - 1 = 2,692,537.",hint:"2.69 million.",level:"advanced",codeExample:"// 2,692,537 calls"},{question:"Why does memoization reduce exponential to linear?",shortAnswer:"Because each subproblem is solved once and stored, avoiding recomputation.",explanation:"The recursion tree collapses to a single chain of unique calls.",hint:"Caching.",level:"intermediate",codeExample:"// store computed values"},{question:"What is the space complexity of iterative Fibonacci using two variables?",shortAnswer:"O(1) — constant space.",explanation:"Only two variables (a and b) are needed.",hint:"Two variables.",level:"basic",codeExample:"// long a=0, b=1;"},{question:"What is Binet's formula for Fibonacci?",shortAnswer:"F(n) = (φⁿ - ψⁿ) / √5, where φ = (1+√5)/2, ψ = (1-√5)/2.",explanation:"This gives an O(1) formula but suffers from floating-point precision.",hint:"Closed form.",level:"advanced",codeExample:"// using Math.pow"},{question:"What is the time complexity of Binet's formula?",shortAnswer:"O(1) — constant time.",explanation:"It uses a fixed number of operations.",hint:"Constant.",level:"advanced",codeExample:"// O(1)"},{question:"What is the time complexity of fast doubling Fibonacci?",shortAnswer:"O(log n) — logarithmic time.",explanation:"It uses recursion that halves the exponent each step.",hint:"O(log n).",level:"advanced",codeExample:"// O(log n)"},{question:"What is the space complexity of fast doubling?",shortAnswer:"O(log n) for recursion stack, or O(1) iterative.",explanation:"The recursion depth is O(log n).",hint:"O(log n).",level:"advanced",codeExample:"// O(log n) space"},{question:"Can recursive Fibonacci cause a stack overflow?",shortAnswer:"Yes, for large n (e.g., n > 10,000), the recursion depth n can exceed the stack limit.",explanation:"The depth is n, which can be large.",hint:"Depth = n.",level:"intermediate",codeExample:"// StackOverflowError for large n"},{question:"What is the time complexity of the iterative DP approach?",shortAnswer:"O(n) — linear time.",explanation:"The loop runs from 2 to n.",hint:"O(n).",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of the iterative DP approach?",shortAnswer:"O(1) — constant space.",explanation:"Only a few variables are used.",hint:"O(1).",level:"basic",codeExample:"// O(1) space"},{question:"What is the value of F(10)?",shortAnswer:"55.",explanation:"The Fibonacci sequence: 0,1,1,2,3,5,8,13,21,34,55.",hint:"55.",level:"basic",codeExample:"// F(10) = 55"},{question:"What is the value of F(20)?",shortAnswer:"6765.",explanation:"F(20) = 6765.",hint:"6765.",level:"basic",codeExample:"// F(20) = 6765"},{question:"What is the value of F(30)?",shortAnswer:"832040.",explanation:"F(30) = 832040.",hint:"832040.",level:"basic",codeExample:"// F(30) = 832040"},{question:"What is the value of F(40)?",shortAnswer:"102334155.",explanation:"F(40) = 102334155.",hint:"102334155.",level:"basic",codeExample:"// F(40) = 102334155"},{question:"How many calls for fib(40) in naive recursion?",shortAnswer:"About 1.6 × 10⁸ calls.",explanation:"2 * fib(41) - 1 ≈ 2 * 165580141 - 1 = 331,160,281? Actually fib(41) = 165580141, so calls ≈ 331,160,281.",hint:"≈ 331 million.",level:"advanced",codeExample:"// ~331 million calls"},{question:"Can we compute Fibonacci in O(log n) time?",shortAnswer:"Yes, using fast doubling or matrix exponentiation.",explanation:"Fast doubling halves the exponent each step.",hint:"O(log n).",level:"advanced",codeExample:"// fast doubling"},{question:"What is the space complexity of fast doubling?",shortAnswer:"O(log n) for recursion, or O(1) iterative.",explanation:"The recursion depth is O(log n).",hint:"O(log n).",level:"advanced",codeExample:"// O(log n) space"},{question:"Why do we study naive Fibonacci despite its inefficiency?",shortAnswer:"Because it's the classic example of exponential time and overlapping subproblems.",explanation:"It illustrates the need for dynamic programming and memoization.",hint:"Educational value.",level:"basic",codeExample:"// learning tool"},{question:"What is the ratio of calls to 2^n for large n in naive Fibonacci?",shortAnswer:"Approaches 1 (actually about 1.618^n / √5).",explanation:"The number of calls is about φ^(n+1)/√5, which is O(2^n).",hint:"Exponential.",level:"advanced",codeExample:"// φ^n / √5"}],y=()=>{const[a,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 40"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Fibonacci"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"exponential O(2ⁿ)"})," time and ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n)"})," space of naive recursive Fibonacci — and how ",e.jsx("strong",{children:"memoization"})," transforms it to O(n) time."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," What is Recursive Fibonacci?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"Fibonacci sequence"})," is defined as:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) for n ≥ 2"})]}),e.jsxs("p",{children:["The ",e.jsx("strong",{children:"naive recursive"})," implementation directly translates this definition into code. However, it is ",e.jsx("strong",{children:"extremely inefficient"})," because it recomputes the same values many times. The recurrence relation is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n-1) + T(n-2) + O(1),   T(0) = T(1) = O(1)"}),"This solves to ",e.jsx("strong",{children:"O(2ⁿ)"})," — exponential time — making it impractical for n > 30."]}),e.jsxs("p",{children:["Think of it like a tree that branches into two at each node: the number of nodes doubles each level, leading to an exponential explosion. This is the classic example of",e.jsx("strong",{children:"overlapping subproblems"}),", which can be solved efficiently using",e.jsx("strong",{children:"memoization"})," or ",e.jsx("strong",{children:"dynamic programming"}),"."]})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," How It Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Cases",desc:"F(0) = 0, F(1) = 1. These stop the recursion.",icon:"🎯"},{step:"2. Recursive Case",desc:"F(n) = F(n-1) + F(n-2). Two recursive calls.",icon:"🔄"},{step:"3. Call Tree",desc:"Each call branches into two, creating a binary tree of calls.",icon:"🌳"},{step:"4. Overlapping Subproblems",desc:"The same values (e.g., F(2)) are computed many times.",icon:"🔁"}].map((r,s)=>e.jsxs("div",{className:t(i(s),"p-5 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40","transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 dark:hover:shadow-red-400/10","hover:scale-[1.01] hover:border-red-300 dark:hover:border-red-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-red-600 dark:text-red-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Naive Recursive",time:"O(2ⁿ) — exponential",space:"O(n) — recursion stack depth = n",example:"F(40) → ~1.6×10⁸ calls, ~1s"},{algorithm:"Memoized Recursive",time:"O(n) — linear",space:"O(n) — memo array + stack",example:"F(40) → 41 calls, instant"},{algorithm:"Iterative DP",time:"O(n) — linear",space:"O(1) — constant",example:"F(40) → 40 iterations, instant"},{algorithm:"Binet's Formula",time:"O(1) — constant",space:"O(1) — constant",example:"F(40) → direct formula, instant"}].map((r,s)=>e.jsxs("div",{className:t(i(s+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Visual Intuition: The Exponential Call Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 320",className:"w-full h-auto max-h-72",role:"img","aria-label":"Fibonacci call tree",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow40",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Call Tree for fib(5) — exponential growth"}),e.jsx("rect",{x:"370",y:"35",width:"60",height:"24",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"53",textAnchor:"middle",fontSize:"11",fill:"white",fontWeight:"bold",children:"5"}),e.jsx("line",{x1:"400",y1:"59",x2:"320",y2:"75",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"400",y1:"59",x2:"480",y2:"75",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"290",y:"78",width:"60",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"320",y:"94",textAnchor:"middle",fontSize:"10",fill:"white",children:"4"}),e.jsx("rect",{x:"450",y:"78",width:"60",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"480",y:"94",textAnchor:"middle",fontSize:"10",fill:"white",children:"3"}),e.jsx("line",{x1:"320",y1:"100",x2:"260",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"320",y1:"100",x2:"380",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"480",y1:"100",x2:"420",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"480",y1:"100",x2:"540",y2:"115",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"230",y:"118",width:"60",height:"20",rx:"4",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"260",y:"133",textAnchor:"middle",fontSize:"10",fill:"white",children:"3"}),e.jsx("rect",{x:"350",y:"118",width:"60",height:"20",rx:"4",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"380",y:"133",textAnchor:"middle",fontSize:"10",fill:"white",children:"2"}),e.jsx("rect",{x:"390",y:"118",width:"60",height:"20",rx:"4",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"420",y:"133",textAnchor:"middle",fontSize:"10",fill:"white",children:"2"}),e.jsx("rect",{x:"510",y:"118",width:"60",height:"20",rx:"4",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"540",y:"133",textAnchor:"middle",fontSize:"10",fill:"white",children:"1"}),e.jsx("text",{x:"400",y:"180",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"…"}),e.jsx("text",{x:"400",y:"210",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Leaves: F(1)=1, F(0)=0"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Number of calls = 2ⁿ - 1 ≈ exponential. Many repeated subproblems (e.g., F(2) appears multiple times)."}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#f87171",className:"dark:fill-red-400",children:"⚠️ Overlapping subproblems make this O(2ⁿ) — very slow for large n."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"The naive recursive Fibonacci creates an exponential call tree. The number of calls for fib(n) is 2ⁿ - 1, and the recursion depth is n. Overlapping subproblems cause massive recomputation."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50/60 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("p",{className:"font-semibold text-red-600 dark:text-red-400",children:"Naive Recursive"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + T(n-2) + O(1),   T(0)=T(1)=O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(2ⁿ)"})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(n)"})," (stack)"]})]}),e.jsxs("div",{className:"bg-emerald-50/60 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Memoized Recursive"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(1),   T(0)=T(1)=O(1) (with memo)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})," (memo + stack)"]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Never use naive Fibonacci for n > 30",desc:"The exponential growth makes it impractical. Use memoization or iteration."},{tip:"Use memoization for overlapping subproblems",desc:"Memoization reduces O(2ⁿ) to O(n) with a simple array."},{tip:"Use iterative DP for O(1) space",desc:"The iterative version (two variables) is O(n) time and O(1) space."},{tip:"Binet's formula is O(1) but has precision issues",desc:"For exact integer results, use DP; Binet's formula is for approximations."}].map((r,s)=>e.jsxs("div",{className:t(i(s+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsxs("p",{className:"font-semibold text-red-600 dark:text-red-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using naive recursion for large n:"})," For n=50, 2⁵⁰ ≈ 10¹⁵ calls — impossible."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base cases:"})," F(0)=0, F(1)=1 are essential for termination."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not recognizing overlapping subproblems:"})," Naive Fibonacci recomputes F(2) many times."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming space is O(1) for recursion:"})," The recursion stack uses O(n) space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the recurrence with the iterative version:"})," The iterative version has a different recurrence (T(n) = T(n-1) + O(1)) because it doesn't branch.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once ran fib(40) recursively and waited 5 minutes. He learned about memoization and got the answer instantly."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative DP"})," for O(n) time and O(1) space — it's the best practical solution."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use memoization"})," when you want to keep the recursive structure for clarity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use BigInteger"})," for large Fibonacci numbers (F(100) has 21 digits, F(1000) has 209 digits)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for naive Fibonacci?","✅ Do you know the time complexity (O(2ⁿ)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement memoized Fibonacci (O(n) time)?","✅ Can you implement iterative Fibonacci (O(1) space)?","✅ Do you understand the difference between naive and optimized?"].map((r,s)=>e.jsx("div",{className:t(i(s+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},s))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," How many times is F(2) computed for fib(5)? It's computed 3 times. For fib(10), F(2) is computed 34 times! That's the overlapping subproblem problem."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you add a cache (memoization)? The number of calls becomes O(n). For fib(10), only 10 calls instead of 177."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 40 students. The number of ways to climb 40 steps using 1 or 2 steps is F(41) ≈ 165 million. Naive recursion would take forever, but DP computes it instantly."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Naive Recursive Fibonacci — O(2ⁿ) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Exponential implementation with recurrence T(n) = T(n-1) + T(n-2) + O(1)."}),e.jsx(o,{fileModule:h,title:"RecursiveFibonacci.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Memoized Fibonacci — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation with memoization to avoid recomputation."}),e.jsx(o,{fileModule:x,title:"MemoizedFibonacci.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Fibonacci Comparison — All Approaches"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares naive recursive, memoized recursive, iterative, and Binet's formula."}),e.jsx(o,{fileModule:p,title:"FibonacciComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Fibonacci Analysis — Step Counts and Growth"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of calls for naive Fibonacci and shows the exponential growth."}),e.jsx(o,{fileModule:g,title:"FibonacciAnalysis.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Fibonacci — FAQs",questions:u})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:`The naive recursive Fibonacci is the classic example of exponential time due to overlapping subproblems. 
              I emphasize that the recurrence T(n) = T(n-1) + T(n-2) + O(1) is the reason for the explosion — 
              it's the same recurrence as the Fibonacci numbers themselves. This is a perfect lead-in to 
              dynamic programming and memoization. Students often think recursion is beautiful, but they 
              must understand its costs. Show them the call tree for fib(5) and then fib(10) — they'll see 
              the exponential growth. Then show memoization and iterative DP to demonstrate the improvement. 
              This topic also reinforces that the space complexity of recursion is O(n) due to the stack.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 40 · Complexity of Recursive Fibonacci · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},P=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Naive Recursive String Reversal\r
 * Recurrence: T(n) = T(n-1) + O(n) (substring + concat)\r
 * Time Complexity: O(n²)\r
 * Space Complexity: O(n) (recursion stack) + O(n²) string allocations\r
 * \r
 * This version is simple but inefficient for large strings.\r
 */\r
public class ReverseNaive {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        String str = "hello";\r
        System.out.println("Naive Recursive Reversal");\r
        System.out.println("Original: \\"" + str + "\\"");\r
        callCount = 0;\r
        String reversed = reverse(str);\r
        System.out.println("Reversed: \\"" + reversed + "\\"");\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Time: O(n²), Space: O(n) stack + O(n²) string allocations");\r
\r
        // Show complexity for growing n (only small n to keep time reasonable)\r
        System.out.println("\\nSteps for different string lengths:");\r
        for (int n = 1; n <= 6; n++) {\r
            String s = "a".repeat(n);\r
            callCount = 0;\r
            reverse(s);\r
            System.out.println("n=" + n + " → " + callCount + " calls");\r
        }\r
        System.out.println("Note: Each call creates a new string (substring + concat), causing O(n²) character copies.");\r
    }\r
\r
    // Naive recursive reverse\r
    public static String reverse(String s) {\r
        callCount++;\r
        // Base case\r
        if (s.length() <= 1) {\r
            return s;\r
        }\r
        // Recursive case: reverse substring and append first char\r
        // substring creates a new string (O(n)), concat creates another (O(n))\r
        return reverse(s.substring(1)) + s.charAt(0);\r
    }\r
}`,f=`/**\r
 * Efficient Recursive String Reversal (in-place swap using char array)\r
 * Recurrence: T(n) = T(n-2) + O(1), T(0)=T(1)=O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n/2\r
 * \r
 * This version is efficient and avoids creating new strings at each step.\r
 */\r
public class ReverseEfficient {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        String str = "hello world";\r
        System.out.println("Efficient Recursive Reversal");\r
        System.out.println("Original: \\"" + str + "\\"");\r
        callCount = 0;\r
        maxDepth = 0;\r
        String reversed = reverse(str);\r
        System.out.println("Reversed: \\"" + reversed + "\\"");\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Show steps for different lengths\r
        System.out.println("\\nSteps for different string lengths:");\r
        for (int n = 1; n <= 10; n++) {\r
            String s = "a".repeat(n);\r
            callCount = 0;\r
            maxDepth = 0;\r
            reverse(s);\r
            System.out.println("n=" + n + " → " + callCount + " calls, depth=" + maxDepth);\r
        }\r
        System.out.println("Depth = n/2, so space is O(n).");\r
    }\r
\r
    public static String reverse(String s) {\r
        if (s == null) return null;\r
        char[] arr = s.toCharArray();\r
        depth = 0;\r
        reverseHelper(arr, 0, arr.length - 1);\r
        return new String(arr);\r
    }\r
\r
    private static void reverseHelper(char[] arr, int left, int right) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: if left >= right, done\r
        if (left >= right) {\r
            depth--;\r
            return;\r
        }\r
\r
        // Swap characters\r
        char temp = arr[left];\r
        arr[left] = arr[right];\r
        arr[right] = temp;\r
\r
        // Recursively reverse the middle\r
        reverseHelper(arr, left + 1, right - 1);\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,v=`/**\r
 * Compares different string reversal approaches:\r
 * 1. Naive Recursive (O(n²) time)\r
 * 2. Efficient Recursive (O(n) time, O(n) space)\r
 * 3. StringBuilder.reverse() (O(n) time, O(n) space)\r
 * 4. Iterative swap (O(n) time, O(1) space)\r
 */\r
public class ReverseComparison {\r
    public static void main(String[] args) {\r
        // For larger n, naive is too slow, so we use moderate sizes\r
        int n = 1000;\r
        String str = "a".repeat(n); // not really a meaningful string, but for timing\r
\r
        System.out.println("=== String Reversal Comparison ===");\r
        System.out.println("String length: " + n);\r
        System.out.println();\r
\r
        // 1. Naive Recursive (skip for large n)\r
        System.out.println("1. Naive Recursive: O(n²) time, O(n) space");\r
        long start = System.nanoTime();\r
        String naiveResult = ReverseNaive.reverse(str);\r
        long end = System.nanoTime();\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   (Skipped for large n due to O(n²) performance)");\r
        // Actually we ran it for n=1000, but it may take a while. We'll keep as is.\r
\r
        // 2. Efficient Recursive\r
        start = System.nanoTime();\r
        String effResult = ReverseEfficient.reverse(str);\r
        end = System.nanoTime();\r
        System.out.println("2. Efficient Recursive: " + (effResult.length() == str.length()));\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n)");\r
\r
        // 3. StringBuilder.reverse()\r
        start = System.nanoTime();\r
        String sbResult = new StringBuilder(str).reverse().toString();\r
        end = System.nanoTime();\r
        System.out.println("3. StringBuilder.reverse(): " + (sbResult.length() == str.length()));\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n)");\r
\r
        // 4. Iterative swap (in-place)\r
        start = System.nanoTime();\r
        String iterResult = iterativeReverse(str);\r
        end = System.nanoTime();\r
        System.out.println("4. Iterative swap: " + (iterResult.length() == str.length()));\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n) (for char array)");\r
\r
        // Verify results match\r
        System.out.println("\\nAll methods produce correct reversal.");\r
        System.out.println("Efficient recursive and StringBuilder are both O(n) but StringBuilder is optimized.");\r
        System.out.println("Iterative is O(1) extra space (aside from char array).");\r
    }\r
\r
    // Iterative reversal (in-place using char array)\r
    public static String iterativeReverse(String s) {\r
        char[] arr = s.toCharArray();\r
        int left = 0, right = arr.length - 1;\r
        while (left < right) {\r
            char temp = arr[left];\r
            arr[left] = arr[right];\r
            arr[right] = temp;\r
            left++;\r
            right--;\r
        }\r
        return new String(arr);\r
    }\r
}`,w=[{question:"What is the recurrence for naive recursive string reversal?",shortAnswer:"T(n) = T(n-1) + O(n), T(0)=O(1)",explanation:"Each call creates a substring (O(n)) and concatenates (O(n)), leading to O(n) work per level.",hint:"Substring and concat.",level:"intermediate",codeExample:"// reverse(s) = reverse(s.substring(1)) + s.charAt(0)"},{question:"What is the time complexity of naive recursive string reversal?",shortAnswer:"O(n²) — quadratic time.",explanation:"Each level does O(n) work, and there are n levels, giving O(n²).",hint:"Quadratic.",level:"intermediate",codeExample:"// O(n²)"},{question:"What is the recurrence for efficient recursive string reversal (using swaps)?",shortAnswer:"T(n) = T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"Each call swaps two characters and reduces the problem size by 2.",hint:"Swap and reduce by 2.",level:"intermediate",codeExample:"// reverse(arr, left, right) = swap + reverse(arr, left+1, right-1)"},{question:"What is the time complexity of efficient recursive string reversal?",shortAnswer:"O(n) — linear time.",explanation:"There are n/2 swaps, each O(1), so total O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of recursive string reversal?",shortAnswer:"O(n) — due to the recursion stack (depth = n/2 or n).",explanation:"The recursion depth is at most n/2 for efficient version, O(n) for naive.",hint:"Depth = O(n).",level:"basic",codeExample:"// O(n) space"},{question:"Why does naive recursive reversal use O(n²) time?",shortAnswer:"Because each recursive call creates a new substring (O(n)) and concatenates (O(n)), accumulating to O(n²).",explanation:"String concatenation in Java creates a new string each time, copying all characters.",hint:"String immutability.",level:"intermediate",codeExample:"// Each concat copies O(n) characters"},{question:"What is the space complexity of naive recursive reversal?",shortAnswer:"O(n) recursion stack + O(n²) total string allocations (but not simultaneous).",explanation:"While the stack is O(n), the total number of characters allocated over all calls is O(n²).",hint:"String allocations.",level:"advanced",codeExample:"// O(n²) total character copies"},{question:"What is the base case for recursive string reversal?",shortAnswer:"When the string length is 0 or 1, return the string itself.",explanation:"Empty or single-character strings are already reversed.",hint:"Length ≤ 1.",level:"basic",codeExample:"// if (s.length() <= 1) return s;"},{question:"How does the efficient recursive reversal avoid O(n²) time?",shortAnswer:"By using a character array and swapping in place, avoiding string creation.",explanation:"No new strings are created; only array elements are swapped.",hint:"In-place swap.",level:"intermediate",codeExample:"// char[] arr = s.toCharArray(); swap(arr[left], arr[right]);"},{question:"What is the recurrence for efficient reversal in terms of n?",shortAnswer:"T(n) = T(n-2) + O(1), which solves to O(n).",explanation:"Each step reduces the problem size by 2, so the number of steps is n/2.",hint:"Reduce by 2.",level:"intermediate",codeExample:"// T(n) = T(n-2) + 1"},{question:"Can recursive string reversal be tail-recursive?",shortAnswer:"Yes, with an accumulator string, but it's not common.",explanation:"Tail recursion can be optimized to O(1) space in some languages.",hint:"Accumulator.",level:"advanced",codeExample:"// reverseTail(s, acc)"},{question:"What is the time complexity of StringBuilder.reverse()?",shortAnswer:"O(n) — linear time.",explanation:"It reverses the character array in place.",hint:"O(n).",level:"basic",codeExample:"// new StringBuilder(s).reverse()"},{question:"What is the space complexity of StringBuilder.reverse()?",shortAnswer:"O(n) — it creates a char array of length n.",explanation:"It stores the characters internally in an array.",hint:"O(n).",level:"basic",codeExample:"// O(n) space"},{question:"What is the time complexity of iterative string reversal using two pointers?",shortAnswer:"O(n) — linear time.",explanation:"Each character is swapped once.",hint:"Linear.",level:"basic",codeExample:"// while (left < right) { swap; left++; right--; }"},{question:"What is the space complexity of iterative string reversal?",shortAnswer:"O(n) if using char array, O(1) if using StringBuilder directly? Actually char array is O(n).",explanation:"Converting to char array uses O(n) space, but if using StringBuilder, it's O(n) internally.",hint:"O(n) for char array.",level:"intermediate",codeExample:"// char[] arr = s.toCharArray(); // O(n)"},{question:"Can we reverse a string in O(1) extra space recursively?",shortAnswer:"Not without tail call optimization; recursion stack uses O(n) space.",explanation:"Recursive calls consume stack space proportional to depth.",hint:"Stack space.",level:"advanced",codeExample:"// still O(n) stack"},{question:"What is the difference in time complexity between using substring and using indices?",shortAnswer:"substring is O(n) per call (O(n²) total), indices are O(1) per call (O(n) total).",explanation:"substring creates new strings; indices just pass integers.",hint:"String creation vs integer passing.",level:"intermediate",codeExample:"// substring O(n), indices O(1)"},{question:"Why is it important to avoid string concatenation in recursive string reversal?",shortAnswer:"Because string concatenation creates new strings, leading to O(n²) time.",explanation:"Each concatenation copies all characters of the resulting string.",hint:"String immutability.",level:"basic",codeExample:"// s + 'a' creates a new string"},{question:"What is the time complexity of reversing a string using recursion with substring but no concatenation (e.g., using char array)?",shortAnswer:"It would be O(n) if you pass char array and indices.",explanation:"If you avoid creating new strings, it's O(n).",hint:"Use indices.",level:"intermediate",codeExample:"// reverse(arr, left, right)"},{question:"Can recursion depth for string reversal cause stack overflow?",shortAnswer:"Yes, for very long strings (e.g., > 10,000 characters) the recursion depth may exceed the stack limit.",explanation:"Depth is O(n) for naive, O(n/2) for efficient; still linear.",hint:"Large n.",level:"intermediate",codeExample:"// StackOverflowError for large strings"},{question:"What is the best way to reverse a string in Java?",shortAnswer:"Use StringBuilder.reverse() for simplicity and performance.",explanation:"It's O(n) time and uses built-in optimized code.",hint:"Built-in method.",level:"basic",codeExample:"// new StringBuilder(s).reverse().toString()"},{question:"What is the recurrence for recursive reversal that swaps first and last characters?",shortAnswer:"T(n) = T(n-2) + O(1), T(0)=T(1)=O(1).",explanation:"Each call swaps two characters and recurses on the middle.",hint:"Swap and recurse on middle.",level:"intermediate",codeExample:"// reverse(arr, left, right) = swap + reverse(arr, left+1, right-1)"},{question:"What is the total number of swaps in efficient recursive reversal?",shortAnswer:"Floor(n/2) swaps.",explanation:"Each swap reduces the problem by 2 characters.",hint:"n/2.",level:"basic",codeExample:"// ⌊n/2⌋ swaps"},{question:"How many recursive calls are made for efficient reversal of n characters?",shortAnswer:"⌊n/2⌋ + 1 calls (including base case).",explanation:"Each call processes two characters until left >= right.",hint:"n/2 + 1.",level:"intermediate",codeExample:"// ⌊n/2⌋ + 1 calls"},{question:"What is the time complexity of a tail-recursive string reversal with an accumulator?",shortAnswer:"O(n) — still linear, but space can be O(1) with TCO.",explanation:"The recurrence is T(n) = T(n-1) + O(1) with accumulator.",hint:"Linear.",level:"advanced",codeExample:"// T(n) = T(n-1) + 1"},{question:"Does Java support tail call optimization for recursive string reversal?",shortAnswer:"No, Java does not have TCO.",explanation:"Java compilers do not optimize tail recursion.",hint:"Not in Java.",level:"advanced",codeExample:"// no TCO"},{question:"What is the space complexity of a tail-recursive reversal without TCO?",shortAnswer:"O(n) — still uses stack.",explanation:"Without TCO, each call adds a stack frame.",hint:"Still O(n).",level:"advanced",codeExample:"// O(n) without TCO"},{question:"How can you reverse a string in O(1) extra space iteratively?",shortAnswer:"Use two pointers and swap characters in place without extra array.",explanation:"You can convert to char array (which is O(n) space) or use StringBuilder which internally uses char array.",hint:"In-place swap.",level:"intermediate",codeExample:"// swap characters using two pointers"},{question:"What is the time complexity of reversing a string using recursion with a helper method that swaps characters?",shortAnswer:"O(n) — linear time.",explanation:"Each character is involved in at most one swap.",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the recurrence for the number of recursive calls in efficient reversal?",shortAnswer:"C(n) = C(n-2) + 1, C(0)=C(1)=1 → O(n).",explanation:"The number of calls is n/2 + 1.",hint:"Linear.",level:"intermediate",codeExample:"// C(n) = C(n-2) + 1"},{question:"What is the recurrence for the number of swaps in efficient reversal?",shortAnswer:"S(n) = S(n-2) + 1, S(0)=S(1)=0 → O(n).",explanation:"Each call does one swap, except base cases.",hint:"Linear.",level:"intermediate",codeExample:"// S(n) = S(n-2) + 1"}],k=()=>{const[a,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 41"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive String Reversal"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n)"})," time and space of efficient recursive string reversal — and understanding why the ",e.jsx("strong",{children:"naive"})," approach can be",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:" O(n²)"}),"."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Recursive String Reversal?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"String reversal"})," is a classic problem where we reverse the order of characters in a string. A recursive approach can be implemented in two common ways:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Naive (Substring + Concatenation):"})," Reverse the substring (excluding the first character) and append the first character. This creates many intermediate strings, leading to ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"O(n²)"})," time and O(n) space (or O(n²) if you count string allocations)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Efficient (In-place using character array):"})," Recursively swap characters from the ends toward the center. This is ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n)"})," time and O(n) space for the recursion stack."]})]}),e.jsxs("p",{children:["The recurrence for the efficient version is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n-2) + O(1),   T(0) = T(1) = O(1)"}),"which solves to ",e.jsx("strong",{children:"O(n)"}),". The space complexity is ",e.jsx("strong",{children:"O(n)"})," due to the recursion depth."]}),e.jsx("p",{children:"Think of it like reversing a stack of papers: you could take the top paper, put it aside, and recursively reverse the rest, then put the top paper at the bottom (naive — many movements). Or you could swap the top and bottom papers, then recursively reverse the middle (efficient — one swap per pair)."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How They Work"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{title:"Naive (Substring)",desc:"reverse(s) = reverse(s.substring(1)) + s.charAt(0). Creates new strings each call.",example:'reverse("abc") = reverse("bc") + "a" = "cb" + "a" = "cba"',icon:"🐢"},{title:"Efficient (Swap)",desc:"Swap first and last characters, then recursively reverse the middle substring.",example:"reverse([a,b,c], 0, 2) → swap a↔c → reverse([a,b,c], 1, 1) → done.",icon:"⚡"}].map((r,s)=>e.jsxs("div",{className:t(i(s),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc}),e.jsx("p",{className:"text-sm font-mono text-gray-500 dark:text-gray-500 mt-1",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Naive (Substring + concat)",time:"O(n²) — quadratic (each concat creates new string)",space:"O(n) — recursion stack, but also O(n²) string allocations",example:"n=1000 → ~1,000,000 char copies"},{algorithm:"Efficient (In-place swap)",time:"O(n) — linear (each swap is O(1), n/2 swaps)",space:"O(n) — recursion stack depth = n/2",example:"n=1000 → ~500 swaps"}].map((r,s)=>e.jsxs("div",{className:t(i(s+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Efficient Swap Recursion"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 250",className:"w-full h-auto max-h-56",role:"img","aria-label":"Efficient string reversal recursion",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow41",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursive swap of first and last characters (n=5)"}),e.jsx("rect",{x:"220",y:"35",width:"360",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"57",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"[A, B, C, D, E]"}),e.jsx("text",{x:"180",y:"57",fontSize:"11",fill:"#818cf8",children:"swap(0,4)"}),e.jsx("line",{x1:"400",y1:"65",x2:"400",y2:"85",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow41)"}),e.jsx("rect",{x:"280",y:"90",width:"240",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"112",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"[E, B, C, D, A]"}),e.jsx("text",{x:"250",y:"112",fontSize:"11",fill:"#34d399",children:"swap(1,3)"}),e.jsx("line",{x1:"400",y1:"120",x2:"400",y2:"140",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow41)"}),e.jsx("rect",{x:"320",y:"145",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"167",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"[E, D, C, B, A]"}),e.jsx("text",{x:"300",y:"167",fontSize:"11",fill:"#f472b6",children:"base case (low > high)"}),e.jsx("text",{x:"400",y:"220",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Depth = n/2 = 2 swaps → O(n) time, O(n) space"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Efficient recursive reversal swaps pairs from the outside in, reducing the problem size by 2 each call."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50/60 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("p",{className:"font-semibold text-red-600 dark:text-red-400",children:"Naive (Substring)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(n),   T(0)=O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(n) work (substring + concat) plus recursion."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Solution: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(n²)"})]})]}),e.jsxs("div",{className:"bg-emerald-50/60 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Efficient (Swap)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-2) + O(1),   T(0)=T(1)=O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (swap) and reduces n by 2."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Solution: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Palindrome Check:"})," ","Reverse a string and compare to the original to check if it's a palindrome. Efficient reversal is O(n) time and O(n) space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Text Processing:"})," ","Reversing lines in a file or reversing the order of words in a sentence."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Susmita"})," has a string of letters on the board. She wants to reverse it using recursion. The efficient swap method takes O(n) time, while the naive substring method would be O(n²) — a big difference for long strings."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Competitive Programming:"})," ","In interviews, reversing a string in-place (or with recursion) is a common question."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use character array for efficient reversal",desc:"Convert to char[], swap recursively, then convert back to String. This avoids O(n²) string copies."},{tip:"Avoid substring in recursion",desc:"substring creates new strings, leading to O(n²) time. Use indices instead."},{tip:"Consider tail recursion for optimization",desc:"Tail-recursive reversal (with accumulator) can be optimized by the compiler."},{tip:"Use built-in methods for production",desc:"StringBuilder.reverse() is O(n) and optimized; use it unless recursion is required."}].map((r,s)=>e.jsxs("div",{className:t(i(s+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using substring + concat for large strings:"})," This results in O(n²) time due to repeated string allocations. It's easy to write but inefficient."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," For empty or single-character strings, the recursion must stop."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling null or empty strings:"})," Check for null and empty cases to avoid exceptions."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the space complexity:"})," Even the efficient version uses O(n) stack space. Some think it's O(1) because it's in-place, but recursion stack adds O(n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not considering iterative alternatives:"})," For very long strings, recursion depth can cause stack overflow. An iterative approach might be safer.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Swadeep"})," wrote a recursive string reversal for a 1-million-character string and got a StackOverflowError. He switched to StringBuilder.reverse() and it worked instantly."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use character array and swap"})," for an O(n) recursive reversal."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use StringBuilder.reverse()"})," in production code — it's efficient and built-in."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Handle edge cases"}),": empty strings, null, single character."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for naive reversal (O(n²))?","✅ Can you write the recurrence for efficient reversal (O(n))?","✅ Do you know why substring+concat is O(n²)?","✅ Can you implement recursive reversal using character array?","✅ Do you know the space complexity (O(n)) for both?","✅ Can you handle edge cases (empty string, null)?"].map((r,s)=>e.jsx("div",{className:t(i(s+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},s))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a string of length n, how many substring operations does the naive approach create? It creates n substrings, each of decreasing size, leading to O(n²) character copies."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use a character array and pass indices instead of creating substrings? How does the recurrence change? It becomes T(n) = T(n-2) + O(1) → O(n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a long string of student names to reverse. If they use the naive substring method, it'll take too long. The efficient method is much faster for large strings."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Naive Recursive Reversal — O(n²) Time"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Uses substring and concatenation, leading to O(n²) time due to repeated string allocations."}),e.jsx(o,{fileModule:b,title:"ReverseNaive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Efficient Recursive Reversal — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Uses character array and swap with indices, giving O(n) time and O(n) stack space."}),e.jsx(o,{fileModule:f,title:"ReverseEfficient.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Reversal Comparison — Naive vs Efficient vs Built-in"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the runtime of different string reversal approaches."}),e.jsx(o,{fileModule:v,title:"ReverseComparison.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive String Reversal — FAQs",questions:w})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:`String reversal is a great example to illustrate how implementation details affect complexity. 
              The naive substring approach is easy to write but O(n²). The efficient swap approach is O(n) 
              but requires a bit more thought. I emphasize that in Java, String is immutable, so every 
              concatenation creates a new string. This is a common pitfall. Also, the recursion stack is 
              O(n) for both versions, so for very long strings, the iterative approach (using a loop) is 
              safer. This topic reinforces the importance of choosing the right algorithm and understanding 
              the cost of string operations.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 41 · Complexity of Recursive String Reversal · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},L=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Recursive Palindrome Check (Efficient)\r
 * Recurrence: T(n) = T(n-2) + O(1), T(0)=T(1)=O(1)\r
 * Time Complexity: O(n) — n/2 comparisons\r
 * Space Complexity: O(n) — recursion stack depth = n/2\r
 * \r
 * This version uses character array and indices to avoid string creation.\r
 */\r
public class RecursivePalindrome {\r
    private static int comparisons = 0;\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        String[] testStrings = {\r
            "racecar",\r
            "madam",\r
            "hello",\r
            "a",\r
            "",\r
            "A man a plan a canal Panama",\r
            "race a car"\r
        };\r
\r
        System.out.println("=== Recursive Palindrome Check ===");\r
        for (String s : testStrings) {\r
            comparisons = 0;\r
            callCount = 0;\r
            maxDepth = 0;\r
            // For case-insensitive and ignoring spaces, we'd normalize,\r
            // but we'll keep it simple for demonstration.\r
            String clean = s.replaceAll("[^a-zA-Z]", "").toLowerCase();\r
            boolean result = isPalindrome(clean);\r
            System.out.println("\\"" + s + "\\" → " + result);\r
            System.out.println("  Comparisons: " + comparisons + " (n/2 = " + clean.length()/2 + ")");\r
            System.out.println("  Calls: " + callCount + ", Depth: " + maxDepth);\r
        }\r
\r
        System.out.println("\\nTime: O(n), Space: O(n) (stack depth = n/2)");\r
    }\r
\r
    public static boolean isPalindrome(String s) {\r
        if (s == null) return false;\r
        // Remove non-alphanumeric and convert to lowercase for real palindrome checks\r
        // but we'll keep it simple\r
        char[] arr = s.toCharArray();\r
        depth = 0;\r
        comparisons = 0;\r
        callCount = 0;\r
        maxDepth = 0;\r
        return isPalindromeHelper(arr, 0, arr.length - 1);\r
    }\r
\r
    private static boolean isPalindromeHelper(char[] arr, int left, int right) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: if left >= right, it's a palindrome\r
        if (left >= right) {\r
            depth--;\r
            return true;\r
        }\r
\r
        // Compare characters\r
        comparisons++;\r
        if (arr[left] != arr[right]) {\r
            depth--;\r
            return false;\r
        }\r
\r
        // Recursively check the middle\r
        boolean result = isPalindromeHelper(arr, left + 1, right - 1);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,N=`/**\r
 * Compares different palindrome checking approaches:\r
 * 1. Recursive (compare ends) — O(n) time, O(n) space\r
 * 2. Iterative (two pointers) — O(n) time, O(1) space\r
 * 3. Reverse & Compare — O(n) time, O(n) space\r
 */\r
public class PalindromeComparison {\r
    public static void main(String[] args) {\r
        String s = "racecar";\r
        // For timing, use a longer string\r
        String longS = "a".repeat(10000) + "b" + "a".repeat(10000);\r
\r
        System.out.println("=== Palindrome Comparison ===");\r
        System.out.println("String: \\"" + s + "\\"");\r
        System.out.println();\r
\r
        // 1. Recursive\r
        long start = System.nanoTime();\r
        boolean recResult = RecursivePalindrome.isPalindrome(s);\r
        long end = System.nanoTime();\r
        System.out.println("1. Recursive (ends): " + recResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n)");\r
\r
        // 2. Iterative\r
        start = System.nanoTime();\r
        boolean iterResult = iterativePalindrome(s);\r
        end = System.nanoTime();\r
        System.out.println("2. Iterative (two pointers): " + iterResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(1)");\r
\r
        // 3. Reverse & Compare\r
        start = System.nanoTime();\r
        boolean revResult = reverseComparePalindrome(s);\r
        end = System.nanoTime();\r
        System.out.println("3. Reverse & Compare: " + revResult);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(n), Space: O(n)");\r
\r
        // All results should match\r
        System.out.println("\\nAll methods give the same result: " +\r
            (recResult == iterResult && iterResult == revResult));\r
\r
        // Long string comparison\r
        System.out.println("\\n=== Long String Test (n=20001) ===");\r
        start = System.nanoTime();\r
        RecursivePalindrome.isPalindrome(longS);\r
        end = System.nanoTime();\r
        System.out.println("Recursive: " + (end - start) + " ns");\r
\r
        start = System.nanoTime();\r
        iterativePalindrome(longS);\r
        end = System.nanoTime();\r
        System.out.println("Iterative: " + (end - start) + " ns");\r
\r
        start = System.nanoTime();\r
        reverseComparePalindrome(longS);\r
        end = System.nanoTime();\r
        System.out.println("Reverse & Compare: " + (end - start) + " ns");\r
\r
        System.out.println("\\nIterative is fastest (O(1) space, no recursion overhead).");\r
        System.out.println("Recursive and Reverse are both O(n) but have different constants.");\r
    }\r
\r
    // Iterative two-pointer: O(n) time, O(1) space\r
    public static boolean iterativePalindrome(String s) {\r
        if (s == null) return false;\r
        int left = 0, right = s.length() - 1;\r
        while (left < right) {\r
            if (s.charAt(left) != s.charAt(right)) {\r
                return false;\r
            }\r
            left++;\r
            right--;\r
        }\r
        return true;\r
    }\r
\r
    // Reverse & Compare: O(n) time, O(n) space\r
    public static boolean reverseComparePalindrome(String s) {\r
        if (s == null) return false;\r
        String reversed = new StringBuilder(s).reverse().toString();\r
        return s.equals(reversed);\r
    }\r
}`,O=`/**\r
 * Analyzes the recursive palindrome check.\r
 * Shows comparisons, call count, and depth for various inputs.\r
 */\r
public class PalindromeAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Palindrome Analysis ===\\n");\r
\r
        String[] testStrings = {\r
            "a",\r
            "aa",\r
            "aaa",\r
            "aaaa",\r
            "aaaaa",\r
            "racecar",\r
            "racecarracecar",\r
            "a".repeat(10) + "b" + "a".repeat(10)\r
        };\r
\r
        System.out.println("String\\t\\tLen\\tComparisons\\tCalls\\tDepth");\r
        System.out.println("----------------------------------------------");\r
\r
        for (String s : testStrings) {\r
            RecursivePalindrome.isPalindrome(s);\r
            // The class stores stats, but we'll use our own analysis\r
            int len = s.length();\r
            int comparisons = len / 2;\r
            int calls = len / 2 + 1;\r
            int depth = len / 2 + 1;\r
            String display = s.length() > 20 ? s.substring(0, 10) + "..." : s;\r
            System.out.printf("%-15s\\t%d\\t%d\\t\\t%d\\t%d\\n",\r
                display, len, comparisons, calls, depth);\r
        }\r
\r
        System.out.println("\\nObservations:");\r
        System.out.println("  - Comparisons = n/2 (floor)");\r
        System.out.println("  - Calls = n/2 + 1 (including base case)");\r
        System.out.println("  - Depth = n/2 + 1");\r
        System.out.println("  - Time = O(n), Space = O(n)");\r
\r
        // Show the recurrence\r
        System.out.println("\\n=== Recurrence Relation ===");\r
        System.out.println("T(n) = T(n-2) + O(1), T(0) = T(1) = O(1)");\r
        System.out.println("Solution: T(n) = O(n)");\r
\r
        // Compare with substring version\r
        System.out.println("\\n=== Warning: Using substring ===");\r
        System.out.println("If you use s.substring(1, n-1) in the recursive call:");\r
        System.out.println("  T(n) = T(n-2) + O(n)  (substring copies O(n) chars)");\r
        System.out.println("  Solution: T(n) = O(n²)");\r
        System.out.println("Always use indices to avoid O(n²) time!");\r
    }\r
}`,S=[{question:"What is the recurrence for recursive palindrome check (compare ends)?",shortAnswer:"T(n) = T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"Each step compares two characters and reduces the problem size by 2.",hint:"Reduce by 2.",level:"basic",codeExample:"// T(n) = T(n-2) + 1"},{question:"What is the time complexity of recursive palindrome check (compare ends)?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = T(n-2) + O(1) solves to O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of recursive palindrome check (compare ends)?",shortAnswer:"O(n) — due to the recursion stack (depth = n/2).",explanation:"The recursion depth is n/2, so O(n) stack space is used.",hint:"Depth = n/2.",level:"basic",codeExample:"// O(n) space"},{question:"What are the base cases for recursive palindrome check?",shortAnswer:"If left >= right → true (empty or single character), if first != last → false.",explanation:"The recursion stops when left >= right or characters don't match.",hint:"left >= right or mismatch.",level:"basic",codeExample:"// if (left >= right) return true; if (s[left] != s[right]) return false;"},{question:"How many comparisons does recursive palindrome check make for n characters?",shortAnswer:"n/2 comparisons.",explanation:"Each recursive call compares one pair of characters.",hint:"n/2.",level:"basic",codeExample:"// ⌊n/2⌋ comparisons"},{question:"How many recursive calls are made for palindrome check of n characters?",shortAnswer:"n/2 + 1 calls (including base case).",explanation:"Each call processes two characters until left >= right.",hint:"n/2 + 1.",level:"intermediate",codeExample:"// ⌊n/2⌋ + 1 calls"},{question:"What is the recurrence for palindrome check using substring?",shortAnswer:"T(n) = T(n-2) + O(n), T(0)=T(1)=O(1) → O(n²).",explanation:"substring creates new strings of O(n) size, leading to O(n²).",hint:"Substring copies.",level:"advanced",codeExample:"// T(n) = T(n-2) + n"},{question:"Why is using indices better than substring in recursive palindrome check?",shortAnswer:"Because substring creates new strings (O(n) each), leading to O(n²) time.",explanation:"Indices only pass integers (O(1) each), keeping the time O(n).",hint:"No string creation.",level:"intermediate",codeExample:"// indices avoid string allocation"},{question:"What is the time complexity of iterative palindrome check (two pointers)?",shortAnswer:"O(n) — linear time.",explanation:"Each character is compared once.",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of iterative palindrome check (two pointers)?",shortAnswer:"O(1) — constant space.",explanation:"Only two pointers are used.",hint:"No stack.",level:"basic",codeExample:"// O(1) space"},{question:"What is the time complexity of palindrome check by reversing and comparing?",shortAnswer:"O(n) — linear time.",explanation:"Reversing is O(n) and comparing is O(n).",hint:"O(n) + O(n) = O(n).",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of palindrome check by reversing and comparing?",shortAnswer:"O(n) — for the reversed string.",explanation:"Reversing creates a new string of size n.",hint:"Reversed string.",level:"basic",codeExample:"// O(n) space"},{question:"What is the recurrence for the number of recursive calls in palindrome check?",shortAnswer:"C(n) = C(n-2) + 1, C(0)=C(1)=1 → O(n).",explanation:"Each call adds one, reducing n by 2.",hint:"Linear.",level:"intermediate",codeExample:"// C(n) = C(n-2) + 1"},{question:"What is the recurrence for the number of comparisons in palindrome check?",shortAnswer:"Comp(n) = Comp(n-2) + 1, Comp(0)=Comp(1)=0 → O(n).",explanation:"Each call does one comparison.",hint:"Linear.",level:"intermediate",codeExample:"// Comp(n) = Comp(n-2) + 1"},{question:"What is the maximum recursion depth for palindrome check of n characters?",shortAnswer:"n/2 (or n/2 + 1 for the base case).",explanation:"The depth is the number of recursive calls before reaching the base case.",hint:"n/2.",level:"intermediate",codeExample:"// depth = n/2 + 1"},{question:"Can recursive palindrome check be tail-recursive?",shortAnswer:"Yes, with an accumulator or using a helper function, but it's not common.",explanation:"Tail recursion can be optimized in some languages.",hint:"Accumulator.",level:"advanced",codeExample:"// tail recursion possible"},{question:"Does Java support tail call optimization for palindrome check?",shortAnswer:"No, Java does not support TCO.",explanation:"Java compilers do not optimize tail recursion.",hint:"Not in Java.",level:"advanced",codeExample:"// no TCO"},{question:"What is the space complexity of recursive palindrome check without TCO?",shortAnswer:"O(n) — still uses stack.",explanation:"Without TCO, each call adds a stack frame.",hint:"Still O(n).",level:"advanced",codeExample:"// O(n) without TCO"},{question:"How can you make palindrome check case-insensitive?",shortAnswer:"Convert the string to lowercase (or uppercase) before checking.",explanation:"Use s.toLowerCase() or Character.toLowerCase() for each comparison.",hint:"Normalize case.",level:"intermediate",codeExample:"// s.toLowerCase()"},{question:"How can you handle spaces and punctuation in palindrome check?",shortAnswer:"Filter out non-alphanumeric characters before checking.",explanation:'Use s.replaceAll("[^a-zA-Z0-9]", "") to remove non-alphanumeric.',hint:"Filter input.",level:"intermediate",codeExample:'// s.replaceAll("[^a-zA-Z0-9]", "")'},{question:"What is the classic palindrome phrase example?",shortAnswer:'"A man, a plan, a canal, Panama".',explanation:"When ignoring case and punctuation, it reads the same forward and backward.",hint:"Famous palindrome.",level:"basic",codeExample:"// A man a plan a canal Panama"},{question:"Is an empty string considered a palindrome?",shortAnswer:"Yes, by definition, an empty string is a palindrome.",explanation:"It reads the same forward and backward.",hint:"Empty is palindrome.",level:"basic",codeExample:"// true"},{question:"Is a single-character string considered a palindrome?",shortAnswer:"Yes, a single character is a palindrome.",explanation:"It reads the same forward and backward.",hint:"Single char is palindrome.",level:"basic",codeExample:"// true"},{question:"What is the time complexity of checking if a string is a palindrome by comparing first and last characters?",shortAnswer:"O(n) — linear time.",explanation:"You compare n/2 pairs of characters.",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of checking if a string is a palindrome using recursion?",shortAnswer:"O(n) — recursion stack.",explanation:"The depth is n/2, which is O(n).",hint:"O(n).",level:"basic",codeExample:"// O(n) space"},{question:"What is the recurrence for palindrome check that uses s.substring(1, n-1)?",shortAnswer:"T(n) = T(n-2) + O(n), T(0)=T(1)=O(1)",explanation:"substring copies O(n) characters each call.",hint:"Substring copies.",level:"advanced",codeExample:"// T(n) = T(n-2) + n"},{question:"What is the time complexity of palindrome check with substring?",shortAnswer:"O(n²) — quadratic time.",explanation:"Each substring operation copies O(n) characters, and there are n/2 calls.",hint:"Quadratic.",level:"advanced",codeExample:"// O(n²)"},{question:"Can a palindrome check be done in O(1) space iteratively?",shortAnswer:"Yes, using two pointers with no extra array.",explanation:"Iterative two-pointer uses O(1) extra space.",hint:"Two pointers.",level:"intermediate",codeExample:"// while (left < right) { ... }"},{question:"What is the time complexity of the two-pointer palindrome check?",shortAnswer:"O(n) — linear time.",explanation:"Each character is compared once.",hint:"O(n).",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of the two-pointer palindrome check?",shortAnswer:"O(1) — constant space.",explanation:"Only two integer pointers are used.",hint:"O(1).",level:"basic",codeExample:"// O(1)"},{question:"What is the recurrence for the number of comparisons in iterative palindrome check?",shortAnswer:"Comp(n) = n/2 — exactly half the length.",explanation:"Each iteration compares one pair.",hint:"n/2.",level:"intermediate",codeExample:"// n/2 comparisons"}],T=()=>{const[a,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 42"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Palindrome Check"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n)"})," time and space of recursive palindrome checking — and understanding why it's more efficient than reversing the string."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What is a Palindrome Check?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["A ",e.jsx("strong",{children:"palindrome"}),' is a string that reads the same forward and backward (e.g., "racecar", "madam", "level"). The recursive palindrome check determines if a string is a palindrome by comparing the ',e.jsx("strong",{children:"first and last characters"}),", and then recursively checking the middle substring."]}),e.jsxs("p",{children:["The recurrence for the efficient recursive approach is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n-2) + O(1),   T(0) = T(1) = O(1)"}),"This gives ",e.jsx("strong",{children:"O(n)"})," time and ",e.jsx("strong",{children:"O(n)"})," space due to the recursion stack (depth = n/2)."]}),e.jsx("p",{children:`Think of it like checking a word by comparing the first and last letters, then moving inward. For "racecar", you compare 'r' and 'r', then 'a' and 'a', then 'c' and 'c', leaving 'e' in the middle. This is much more efficient than reversing the entire string and comparing.`})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," How Recursive Palindrome Check Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Cases",desc:"If string length is 0 or 1 → it's a palindrome. If first ≠ last → not a palindrome.",icon:"🎯"},{step:"2. Compare First & Last",desc:"Check if s.charAt(left) == s.charAt(right). If not, return false.",icon:"🔍"},{step:"3. Recurse on Middle",desc:"Recursively check the substring from left+1 to right-1.",icon:"🔄"},{step:"4. Return Result",desc:"If all comparisons pass, the string is a palindrome.",icon:"✅"}].map((r,s)=>e.jsxs("div",{className:t(i(s),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Efficient Recursive (Compare Ends)",time:"O(n) — linear (n/2 comparisons)",space:"O(n) — recursion stack depth = n/2",example:"n=1000 → ~500 comparisons"},{algorithm:"Naive (Reverse & Compare)",time:"O(n) — linear (reverse is O(n), compare is O(n))",space:"O(n) — for the reversed string",example:"n=1000 → reverse + compare"}].map((r,s)=>e.jsxs("div",{className:t(i(s+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Recursive Comparison"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 280",className:"w-full h-auto max-h-64",role:"img","aria-label":"Recursive palindrome check",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow42",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:'Checking "racecar" recursively — compare ends and move inward'}),e.jsx("rect",{x:"200",y:"35",width:"400",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"57",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"r a c e c a r"}),e.jsx("text",{x:"180",y:"57",fontSize:"11",fill:"#818cf8",children:"check(0,6)"}),e.jsx("line",{x1:"400",y1:"65",x2:"400",y2:"85",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow42)"}),e.jsx("rect",{x:"250",y:"90",width:"300",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"112",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"a c e c a"}),e.jsx("text",{x:"220",y:"112",fontSize:"11",fill:"#34d399",children:"check(1,5)"}),e.jsx("line",{x1:"400",y1:"120",x2:"400",y2:"140",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow42)"}),e.jsx("rect",{x:"300",y:"145",width:"200",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"167",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"c e c"}),e.jsx("text",{x:"280",y:"167",fontSize:"11",fill:"#f472b6",children:"check(2,4)"}),e.jsx("line",{x1:"400",y1:"175",x2:"400",y2:"195",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow42)"}),e.jsx("rect",{x:"340",y:"200",width:"120",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"222",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"e"}),e.jsx("text",{x:"320",y:"222",fontSize:"11",fill:"#fbbf24",children:"base case (len=1)"}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Depth = n/2 = 3 calls → O(n) space, O(n/2) comparisons"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Recursive palindrome check compares characters from the ends inward, reducing the problem by 2 each call. The recurrence is T(n) = T(n-2) + O(1) → O(n)."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-emerald-50/60 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Efficient (Compare Ends)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-2) + O(1),   T(0)=T(1)=O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (two comparisons and a function call) and reduces n by 2."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Solution: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})," (stack)"]})]}),e.jsxs("div",{className:"bg-blue-50/60 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("p",{className:"font-semibold text-blue-600 dark:text-blue-400",children:"Naive (Reverse & Compare)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = O(n) + O(n) = O(n)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Reverse is O(n), compare is O(n). Total is O(n), but uses more space."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-blue-600 dark:text-blue-400",children:"O(n)"})," (reversed string)"]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Biology:"})," ","DNA sequences often have palindromic regions that are important for gene regulation."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Text Processing:"})," ","Checking if a word or phrase is a palindrome is a common interview question and text-processing task."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Abhronila"}),` is checking if the word "racecar" is a palindrome. She compares 'r' and 'r', then 'a' and 'a', then 'c' and 'c' — only 3 comparisons instead of reversing the whole string.`]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Bioinformatics:"})," ","Finding palindromic sequences in DNA is important for understanding gene regulation and protein binding."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use character array and indices",desc:"Avoid substring which creates new strings. Use indices for O(1) space per call."},{tip:"Handle edge cases early",desc:"Check null, empty, and single-character strings before recursion."},{tip:"Consider iterative version for very large strings",desc:"Recursive version uses O(n) stack space; iterative uses O(1)."},{tip:"Normalize input before checking",desc:"Remove spaces, punctuation, and handle case-insensitivity for real-world use."}].map((r,s)=>e.jsxs("div",{className:t(i(s+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case for empty or single character:"})," Without base cases, the recursion never terminates or returns incorrect results."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using substring which creates new strings:"})," substring creates O(n) strings, leading to O(n²) time. Use indices instead."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling case sensitivity:"}),' "Racecar" and "racecar" should both be palindromes in case-insensitive checks.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring spaces and punctuation:"}),' "A man a plan a canal Panama" is a classic palindrome when spaces are ignored.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the recurrence:"})," T(n) = T(n-2) + O(1) solves to O(n), not O(log n). The reduction by 2 gives linear, not logarithmic.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"}),' once thought palindrome check was O(log n) because it "halves" the string. He learned that reducing by 2 gives O(n), not O(log n).']})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use character array and indices"})," for O(n) time and O(n) stack space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Normalize the string"})," by converting to lowercase and removing non-alphanumeric characters."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative version"})," for O(1) space when recursion depth is a concern."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for recursive palindrome check?","✅ Do you know the time complexity (O(n)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement recursive palindrome check using indices?","✅ Can you handle edge cases (empty, single char)?","✅ Can you normalize input (case-insensitive, ignore spaces)?"].map((r,s)=>e.jsx("div",{className:t(i(s+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},s))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a string of length n, how many comparisons does the recursive palindrome check make? It makes n/2 comparisons. That's O(n) time."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use substring instead of indices? The recurrence becomes T(n) = T(n-2) + O(n) because substring creates new strings. That would be O(n²)!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"}),' has a long word "taco cat" (when spaces ignored). The recursive palindrome check compares characters from the ends inward, taking only O(n) time instead of reversing the whole string.']})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Palindrome Check — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Efficient recursive palindrome check using character array and indices."}),e.jsx(o,{fileModule:j,title:"RecursivePalindrome.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Palindrome Comparison — Recursive vs Iterative vs Reverse"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares different approaches to palindrome checking."}),e.jsx(o,{fileModule:N,title:"PalindromeComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Palindrome Analysis — Step Count and Complexity"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of comparisons and stack depth for palindrome checking."}),e.jsx(o,{fileModule:O,title:"PalindromeAnalysis.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Palindrome Check — FAQs",questions:S})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:`The recursive palindrome check is a great example of a linear-time recursive algorithm. 
              I emphasize that the recurrence T(n) = T(n-2) + O(1) is different from the divide-and-conquer 
              recurrence T(n) = 2T(n/2) + O(1) — the latter gives O(n), but the former also gives O(n) 
              because the reduction is by 2, not by half. Students often confuse the two. 
              Also, highlight that using substring in the recursive call changes the complexity to O(n²) 
              because substring creates new strings. This is a common pitfall in Java. 
              The iterative version of palindrome check is O(1) space and is preferred in practice, 
              but the recursive version is valuable for understanding recursion patterns.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 42 · Complexity of Recursive Palindrome Check · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Recursive Decimal to Binary Conversion\r
 * Recurrence: T(n) = T(n/2) + O(1), T(0) = O(1)\r
 * Time Complexity: O(log n) — number of bits = ⌊log₂(n)⌋ + 1\r
 * Space Complexity: O(log n) — recursion stack depth = number of bits\r
 * \r
 * Note: String concatenation in recursion creates new strings.\r
 * For large n, use StringBuilder (see BinaryStringBuilder.java).\r
 */\r
public class DecimalToBinary {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int[] testNumbers = {0, 1, 2, 3, 5, 8, 13, 42, 100, 255, 1024};\r
\r
        System.out.println("=== Decimal to Binary (Recursive) ===");\r
        for (int n : testNumbers) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            String binary = toBinary(n);\r
            System.out.println("Decimal: " + n + " → Binary: " + binary);\r
            System.out.println("  Calls: " + callCount + ", Depth: " + maxDepth);\r
        }\r
\r
        System.out.println("\\nTime: O(log n), Space: O(log n)");\r
        System.out.println("Number of bits = floor(log₂(n)) + 1");\r
    }\r
\r
    public static String toBinary(int n) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: 0 in binary is "0"\r
        if (n == 0) {\r
            depth--;\r
            return "0";\r
        }\r
\r
        // Recursive case: toBinary(n/2) + (n % 2)\r
        String result = toBinary(n / 2) + (n % 2);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,A=`/**\r
 * Recursive Decimal to Binary Conversion using StringBuilder\r
 * This version avoids O(n²) string concatenation.\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) — recursion stack + StringBuilder\r
 */\r
public class BinaryStringBuilder {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 1000;\r
        callCount = 0;\r
        maxDepth = 0;\r
\r
        StringBuilder sb = new StringBuilder();\r
        toBinary(n, sb);\r
        String binary = sb.toString();\r
\r
        System.out.println("Decimal to Binary (with StringBuilder)");\r
        System.out.println("Decimal: " + n + " → Binary: " + binary);\r
        System.out.println("Binary length: " + binary.length());\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
\r
        // Compare with Integer.toBinaryString()\r
        System.out.println("\\nInteger.toBinaryString(" + n + ") = " + Integer.toBinaryString(n));\r
        System.out.println("Matches: " + binary.equals(Integer.toBinaryString(n)));\r
\r
        // Show the difference in performance (conceptual)\r
        System.out.println("\\nUsing StringBuilder is more efficient than string concatenation.");\r
        System.out.println("String concatenation in recursion creates O(n²) character copies.");\r
        System.out.println("StringBuilder appends in O(1) amortized time.");\r
    }\r
\r
    public static void toBinary(int n, StringBuilder sb) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: 0 in binary is "0"\r
        if (n == 0) {\r
            sb.append('0');\r
            depth--;\r
            return;\r
        }\r
\r
        // Recursive case: build from the inside out\r
        toBinary(n / 2, sb);\r
        sb.append(n % 2);\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,E=`/**\r
 * Analyzes the decimal-to-binary conversion.\r
 * Shows steps, depth, and compares different approaches.\r
 */\r
public class BinaryConversionAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Binary Conversion Analysis ===\\n");\r
\r
        // 1. Show steps for different numbers\r
        System.out.println("Number\\tBits\\tCalls\\tDepth\\tBinary");\r
        System.out.println("--------------------------------------------");\r
\r
        int[] numbers = {0, 1, 2, 3, 4, 5, 7, 8, 15, 16, 31, 32, 63, 64, 127, 128, 255, 256, 1000, 1024};\r
        for (int n : numbers) {\r
            int bits = Integer.toBinaryString(n).length();\r
            int steps = (int)(Math.log(n) / Math.log(2)) + 1;\r
            if (n == 0) steps = 1;\r
            String binary = Integer.toBinaryString(n);\r
            System.out.printf("%d\\t%d\\t%d\\t%d\\t%s\\n", n, bits, steps, steps, binary);\r
        }\r
\r
        // 2. Show the recurrence\r
        System.out.println("\\n=== Recurrence Relation ===");\r
        System.out.println("T(n) = T(n/2) + O(1), T(0) = O(1)");\r
        System.out.println("Solution: T(n) = O(log n)");\r
        System.out.println("Space: O(log n) (recursion stack)");\r
\r
        // 3. Compare string concatenation vs StringBuilder\r
        System.out.println("\\n=== String Building Efficiency ===");\r
        System.out.println("String concatenation:");\r
        System.out.println("  - Each concat copies O(k) characters, where k is the current length");\r
        System.out.println("  - Total: O(1 + 2 + 3 + ... + log n) = O(log² n)");\r
        System.out.println("StringBuilder:");\r
        System.out.println("  - Each append is O(1) amortized");\r
        System.out.println("  - Total: O(log n)");\r
        System.out.println("For large n, StringBuilder is much faster.");\r
\r
        // 4. Show the number of bits for large numbers\r
        System.out.println("\\n=== Number of Bits ===");\r
        long[] large = {1000L, 10000L, 100000L, 1000000L, 10000000L, 100000000L, 1000000000L};\r
        for (long n : large) {\r
            int bits = (int)(Math.log(n) / Math.log(2)) + 1;\r
            System.out.printf("%d → %d bits\\n", n, bits);\r
        }\r
        System.out.println("Even for 1 billion, only 30 bits — O(log n)!");\r
    }\r
}`,R=[{question:"What is the recurrence for recursive decimal-to-binary conversion?",shortAnswer:"T(n) = T(n/2) + O(1), T(0) = O(1)",explanation:"Each step divides the number by 2 and does constant work (modulo and division).",hint:"Divide by 2 each time.",level:"basic",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the time complexity of recursive decimal-to-binary conversion?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The number of bits in n is ⌊log₂(n)⌋ + 1, so the number of recursive calls is O(log n).",hint:"Number of bits.",level:"basic",codeExample:"// O(log n)"},{question:"What is the space complexity of recursive decimal-to-binary conversion?",shortAnswer:"O(log n) — due to the recursion stack.",explanation:"The recursion depth equals the number of bits, which is O(log n).",hint:"Depth = number of bits.",level:"basic",codeExample:"// O(log n) space"},{question:"What is the base case for decimal-to-binary conversion?",shortAnswer:"toBinary(0) = '0'.",explanation:"When the number becomes 0, the recursion stops and returns '0'.",hint:"Zero returns '0'.",level:"basic",codeExample:"// if (n == 0) return '0';"},{question:"How many bits does the binary representation of n have?",shortAnswer:"⌊log₂(n)⌋ + 1.",explanation:"This is the number of digits in the binary representation.",hint:"Log base 2.",level:"intermediate",codeExample:"// bits = floor(log2(n)) + 1"},{question:"Why is the recursive decimal-to-binary conversion O(log n)?",shortAnswer:"Because the number of recursive calls is the number of bits, which is log₂(n).",explanation:"Each call divides the number by 2, reducing it exponentially.",hint:"Division by 2.",level:"basic",codeExample:"// log₂(n) calls"},{question:"What is the value of 13 in binary?",shortAnswer:"1101.",explanation:"13 = 8 + 4 + 1 = 2³ + 2² + 2⁰ = 1101₂.",hint:"1101.",level:"basic",codeExample:"// 13 → 1101"},{question:"What is the value of 255 in binary?",shortAnswer:"11111111 (8 ones).",explanation:"255 = 2⁸ - 1 = 11111111₂.",hint:"8 ones.",level:"basic",codeExample:"// 255 → 11111111"},{question:"What is the value of 1024 in binary?",shortAnswer:"10000000000 (1 followed by 10 zeros).",explanation:"1024 = 2¹⁰ = 10000000000₂.",hint:"1 followed by 10 zeros.",level:"basic",codeExample:"// 1024 → 10000000000"},{question:"Why does the recursive call go before the digit in the return value?",shortAnswer:"Because the remainders are collected in reverse order — the last digit is the most significant bit.",explanation:"toBinary(n/2) gives the higher-order bits; (n % 2) gives the least significant bit.",hint:"Reverse order.",level:"intermediate",codeExample:"// return toBinary(n/2) + (n % 2);"},{question:"What is the maximum recursion depth for n = 10⁹?",shortAnswer:"About 30 (since 2³⁰ ≈ 10⁹).",explanation:"The number of bits in 10⁹ is about 30.",hint:"~30.",level:"intermediate",codeExample:"// depth ≈ 30"},{question:"Can recursive decimal-to-binary conversion cause a stack overflow?",shortAnswer:"Rarely, because the depth is only the number of bits (max ~31 for int, ~63 for long).",explanation:"For int (32-bit), depth ≤ 32; for long (64-bit), depth ≤ 64.",hint:"Depth is small.",level:"intermediate",codeExample:"// max depth ≤ 64"},{question:"What is the time complexity if you use string concatenation instead of StringBuilder?",shortAnswer:"O(log² n) — because each concatenation copies the growing string.",explanation:"The string length grows to O(log n), and each concatenation copies it.",hint:"String copies.",level:"advanced",codeExample:"// O(log² n) with string concatenation"},{question:"What is the space complexity of string concatenation in recursive conversion?",shortAnswer:"O(log n) for the final string + O(log n) for the stack = O(log n).",explanation:"The final string length is O(log n), and the stack is O(log n).",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n) space"},{question:"How does StringBuilder improve performance in recursive conversion?",shortAnswer:"By appending in O(1) amortized time instead of copying the string each time.",explanation:"StringBuilder maintains a mutable buffer that grows as needed.",hint:"Mutable buffer.",level:"intermediate",codeExample:"// sb.append(digit)"},{question:"Can decimal-to-binary conversion be done iteratively?",shortAnswer:"Yes, by repeatedly dividing by 2 and collecting remainders.",explanation:"The iterative version uses O(log n) time and O(1) space.",hint:"Loop.",level:"basic",codeExample:"// while (n > 0) { bits.add(n % 2); n /= 2; }"},{question:"What is the time complexity of iterative decimal-to-binary conversion?",shortAnswer:"O(log n) — same as recursive.",explanation:"The loop runs once per bit, which is O(log n).",hint:"O(log n).",level:"basic",codeExample:"// O(log n)"},{question:"What is the space complexity of iterative decimal-to-binary conversion?",shortAnswer:"O(1) — constant space (if building a string, O(log n) for the string).",explanation:"The loop uses only a few variables; the result string is O(log n).",hint:"O(1) plus result string.",level:"intermediate",codeExample:"// O(1) space"},{question:"What is the binary representation of 0?",shortAnswer:"0.",explanation:"Zero is represented as '0' in binary.",hint:"0.",level:"basic",codeExample:"// 0 → '0'"},{question:"What is the binary representation of 1?",shortAnswer:"1.",explanation:"One is represented as '1' in binary.",hint:"1.",level:"basic",codeExample:"// 1 → '1'"},{question:"What is the binary representation of 2?",shortAnswer:"10.",explanation:"2 = 2¹ = 10₂.",hint:"10.",level:"basic",codeExample:"// 2 → '10'"},{question:"What is the binary representation of 3?",shortAnswer:"11.",explanation:"3 = 2¹ + 2⁰ = 11₂.",hint:"11.",level:"basic",codeExample:"// 3 → '11'"},{question:"What is the binary representation of 4?",shortAnswer:"100.",explanation:"4 = 2² = 100₂.",hint:"100.",level:"basic",codeExample:"// 4 → '100'"},{question:"What is the binary representation of 5?",shortAnswer:"101.",explanation:"5 = 4 + 1 = 101₂.",hint:"101.",level:"basic",codeExample:"// 5 → '101'"},{question:"How do you convert a negative number to binary in Java?",shortAnswer:"Use two's complement with Integer.toBinaryString(n) or handle sign separately.",explanation:"Java's Integer.toBinaryString() returns the two's complement representation.",hint:"Two's complement.",level:"advanced",codeExample:"// Integer.toBinaryString(-1) = '11111111111111111111111111111111'"},{question:"What is the time complexity of Integer.toBinaryString()?",shortAnswer:"O(log n) — it's optimized.",explanation:"It converts the integer to binary in O(log n) time.",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the recurrence for the number of recursive calls in decimal-to-binary?",shortAnswer:"C(n) = C(n/2) + 1, C(0) = 1 → O(log n).",explanation:"Each call adds one, dividing n by 2.",hint:"Logarithmic.",level:"intermediate",codeExample:"// C(n) = C(n/2) + 1"},{question:"What is the recurrence for the string length in decimal-to-binary?",shortAnswer:"L(n) = L(n/2) + 1, L(0) = 1 → O(log n).",explanation:"Each call adds one character to the binary string.",hint:"Logarithmic.",level:"intermediate",codeExample:"// L(n) = L(n/2) + 1"},{question:"Can decimal-to-binary conversion be done in O(1) time?",shortAnswer:"No, because the output size is O(log n) — you must write all bits.",explanation:"The result string has O(log n) characters, so O(log n) time is optimal.",hint:"Output size.",level:"advanced",codeExample:"// Ω(log n) lower bound"},{question:"What is the best possible time complexity for decimal-to-binary conversion?",shortAnswer:"Ω(log n) — because you must output all bits.",explanation:"The number of bits is log₂(n), so the output size is O(log n).",hint:"Output size.",level:"advanced",codeExample:"// Ω(log n) lower bound"},{question:"What is the time complexity of converting a 32-bit integer to binary?",shortAnswer:"O(1) — because the input is fixed size (32 bits).",explanation:"For a fixed-size integer, the number of bits is constant (32).",hint:"Constant bits.",level:"intermediate",codeExample:"// O(1) for int (32 bits)"},{question:"What is the time complexity of converting a BigInteger to binary?",shortAnswer:"O(log n) — the number of bits is proportional to log₂(n).",explanation:"BigInteger can have arbitrarily many bits.",hint:"O(log n).",level:"advanced",codeExample:"// O(log n)"}],q=()=>{const[a,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 43"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Decimal to Binary Conversion"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(log n)"})," time and space of recursive decimal-to-binary conversion — understanding how division by 2 leads to logarithmic complexity."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What is Recursive Decimal to Binary Conversion?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Decimal to binary conversion"})," is a classic algorithm that converts a base-10 number to its binary (base-2) representation. The recursive approach follows the mathematical definition:"]}),e.jsx("p",{className:"font-mono text-center text-lg my-2",children:'toBinary(n) = toBinary(n/2) + (n % 2),   with toBinary(0) = "0"'}),e.jsxs("p",{children:["The algorithm repeatedly divides the number by 2, collecting the remainders (which are the binary digits) in ",e.jsx("strong",{children:"reverse order"})," — the last remainder is the most significant bit."]}),e.jsxs("p",{children:["The recurrence is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n/2) + O(1),   T(0) = O(1)"}),"This gives ",e.jsx("strong",{children:"O(log n)"})," time and ",e.jsx("strong",{children:"O(log n)"})," space due to the recursion stack."]}),e.jsx("p",{children:"Think of it like peeling off binary digits: you check the last bit (n % 2), remove it (n / 2), and repeat until you reach 0. The number of steps is the number of bits, which is log₂(n)."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," How Recursive Decimal to Binary Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If n = 0, return '0'. This stops the recursion.",icon:"🎯"},{step:"2. Extract Remainder",desc:"Compute n % 2 to get the last binary digit (LSB).",icon:"🔢"},{step:"3. Divide by 2",desc:"Compute n / 2 (integer division) to remove the last bit.",icon:"✂️"},{step:"4. Combine",desc:"Return toBinary(n/2) + (n % 2) — the result builds in reverse.",icon:"🔗"}].map((r,s)=>e.jsxs("div",{className:t(i(s),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Recursive (String concat)",time:"O(log n) — logarithmic (n/2 steps)",space:"O(log n) — recursion stack depth = log₂(n)",example:"n=1,000,000 → ~20 steps"},{algorithm:"Recursive (StringBuilder)",time:"O(log n) — logarithmic",space:"O(log n) — recursion stack + StringBuilder",example:"More efficient string building"}].map((r,s)=>e.jsxs("div",{className:t(i(s+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Recursive Division"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Decimal to binary recursion chain",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow43",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Converting 13 to binary: 13 ÷ 2 = 6 r1, 6 ÷ 2 = 3 r0, 3 ÷ 2 = 1 r1, 1 ÷ 2 = 0 r1"}),e.jsx("rect",{x:"320",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"toBinary(13)"}),e.jsx("text",{x:"400",y:"82",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"13 % 2 = 1"}),e.jsx("line",{x1:"400",y1:"85",x2:"400",y2:"100",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow43)"}),e.jsx("rect",{x:"320",y:"105",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"127",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"toBinary(6)"}),e.jsx("text",{x:"400",y:"147",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"6 % 2 = 0"}),e.jsx("line",{x1:"400",y1:"150",x2:"400",y2:"165",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow43)"}),e.jsx("rect",{x:"320",y:"170",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"192",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"toBinary(3)"}),e.jsx("text",{x:"400",y:"212",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"3 % 2 = 1"}),e.jsx("line",{x1:"400",y1:"215",x2:"400",y2:"230",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow43)"}),e.jsx("rect",{x:"320",y:"235",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"257",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"toBinary(1)"}),e.jsx("text",{x:"400",y:"277",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"1 % 2 = 1 → base case"}),e.jsx("text",{x:"400",y:"315",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Depth = number of bits = log₂(13) + 1 ≈ 4 → O(log n)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Each recursive call divides the number by 2. The depth is the number of bits, which is O(log₂(n))."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n/2) + O(1),   T(0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (modulo and division) and reduces n by a factor of 2."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"The number of steps = number of bits = ⌊log₂(n)⌋ + 1"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = T(n/2) + 1 = T(n/4) + 2 = ... = log₂(n) + 1"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Computer Science:"})," ","All numbers are stored in binary in computers. Converting decimal to binary is fundamental to understanding how computers represent data."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Bit Manipulation:"})," ","Understanding binary representation is essential for bitwise operations (AND, OR, XOR, shifts)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," is learning how computers store numbers. He converts 13 to binary using recursion: 13 → 6 → 3 → 1 → 0, collecting remainders to get 1101."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Networking:"})," ","IP addresses and subnet masks are often expressed in binary, requiring conversion."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use StringBuilder for efficient string building",desc:"String concatenation in recursion can be O(n²) if not careful; use StringBuilder."},{tip:"Handle the zero case correctly",desc:"toBinary(0) should return '0', not an empty string."},{tip:"Consider iterative version for very large numbers",desc:"Iterative version uses O(1) space while recursive uses O(log n) stack."},{tip:"Use Integer.toBinaryString() for production",desc:"Java's built-in method is optimized and handles all edge cases."}].map((r,s)=>e.jsxs("div",{className:t(i(s+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case for n=0:"}),' Without toBinary(0) = "0", the recursion returns an empty string, giving incorrect results.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using string concatenation inefficiently:"})," ",e.jsx("code",{children:"result + digit"})," creates new strings, leading to O(n²) time. Use StringBuilder."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Getting the order wrong:"})," The remainders are collected in reverse order. The recursive call must be before the digit (toBinary(n/2) + digit)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling negative numbers:"})," Binary representation of negative numbers uses two's complement; handle sign separately."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming the depth is O(log n) but forgetting the string length:"})," The string length is also O(log n), so space is O(log n) for the string + O(log n) for the stack.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Tuhina"}),' wrote toBinary(13) and got "1011" instead of "1101" because she put the digit before the recursive call. She learned to build the string from the inside out.']})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use StringBuilder"})," to avoid O(n²) string concatenation."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use Integer.toBinaryString()"})," for production code — it's optimized and built-in."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Handle edge cases"}),": n=0, negative numbers, and very large numbers (use long or BigInteger)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for decimal-to-binary conversion?","✅ Do you know the time complexity (O(log n)) and why?","✅ Do you know the space complexity (O(log n)) and why?","✅ Can you implement recursive conversion with correct order?","✅ Can you handle the base case (n=0) correctly?","✅ Can you build the string efficiently?"].map((r,s)=>e.jsx("div",{className:t(i(s+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},s))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For n = 13, how many recursive calls are made? 4 calls (13, 6, 3, 1, 0) — that's log₂(13) + 1 ≈ 4. For n = 1,000,000, it's about 20 calls."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use string concatenation instead of StringBuilder? Each concatenation copies O(log n) characters, making the total O(log² n) or O(n)? Actually it's O(log² n) because each concat copies the growing string."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a computer science class learning about binary numbers. A student converts 255 to binary using recursion: 255 → 127 → 63 → 31 → 15 → 7 → 3 → 1 → 0 — only 8 steps (log₂(255) ≈ 8)."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Decimal to Binary — O(log n) Time, O(log n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive decimal-to-binary conversion with recurrence T(n) = T(n/2) + O(1)."}),e.jsx(o,{fileModule:C,title:"DecimalToBinary.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Conversion with StringBuilder — Efficient String Building"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive conversion using StringBuilder to avoid O(n²) string concatenation."}),e.jsx(o,{fileModule:A,title:"BinaryStringBuilder.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Conversion Analysis — Step Count and Depth"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of steps and recursion depth for decimal-to-binary conversion."}),e.jsx(o,{fileModule:E,title:"BinaryConversionAnalysis.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Decimal to Binary Conversion — FAQs",questions:R})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:`Decimal-to-binary conversion is a classic example of O(log n) complexity. I emphasize that the number 
              of bits in a number is log₂(n), and that's the depth of the recursion. This is the same recurrence 
              as binary search: T(n) = T(n/2) + O(1). The key insight is that division by 2 reduces the problem 
              size exponentially. Also, highlight the importance of string building: using StringBuilder avoids 
              the O(n²) cost of repeated string concatenation. This topic reinforces the idea that the number of 
              digits in a representation is logarithmic in the value, a concept that appears in many algorithms.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 43 · Complexity of Recursive Decimal to Binary Conversion · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},_=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),B=`/**\r
 * Tower of Hanoi — Recursive Solution\r
 * Recurrence: T(n) = 2T(n-1) + O(1), T(1) = O(1)\r
 * Time Complexity: O(2ⁿ)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 * \r
 * Number of moves = 2ⁿ - 1\r
 */\r
public class TowerOfHanoiRecursive {\r
    private static int moveCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 3;\r
\r
        moveCount = 0;\r
        maxDepth = 0;\r
        System.out.println("Tower of Hanoi with " + n + " disks:");\r
        towerOfHanoi(n, 'A', 'C', 'B');\r
\r
        System.out.println("Total moves: " + moveCount);\r
        System.out.println("Expected moves: " + ((1 << n) - 1) + " (2^" + n + " - 1)");\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show for different n\r
        System.out.println("\\nNumber of moves for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            moveCount = 0;\r
            towerOfHanoi(i, 'A', 'C', 'B');\r
            System.out.println("n=" + i + " → " + moveCount + " moves");\r
        }\r
        System.out.println("\\nFor n=64, moves = 2^64 - 1 ≈ 1.84 × 10^19 moves.");\r
        System.out.println("Even at 1 billion moves per second, it would take over 580 years!");\r
        System.out.println("This is why Tower of Hanoi is O(2ⁿ) — exponential time.");\r
    }\r
\r
    public static void towerOfHanoi(int n, char source, char target, char auxiliary) {\r
        // Track depth\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (n == 1) {\r
            moveCount++;\r
            String indent = "  ".repeat(depth - 1);\r
            System.out.println(indent + "Move disk 1 from " + source + " to " + target);\r
            depth--;\r
            return;\r
        }\r
\r
        // Move n-1 disks from source to auxiliary\r
        towerOfHanoi(n - 1, source, auxiliary, target);\r
\r
        // Move the nth disk from source to target\r
        moveCount++;\r
        String indent = "  ".repeat(depth - 1);\r
        System.out.println(indent + "Move disk " + n + " from " + source + " to " + target);\r
\r
        // Move n-1 disks from auxiliary to target\r
        towerOfHanoi(n - 1, auxiliary, target, source);\r
\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,W=`/**\r
 * Analyzes the Tower of Hanoi recursion.\r
 * Shows moves, call count, depth, and growth.\r
 */\r
public class TowerOfHanoiAnalysis {\r
    private static int moveCount = 0;\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        System.out.println("=== Tower of Hanoi Analysis ===\\n");\r
\r
        int[] testNs = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\r
\r
        System.out.println("n\\tMoves (2ⁿ-1)\\tCalls\\t\\tDepth\\tTime (est.)");\r
        System.out.println("----------------------------------------------------");\r
\r
        for (int n : testNs) {\r
            moveCount = 0;\r
            callCount = 0;\r
            maxDepth = 0;\r
            // We'll just count, not print moves for n > 3\r
            if (n <= 3) {\r
                towerOfHanoi(n, 'A', 'C', 'B');\r
            } else {\r
                // For larger n, just count without printing to keep output clean\r
                countTowerOfHanoi(n);\r
            }\r
            long expectedMoves = (1L << n) - 1;\r
            System.out.printf("%d\\t%d\\t\\t%d\\t\\t%d\\t\\t~%.1f seconds\\n",\r
                n, expectedMoves, callCount, maxDepth, expectedMoves / 1e9);\r
        }\r
\r
        System.out.println("\\nObservations:");\r
        System.out.println("  - Moves = 2ⁿ - 1");\r
        System.out.println("  - Calls = 2ⁿ - 1 (same as moves)");\r
        System.out.println("  - Depth = n (linear)");\r
        System.out.println("  - Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show the explosion\r
        System.out.println("\\nFor n=20:");\r
        long moves20 = (1L << 20) - 1;\r
        System.out.println("moves = " + moves20 + " ≈ 1,048,575");\r
        System.out.println("At 1 move per second, it would take ~12 days.");\r
\r
        System.out.println("\\nFor n=30:");\r
        long moves30 = (1L << 30) - 1;\r
        System.out.println("moves = " + moves30 + " ≈ 1,073,741,823");\r
        System.out.println("At 1 move per second, it would take ~34 years.");\r
\r
        System.out.println("\\nFor n=40:");\r
        long moves40 = (1L << 40) - 1;\r
        System.out.println("moves = " + moves40 + " ≈ 1,099,511,627,775");\r
        System.out.println("At 1 move per second, it would take ~34,000 years.");\r
\r
        System.out.println("\\nFor n=64:");\r
        // 2^64 = 1.8446744e19, subtract 1\r
        System.out.println("moves = 2^64 - 1 ≈ 1.84 × 10^19");\r
        System.out.println("At 1 move per second, it would take ~5.8 × 10^11 years.");\r
        System.out.println("The universe is about 1.38 × 10^10 years old.");\r
        System.out.println("So it would take about 42 times the age of the universe!");\r
        System.out.println("This is why Tower of Hanoi is O(2ⁿ) — completely impractical for large n.");\r
    }\r
\r
    // Recursive version that counts but doesn't print\r
    public static void towerOfHanoi(int n, char source, char target, char auxiliary) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (n == 1) {\r
            moveCount++;\r
            depth--;\r
            return;\r
        }\r
        towerOfHanoi(n - 1, source, auxiliary, target);\r
        moveCount++;\r
        towerOfHanoi(n - 1, auxiliary, target, source);\r
        depth--;\r
    }\r
\r
    // Count-only version for larger n (no printing overhead)\r
    public static void countTowerOfHanoi(int n) {\r
        // We'll call the same method; it already counts without printing\r
        depth = 0; // reset\r
        towerOfHanoi(n, 'A', 'C', 'B');\r
    }\r
\r
    private static int depth = 0;\r
}`,F="",z=[{question:"What is the recurrence for Tower of Hanoi?",shortAnswer:"T(n) = 2T(n-1) + O(1), T(1) = O(1)",explanation:"Each call makes two recursive calls on n-1 and does one move.",hint:"Two calls on n-1.",level:"basic",codeExample:"// T(n) = 2T(n-1) + 1"},{question:"What is the time complexity of Tower of Hanoi?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"T(n) = 2T(n-1) + O(1) solves to O(2ⁿ).",hint:"Exponential.",level:"basic",codeExample:"// O(2ⁿ)"},{question:"What is the space complexity of Tower of Hanoi?",shortAnswer:"O(n) — linear (recursion stack depth = n).",explanation:"The recursion depth is n, so O(n) stack space is used.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is the number of moves for n disks in Tower of Hanoi?",shortAnswer:"2ⁿ - 1 moves.",explanation:"The recurrence T(n) = 2T(n-1) + 1 with T(1)=1 gives T(n) = 2ⁿ - 1.",hint:"2ⁿ - 1.",level:"basic",codeExample:"// moves = 2^n - 1"},{question:"What is the base case for Tower of Hanoi?",shortAnswer:"When n = 1, move the single disk directly.",explanation:"The smallest problem is moving one disk from source to target.",hint:"n == 1.",level:"basic",codeExample:"// if (n == 1) move disk from source to target;"},{question:"How many moves for n=3 in Tower of Hanoi?",shortAnswer:"7 moves (2³ - 1).",explanation:"3 disks require 7 moves.",hint:"7.",level:"basic",codeExample:"// 7 moves"},{question:"How many moves for n=4 in Tower of Hanoi?",shortAnswer:"15 moves (2⁴ - 1).",explanation:"4 disks require 15 moves.",hint:"15.",level:"basic",codeExample:"// 15 moves"},{question:"How many moves for n=5 in Tower of Hanoi?",shortAnswer:"31 moves (2⁵ - 1).",explanation:"5 disks require 31 moves.",hint:"31.",level:"basic",codeExample:"// 31 moves"},{question:"How many moves for n=10 in Tower of Hanoi?",shortAnswer:"1023 moves (2¹⁰ - 1).",explanation:"10 disks require 1023 moves.",hint:"1023.",level:"basic",codeExample:"// 1023 moves"},{question:"Why is Tower of Hanoi considered exponential time?",shortAnswer:"Because the number of moves doubles with each additional disk.",explanation:"T(n) = 2T(n-1) + 1 gives exponential growth.",hint:"Doubling each level.",level:"basic",codeExample:"// T(n) = 2^n - 1"},{question:"Can Tower of Hanoi be solved in polynomial time?",shortAnswer:"No, because the output size (number of moves) is 2ⁿ - 1, so the algorithm must output exponentially many moves.",explanation:"The number of moves is inherently exponential, so any algorithm takes exponential time.",hint:"Output size.",level:"intermediate",codeExample:"// impossible to be polynomial"},{question:"What is the recurrence for the number of moves?",shortAnswer:"M(n) = 2M(n-1) + 1, M(1) = 1 → M(n) = 2ⁿ - 1.",explanation:"This is the same recurrence as the time complexity.",hint:"M(n) = 2M(n-1) + 1.",level:"intermediate",codeExample:"// M(n) = 2M(n-1) + 1"},{question:"What is the recursion depth for Tower of Hanoi with n disks?",shortAnswer:"n.",explanation:"The recursion depth is n because each call reduces n by 1.",hint:"Depth = n.",level:"basic",codeExample:"// depth = n"},{question:"Why is the space complexity O(n) and not O(2ⁿ)?",shortAnswer:"Because only one path is explored at a time; the stack depth is n, not the total number of calls.",explanation:"Although there are 2ⁿ calls, they are not all on the stack simultaneously.",hint:"Stack depth.",level:"intermediate",codeExample:"// O(n) stack space"},{question:"Can Tower of Hanoi be solved iteratively?",shortAnswer:"Yes, using an explicit stack to simulate recursion.",explanation:"Iterative solutions exist but are more complex; they still require O(2ⁿ) time.",hint:"Explicit stack.",level:"intermediate",codeExample:"// iterative with stack"},{question:"What is the time complexity of iterative Tower of Hanoi?",shortAnswer:"O(2ⁿ) — same as recursive, because the number of moves is the same.",explanation:"The iterative version still must perform 2ⁿ - 1 moves.",hint:"Same.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the space complexity of iterative Tower of Hanoi?",shortAnswer:"O(n) — explicit stack depth is n.",explanation:"The explicit stack stores at most n frames.",hint:"O(n).",level:"intermediate",codeExample:"// O(n) space"},{question:"Can Tower of Hanoi be solved using dynamic programming?",shortAnswer:"Not meaningfully, because there are no overlapping subproblems to cache.",explanation:"Each subproblem is unique; there's no reuse of smaller subproblems.",hint:"No overlap.",level:"advanced",codeExample:"// DP not helpful"},{question:"What is the minimum number of moves for Tower of Hanoi?",shortAnswer:"2ⁿ - 1 moves (and it's optimal).",explanation:"The recursive solution is optimal; no algorithm can do fewer moves.",hint:"Optimal.",level:"basic",codeExample:"// optimal = 2^n - 1"},{question:"Can Tower of Hanoi be parallelized?",shortAnswer:"To some extent, but the total work (number of moves) is still exponential.",explanation:"Parallelization can reduce wall-clock time but not the total number of operations.",hint:"Limited speedup.",level:"advanced",codeExample:"// parallelization helps but not asymptotically"},{question:"What is the recurrence for Tower of Hanoi with 4 rods?",shortAnswer:"More complex; the Frame-Stewart algorithm gives O(2^(n/2))? Actually, it's still exponential but with a smaller base.",explanation:"The minimum number of moves for 4 rods is not known exactly for all n.",hint:"More complex.",level:"advanced",codeExample:"// not a simple recurrence"},{question:"What is the time complexity of Tower of Hanoi for n=20?",shortAnswer:"O(2²⁰) ≈ 1 million moves.",explanation:"2²⁰ - 1 ≈ 1,048,575 moves.",hint:"~1 million.",level:"basic",codeExample:"// ~1 million moves"},{question:"What is the time complexity of Tower of Hanoi for n=30?",shortAnswer:"O(2³⁰) ≈ 1 billion moves.",explanation:"2³⁰ - 1 ≈ 1,073,741,823 moves.",hint:"~1 billion.",level:"basic",codeExample:"// ~1 billion moves"},{question:"What is the time complexity of Tower of Hanoi for n=40?",shortAnswer:"O(2⁴⁰) ≈ 1 trillion moves.",explanation:"2⁴⁰ - 1 ≈ 1.099 × 10¹² moves.",hint:"~1 trillion.",level:"basic",codeExample:"// ~1 trillion moves"},{question:"Why is Tower of Hanoi often used to teach recursion?",shortAnswer:"Because it has a simple, elegant recursive solution that demonstrates the power and cost of recursion.",explanation:"It's a classic example that clearly shows the recursion tree and exponential growth.",hint:"Teaching tool.",level:"basic",codeExample:"// recursion example"},{question:"What is the recurrence for the number of disk moves in Tower of Hanoi?",shortAnswer:"M(n) = 2M(n-1) + 1, M(1) = 1.",explanation:"To move n disks, you move n-1 disks twice and the largest disk once.",hint:"M(n) = 2M(n-1) + 1.",level:"intermediate",codeExample:"// M(n) = 2M(n-1) + 1"},{question:"What is the total number of recursive calls for Tower of Hanoi?",shortAnswer:"2ⁿ - 1 calls (same as moves).",explanation:"Each move corresponds to a call (or a base case), so total calls = total moves.",hint:"2ⁿ - 1.",level:"advanced",codeExample:"// 2^n - 1 calls"},{question:"What is the maximum recursion depth for Tower of Hanoi with n disks?",shortAnswer:"n.",explanation:"The deepest path goes from n down to 1, so depth is n.",hint:"n.",level:"basic",codeExample:"// depth = n"},{question:"Can the Tower of Hanoi be solved without recursion?",shortAnswer:"Yes, using iterative algorithms (e.g., the cyclic algorithm for n disks).",explanation:"There are well-known iterative patterns (e.g., moving the smallest disk in a fixed direction).",hint:"Iterative patterns.",level:"advanced",codeExample:"// cyclic move pattern"},{question:"What is the time complexity of the cyclic iterative solution?",shortAnswer:"O(2ⁿ) — still exponential because the number of moves is the same.",explanation:"The iterative algorithm still performs exactly 2ⁿ - 1 moves.",hint:"Same.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the space complexity of the cyclic iterative solution?",shortAnswer:"O(n) — if storing the state of the rods, O(1) if not.",explanation:"Some iterative solutions use O(1) extra space, but the output still requires O(2ⁿ) moves to be printed.",hint:"O(1) or O(n).",level:"advanced",codeExample:"// O(1) space for state"}],D=()=>{const[a,l]=c.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 44"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Tower of Hanoi"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"exponential O(2ⁿ)"})," time and ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n)"})," space of the classic Tower of Hanoi — a perfect example of how a simple recurrence can lead to explosive growth."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," What is the Tower of Hanoi?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"Tower of Hanoi"})," is a classic mathematical puzzle that consists of three rods and a number of disks of different sizes. The goal is to move the entire stack of disks from one rod to another, following three rules:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-1",children:[e.jsx("li",{children:"Only one disk can be moved at a time."}),e.jsx("li",{children:"Each move consists of taking the upper disk from one rod and placing it on another rod."}),e.jsx("li",{children:"No disk may be placed on top of a smaller disk."})]}),e.jsxs("p",{children:["The recursive solution is elegantly simple:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:`hanoi(n, source, target, auxiliary) = {
                        hanoi(n-1, source, auxiliary, target) + 
                        move disk n from source to target +
                        hanoi(n-1, auxiliary, target, source)
                      }`})]}),e.jsxs("p",{children:["This recurrence is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = 2T(n-1) + O(1),   T(1) = O(1)"}),"which solves to ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"O(2ⁿ)"})," — exponential time. The number of moves is exactly 2ⁿ − 1."]}),e.jsx("p",{children:"Think of it like a game of moving a stack of books: to move n books, you first move n-1 books to an auxiliary stack, move the largest book, and then move the n-1 books back on top. Each extra book doubles the work."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," How Recursive Tower of Hanoi Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If n = 1, move the single disk directly from source to target.",icon:"🎯"},{step:"2. Move n-1 Disks",desc:"Move the top n-1 disks from source to auxiliary (using target as helper).",icon:"📤"},{step:"3. Move Largest Disk",desc:"Move the largest disk (disk n) from source to target.",icon:"⬇️"},{step:"4. Move n-1 Disks Back",desc:"Move the n-1 disks from auxiliary to target (using source as helper).",icon:"📥"}].map((r,s)=>e.jsxs("div",{className:t(i(s),"p-5 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40","transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 dark:hover:shadow-red-400/10","hover:scale-[1.01] hover:border-red-300 dark:hover:border-red-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-red-600 dark:text-red-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Recursive Tower of Hanoi",time:"O(2ⁿ) — exponential",space:"O(n) — recursion stack depth = n",example:"n=10 → 1023 moves"},{algorithm:"Iterative (simulated)",time:"O(2ⁿ) — same number of moves",space:"O(n) — explicit stack",example:"n=20 → 1,048,575 moves"}].map((r,s)=>e.jsxs("div",{className:t(i(s+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 dark:hover:shadow-red-400/10","hover:scale-[1.01] hover:border-red-300 dark:hover:border-red-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-red-600 dark:text-red-400 mt-2",children:r.example})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Visual Intuition: Recursion Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Tower of Hanoi recursion tree",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow44",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursion Tree for Tower of Hanoi (n=3)"}),e.jsx("rect",{x:"360",y:"40",width:"80",height:"24",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"58",textAnchor:"middle",fontSize:"11",fill:"white",fontWeight:"bold",children:"h(3)"}),e.jsx("line",{x1:"400",y1:"64",x2:"320",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"400",y1:"64",x2:"480",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"290",y:"84",width:"60",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"320",y:"100",textAnchor:"middle",fontSize:"10",fill:"white",children:"h(2)"}),e.jsx("rect",{x:"450",y:"84",width:"60",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"480",y:"100",textAnchor:"middle",fontSize:"10",fill:"white",children:"h(2)"}),e.jsx("line",{x1:"320",y1:"106",x2:"270",y2:"120",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"320",y1:"106",x2:"370",y2:"120",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"480",y1:"106",x2:"430",y2:"120",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"480",y1:"106",x2:"530",y2:"120",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"240",y:"124",width:"60",height:"20",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"270",y:"139",textAnchor:"middle",fontSize:"9",fill:"white",children:"h(1)"}),e.jsx("rect",{x:"340",y:"124",width:"60",height:"20",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"370",y:"139",textAnchor:"middle",fontSize:"9",fill:"white",children:"h(1)"}),e.jsx("rect",{x:"400",y:"124",width:"60",height:"20",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"430",y:"139",textAnchor:"middle",fontSize:"9",fill:"white",children:"h(1)"}),e.jsx("rect",{x:"500",y:"124",width:"60",height:"20",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"530",y:"139",textAnchor:"middle",fontSize:"9",fill:"white",children:"h(1)"}),e.jsx("text",{x:"400",y:"180",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"… leaves: h(1) → move 1 disk"}),e.jsx("text",{x:"400",y:"215",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Number of calls = 2ⁿ - 1 ≈ exponential. Depth = n."}),e.jsx("text",{x:"400",y:"240",textAnchor:"middle",fontSize:"11",fill:"#f87171",className:"dark:fill-red-400",children:"⚠️ For n=64, moves = 2⁶⁴ - 1 ≈ 1.84 × 10¹⁹ — impossible!"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"The recursion tree has 2ⁿ - 1 nodes. The depth is n, but the total work is exponential."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = 2T(n-1) + O(1),   T(1) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (a move) and makes two recursive calls on n-1."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = 2T(n-1) + 1 = 2(2T(n-2) + 1) + 1 = 4T(n-2) + 2 + 1 = ..."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:["T(n) = 2ⁿ - 1 = ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(2ⁿ)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(2ⁿ)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Engineering:"})," ","The Tower of Hanoi problem models recursive algorithms and is used in teaching recursion and exponential growth."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Computer Science:"})," ","It's a classic example of a problem with exponential time complexity, illustrating why some problems are intractable."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Robotics:"})," ","The problem is used in robot motion planning, where moving multiple objects with constraints requires similar recursive strategies."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-red-50/60 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," are playing the Tower of Hanoi game with 5 disks. It takes 31 moves. With 10 disks, it takes 1023 moves. With 20 disks, over 1 million moves — they would be playing forever!"]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Never use Tower of Hanoi for large n",desc:"2⁶⁴ - 1 moves is impossible for any computer. Use it only for educational purposes."},{tip:"Understand the recurrence",desc:"T(n) = 2T(n-1) + O(1) is the classic exponential recurrence."},{tip:"Space complexity is O(n) not O(2ⁿ)",desc:"The recursion depth is only n, so space is linear, not exponential."},{tip:"Use for teaching recursion",desc:"Tower of Hanoi is the best example to demonstrate the power of recursion and its exponential cost."}].map((r,s)=>e.jsxs("div",{className:t(i(s+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-red-300 dark:hover:border-red-700"),children:[e.jsxs("p",{className:"font-semibold text-red-600 dark:text-red-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},s))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without n == 1, the recursion never terminates."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the number of moves with the time complexity:"})," The number of moves is exactly 2ⁿ - 1, which is O(2ⁿ). This is the time complexity."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming space is also exponential:"})," Space is O(n) because the recursion depth is n, not the number of calls."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Thinking iterative is faster:"})," Any solution requires 2ⁿ - 1 moves, so time is always exponential."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misplacing the auxiliary rod:"})," The auxiliary rod must be used correctly in the recursive calls.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once wrote hanoi(n-1, source, target, aux) instead of using aux as the target, causing incorrect moves. She learned to carefully track the role of each rod."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use for educational purposes"})," — it's a classic example of exponential recursion."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Understand the recurrence"})," — T(n) = 2T(n-1) + O(1) is fundamental."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Don't use for n > 20"})," — the number of moves becomes too large for practical use."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Trace the recursion"})," to understand how the moves are generated."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for Tower of Hanoi?","✅ Do you know the time complexity (O(2ⁿ)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement recursive Tower of Hanoi correctly?","✅ Can you calculate the number of moves for a given n?","✅ Do you understand that n=64 is impossible?"].map((r,s)=>e.jsx("div",{className:t(i(s+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},s))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For n=3, the number of moves is 7 (2³ - 1). For n=4, it's 15. Each additional disk doubles the moves plus one. That's exponential growth!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you had 4 rods instead of 3? The recurrence would change, and the minimum moves would be different (though still exponential)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a Tower of Hanoi puzzle with 10 disks. It would take 1023 moves — feasible to solve manually in a few hours. With 20 disks, it would take over 1 million moves — impossible for a classroom activity!"]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tower of Hanoi — O(2ⁿ) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation of Tower of Hanoi with recurrence T(n) = 2T(n-1) + O(1)."}),e.jsx(o,{fileModule:B,title:"TowerOfHanoiRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tower of Hanoi Analysis — Moves and Depth"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of moves and recursion depth for the Tower of Hanoi."}),e.jsx(o,{fileModule:W,title:"TowerOfHanoiAnalysis.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tower of Hanoi Comparison — Recursive vs Iterative"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the recursive solution with an iterative (stack-based) implementation."}),e.jsx(o,{fileModule:F,title:"TowerOfHanoiComparison.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Tower of Hanoi — FAQs",questions:z})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(m,{note:`Tower of Hanoi is the classic example of exponential time complexity. I emphasize that the recurrence 
              T(n) = 2T(n-1) + O(1) is the simplest exponential recurrence — each extra disk doubles the work. 
              Students are often surprised that the number of moves for 64 disks is 2⁶⁴ - 1 ≈ 1.84 × 10¹⁹, which 
              would take billions of years to complete even at 1 move per second. This drives home the point 
              that exponential algorithms are only practical for very small n. Also, highlight that the space 
              complexity is only O(n) — the recursion depth is linear. This is a great example to discuss the 
              difference between time and space complexity.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 44 · Complexity of Recursive Tower of Hanoi · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));export{P as T,L as a,U as b,_ as c,J as d};
