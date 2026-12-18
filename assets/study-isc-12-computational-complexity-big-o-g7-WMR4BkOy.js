import{b as c,j as e,a9 as r}from"./vendor-react-core-ChRuzK86.js";import{F as d,T as h}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const m=`/**\r
 * Recursive Sum of Digits\r
 * Recurrence: T(n) = T(n/10) + O(1), T(0) = O(1)\r
 * Time Complexity: O(log n) — number of digits = ⌊log₁₀(n)⌋ + 1\r
 * Space Complexity: O(log n) — recursion stack depth = number of digits\r
 */\r
public class RecursiveSumDigits {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 5432;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        int result = sumDigits(n);\r
\r
        System.out.println("Recursive Sum of Digits");\r
        System.out.println("n = " + n);\r
        System.out.println("Sum of digits: " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Number of digits in " + n + ": " + (int)(Math.log10(n) + 1));\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
\r
        // Show for different sizes\r
        System.out.println("\\nComparison of steps vs n:");\r
        int[] nums = {10, 100, 1000, 10000, 100000, 1000000};\r
        for (int num : nums) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            sumDigits(num);\r
            System.out.println("n = " + num + " (" + (int)(Math.log10(num) + 1) + " digits) → " + callCount + " calls");\r
        }\r
        System.out.println("Notice how steps grow logarithmically, not linearly!");\r
    }\r
\r
    public static int sumDigits(int n) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case\r
        if (n == 0) {\r
            depth--;\r
            return 0;\r
        }\r
\r
        // Recursive case: T(n) = T(n/10) + O(1)\r
        int lastDigit = n % 10;\r
        int result = lastDigit + sumDigits(n / 10);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,x=`/**\r
 * Sum of Digits - Shows the recursion tree structure.\r
 * Displays each call with indentation to show depth.\r
 */\r
public class SumDigitsCallTree {\r
    private static int depth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 5432;\r
        System.out.println("=== Recursion Tree for Sum of Digits ===");\r
        System.out.println("n = " + n);\r
        System.out.println("Depth = number of digits = " + (int)(Math.log10(n) + 1));\r
        System.out.println("\\nTracing calls (indentation shows depth):");\r
        int result = sumDigits(n);\r
        System.out.println("\\nSum of digits: " + result);\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
    }\r
\r
    public static int sumDigits(int n) {\r
        depth++;\r
        String indent = "  ".repeat(depth - 1);\r
\r
        System.out.println(indent + "sumDigits(" + n + ")");\r
\r
        if (n == 0) {\r
            System.out.println(indent + "  → base case: return 0");\r
            depth--;\r
            return 0;\r
        }\r
\r
        int lastDigit = n % 10;\r
        System.out.println(indent + "  last digit = " + lastDigit);\r
        int result = lastDigit + sumDigits(n / 10);\r
        System.out.println(indent + "  → return " + lastDigit + " + sumDigits(" + n/10 + ") = " + result);\r
        depth--;\r
        return result;\r
    }\r
}`,p=`/**\r
 * Compares recursive and iterative implementations of sum of digits.\r
 * Both are O(log n) time, but recursive uses O(log n) space,\r
 * iterative uses O(1) space.\r
 */\r
public class SumDigitsComparison {\r
    public static void main(String[] args) {\r
        long n = 1234567890L;\r
\r
        System.out.println("=== Sum of Digits Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        // Recursive\r
        long start = System.nanoTime();\r
        int recSum = recursiveSumDigits(n);\r
        long end = System.nanoTime();\r
        System.out.println("Recursive: " + recSum + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(log n), Space: O(log n)");\r
\r
        // Iterative\r
        start = System.nanoTime();\r
        int iterSum = iterativeSumDigits(n);\r
        end = System.nanoTime();\r
        System.out.println("Iterative: " + iterSum + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(log n), Space: O(1)");\r
\r
        // Both should be equal\r
        System.out.println("\\nBoth methods give the same result: " + (recSum == iterSum));\r
\r
        // Show steps for different n\r
        System.out.println("\\nSteps for different n:");\r
        for (long num : new long[]{10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000}) {\r
            int steps = countStepsIterative(num);\r
            System.out.println("n = " + num + " → " + steps + " steps");\r
        }\r
        System.out.println("Steps grow logarithmically with n.");\r
    }\r
\r
    // Recursive: O(log n) time, O(log n) space\r
    public static int recursiveSumDigits(long n) {\r
        if (n == 0) return 0;\r
        return (int)(n % 10) + recursiveSumDigits(n / 10);\r
    }\r
\r
    // Iterative: O(log n) time, O(1) space\r
    public static int iterativeSumDigits(long n) {\r
        int sum = 0;\r
        while (n > 0) {\r
            sum += n % 10;\r
            n /= 10;\r
        }\r
        return sum;\r
    }\r
\r
    // Count steps for iterative version\r
    public static int countStepsIterative(long n) {\r
        int steps = 0;\r
        while (n > 0) {\r
            steps++;\r
            n /= 10;\r
        }\r
        return steps;\r
    }\r
}`,g=[{question:"What is the recurrence for recursive sum of digits?",shortAnswer:"T(n) = T(n/10) + O(1), T(0) = O(1)",explanation:"Each call removes one digit (n/10) and does constant work (modulo operation).",hint:"Divide by 10 each time.",level:"basic",codeExample:"// T(n) = T(n/10) + 1"},{question:"What is the time complexity of recursive sum of digits?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The number of digits in n is ⌊log₁₀(n)⌋ + 1, so the number of recursive calls is O(log n).",hint:"Number of digits.",level:"basic",codeExample:"// O(log n)"},{question:"What is the space complexity of recursive sum of digits?",shortAnswer:"O(log n) — due to the recursion stack.",explanation:"The recursion depth equals the number of digits in n, which is O(log n).",hint:"Stack depth = digits.",level:"basic",codeExample:"// O(log n) space"},{question:"What is the base case for recursive sum of digits?",shortAnswer:"sumDigits(0) = 0.",explanation:"When n becomes 0, all digits have been processed.",hint:"Zero base.",level:"basic",codeExample:"// if (n == 0) return 0;"},{question:"How many digits does a number n have in base 10?",shortAnswer:"⌊log₁₀(n)⌋ + 1.",explanation:"This is the number of digits, which determines the number of recursive calls.",hint:"Log base 10.",level:"intermediate",codeExample:"// digits = floor(log10(n)) + 1"},{question:"Is the iterative version of sum of digits also O(log n)?",shortAnswer:"Yes, it's O(log n) time but O(1) space.",explanation:"The loop runs once per digit, which is O(log n).",hint:"Same time, less space.",level:"basic",codeExample:"// while (n > 0) { ... }"},{question:"What is the space complexity of iterative sum of digits?",shortAnswer:"O(1) — constant space.",explanation:"Iterative version uses only a few variables, not the call stack.",hint:"No recursion stack.",level:"basic",codeExample:"// O(1) space"},{question:"Why is the base 10 in log₁₀(n) not important?",shortAnswer:"Because log₁₀(n) and log₂(n) differ by a constant factor, and Big-O drops constants.",explanation:"In O(log n), the base of the logarithm doesn't matter.",hint:"Constants are dropped.",level:"intermediate",codeExample:"// O(log n) is base-independent"},{question:"Can recursive sum of digits cause a stack overflow?",shortAnswer:"Rarely, because the depth is only the number of digits (max ~10 for 32-bit int).",explanation:"For 64-bit numbers, the depth is at most 20 digits, so stack overflow is not a concern.",hint:"Very shallow.",level:"intermediate",codeExample:"// max depth ≈ 20"},{question:"What is the maximum recursion depth for sum of digits in Java?",shortAnswer:"About 19 for long (64-bit) numbers, 10 for int (32-bit).",explanation:"The maximum number of digits is 19 for long (9,223,372,036,854,775,807).",hint:"Digits in long.",level:"intermediate",codeExample:"// max depth = 19"},{question:"How do you handle negative numbers in sum of digits?",shortAnswer:"Use Math.abs(n) or handle the sign separately.",explanation:"Sum of digits is typically defined for positive numbers, so take absolute value first.",hint:"Absolute value.",level:"intermediate",codeExample:"// sumDigits(Math.abs(n))"},{question:"What is the digital root of a number?",shortAnswer:"The single-digit value obtained by repeatedly summing digits.",explanation:"For n, the digital root is congruent to n mod 9 (with 9 instead of 0).",hint:"Repeated sum.",level:"advanced",codeExample:"// digital root = (n - 1) % 9 + 1"},{question:"What is the time complexity of finding the digital root?",shortAnswer:"O(log n) using repeated sum of digits, or O(1) using the formula.",explanation:"Repeated sum of digits takes O(log n) for each iteration, but it converges quickly.",hint:"Formula exists.",level:"advanced",codeExample:"// O(1) with formula"},{question:"What is the recurrence for sum of digits in a different base?",shortAnswer:"T(n) = T(n/b) + O(1) where b is the base.",explanation:"For base 2 (binary), T(n) = T(n/2) + O(1) → O(log₂ n) = O(log n).",hint:"Base doesn't matter.",level:"intermediate",codeExample:"// T(n) = T(n/2) + 1"},{question:"Is the time complexity of sum of digits O(log n) or O(log₁₀ n)?",shortAnswer:"Both — O(log n) is base-independent.",explanation:"log₁₀ n = log₂ n / log₂ 10, which is a constant factor.",hint:"Constants don't matter.",level:"basic",codeExample:"// O(log n)"},{question:"How many recursive calls does sumDigits(12345) make?",shortAnswer:"6 calls (including the base case).",explanation:"12345 has 5 digits, so sumDigits(12345) → sumDigits(1234) → ... → sumDigits(0).",hint:"Digits + 1.",level:"basic",codeExample:"// 6 calls"},{question:"What is the recurrence for sum of digits in terms of d (number of digits)?",shortAnswer:"T(d) = T(d-1) + O(1), T(0) = O(1) → O(d).",explanation:"d is the number of digits, and the algorithm processes one digit per step.",hint:"Digits count.",level:"intermediate",codeExample:"// T(d) = T(d-1) + 1 → O(d)"},{question:"Can sum of digits be computed using recursion with O(1) space?",shortAnswer:"No, recursion uses the call stack, so space is O(log n).",explanation:"To get O(1) space, use iteration instead of recursion.",hint:"Use iteration.",level:"intermediate",codeExample:"// iteration gives O(1) space"},{question:"What is the time complexity of sum of digits for n = 10⁹?",shortAnswer:"O(log n) ≈ 10 steps (since 10⁹ has 10 digits).",explanation:"10⁹ has 10 digits, so about 10 operations.",hint:"10 steps.",level:"basic",codeExample:"// ~10 steps"},{question:"Why is sum of digits considered a logarithmic algorithm?",shortAnswer:"Because the number of steps is proportional to the number of digits, which is log₁₀(n).",explanation:"The algorithm reduces n by a factor of 10 each step, giving logarithmic complexity.",hint:"Divide by 10.",level:"basic",codeExample:"// O(log n)"},{question:"What is the worst-case time complexity of sum of digits?",shortAnswer:"O(log n) — even in the worst case, it's still logarithmic.",explanation:"The number of digits is always O(log n), so there's no worse case.",hint:"Always logarithmic.",level:"basic",codeExample:"// Θ(log n)"},{question:"What is the average-case time complexity of sum of digits?",shortAnswer:"O(log n) — same as worst-case.",explanation:"Every number takes O(number of digits) steps.",hint:"Always the same.",level:"basic",codeExample:"// Θ(log n)"},{question:"What is the space complexity of the iterative sum of digits?",shortAnswer:"O(1) — constant space.",explanation:"The iterative version uses a single variable to accumulate the sum.",hint:"No stack.",level:"basic",codeExample:"// O(1) space"},{question:"Can sum of digits be used to check divisibility by 3 or 9?",shortAnswer:"Yes, if the sum of digits is divisible by 3 or 9, the number is divisible by 3 or 9.",explanation:"This is a well-known divisibility rule.",hint:"Divisibility rules.",level:"intermediate",codeExample:"// if (sumDigits(n) % 3 == 0) ..."},{question:"What is the recurrence for sum of digits in a recursive function that handles negative numbers?",shortAnswer:"T(n) = T(n/10) + O(1) with n = Math.abs(n) in the base case.",explanation:"The recurrence is the same, but you take the absolute value first.",hint:"Use absolute value.",level:"advanced",codeExample:"// sumDigits(Math.abs(n))"},{question:"How many steps does sum of digits take for n = 10^k?",shortAnswer:"k + 1 steps (the number of digits including the leading 1).",explanation:"10^k has k+1 digits (1 followed by k zeros).",hint:"k+1 digits.",level:"intermediate",codeExample:"// k+1 steps"},{question:"What is the time complexity of sum of digits in terms of number of bits?",shortAnswer:"O(log n) — same, since the number of bits is proportional to log₂(n).",explanation:"The number of bits is log₂(n), which is O(log n).",hint:"Bits are logarithmic.",level:"intermediate",codeExample:"// O(log n)"},{question:"Can sum of digits be computed using tail recursion?",shortAnswer:"Yes, but it requires an accumulator.",explanation:"A tail-recursive version with accumulator can be optimized by the compiler.",hint:"Accumulator.",level:"advanced",codeExample:"// tailRecSumDigits(n, acc)"},{question:"What is the space complexity of tail-recursive sum of digits with TCO?",shortAnswer:"O(1) with Tail Call Optimization.",explanation:"TCO reuses the stack frame, eliminating the O(log n) space overhead.",hint:"TCO.",level:"advanced",codeExample:"// O(1) with TCO"},{question:"What is the difference between sum of digits and digital root?",shortAnswer:"Sum of digits is one pass; digital root is repeated sum until a single digit remains.",explanation:"Digital root is the iterative application of sum of digits.",hint:"Single digit.",level:"intermediate",codeExample:"// digital root = sumDigits repeatedly"},{question:"What is the time complexity of finding the digital root using the formula?",shortAnswer:"O(1) — constant time.",explanation:"The formula (n - 1) % 9 + 1 gives the digital root in O(1).",hint:"Formula.",level:"advanced",codeExample:"// O(1) formula"}],u=()=>{const[s,l]=c.useState("overview"),a="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=t=>`animate-[fadeSlideUp_0.5s_ease-out_${t*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(a,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 35"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Sum of Digits"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"logarithmic"})," ","complexity of a classic digit-summing algorithm — understanding how division by 10 leads to O(log n) time."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(t=>e.jsxs("button",{onClick:()=>l(t),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===t?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[t==="overview"&&"📖 Overview",t==="code"&&"☕ Code Examples",t==="faq"&&"❓ FAQ"]},t))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is the Recursive Sum of Digits?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"sum of digits"})," of a number is a classic problem where the algorithm repeatedly extracts the last digit using ",e.jsx("strong",{children:"modulo 10"})," and then divides the number by 10 to remove that digit. This is a perfect example of a ",e.jsx("strong",{children:"logarithmic"})," algorithm because the number of digits is proportional to ",e.jsx("strong",{children:"log₁₀(n)"}),"."]}),e.jsxs("p",{children:["The algorithm is defined as:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"sumDigits(n) = (n % 10) + sumDigits(n/10), with sumDigits(0) = 0"})]}),e.jsxs("p",{children:["This algorithm is ",e.jsx("strong",{children:"O(log n)"})," time and ",e.jsx("strong",{children:"O(log n)"})," space (due to recursion stack). The number of digits in n is ",e.jsx("strong",{children:"⌊log₁₀(n)⌋ + 1"}),", so the recursion depth is logarithmic."]}),e.jsx("p",{children:"Think of it like counting the number of pages in a book: you don't count each page; you count the digits in the page number. For a book with 10,000 pages, you only need to process 5 digits."})]})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Recursive Sum of Digits Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If n = 0, return 0. This stops the recursion.",icon:"🎯"},{step:"2. Extract Last Digit",desc:"Use n % 10 to get the last digit.",icon:"🔢"},{step:"3. Remove Last Digit",desc:"Use n / 10 to remove the last digit.",icon:"✂️"},{step:"4. Recurse",desc:"Return lastDigit + sumDigits(n/10).",icon:"🔄"}].map((t,n)=>e.jsxs("div",{className:r(i(n),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:t.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:t.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{case:"Time Complexity",desc:"The function makes one recursive call per digit. Number of digits = ⌊log₁₀(n)⌋ + 1.",example:"T(n) = T(n/10) + O(1) → O(log n)"},{case:"Space Complexity",desc:"The recursion stack depth equals the number of digits = O(log n).",example:"O(log n) due to the call stack."}].map((t,n)=>e.jsxs("div",{className:r(i(n+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:t.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:t.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Digit Reduction"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Sum of digits recursion chain",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow35",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursive calls: n → n/10 → n/100 → ... → 0"}),e.jsx("rect",{x:"320",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sumDigits(5432)"}),e.jsx("text",{x:"400",y:"82",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"last digit: 2"}),e.jsx("line",{x1:"400",y1:"85",x2:"400",y2:"100",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow35)"}),e.jsx("rect",{x:"320",y:"105",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"127",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sumDigits(543)"}),e.jsx("text",{x:"400",y:"147",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"last digit: 3"}),e.jsx("line",{x1:"400",y1:"150",x2:"400",y2:"165",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow35)"}),e.jsx("rect",{x:"320",y:"170",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"192",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sumDigits(54)"}),e.jsx("text",{x:"400",y:"212",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"last digit: 4"}),e.jsx("line",{x1:"400",y1:"215",x2:"400",y2:"230",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow35)"}),e.jsx("rect",{x:"320",y:"235",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"257",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sumDigits(5)"}),e.jsx("text",{x:"400",y:"277",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"last digit: 5 → base case"}),e.jsx("text",{x:"400",y:"315",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Depth = number of digits = ⌊log₁₀(5432)⌋ + 1 = 4 → O(log n)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Each recursive call removes one digit. The depth is the number of digits, which is O(log₁₀(n))."})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n/10) + O(1),   T(0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (modulo and division) and reduces n by a factor of 10."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"The number of steps = number of digits = ⌊log₁₀(n)⌋ + 1"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = T(n/10) + 1 = T(n/100) + 2 = ... = log₁₀(n) + 1"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Check Digit Validation:"})," ","Credit card numbers and ISBN use check digits. Summing digits is part of the validation process."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Digital Root:"})," ","The digital root of a number is found by repeatedly summing digits. This has applications in number theory and divisibility tests."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Checksums:"})," ","Adding digits of a number is used in checksum algorithms to verify data integrity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Susmita"})," is adding the digits of a large number in her math class. She processes one digit at a time, which takes O(log n) steps for a number with n digits."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iteration for simple sum of digits",desc:"An iterative version is O(log n) time and O(1) space — no recursion overhead."},{tip:"Consider the base case carefully",desc:"For negative numbers, handle the sign before summing digits."},{tip:"Use for digital root problems",desc:"The digital root can be found by repeated sum of digits until a single digit remains."},{tip:"Remember: log base doesn't matter",desc:"log₁₀(n) and log₂(n) differ by a constant, so O(log n) is base-independent."}].map((t,n)=>e.jsxs("div",{className:r(i(n+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",t.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case for n=0:"})," Without sumDigits(0) = 0, the recursion never terminates."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using the wrong base for log:"})," Since we divide by 10, the base is 10, but O(log n) is base-independent."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling negative numbers:"})," For negative numbers, use Math.abs(n) first, or handle the sign separately."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming O(log n) space is the same as O(log n) time:"})," They are both logarithmic, but they measure different things (time vs stack space)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing number of digits with the value of n:"})," A number with 6 digits has value ≈ 10⁶, so the number of operations is 6, not 1,000,000.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once thought sumDigits(1,000,000) would take 1,000,000 operations, but it only takes 7 (the number of digits). He learned to count digits, not value."]})]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Handle negative numbers"})," by using Math.abs(n) or taking the sign separately."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iteration"})," for O(1) space when stack depth is a concern."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the logarithmic complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Test with edge cases"}),": 0, negative numbers, large numbers (10⁹)."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for sum of digits?","✅ Do you know the time complexity (O(log n)) and why?","✅ Do you know the space complexity (O(log n)) and why?","✅ Can you write both recursive and iterative implementations?","✅ Do you understand why it's O(log n) and not O(n)?","✅ Can you handle negative numbers correctly?"].map((t,n)=>e.jsx("div",{className:r(i(n+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:t},n))})]}),e.jsxs("section",{className:r(a,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For n = 1,000,000, how many digits does it have? 7 digits. So sumDigits will make 7 recursive calls. That's log₁₀(1,000,000) = 6 + 1 = 7."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the number is in base 2 (binary) instead of base 10? The recurrence would be T(n) = T(n/2) + O(1), still O(log n) but with base 2."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a student ID system with 8-digit IDs. Summing digits of an ID only takes 8 steps — very fast!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Sum of Digits — O(log n) Time, O(log n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive implementation with recurrence T(n) = T(n/10) + O(1)."}),e.jsx(o,{fileModule:m,title:"RecursiveSumDigits.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Sum of Digits Call Tree — Visualizing the Depth"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Shows the recursion tree for sum of digits, displaying the depth and calls."}),e.jsx(o,{fileModule:x,title:"SumDigitsCallTree.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Sum of Digits Comparison — Recursive vs Iterative"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares recursive and iterative implementations of sum of digits."}),e.jsx(o,{fileModule:p,title:"SumDigitsComparison.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:r(a,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Sum of Digits — FAQs",questions:g})})]}),e.jsx("div",{className:r(a,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Sum of digits is a beautiful example of O(log n) complexity. I emphasize that the key insight is 
              that we divide by 10 each step, not subtract by 1. This is what makes it logarithmic. 
              Students often confuse the value of n with the number of digits — a number like 1,000,000 has 
              only 7 digits, so it takes 7 steps, not 1,000,000 steps. This is a powerful lesson in understanding 
              the input size in algorithm analysis. Also, highlight that the iterative version is O(1) space, 
              which is better in practice. This algorithm appears in many real-world applications like checksum 
              validation and digital root calculations.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 35 · Complexity of Recursive Sum of Digits · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Recursive Factorial\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 */\r
public class RecursiveFactorial {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        long result = factorial(n);\r
\r
        System.out.println("Recursive Factorial");\r
        System.out.println("n = " + n);\r
        System.out.println("n! = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Show overflow\r
        System.out.println("\\nFactorial values (long):");\r
        for (int i = 1; i <= 25; i++) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            long val = factorial(i);\r
            System.out.println(i + "! = " + val);\r
            if (val < 0) {\r
                System.out.println("  Overflow at " + i + "! (long overflow)");\r
                break;\r
            }\r
        }\r
        System.out.println("\\nNotice the overflow after 20! (2^63-1 ≈ 9.22e18).");\r
        System.out.println("Use BigInteger for larger values.");\r
    }\r
\r
    public static long factorial(int n) {\r
        callCount++;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case\r
        if (n <= 1) {\r
            depth--;\r
            return 1;\r
        }\r
\r
        // Recursive case: T(n) = T(n-1) + O(1)\r
        long result = n * factorial(n - 1);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,y=`/**\r
 * Factorial - Shows the recursion tree structure.\r
 * Displays each call with indentation to show depth.\r
 */\r
public class FactorialCallTree {\r
    private static int depth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 5;\r
        System.out.println("=== Recursion Tree for Factorial ===");\r
        System.out.println("n = " + n);\r
        System.out.println("Depth = n = " + n);\r
        System.out.println("\\nTracing calls (indentation shows depth):");\r
        long result = factorial(n);\r
        System.out.println("\\n" + n + "! = " + result);\r
        System.out.println("Time: O(n), Space: O(n)");\r
    }\r
\r
    public static long factorial(int n) {\r
        depth++;\r
        String indent = "  ".repeat(depth - 1);\r
\r
        System.out.println(indent + "fact(" + n + ")");\r
\r
        if (n <= 1) {\r
            System.out.println(indent + "  → base case: return 1");\r
            depth--;\r
            return 1;\r
        }\r
\r
        System.out.println(indent + "  " + n + " × fact(" + (n-1) + ")");\r
        long result = n * factorial(n - 1);\r
        System.out.println(indent + "  → return " + n + " × " + (result/n) + " = " + result);\r
        depth--;\r
        return result;\r
    }\r
}`,f=`import java.math.BigInteger;\r
\r
/**\r
 * Compares recursive and iterative implementations of factorial.\r
 * Both are O(n) time, but recursive uses O(n) space, iterative uses O(1) space.\r
 * Also demonstrates BigInteger for large values.\r
 */\r
public class FactorialComparison {\r
    public static void main(String[] args) {\r
        int n = 20;\r
\r
        System.out.println("=== Factorial Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        // Recursive\r
        long start = System.nanoTime();\r
        long recFact = recursiveFactorial(n);\r
        long end = System.nanoTime();\r
        System.out.println("Recursive: " + n + "! = " + recFact + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(n), Space: O(n)");\r
\r
        // Iterative\r
        start = System.nanoTime();\r
        long iterFact = iterativeFactorial(n);\r
        end = System.nanoTime();\r
        System.out.println("Iterative: " + n + "! = " + iterFact + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(n), Space: O(1)");\r
\r
        // BigInteger for large n\r
        System.out.println("\\nLarge factorial using BigInteger:");\r
        for (int i = 20; i <= 30; i++) {\r
            BigInteger bigFact = bigFactorial(i);\r
            System.out.println(i + "! = " + bigFact);\r
        }\r
        System.out.println("\\nIterative is preferred in practice due to O(1) space.");\r
        System.out.println("BigInteger handles arbitrarily large values without overflow.");\r
    }\r
\r
    // Recursive: O(n) time, O(n) space\r
    public static long recursiveFactorial(int n) {\r
        if (n <= 1) return 1;\r
        return n * recursiveFactorial(n - 1);\r
    }\r
\r
    // Iterative: O(n) time, O(1) space\r
    public static long iterativeFactorial(int n) {\r
        long result = 1;\r
        for (int i = 2; i <= n; i++) {\r
            result *= i;\r
        }\r
        return result;\r
    }\r
\r
    // BigInteger: O(n) time, O(1) space (but BigInteger objects have O(log n) space)\r
    public static BigInteger bigFactorial(int n) {\r
        BigInteger result = BigInteger.ONE;\r
        for (int i = 2; i <= n; i++) {\r
            result = result.multiply(BigInteger.valueOf(i));\r
        }\r
        return result;\r
    }\r
}`,v=[{question:"What is the recurrence for recursive factorial?",shortAnswer:"T(n) = T(n-1) + O(1), T(0) = O(1)",explanation:"Each call does constant work (multiplication) and makes one recursive call on n-1.",hint:"One call, constant work.",level:"basic",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the time complexity of recursive factorial?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = T(n-1) + O(1) solves to O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of recursive factorial?",shortAnswer:"O(n) — due to the recursion stack.",explanation:"The recursion depth is n, so O(n) stack space is used.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is the base case for recursive factorial?",shortAnswer:"factorial(0) = 1 or factorial(1) = 1.",explanation:"The recursion stops when n reaches 0 or 1.",hint:"Zero or one.",level:"basic",codeExample:"// if (n <= 1) return 1;"},{question:"What is the iterative version of factorial?",shortAnswer:"Loop from 2 to n, multiplying the result.",explanation:"Iterative factorial is O(n) time and O(1) space.",hint:"Loop.",level:"basic",codeExample:"// for (int i=2; i<=n; i++) result *= i;"},{question:"Why does recursive factorial use O(n) space?",shortAnswer:"Because each recursive call adds a frame to the call stack, and there are n calls.",explanation:"The stack grows to depth n before unwinding.",hint:"Call stack depth.",level:"basic",codeExample:"// n stack frames"},{question:"Can recursive factorial cause a stack overflow?",shortAnswer:"Yes, for large n (e.g., n > 10,000 in Java).",explanation:"The recursion depth is n, which can exceed the stack size limit.",hint:"Large n.",level:"intermediate",codeExample:"// StackOverflowError for large n"},{question:"What is the maximum value of n for which long factorial works without overflow?",shortAnswer:"20! fits in long (20! = 2,432,902,008,176,640,000 < 9.22e18). 21! overflows.",explanation:"21! = 51,090,942,171,709,440,000 > 9.22e18.",hint:"20! is safe.",level:"intermediate",codeExample:"// 20! = 2.43e18"},{question:"What is the maximum value of n for which int factorial works without overflow?",shortAnswer:"12! fits in int (12! = 479,001,600 < 2.147e9). 13! overflows.",explanation:"13! = 6,227,020,800 > 2.147e9.",hint:"12! is safe.",level:"intermediate",codeExample:"// 12! = 479,001,600"},{question:"What is the recurrence for tail-recursive factorial?",shortAnswer:"T(n) = T(n-1) + O(1) — same as regular, but tail-recursive.",explanation:"The recursive call is the last operation, allowing optimization.",hint:"Same recurrence.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the space complexity of tail-recursive factorial with TCO?",shortAnswer:"O(1) with Tail Call Optimization (TCO).",explanation:"TCO reuses the stack frame, eliminating the O(n) space overhead.",hint:"Optimization.",level:"advanced",codeExample:"// O(1) space with TCO"},{question:"Does Java support Tail Call Optimization for factorial?",shortAnswer:"No, Java does not support TCO.",explanation:"Java compilers do not optimize tail recursion, so space is still O(n).",hint:"Not in Java.",level:"advanced",codeExample:"// Not supported in Java"},{question:"How many recursive calls are made for factorial(n)?",shortAnswer:"n + 1 calls (including the base case).",explanation:"factorial(n) calls factorial(n-1), ... down to factorial(0).",hint:"n+1 calls.",level:"basic",codeExample:"// n + 1 calls"},{question:"What is the maximum recursion depth for factorial(n)?",shortAnswer:"n.",explanation:"The recursion depth is equal to the input size n.",hint:"Depth = n.",level:"basic",codeExample:"// depth = n"},{question:"Can factorial be computed without recursion or loops?",shortAnswer:"Not practically; factorial is defined iteratively or recursively.",explanation:"There is no closed-form O(1) formula for factorial.",hint:"No formula.",level:"basic",codeExample:"// no closed form"},{question:"What is the work done at each recursive call in factorial?",shortAnswer:"O(1) — a single multiplication operation.",explanation:"Each call performs n * factorial(n-1), which is constant time.",hint:"Constant work.",level:"basic",codeExample:"// O(1) per call"},{question:"Why is factorial considered a linear recursion?",shortAnswer:"Because there is exactly one recursive call per level.",explanation:"Linear recursion has a single branch, forming a chain of calls.",hint:"One call.",level:"intermediate",codeExample:"// single recursive call"},{question:"What is the difference between recursive and iterative factorial in terms of space?",shortAnswer:"Recursive is O(n), iterative is O(1).",explanation:"Recursion uses the call stack; iteration uses a single variable.",hint:"Stack vs variable.",level:"basic",codeExample:"// recursive O(n), iterative O(1)"},{question:"Can factorial be optimized using memoization?",shortAnswer:"No, because there are no overlapping subproblems.",explanation:"Factorial has a simple chain of calls with no repeated subproblems.",hint:"No overlap.",level:"advanced",codeExample:"// not needed"},{question:"What is the time complexity of iterative factorial?",shortAnswer:"O(n) — linear time.",explanation:"The loop runs n-1 times, each iteration O(1).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of iterative factorial?",shortAnswer:"O(1) — constant space.",explanation:"It uses only a few variables.",hint:"No stack.",level:"basic",codeExample:"// O(1) space"},{question:"Can recursive factorial be converted to tail recursion?",shortAnswer:"Yes, by using an accumulator parameter.",explanation:"Tail-recursive factorial: factorial(n, acc) = factorial(n-1, acc*n).",hint:"Accumulator.",level:"advanced",codeExample:"// tailRecFact(n, acc)"},{question:"What is the space complexity of tail-recursive factorial in Java?",shortAnswer:"O(n) — because Java doesn't support TCO.",explanation:"Even though it's tail-recursive, Java doesn't optimize it.",hint:"Java limitation.",level:"advanced",codeExample:"// O(n) in Java"},{question:"What is the time complexity of factorial using BigInteger?",shortAnswer:"O(n) — but each multiplication is O(log n) due to BigInteger size.",explanation:"The number of multiplications is O(n), and each multiplication is O(log n) for large numbers.",hint:"Still O(n) operations.",level:"advanced",codeExample:"// O(n log n) roughly"},{question:"What is the largest factorial that can be computed in reasonable time?",shortAnswer:"About 10,000! in a few seconds using iterative BigInteger.",explanation:"Factorial grows very fast, but 10,000! has about 35,000 digits.",hint:"Limited by time.",level:"advanced",codeExample:"// 10,000! is feasible"},{question:"Why do we study recursive factorial if iteration is better?",shortAnswer:"To understand recursion patterns, recurrence relations, and the call stack.",explanation:"Factorial is a simple example that illustrates important concepts.",hint:"Educational value.",level:"basic",codeExample:"// Learning tool"},{question:"What is the recurrence for factorial with an accumulator?",shortAnswer:"T(n) = T(n-1) + O(1) — same as regular.",explanation:"The recurrence is the same; the implementation changes.",hint:"Same recurrence.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1"},{question:"How many stack frames are used for factorial(5)?",shortAnswer:"6 frames (factorial(5), factorial(4), factorial(3), factorial(2), factorial(1), factorial(0)).",explanation:"Each call pushes a frame until the base case is reached.",hint:"6 frames.",level:"basic",codeExample:"// 6 frames"},{question:"What is the value of 0! (zero factorial)?",shortAnswer:"1.",explanation:"By definition, 0! = 1.",hint:"1.",level:"basic",codeExample:"// 0! = 1"},{question:"What is the value of 1! ?",shortAnswer:"1.",explanation:"1! = 1.",hint:"1.",level:"basic",codeExample:"// 1! = 1"},{question:"What is the value of 2! ?",shortAnswer:"2.",explanation:"2! = 2 × 1 = 2.",hint:"2.",level:"basic",codeExample:"// 2! = 2"},{question:"What is the value of 3! ?",shortAnswer:"6.",explanation:"3! = 3 × 2 × 1 = 6.",hint:"6.",level:"basic",codeExample:"// 3! = 6"}],w=()=>{const[s,l]=c.useState("overview"),a="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=t=>`animate-[fadeSlideUp_0.5s_ease-out_${t*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(a,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 36"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Factorial"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"linear recursion"})," ","of factorial — understanding why it's O(n) time and O(n) space, and the implications for large inputs."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(t=>e.jsxs("button",{onClick:()=>l(t),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===t?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[t==="overview"&&"📖 Overview",t==="code"&&"☕ Code Examples",t==="faq"&&"❓ FAQ"]},t))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Recursive Factorial?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"factorial"})," of a non-negative integer n, denoted n!, is the product of all positive integers less than or equal to n. The recursive definition is one of the classic examples of ",e.jsx("strong",{children:"linear recursion"}),":"]}),e.jsx("p",{className:"font-mono text-center text-lg my-2",children:"factorial(n) = n × factorial(n-1), with factorial(0) = 1"}),e.jsxs("p",{children:["This algorithm is ",e.jsx("strong",{children:"O(n)"})," time and ",e.jsx("strong",{children:"O(n)"})," space due to the recursion stack. While simple, it's a perfect example to illustrate the trade-offs between recursion and iteration, and the importance of understanding the call stack."]}),e.jsx("p",{children:"Think of it like a relay race: each runner (recursive call) passes the baton (the product) to the next runner, who runs a shorter distance. But to know the total time, you must wait for all runners to finish. The stack holds all the waiting runners."})]})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Recursive Factorial Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If n = 0 or n = 1, return 1. This stops the recursion.",icon:"🎯"},{step:"2. Recursive Case",desc:"Return n × factorial(n-1). This calls itself with a smaller input.",icon:"🔄"},{step:"3. Unwinding",desc:"After reaching the base case, the recursion unwinds, multiplying n at each level.",icon:"📤"},{step:"4. Result",desc:"The final result is the product of all numbers from 1 to n.",icon:"✅"}].map((t,n)=>e.jsxs("div",{className:r(i(n),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:t.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:t.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{case:"Time Complexity",desc:"The function makes n recursive calls, each doing O(1) work (multiplication).",example:"T(n) = T(n-1) + O(1) → O(n)"},{case:"Space Complexity",desc:"The recursion stack depth is n, so O(n) space is used.",example:"O(n) due to the call stack."}].map((t,n)=>e.jsxs("div",{className:r(i(n+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:t.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:t.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Factorial Recursion Chain"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 320",className:"w-full h-auto max-h-72",role:"img","aria-label":"Factorial recursion chain",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow36",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursive calls: Building the stack (depth = n)"}),e.jsx("rect",{x:"320",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"fact(5)"}),e.jsx("text",{x:"400",y:"82",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"5 × fact(4)"}),e.jsx("line",{x1:"400",y1:"85",x2:"400",y2:"100",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow36)"}),e.jsx("rect",{x:"320",y:"105",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"127",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"fact(4)"}),e.jsx("text",{x:"400",y:"147",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"4 × fact(3)"}),e.jsx("line",{x1:"400",y1:"150",x2:"400",y2:"165",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow36)"}),e.jsx("rect",{x:"320",y:"170",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"192",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"fact(3)"}),e.jsx("text",{x:"400",y:"212",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"3 × fact(2)"}),e.jsx("line",{x1:"400",y1:"215",x2:"400",y2:"230",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow36)"}),e.jsx("rect",{x:"320",y:"235",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"257",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"fact(2)"}),e.jsx("text",{x:"400",y:"277",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"2 × fact(1) → 1"}),e.jsx("text",{x:"400",y:"315",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Depth = n = 5 calls → O(n) space"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Recursive factorial creates a chain of n calls, each waiting for the result of the next. This uses O(n) stack space."})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(1),   T(0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (multiplication) and makes one recursive call on n-1."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = T(n-1) + 1 = T(n-2) + 2 = ... = T(0) + n = O(n)"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Combinatorics:"})," ","Factorials are used in permutations and combinations — e.g., the number of ways to arrange n items is n!."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Probability:"})," ","Factorials appear in probability calculations, like the number of ways to shuffle a deck of cards."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," is calculating the number of ways to arrange 5 books on a shelf. He uses 5! = 120 — but his recursive function will make 5 calls, using O(5) stack space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Mathematics:"})," ","Factorials are used in series expansions (Taylor series) and binomial coefficients."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iteration for large n",desc:"Recursive factorial uses O(n) stack space, which can cause stack overflow for large n."},{tip:"Be careful with integer overflow",desc:"Factorial grows very fast; 20! already exceeds 2³², and 21! exceeds 2⁶³."},{tip:"Use BigInteger for large factorials",desc:"In Java, use BigInteger to handle arbitrarily large factorial values."},{tip:"Tail recursion doesn't help for factorial",desc:"Even with tail recursion, factorial is not tail-recursive in the standard form because the multiplication happens after the recursive call."}].map((t,n)=>e.jsxs("div",{className:r(i(n+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",t.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without factorial(0) = 1 or factorial(1) = 1, the recursion never terminates."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the stack space:"}),` Many beginners think factorial is O(1) space because it's "just multiplication." In reality, it uses O(n) stack space.`]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using recursion for large n:"})," For n > 10,000, recursion can cause stack overflow. Use iteration or the formula (though there's no closed form for factorial)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling negative numbers:"})," Factorial is not defined for negative integers. Throw an exception or handle it gracefully."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the recurrence:"})," T(n) = T(n-1) + O(1) solves to O(n), not O(n²).",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once analyzed factorial as O(n²) because she thought each multiplication was O(n). She learned to check the work per call."]})]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iteration for large n"})," — it's simpler and uses O(1) space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use BigInteger"})," for large factorial values to avoid overflow."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Handle edge cases"}),": n = 0, n = 1, negative numbers."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for recursive factorial?","✅ Do you know the time complexity (O(n)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you write both recursive and iterative implementations?","✅ Do you understand the trade-off between recursion and iteration?","✅ Can you identify the base case and recursive case?"].map((t,n)=>e.jsx("div",{className:r(i(n+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:t},n))})]}),e.jsxs("section",{className:r(a,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," How many recursive calls are made for factorial(5)? What is the depth of the recursion? That's n calls and depth = n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you implement factorial as a tail-recursive function with an accumulator? It becomes tail-recursive and can be optimized to O(1) space in languages with TCO."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 5,000 students. A recursive factorial function would use 5,000 stack frames — which could cause a stack overflow. An iterative loop would be safer."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Factorial — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive factorial implementation with recurrence T(n) = T(n-1) + O(1)."}),e.jsx(o,{fileModule:b,title:"RecursiveFactorial.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Factorial Call Tree — Visualizing the Depth"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Shows the recursion tree for factorial, displaying the depth and calls."}),e.jsx(o,{fileModule:y,title:"FactorialCallTree.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Factorial Comparison — Recursive vs Iterative vs BigInteger"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares recursive and iterative implementations of factorial, and handles large values with BigInteger."}),e.jsx(o,{fileModule:f,title:"FactorialComparison.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:r(a,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Factorial — FAQs",questions:v})})]}),e.jsx("div",{className:r(a,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Recursive factorial is the classic introduction to recursion complexity. I emphasize that it's a 
              linear recursion — one call per level. The key is to understand the space complexity: O(n) due 
              to the stack, not O(1). Students often forget that each recursive call consumes memory. 
              Also, factorial grows incredibly fast — 20! already overflows a 64-bit integer. This is a 
              great opportunity to discuss integer overflow and BigInteger. Finally, I highlight that 
              while recursion is elegant, iteration is usually better in practice due to O(1) space. But the recursive pattern is essential for understanding more complex recursive algorithms.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 36 · Complexity of Recursive Factorial · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},_=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Naive Power Function\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 * \r
 * Note: This is the simplest but slowest implementation.\r
 * For large exponents, use fast power (O(log n)).\r
 */\r
public class NaivePower {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int base = 2;\r
        int exp = 10;\r
\r
        callCount = 0;\r
        long result = naivePower(base, exp);\r
\r
        System.out.println("Naive Power");\r
        System.out.println(base + "^" + exp + " = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Show steps for different exponents\r
        System.out.println("\\nSteps for different exponents:");\r
        for (int e : new int[]{1, 2, 4, 8, 16, 32}) {\r
            callCount = 0;\r
            naivePower(base, e);\r
            System.out.println("exp = " + e + " → " + callCount + " calls");\r
        }\r
        System.out.println("Notice: steps = exp + 1 (linear growth).");\r
    }\r
\r
    public static long naivePower(int base, int exp) {\r
        callCount++;\r
\r
        // Base case: any number to power 0 is 1\r
        if (exp == 0) {\r
            return 1;\r
        }\r
\r
        // Recursive case: T(n) = T(n-1) + O(1)\r
        return base * naivePower(base, exp - 1);\r
    }\r
}`,k=`/**\r
 * Fast Power Function (Exponentiation by Squaring)\r
 * Recurrence: T(n) = T(n/2) + O(1), T(0) = O(1)\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) — recursion stack depth = log₂(n)\r
 * \r
 * This is significantly faster than naive power for large exponents.\r
 */\r
public class FastPower {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int base = 2;\r
        int exp = 10;\r
\r
        callCount = 0;\r
        long result = fastPower(base, exp);\r
\r
        System.out.println("Fast Power (Exponentiation by Squaring)");\r
        System.out.println(base + "^" + exp + " = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
\r
        // Show steps for different exponents\r
        System.out.println("\\nSteps for different exponents:");\r
        for (int e : new int[]{1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024}) {\r
            callCount = 0;\r
            fastPower(base, e);\r
            System.out.println("exp = " + e + " → " + callCount + " calls");\r
        }\r
        System.out.println("Notice: steps = floor(log₂(exp)) + 2 (logarithmic growth).");\r
\r
        // Compare with naive power\r
        System.out.println("\\nFor exp = 1,000,000:");\r
        System.out.println("Naive power: ~1,000,000 calls");\r
        System.out.println("Fast power: ~log₂(1,000,000) ≈ 20 calls");\r
        System.out.println("Fast power is ~50,000x faster!");\r
    }\r
\r
    // Recursive fast power (exponentiation by squaring)\r
    public static long fastPower(int base, int exp) {\r
        callCount++;\r
\r
        // Base case: any number to power 0 is 1\r
        if (exp == 0) {\r
            return 1;\r
        }\r
\r
        // If exponent is even: (base^2)^(exp/2)\r
        if (exp % 2 == 0) {\r
            long half = fastPower(base, exp / 2);\r
            return half * half;\r
        }\r
        // If exponent is odd: base * (base^2)^((exp-1)/2)\r
        else {\r
            long half = fastPower(base, exp / 2);\r
            return base * half * half;\r
        }\r
    }\r
\r
    // Iterative fast power (O(log n) time, O(1) space)\r
    public static long fastPowerIterative(int base, int exp) {\r
        long result = 1;\r
        long b = base;\r
        int e = exp;\r
\r
        while (e > 0) {\r
            if ((e & 1) == 1) { // if e is odd\r
                result *= b;\r
            }\r
            b *= b; // square the base\r
            e >>= 1; // divide e by 2\r
        }\r
        return result;\r
    }\r
}`,N=`/**\r
 * Compares different power implementations:\r
 * 1. Naive Power (O(n) time, O(n) space)\r
 * 2. Fast Power (O(log n) time, O(log n) space)\r
 * 3. Iterative Fast Power (O(log n) time, O(1) space)\r
 * 4. Math.pow (built-in, optimized)\r
 */\r
public class PowerComparison {\r
    public static void main(String[] args) {\r
        int base = 2;\r
        int exp = 1000000; // 1 million!\r
\r
        System.out.println("=== Power Comparison ===");\r
        System.out.println("Base = " + base + ", Exponent = " + exp);\r
        System.out.println();\r
\r
        // 1. Naive Power - SKIP for large exp (would be too slow)\r
        System.out.println("1. Naive Power: O(n) time, O(n) space");\r
        System.out.println("   Skipped for exp = " + exp + " (would take ~1,000,000 steps)");\r
\r
        // 2. Fast Power (Recursive)\r
        long start = System.nanoTime();\r
        long result1 = FastPower.fastPower(base, exp);\r
        long end = System.nanoTime();\r
        System.out.println("2. Fast Power (recursive): " + result1);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(log n), Space: O(log n)");\r
\r
        // 3. Fast Power (Iterative)\r
        start = System.nanoTime();\r
        long result2 = FastPower.fastPowerIterative(base, exp);\r
        end = System.nanoTime();\r
        System.out.println("3. Fast Power (iterative): " + result2);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Time: O(log n), Space: O(1)");\r
\r
        // 4. Math.pow (built-in)\r
        start = System.nanoTime();\r
        double result3 = Math.pow(base, exp);\r
        end = System.nanoTime();\r
        System.out.println("4. Math.pow: " + result3);\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Uses highly optimized C code");\r
\r
        // Verify all results are equal (within floating point precision)\r
        System.out.println("\\nAll methods give the same result: " + \r
            (result1 == result2 && (long)result3 == result1));\r
\r
        // Show steps for different methods\r
        System.out.println("\\n=== Steps Comparison ===");\r
        System.out.println("Exponent\\tNaive\\tFast (steps)");\r
        for (int e : new int[]{1, 2, 4, 8, 16, 32, 64}) {\r
            int naiveSteps = e + 1;\r
            int fastSteps = (int)(Math.log(e) / Math.log(2)) + 2;\r
            System.out.println(e + "\\t\\t" + naiveSteps + "\\t" + fastSteps);\r
        }\r
        System.out.println("\\nFast power is exponentially faster for large exponents!");\r
    }\r
}`,O=`/**\r
 * Modular Exponentiation: (base^exp) % mod\r
 * Used in cryptography, RSA, and many other applications.\r
 * \r
 * Fast power with modulo keeps numbers small by applying modulo at each step.\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) — recursion stack\r
 */\r
public class PowerModulo {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int base = 2;\r
        int exp = 1000;\r
        int mod = 1000000007; // A large prime (commonly used in competitive programming)\r
\r
        callCount = 0;\r
        long result = powerMod(base, exp, mod);\r
\r
        System.out.println("=== Modular Exponentiation ===");\r
        System.out.println(base + "^" + exp + " % " + mod + " = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
\r
        // Show how modulo keeps numbers manageable\r
        System.out.println("\\nWithout modulo: 2^1000 = " + FastPower.fastPower(base, exp));\r
        System.out.println("With modulo: " + result);\r
\r
        // Cryptography example\r
        System.out.println("\\n=== Cryptography Example ===");\r
        System.out.println("RSA encryption uses modular exponentiation with very large numbers.");\r
        System.out.println("For example, computing (base^exp) % mod where exp = 65537, mod is a 2048-bit number.");\r
        System.out.println("Fast modular exponentiation makes this feasible in O(log exp) steps.");\r
    }\r
\r
    // Recursive modular exponentiation\r
    public static long powerMod(int base, int exp, int mod) {\r
        callCount++;\r
\r
        if (exp == 0) {\r
            return 1 % mod;\r
        }\r
\r
        if (exp % 2 == 0) {\r
            long half = powerMod(base, exp / 2, mod);\r
            return (half * half) % mod;\r
        } else {\r
            long half = powerMod(base, exp / 2, mod);\r
            return (base * ((half * half) % mod)) % mod;\r
        }\r
    }\r
\r
    // Iterative modular exponentiation (O(log n) time, O(1) space)\r
    public static long powerModIterative(long base, long exp, long mod) {\r
        long result = 1;\r
        long b = base % mod;\r
        long e = exp;\r
\r
        while (e > 0) {\r
            if ((e & 1) == 1) {\r
                result = (result * b) % mod;\r
            }\r
            b = (b * b) % mod;\r
            e >>= 1;\r
        }\r
        return result;\r
    }\r
}`,S=[{question:"What is the recurrence for naive power?",shortAnswer:"T(n) = T(n-1) + O(1), T(0) = O(1)",explanation:"Each call reduces the exponent by 1 and does constant work (multiplication).",hint:"Reducing by 1 each time.",level:"basic",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the time complexity of naive power?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = T(n-1) + O(1) solves to O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the recurrence for fast power?",shortAnswer:"T(n) = T(n/2) + O(1), T(0) = O(1)",explanation:"Each call halves the exponent and does constant work.",hint:"Halving the exponent.",level:"intermediate",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the time complexity of fast power?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The recurrence T(n) = T(n/2) + O(1) solves to O(log n).",hint:"Logarithmic.",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the space complexity of recursive fast power?",shortAnswer:"O(log n) — due to recursion stack depth = log₂(n).",explanation:"The recursion depth is O(log n).",hint:"Depth = log n.",level:"intermediate",codeExample:"// O(log n) space"},{question:"What is the space complexity of iterative fast power?",shortAnswer:"O(1) — constant space.",explanation:"The iterative version uses only a few variables.",hint:"No recursion stack.",level:"intermediate",codeExample:"// O(1) space"},{question:"What is the base case for both naive and fast power?",shortAnswer:"b⁰ = 1 for any b ≠ 0.",explanation:"Any number raised to the power 0 is 1.",hint:"Exponent 0.",level:"basic",codeExample:"// if (exp == 0) return 1;"},{question:"How does fast power handle odd exponents?",shortAnswer:"It multiplies by one extra base: b^e = b × (b²)^((e-1)/2).",explanation:"For odd e, b^e = b × (b²)^(e/2) using integer division.",hint:"Extra multiplication.",level:"advanced",codeExample:"// if (exp % 2 == 1) return base * fastPower(base, exp-1);"},{question:"How does fast power handle even exponents?",shortAnswer:"It squares the base and halves the exponent: b^e = (b²)^(e/2).",explanation:"For even e, b^e = (b²)^(e/2).",hint:"Square and halve.",level:"advanced",codeExample:"// if (exp % 2 == 0) return fastPower(base*base, exp/2);"},{question:"Why is fast power faster than naive power?",shortAnswer:"Because it reduces the exponent by half each step (O(log n)) vs reducing by 1 (O(n)).",explanation:"Fast power uses exponentiation by squaring, which is exponentially faster.",hint:"Halving vs decrementing.",level:"intermediate",codeExample:"// O(log n) vs O(n)"},{question:"How many multiplications does fast power need for b^1000000?",shortAnswer:"About 20 multiplications (log₂(1,000,000) ≈ 20).",explanation:"Fast power reduces the exponent by half each step.",hint:"~20 steps.",level:"intermediate",codeExample:"// 20 multiplications"},{question:"How many multiplications does naive power need for b^1000000?",shortAnswer:"1,000,000 multiplications.",explanation:"Naive power multiplies the base exp times.",hint:"1,000,000.",level:"basic",codeExample:"// 1,000,000 multiplications"},{question:"What is modular exponentiation?",shortAnswer:"Computing (b^e) % m using fast power with modulo at each step.",explanation:"Used in cryptography to keep numbers manageable while computing large powers.",hint:"Modulo at each step.",level:"advanced",codeExample:"// (b^e) % m"},{question:"What is the time complexity of modular exponentiation?",shortAnswer:"O(log n) — same as fast power.",explanation:"It's fast power with modulo operations at each step.",hint:"O(log n).",level:"advanced",codeExample:"// O(log n)"},{question:"Why is modular exponentiation used in cryptography?",shortAnswer:"Because it computes (b^e) % m efficiently without overflow or huge numbers.",explanation:"RSA and Diffie-Hellman rely on modular exponentiation.",hint:"Cryptography.",level:"advanced",codeExample:"// RSA uses modular exponentiation"},{question:"What is the recurrence for fast power in terms of steps?",shortAnswer:"T(e) = T(e/2) + O(1), T(0) = O(1) → O(log e).",explanation:"The number of steps is the number of bits in the exponent.",hint:"Bits in exponent.",level:"advanced",codeExample:"// O(log e)"},{question:"What is the recurrence for naive power in terms of steps?",shortAnswer:"T(e) = T(e-1) + O(1), T(0) = O(1) → O(e).",explanation:"The number of steps is equal to the exponent.",hint:"Exponent steps.",level:"basic",codeExample:"// O(e)"},{question:"Can fast power be implemented iteratively?",shortAnswer:"Yes, with O(log n) time and O(1) space.",explanation:"Iterative fast power uses a while loop instead of recursion.",hint:"Iterative version.",level:"intermediate",codeExample:"// while (exp > 0) { ... }"},{question:"What is the space complexity of recursive fast power in Java?",shortAnswer:"O(log n) — because Java doesn't optimize recursion.",explanation:"Even with tail recursion, Java doesn't use TCO.",hint:"O(log n) in Java.",level:"advanced",codeExample:"// O(log n) space"},{question:"What is the advantage of iterative fast power over recursive?",shortAnswer:"O(1) space vs O(log n) space.",explanation:"Iterative version avoids the recursion stack.",hint:"Less space.",level:"intermediate",codeExample:"// O(1) space"},{question:"What happens when the exponent is negative in power?",shortAnswer:"b⁻ⁿ = 1/bⁿ for b ≠ 0. Handle separately or throw an exception.",explanation:"Negative exponents result in fractions.",hint:"Fractional.",level:"advanced",codeExample:"// if (exp < 0) return 1.0 / power(b, -exp);"},{question:"What is the difference between Math.pow and fast power?",shortAnswer:"Math.pow is implemented in C and handles floating-point numbers; fast power is for integers.",explanation:"Math.pow is optimized for double precision; fast power is for integer exponentiation.",hint:"Floating vs integer.",level:"intermediate",codeExample:"// Math.pow for double, fast power for int/long"},{question:"Can fast power overflow for large bases/exponents?",shortAnswer:"Yes, the result can exceed long.MAX_VALUE. Use BigInteger or modular exponentiation.",explanation:"Even small bases can overflow for large exponents (e.g., 2^63).",hint:"Overflow.",level:"advanced",codeExample:"// Use BigInteger for large results"},{question:"What is the time complexity of modular exponentiation with BigInteger?",shortAnswer:"O(log n) multiplications, but each multiplication is O(k log k) where k is the number of digits.",explanation:"BigInteger operations are not constant time for large numbers.",hint:"BigInteger overhead.",level:"advanced",codeExample:"// O(log n) multiplications"},{question:"What is the binary representation of exponent used in fast power?",shortAnswer:"Fast power processes the bits of the exponent from LSB to MSB.",explanation:"The iterative version checks each bit of the exponent.",hint:"Bits of exponent.",level:"advanced",codeExample:"// while (exp > 0) { if (exp & 1) ... }"},{question:"What is the value of 2^10 using fast power?",shortAnswer:"1024.",explanation:"2^10 = 1024, and fast power computes it in about 4 steps.",hint:"1024.",level:"basic",codeExample:"// 2^10 = 1024"},{question:"What is the value of 2^20 using fast power?",shortAnswer:"1,048,576.",explanation:"2^20 = 1,048,576.",hint:"1,048,576.",level:"basic",codeExample:"// 2^20 = 1,048,576"},{question:"How does fast power relate to binary search?",shortAnswer:"Both have the same recurrence: T(n) = T(n/2) + O(1) → O(log n).",explanation:"Fast power reduces the exponent by half each step, just like binary search halves the search space.",hint:"Same recurrence.",level:"intermediate",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the recurrence for fast power with modulo?",shortAnswer:"T(n) = T(n/2) + O(1) — same as fast power.",explanation:"Modulo operations are O(1) and added at each step.",hint:"Same recurrence.",level:"advanced",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the maximum exponent that fast power can handle for 64-bit integers?",shortAnswer:"Exponents up to 2^63-1 (about 9.22e18) in the exponent, but results may overflow.",explanation:"The exponent is a long (64-bit), but the result may overflow.",hint:"Exponent limit.",level:"advanced",codeExample:"// exponent up to 9.22e18"},{question:"What is the recurrence for the number of multiplications in fast power?",shortAnswer:"M(e) = M(e/2) + 1, M(0) = 0 → O(log e).",explanation:"Each recursive call does at most 2 multiplications.",hint:"Logarithmic.",level:"advanced",codeExample:"// O(log e)"}],T=()=>{const[s,l]=c.useState("overview"),a="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=t=>`animate-[fadeSlideUp_0.5s_ease-out_${t*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(a,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 37"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Power Function"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Comparing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"naive O(n)"})," and",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:" fast O(log n)"})," power functions — understanding how exponentiation by squaring dramatically improves performance."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(t=>e.jsxs("button",{onClick:()=>l(t),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===t?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[t==="overview"&&"📖 Overview",t==="code"&&"☕ Code Examples",t==="faq"&&"❓ FAQ"]},t))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is the Recursive Power Function?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"power function"})," computes ",e.jsxs("strong",{children:["b",e.jsx("sup",{children:"e"})]})," (base raised to exponent). There are two common recursive implementations:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Naive Power:"})," Multiply the base e times: ",e.jsx("strong",{children:"b × b × ... × b"}),". Recurrence: T(n) = T(n-1) + O(1) → ",e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400",children:"O(n)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Fast Power (Exponentiation by Squaring):"})," Reduce the exponent by half each step. Recurrence: T(n) = T(n/2) + O(1) → ",e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"O(log n)"}),"."]})]}),e.jsxs("p",{children:["The fast power algorithm is ",e.jsx("strong",{children:"exponentially faster"})," for large exponents, making it essential in cryptography, modular arithmetic, and scientific computing."]}),e.jsx("p",{children:"Think of it like calculating compound interest: instead of multiplying n times, you double your money and halve the number of steps — that's the power of squaring!"})]})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How the Power Functions Work"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{title:"Naive Power (O(n))",desc:"Multiply the base by itself n times using linear recursion.",example:"pow(b, e) = b × pow(b, e-1), pow(b, 0) = 1",icon:"🔄"},{title:"Fast Power (O(log n))",desc:"Square the base and halve the exponent using divide-and-conquer.",example:"pow(b, e) = pow(b², e/2) if e even, else b × pow(b², (e-1)/2)",icon:"⚡"}].map((t,n)=>e.jsxs("div",{className:r(i(n),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:t.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc}),e.jsx("p",{className:"text-sm font-mono text-gray-500 dark:text-gray-500 mt-1",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{algorithm:"Naive Power",time:"O(n) — linear",space:"O(n) — recursion stack depth = n",example:"b¹⁰⁰⁰⁰⁰ → 100,000 steps"},{algorithm:"Fast Power",time:"O(log n) — logarithmic",space:"O(log n) — recursion stack depth = log₂(n)",example:"b¹⁰⁰⁰⁰⁰ → ~17 steps"}].map((t,n)=>e.jsxs("div",{className:r(i(n+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:t.algorithm}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:t.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:t.space})]}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Fast vs Naive"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Power function comparison",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow37",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Computing b^8 using different approaches"}),e.jsx("text",{x:"180",y:"50",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Naive: 8 steps"}),[0,1,2,3,4,5,6,7].map(t=>e.jsx("rect",{x:60+t*35,y:"65",width:"30",height:"20",rx:"3",fill:"#f472b6",opacity:.8-t*.05},t)),e.jsx("text",{x:"180",y:"105",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"b × b × b × b × b × b × b × b"}),e.jsx("text",{x:"580",y:"50",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Fast: 3 steps"}),e.jsx("rect",{x:"530",y:"65",width:"100",height:"20",rx:"3",fill:"#34d399",opacity:"0.9"}),e.jsx("text",{x:"580",y:"80",textAnchor:"middle",fontSize:"9",fill:"white",children:"b² = b×b"}),e.jsx("line",{x1:"580",y1:"85",x2:"580",y2:"100",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"530",y:"105",width:"100",height:"20",rx:"3",fill:"#34d399",opacity:"0.8"}),e.jsx("text",{x:"580",y:"120",textAnchor:"middle",fontSize:"9",fill:"white",children:"b⁴ = b²×b²"}),e.jsx("line",{x1:"580",y1:"125",x2:"580",y2:"140",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"530",y:"145",width:"100",height:"20",rx:"3",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"580",y:"160",textAnchor:"middle",fontSize:"9",fill:"white",children:"b⁸ = b⁴×b⁴"}),e.jsx("text",{x:"400",y:"205",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Fast power uses exponentiation by squaring: O(log n) vs O(n)"}),e.jsx("text",{x:"400",y:"235",textAnchor:"middle",fontSize:"11",fill:"#34d399",className:"dark:fill-emerald-400",children:"✓ For b^1000000: Naive = 1,000,000 steps, Fast = 20 steps!"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Fast power reduces the exponent by half each step, leading to logarithmic complexity. For large exponents, the difference is enormous."})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-semibold text-red-600 dark:text-red-400",children:"Naive Power"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(1),   T(0) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(n)"})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Fast Power"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n/2) + O(1),   T(0) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(log n)"})]})]})]}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:"The fast power recurrence is identical to binary search — that's why it's so efficient!"})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Cryptography:"})," ","RSA encryption uses modular exponentiation with very large exponents (e.g., 2⁶⁵⁵³⁷). Fast power (modular exponentiation) makes this feasible."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Scientific Computing:"})," ","Computing very large powers in physics simulations — fast power is essential."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Compound Interest:"})," ","Calculating compound interest over many years: A = P(1+r)^n. Fast power computes this efficiently."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," needs to calculate 2¹⁰⁰ for a math competition. Using fast power, he does it in ~7 multiplications instead of 100!"]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always use fast power for large exponents",desc:"Naive power is O(n) and becomes impractical for n > 10,000."},{tip:"Use modular exponentiation for cryptography",desc:"Compute (b^e) % m using fast power with modulo at each step."},{tip:"Iterative fast power avoids stack space",desc:"The iterative version is O(log n) time and O(1) space."},{tip:"Be careful with exponent 0",desc:"b⁰ = 1 for any b ≠ 0. Handle this as a base case."}].map((t,n)=>e.jsxs("div",{className:r(i(n+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",t.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using naive power for large exponents:"})," For e = 1,000,000, naive power takes 1,000,000 multiplications. Fast power takes only 20. Don't make this mistake!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case for exponent 0:"})," Any base to the power 0 is 1. This is essential for termination."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling negative exponents:"})," For negative exponents, b⁻ⁿ = 1/bⁿ. Handle this separately or throw an exception."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Integer overflow in multiplication:"})," Power results can be enormous. Use long or BigInteger for large bases/exponents."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing fast power with naive power:"})," Both are recursive, but fast power reduces the exponent by half, not by 1.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once wrote a power function that reduced exponent by 1, not by half, and got O(n) instead of O(log n). She learned to check the reduction factor."]})]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Always use fast power"})," for exponentiation — it's O(log n) and easy to implement."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use modular exponentiation"})," for cryptographic applications to avoid huge numbers."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iteration for fast power"})," to avoid recursion stack (O(1) space)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for naive power (O(n))?","✅ Can you write the recurrence for fast power (O(log n))?","✅ Do you know why fast power is O(log n)?","✅ Can you implement both recursive and iterative fast power?","✅ Do you know the space complexity of both implementations?","✅ Can you handle edge cases (exponent 0, negative exponents)?"].map((t,n)=>e.jsx("div",{className:r(i(n+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:t},n))})]}),e.jsxs("section",{className:r(a,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For b^16, how many multiplications does naive power need? 16. How many does fast power need? 4 (b², b⁴, b⁸, b¹⁶). That's the power of squaring!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the exponent is odd (e.g., 15)? Fast power handles it by multiplying one extra b: b¹⁵ = b × (b²)⁷."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a computer science lab with 2¹⁰⁰⁰⁰⁰ possible states. Using fast power, a student can compute this in ~17 steps instead of 100,000 steps. That's the magic of logarithmic algorithms!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Naive Power — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Simple recursive power with recurrence T(n) = T(n-1) + O(1) → O(n)."}),e.jsx(o,{fileModule:j,title:"NaivePower.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Fast Power — O(log n) Time, O(log n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Fast power using exponentiation by squaring. Recurrence T(n) = T(n/2) + O(1) → O(log n)."}),e.jsx(o,{fileModule:k,title:"FastPower.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Power Comparison — Naive vs Fast vs Math.pow"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the runtime and steps of naive power vs fast power vs built-in Math.pow."}),e.jsx(o,{fileModule:N,title:"PowerComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Modular Exponentiation — (b^e) % m"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Fast power with modulo operations — essential for cryptography and large computations."}),e.jsx(o,{fileModule:O,title:"PowerModulo.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:r(a,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Power Function — FAQs",questions:S})})]}),e.jsx("div",{className:r(a,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`The power function is a classic example of how a simple change in approach can dramatically improve 
              performance. Naive power is O(n) — it's straightforward but slow. Fast power (exponentiation by squaring) 
              is O(log n) — it's one of the most important algorithmic optimizations. I emphasize that this is the 
              same principle as binary search: reduce the problem size by half each step. The recurrence 
              T(n) = T(n/2) + O(1) appears everywhere in computer science. Also, highlight that fast power is 
              the foundation of modular exponentiation, which is used in RSA, Diffie-Hellman, and many cryptographic 
              protocols. This isn't just a theoretical exercise — it's a real-world algorithm used billions of times 
              every day.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 37 · Complexity of Recursive Power Function · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},H=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Recursive Euclidean Algorithm for GCD\r
 * Recurrence: T(a,b) = T(b, a % b) + O(1), T(a, 0) = O(1)\r
 * Time Complexity: O(log min(a,b))\r
 * Space Complexity: O(log min(a,b)) — recursion stack depth\r
 */\r
public class EuclideanRecursive {\r
    private static int stepCount = 0;\r
\r
    public static void main(String[] args) {\r
        int a = 1071;\r
        int b = 462;\r
\r
        stepCount = 0;\r
        int gcd = gcd(a, b);\r
\r
        System.out.println("Recursive Euclidean Algorithm");\r
        System.out.println("gcd(" + a + ", " + b + ") = " + gcd);\r
        System.out.println("Number of steps: " + stepCount);\r
        System.out.println("Time: O(log min(a,b)), Space: O(log min(a,b))");\r
\r
        // Test with Fibonacci numbers (worst case)\r
        System.out.println("\\nWorst-case: Fibonacci numbers");\r
        int fib1 = 13, fib2 = 21;\r
        stepCount = 0;\r
        int gcdFib = gcd(fib1, fib2);\r
        System.out.println("gcd(" + fib1 + ", " + fib2 + ") = " + gcdFib);\r
        System.out.println("Steps: " + stepCount + " (expected " + fib1 + " steps? Actually ~log_phi(n))");\r
        System.out.println("For consecutive Fibonacci numbers, steps = index of the smaller Fibonacci number.");\r
\r
        // Show steps for various inputs\r
        System.out.println("\\nStep counts for different pairs:");\r
        int[][] pairs = {{100, 50}, {100, 99}, {1000, 999}, {100000, 99999}, {1000000, 999999}};\r
        for (int[] pair : pairs) {\r
            stepCount = 0;\r
            gcd(pair[0], pair[1]);\r
            System.out.println("gcd(" + pair[0] + ", " + pair[1] + ") → " + stepCount + " steps");\r
        }\r
    }\r
\r
    public static int gcd(int a, int b) {\r
        stepCount++;\r
\r
        // Base case: gcd(a, 0) = a\r
        if (b == 0) {\r
            return a;\r
        }\r
\r
        // Recursive case: gcd(a, b) = gcd(b, a % b)\r
        return gcd(b, a % b);\r
    }\r
}`,C=`/**\r
 * Iterative Euclidean Algorithm for GCD\r
 * Time Complexity: O(log min(a,b))\r
 * Space Complexity: O(1) — constant extra space\r
 */\r
public class EuclideanIterative {\r
    private static int stepCount = 0;\r
\r
    public static void main(String[] args) {\r
        int a = 1071;\r
        int b = 462;\r
\r
        stepCount = 0;\r
        int gcd = gcd(a, b);\r
\r
        System.out.println("Iterative Euclidean Algorithm");\r
        System.out.println("gcd(" + a + ", " + b + ") = " + gcd);\r
        System.out.println("Number of steps: " + stepCount);\r
        System.out.println("Time: O(log min(a,b)), Space: O(1)");\r
\r
        // Compare with recursive version\r
        System.out.println("\\nComparing recursive vs iterative:");\r
        long start, end;\r
\r
        start = System.nanoTime();\r
        EuclideanRecursive.gcd(a, b);\r
        end = System.nanoTime();\r
        System.out.println("Recursive time: " + (end - start) + " ns");\r
\r
        start = System.nanoTime();\r
        gcd(a, b);\r
        end = System.nanoTime();\r
        System.out.println("Iterative time: " + (end - start) + " ns");\r
\r
        System.out.println("\\nBoth give the same result, but iterative uses O(1) space.");\r
        System.out.println("Iterative is preferred in practice due to no recursion overhead.");\r
    }\r
\r
    public static int gcd(int a, int b) {\r
        while (b != 0) {\r
            stepCount++;\r
            int temp = b;\r
            b = a % b;\r
            a = temp;\r
        }\r
        stepCount++; // for final check (b == 0)\r
        return a;\r
    }\r
}`,E=`/**\r
 * Analyzes the Euclidean algorithm's performance.\r
 * Shows step counts, worst-case (Fibonacci), and proves O(log n).\r
 */\r
public class EuclideanAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Euclidean Algorithm Analysis ===\\n");\r
\r
        // 1. Random pairs\r
        System.out.println("1. Random pairs:");\r
        int[][] randomPairs = {\r
            {100, 50}, {100, 99}, {1000, 999}, {10000, 9999}, {100000, 99999}\r
        };\r
        for (int[] pair : randomPairs) {\r
            int steps = gcdSteps(pair[0], pair[1]);\r
            System.out.printf("gcd(%d, %d) → %d steps\\n", pair[0], pair[1], steps);\r
        }\r
\r
        // 2. Worst-case: Fibonacci numbers\r
        System.out.println("\\n2. Worst-case: Consecutive Fibonacci numbers:");\r
        int[] fib = {1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765};\r
        for (int i = 2; i < fib.length - 1; i++) {\r
            int steps = gcdSteps(fib[i], fib[i+1]);\r
            System.out.printf("gcd(%d, %d) → %d steps (F_%d and F_%d)\\n", \r
                fib[i], fib[i+1], steps, i, i+1);\r
        }\r
\r
        // 3. Prove logarithmic property\r
        System.out.println("\\n3. Logarithmic property:");\r
        System.out.println("For numbers up to 10^n, steps ≤ 5n (approximately).");\r
        for (int power = 1; power <= 6; power++) {\r
            int n = (int)Math.pow(10, power);\r
            int steps = gcdSteps(n, n - 1);\r
            System.out.printf("n = 10^%d (%d) → %d steps\\n", power, n, steps);\r
        }\r
\r
        // 4. Show steps for consecutive numbers (worst-case for their size)\r
        System.out.println("\\n4. Consecutive numbers (n, n-1):");\r
        for (int n : new int[]{10, 100, 1000, 10000, 100000, 1000000}) {\r
            int steps = gcdSteps(n, n - 1);\r
            System.out.printf("gcd(%d, %d) → %d steps\\n", n, n-1, steps);\r
        }\r
        System.out.println("Notice: steps grow slowly (logarithmically).");\r
    }\r
\r
    public static int gcdSteps(int a, int b) {\r
        int steps = 0;\r
        while (b != 0) {\r
            steps++;\r
            int temp = b;\r
            b = a % b;\r
            a = temp;\r
        }\r
        return steps;\r
    }\r
}`,q=[{question:"What is the recurrence for the Euclidean algorithm?",shortAnswer:"T(a,b) = T(b, a % b) + O(1), T(a, 0) = O(1)",explanation:"Each step reduces the pair (a,b) to (b, a%b) with constant work.",hint:"Modulo operation reduces the numbers.",level:"basic",codeExample:"// T(a,b) = T(b, a%b) + 1"},{question:"What is the time complexity of the Euclidean algorithm?",shortAnswer:"O(log min(a,b)) — logarithmic time.",explanation:"The numbers decrease exponentially, so the number of steps is O(log min(a,b)).",hint:"Exponential decrease.",level:"intermediate",codeExample:"// O(log min(a,b))"},{question:"What is the worst-case input for the Euclidean algorithm?",shortAnswer:"Consecutive Fibonacci numbers (Fₖ, Fₖ₊₁).",explanation:"Fibonacci numbers produce the maximum number of steps for a given size.",hint:"Fibonacci numbers.",level:"advanced",codeExample:"// gcd(Fₖ, Fₖ₊₁)"},{question:"How many steps does the Euclidean algorithm take for consecutive Fibonacci numbers?",shortAnswer:"k steps for Fₖ and Fₖ₊₁.",explanation:"gcd(Fₖ, Fₖ₊₁) = 1 and takes k steps.",hint:"k steps.",level:"advanced",codeExample:"// gcd(Fₖ, Fₖ₊₁) takes k steps"},{question:"What is the space complexity of the recursive Euclidean algorithm?",shortAnswer:"O(log min(a,b)) — due to recursion stack depth.",explanation:"The recursion depth is O(log min(a,b)).",hint:"Depth = log n.",level:"intermediate",codeExample:"// O(log min(a,b)) space"},{question:"What is the space complexity of the iterative Euclidean algorithm?",shortAnswer:"O(1) — constant space.",explanation:"Iterative version uses only a few variables.",hint:"No recursion stack.",level:"basic",codeExample:"// O(1) space"},{question:"What is the base case for the Euclidean algorithm?",shortAnswer:"gcd(a, 0) = a.",explanation:"When one number becomes 0, the other is the GCD.",hint:"b == 0 → return a.",level:"basic",codeExample:"// if (b == 0) return a;"},{question:"Why is the Euclidean algorithm efficient?",shortAnswer:"Because the numbers decrease exponentially with each modulo operation.",explanation:"Each step reduces the pair to (b, a % b) which is much smaller.",hint:"Exponential decrease.",level:"intermediate",codeExample:"// numbers shrink rapidly"},{question:"Can the Euclidean algorithm be used for negative numbers?",shortAnswer:"Yes, by taking absolute values first.",explanation:"gcd(-a, b) = gcd(a, b) for positive a,b.",hint:"Use Math.abs.",level:"intermediate",codeExample:"// gcd(Math.abs(a), Math.abs(b))"},{question:"What is the extended Euclidean algorithm?",shortAnswer:"It computes gcd and also finds coefficients x,y such that ax + by = gcd(a,b).",explanation:"Used for modular inverses in cryptography.",hint:"Also finds x and y.",level:"advanced",codeExample:"// extendedEuclid(a, b)"},{question:"What is the time complexity of the extended Euclidean algorithm?",shortAnswer:"O(log min(a,b)) — same as the Euclidean algorithm.",explanation:"It adds constant work at each step, so the time complexity is unchanged.",hint:"Same as GCD.",level:"advanced",codeExample:"// O(log min(a,b))"},{question:"What is the recurrence for the Euclidean algorithm in terms of steps?",shortAnswer:"T(n) = T(n mod m) + O(1) where n ≥ m.",explanation:"The number of steps is determined by how quickly the numbers decrease.",hint:"Modulo reduction.",level:"advanced",codeExample:"// T(a,b) = T(b, a%b) + 1"},{question:"Why is the Euclidean algorithm important in number theory?",shortAnswer:"Because it's the foundation for many number-theoretic algorithms, including modular inverses.",explanation:"It's used in RSA, cryptography, and solving Diophantine equations.",hint:"Foundation of many algorithms.",level:"advanced",codeExample:"// number theory"},{question:"What is the GCD of 48 and 18?",shortAnswer:"6.",explanation:"48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0 → gcd = 6.",hint:"6.",level:"basic",codeExample:"// gcd(48,18) = 6"},{question:"What is the GCD of 100 and 25?",shortAnswer:"25.",explanation:"100 % 25 = 0 → gcd = 25.",hint:"25.",level:"basic",codeExample:"// gcd(100,25) = 25"},{question:"What is the GCD of 17 and 13?",shortAnswer:"1.",explanation:"17 and 13 are coprime, so gcd = 1.",hint:"1.",level:"basic",codeExample:"// gcd(17,13) = 1"},{question:"How many steps for gcd(100, 1)?",shortAnswer:"1 step.",explanation:"100 % 1 = 0 immediately, so 1 step.",hint:"1 step.",level:"basic",codeExample:"// 1 step"},{question:"How many steps for gcd(100, 99)?",shortAnswer:"About 11 steps.",explanation:"100 and 99 are consecutive numbers, which take O(log n) steps.",hint:"~11 steps.",level:"intermediate",codeExample:"// ~log(100) steps"},{question:"What is the maximum number of steps for numbers ≤ 10^9?",shortAnswer:"About 45 steps (Fibonacci bound).",explanation:"The number of steps is at most log_phi(10^9) ≈ 45.",hint:"~45 steps.",level:"advanced",codeExample:"// ~45 steps"},{question:"What is the recurrence for the Euclidean algorithm if a < b?",shortAnswer:"T(a,b) = T(b,a) — the algorithm swaps them.",explanation:"If a < b, the first step computes a % b = a, so it's effectively swapped.",hint:"Swap.",level:"intermediate",codeExample:"// if (a < b) swap"},{question:"What is the time complexity of gcd in Java's BigInteger?",shortAnswer:"O(log n) — uses the Euclidean algorithm.",explanation:"BigInteger.gcd() implements the Euclidean algorithm.",hint:"O(log n).",level:"intermediate",codeExample:"// BigInteger.gcd()"},{question:"Is the Euclidean algorithm faster than prime factorization for GCD?",shortAnswer:"Yes, prime factorization is O(√n) or worse; Euclidean is O(log n).",explanation:"Euclidean algorithm is much faster than factoring.",hint:"Much faster.",level:"intermediate",codeExample:"// Euclidean vs factorization"},{question:"Can the Euclidean algorithm be parallelized?",shortAnswer:"Not easily, because each step depends on the previous result.",explanation:"The algorithm is inherently sequential.",hint:"Sequential.",level:"advanced",codeExample:"// not parallelizable"},{question:"What is the recurrence for the number of steps in the worst case?",shortAnswer:"S(n) = S(n-1) + 1, where n is the Fibonacci index.",explanation:"The worst-case steps grow linearly with the Fibonacci index.",hint:"Fibonacci index.",level:"advanced",codeExample:"// S(F_k) = k"},{question:"What is the relationship between the Euclidean algorithm and the Fibonacci numbers?",shortAnswer:"Fibonacci numbers produce the worst-case number of steps.",explanation:"gcd(Fₖ, Fₖ₊₁) takes k steps.",hint:"Worst-case.",level:"advanced",codeExample:"// Fibonacci worst-case"},{question:"Why does the Euclidean algorithm use modulo instead of subtraction?",shortAnswer:"Modulo reduces the numbers much faster, giving O(log n) instead of O(n).",explanation:"Subtraction would take O(n) steps; modulo takes O(log n).",hint:"Faster.",level:"intermediate",codeExample:"// modulo is faster"},{question:"What is the time complexity of the Euclidean algorithm with subtraction?",shortAnswer:"O(n) — linear time.",explanation:"Subtraction reduces the numbers by the smaller value each time.",hint:"O(n).",level:"intermediate",codeExample:"// O(n) for subtraction"},{question:"Can the Euclidean algorithm be used for polynomials?",shortAnswer:"Yes, the Euclidean algorithm works for polynomials as well.",explanation:"It generalizes to Euclidean domains like polynomials.",hint:"Polynomials.",level:"advanced",codeExample:"// polynomial gcd"},{question:"What is the time complexity of the Euclidean algorithm for polynomials?",shortAnswer:"O(log n) in the degree, similar to the integer case.",explanation:"The number of steps is O(log d) where d is the degree.",hint:"O(log d).",level:"advanced",codeExample:"// O(log degree)"},{question:"What is the space complexity of the iterative Euclidean algorithm with BigInteger?",shortAnswer:"O(log n) for the BigInteger objects, but O(1) auxiliary space.",explanation:"BigInteger objects themselves store the numbers; auxiliary space is constant.",hint:"O(1) auxiliary.",level:"advanced",codeExample:"// O(1) auxiliary"},{question:"What is the recurrence for the Euclidean algorithm in the average case?",shortAnswer:"O(log n) — the same as worst-case.",explanation:"The average number of steps is also logarithmic.",hint:"Average is also O(log n).",level:"advanced",codeExample:"// Θ(log n) average"}],F=()=>{const[s,l]=c.useState("overview"),a="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=t=>`animate-[fadeSlideUp_0.5s_ease-out_${t*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(a,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 38"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive GCD (Euclidean Algorithm)"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(log min(a,b))"})," ","complexity of the Euclidean algorithm — a classic example of logarithmic time with a fascinating mathematical proof."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(t=>e.jsxs("button",{onClick:()=>l(t),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===t?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[t==="overview"&&"📖 Overview",t==="code"&&"☕ Code Examples",t==="faq"&&"❓ FAQ"]},t))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is the Euclidean Algorithm?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"Euclidean algorithm"})," is one of the oldest known algorithms, dating back to ancient Greece (circa 300 BC). It computes the ",e.jsx("strong",{children:"Greatest Common Divisor (GCD)"}),"of two integers by repeatedly applying the ",e.jsx("strong",{children:"modulo operation"}),":"]}),e.jsx("p",{className:"font-mono text-center text-lg my-2",children:"gcd(a, b) = gcd(b, a % b),   with gcd(a, 0) = a"}),e.jsxs("p",{children:["The algorithm is remarkably efficient: the number of steps is ",e.jsx("strong",{children:"O(log min(a,b))"}),", making it one of the earliest examples of a logarithmic algorithm. This efficiency is due to the fact that the numbers ",e.jsx("strong",{children:"decrease exponentially"})," with each step."]}),e.jsx("p",{children:"Think of it like a game: you keep subtracting the smaller number from the larger one until they are equal. But the modulo operation does this in one step, making it much faster. For example, gcd(1071, 462) takes only 4 steps, even though the numbers are large."})]})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How the Euclidean Algorithm Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If b = 0, then gcd(a, 0) = a. This stops the recursion.",icon:"🎯"},{step:"2. Modulo Operation",desc:"Compute r = a % b (the remainder when a is divided by b).",icon:"🔢"},{step:"3. Recursive Call",desc:"Call gcd(b, r) — the numbers shrink rapidly.",icon:"🔄"},{step:"4. Return",desc:"The result bubbles up from the base case.",icon:"✅"}].map((t,n)=>e.jsxs("div",{className:r(i(n),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:t.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:t.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{case:"Time Complexity",desc:"The number of steps is O(log min(a,b)) in the worst case (using Fibonacci numbers).",example:"T(n) = T(a % b) + O(1) → O(log n)"},{case:"Space Complexity",desc:"Recursive version uses O(log min(a,b)) stack space; iterative uses O(1).",example:"Recursive: O(log n), Iterative: O(1)"}].map((t,n)=>e.jsxs("div",{className:r(i(n+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:t.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:t.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Euclidean Steps"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Euclidean algorithm steps",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow38",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Computing gcd(1071, 462) — only 4 steps!"}),e.jsx("rect",{x:"50",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"130",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"gcd(1071, 462)"}),e.jsx("line",{x1:"130",y1:"70",x2:"130",y2:"85",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow38)"}),e.jsx("rect",{x:"50",y:"90",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"130",y:"112",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"gcd(462, 147)"}),e.jsx("line",{x1:"130",y1:"120",x2:"130",y2:"135",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow38)"}),e.jsx("rect",{x:"50",y:"140",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"130",y:"162",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"gcd(147, 21)"}),e.jsx("line",{x1:"130",y1:"170",x2:"130",y2:"185",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow38)"}),e.jsx("rect",{x:"50",y:"190",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"130",y:"212",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"gcd(21, 0) → 21"}),e.jsx("text",{x:"400",y:"110",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"1071 % 462 = 147"}),e.jsx("text",{x:"400",y:"160",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"462 % 147 = 21"}),e.jsx("text",{x:"400",y:"210",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"147 % 21 = 0 → base case"}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Only 4 steps for numbers in the thousands! O(log min(a,b))."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"The Euclidean algorithm reduces the numbers exponentially, leading to O(log n) steps. In this example, 1071 and 462 (both ~10³) take only 4 steps."})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(a, b) = T(b, a % b) + O(1),   T(a, 0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (modulo operation) and reduces the numbers."}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Worst-case occurs with consecutive Fibonacci numbers: Fₖ and Fₖ₊₁. The number of steps is ",e.jsx("strong",{children:"O(log min(a,b))"}),"."]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log min(a,b))"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log min(a,b))"})," (recursive),",e.jsx("span",{className:"font-mono",children:" O(1)"})," (iterative)"]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Fractions Simplification:"})," ","Simplifying fractions uses gcd: 24/36 = (24÷12)/(36÷12) = 2/3. The Euclidean algorithm finds 12 quickly."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Cryptography:"})," ","RSA key generation requires finding coprime numbers using gcd."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," are sharing 24 apples and 36 oranges. To divide them equally among friends, they need the largest number of friends that can share both equally — that's gcd(24, 36) = 12 friends."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Music Theory:"})," ","Finding the greatest common divisor of two frequencies to determine consonance in music."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iterative version for large numbers",desc:"Iterative uses O(1) space vs O(log n) for recursive."},{tip:"Worst-case is Fibonacci numbers",desc:"Consecutive Fibonacci numbers maximize the number of steps."},{tip:"Use for modular inverse in cryptography",desc:"Extended Euclidean algorithm computes modular inverses."},{tip:"Always handle negative numbers",desc:"Take absolute values or use Math.abs(a) and Math.abs(b)."}].map((t,n)=>e.jsxs("div",{className:r(i(n+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",t.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," gcd(a, 0) = a is essential. Without it, the recursion never terminates (division by zero)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming gcd is always O(log n) without understanding the worst case:"})," The worst-case is Fibonacci numbers, but even then it's O(log n). It's always logarithmic."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling negative numbers:"})," gcd is defined for positive integers. Use absolute values."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing modulo with remainder:"})," In Java, % gives remainder, which can be negative for negative numbers. Use Math.abs(a) and Math.abs(b) first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misapplying the recurrence:"})," T(a,b) = T(b, a % b) + O(1). The first argument becomes b, not a. Don't swap incorrectly.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once wrote gcd(a, b) = gcd(a % b, b), which is wrong. She learned to always put b first."]})]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use absolute values"})," for inputs to handle negative numbers correctly."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative version"})," for O(1) space in production code."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Understand the worst-case"})," — Fibonacci numbers — to know the upper bound."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for the Euclidean algorithm?","✅ Do you know the time complexity (O(log min(a,b))) and why?","✅ Do you know the space complexity of recursive vs iterative?","✅ Can you implement both recursive and iterative GCD?","✅ Do you understand the worst-case (Fibonacci numbers)?","✅ Can you handle negative numbers correctly?"].map((t,n)=>e.jsx("div",{className:r(i(n+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:t},n))})]}),e.jsxs("section",{className:r(a,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For gcd(13, 8) — consecutive Fibonacci numbers — how many steps? 5 steps. This is the worst case. For numbers of size 10⁶, the max steps is about 30."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use subtraction instead of modulo? The complexity becomes O(n) instead of O(log n). That's why modulo is essential!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 1071 students and 462 classrooms. The Euclidean algorithm finds that they can be evenly divided into 21 groups — that's 21 students per classroom. And it only took 4 steps!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive GCD — O(log min(a,b)) Time, O(log min(a,b)) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation of the Euclidean algorithm with recurrence T(a,b) = T(b, a%b) + O(1)."}),e.jsx(o,{fileModule:A,title:"EuclideanRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Iterative GCD — O(log min(a,b)) Time, O(1) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Iterative version of the Euclidean algorithm. Uses O(1) extra space."}),e.jsx(o,{fileModule:C,title:"EuclideanIterative.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Euclidean Analysis — Step Count and Worst Case"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of steps for different inputs and shows the worst-case with Fibonacci numbers."}),e.jsx(o,{fileModule:E,title:"EuclideanAnalysis.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:r(a,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive GCD (Euclidean Algorithm) — FAQs",questions:q})})]}),e.jsx("div",{className:r(a,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`The Euclidean algorithm is a beautiful example of a logarithmic algorithm with a simple proof. 
              I emphasize that the key insight is the modulo operation — it reduces the problem size rapidly. 
              The worst-case analysis using Fibonacci numbers is a classic result that shows why it's O(log n). 
              Students are often surprised that gcd(10⁹, 1) takes only 1 step, while gcd(10⁹, 10⁹-1) takes about 
              30 steps. This illustrates the logarithmic nature of the algorithm. Also, highlight that the 
              iterative version is preferable in practice due to O(1) space. The Euclidean algorithm is 
              foundational for many number-theoretic algorithms, including modular inverses and RSA.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 38 · Complexity of Recursive GCD (Euclidean Algorithm) · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},L=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),W=`/**\r
 * Recursive Binary Search\r
 * Recurrence: T(n) = T(n/2) + O(1), T(1) = O(1)\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) — recursion stack depth = log₂(n)\r
 */\r
public class RecursiveBinarySearch {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31};\r
        int target = 17;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        int index = binarySearch(arr, target, 0, arr.length - 1);\r
\r
        System.out.println("Recursive Binary Search");\r
        System.out.println("Array size: " + arr.length);\r
        System.out.println("Target: " + target);\r
        if (index != -1) {\r
            System.out.println("Found at index " + index);\r
        } else {\r
            System.out.println("Not found.");\r
        }\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Expected depth: " + (int)(Math.log(arr.length) / Math.log(2)) + 1);\r
        System.out.println("Time: O(log n), Space: O(log n)");\r
\r
        // Show depth for different array sizes\r
        System.out.println("\\nRecursion depth for different array sizes:");\r
        for (int n : new int[]{2, 4, 8, 16, 32, 64, 128, 256, 512, 1024}) {\r
            int[] testArr = new int[n];\r
            for (int i = 0; i < n; i++) testArr[i] = i;\r
            callCount = 0;\r
            maxDepth = 0;\r
            binarySearch(testArr, n - 1, 0, n - 1);\r
            System.out.println("n=" + n + " → depth=" + maxDepth + " (log₂(n)=" + (int)(Math.log(n)/Math.log(2)) + ")");\r
        }\r
        System.out.println("Depth = log₂(n) + 1, so space is O(log n).");\r
    }\r
\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        callCount++;\r
        int currentDepth = depth + 1;\r
        depth++;\r
\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: element not found\r
        if (low > high) {\r
            depth--;\r
            return -1;\r
        }\r
\r
        // Safe mid calculation (avoid overflow)\r
        int mid = low + (high - low) / 2;\r
\r
        // Base case: found\r
        if (arr[mid] == target) {\r
            depth--;\r
            return mid;\r
        }\r
\r
        // Recursive cases\r
        int result;\r
        if (arr[mid] < target) {\r
            result = binarySearch(arr, target, mid + 1, high);\r
        } else {\r
            result = binarySearch(arr, target, low, mid - 1);\r
        }\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,D=`/**\r
 * Compares recursive and iterative binary search.\r
 * Both are O(log n) time, but space differs: recursive O(log n), iterative O(1).\r
 */\r
public class BinarySearchComparison {\r
    public static void main(String[] args) {\r
        int size = 1000000;\r
        int[] arr = new int[size];\r
        for (int i = 0; i < size; i++) arr[i] = i;\r
        int target = size - 1;\r
\r
        System.out.println("=== Binary Search Comparison ===");\r
        System.out.println("Array size: " + size);\r
        System.out.println("Target: " + target);\r
        System.out.println();\r
\r
        // Recursive\r
        long start = System.nanoTime();\r
        int recResult = RecursiveBinarySearch.binarySearch(arr, target, 0, arr.length - 1);\r
        long end = System.nanoTime();\r
        System.out.println("Recursive: " + recResult + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(log n), Space: O(log n)");\r
\r
        // Iterative\r
        start = System.nanoTime();\r
        int iterResult = iterativeBinarySearch(arr, target);\r
        end = System.nanoTime();\r
        System.out.println("Iterative: " + iterResult + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(log n), Space: O(1)");\r
\r
        // Both should be equal\r
        System.out.println("\\nBoth methods give the same result: " + (recResult == iterResult));\r
\r
        // Show steps for different sizes\r
        System.out.println("\\nSteps for different array sizes:");\r
        for (int n : new int[]{10, 100, 1000, 10000, 100000, 1000000}) {\r
            int[] testArr = new int[n];\r
            for (int i = 0; i < n; i++) testArr[i] = i;\r
            int steps = iterativeSteps(testArr, n - 1);\r
            System.out.println("n=" + n + " → " + steps + " steps");\r
        }\r
        System.out.println("Steps grow logarithmically: log₂(n) + 1.");\r
    }\r
\r
    // Iterative binary search\r
    public static int iterativeBinarySearch(int[] arr, int target) {\r
        int low = 0;\r
        int high = arr.length - 1;\r
\r
        while (low <= high) {\r
            int mid = low + (high - low) / 2;\r
            if (arr[mid] == target) return mid;\r
            if (arr[mid] < target) low = mid + 1;\r
            else high = mid - 1;\r
        }\r
        return -1;\r
    }\r
\r
    // Count steps for iterative binary search\r
    public static int iterativeSteps(int[] arr, int target) {\r
        int low = 0;\r
        int high = arr.length - 1;\r
        int steps = 0;\r
\r
        while (low <= high) {\r
            steps++;\r
            int mid = low + (high - low) / 2;\r
            if (arr[mid] == target) return steps;\r
            if (arr[mid] < target) low = mid + 1;\r
            else high = mid - 1;\r
        }\r
        return steps;\r
    }\r
}`,R=`/**\r
 * Binary Search Variants: Find first and last occurrence of a target\r
 * in a sorted array with duplicates.\r
 * Time Complexity: O(log n)\r
 * Space Complexity: O(log n) for recursive, O(1) for iterative\r
 */\r
public class BinarySearchVariants {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {1, 3, 3, 3, 5, 5, 7, 7, 7, 7, 9, 11};\r
        int target = 7;\r
\r
        System.out.println("=== Binary Search Variants ===");\r
        System.out.println("Array: " + arrayToString(arr));\r
        System.out.println("Target: " + target);\r
        System.out.println();\r
\r
        // Standard binary search (any occurrence)\r
        callCount = 0;\r
        int any = binarySearch(arr, target, 0, arr.length - 1);\r
        System.out.println("Any occurrence: index " + any + " (calls: " + callCount + ")");\r
\r
        // First occurrence\r
        callCount = 0;\r
        int first = firstOccurrence(arr, target, 0, arr.length - 1);\r
        System.out.println("First occurrence: index " + first + " (calls: " + callCount + ")");\r
\r
        // Last occurrence\r
        callCount = 0;\r
        int last = lastOccurrence(arr, target, 0, arr.length - 1);\r
        System.out.println("Last occurrence: index " + last + " (calls: " + callCount + ")");\r
\r
        // Count occurrences\r
        if (first != -1 && last != -1) {\r
            System.out.println("Total occurrences: " + (last - first + 1));\r
        }\r
\r
        // Show time complexity\r
        System.out.println("\\nAll variants are O(log n) time, O(log n) space (recursive).");\r
        System.out.println("Iterative versions would be O(1) space.");\r
    }\r
\r
    // Standard binary search (any occurrence)\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        callCount++;\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) return mid;\r
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);\r
        return binarySearch(arr, target, low, mid - 1);\r
    }\r
\r
    // Find first occurrence (continue searching left after finding target)\r
    public static int firstOccurrence(int[] arr, int target, int low, int high) {\r
        callCount++;\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) {\r
            // Check if this is the first occurrence\r
            if (mid == low || arr[mid - 1] != target) {\r
                return mid;\r
            }\r
            // Search left\r
            return firstOccurrence(arr, target, low, mid - 1);\r
        }\r
        if (arr[mid] < target) {\r
            return firstOccurrence(arr, target, mid + 1, high);\r
        }\r
        return firstOccurrence(arr, target, low, mid - 1);\r
    }\r
\r
    // Find last occurrence (continue searching right after finding target)\r
    public static int lastOccurrence(int[] arr, int target, int low, int high) {\r
        callCount++;\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) {\r
            // Check if this is the last occurrence\r
            if (mid == high || arr[mid + 1] != target) {\r
                return mid;\r
            }\r
            // Search right\r
            return lastOccurrence(arr, target, mid + 1, high);\r
        }\r
        if (arr[mid] < target) {\r
            return lastOccurrence(arr, target, mid + 1, high);\r
        }\r
        return lastOccurrence(arr, target, low, mid - 1);\r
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
}`,B=[{question:"What is the recurrence for recursive binary search?",shortAnswer:"T(n) = T(n/2) + O(1), T(1) = O(1)",explanation:"Each call halves the search space and does constant work.",hint:"Halving recurrence.",level:"basic",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the time complexity of recursive binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The recurrence T(n) = T(n/2) + O(1) solves to O(log n).",hint:"Logarithmic.",level:"basic",codeExample:"// O(log n)"},{question:"What is the space complexity of recursive binary search?",shortAnswer:"O(log n) — due to the recursion stack.",explanation:"The recursion depth is log₂(n), so stack space is O(log n).",hint:"Depth = log n.",level:"intermediate",codeExample:"// O(log n) space"},{question:"What is the space complexity of iterative binary search?",shortAnswer:"O(1) — constant space.",explanation:"Iterative version uses only a few variables.",hint:"No recursion stack.",level:"basic",codeExample:"// O(1) space"},{question:"What is the best-case time complexity of binary search?",shortAnswer:"Ω(1) — constant time.",explanation:"If the target is at the middle, it's found in the first comparison.",hint:"Target at mid.",level:"basic",codeExample:"// arr[mid] == target → Ω(1)"},{question:"What is the worst-case time complexity of binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"In the worst case, you need to halve the array until one element remains.",hint:"Target at end or not found.",level:"basic",codeExample:"// O(log n)"},{question:"What is the average-case time complexity of binary search?",shortAnswer:"Θ(log n) — logarithmic time.",explanation:"On average, the target is found after about log₂(n) comparisons.",hint:"Average is also logarithmic.",level:"intermediate",codeExample:"// Θ(log n)"},{question:"Why does binary search require a sorted array?",shortAnswer:"Because it relies on the ordering to decide which half to discard.",explanation:"If the array is not sorted, you can't guarantee that the target is in one half.",hint:"Ordering is essential.",level:"basic",codeExample:"// array must be sorted"},{question:"How many comparisons does binary search need for n=1,000,000?",shortAnswer:"At most 20 comparisons.",explanation:"log₂(1,000,000) ≈ 20.",hint:"2^20 ≈ 1,048,576.",level:"basic",codeExample:"// ~20 comparisons"},{question:"How do you avoid integer overflow in mid calculation?",shortAnswer:"Use mid = low + (high - low) / 2 instead of (low + high) / 2.",explanation:"low + high can overflow for large arrays; the difference approach is safe.",hint:"Safe mid calculation.",level:"intermediate",codeExample:"// mid = low + (high - low) / 2"},{question:"What is the recursion depth for binary search with n elements?",shortAnswer:"⌊log₂(n)⌋ + 1.",explanation:"The depth is the number of recursive calls needed to reach the base case.",hint:"log₂(n) + 1.",level:"intermediate",codeExample:"// depth = floor(log2(n)) + 1"},{question:"Can binary search be used on a linked list?",shortAnswer:"Not efficiently — binary search requires O(1) random access, which arrays provide.",explanation:"Linked lists require O(n) to access the middle, making binary search O(n) instead of O(log n).",hint:"Random access needed.",level:"intermediate",codeExample:"// Use arrays, not linked lists"},{question:"What is the lower bound for comparison-based search?",shortAnswer:"Ω(log n) — the same as binary search.",explanation:"Binary search achieves the optimal lower bound for comparison-based search in a sorted array.",hint:"Optimal.",level:"advanced",codeExample:"// Ω(log n) lower bound"},{question:"How does binary search handle duplicates?",shortAnswer:"It finds one occurrence; for first/last occurrence, you need to modify the algorithm.",explanation:"Standard binary search stops at any match; to find the first or last, you continue searching.",hint:"Duplicates.",level:"advanced",codeExample:"// first/last occurrence"},{question:"What is the time complexity of finding the first occurrence in a sorted array with duplicates?",shortAnswer:"O(log n) — still logarithmic.",explanation:"You continue searching left after finding a match.",hint:"Continue searching left.",level:"advanced",codeExample:"// first occurrence O(log n)"},{question:"What is the time complexity of finding the last occurrence in a sorted array with duplicates?",shortAnswer:"O(log n) — still logarithmic.",explanation:"You continue searching right after finding a match.",hint:"Continue searching right.",level:"advanced",codeExample:"// last occurrence O(log n)"},{question:"Can recursive binary search cause a stack overflow?",shortAnswer:"Yes, for very large arrays (e.g., n > 10^6 in Java with default stack size).",explanation:"The recursion depth is log₂(n), so for n=10^9, depth=30 — usually safe. But for n=10^6, depth=20, still safe. However, in Java, recursion depth is limited by stack size, so it can overflow if log₂(n) exceeds ~10,000 (which is impossible for practical arrays). So it's generally safe.",hint:"Depth is small.",level:"intermediate",codeExample:"// depth ≤ 31 for n ≤ 2^31"},{question:"What is the time complexity of Java's Arrays.binarySearch()?",shortAnswer:"O(log n) — it uses the standard binary search algorithm.",explanation:"It's optimized and handles edge cases.",hint:"Built-in binary search.",level:"basic",codeExample:"// Arrays.binarySearch(arr, key)"},{question:"What does Arrays.binarySearch() return when the element is not found?",shortAnswer:"-(insertion point) - 1, where insertion point is the index where the element would be inserted.",explanation:"This allows you to find where to insert the element to maintain sorted order.",hint:"Negative value.",level:"intermediate",codeExample:"// returns -(insertionPoint) - 1"},{question:"What is the time complexity of binary search compared to linear search?",shortAnswer:"Binary search is O(log n), linear search is O(n) — much faster for large n.",explanation:"For n=1,000,000, binary search uses 20 comparisons, linear search uses 1,000,000.",hint:"Much faster.",level:"basic",codeExample:"// O(log n) vs O(n)"},{question:"Can binary search be used for floating-point numbers?",shortAnswer:"Yes, binary search works for any comparable data type.",explanation:"Arrays of double or float can be searched as long as they are sorted.",hint:"Any comparable type.",level:"intermediate",codeExample:"// double[] arr"},{question:"What is the time complexity of binary search on an array of size 2^n?",shortAnswer:"O(n) — because log₂(2^n) = n.",explanation:"The number of steps is equal to n.",hint:"n steps.",level:"intermediate",codeExample:"// n comparisons"},{question:"Can binary search be parallelized?",shortAnswer:"Yes, but it's not common because it's already logarithmic and parallelization adds overhead.",explanation:"You could search multiple ranges in parallel, but the overhead usually outweighs the benefit.",hint:"Not usually needed.",level:"advanced",codeExample:"// Not typical"},{question:"What is the time complexity of interpolation search?",shortAnswer:"O(log log n) average, O(n) worst-case.",explanation:"Interpolation search is faster on average for uniformly distributed data.",hint:"Better on average.",level:"advanced",codeExample:"// O(log log n) average"},{question:"How does binary search compare to hash table lookup?",shortAnswer:"Hash table lookup is O(1) average, but requires a hash function and more memory.",explanation:"Binary search is O(log n) and needs sorted data; hash tables are O(1) but use more memory.",hint:"Trade-off.",level:"intermediate",codeExample:"// HashMap get() O(1)"},{question:"What is the recurrence for binary search in terms of steps?",shortAnswer:"S(n) = S(n/2) + 1, S(1) = 1 → O(log n).",explanation:"Each comparison reduces the size by half.",hint:"S(n) = S(n/2) + 1.",level:"intermediate",codeExample:"// S(n) = S(n/2) + 1"},{question:"How many elements can be searched with 20 comparisons in binary search?",shortAnswer:"Up to 2^20 = 1,048,576 elements.",explanation:"With k comparisons, binary search can handle up to 2^k elements.",hint:"2^20 elements.",level:"basic",codeExample:"// 1,048,576 elements"},{question:"What is the time complexity of binary search in terms of Big-O?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The number of operations is proportional to log₂(n).",hint:"Logarithmic.",level:"basic",codeExample:"// O(log n)"},{question:"Why is binary search considered an optimal search algorithm for sorted arrays?",shortAnswer:"Because it achieves the theoretical lower bound of Ω(log n) for comparison-based search.",explanation:"No comparison-based search can do better than O(log n) on a sorted array.",hint:"Optimal lower bound.",level:"advanced",codeExample:"// Ω(log n) lower bound"},{question:"What is the time complexity of finding an element in a sorted array using recursive binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The recurrence T(n) = T(n/2) + O(1) gives O(log n).",hint:"O(log n).",level:"basic",codeExample:"// O(log n)"},{question:"What is the space complexity of recursive binary search if the array is very large?",shortAnswer:"O(log n) — still logarithmic; the stack depth is log₂(n).",explanation:"The depth is never more than log₂(n), so it's O(log n).",hint:"Depth = log n.",level:"intermediate",codeExample:"// O(log n) space"}],I=()=>{const[s,l]=c.useState("overview"),a="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=t=>`animate-[fadeSlideUp_0.5s_ease-out_${t*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(a,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 39"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Binary Search"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(log n)"})," ","time and space complexity of recursive binary search — the classic divide-and-conquer algorithm for efficient searching in sorted data."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(t=>e.jsxs("button",{onClick:()=>l(t),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===t?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[t==="overview"&&"📖 Overview",t==="code"&&"☕ Code Examples",t==="faq"&&"❓ FAQ"]},t))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What is Recursive Binary Search?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Binary search"})," is a classic algorithm that finds the position of a target value in a ",e.jsx("strong",{children:"sorted array"})," by repeatedly dividing the search interval in half. The",e.jsx("strong",{children:"recursive"})," implementation elegantly expresses this divide-and-conquer approach by calling itself on the appropriate half."]}),e.jsxs("p",{children:["The recurrence relation is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n/2) + O(1),   T(1) = O(1)"}),"This gives ",e.jsx("strong",{children:"O(log n)"})," time complexity and ",e.jsx("strong",{children:"O(log n)"})," space complexity due to the recursion stack."]}),e.jsx("p",{children:"Think of it like searching for a word in a dictionary: you open the middle, compare, and decide whether to go left or right. Recursive binary search does this by calling itself on the chosen half, building a call stack of decisions."})]})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," How It Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If low > high, the element is not present. Return -1.",icon:"🎯"},{step:"2. Find Mid",desc:"mid = low + (high - low) / 2 (avoid overflow).",icon:"📐"},{step:"3. Compare",desc:"If arr[mid] == target → return mid. If target < arr[mid] → search left. If target > arr[mid] → search right.",icon:"🔍"},{step:"4. Recurse",desc:"Call binarySearch on the appropriate half.",icon:"🔄"}].map((t,n)=>e.jsxs("div",{className:r(i(n),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:t.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:t.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{case:"Time Complexity",desc:"Each step reduces the problem size by half, giving O(log n) steps.",example:"T(n) = T(n/2) + O(1) → O(log n)"},{case:"Space Complexity (Recursive)",desc:"The recursion stack depth is O(log n).",example:"O(log n) due to call stack."},{case:"Space Complexity (Iterative)",desc:"The iterative version uses O(1) extra space.",example:"O(1) constant space."}].map((t,n)=>e.jsxs("div",{className:r(i(n+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:t.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:t.desc}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:t.example})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Recursion Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Binary search recursion tree",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow39",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursion Tree for Binary Search (n=16)"}),e.jsx("rect",{x:"310",y:"40",width:"180",height:"28",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"61",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"search(0, 15)"}),e.jsx("line",{x1:"400",y1:"68",x2:"250",y2:"85",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"400",y1:"68",x2:"550",y2:"85",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"170",y:"88",width:"160",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"250",y:"107",textAnchor:"middle",fontSize:"11",fill:"white",children:"search(0, 6)"}),e.jsx("rect",{x:"470",y:"88",width:"160",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"550",y:"107",textAnchor:"middle",fontSize:"11",fill:"white",children:"search(8, 15)"}),e.jsx("line",{x1:"250",y1:"114",x2:"170",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"250",y1:"114",x2:"330",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"114",x2:"470",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"114",x2:"630",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"110",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"170",y:"150",textAnchor:"middle",fontSize:"10",fill:"white",children:"search(0, 2)"}),e.jsx("rect",{x:"270",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"330",y:"150",textAnchor:"middle",fontSize:"10",fill:"white",children:"search(4, 6)"}),e.jsx("rect",{x:"410",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"470",y:"150",textAnchor:"middle",fontSize:"10",fill:"white",children:"search(8, 10)"}),e.jsx("rect",{x:"570",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"630",y:"150",textAnchor:"middle",fontSize:"10",fill:"white",children:"search(12, 15)"}),e.jsx("text",{x:"400",y:"200",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"… (leaves: T(1) or not found)"}),e.jsx("text",{x:"400",y:"235",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Depth = log₂(n) = 4 levels → O(log n) stack space"}),e.jsx("text",{x:"400",y:"260",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Each level does O(1) work → O(log n) time"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Recursive binary search creates a recursion tree with depth log₂(n). Each level does constant work, giving O(log n) time and O(log n) space."})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n/2) + O(1),   T(1) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (comparison and mid calculation) and makes one recursive call on half the input."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving: T(n) = T(n/2) + 1 = T(n/4) + 2 = ... = T(1) + log₂(n) = O(log n)"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(log n)"})," (recursive),",e.jsx("span",{className:"font-mono",children:" O(1)"})," (iterative)"]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iterative version for O(1) space",desc:"Recursive uses O(log n) stack; iterative is more memory-efficient."},{tip:"Avoid integer overflow in mid calculation",desc:"Use mid = low + (high - low) / 2 instead of (low + high) / 2."},{tip:"Check edge cases",desc:"Empty array, single element, target at first/last position, target not found."},{tip:"Consider the recursion depth limit",desc:"For arrays larger than 2^depth, the recursive version may stack overflow."}].map((t,n)=>e.jsxs("div",{className:r(i(n+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",t.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:t.desc})]},n))})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Off-by-one errors:"})," Using low < high vs low <= high, or updating mid incorrectly."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Integer overflow:"})," (low + high) / 2 can overflow for large arrays. Use low + (high - low) / 2."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that the array must be sorted:"})," Binary search gives incorrect results on unsorted data."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling the base case correctly:"})," if (low > high) must return -1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming the recursive version is always better:"})," For large arrays, iterative version avoids stack overflow.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Tuhina"})," wrote a recursive binary search for an array of 10 million elements and got a StackOverflowError. She switched to iterative and it worked perfectly."]})]})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative implementation"})," for O(1) space in production code."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use safe mid calculation"})," to avoid integer overflow."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Test edge cases"}),": empty array, single element, target at ends, target not present."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:r(a,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for recursive binary search?","✅ Do you know the time complexity (O(log n)) and why?","✅ Do you know the space complexity of recursive vs iterative?","✅ Can you implement both recursive and iterative binary search?","✅ Do you understand the recursion tree for binary search?","✅ Can you handle edge cases (empty array, not found)?"].map((t,n)=>e.jsx("div",{className:r(i(n+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:t},n))})]}),e.jsxs("section",{className:r(a,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For an array of size 1,000,000, how many recursive calls are made? That's log₂(1,000,000) ≈ 20 calls. The recursion depth is only 20."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the target is at the middle? The recursion stops after the first call — best case O(1)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a sorted list of 32,768 student roll numbers. Recursive binary search can find any roll number in at most 15 recursive calls. That's O(log n) efficiency!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Binary Search — O(log n) Time, O(log n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Recursive implementation of binary search with recurrence T(n) = T(n/2) + O(1)."}),e.jsx(o,{fileModule:W,title:"RecursiveBinarySearch.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Search Comparison — Recursive vs Iterative"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the recursive and iterative versions in terms of time and space."}),e.jsx(o,{fileModule:D,title:"BinarySearchComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:r(a,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Search Variants — First and Last Occurrence"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Extends binary search to find the first or last occurrence of a target in a sorted array with duplicates."}),e.jsx(o,{fileModule:R,title:"BinarySearchVariants.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:r(a,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Binary Search — FAQs",questions:B})})]}),e.jsx("div",{className:r(a,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Recursive binary search is the quintessential example of O(log n) complexity. I emphasize that the 
              recurrence T(n) = T(n/2) + O(1) is the simplest and most important recurrence in algorithm analysis. 
              Understanding the recursion tree is key: each level halves the problem, so depth is log n. 
              I also highlight the space trade-off: recursive uses O(log n) stack, iterative uses O(1). 
              Students should practice both implementations and understand edge cases. The off-by-one error 
              in binary search is a classic bug — tracing through the algorithm helps catch it. Finally, 
              remind them that binary search only works on sorted data, which is a crucial precondition.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 39 · Complexity of Recursive Binary Search · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{U as T,_ as a,H as b,L as c,J as d};
