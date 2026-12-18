import{b as c,j as e,a9 as r}from"./vendor-react-core-ChRuzK86.js";import{F as d,T as h}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const p=`/**\r
 * Compares different algorithms for the same task.\r
 * Shows how choice of algorithm affects performance.\r
 */\r
public class AlgorithmComparison {\r
    public static void main(String[] args) {\r
        int n = 100000;\r
\r
        // 1. Search: Linear vs Binary\r
        int[] sortedArr = new int[n];\r
        for (int i = 0; i < n; i++) sortedArr[i] = i;\r
        int target = n - 1;\r
\r
        System.out.println("=== Search Comparison ===");\r
        System.out.println("Array size: " + n);\r
\r
        long start = System.nanoTime();\r
        int linearResult = linearSearch(sortedArr, target);\r
        long end = System.nanoTime();\r
        System.out.println("Linear search: " + (end - start) / 1_000_000 + " ms");\r
\r
        start = System.nanoTime();\r
        int binaryResult = binarySearch(sortedArr, target);\r
        end = System.nanoTime();\r
        System.out.println("Binary search: " + (end - start) / 1_000_000 + " ms");\r
\r
        // 2. Sorting: Bubble vs Merge (using smaller n for bubble)\r
        System.out.println("\\n=== Sorting Comparison ===");\r
        int smallN = 1000;\r
        int[] arr1 = generateRandomArray(smallN);\r
        int[] arr2 = arr1.clone();\r
\r
        start = System.nanoTime();\r
        bubbleSort(arr1);\r
        end = System.nanoTime();\r
        System.out.println("Bubble sort (n=" + smallN + "): " + (end - start) / 1_000_000 + " ms");\r
\r
        start = System.nanoTime();\r
        mergeSort(arr2, 0, arr2.length - 1);\r
        end = System.nanoTime();\r
        System.out.println("Merge sort (n=" + smallN + "): " + (end - start) / 1_000_000 + " ms");\r
\r
        System.out.println("\\nBinary search is O(log n) vs linear O(n) — huge difference.");\r
        System.out.println("Merge sort is O(n log n) vs bubble O(n²) — also huge.");\r
    }\r
\r
    public static int linearSearch(int[] arr, int target) {\r
        for (int i = 0; i < arr.length; i++) {\r
            if (arr[i] == target) return i;\r
        }\r
        return -1;\r
    }\r
\r
    public static int binarySearch(int[] arr, int target) {\r
        int low = 0, high = arr.length - 1;\r
        while (low <= high) {\r
            int mid = low + (high - low) / 2;\r
            if (arr[mid] == target) return mid;\r
            if (arr[mid] < target) low = mid + 1;\r
            else high = mid - 1;\r
        }\r
        return -1;\r
    }\r
\r
    public static void bubbleSort(int[] arr) {\r
        int n = arr.length;\r
        for (int i = 0; i < n - 1; i++) {\r
            for (int j = 0; j < n - 1 - i; j++) {\r
                if (arr[j] > arr[j + 1]) {\r
                    int temp = arr[j];\r
                    arr[j] = arr[j + 1];\r
                    arr[j + 1] = temp;\r
                }\r
            }\r
        }\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        java.util.Random rand = new java.util.Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
}`,g=`/**\r
 * Compares theoretical growth rates (Big-O) with practical measurements.\r
 * Shows why algorithms with better Big-O are preferred for large n.\r
 */\r
public class GrowthRatesComparison {\r
    public static void main(String[] args) {\r
        int[] sizes = {10, 100, 1000, 10000, 100000};\r
\r
        System.out.println("n\\tO(n)\\tO(n log n)\\tO(n²)\\t\\tO(2ⁿ)");\r
        System.out.println("------------------------------------------------");\r
\r
        for (int n : sizes) {\r
            long linear = n;\r
            long nLogN = (long)(n * (Math.log(n) / Math.log(2)));\r
            long quadratic = (long)n * n;\r
            long exponential = 1L << n; // only for small n\r
\r
            // Only show exponential for n <= 10 (to avoid overflow)\r
            String expStr = (n <= 10) ? String.valueOf(exponential) : "too large";\r
\r
            System.out.printf("%d\\t%d\\t%d\\t%d\\t\\t%s\\n", n, linear, nLogN, quadratic, expStr);\r
        }\r
\r
        System.out.println("\\nFor n=1,000,000:");\r
        int n = 1000000;\r
        long linear = n;\r
        long nLogN = (long)(n * (Math.log(n) / Math.log(2)));\r
        long quadratic = (long)n * n;\r
        System.out.println("O(n) ≈ " + linear + " operations");\r
        System.out.println("O(n log n) ≈ " + nLogN + " operations");\r
        System.out.println("O(n²) ≈ " + quadratic + " operations");\r
        System.out.println("O(n log n) is " + (quadratic / nLogN) + "x faster than O(n²)!");\r
\r
        // Simulate actual runtime\r
        System.out.println("\\nSimulating algorithm runtime (ns):");\r
        System.out.println("n\\t\\tO(n)\\tO(n log n)\\tO(n²)");\r
        int[] simSizes = {100, 500, 1000, 2000, 5000};\r
        for (int s : simSizes) {\r
            // Simulate O(n) — a simple loop\r
            long start = System.nanoTime();\r
            int sum = 0;\r
            for (int i = 0; i < s; i++) sum += i;\r
            long timeN = System.nanoTime() - start;\r
\r
            // Simulate O(n log n) — nested loop with halving\r
            start = System.nanoTime();\r
            int count = 0;\r
            for (int i = 0; i < s; i++) {\r
                int k = s;\r
                while (k > 1) {\r
                    k /= 2;\r
                    count++;\r
                }\r
            }\r
            long timeNLogN = System.nanoTime() - start;\r
\r
            // Simulate O(n²) — nested loop\r
            start = System.nanoTime();\r
            count = 0;\r
            for (int i = 0; i < s; i++) {\r
                for (int j = 0; j < s; j++) {\r
                    count++;\r
                }\r
            }\r
            long timeN2 = System.nanoTime() - start;\r
\r
            System.out.printf("%d\\t\\t%d\\t%d\\t\\t%d\\n", s, timeN, timeNLogN, timeN2);\r
        }\r
    }\r
}`,y=`/**\r
 * Demonstrates that for small n, O(n²) can be faster than O(n log n)\r
 * due to lower constant factors and overhead.\r
 */\r
public class PracticalTradeoffs {\r
    public static void main(String[] args) {\r
        int[] sizes = {10, 20, 30, 50, 100, 200, 500};\r
\r
        System.out.println("Comparing Bubble Sort (O(n²)) vs Merge Sort (O(n log n))");\r
        System.out.println("n\\t\\tBubble (ms)\\tMerge (ms)\\tFaster");\r
        System.out.println("------------------------------------------------");\r
\r
        for (int n : sizes) {\r
            int[] arr1 = generateRandomArray(n);\r
            int[] arr2 = arr1.clone();\r
\r
            // Bubble Sort\r
            long start = System.nanoTime();\r
            bubbleSort(arr1);\r
            long bubbleTime = (System.nanoTime() - start) / 1_000_000;\r
\r
            // Merge Sort\r
            start = System.nanoTime();\r
            mergeSort(arr2, 0, arr2.length - 1);\r
            long mergeTime = (System.nanoTime() - start) / 1_000_000;\r
\r
            String faster = (bubbleTime < mergeTime) ? "Bubble" : "Merge";\r
            System.out.printf("%d\\t\\t%d\\t\\t%d\\t\\t%s\\n", n, bubbleTime, mergeTime, faster);\r
        }\r
\r
        System.out.println("\\nFor small n (n < 30), bubble sort can be faster because:");\r
        System.out.println("  - Lower constant factor");\r
        System.out.println("  - No recursion overhead");\r
        System.out.println("  - In-place (no extra array allocation)");\r
        System.out.println("For large n, merge sort is always faster.");\r
    }\r
\r
    public static void bubbleSort(int[] arr) {\r
        int n = arr.length;\r
        for (int i = 0; i < n - 1; i++) {\r
            boolean swapped = false;\r
            for (int j = 0; j < n - 1 - i; j++) {\r
                if (arr[j] > arr[j + 1]) {\r
                    int temp = arr[j];\r
                    arr[j] = arr[j + 1];\r
                    arr[j + 1] = temp;\r
                    swapped = true;\r
                }\r
            }\r
            if (!swapped) break;\r
        }\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        java.util.Random rand = new java.util.Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
}`,f=[{question:"What is the most important factor when comparing algorithms?",shortAnswer:"It depends — time complexity, space complexity, constants, and input size all matter.",explanation:"The 'best' algorithm depends on the specific context and constraints.",hint:"No single answer.",level:"basic",codeExample:"// Depends on the situation"},{question:"Which is faster: O(n) or O(n log n)?",shortAnswer:"O(n) is faster for large n.",explanation:"Linear time grows slower than linearithmic time.",hint:"Compare growth rates.",level:"basic",codeExample:"// O(n) < O(n log n)"},{question:"Can an O(n²) algorithm be faster than an O(n log n) algorithm?",shortAnswer:"Yes, for small input sizes or when constants in O(n²) are much smaller.",explanation:"Big-O ignores constants; in practice, constants matter.",hint:"Constants matter.",level:"intermediate",codeExample:"// For small n, O(n²) can be faster"},{question:"When should you choose quicksort over merge sort?",shortAnswer:"When you need in-place sorting and are okay with worst-case O(n²) (rare with random pivot).",explanation:"Quicksort is faster on average and uses less memory than merge sort.",hint:"In-place vs stable.",level:"intermediate",codeExample:"// quicksort for speed, merge sort for stability"},{question:"When should you choose merge sort over quicksort?",shortAnswer:"When stability is required or guaranteed O(n log n) performance is needed.",explanation:"Merge sort is stable and always O(n log n), but uses O(n) space.",hint:"Stability and guarantee.",level:"intermediate",codeExample:"// merge sort for stability"},{question:"Which is more memory efficient: quicksort or merge sort?",shortAnswer:"Quicksort uses O(log n) space; merge sort uses O(n) space.",explanation:"Quicksort is in-place; merge sort needs a temporary array.",hint:"Memory usage.",level:"basic",codeExample:"// quicksort uses O(log n), merge sort O(n)"},{question:"What is the time complexity of binary search?",shortAnswer:"O(log n) — logarithmic time.",explanation:"Each step halves the search space.",hint:"Halving.",level:"basic",codeExample:"// O(log n)"},{question:"What is the time complexity of linear search?",shortAnswer:"O(n) — linear time.",explanation:"Each element is checked one by one.",hint:"One by one.",level:"basic",codeExample:"// O(n)"},{question:"For n=10,000, which is faster: O(n) or O(n²)?",shortAnswer:"O(n) is much faster — 10,000 vs 100,000,000 operations.",explanation:"The difference is 10,000×.",hint:"Huge difference.",level:"basic",codeExample:"// 10,000 vs 100,000,000"},{question:"What does a 'constant factor' mean in algorithm analysis?",shortAnswer:"The fixed number of operations per element, which Big-O ignores.",explanation:"An O(n) algorithm could be 2n or 100n operations; both are O(n).",hint:"Hidden multiplier.",level:"intermediate",codeExample:"// O(2n) = O(100n) = O(n)"},{question:"Why is it important to consider the input size when choosing an algorithm?",shortAnswer:"Because different algorithms have different growth rates; some work well for small n, others for large n.",explanation:"O(n²) is fine for n=100 but terrible for n=1,000,000.",hint:"Scale matters.",level:"basic",codeExample:"// Choose based on n"},{question:"What is the lower bound for comparison-based sorting?",shortAnswer:"Ω(n log n).",explanation:"No comparison-based sorting algorithm can do better than O(n log n) in the worst case.",hint:"Lower bound.",level:"advanced",codeExample:"// Ω(n log n)"},{question:"Which sorting algorithm is used in Java's Arrays.sort() for primitives?",shortAnswer:"Dual-pivot quicksort (for primitives).",explanation:"For objects, it uses Timsort (a hybrid of merge sort and insertion sort).",hint:"Dual-pivot quicksort.",level:"advanced",codeExample:"// Arrays.sort(int[]) uses dual-pivot quicksort"},{question:"Which sorting algorithm is used in Java's Collections.sort()?",shortAnswer:"Timsort (a hybrid of merge sort and insertion sort).",explanation:"Timsort is stable and efficient for real-world data.",hint:"Hybrid sort.",level:"advanced",codeExample:"// Collections.sort() uses Timsort"},{question:"What is the time complexity of Java's Arrays.sort() for objects?",shortAnswer:"O(n log n) — uses Timsort.",explanation:"Timsort is O(n log n) worst-case and O(n) best-case.",hint:"Timsort.",level:"advanced",codeExample:"// O(n log n)"},{question:"What is the space complexity of Java's Arrays.sort() for primitives?",shortAnswer:"O(log n) — quicksort uses recursion stack.",explanation:"Quicksort is in-place, so space is O(log n) for the stack.",hint:"In-place.",level:"advanced",codeExample:"// O(log n) space"},{question:"What is the space complexity of Java's Arrays.sort() for objects?",shortAnswer:"O(n) — Timsort uses O(n) space.",explanation:"Timsort creates temporary arrays for merging.",hint:"O(n) space.",level:"advanced",codeExample:"// O(n) space"},{question:"Can we sort in O(n) time?",shortAnswer:"Yes, with non-comparison sorts like counting sort, radix sort.",explanation:"Non-comparison sorts can be O(n) under certain conditions.",hint:"Non-comparison.",level:"advanced",codeExample:"// counting sort O(n+k)"},{question:"What is the time complexity of a hash table lookup?",shortAnswer:"O(1) average, O(n) worst-case.",explanation:"Hash tables are O(1) on average but can degrade to O(n) with collisions.",hint:"Average constant.",level:"intermediate",codeExample:"// map.get(key) — O(1) average"},{question:"What is the time complexity of a TreeMap lookup?",shortAnswer:"O(log n) — balanced BST operations.",explanation:"TreeMap uses a Red-Black tree.",hint:"O(log n).",level:"intermediate",codeExample:"// treeMap.get(key) — O(log n)"},{question:"What is the trade-off between HashMap and TreeMap?",shortAnswer:"HashMap is O(1) average but unordered; TreeMap is O(log n) but sorted.",explanation:"Choose HashMap for speed, TreeMap for sorted order.",hint:"Speed vs order.",level:"intermediate",codeExample:"// HashMap: O(1), TreeMap: O(log n)"},{question:"Why is it important to profile your code?",shortAnswer:"Because theoretical complexity doesn't always match practical performance.",explanation:"Constants, hardware, and data distribution affect real-world performance.",hint:"Measure, don't guess.",level:"intermediate",codeExample:"// Use a profiler"},{question:"What is the best sorting algorithm for small arrays (n < 50)?",shortAnswer:"Insertion sort is often fastest for small arrays.",explanation:"Low overhead and good cache behavior make insertion sort efficient for small n.",hint:"Small arrays.",level:"intermediate",codeExample:"// insertion sort for small n"},{question:"What is the best sorting algorithm for large arrays (n > 10,000)?",shortAnswer:"Quicksort (with random pivot) or merge sort, depending on requirements.",explanation:"Both are O(n log n); quicksort is faster on average, merge sort is stable.",hint:"Efficient sorting.",level:"intermediate",codeExample:"// quicksort or merge sort"},{question:"When should you use a linked list over an array?",shortAnswer:"When you need frequent insertions/deletions at arbitrary positions.",explanation:"Linked lists have O(1) insertion/deletion at known positions.",hint:"Frequent insertions.",level:"intermediate",codeExample:"// linked list for frequent insertions"},{question:"When should you use an array over a linked list?",shortAnswer:"When you need fast random access (O(1)) and traversal.",explanation:"Arrays have O(1) access by index and better cache locality.",hint:"Fast access.",level:"intermediate",codeExample:"// array for random access"},{question:"What is the time complexity of adding an element to the end of an ArrayList?",shortAnswer:"O(1) amortized.",explanation:"Most additions are O(1), but occasional resizing is O(n) for n elements.",hint:"Amortized constant.",level:"intermediate",codeExample:"// list.add(element) — O(1) amortized"},{question:"What is the time complexity of adding an element to the beginning of an ArrayList?",shortAnswer:"O(n) — because all elements must be shifted.",explanation:"Inserting at the front requires shifting all other elements.",hint:"Shift needed.",level:"intermediate",codeExample:"// list.add(0, element) — O(n)"},{question:"What is the time complexity of adding an element to the beginning of a LinkedList?",shortAnswer:"O(1) — constant time.",explanation:"Linked lists support O(1) insertion at the head.",hint:"Constant time.",level:"intermediate",codeExample:"// list.addFirst(element) — O(1)"},{question:"What is the time complexity of accessing an element in a LinkedList by index?",shortAnswer:"O(n) — linear time.",explanation:"You must traverse the list from the beginning.",hint:"Traversal needed.",level:"intermediate",codeExample:"// list.get(index) — O(n)"},{question:"What is the time complexity of accessing an element in an ArrayList by index?",shortAnswer:"O(1) — constant time.",explanation:"Arrays support direct random access.",hint:"Direct access.",level:"basic",codeExample:"// list.get(index) — O(1)"}],b=()=>{const[a,l]=c.useState("overview"),t="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",s=n=>`animate-[fadeSlideUp_0.5s_ease-out_${n*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(t,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 30"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Algorithm Analysis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Comparing Algorithm Efficiency"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["How to choose between algorithms — understanding ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"trade-offs"})," ","in time complexity, space complexity, constants, and practical considerations."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(n=>e.jsxs("button",{onClick:()=>l(n),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===n?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[n==="overview"&&"📖 Overview",n==="code"&&"☕ Code Examples",n==="faq"&&"❓ FAQ"]},n))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"}),' What Does "Comparing Efficiency" Mean?']}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["When we compare algorithm efficiency, we're not just looking at ",e.jsx("strong",{children:"time complexity"}),"in isolation. We need to consider multiple factors:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Time Complexity:"})," How does the runtime grow with input size?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Space Complexity:"})," How much memory does the algorithm use?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Constant Factors:"})," In practice, constants can make a difference."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Input Characteristics:"})," Best, worst, and average cases matter."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Implementation Complexity:"})," Simpler code is often preferred."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Real-World Constraints:"})," Hardware, data size, and environment."]})]}),e.jsx("p",{children:'Think of it like choosing a vehicle for a trip: a bicycle (O(n)) is efficient for short distances, a car (O(n log n)) is good for medium trips, and a plane (O(1)) is best for long trips but has high overhead. The "best" algorithm depends on the specific situation.'})]})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Key Factors in Comparison"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"⏱️",title:"Time Complexity",desc:"The growth rate of runtime with input size (Big-O).",example:"O(n) vs O(n log n) vs O(n²)"},{icon:"💾",title:"Space Complexity",desc:"Memory usage during execution (auxiliary space).",example:"O(1) vs O(log n) vs O(n)"},{icon:"🔢",title:"Constant Factors",desc:"Hidden constants that affect actual runtime.",example:"2n vs 100n — both are O(n), but one is faster."},{icon:"📊",title:"Input Characteristics",desc:"Best, worst, and average case behavior.",example:"Quicksort: O(n log n) avg, O(n²) worst."},{icon:"🧩",title:"Implementation Complexity",desc:"Code readability, maintainability, and bug potential.",example:"Simple algorithms vs complex optimizations."},{icon:"⚡",title:"Practical Constraints",desc:"Hardware, data size, and real-world environment.",example:"Memory limits, cache behavior, parallelism."}].map((n,i)=>e.jsxs("div",{className:r(s(i),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:n.icon}),e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:n.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1",children:n.example})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Growth Rates Comparison"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full h-auto max-h-72",role:"img","aria-label":"Growth rates comparison",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow30",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsxs("g",{stroke:"#d1d5db",strokeWidth:"0.5",opacity:"0.3",className:"dark:stroke-gray-700",children:[e.jsx("line",{x1:"60",y1:"50",x2:"760",y2:"50"}),e.jsx("line",{x1:"60",y1:"100",x2:"760",y2:"100"}),e.jsx("line",{x1:"60",y1:"150",x2:"760",y2:"150"}),e.jsx("line",{x1:"60",y1:"200",x2:"760",y2:"200"}),e.jsx("line",{x1:"60",y1:"250",x2:"760",y2:"250"}),e.jsx("line",{x1:"60",y1:"300",x2:"760",y2:"300"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"300"}),e.jsx("line",{x1:"207",y1:"50",x2:"207",y2:"300"}),e.jsx("line",{x1:"354",y1:"50",x2:"354",y2:"300"}),e.jsx("line",{x1:"501",y1:"50",x2:"501",y2:"300"}),e.jsx("line",{x1:"648",y1:"50",x2:"648",y2:"300"})]}),e.jsx("line",{x1:"60",y1:"300",x2:"760",y2:"300",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("line",{x1:"60",y1:"50",x2:"60",y2:"300",stroke:"#374151",strokeWidth:"2",className:"dark:stroke-gray-400"}),e.jsx("text",{x:"400",y:"330",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",children:"Input Size (n)"}),e.jsx("text",{x:"20",y:"180",textAnchor:"middle",fontSize:"13",fill:"#6b7280",className:"dark:fill-gray-400",transform:"rotate(-90,20,180)",children:"Operations"}),e.jsx("rect",{x:"60",y:"80",width:"700",height:"4",fill:"#818cf8",opacity:"0.8",rx:"2"}),e.jsx("text",{x:"770",y:"85",fontSize:"10",fill:"#818cf8",fontWeight:"bold",children:"O(1)"}),e.jsx("path",{d:"M60 290 L200 260 L340 230 L480 195 L620 155 L760 120",fill:"none",stroke:"#34d399",strokeWidth:"2.5",strokeLinecap:"round"}),e.jsx("text",{x:"770",y:"122",fontSize:"10",fill:"#34d399",fontWeight:"bold",children:"O(log n)"}),e.jsx("path",{d:"M60 300 L760 60",fill:"none",stroke:"#f472b6",strokeWidth:"2.5",strokeLinecap:"round"}),e.jsx("text",{x:"770",y:"62",fontSize:"10",fill:"#f472b6",fontWeight:"bold",children:"O(n)"}),e.jsx("path",{d:"M60 300 C200 260 340 200 480 140 C560 100 640 80 760 55",fill:"none",stroke:"#a78bfa",strokeWidth:"2.5",strokeLinecap:"round",strokeDasharray:"6 4"}),e.jsx("text",{x:"770",y:"57",fontSize:"10",fill:"#a78bfa",fontWeight:"bold",children:"O(n log n)"}),e.jsx("path",{d:"M60 300 Q100 290 200 240 Q300 160 400 100 Q500 60 600 55 Q700 52 760 52",fill:"none",stroke:"#fbbf24",strokeWidth:"2.5",strokeLinecap:"round"}),e.jsx("text",{x:"770",y:"54",fontSize:"10",fill:"#fbbf24",fontWeight:"bold",children:"O(n²)"}),e.jsx("path",{d:"M60 300 Q100 300 200 290 Q300 250 400 160 Q500 80 600 55 Q700 52 760 52",fill:"none",stroke:"#f87171",strokeWidth:"2.5",strokeLinecap:"round",strokeDasharray:"4 4"}),e.jsx("text",{x:"770",y:"55",fontSize:"10",fill:"#f87171",fontWeight:"bold",children:"O(2ⁿ)"}),e.jsxs("line",{x1:"200",y1:"300",x2:"200",y2:"230",stroke:"#fbbf24",strokeWidth:"2",opacity:"0.5",children:[e.jsx("animate",{attributeName:"x1",values:"100;700;100",dur:"6s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"x2",values:"100;700;100",dur:"6s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0.2;0.8;0.2",dur:"6s",repeatCount:"indefinite"})]})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:'Different complexity classes grow at vastly different rates. The "best" algorithm depends on the input size, available resources, and specific requirements.'})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Decision Framework: How to Choose"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"1. Understand Your Data Size"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Small data (n < 1000) → O(n²) may be fine. Large data (n > 10⁶) → O(n log n) or better is required."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"2. Consider Memory Constraints"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Limited memory → prefer in-place algorithms (O(1) space). Plenty of memory → merge sort may be fine."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"3. Evaluate Best/Worst/Average Cases"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"If your input is often worst-case, avoid algorithms with poor worst-case performance."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"4. Think About Implementation Effort"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Simple code is easier to maintain. Use built-in functions when available."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"5. Profile and Measure"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Theory is important, but real-world performance matters. Always profile your code."})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Comparison Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Search:"})," ","If you have a sorted array of 1 million elements, binary search (O(log n) ≈ 20 steps) is far better than linear search (O(n) ≈ 1,000,000 steps)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Sorting:"})," ","For 10,000 items, merge sort (O(n log n) ≈ 140,000 operations) vs bubble sort (O(n²) ≈ 100,000,000 operations). Merge sort wins by a huge margin."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Data Structures:"})," ","For frequent lookups, HashMap (O(1) average) beats TreeMap (O(log n)) for large data. But TreeMap gives sorted order."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Analogy:"})," ",e.jsx("strong",{children:"Swadeep"})," needs to find a student's grade. If the list is sorted by roll number, binary search (O(log n)) is best. If it's unsorted, he must scan (O(n)) or use a hash table."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always measure before optimizing",desc:"Profile your code to identify real bottlenecks before making changes."},{tip:"Consider the environment",desc:"A mobile app has different constraints than a server application."},{tip:"Use the right data structure",desc:"Choosing the right data structure often simplifies your algorithm."},{tip:"Don't forget about I/O",desc:"In real systems, I/O operations often dominate CPU time."}].map((n,i)=>e.jsxs("div",{className:r(s(i+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",n.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Focusing only on Big-O:"})," An O(n log n) algorithm with a huge constant can be slower than an O(n²) algorithm with a tiny constant for small n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring space complexity:"})," A fast algorithm that uses too much memory may crash or be unusable in memory-constrained environments."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming worst-case is always the best metric:"})," Sometimes average-case or best-case matters more. Quicksort is O(n²) worst-case but O(n log n) average and is the fastest in practice."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not considering the input distribution:"})," If your data is already nearly sorted, insertion sort (O(n) best) may outperform merge sort (O(n log n))."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Over-optimizing prematurely:"})," Writing complex code for a 2% gain is often a waste. Make it work, make it right, then make it fast.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once spent a week optimizing an algorithm for a dataset of 100 items, only to find that the simpler O(n²) version was more than fast enough."]})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Profile before optimizing"})," — use tools like JProfiler or VisualVM."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use built-in functions"})," — Arrays.sort() and Collections.sort() are optimized."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Consider the full context"})," — data size, memory, hardware, and use case."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document your choices"})," — explain why you chose a particular algorithm."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you identify the time and space complexity of different algorithms?","✅ Do you understand the trade-offs between time and space?","✅ Can you choose between O(n) and O(n²) for a given data size?","✅ Do you know when to use built-in sorting vs custom sorting?","✅ Can you profile your code to find bottlenecks?","✅ Can you justify your algorithm choice in real-world terms?"].map((n,i)=>e.jsx("div",{className:r(s(i+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:n},i))})]}),e.jsxs("section",{className:r(t,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For n=100, O(n²)=10,000 and O(n log n)≈664 — both are fast. For n=1,000,000, O(n²)=10¹² vs O(n log n)≈20×10⁶ — the difference is huge."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you have unlimited memory but need to process 1 billion elements? You'd prefer O(n) time with O(n) space over O(n²) time with O(1) space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 50,000 students. Sorting them with quicksort (O(n log n)) is fine, but with bubble sort (O(n²)) it's impossible. Choosing the right algorithm matters!"]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Algorithm Comparison — Searching and Sorting"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares different algorithms for the same task (searching and sorting) to show performance differences."}),e.jsx(o,{fileModule:p,title:"AlgorithmComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Growth Rates Comparison — Theoretical vs Practical"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares theoretical growth rates (Big-O) with practical measurements for different algorithms."}),e.jsx(o,{fileModule:g,title:"GrowthRatesComparison.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Practical Trade-offs — When O(n²) is Better than O(n log n)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Demonstrates that for small n, O(n²) can be faster than O(n log n) due to lower constant factors."}),e.jsx(o,{fileModule:y,title:"PracticalTradeoffs.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:r(t,"space-y-4"),children:e.jsx(d,{title:"Comparing Algorithm Efficiency — FAQs",questions:f})})]}),e.jsx("div",{className:r(t,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:"Comparing algorithm efficiency is the culmination of everything we've learned. I tell students: 'The best algorithm depends on the situation.' Use the following rules of thumb: For n < 100, O(n²) is usually fine. For n > 10,000, aim for O(n log n) or better. Always consider space: an in-place O(n²) can be better than an O(n) algorithm that uses O(n) memory. And always profile — theory is a guide, but real-world performance is what matters. Encourage students to think like engineers: choose the simplest algorithm that meets performance goals."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 30 · Comparing Algorithm Efficiency · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Reviews writing and solving recurrences for common recursive algorithms.\r
 * Each method shows its recurrence and complexity.\r
 */\r
public class RecurrenceReview {\r
    public static void main(String[] args) {\r
        System.out.println("=== Recurrence Review ===\\n");\r
\r
        // 1. Factorial: T(n) = T(n-1) + O(1) → O(n)\r
        System.out.println("1. Factorial:");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)");\r
        System.out.println("   Solution: O(n)");\r
        System.out.println("   factorial(5) = " + factorial(5) + "\\n");\r
\r
        // 2. Binary Search: T(n) = T(n/2) + O(1) → O(log n)\r
        System.out.println("2. Binary Search:");\r
        System.out.println("   Recurrence: T(n) = T(n/2) + O(1), T(1) = O(1)");\r
        System.out.println("   Solution: O(log n)");\r
        int[] arr = {1, 3, 5, 7, 9, 11, 13};\r
        System.out.println("   binarySearch(7) = " + binarySearch(arr, 7, 0, arr.length-1) + "\\n");\r
\r
        // 3. Merge Sort: T(n) = 2T(n/2) + O(n) → O(n log n)\r
        System.out.println("3. Merge Sort:");\r
        System.out.println("   Recurrence: T(n) = 2T(n/2) + O(n), T(1) = O(1)");\r
        System.out.println("   Solution: O(n log n)");\r
        int[] data = {38, 27, 43, 3, 9, 82, 10};\r
        mergeSort(data, 0, data.length-1);\r
        System.out.print("   Sorted: ");\r
        for (int x : data) System.out.print(x + " ");\r
        System.out.println("\\n");\r
\r
        // 4. Fibonacci (naive): T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
        System.out.println("4. Fibonacci (naive):");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)");\r
        System.out.println("   Solution: O(2ⁿ)");\r
        System.out.println("   fib(6) = " + fib(6) + "\\n");\r
\r
        // 5. Tower of Hanoi: T(n) = 2T(n-1) + O(1) → O(2ⁿ)\r
        System.out.println("5. Tower of Hanoi:");\r
        System.out.println("   Recurrence: T(n) = 2T(n-1) + O(1), T(1) = O(1)");\r
        System.out.println("   Solution: O(2ⁿ)");\r
        System.out.println("   Moves for n=3: " + towerOfHanoi(3, 'A', 'C', 'B'));\r
    }\r
\r
    // T(n) = T(n-1) + O(1) → O(n)\r
    public static int factorial(int n) {\r
        if (n <= 1) return 1;\r
        return n * factorial(n - 1);\r
    }\r
\r
    // T(n) = T(n/2) + O(1) → O(log n)\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) return mid;\r
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);\r
        return binarySearch(arr, target, low, mid - 1);\r
    }\r
\r
    // T(n) = 2T(n/2) + O(n) → O(n log n)\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    // T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
    public static int fib(int n) {\r
        if (n <= 1) return n;\r
        return fib(n - 1) + fib(n - 2);\r
    }\r
\r
    // T(n) = 2T(n-1) + O(1) → O(2ⁿ)\r
    public static int towerOfHanoi(int n, char from, char to, char aux) {\r
        if (n == 1) return 1;\r
        int moves = towerOfHanoi(n - 1, from, aux, to);\r
        moves += 1;\r
        moves += towerOfHanoi(n - 1, aux, to, from);\r
        return moves;\r
    }\r
}`,T=`/**\r
 * Applies the Master Theorem to common recursive algorithms.\r
 * For T(n) = a·T(n/b) + f(n):\r
 * - Case 1: f(n) = O(n^(log_b a - ε)) → T(n) = Θ(n^(log_b a))\r
 * - Case 2: f(n) = Θ(n^(log_b a)) → T(n) = Θ(n^(log_b a)·log n)\r
 * - Case 3: f(n) = Ω(n^(log_b a + ε)) → T(n) = Θ(f(n))\r
 */\r
public class MasterTheoremExamples {\r
    public static void main(String[] args) {\r
        System.out.println("=== Master Theorem Examples ===\\n");\r
\r
        // Example 1: Merge Sort\r
        System.out.println("Example 1: Merge Sort");\r
        System.out.println("  T(n) = 2T(n/2) + O(n)");\r
        System.out.println("  a=2, b=2, log_b a = log₂(2) = 1");\r
        System.out.println("  f(n) = n = Θ(n^1) → Case 2");\r
        System.out.println("  Solution: T(n) = Θ(n · log n)");\r
        System.out.println("  Time: O(n log n)\\n");\r
\r
        // Example 2: Binary Search\r
        System.out.println("Example 2: Binary Search");\r
        System.out.println("  T(n) = T(n/2) + O(1)");\r
        System.out.println("  a=1, b=2, log_b a = log₂(1) = 0");\r
        System.out.println("  f(n) = 1 = Θ(n^0) → Case 2");\r
        System.out.println("  Solution: T(n) = Θ(log n)");\r
        System.out.println("  Time: O(log n)\\n");\r
\r
        // Example 3: Tree Traversal (constant work per level)\r
        System.out.println("Example 3: Tree Traversal (constant work)");\r
        System.out.println("  T(n) = 2T(n/2) + O(1)");\r
        System.out.println("  a=2, b=2, log_b a = log₂(2) = 1");\r
        System.out.println("  f(n) = 1 = O(n^(1-ε)) → Case 1");\r
        System.out.println("  Solution: T(n) = Θ(n)");\r
        System.out.println("  Time: O(n)\\n");\r
\r
        // Example 4: Divide & Conquer Max\r
        System.out.println("Example 4: Divide & Conquer Max");\r
        System.out.println("  T(n) = 2T(n/2) + O(1)");\r
        System.out.println("  a=2, b=2, log_b a = log₂(2) = 1");\r
        System.out.println("  f(n) = 1 = O(n^(1-ε)) → Case 1");\r
        System.out.println("  Solution: T(n) = Θ(n)");\r
        System.out.println("  Time: O(n)\\n");\r
\r
        // Example 5: 3-way Merge Sort\r
        System.out.println("Example 5: 3-way Merge Sort");\r
        System.out.println("  T(n) = 3T(n/3) + O(n)");\r
        System.out.println("  a=3, b=3, log_b a = log₃(3) = 1");\r
        System.out.println("  f(n) = n = Θ(n^1) → Case 2");\r
        System.out.println("  Solution: T(n) = Θ(n · log n)");\r
        System.out.println("  Time: O(n log n)\\n");\r
\r
        // Example 6: Strassen's Matrix Multiplication\r
        System.out.println("Example 6: Strassen's Matrix Multiplication");\r
        System.out.println("  T(n) = 7T(n/2) + O(n²)");\r
        System.out.println("  a=7, b=2, log_b a = log₂(7) ≈ 2.807");\r
        System.out.println("  f(n) = n² = O(n^(2.807 - ε)) → Case 1");\r
        System.out.println("  Solution: T(n) = Θ(n^(log₂(7))) ≈ Θ(n^2.807)");\r
        System.out.println("  Time: O(n^2.807) (better than O(n³))\\n");\r
\r
        // Example 7: Cholesky Decomposition (special case)\r
        System.out.println("Example 7: Cholesky Decomposition");\r
        System.out.println("  T(n) = T(n/2) + O(n²)");\r
        System.out.println("  a=1, b=2, log_b a = log₂(1) = 0");\r
        System.out.println("  f(n) = n² = Ω(n^(0+ε)) → Case 3");\r
        System.out.println("  Need to check regularity condition: a·f(n/b) ≤ c·f(n)");\r
        System.out.println("  Solution: T(n) = Θ(n²)");\r
        System.out.println("  Time: O(n²)\\n");\r
    }\r
}`,w=`/**\r
 * Demonstrates the recursion tree method for solving recurrences.\r
 * Draws the tree structure and sums work at each level.\r
 */\r
public class RecursionTreeMethod {\r
    public static void main(String[] args) {\r
        System.out.println("=== Recursion Tree Method ===\\n");\r
\r
        // Example 1: T(n) = 2T(n/2) + n\r
        System.out.println("Example 1: T(n) = 2T(n/2) + n");\r
        System.out.println("  Level 0: 1 node, work = n");\r
        System.out.println("  Level 1: 2 nodes, each work = n/2, total = n");\r
        System.out.println("  Level 2: 4 nodes, each work = n/4, total = n");\r
        System.out.println("  ...");\r
        System.out.println("  Level k: 2^k nodes, each work = n/2^k, total = n");\r
        System.out.println("  Height = log₂(n)");\r
        System.out.println("  Total work = n · (log₂(n) + 1) = O(n log n)\\n");\r
\r
        // Example 2: T(n) = 2T(n/2) + 1\r
        System.out.println("Example 2: T(n) = 2T(n/2) + 1");\r
        System.out.println("  Level 0: 1 node, work = 1");\r
        System.out.println("  Level 1: 2 nodes, each work = 1, total = 2");\r
        System.out.println("  Level 2: 4 nodes, each work = 1, total = 4");\r
        System.out.println("  ...");\r
        System.out.println("  Level k: 2^k nodes, total = 2^k");\r
        System.out.println("  Height = log₂(n)");\r
        System.out.println("  Total work = 1 + 2 + 4 + ... + n = O(n)\\n");\r
\r
        // Example 3: T(n) = T(n/2) + 1\r
        System.out.println("Example 3: T(n) = T(n/2) + 1");\r
        System.out.println("  Level 0: 1 node, work = 1");\r
        System.out.println("  Level 1: 1 node, work = 1");\r
        System.out.println("  Level 2: 1 node, work = 1");\r
        System.out.println("  ...");\r
        System.out.println("  Height = log₂(n)");\r
        System.out.println("  Total work = log₂(n) + 1 = O(log n)\\n");\r
\r
        // Example 4: T(n) = 4T(n/2) + n\r
        System.out.println("Example 4: T(n) = 4T(n/2) + n");\r
        System.out.println("  Level 0: 1 node, work = n");\r
        System.out.println("  Level 1: 4 nodes, each work = n/2, total = 2n");\r
        System.out.println("  Level 2: 16 nodes, each work = n/4, total = 4n");\r
        System.out.println("  ...");\r
        System.out.println("  Level k: 4^k nodes, each work = n/2^k, total = 2^k · n");\r
        System.out.println("  Height = log₂(n)");\r
        System.out.println("  Work at level k = n · 2^k");\r
        System.out.println("  Dominated by last level: n · n = n²");\r
        System.out.println("  Total work = O(n²)\\n");\r
\r
        // Example 5: T(n) = T(n-1) + n\r
        System.out.println("Example 5: T(n) = T(n-1) + n");\r
        System.out.println("  This is a linear recursion tree (chain)");\r
        System.out.println("  Level 0: n");\r
        System.out.println("  Level 1: n-1");\r
        System.out.println("  Level 2: n-2");\r
        System.out.println("  ...");\r
        System.out.println("  Level n: 1");\r
        System.out.println("  Total work = n + (n-1) + ... + 1 = n(n+1)/2 = O(n²)\\n");\r
    }\r
}`,k=`/**\r
 * Complete analysis of multiple recursive algorithms with:\r
 * - Recurrence relation\r
 * - Solution method\r
 * - Time and space complexity\r
 * - Implementation\r
 */\r
public class AdvancedRecursiveAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Advanced Recursive Analysis ===\\n");\r
\r
        // 1. Binary Search (Divide & Conquer)\r
        System.out.println("1. BINARY SEARCH");\r
        System.out.println("   Recurrence: T(n) = T(n/2) + O(1)");\r
        System.out.println("   Method: Master Theorem (a=1, b=2, f(n)=1)");\r
        System.out.println("   Time: O(log n)");\r
        System.out.println("   Space: O(log n) (recursion stack)");\r
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};\r
        System.out.println("   Search for 7: index " + binarySearch(arr, 7, 0, arr.length-1) + "\\n");\r
\r
        // 2. Merge Sort (Divide & Conquer)\r
        System.out.println("2. MERGE SORT");\r
        System.out.println("   Recurrence: T(n) = 2T(n/2) + O(n)");\r
        System.out.println("   Method: Master Theorem (a=2, b=2, f(n)=n)");\r
        System.out.println("   Time: O(n log n)");\r
        System.out.println("   Space: O(n) (auxiliary array)");\r
        int[] data = {38, 27, 43, 3, 9, 82, 10};\r
        mergeSort(data, 0, data.length-1);\r
        System.out.print("   Sorted: ");\r
        for (int x : data) System.out.print(x + " ");\r
        System.out.println("\\n");\r
\r
        // 3. Naive Fibonacci (Binary Recursion)\r
        System.out.println("3. NAIVE FIBONACCI");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + T(n-2) + O(1)");\r
        System.out.println("   Method: Recursion Tree (exponential branching)");\r
        System.out.println("   Time: O(2ⁿ)");\r
        System.out.println("   Space: O(n) (recursion stack)");\r
        System.out.println("   fib(8) = " + fib(8) + "\\n");\r
\r
        // 4. Memoized Fibonacci (DP)\r
        System.out.println("4. MEMOIZED FIBONACCI");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(1) (with memoization)");\r
        System.out.println("   Method: Substitution / DP");\r
        System.out.println("   Time: O(n)");\r
        System.out.println("   Space: O(n) (memo array)");\r
        int[] memo = new int[10];\r
        System.out.println("   fibMemo(8) = " + fibMemo(8, memo) + "\\n");\r
\r
        // 5. Tower of Hanoi\r
        System.out.println("5. TOWER OF HANOI");\r
        System.out.println("   Recurrence: T(n) = 2T(n-1) + O(1)");\r
        System.out.println("   Method: Recursion Tree / Substitution");\r
        System.out.println("   Time: O(2ⁿ)");\r
        System.out.println("   Space: O(n) (recursion stack)");\r
        System.out.println("   Moves for n=4: " + towerOfHanoi(4, 'A', 'C', 'B') + "\\n");\r
\r
        // 6. Linear Recursion (Factorial)\r
        System.out.println("6. FACTORIAL (Linear Recursion)");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(1)");\r
        System.out.println("   Method: Substitution / Iteration");\r
        System.out.println("   Time: O(n)");\r
        System.out.println("   Space: O(n) (recursion stack)");\r
        System.out.println("   factorial(6) = " + factorial(6) + "\\n");\r
\r
        // 7. Tail Recursive Factorial\r
        System.out.println("7. TAIL RECURSIVE FACTORIAL");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(1) (can be optimized)");\r
        System.out.println("   Time: O(n)");\r
        System.out.println("   Space: O(1) (with TCO)");\r
        System.out.println("   tailFactorial(6) = " + tailFactorial(6, 1) + "\\n");\r
    }\r
\r
    // T(n) = T(n/2) + O(1) → O(log n)\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) return mid;\r
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);\r
        return binarySearch(arr, target, low, mid - 1);\r
    }\r
\r
    // T(n) = 2T(n/2) + O(n) → O(n log n)\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    // T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
    public static int fib(int n) {\r
        if (n <= 1) return n;\r
        return fib(n - 1) + fib(n - 2);\r
    }\r
\r
    // T(n) = T(n-1) + O(1) → O(n) (with memoization)\r
    public static int fibMemo(int n, int[] memo) {\r
        if (n <= 1) return n;\r
        if (memo[n] != 0) return memo[n];\r
        memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\r
        return memo[n];\r
    }\r
\r
    // T(n) = 2T(n-1) + O(1) → O(2ⁿ)\r
    public static int towerOfHanoi(int n, char from, char to, char aux) {\r
        if (n == 1) return 1;\r
        int moves = towerOfHanoi(n - 1, from, aux, to);\r
        moves += 1;\r
        moves += towerOfHanoi(n - 1, aux, to, from);\r
        return moves;\r
    }\r
\r
    // T(n) = T(n-1) + O(1) → O(n)\r
    public static int factorial(int n) {\r
        if (n <= 1) return 1;\r
        return n * factorial(n - 1);\r
    }\r
\r
    // T(n) = T(n-1) + O(1) → O(n), tail recursive\r
    public static int tailFactorial(int n, int acc) {\r
        if (n <= 1) return acc;\r
        return tailFactorial(n - 1, acc * n);\r
    }\r
}`,j=[{question:"What is the first step in analyzing a recursive algorithm?",shortAnswer:"Write the recurrence relation T(n) = a·T(n/b) + f(n) with the base case.",explanation:"The recurrence expresses the time complexity in terms of smaller subproblems.",hint:"Start with the recurrence.",level:"basic",codeExample:"// T(n) = T(n-1) + O(1)"},{question:"What is the recurrence for binary search?",shortAnswer:"T(n) = T(n/2) + O(1), T(1) = O(1)",explanation:"Each step halves the input and does constant work.",hint:"Divide by 2.",level:"basic",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the recurrence for merge sort?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Two recursive calls on half the input, plus O(n) work to merge.",hint:"Divide and conquer.",level:"basic",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for naive Fibonacci?",shortAnswer:"T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"Each call branches into two calls on smaller inputs.",hint:"Two branches.",level:"basic",codeExample:"// T(n) = T(n-1) + T(n-2) + 1"},{question:"What is the Master Theorem used for?",shortAnswer:"Solving recurrences of the form T(n) = a·T(n/b) + f(n).",explanation:"It provides a direct solution for divide-and-conquer recurrences.",hint:"For D&C recurrences.",level:"intermediate",codeExample:"// T(n) = aT(n/b) + f(n)"},{question:"What are the three cases of the Master Theorem?",shortAnswer:"Case 1: f(n)=O(n^(log_b a-ε)) → Θ(n^(log_b a)); Case 2: f(n)=Θ(n^(log_b a)) → Θ(n^(log_b a)·log n); Case 3: f(n)=Ω(n^(log_b a+ε)) → Θ(f(n)).",explanation:"Compare f(n) with n^(log_b a) to determine the complexity.",hint:"Three cases.",level:"advanced",codeExample:"// Compare f(n) with n^(log_b a)"},{question:"What is the recursion tree method?",shortAnswer:"A visual method that draws a tree of recursive calls and sums the work at each level.",explanation:"It helps visualize how work accumulates across levels.",hint:"Draw and sum.",level:"intermediate",codeExample:"// Sum work at each level"},{question:"What is the space complexity of a recursive algorithm?",shortAnswer:"O(depth) — the maximum depth of the recursion stack.",explanation:"Each recursive call adds a frame to the stack, consuming memory.",hint:"Recursion depth.",level:"basic",codeExample:"// O(depth) space"},{question:"What is the space complexity of recursive factorial?",shortAnswer:"O(n) — recursion depth is n.",explanation:"Each call adds a frame until the base case is reached.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is the space complexity of recursive binary search?",shortAnswer:"O(log n) — recursion depth is log₂(n).",explanation:"The depth is logarithmic because the input is halved each time.",hint:"Depth = log n.",level:"intermediate",codeExample:"// O(log n) space"},{question:"What is the space complexity of recursive merge sort?",shortAnswer:"O(n) for the auxiliary array + O(log n) for the stack = O(n).",explanation:"The auxiliary array dominates the space usage.",hint:"Auxiliary array.",level:"intermediate",codeExample:"// O(n) space"},{question:"What is the substitution method for solving recurrences?",shortAnswer:"Guess the solution and prove it by induction.",explanation:"You guess T(n) = O(g(n)) and then prove it satisfies the recurrence.",hint:"Guess and verify.",level:"advanced",codeExample:"// Guess T(n) = O(n), then prove"},{question:"What is the iteration method for solving recurrences?",shortAnswer:"Expand the recurrence repeatedly until a pattern emerges.",explanation:"Write T(n) in terms of T(n-1), then T(n-2), until reaching the base case.",hint:"Expand to find pattern.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1 = T(n-2) + 2 = ..."},{question:"How do you identify linear recursion?",shortAnswer:"The recurrence has only one recursive call: T(n) = T(n-1) + O(1).",explanation:"Linear recursion forms a chain of calls.",hint:"One call.",level:"basic",codeExample:"// factorial: T(n) = T(n-1) + O(1)"},{question:"How do you identify binary recursion?",shortAnswer:"The recurrence has two recursive calls: T(n) = T(n-1) + T(n-2) + O(1).",explanation:"Binary recursion branches into two calls.",hint:"Two calls.",level:"intermediate",codeExample:"// Fibonacci: T(n) = T(n-1) + T(n-2) + O(1)"},{question:"How do you identify divide-and-conquer recursion?",shortAnswer:"The recurrence is T(n) = a·T(n/b) + f(n) with b > 1.",explanation:"The input is divided into smaller subproblems.",hint:"Divide and conquer.",level:"intermediate",codeExample:"// Merge sort: T(n) = 2T(n/2) + O(n)"},{question:"What is overlapping subproblems in recursion?",shortAnswer:"When the same subproblem is solved multiple times, as in naive Fibonacci.",explanation:"Memoization can avoid recomputation.",hint:"Repeated work.",level:"intermediate",codeExample:"// Fibonacci recomputes fib(2) many times"},{question:"How does memoization improve recursive algorithms?",shortAnswer:"It stores results of subproblems, reducing time from exponential to polynomial.",explanation:"Each subproblem is computed only once.",hint:"Caching.",level:"intermediate",codeExample:"// memo[n] = fib(n)"},{question:"What is tail recursion?",shortAnswer:"A recursive function where the recursive call is the last operation.",explanation:"Tail recursion can be optimized by the compiler to avoid stack growth.",hint:"Last operation.",level:"advanced",codeExample:"// tailFactorial(n, acc) = tailFactorial(n-1, acc*n)"},{question:"Can all recursive algorithms be made iterative?",shortAnswer:"Yes, using an explicit stack, but some recursive solutions are more elegant.",explanation:"Recursion can always be converted to iteration with a stack.",hint:"Use explicit stack.",level:"advanced",codeExample:"// Iterative stack replaces recursion"},{question:"What is the recurrence for the Euclidean algorithm (GCD)?",shortAnswer:"T(a,b) = T(b, a mod b) + O(1), T(x,0) = O(1)",explanation:"Each step reduces the numbers using modulo.",hint:"Modulo reduction.",level:"advanced",codeExample:"// gcd(a,b) = gcd(b, a%b)"},{question:"What is the time complexity of the Euclidean algorithm?",shortAnswer:"O(log min(a,b)) — logarithmic time.",explanation:"The numbers decrease exponentially, so steps are logarithmic.",hint:"Logarithmic.",level:"advanced",codeExample:"// O(log min(a,b))"},{question:"What is the recurrence for quicksort in the worst case?",shortAnswer:"T(n) = T(n-1) + O(n), T(1) = O(1)",explanation:"When the pivot is always the smallest or largest, one partition is empty.",hint:"Unbalanced.",level:"intermediate",codeExample:"// T(n) = T(n-1) + n"},{question:"What is the recurrence for quicksort in the average case?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"On average, the pivot splits the array roughly in half.",hint:"Balanced partitions.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the time complexity of the Tower of Hanoi?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"T(n) = 2T(n-1) + O(1) solves to O(2ⁿ).",hint:"Doubling each level.",level:"intermediate",codeExample:"// Tower of Hanoi O(2ⁿ)"},{question:"What is the recurrence for finding the maximum in an array using divide and conquer?",shortAnswer:"T(n) = 2T(n/2) + O(1), T(1) = O(1)",explanation:"Two calls on halves, constant work to compare.",hint:"Divide and conquer.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + 1"},{question:"What is the time complexity of divide-and-conquer max?",shortAnswer:"O(n) — linear time.",explanation:"T(n) = 2T(n/2) + O(1) solves to O(n) by Master Theorem Case 1.",hint:"O(n).",level:"advanced",codeExample:"// O(n)"},{question:"What is the recurrence for binary search on a rotated sorted array?",shortAnswer:"T(n) = T(n/2) + O(1) — still O(log n).",explanation:"Modified binary search still halves the search space.",hint:"Still logarithmic.",level:"advanced",codeExample:"// O(log n)"},{question:"What is the Master Theorem case for T(n) = 2T(n/2) + n?",shortAnswer:"Case 2: a=2, b=2, f(n)=n = Θ(n^(log_b a)) → Θ(n log n).",explanation:"f(n) matches n^(log_b a), so the solution is Θ(n log n).",hint:"Case 2.",level:"advanced",codeExample:"// Θ(n log n)"},{question:"What is the Master Theorem case for T(n) = 4T(n/2) + n?",shortAnswer:"Case 1: a=4, b=2, f(n)=n, log_b a = 2. f(n)=O(n^(2-ε)) → Θ(n²).",explanation:"The work is dominated by the leaves.",hint:"Case 1.",level:"advanced",codeExample:"// Θ(n²)"},{question:"What is the Master Theorem case for T(n) = T(n/2) + n²?",shortAnswer:"Case 3: a=1, b=2, f(n)=n², log_b a = 0. f(n)=Ω(n^(0+ε)) → Θ(n²).",explanation:"The work is dominated by the root.",hint:"Case 3.",level:"advanced",codeExample:"// Θ(n²)"}],O=()=>{const[a,l]=c.useState("overview"),t="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",s=n=>`animate-[fadeSlideUp_0.5s_ease-out_${n*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(t,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 31"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Advanced Analysis"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Analyzing Recursive Algorithms (Advanced)"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["A comprehensive guide to analyzing recursive algorithms — from writing recurrences to applying the",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:" Master Theorem"})," and",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:" recursion trees"}),"."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(n=>e.jsxs("button",{onClick:()=>l(n),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===n?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[n==="overview"&&"📖 Overview",n==="code"&&"☕ Code Examples",n==="faq"&&"❓ FAQ"]},n))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," The Art of Analyzing Recursive Algorithms"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["Analyzing recursive algorithms is a ",e.jsx("strong",{children:"systematic process"})," that combines:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Writing recurrence relations:"})," Expressing T(n) in terms of smaller subproblems."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Choosing the right solution method:"})," Substitution, iteration, recursion tree, or Master Theorem."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Considering both time and space:"})," The recursion stack consumes O(depth) memory."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Identifying the type of recursion:"})," Linear, binary, multiple, tail, or divide-and-conquer."]})]}),e.jsxs("p",{children:["In this topic, we'll build on the foundations from Topics 16-18 and 53-57 to provide a",e.jsx("strong",{children:"complete framework"})," for analyzing any recursive algorithm."]})]})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," The Analysis Framework"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"Step 1: Write the Recurrence",desc:"Identify T(n) in terms of T(smaller) + work(n). Include the base case.",icon:"📝"},{step:"Step 2: Identify the Recursion Type",desc:"Is it linear (T(n-1)), divide-and-conquer (T(n/2)), or branching (2T(n/2))?",icon:"🔍"},{step:"Step 3: Choose a Solution Method",desc:"Master Theorem (if applicable), recursion tree, substitution, or iteration.",icon:"🎯"},{step:"Step 4: Solve and Verify",desc:"Solve the recurrence and verify with small values of n.",icon:"✅"},{step:"Step 5: Analyze Space Complexity",desc:"Count the maximum recursion depth and any auxiliary memory.",icon:"💾"},{step:"Step 6: Document and Optimize",desc:"Consider tail recursion, memoization, or iterative alternatives.",icon:"⚡"}].map((n,i)=>e.jsxs("div",{className:r(s(i),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:n.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:n.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Cheat Sheet"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"Recurrence"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Recursion Type"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Solution"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Example"})]})}),e.jsx("tbody",{children:[["T(n) = T(n-1) + O(1)","Linear","O(n)","Factorial"],["T(n) = T(n-1) + O(n)","Linear","O(n²)","Selection Sort"],["T(n) = T(n/2) + O(1)","Divide & Conquer","O(log n)","Binary Search"],["T(n) = T(n/2) + O(n)","Divide & Conquer","O(n)","Find Max (D&C)"],["T(n) = 2T(n/2) + O(1)","Binary","O(n)","Tree Traversal"],["T(n) = 2T(n/2) + O(n)","Divide & Conquer","O(n log n)","Merge Sort"],["T(n) = 2T(n/2) + O(n log n)","Divide & Conquer","O(n log² n)","Special Case"],["T(n) = T(n-1) + T(n-2) + O(1)","Binary (overlap)","O(2ⁿ)","Naive Fibonacci"],["T(n) = 2T(n-1) + O(1)","Binary (overlap)","O(2ⁿ)","Tower of Hanoi"],["T(n) = 3T(n/3) + O(n)","Divide & Conquer","O(n log n)","3-way Merge Sort"],["T(n) = 4T(n/2) + O(n)","Divide & Conquer","O(n²)","Strassen-like"],["T(n) = T(n-1) + T(n-2) + O(n)","Binary (overlap)","O(n·2ⁿ)","Modified Fibonacci"]].map(([n,i,m,x],u)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-mono text-indigo-600 dark:text-indigo-400",children:n}),e.jsx("td",{className:"px-4 py-2 text-gray-600 dark:text-gray-400",children:i}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:m}),e.jsx("td",{className:"px-4 py-2 text-gray-600 dark:text-gray-400",children:x})]},u))})]})})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Recursion Tree Types"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Recursion tree types",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow31",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"100",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Linear: O(n)"}),e.jsx("circle",{cx:"100",cy:"40",r:"12",fill:"#818cf8"}),e.jsx("line",{x1:"100",y1:"52",x2:"100",y2:"70",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"100",cy:"80",r:"10",fill:"#34d399"}),e.jsx("line",{x1:"100",y1:"90",x2:"100",y2:"110",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"100",cy:"120",r:"8",fill:"#f472b6"}),e.jsx("text",{x:"100",y:"150",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"…"}),e.jsx("text",{x:"300",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Binary: O(n)"}),e.jsx("circle",{cx:"300",cy:"40",r:"12",fill:"#818cf8"}),e.jsx("line",{x1:"300",y1:"52",x2:"280",y2:"70",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"300",y1:"52",x2:"320",y2:"70",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"280",cy:"80",r:"10",fill:"#34d399"}),e.jsx("circle",{cx:"320",cy:"80",r:"10",fill:"#34d399"}),e.jsx("line",{x1:"280",y1:"90",x2:"270",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"280",y1:"90",x2:"290",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"320",y1:"90",x2:"310",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"320",y1:"90",x2:"330",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"270",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"290",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"310",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"330",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("text",{x:"550",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Divide & Conquer: O(n log n)"}),e.jsx("circle",{cx:"550",cy:"40",r:"12",fill:"#818cf8"}),e.jsx("line",{x1:"550",y1:"52",x2:"520",y2:"70",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"52",x2:"580",y2:"70",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"520",cy:"80",r:"10",fill:"#34d399"}),e.jsx("circle",{cx:"580",cy:"80",r:"10",fill:"#34d399"}),e.jsx("line",{x1:"520",y1:"90",x2:"505",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"520",y1:"90",x2:"535",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"580",y1:"90",x2:"565",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"580",y1:"90",x2:"595",y2:"105",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"505",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"535",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"565",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("circle",{cx:"595",cy:"115",r:"7",fill:"#f472b6"}),e.jsx("text",{x:"400",y:"180",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Each node represents a recursive call. The shape determines the complexity."}),e.jsx("text",{x:"400",y:"200",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Linear = chain, Binary = balanced tree, D&C = full tree with O(n) work per level."}),e.jsx("text",{x:"400",y:"235",textAnchor:"middle",fontSize:"11",fill:"#f87171",children:"⚠️ Overlapping subproblems (like Fibonacci) → use memoization!"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Different recursion structures lead to different complexities. The key is to identify the pattern and choose the right solution method."})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always include the base case in the recurrence",desc:"T(0) = O(1) or T(1) = O(1) is essential for solving."},{tip:"Use the Master Theorem when applicable",desc:"For T(n) = a·T(n/b) + f(n), it provides a direct solution."},{tip:"Draw the recursion tree",desc:"Visualizing the tree helps identify the pattern of work."},{tip:"Check for overlapping subproblems",desc:"If subproblems repeat, use memoization to reduce exponential time."}].map((n,i)=>e.jsxs("div",{className:r(s(i+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",n.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case in the recurrence:"})," The recurrence is incomplete without T(0) = O(1) or T(1) = O(1)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the number of calls with the work per call:"})," Fibonacci has 2ⁿ calls, but each call does O(1) work → total O(2ⁿ). Merge sort has 2ᵏ calls at each level, each does O(n) work per level → total O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misapplying the Master Theorem:"})," The Master Theorem only applies to recurrences of the form T(n) = a·T(n/b) + f(n). Check the conditions before using it."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the recursion stack in space analysis:"})," Recursive algorithms use O(depth) memory on the stack, which can be significant."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not checking for overlapping subproblems:"})," Some recurrences have overlapping subproblems (like Fibonacci) that can be optimized with memoization.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Tuhina"})," once analyzed Fibonacci as O(2ⁿ) and didn't realize that memoization would make it O(n). She learned to always check for overlapping subproblems."]})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Always document the recurrence"})," in comments before the recursive function."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use multiple methods to verify"})," — cross-check your solution with recursion trees and the Master Theorem."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Consider iterative alternatives"})," when the recursion depth is large."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use memoization"})," for overlapping subproblems to reduce exponential time to polynomial."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for any recursive algorithm?","✅ Can you identify the recursion type (linear, binary, D&C)?","✅ Do you know which solution method to apply?","✅ Can you use the Master Theorem correctly?","✅ Can you draw and analyze a recursion tree?","✅ Can you analyze both time and space complexity?"].map((n,i)=>e.jsx("div",{className:r(s(i+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:n},i))})]}),e.jsxs("section",{className:r(t,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a recursive function that makes 2 calls on half the input (like merge sort), the recurrence is T(n) = 2T(n/2) + O(n). This solves to O(n log n) by the Master Theorem."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the function makes 3 calls on one-third of the input? The recurrence is T(n) = 3T(n/3) + O(n), which also solves to O(n log n). The base doesn't matter!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a recursive algorithm to process student records. If it splits the records into two halves and processes each, the recurrence is T(n) = 2T(n/2) + O(n). This is O(n log n) — efficient for thousands of records."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recurrence Review — Writing and Solving"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Reviews how to write recurrences for different recursive algorithms and solve them."}),e.jsx(o,{fileModule:v,title:"RecurrenceReview.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Master Theorem — Applied to Real Algorithms"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Applies the Master Theorem to common recursive algorithms like merge sort and binary search."}),e.jsx(o,{fileModule:T,title:"MasterTheoremExamples.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursion Tree Method — Visual Analysis"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Demonstrates the recursion tree method for solving recurrences step by step."}),e.jsx(o,{fileModule:w,title:"RecursionTreeMethod.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Advanced Recursive Analysis — Complete Examples"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Complete analysis of multiple recursive algorithms with full recurrence, solution, and complexity."}),e.jsx(o,{fileModule:k,title:"AdvancedRecursiveAnalysis.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:r(t,"space-y-4"),children:e.jsx(d,{title:"Analyzing Recursive Algorithms (Advanced) — FAQs",questions:j})})]}),e.jsx("div",{className:r(t,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:"Analyzing recursive algorithms is a skill that improves with practice. I emphasize the systematic approach: write the recurrence first, identify the pattern, then apply the right solution method. The Master Theorem is a powerful tool, but I remind students that it has conditions — don't use it blindly. The recursion tree method is more general and builds intuition. Also, space complexity is often overlooked: recursion uses the stack, so depth matters. Finally, always check for overlapping subproblems — memoization can turn exponential time into linear. With practice, students will be able to analyze any recursive algorithm they encounter."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 31 · Analyzing Recursive Algorithms (Advanced) · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Demonstrates different recurrence types with code examples.\r
 * Each method shows a different recurrence pattern.\r
 */\r
public class RecurrenceTypes {\r
    public static void main(String[] args) {\r
        System.out.println("=== Recurrence Types ===\\n");\r
\r
        // 1. Linear Recursion: T(n) = T(n-1) + O(1)\r
        System.out.println("1. Linear Recursion");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)");\r
        System.out.println("   Solution: O(n)");\r
        System.out.println("   factorial(5) = " + factorial(5) + "\\n");\r
\r
        // 2. Divide & Conquer (Balanced): T(n) = 2T(n/2) + O(n)\r
        System.out.println("2. Divide & Conquer (Balanced)");\r
        System.out.println("   Recurrence: T(n) = 2T(n/2) + O(n), T(1) = O(1)");\r
        System.out.println("   Solution: O(n log n)");\r
        int[] arr = {38, 27, 43, 3, 9, 82, 10};\r
        mergeSort(arr, 0, arr.length-1);\r
        System.out.print("   Sorted: ");\r
        for (int x : arr) System.out.print(x + " ");\r
        System.out.println("\\n");\r
\r
        // 3. Divide & Conquer (Unbalanced): T(n) = T(n-1) + O(n)\r
        System.out.println("3. Divide & Conquer (Unbalanced)");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + O(n), T(1) = O(1)");\r
        System.out.println("   Solution: O(n²)");\r
        System.out.println("   selectionSort on array of size 5 (conceptual)");\r
        int[] data = {5, 4, 3, 2, 1};\r
        selectionSort(data);\r
        System.out.print("   Sorted: ");\r
        for (int x : data) System.out.print(x + " ");\r
        System.out.println("\\n");\r
\r
        // 4. Binary Recursion: T(n) = T(n-1) + T(n-2) + O(1)\r
        System.out.println("4. Binary Recursion");\r
        System.out.println("   Recurrence: T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)");\r
        System.out.println("   Solution: O(2ⁿ)");\r
        System.out.println("   fib(6) = " + fib(6) + "\\n");\r
\r
        // 5. Multiple Recursion: T(n) = 3T(n/3) + O(n)\r
        System.out.println("5. Multiple Recursion");\r
        System.out.println("   Recurrence: T(n) = 3T(n/3) + O(n), T(1) = O(1)");\r
        System.out.println("   Solution: O(n log n)");\r
        System.out.println("   3-way merge sort (conceptual) -> O(n log n)");\r
    }\r
\r
    // Linear: T(n) = T(n-1) + O(1) → O(n)\r
    public static int factorial(int n) {\r
        if (n <= 1) return 1;\r
        return n * factorial(n - 1);\r
    }\r
\r
    // Divide & Conquer: T(n) = 2T(n/2) + O(n) → O(n log n)\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    // Unbalanced D&C: T(n) = T(n-1) + O(n) → O(n²)\r
    public static void selectionSort(int[] arr) {\r
        int n = arr.length;\r
        for (int i = 0; i < n - 1; i++) {\r
            int minIdx = i;\r
            for (int j = i + 1; j < n; j++) {\r
                if (arr[j] < arr[minIdx]) minIdx = j;\r
            }\r
            int temp = arr[i];\r
            arr[i] = arr[minIdx];\r
            arr[minIdx] = temp;\r
        }\r
    }\r
\r
    // Binary: T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
    public static int fib(int n) {\r
        if (n <= 1) return n;\r
        return fib(n - 1) + fib(n - 2);\r
    }\r
}`,N=`/**\r
 * Shows how to write recurrences from recursive code, step by step.\r
 * Each method includes the recurrence in comments.\r
 */\r
public class WritingRecurrences {\r
    public static void main(String[] args) {\r
        System.out.println("=== Writing Recurrences ===\\n");\r
\r
        // Example 1: Factorial\r
        System.out.println("Example 1: Factorial");\r
        System.out.println("  Code: factorial(n) = n * factorial(n-1), base case n<=1");\r
        System.out.println("  Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)");\r
        System.out.println("  Solution: O(n)");\r
        System.out.println("  factorial(5) = " + factorial(5) + "\\n");\r
\r
        // Example 2: Binary Search\r
        System.out.println("Example 2: Binary Search");\r
        System.out.println("  Code: search(arr, target, low, high) = search on half");\r
        System.out.println("  Recurrence: T(n) = T(n/2) + O(1), T(1) = O(1)");\r
        System.out.println("  Solution: O(log n)");\r
        int[] arr = {1, 3, 5, 7, 9, 11};\r
        System.out.println("  binarySearch(7) = " + binarySearch(arr, 7, 0, arr.length-1) + "\\n");\r
\r
        // Example 3: Merge Sort\r
        System.out.println("Example 3: Merge Sort");\r
        System.out.println("  Code: mergeSort(arr, left, right) = mergeSort(left) + mergeSort(right) + merge");\r
        System.out.println("  Recurrence: T(n) = 2T(n/2) + O(n), T(1) = O(1)");\r
        System.out.println("  Solution: O(n log n)");\r
        int[] data = {38, 27, 43, 3, 9, 82, 10};\r
        mergeSort(data, 0, data.length-1);\r
        System.out.print("  Sorted: ");\r
        for (int x : data) System.out.print(x + " ");\r
        System.out.println("\\n");\r
\r
        // Example 4: Fibonacci\r
        System.out.println("Example 4: Fibonacci (naive)");\r
        System.out.println("  Code: fib(n) = fib(n-1) + fib(n-2), base cases n<=1");\r
        System.out.println("  Recurrence: T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)");\r
        System.out.println("  Solution: O(2ⁿ)");\r
        System.out.println("  fib(6) = " + fib(6) + "\\n");\r
\r
        // Example 5: Tower of Hanoi\r
        System.out.println("Example 5: Tower of Hanoi");\r
        System.out.println("  Code: hanoi(n) = hanoi(n-1) + 1 + hanoi(n-1)");\r
        System.out.println("  Recurrence: T(n) = 2T(n-1) + O(1), T(1) = O(1)");\r
        System.out.println("  Solution: O(2ⁿ)");\r
        System.out.println("  hanoi(3) moves = " + hanoi(3, 'A', 'C', 'B') + "\\n");\r
\r
        // Example 6: D&C Max\r
        System.out.println("Example 6: Divide & Conquer Max");\r
        System.out.println("  Code: max(arr, left, right) = max(max(left), max(right))");\r
        System.out.println("  Recurrence: T(n) = 2T(n/2) + O(1), T(1) = O(1)");\r
        System.out.println("  Solution: O(n)");\r
        int[] nums = {3, 7, 2, 9, 5, 1, 8, 4, 6};\r
        System.out.println("  max of array = " + findMax(nums, 0, nums.length-1));\r
    }\r
\r
    // T(n) = T(n-1) + O(1) → O(n)\r
    public static int factorial(int n) {\r
        if (n <= 1) return 1;\r
        return n * factorial(n - 1);\r
    }\r
\r
    // T(n) = T(n/2) + O(1) → O(log n)\r
    public static int binarySearch(int[] arr, int target, int low, int high) {\r
        if (low > high) return -1;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == target) return mid;\r
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);\r
        return binarySearch(arr, target, low, mid - 1);\r
    }\r
\r
    // T(n) = 2T(n/2) + O(n) → O(n log n)\r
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
        int[] L = new int[n1];\r
        int[] R = new int[n2];\r
        System.arraycopy(arr, left, L, 0, n1);\r
        System.arraycopy(arr, mid + 1, R, 0, n2);\r
        int i = 0, j = 0, k = left;\r
        while (i < n1 && j < n2) {\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
\r
    // T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
    public static int fib(int n) {\r
        if (n <= 1) return n;\r
        return fib(n - 1) + fib(n - 2);\r
    }\r
\r
    // T(n) = 2T(n-1) + O(1) → O(2ⁿ)\r
    public static int hanoi(int n, char from, char to, char aux) {\r
        if (n == 1) return 1;\r
        int moves = hanoi(n - 1, from, aux, to);\r
        moves += 1;\r
        moves += hanoi(n - 1, aux, to, from);\r
        return moves;\r
    }\r
\r
    // T(n) = 2T(n/2) + O(1) → O(n)\r
    public static int findMax(int[] arr, int left, int right) {\r
        if (left == right) return arr[left];\r
        int mid = left + (right - left) / 2;\r
        int maxLeft = findMax(arr, left, mid);\r
        int maxRight = findMax(arr, mid + 1, right);\r
        return Math.max(maxLeft, maxRight);\r
    }\r
}`,A=`/**\r
 * Demonstrates common recurrence patterns and how to identify them.\r
 * Each method shows a pattern with its recurrence and solution.\r
 */\r
public class RecurrencePatterns {\r
    public static void main(String[] args) {\r
        System.out.println("=== Recurrence Patterns ===\\n");\r
\r
        // Pattern 1: Linear T(n) = T(n-1) + O(1) → O(n)\r
        System.out.println("Pattern 1: Linear");\r
        System.out.println("  T(n) = T(n-1) + O(1) → O(n)");\r
        System.out.println("  Example: Factorial, Sum of n numbers");\r
        System.out.println("  Code: returns n * factorial(n-1)\\n");\r
\r
        // Pattern 2: Linear with O(n) work T(n) = T(n-1) + O(n) → O(n²)\r
        System.out.println("Pattern 2: Linear with O(n) work");\r
        System.out.println("  T(n) = T(n-1) + O(n) → O(n²)");\r
        System.out.println("  Example: Selection Sort, Insertion Sort (worst)");\r
        System.out.println("  Code: for i from 0 to n find min and swap\\n");\r
\r
        // Pattern 3: Divide & Conquer (constant) T(n) = 2T(n/2) + O(1) → O(n)\r
        System.out.println("Pattern 3: Divide & Conquer (constant work)");\r
        System.out.println("  T(n) = 2T(n/2) + O(1) → O(n)");\r
        System.out.println("  Example: Tree Traversal, D&C Max");\r
        System.out.println("  Code: return max(max(left), max(right))\\n");\r
\r
        // Pattern 4: Divide & Conquer (linear) T(n) = 2T(n/2) + O(n) → O(n log n)\r
        System.out.println("Pattern 4: Divide & Conquer (linear work)");\r
        System.out.println("  T(n) = 2T(n/2) + O(n) → O(n log n)");\r
        System.out.println("  Example: Merge Sort, Quick Sort (avg)");\r
        System.out.println("  Code: mergeSort(left) + mergeSort(right) + merge\\n");\r
\r
        // Pattern 5: Divide & Conquer (quadratic) T(n) = 2T(n/2) + O(n²) → O(n²)\r
        System.out.println("Pattern 5: Divide & Conquer (quadratic work)");\r
        System.out.println("  T(n) = 2T(n/2) + O(n²) → O(n²)");\r
        System.out.println("  Example: Some matrix operations");\r
        System.out.println("  Code: combine with O(n²) work\\n");\r
\r
        // Pattern 6: Binary Recursion T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
        System.out.println("Pattern 6: Binary Recursion");\r
        System.out.println("  T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)");\r
        System.out.println("  Example: Naive Fibonacci");\r
        System.out.println("  Code: fib(n-1) + fib(n-2)\\n");\r
\r
        // Pattern 7: Exponential T(n) = 2T(n-1) + O(1) → O(2ⁿ)\r
        System.out.println("Pattern 7: Exponential");\r
        System.out.println("  T(n) = 2T(n-1) + O(1) → O(2ⁿ)");\r
        System.out.println("  Example: Tower of Hanoi");\r
        System.out.println("  Code: hanoi(n-1) + 1 + hanoi(n-1)\\n");\r
\r
        // Pattern 8: Logarithmic T(n) = T(n/2) + O(1) → O(log n)\r
        System.out.println("Pattern 8: Logarithmic");\r
        System.out.println("  T(n) = T(n/2) + O(1) → O(log n)");\r
        System.out.println("  Example: Binary Search");\r
        System.out.println("  Code: search in left or right half\\n");\r
\r
        // Pattern 9: Multiple Recursion T(n) = 3T(n/3) + O(n) → O(n log n)\r
        System.out.println("Pattern 9: Multiple Recursion");\r
        System.out.println("  T(n) = 3T(n/3) + O(n) → O(n log n)");\r
        System.out.println("  Example: 3-way Merge Sort");\r
        System.out.println("  Code: 3 recursive calls on thirds\\n");\r
\r
        // Summary table\r
        System.out.println("=== Summary ===");\r
        System.out.println("Pattern | Recurrence | Solution");\r
        System.out.println("Linear | T(n)=T(n-1)+O(1) | O(n)");\r
        System.out.println("Linear+O(n) | T(n)=T(n-1)+O(n) | O(n²)");\r
        System.out.println("D&C (const) | T(n)=2T(n/2)+O(1) | O(n)");\r
        System.out.println("D&C (linear) | T(n)=2T(n/2)+O(n) | O(n log n)");\r
        System.out.println("Binary | T(n)=T(n-1)+T(n-2)+O(1) | O(2ⁿ)");\r
        System.out.println("Exponential | T(n)=2T(n-1)+O(1) | O(2ⁿ)");\r
        System.out.println("Logarithmic | T(n)=T(n/2)+O(1) | O(log n)");\r
    }\r
}`,C=[{question:"What is a recurrence relation?",shortAnswer:"An equation that defines a sequence where each term is a function of previous terms.",explanation:"In algorithm analysis, it expresses T(n) in terms of T(smaller inputs) plus work done at each step.",hint:"It's like a formula for the runtime.",level:"basic",codeExample:"// T(n) = T(n-1) + O(1)"},{question:"What are the components of a recurrence relation?",shortAnswer:"Base case, recursive case (a·T(n/b)), and work per level (f(n)).",explanation:"The recurrence T(n) = a·T(n/b) + f(n) has all three components.",hint:"Base case, recursive calls, work.",level:"basic",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for recursive factorial?",shortAnswer:"T(n) = T(n-1) + O(1), T(0) = O(1)",explanation:"Each call does constant work and makes one recursive call on n-1.",hint:"One call per step.",level:"basic",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the recurrence for binary search?",shortAnswer:"T(n) = T(n/2) + O(1), T(1) = O(1)",explanation:"Each call halves the input and does constant work.",hint:"Divide by 2.",level:"basic",codeExample:"// T(n) = T(n/2) + 1"},{question:"What is the recurrence for merge sort?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Two recursive calls on half the input, plus O(n) work to merge.",hint:"Divide and conquer.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for naive Fibonacci?",shortAnswer:"T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"Each call makes two recursive calls on n-1 and n-2.",hint:"Two calls.",level:"intermediate",codeExample:"// T(n) = T(n-1) + T(n-2) + 1"},{question:"What is the recurrence for Tower of Hanoi?",shortAnswer:"T(n) = 2T(n-1) + O(1), T(1) = O(1)",explanation:"Each call moves n-1 disks twice, plus one move.",hint:"Two calls on n-1.",level:"advanced",codeExample:"// T(n) = 2T(n-1) + 1"},{question:"What is the base case in a recurrence?",shortAnswer:"The smallest input where recursion stops, usually T(0) = O(1) or T(1) = O(1).",explanation:"The base case terminates the recurrence and provides a starting point for the recursion.",hint:"Where the recursion ends.",level:"basic",codeExample:"// T(0) = 1, T(1) = 1"},{question:"What does the 'a' represent in T(n) = a·T(n/b) + f(n)?",shortAnswer:"The number of recursive calls made at each level.",explanation:"For merge sort, a=2 (two calls). For binary search, a=1 (one call).",hint:"Number of subproblems.",level:"intermediate",codeExample:"// a = 2 for merge sort"},{question:"What does the 'b' represent in T(n) = a·T(n/b) + f(n)?",shortAnswer:"The factor by which the input size is divided.",explanation:"For merge sort, b=2 (input is split in half).",hint:"Division factor.",level:"intermediate",codeExample:"// b = 2 for merge sort"},{question:"What does f(n) represent in a recurrence?",shortAnswer:"The work done at each recursive call (combining results, merging, etc.).",explanation:"For merge sort, f(n) = O(n) for merging. For binary search, f(n) = O(1).",hint:"Work per level.",level:"intermediate",codeExample:"// f(n) = n for merge sort"},{question:"What is the solution to T(n) = T(n-1) + O(1)?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence expands to T(n) = T(0) + n, which is O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the solution to T(n) = T(n/2) + O(1)?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The recurrence expands to T(n) = T(1) + log₂(n), which is O(log n).",hint:"Logarithmic.",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the solution to T(n) = 2T(n/2) + O(n)?",shortAnswer:"O(n log n) — linearithmic.",explanation:"The Master Theorem Case 2 gives O(n log n).",hint:"n log n.",level:"intermediate",codeExample:"// O(n log n)"},{question:"What is the solution to T(n) = 2T(n/2) + O(1)?",shortAnswer:"O(n) — linear.",explanation:"Master Theorem Case 1: a=2, b=2, log_b a = 1, f(n)=O(1) → O(n).",hint:"Linear.",level:"advanced",codeExample:"// O(n)"},{question:"What is the solution to T(n) = T(n-1) + T(n-2) + O(1)?",shortAnswer:"O(2ⁿ) — exponential.",explanation:"The recurrence has characteristic equation r² = r + 1, leading to exponential growth.",hint:"Exponential.",level:"advanced",codeExample:"// O(2ⁿ)"},{question:"What is the solution to T(n) = 2T(n-1) + O(1)?",shortAnswer:"O(2ⁿ) — exponential.",explanation:"The recurrence doubles the number of calls at each level.",hint:"Doubling each level.",level:"advanced",codeExample:"// O(2ⁿ)"},{question:"What is linear recursion?",shortAnswer:"A recurrence with only one recursive call: T(n) = T(n-1) + O(1).",explanation:"Forms a chain of calls, like factorial.",hint:"One call.",level:"basic",codeExample:"// factorial: T(n) = T(n-1) + O(1)"},{question:"What is binary recursion?",shortAnswer:"A recurrence with two recursive calls: T(n) = T(n-1) + T(n-2) + O(1).",explanation:"Branches into two calls, like naive Fibonacci.",hint:"Two calls.",level:"intermediate",codeExample:"// Fibonacci: T(n) = T(n-1) + T(n-2) + O(1)"},{question:"What is divide-and-conquer recursion?",shortAnswer:"A recurrence of the form T(n) = a·T(n/b) + f(n) where b > 1.",explanation:"The input is divided into smaller subproblems, like merge sort.",hint:"Divide and conquer.",level:"intermediate",codeExample:"// Merge sort: T(n) = 2T(n/2) + O(n)"},{question:"What is the recurrence for quicksort in the worst case?",shortAnswer:"T(n) = T(n-1) + O(n), T(1) = O(1)",explanation:"When the pivot is always the smallest or largest, one partition is empty.",hint:"Unbalanced.",level:"advanced",codeExample:"// T(n) = T(n-1) + n"},{question:"What is the recurrence for quicksort in the average case?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"On average, the pivot splits the array roughly in half.",hint:"Balanced partitions.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for the Euclidean algorithm (GCD)?",shortAnswer:"T(a,b) = T(b, a mod b) + O(1), T(x,0) = O(1)",explanation:"Each step reduces the problem using the modulo operation.",hint:"Modulo reduction.",level:"advanced",codeExample:"// T(a,b) = T(b, a%b) + 1"},{question:"What is the solution to the Euclidean algorithm recurrence?",shortAnswer:"O(log min(a,b)) — logarithmic.",explanation:"The numbers decrease exponentially, so the number of steps is logarithmic.",hint:"Logarithmic.",level:"advanced",codeExample:"// O(log min(a,b))"},{question:"What is the recurrence for a recursive function that divides the input by 3 and makes 3 recursive calls?",shortAnswer:"T(n) = 3T(n/3) + O(1), T(1) = O(1)",explanation:"Three calls on one-third of the input.",hint:"a=3, b=3.",level:"advanced",codeExample:"// T(n) = 3T(n/3) + 1"},{question:"What is the solution to T(n) = 3T(n/3) + O(1)?",shortAnswer:"O(n) — linear.",explanation:"Master Theorem Case 1: a=3, b=3, log_b a = 1, f(n)=O(1) → O(n).",hint:"Linear.",level:"advanced",codeExample:"// O(n)"},{question:"What is the recurrence for finding the maximum in an array using divide and conquer?",shortAnswer:"T(n) = 2T(n/2) + O(1), T(1) = O(1)",explanation:"Two calls on halves, constant work to compare.",hint:"Divide and conquer.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + 1"},{question:"What is the time complexity of divide-and-conquer max?",shortAnswer:"O(n) — because T(n) = 2T(n/2) + O(1) solves to O(n).",explanation:"Master Theorem Case 1: a=2, b=2, log_b a = 1, f(n)=O(1) → O(n).",hint:"O(n).",level:"advanced",codeExample:"// O(n)"},{question:"What is the recurrence for a recursive function that makes one call on n/2 and does O(n) work?",shortAnswer:"T(n) = T(n/2) + O(n), T(1) = O(1)",explanation:"One call on half, O(n) work for combining.",hint:"One call.",level:"advanced",codeExample:"// T(n) = T(n/2) + n"},{question:"What is the solution to T(n) = T(n/2) + O(n)?",shortAnswer:"O(n) — because the work is dominated by the root.",explanation:"The geometric series sums to O(n).",hint:"Geometric series.",level:"advanced",codeExample:"// O(n)"},{question:"What is the recurrence for a recursive function that makes two calls on n/2 and does O(1) work?",shortAnswer:"T(n) = 2T(n/2) + O(1), T(1) = O(1)",explanation:"Two calls on half, constant work.",hint:"Two calls, constant work.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + 1"},{question:"What is the solution to T(n) = 2T(n/2) + O(1)?",shortAnswer:"O(n) — by Master Theorem Case 1.",explanation:"a=2, b=2, log_b a = 1, f(n)=O(1) → O(n).",hint:"O(n).",level:"advanced",codeExample:"// O(n)"}],E=()=>{const[a,l]=c.useState("overview"),t="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",s=n=>`animate-[fadeSlideUp_0.5s_ease-out_${n*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(t,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 32"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recurrence Relations"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Recurrence Relations (Advanced)"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["A deeper dive into ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"recurrence relations"})," — writing them, identifying patterns, and understanding the types of recurrences in recursive algorithms."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(n=>e.jsxs("button",{onClick:()=>l(n),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===n?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[n==="overview"&&"📖 Overview",n==="code"&&"☕ Code Examples",n==="faq"&&"❓ FAQ"]},n))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What Are Recurrence Relations?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["A ",e.jsx("strong",{children:"recurrence relation"})," is an equation that defines a sequence where each term is defined as a function of its preceding terms. In algorithm analysis, recurrence relations are used to express the time complexity ",e.jsx("strong",{children:"T(n)"})," of a recursive algorithm in terms of the input size ",e.jsx("strong",{children:"n"}),"."]}),e.jsxs("p",{children:["The general form of a recurrence is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = a · T(n/b) + f(n)"}),"where:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"a"})," = number of recursive calls"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"n/b"})," = size of each subproblem"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"f(n)"})," = work done at each level (excluding recursive calls)"]})]}),e.jsxs("p",{children:["In this topic, we'll learn how to ",e.jsx("strong",{children:"write"})," recurrence relations for any recursive algorithm and identify their ",e.jsx("strong",{children:"types"})," — a crucial skill for complexity analysis."]})]})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Components of a Recurrence"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"🎯",title:"Base Case",desc:"The smallest input where the recurrence stops. Usually T(0) = O(1) or T(1) = O(1).",example:"T(0) = 1, T(1) = 1"},{icon:"🔀",title:"Recursive Case",desc:"How T(n) relates to T(smaller input). Shows the number of subproblems and their sizes.",example:"T(n) = a·T(n/b) + f(n)"},{icon:"⚡",title:"Work per Level",desc:"The f(n) term — work done at each recursive call (combining results, merging, etc.).",example:"f(n) = O(n) for merge sort"},{icon:"📊",title:"Number of Subproblems",desc:"The 'a' in T(n) = a·T(n/b) + f(n). How many recursive calls are made.",example:"a = 2 for merge sort"}].map((n,i)=>e.jsxs("div",{className:r(s(i),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:n.icon}),e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:n.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1",children:n.example})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Types of Recurrences"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{type:"Linear Recurrence",desc:"One recursive call, reducing by 1 each time.",example:"T(n) = T(n-1) + O(1)",algorithm:"Factorial, Sum of n numbers"},{type:"Divide & Conquer (Balanced)",desc:"Two or more calls on half (or constant fraction) of the input.",example:"T(n) = 2T(n/2) + O(n)",algorithm:"Merge Sort"},{type:"Divide & Conquer (Unbalanced)",desc:"One call on n-1, one call on 0 (empty).",example:"T(n) = T(n-1) + O(n)",algorithm:"Quick Sort (worst case)"},{type:"Binary Recursion",desc:"Two recursive calls on smaller inputs (often n-1 and n-2).",example:"T(n) = T(n-1) + T(n-2) + O(1)",algorithm:"Naive Fibonacci"},{type:"Multiple Recursion",desc:"More than two recursive calls, often on smaller fractions.",example:"T(n) = 3T(n/3) + O(n)",algorithm:"3-way Merge Sort"},{type:"Tail Recursion",desc:"The recursive call is the last operation, can be optimized.",example:"T(n) = T(n-1) + O(1) (tail)",algorithm:"Tail Factorial"}].map((n,i)=>e.jsxs("div",{className:r(s(i+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:n.type}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc}),e.jsx("p",{className:"text-sm font-mono text-gray-500 dark:text-gray-500 mt-1",children:n.example}),e.jsxs("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-1",children:["Algorithm: ",n.algorithm]})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Recurrence Patterns"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Recurrence patterns",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow32",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"100",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Linear"}),e.jsx("rect",{x:"30",y:"40",width:"140",height:"25",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"100",y:"58",textAnchor:"middle",fontSize:"10",fill:"white",children:"T(n)"}),e.jsx("line",{x1:"100",y1:"65",x2:"100",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"50",y:"85",width:"100",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"100",y:"101",textAnchor:"middle",fontSize:"9",fill:"white",children:"T(n-1)"}),e.jsx("line",{x1:"100",y1:"107",x2:"100",y2:"120",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"60",y:"125",width:"80",height:"20",rx:"3",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"100",y:"140",textAnchor:"middle",fontSize:"8",fill:"white",children:"T(n-2)"}),e.jsx("text",{x:"100",y:"170",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"…"}),e.jsx("text",{x:"300",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Divide & Conquer"}),e.jsx("rect",{x:"230",y:"40",width:"140",height:"25",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"300",y:"58",textAnchor:"middle",fontSize:"10",fill:"white",children:"T(n)"}),e.jsx("line",{x1:"300",y1:"65",x2:"270",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"300",y1:"65",x2:"330",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"230",y:"85",width:"80",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"270",y:"101",textAnchor:"middle",fontSize:"9",fill:"white",children:"T(n/2)"}),e.jsx("rect",{x:"290",y:"85",width:"80",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"330",y:"101",textAnchor:"middle",fontSize:"9",fill:"white",children:"T(n/2)"}),e.jsx("text",{x:"300",y:"130",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"2T(n/2) + O(n)"}),e.jsx("text",{x:"550",y:"20",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Binary"}),e.jsx("rect",{x:"480",y:"40",width:"140",height:"25",rx:"4",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"550",y:"58",textAnchor:"middle",fontSize:"10",fill:"white",children:"T(n)"}),e.jsx("line",{x1:"550",y1:"65",x2:"520",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"65",x2:"580",y2:"80",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"480",y:"85",width:"80",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"520",y:"101",textAnchor:"middle",fontSize:"9",fill:"white",children:"T(n-1)"}),e.jsx("rect",{x:"540",y:"85",width:"80",height:"22",rx:"4",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"580",y:"101",textAnchor:"middle",fontSize:"9",fill:"white",children:"T(n-2)"}),e.jsx("text",{x:"550",y:"130",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"Two branches"}),e.jsx("text",{x:"400",y:"180",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"The recurrence pattern determines the complexity class."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Different recurrence patterns lead to different complexities. Identifying the pattern is the first step to solving the recurrence."})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How to Write a Recurrence"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"Step 1: Identify the input size"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"What is n? (array length, number of nodes, etc.)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"Step 2: Determine the base case"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"What's the smallest input? Usually T(0)=O(1) or T(1)=O(1)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"Step 3: Count the recursive calls and their sizes"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"How many calls (a)? What size (n/b)? This gives the a·T(n/b) term."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800",children:[e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-100",children:"Step 4: Determine the work at each call"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"The f(n) term — merging, comparing, combining results."})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"School Administration:"})," ","A school in ",e.jsx("strong",{children:"Barrackpore"})," processes student records. If they split the records into two groups and process each group, the recurrence is T(n) = 2T(n/2) + O(n). This is merge sort — O(n log n)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Library Search:"})," ","Finding a book in a sorted library catalog by repeatedly halving the search space: T(n) = T(n/2) + O(1) → O(log n)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Fibonacci in Nature:"})," ","The number of rabbit pairs follows the recurrence F(n) = F(n-1) + F(n-2) — the same as the naive Fibonacci algorithm. This recurrence is O(2ⁿ) without memoization."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," is arranging students in a line. If he recursively arranges n-1 students and then inserts the nth student, the recurrence is T(n) = T(n-1) + O(n) → O(n²)."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always include the base case",desc:"A recurrence without a base case is incomplete — you need to know where the recursion stops."},{tip:"Use consistent notation",desc:"T(n) for time, S(n) for space. Be consistent in your analysis."},{tip:"Check your recurrence with small n",desc:"Verify that the recurrence gives the correct values for n=1, 2, 3 to catch mistakes."},{tip:"Identify the pattern first",desc:"Before solving, identify if it's linear, D&C, or binary recursion. This guides the solution method."}].map((n,i)=>e.jsxs("div",{className:r(s(i+8),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",n.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," T(1) = O(1) must be stated; without it, the recurrence is incomplete."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the f(n) term:"})," The work done at each level matters. Merge sort is O(n log n) because f(n) = O(n); if f(n) were O(1), it would be O(n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misidentifying the number of recursive calls (a):"})," For binary search, a=1 (one call); for merge sort, a=2 (two calls)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the base case with the base of the logarithm:"})," T(n) = T(n/2) + O(1) has base 2, but T(n) = T(n/3) + O(1) has base 3 — both are O(log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not recognizing overlapping subproblems:"})," If the recurrence has overlapping subproblems (like Fibonacci), the simple recurrence may not be the most efficient way to analyze the algorithm — memoization changes the complexity.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once wrote the recurrence for Fibonacci as T(n) = T(n-1) + T(n-2) + O(1) and solved it to O(2ⁿ), but then used memoization and got O(n). She learned to distinguish between naive recursion and optimized recursion."]})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Always state the recurrence in comments"})," before the recursive function."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use consistent notation"})," — T(n) for time, S(n) for space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Check the recurrence with small values"})," to ensure it matches the algorithm."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Identify the type of recurrence"})," before choosing a solution method."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write a recurrence for a given recursive algorithm?","✅ Can you identify the base case in a recurrence?","✅ Do you know the difference between a = number of calls and n/b = subproblem size?","✅ Can you recognize the f(n) term (work at each level)?","✅ Can you identify the type of recurrence (linear, D&C, binary)?","✅ Can you write recurrences for common algorithms (factorial, binary search, merge sort)?"].map((n,i)=>e.jsx("div",{className:r(s(i+12),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:n},i))})]}),e.jsxs("section",{className:r(t,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a recursive function that splits the input in half and makes two recursive calls, what is the recurrence? What is the base case?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," If the function makes three recursive calls on one-third of the input, how does the recurrence change? What about the complexity?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has n students. If the principal splits them into two groups of n/2 and processes each group the same way, the recurrence is T(n) = 2T(n/2) + O(n) — like merge sort for processing student records."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recurrence Types — Identifying Patterns"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Demonstrates different recurrence types with code examples and their corresponding recurrences."}),e.jsx(o,{fileModule:S,title:"RecurrenceTypes.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Writing Recurrences — From Code to Recurrence"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Shows how to extract the recurrence from recursive code, step by step."}),e.jsx(o,{fileModule:N,title:"WritingRecurrences.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recurrence Patterns — Recognizing Common Forms"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Shows common recurrence patterns and how to identify them in code."}),e.jsx(o,{fileModule:A,title:"RecurrencePatterns.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:r(t,"space-y-4"),children:e.jsx(d,{title:"Recurrence Relations (Advanced) — FAQs",questions:C})})]}),e.jsx("div",{className:r(t,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:"Recurrence relations are the language of recursive algorithms. I emphasize that writing the recurrence is the first and most important step — once you have the recurrence, solving it is a mechanical process. I like to walk students through the process with simple examples first: factorial, sum, then binary search, then merge sort. The key is to identify the pattern: how many recursive calls? What size are the subproblems? What work is done at each level? Practice is key — have them write recurrences for different algorithms and identify the type (linear, D&C, binary). This builds intuition for the Master Theorem and recursion trees."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 32 · Recurrence Relations (Advanced) · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),q=`/**\r
 * Traces the recursion tree for naive Fibonacci.\r
 * Shows the exponential number of calls and overlapping subproblems.\r
 * Recurrence: T(n) = T(n-1) + T(n-2) + O(1) → O(2ⁿ)\r
 */\r
public class RecursionTreeFibonacci {\r
    private static int depth = 0;\r
    private static int maxDepth = 0;\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 5;\r
        callCount = 0;\r
        maxDepth = 0;\r
        depth = 0;\r
\r
        System.out.println("=== Fibonacci Recursion Tree ===");\r
        System.out.println("n = " + n);\r
        System.out.println("Tree structure: exponential with overlapping subproblems");\r
        System.out.println("Height = " + n);\r
        System.out.println("Number of nodes: O(2ⁿ)");\r
\r
        System.out.println("\\nTracing calls (showing recursion tree depth):");\r
        int result = fib(n);\r
        System.out.println("fib(" + n + ") = " + result);\r
        System.out.println("Total recursive calls: " + callCount);\r
        System.out.println("Maximum depth: " + maxDepth);\r
        System.out.println("Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show the explosion in calls\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            callCount = 0;\r
            fib(i);\r
            System.out.println("fib(" + i + ") calls: " + callCount);\r
        }\r
        System.out.println("For n=10, 2^10 = 1024, calls ≈ " + (int)(Math.pow(2, 10) - 1));\r
        System.out.println("This is exponential growth — O(2ⁿ).");\r
    }\r
\r
    public static int fib(int n) {\r
        depth++;\r
        callCount++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        String indent = "  ".repeat(depth - 1);\r
        System.out.println(indent + "fib(" + n + ")");\r
\r
        if (n <= 1) {\r
            depth--;\r
            return n;\r
        }\r
\r
        int result = fib(n - 1) + fib(n - 2);\r
        depth--;\r
        return result;\r
    }\r
}`,W=`/**\r
 * Traces the recursion tree for merge sort.\r
 * Shows the balanced tree with O(n) work per level.\r
 * Recurrence: T(n) = 2T(n/2) + O(n) → O(n log n)\r
 */\r
public class RecursionTreeMergeSort {\r
    private static int depth = 0;\r
    private static int maxDepth = 0;\r
    private static int mergeCalls = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {38, 27, 43, 3, 9, 82, 10, 15};\r
        int n = arr.length;\r
\r
        System.out.println("=== Merge Sort Recursion Tree ===");\r
        System.out.println("n = " + n);\r
        System.out.println("Tree structure: full binary tree, each level does n work");\r
        System.out.println("Height = log₂(" + n + ") = " + (int)(Math.log(n)/Math.log(2)));\r
        System.out.println("Each level does O(n) work");\r
        System.out.println("Total: n * (log₂(n) + 1) = O(n log n)");\r
\r
        System.out.println("\\nTracing calls (showing tree structure):");\r
        mergeCalls = 0;\r
        depth = 0;\r
        maxDepth = 0;\r
        mergeSort(arr, 0, arr.length - 1);\r
        System.out.println("Total merge calls: " + mergeCalls);\r
        System.out.println("Maximum depth: " + maxDepth);\r
\r
        System.out.print("\\nSorted array: ");\r
        for (int x : arr) System.out.print(x + " ");\r
        System.out.println();\r
        System.out.println("Time: O(n log n), Space: O(n)");\r
    }\r
\r
    public static void mergeSort(int[] arr, int left, int right) {\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        String indent = "  ".repeat(depth - 1);\r
        System.out.println(indent + "mergeSort(" + left + ", " + right + ")");\r
\r
        if (left < right) {\r
            int mid = left + (right - left) / 2;\r
            System.out.println(indent + "  split at " + mid);\r
            mergeSort(arr, left, mid);\r
            mergeSort(arr, mid + 1, right);\r
            mergeCalls++;\r
            System.out.println(indent + "  merge(" + left + ", " + mid + ", " + right + ")");\r
            merge(arr, left, mid, right);\r
        }\r
        depth--;\r
    }\r
\r
    public static void merge(int[] arr, int left, int mid, int right) {\r
        // Simplified merge for demonstration\r
        int[] temp = new int[right - left + 1];\r
        int i = left, j = mid + 1, k = 0;\r
        while (i <= mid && j <= right) {\r
            if (arr[i] <= arr[j]) temp[k++] = arr[i++];\r
            else temp[k++] = arr[j++];\r
        }\r
        while (i <= mid) temp[k++] = arr[i++];\r
        while (j <= right) temp[k++] = arr[j++];\r
        System.arraycopy(temp, 0, arr, left, temp.length);\r
    }\r
}`,R=`/**\r
 * A generic analysis tool for recursion trees.\r
 * Simulates different recurrences and computes work per level.\r
 */\r
public class RecursionTreeAnalysis {\r
    public static void main(String[] args) {\r
        System.out.println("=== Recursion Tree Analysis ===\\n");\r
\r
        // 1. T(n) = 2T(n/2) + n\r
        System.out.println("1. T(n) = 2T(n/2) + n");\r
        analyze(16, 2, 2, 16);\r
\r
        // 2. T(n) = 2T(n/2) + 1\r
        System.out.println("\\n2. T(n) = 2T(n/2) + 1");\r
        analyze(16, 2, 2, 1);\r
\r
        // 3. T(n) = T(n/2) + 1\r
        System.out.println("\\n3. T(n) = T(n/2) + 1");\r
        analyze(16, 1, 2, 1);\r
\r
        // 4. T(n) = 4T(n/2) + n\r
        System.out.println("\\n4. T(n) = 4T(n/2) + n");\r
        analyze(16, 4, 2, 16);\r
\r
        // 5. T(n) = T(n-1) + n (linear chain)\r
        System.out.println("\\n5. T(n) = T(n-1) + n");\r
        analyzeLinear(5);\r
    }\r
\r
    /**\r
     * Analyzes a divide-and-conquer recurrence: T(n) = a*T(n/b) + f(n)\r
     * Simulates the tree up to a given n (must be a power of b).\r
     */\r
    public static void analyze(int n, int a, int b, int fWork) {\r
        System.out.println("  n = " + n + ", a = " + a + ", b = " + b + ", f(n) = " + fWork);\r
        int levels = (int)(Math.log(n) / Math.log(b)) + 1;\r
        System.out.println("  Number of levels: " + levels);\r
        System.out.println("  Level\\tNodes\\tWork per node\\tTotal work");\r
\r
        int totalWork = 0;\r
        int nodes = 1;\r
        int size = n;\r
        for (int level = 0; level < levels; level++) {\r
            int workPerNode = (size == 1) ? fWork : (int)(fWork * ((double)n / size));\r
            int totalAtLevel = nodes * workPerNode;\r
            totalWork += totalAtLevel;\r
            System.out.printf("  %d\\t%d\\t%d\\t\\t%d\\n", level, nodes, workPerNode, totalAtLevel);\r
            nodes *= a;\r
            size /= b;\r
        }\r
        System.out.println("  Total work = " + totalWork + " (estimated O(n log n) for the first case)");\r
        System.out.println("  Complexity: " + getComplexity(a, b, fWork, n));\r
    }\r
\r
    /**\r
     * Analyzes a linear recurrence: T(n) = T(n-1) + f(n)\r
     */\r
    public static void analyzeLinear(int n) {\r
        System.out.println("  T(n) = T(n-1) + n (linear chain)");\r
        System.out.println("  Level\\tWork at this level");\r
        int total = 0;\r
        for (int i = n; i >= 1; i--) {\r
            total += i;\r
            System.out.println("  " + (n - i) + "\\t" + i);\r
        }\r
        System.out.println("  Total work = " + total + " = O(n²)");\r
    }\r
\r
    public static String getComplexity(int a, int b, int f, int n) {\r
        double logBase = Math.log(a) / Math.log(b);\r
        double fPower = Math.log(f) / Math.log(n);\r
        if (fPower < logBase) {\r
            return "Θ(n^" + logBase + ")";\r
        } else if (fPower == logBase) {\r
            return "Θ(n^" + logBase + " log n)";\r
        } else {\r
            return "Θ(f(n))";\r
        }\r
    }\r
}`,M=[{question:"What is the recursion tree method?",shortAnswer:"A visual approach to solving recurrence relations by drawing a tree of recursive calls.",explanation:"Each node represents a subproblem, and the total work is the sum of work at all levels.",hint:"Think of a tree of calls.",level:"basic",codeExample:"// Draw tree, sum work per level"},{question:"How do you find the work at each level of a recursion tree?",shortAnswer:"Multiply the number of nodes at that level by the work per node.",explanation:"For level k, there are aᵏ nodes, each doing f(n/bᵏ) work.",hint:"Count nodes × work per node.",level:"intermediate",codeExample:"// Work at level k = aᵏ · f(n/bᵏ)"},{question:"How do you find the total work from a recursion tree?",shortAnswer:"Sum the work at each level from root to leaves.",explanation:"T(n) = Σ_{k=0}^{log_b n} aᵏ · f(n/bᵏ).",hint:"Sum across all levels.",level:"intermediate",codeExample:"// Total = sum of work at all levels"},{question:"What is the height of a recursion tree for T(n) = T(n/2) + O(1)?",shortAnswer:"log₂(n) — logarithmic height.",explanation:"The tree divides by 2 each level, so height = log₂(n).",hint:"Divide by 2 each level.",level:"basic",codeExample:"// Height = log₂(n)"},{question:"What is the height of a recursion tree for T(n) = T(n-1) + O(1)?",shortAnswer:"n — linear height.",explanation:"The tree decreases by 1 each level, so height = n.",hint:"Decrease by 1.",level:"basic",codeExample:"// Height = n"},{question:"For T(n) = 2T(n/2) + n, how much work is done at each level?",shortAnswer:"n work at each level.",explanation:"Level 0: n. Level 1: 2·(n/2) = n. Level 2: 4·(n/4) = n.",hint:"Each level does n work.",level:"intermediate",codeExample:"// n at every level"},{question:"What is the solution to T(n) = 2T(n/2) + n using the recursion tree?",shortAnswer:"O(n log n).",explanation:"Each of the log₂(n) levels does n work, total = n log₂(n).",hint:"n work × log n levels.",level:"intermediate",codeExample:"// O(n log n)"},{question:"For T(n) = T(n/2) + O(1), how much work is done at each level?",shortAnswer:"O(1) at each level (constant).",explanation:"Each level does constant work, and there are log₂(n) levels.",hint:"Constant work per level.",level:"intermediate",codeExample:"// O(1) per level"},{question:"What is the solution to T(n) = T(n/2) + O(1) using the recursion tree?",shortAnswer:"O(log n).",explanation:"Constant work per level × log₂(n) levels = O(log n).",hint:"log n levels × constant.",level:"intermediate",codeExample:"// O(log n)"},{question:"For T(n) = 2T(n/2) + O(1), how much work is done at each level?",shortAnswer:"O(1), but the number of nodes doubles each level.",explanation:"Total work at level k = 2ᵏ · O(1) = O(2ᵏ). This grows geometrically.",hint:"Doubling nodes each level.",level:"advanced",codeExample:"// Work at level k = 2ᵏ"},{question:"What is the solution to T(n) = 2T(n/2) + O(1) using the recursion tree?",shortAnswer:"O(n).",explanation:"The geometric series sums to O(n) because 2ᵏ sums to n.",hint:"Geometric series sums to O(n).",level:"advanced",codeExample:"// O(n)"},{question:"For T(n) = 3T(n/3) + n, how much work is done at each level?",shortAnswer:"n at each level.",explanation:"Level 0: n. Level 1: 3·(n/3) = n. Level 2: 9·(n/9) = n.",hint:"n per level.",level:"intermediate",codeExample:"// n per level"},{question:"What is the solution to T(n) = 3T(n/3) + n using the recursion tree?",shortAnswer:"O(n log n).",explanation:"Each of the log₃(n) levels does n work.",hint:"n × log₃ n.",level:"intermediate",codeExample:"// O(n log n)"},{question:"For T(n) = 2T(n/3) + n, how does work accumulate in the tree?",shortAnswer:"Root does n, next level does 2n/3, next does 4n/9, decreasing geometrically.",explanation:"The work decreases geometrically, so it's dominated by the root: O(n).",hint:"Geometric series sum.",level:"advanced",codeExample:"// O(n)"},{question:"What is the solution to T(n) = 2T(n/3) + n using the recursion tree?",shortAnswer:"O(n).",explanation:"The work decreases geometrically, so total is O(n).",hint:"Root dominates.",level:"advanced",codeExample:"// O(n)"},{question:"How do you handle overlapping subproblems in a recursion tree?",shortAnswer:"Naive recursion trees show overlapping subproblems; memoization eliminates them.",explanation:"For Fibonacci, the tree has overlapping subproblems that are recomputed.",hint:"Memoization avoids recomputation.",level:"intermediate",codeExample:"// Overlapping in Fibonacci"},{question:"What does a recursion tree for Fibonacci look like?",shortAnswer:"A binary tree with exponential growth and overlapping subproblems.",explanation:"Two children for each node (n-1 and n-2), many repeated subproblems.",hint:"Exponential branching.",level:"intermediate",codeExample:"// fib(n) calls fib(n-1) and fib(n-2)"},{question:"How many nodes are in the recursion tree for Fibonacci?",shortAnswer:"O(2ⁿ) nodes.",explanation:"The number of recursive calls is exponential.",hint:"Exponential growth.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the recursion tree for factorial?",shortAnswer:"A linear chain of n nodes.",explanation:"Each call makes one recursive call on n-1, so it's a simple chain.",hint:"Linear chain.",level:"basic",codeExample:"// Chain: n → n-1 → n-2 → ... → 1"},{question:"How does the recursion tree help in analyzing recurrence relations?",shortAnswer:"It provides a visual way to sum work across all recursive calls.",explanation:"By drawing the tree, you can see the pattern of work per level and total.",hint:"Visual summation.",level:"intermediate",codeExample:"// Draw to find pattern"},{question:"What is the relationship between the recursion tree and the Master Theorem?",shortAnswer:"They give the same results; the Master Theorem is a formula derived from the recursion tree.",explanation:"The recursion tree method is the foundation of the Master Theorem.",hint:"Master Theorem generalizes the tree method.",level:"advanced",codeExample:"// Master Theorem = shortcut for tree method"},{question:"When should you use the recursion tree method instead of the Master Theorem?",shortAnswer:"When the recurrence does not fit the Master Theorem form, or when you need intuition.",explanation:"Recursion trees work for any recurrence, not just divide-and-conquer.",hint:"More general but more work.",level:"advanced",codeExample:"// Works for T(n) = T(n-1) + ... too"},{question:"What is the recursion tree for T(n) = T(n-1) + O(n)?",shortAnswer:"A chain of n nodes, where level k has work n-k.",explanation:"Work decreases linearly from n at root to 1 at leaves.",hint:"Chain with decreasing work.",level:"advanced",codeExample:"// Work: n + (n-1) + ... + 1 = O(n²)"},{question:"What is the solution to T(n) = T(n-1) + O(n) using the recursion tree?",shortAnswer:"O(n²).",explanation:"Sum of n + (n-1) + ... + 1 = n(n+1)/2 = O(n²).",hint:"Sum of arithmetic series.",level:"advanced",codeExample:"// O(n²)"},{question:"What is the recursion tree for T(n) = 2T(n-1) + O(1)?",shortAnswer:"A tree where each level doubles the number of nodes, height = n.",explanation:"Root has 1 node, level 1 has 2, level 2 has 4, up to 2ⁿ leaves.",hint:"Doubling each level.",level:"advanced",codeExample:"// Exponential growth"},{question:"What is the solution to T(n) = 2T(n-1) + O(1) using the recursion tree?",shortAnswer:"O(2ⁿ).",explanation:"The geometric series sums to O(2ⁿ).",hint:"Exponential.",level:"advanced",codeExample:"// O(2ⁿ)"},{question:"How do you identify the pattern in a recursion tree?",shortAnswer:"Look at the work at the first few levels and see if it stays constant, grows, or shrinks.",explanation:"If work per level is constant, total is height × constant. If it grows geometrically, the last level dominates.",hint:"Observe the pattern.",level:"intermediate",codeExample:"// Check work at levels 0, 1, 2"},{question:"What is the recursion tree for T(n) = 4T(n/2) + n?",shortAnswer:"Tree with 4 branches at each level, each of size n/2, height = log₂(n).",explanation:"Work per level: level 0: n, level 1: 4·(n/2)=2n, level 2: 16·(n/4)=4n, increasing geometrically.",hint:"Work grows geometrically.",level:"advanced",codeExample:"// Work grows as n·2ᵏ"},{question:"What is the solution to T(n) = 4T(n/2) + n using the recursion tree?",shortAnswer:"O(n²).",explanation:"The work is dominated by the last level, which has n² work (4^log₂n = n²).",hint:"Last level dominates.",level:"advanced",codeExample:"// O(n²)"},{question:"What is the recursion tree for T(n) = T(n-1) + 1?",shortAnswer:"A linear chain with 1 work at each level.",explanation:"Each level does constant work, height = n.",hint:"Chain of n nodes.",level:"basic",codeExample:"// O(n)"},{question:"What is the recursion tree for T(n) = 3T(n/3) + O(1)?",shortAnswer:"A 3-ary tree with constant work per node.",explanation:"Work per level grows as 3ᵏ, dominated by leaves.",hint:"Geometric growth.",level:"advanced",codeExample:"// O(n)"},{question:"What is the recursion tree for T(n) = T(n/2) + n?",shortAnswer:"A chain (only one branch) where work decreases geometrically.",explanation:"Root does n, next does n/2, next n/4, etc. Total = O(n).",hint:"Geometric series.",level:"advanced",codeExample:"// O(n)"}],z=()=>{const[a,l]=c.useState("overview"),t="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",s=n=>`animate-[fadeSlideUp_0.5s_ease-out_${n*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(t,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 33"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Advanced Recurrence Solving"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Recursion Trees (Advanced)"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Mastering the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"recursion tree"})," method — a powerful visual technique for solving recurrence relations and understanding algorithm complexity."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(n=>e.jsxs("button",{onClick:()=>l(n),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===n?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[n==="overview"&&"📖 Overview",n==="code"&&"☕ Code Examples",n==="faq"&&"❓ FAQ"]},n))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is the Recursion Tree Method?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"recursion tree method"})," is a visual approach to solving recurrence relations that arise in the analysis of recursive algorithms. It works by drawing a tree where each node represents a recursive call, and the children represent the subproblems. The total work is computed by summing the work at each level of the tree."]}),e.jsxs("p",{children:["This method is particularly useful when the recurrence is ",e.jsx("strong",{children:"not"})," of the form T(n) = a·T(n/b) + f(n) (so the Master Theorem doesn't apply) or when you want to build intuition about how work accumulates. It works for any recurrence, including linear recurrences like T(n) = T(n-1) + O(n)."]}),e.jsxs("p",{children:["Think of it like a ",e.jsx("strong",{children:"family tree"})," of recursive calls: each node represents a subproblem, and the total work is the sum of work done by all nodes. The tree method helps you see patterns in work per level and identify the dominant term."]})]})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Step-by-Step: Building a Recursion Tree"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Draw the root",desc:"Start with the root node representing the original problem of size n. Label it with the work f(n) done at that node.",icon:"🌳"},{step:"2. Add children",desc:"For each recursive call, add child nodes with the corresponding subproblem sizes. Label each child with the work done at that level.",icon:"🌿"},{step:"3. Repeat until base case",desc:"Continue expanding until you reach the base case (usually size 1). The leaves represent the base case work.",icon:"🍃"},{step:"4. Compute work per level",desc:"For each level, sum the work of all nodes at that level. Identify the pattern (constant, growing, shrinking).",icon:"📊"},{step:"5. Sum across levels",desc:"Add the work from all levels to get the total complexity. Simplify using Big-O rules.",icon:"➕"},{step:"6. Verify with Master Theorem",desc:"If the recurrence fits the Master Theorem form, cross-check your result.",icon:"✅"}].map((n,i)=>e.jsxs("div",{className:r(s(i),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:n.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:n.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Recursion Tree for T(n) = 2T(n/2) + n"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full h-auto max-h-72",role:"img","aria-label":"Recursion tree for merge sort",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow33",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("rect",{x:"320",y:"20",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"42",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"n"}),e.jsx("text",{x:"400",y:"60",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"work: n"}),e.jsx("rect",{x:"150",y:"80",width:"120",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"210",y:"98",textAnchor:"middle",fontSize:"11",fill:"white",children:"n/2"}),e.jsx("text",{x:"210",y:"115",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"work: n/2"}),e.jsx("rect",{x:"530",y:"80",width:"120",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"590",y:"98",textAnchor:"middle",fontSize:"11",fill:"white",children:"n/2"}),e.jsx("text",{x:"590",y:"115",textAnchor:"middle",fontSize:"9",fill:"#6b7280",children:"work: n/2"}),e.jsx("text",{x:"400",y:"120",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Level 1: 2·(n/2) = n"}),e.jsx("rect",{x:"80",y:"140",width:"90",height:"22",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"125",y:"156",textAnchor:"middle",fontSize:"10",fill:"white",children:"n/4"}),e.jsx("text",{x:"125",y:"170",textAnchor:"middle",fontSize:"8",fill:"#6b7280",children:"work: n/4"}),e.jsx("rect",{x:"200",y:"140",width:"90",height:"22",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"245",y:"156",textAnchor:"middle",fontSize:"10",fill:"white",children:"n/4"}),e.jsx("text",{x:"245",y:"170",textAnchor:"middle",fontSize:"8",fill:"#6b7280",children:"work: n/4"}),e.jsx("rect",{x:"480",y:"140",width:"90",height:"22",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"525",y:"156",textAnchor:"middle",fontSize:"10",fill:"white",children:"n/4"}),e.jsx("text",{x:"525",y:"170",textAnchor:"middle",fontSize:"8",fill:"#6b7280",children:"work: n/4"}),e.jsx("rect",{x:"600",y:"140",width:"90",height:"22",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"645",y:"156",textAnchor:"middle",fontSize:"10",fill:"white",children:"n/4"}),e.jsx("text",{x:"645",y:"170",textAnchor:"middle",fontSize:"8",fill:"#6b7280",children:"work: n/4"}),e.jsx("text",{x:"400",y:"180",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Level 2: 4·(n/4) = n"}),e.jsx("rect",{x:"40",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"75",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"120",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"155",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"200",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"235",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"280",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"315",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"450",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"485",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"530",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"565",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"610",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"645",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("rect",{x:"690",y:"200",width:"70",height:"18",rx:"4",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"725",y:"214",textAnchor:"middle",fontSize:"9",fill:"white",children:"n/8"}),e.jsx("text",{x:"400",y:"235",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Level 3: 8·(n/8) = n"}),e.jsx("text",{x:"400",y:"265",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"…"}),e.jsx("text",{x:"400",y:"285",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Level log₂(n): n leaves, each work 1 → total n"}),e.jsx("text",{x:"400",y:"320",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Total work = n + n + n + ... (log₂(n) + 1) times = O(n log n)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"For T(n) = 2T(n/2) + n, each level does n work, and there are log₂(n) levels, giving O(n log n)."})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Recurrences Solved by Recursion Tree"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"Recurrence"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Work per Level"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Height"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Result"})]})}),e.jsx("tbody",{children:[["T(n) = T(n/2) + O(1)","O(1)","log₂ n","O(log n)"],["T(n) = 2T(n/2) + O(1)","O(1) (growing)","log₂ n","O(n)"],["T(n) = T(n-1) + O(1)","O(1)","n","O(n)"],["T(n) = 2T(n/2) + O(n)","O(n) (each level)","log₂ n","O(n log n)"],["T(n) = T(n-1) + O(n)","O(n), O(n-1), …","n","O(n²)"],["T(n) = 2T(n-1) + O(1)","O(2ᵏ) (growing)","n","O(2ⁿ)"],["T(n) = 4T(n/2) + O(n)","O(n·2ᵏ) (growing)","log₂ n","O(n²)"],["T(n) = T(n/2) + O(n)","O(n), O(n/2), …","log₂ n","O(n)"]].map(([n,i,m,x],u)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-mono text-indigo-600 dark:text-indigo-400",children:n}),e.jsx("td",{className:"px-4 py-2 text-gray-600 dark:text-gray-400",children:i}),e.jsx("td",{className:"px-4 py-2 text-gray-600 dark:text-gray-400",children:m}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:x})]},u))})]})})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Always draw the tree",desc:"Visualizing the recursion tree helps understand how work accumulates."},{tip:"Identify the pattern",desc:"Look for patterns in work per level — constant, growing, or shrinking."},{tip:"Check the base case",desc:"The tree stops at n/bᵏ = 1, so k = log_b(n). That's the height."},{tip:"Use the tree to verify Master Theorem results",desc:"The recursion tree method gives the same results as the Master Theorem, helping you understand why."}].map((n,i)=>e.jsxs("div",{className:r(s(i+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",n.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to multiply by the number of nodes at each level:"})," The total work at a level is number of nodes × work per node, not just work per node."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming work per level is constant when it grows:"})," For Fibonacci, the work doubles each level, leading to exponential total."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misidentifying the height of the tree:"})," For T(n) = T(n-1) + O(1), the height is n, not log n. For T(n) = T(n/2) + O(1), the height is log n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the work at the leaves:"})," Sometimes leaves do non-constant work; account for them."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using the recursion tree for non-D&C recurrences:"})," The tree method works for any recurrence, including linear ones like T(n) = T(n-1) + n.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Swadeep"})," once tried to use the Master Theorem for T(n) = T(n-1) + n and failed. He used the recursion tree and got O(n²) — correctly."]})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Draw the first few levels"})," to see the pattern before generalizing."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use a table to track levels"})," — level number, number of nodes, work per node, total work."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Verify the total with the Master Theorem"})," when applicable."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Consider both the internal nodes and the leaves"})," — some recurrences have work distributed unevenly."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you draw a recursion tree for a given recurrence?","✅ Can you identify the work at each level?","✅ Can you determine the height of the tree?","✅ Can you sum the work across all levels?","✅ Can you use the recursion tree method to solve common recurrences?","✅ Can you verify your result using the Master Theorem?"].map((n,i)=>e.jsx("div",{className:r(s(i+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:n},i))})]}),e.jsxs("section",{className:r(t,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For T(n) = 2T(n/2) + n, how many nodes at level 0, 1, 2? What is the total work at each level? It's n at every level."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the recurrence were T(n) = 3T(n/3) + n? How would the tree change? The work per level would still be n, but the height would be log₃(n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Naihati"})," has n students. The principal splits them into 3 groups of n/3, and each group splits further. The recursion tree would have a branching factor of 3 — that's T(n) = 3T(n/3) + O(n), which solves to O(n log n)."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursion Tree for Fibonacci — Exponential"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Traces the recursion tree for naive Fibonacci, showing the exponential number of calls."}),e.jsx(o,{fileModule:q,title:"RecursionTreeFibonacci.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursion Tree for Merge Sort — O(n log n)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Shows the balanced recursion tree for merge sort, with n work per level."}),e.jsx(o,{fileModule:W,title:"RecursionTreeMergeSort.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursion Tree Analysis — Generic Solver"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"A utility that analyzes different recurrences by simulating the recursion tree and computing work per level."}),e.jsx(o,{fileModule:R,title:"RecursionTreeAnalysis.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:r(t,"space-y-4"),children:e.jsx(d,{title:"Recursion Trees (Advanced) — FAQs",questions:M})})]}),e.jsx("div",{className:r(t,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:"The recursion tree method is the most intuitive way to solve recurrences. I always start by drawing the tree on the board for a simple recurrence like T(n) = 2T(n/2) + n. Students can see that each level does n work, and there are log n levels, so the total is n log n. This visual approach builds deep intuition that formulas alone can't provide. Encourage students to practice drawing trees for different recurrences — it's like a puzzle that reveals the complexity. Also, remind them that the recursion tree method works for any recurrence, even those not solvable by the Master Theorem (like T(n) = T(n-1) + n)."})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 33 · Recursion Trees (Advanced) · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})),L=`/**\r
 * Recursive Sum of N Numbers\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — due to recursion stack depth = n\r
 */\r
public class RecursiveSum {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        int result = sum(n);\r
\r
        System.out.println("Recursive Sum (1.." + n + ")");\r
        System.out.println("Result: " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
        System.out.println("Expected: " + n * (n + 1) / 2);\r
\r
        // Show stack depth for different n\r
        System.out.println("\\nRecursion depth for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            sum(i);\r
            System.out.println("sum(" + i + ") -> depth = " + maxDepth);\r
        }\r
        System.out.println("Depth = n, so space complexity is O(n).");\r
    }\r
\r
    public static int sum(int n) {\r
        callCount++;\r
        int currentDepth = 0;\r
        // Track depth\r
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
        // Recursive case: T(n) = T(n-1) + O(1)\r
        int result = n + sum(n - 1);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,F=`/**\r
 * Tail Recursive Sum of N Numbers\r
 * Recurrence: T(n) = T(n-1) + O(1) (tail-recursive)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(1) with TCO (Tail Call Optimization)\r
 * Note: Java does not support TCO, but the pattern is important for languages that do.\r
 */\r
public class TailRecursiveSum {\r
    private static int callCount = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        callCount = 0;\r
        int result = sum(n, 0);\r
\r
        System.out.println("Tail Recursive Sum (1.." + n + ")");\r
        System.out.println("Result: " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("With TCO, space would be O(1)");\r
        System.out.println("In Java, space is O(n) because TCO is not supported.");\r
        System.out.println("Expected: " + n * (n + 1) / 2);\r
\r
        // Compare with non-tail recursive version\r
        System.out.println("\\nComparison:");\r
        System.out.println("Non-tail: depth = n, space = O(n)");\r
        System.out.println("Tail-recursive: depth = n in Java, but O(1) in languages with TCO.");\r
        System.out.println("The accumulator pattern is important for functional programming.");\r
    }\r
\r
    // Tail-recursive sum with accumulator\r
    public static int sum(int n, int acc) {\r
        callCount++;\r
        // Base case: when n reaches 0, return the accumulator\r
        if (n == 0) {\r
            return acc;\r
        }\r
        // Tail-recursive call: the last operation is the recursive call\r
        return sum(n - 1, acc + n);\r
    }\r
}`,D=`/**\r
 * Compares different implementations of sum(1..n):\r
 * 1. Iterative (O(n) time, O(1) space)\r
 * 2. Recursive (O(n) time, O(n) space)\r
 * 3. Formula (O(1) time, O(1) space)\r
 */\r
public class SumComparison {\r
    public static void main(String[] args) {\r
        int n = 100000;\r
\r
        System.out.println("=== Sum Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        // 1. Iterative\r
        long start = System.nanoTime();\r
        long iterSum = iterativeSum(n);\r
        long end = System.nanoTime();\r
        System.out.println("Iterative: " + iterSum + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(n), Space: O(1)");\r
\r
        // 2. Recursive (for smaller n to avoid stack overflow)\r
        int smallN = 10000;\r
        System.out.println("\\nRecursive (n=" + smallN + "):");\r
        start = System.nanoTime();\r
        long recSum = recursiveSum(smallN);\r
        end = System.nanoTime();\r
        System.out.println("  Recursive: " + recSum + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(n), Space: O(n)");\r
        System.out.println("  (Using n=" + smallN + " to avoid stack overflow)");\r
\r
        // 3. Formula\r
        start = System.nanoTime();\r
        long formulaSum = formulaSum(n);\r
        end = System.nanoTime();\r
        System.out.println("\\nFormula: " + formulaSum + " (time: " + (end - start) + " ns)");\r
        System.out.println("  Time: O(1), Space: O(1)");\r
\r
        System.out.println("\\nThe formula is the best in all cases!");\r
        System.out.println("Iterative is better than recursive for large n due to O(1) space.");\r
        System.out.println("Recursive is useful for educational purposes.");\r
    }\r
\r
    // O(n) time, O(1) space\r
    public static long iterativeSum(int n) {\r
        long sum = 0;\r
        for (int i = 1; i <= n; i++) {\r
            sum += i;\r
        }\r
        return sum;\r
    }\r
\r
    // O(n) time, O(n) space (recursion stack)\r
    public static long recursiveSum(int n) {\r
        if (n == 0) return 0;\r
        return n + recursiveSum(n - 1);\r
    }\r
\r
    // O(1) time, O(1) space\r
    public static long formulaSum(int n) {\r
        return (long) n * (n + 1) / 2;\r
    }\r
}`,B=[{question:"What is the recurrence for recursive sum of n numbers?",shortAnswer:"T(n) = T(n-1) + O(1), T(0) = O(1)",explanation:"Each call adds n and makes one recursive call on n-1. The work per call is constant.",hint:"One call, constant work.",level:"basic",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the time complexity of recursive sum?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = T(n-1) + O(1) solves to O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of recursive sum?",shortAnswer:"O(n) — due to the recursion stack.",explanation:"The recursion depth is n, so O(n) stack space is used.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is the base case for recursive sum?",shortAnswer:"sum(0) = 0.",explanation:"The recursion stops when n reaches 0.",hint:"Zero is the base.",level:"basic",codeExample:"// if (n == 0) return 0;"},{question:"What is the iterative version of sum?",shortAnswer:"Loop from 1 to n, accumulating the sum.",explanation:"Iterative sum is O(n) time and O(1) space.",hint:"Loop.",level:"basic",codeExample:"// for (int i=1; i<=n; i++) sum += i;"},{question:"What is the formula for sum of 1 to n?",shortAnswer:"n(n+1)/2.",explanation:"This is the closed-form formula that gives O(1) time and space.",hint:"Gauss formula.",level:"basic",codeExample:"// n*(n+1)/2"},{question:"Why does recursive sum use O(n) space?",shortAnswer:"Because each recursive call adds a frame to the call stack, and there are n calls.",explanation:"The stack grows to depth n before unwinding.",hint:"Call stack depth.",level:"basic",codeExample:"// n stack frames"},{question:"Can recursive sum cause a stack overflow?",shortAnswer:"Yes, for large n (e.g., n > 10,000 in Java).",explanation:"The recursion depth is n, which can exceed the stack size limit.",hint:"Large n.",level:"intermediate",codeExample:"// StackOverflowError for large n"},{question:"What is the recurrence for tail-recursive sum?",shortAnswer:"T(n) = T(n-1) + O(1) — same as regular, but tail-recursive.",explanation:"The recursive call is the last operation, allowing optimization.",hint:"Same recurrence.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the space complexity of tail-recursive sum with TCO?",shortAnswer:"O(1) with Tail Call Optimization (TCO).",explanation:"TCO reuses the stack frame, eliminating the O(n) space overhead.",hint:"Optimization.",level:"advanced",codeExample:"// O(1) space with TCO"},{question:"Does Java support Tail Call Optimization?",shortAnswer:"No, Java does not support TCO.",explanation:"Java compilers do not optimize tail recursion, so space is still O(n).",hint:"Not in Java.",level:"advanced",codeExample:"// Not supported in Java"},{question:"What languages support TCO?",shortAnswer:"Functional languages like Scheme, Scala, and some others.",explanation:"Languages that support TCO can optimize tail-recursive functions to O(1) space.",hint:"Functional languages.",level:"advanced",codeExample:"// Scala, Scheme"},{question:"Why is the formula n(n+1)/2 better than recursion?",shortAnswer:"Because it's O(1) time and O(1) space.",explanation:"The formula directly computes the sum without any loops or recursion.",hint:"Constant time.",level:"basic",codeExample:"// O(1)"},{question:"How many recursive calls are made for sum(n)?",shortAnswer:"n + 1 calls (including the base case).",explanation:"sum(n) calls sum(n-1), which calls sum(n-2), ... down to sum(0).",hint:"n+1 calls.",level:"basic",codeExample:"// n + 1 calls"},{question:"What is the maximum recursion depth for sum(n)?",shortAnswer:"n.",explanation:"The recursion depth is equal to the input size n.",hint:"Depth = n.",level:"basic",codeExample:"// depth = n"},{question:"Can recursive sum be implemented without a base case?",shortAnswer:"No, the base case is essential for termination.",explanation:"Without a base case, the recursion would continue indefinitely.",hint:"Essential.",level:"basic",codeExample:"// Must have base case"},{question:"What is the work done at each recursive call in sum?",shortAnswer:"O(1) — a single addition operation.",explanation:"Each call performs n + sum(n-1), which is constant time.",hint:"Constant work.",level:"basic",codeExample:"// O(1) per call"},{question:"Why is recursive sum a linear recursion?",shortAnswer:"Because there is exactly one recursive call per level.",explanation:"Linear recursion has a single branch, forming a chain of calls.",hint:"One call.",level:"intermediate",codeExample:"// single recursive call"},{question:"What is the difference between recursive and iterative sum in terms of space?",shortAnswer:"Recursive is O(n), iterative is O(1).",explanation:"Recursion uses the call stack; iteration uses a single variable.",hint:"Stack vs variable.",level:"basic",codeExample:"// recursive O(n), iterative O(1)"},{question:"Can the recursive sum be optimized using memoization?",shortAnswer:"No, because there are no overlapping subproblems.",explanation:"Sum has a simple chain of calls with no repeated subproblems.",hint:"No overlap.",level:"advanced",codeExample:"// not needed"},{question:"What is the recurrence for sum of numbers in an array using recursion?",shortAnswer:"T(n) = T(n-1) + O(1) — same as sum(1..n).",explanation:"Array sum recursively adds the last element to the sum of the rest.",hint:"Same recurrence.",level:"intermediate",codeExample:"// arraySum(arr, n) = arr[n-1] + arraySum(arr, n-1)"},{question:"What is the space complexity of array sum with recursion?",shortAnswer:"O(n) — due to recursion stack depth = n.",explanation:"Same as sum(1..n).",hint:"Depth = n.",level:"intermediate",codeExample:"// O(n) space"},{question:"What is the time complexity of array sum with recursion?",shortAnswer:"O(n) — visits each element once.",explanation:"Each element is added once.",hint:"Linear.",level:"intermediate",codeExample:"// O(n) time"},{question:"Can recursion depth be reduced for sum?",shortAnswer:"Yes, by using tail recursion with TCO, or by converting to iteration.",explanation:"Tail recursion can reduce space if TCO is supported.",hint:"TCO or iteration.",level:"advanced",codeExample:"// tail recursion or loop"},{question:"What is the recurrence for sum with a divide-and-conquer approach?",shortAnswer:"T(n) = 2T(n/2) + O(1) — but this is unnecessary for sum.",explanation:"Dividing the problem into halves for sum is inefficient and not used.",hint:"D&C.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + 1 → O(n)"},{question:"What is the time complexity of divide-and-conquer sum?",shortAnswer:"O(n) — same as linear recursion.",explanation:"T(n) = 2T(n/2) + O(1) solves to O(n).",hint:"Still O(n).",level:"advanced",codeExample:"// O(n)"},{question:"What is the space complexity of divide-and-conquer sum?",shortAnswer:"O(log n) — due to recursion stack depth = log₂(n).",explanation:"The recursion depth is logarithmic.",hint:"Depth = log n.",level:"advanced",codeExample:"// O(log n)"},{question:"Why is D&C sum not used in practice?",shortAnswer:"Because the simple linear recursion/iteration is simpler and efficient enough.",explanation:"D&C adds unnecessary complexity for a simple problem.",hint:"Overkill.",level:"advanced",codeExample:"// Not used"},{question:"What is the sum of 1 to n using the formula?",shortAnswer:"n(n+1)/2.",explanation:"This is the classic Gauss formula.",hint:"Gauss.",level:"basic",codeExample:"// n*(n+1)/2"},{question:"Can recursion be used to sum numbers in a balanced way?",shortAnswer:"Yes, using divide-and-conquer, but it's unnecessary for simple sum.",explanation:"Divide-and-conquer sum is O(n) time and O(log n) space.",hint:"D&C.",level:"advanced",codeExample:"// divide-and-conquer sum"},{question:"What is the practical limit of n for recursive sum in Java?",shortAnswer:"About 10,000 to 50,000 depending on stack size.",explanation:"Java's default stack size is typically 1MB, limiting recursion depth.",hint:"Stack limit.",level:"intermediate",codeExample:"// ~10,000-50,000"}],I=()=>{const[a,l]=c.useState("overview"),t="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",s=n=>`animate-[fadeSlideUp_0.5s_ease-out_${n*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:r(t,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 34"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Sum of N Numbers"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"linear recursion"})," ","pattern — understanding the time and space complexity of recursively summing numbers."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(n=>e.jsxs("button",{onClick:()=>l(n),className:r("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",a===n?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[n==="overview"&&"📖 Overview",n==="code"&&"☕ Code Examples",n==="faq"&&"❓ FAQ"]},n))}),e.jsxs("div",{className:"space-y-12",children:[a==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is the Recursive Sum of N Numbers?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:["The ",e.jsx("strong",{children:"recursive sum"})," of n numbers is a classic example of ",e.jsx("strong",{children:"linear recursion"}),". The function computes the sum of integers from 1 to n by calling itself with a smaller input (n-1) and adding n to the result. This is a simple but important pattern for understanding recursion complexity."]}),e.jsxs("p",{children:["The algorithm is defined as:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"sum(n) = n + sum(n-1), with sum(0) = 0"})]}),e.jsxs("p",{children:["While the ",e.jsx("strong",{children:"iterative"})," version of this problem is O(n) time and O(1) space, the ",e.jsx("strong",{children:"recursive"})," version is O(n) time but O(n) space due to the call stack. This makes it a perfect example to illustrate the ",e.jsx("strong",{children:"trade-off"})," between recursion and iteration."]}),e.jsxs("p",{children:["Think of it like a teacher collecting homework: ",e.jsx("strong",{children:"Swadeep"})," collects papers from students one by one (iterative). ",e.jsx("strong",{children:"Tuhina"})," asks each student to collect from the next student and bring them to her (recursive). Both collect all papers, but Tuhina's method uses a stack of students (the call stack)."]})]})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," How Recursive Sum Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Base Case",desc:"If n = 0, return 0. This is the stopping condition.",icon:"🎯"},{step:"2. Recursive Case",desc:"Return n + sum(n-1). This calls itself with a smaller input.",icon:"🔄"},{step:"3. Unwinding",desc:"After reaching the base case, the recursion unwinds, adding n at each level.",icon:"📤"},{step:"4. Result",desc:"The final result is the sum of all numbers from 1 to n.",icon:"✅"}].map((n,i)=>e.jsxs("div",{className:r(s(i),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:n.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:n.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{case:"Time Complexity",desc:"The function makes n recursive calls, each doing O(1) work.",example:"T(n) = T(n-1) + O(1) → O(n)"},{case:"Space Complexity",desc:"The recursion stack depth is n, so O(n) space is used.",example:"O(n) due to the call stack."}].map((n,i)=>e.jsxs("div",{className:r(s(i+2),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:n.case}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:n.desc}),e.jsx("p",{className:"text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-2",children:n.example})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: Recursion Chain"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Recursive sum chain",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow34",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursive calls: Building the stack"}),e.jsx("rect",{x:"320",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sum(5)"}),e.jsx("line",{x1:"400",y1:"70",x2:"400",y2:"90",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow34)"}),e.jsx("rect",{x:"320",y:"95",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"117",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sum(4)"}),e.jsx("line",{x1:"400",y1:"125",x2:"400",y2:"145",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow34)"}),e.jsx("rect",{x:"320",y:"150",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"172",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sum(3)"}),e.jsx("line",{x1:"400",y1:"180",x2:"400",y2:"200",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow34)"}),e.jsx("rect",{x:"320",y:"205",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"227",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sum(2)"}),e.jsx("line",{x1:"400",y1:"235",x2:"400",y2:"250",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow34)"}),e.jsx("rect",{x:"320",y:"255",width:"160",height:"30",rx:"6",fill:"#a78bfa",opacity:"0.5"}),e.jsx("text",{x:"400",y:"277",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"sum(1) → 1"}),e.jsx("text",{x:"400",y:"315",textAnchor:"middle",fontSize:"11",fill:"#6b7280",className:"dark:fill-gray-400",children:"Depth = n = 5 calls → O(n) space"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Recursive sum creates a chain of n calls, each waiting for the result of the next. This uses O(n) stack space."})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(1),   T(0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each step does O(1) work (addition) and makes one recursive call on n-1."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving the recurrence: T(n) = T(n-1) + 1 = T(n-2) + 2 = ... = T(0) + n = O(n)"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Counting Inventory:"})," ","A warehouse manager counts items by adding the count from each aisle. If she uses a recursive approach, each aisle is a recursive call — O(n) time and O(n) space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"School Attendance:"})," ","A school in ",e.jsx("strong",{children:"Barrackpore"})," has n students. The principal collects attendance by asking each class to sum their attendance and pass it up — recursive summing. O(n) time and O(n) stack."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Abhronila"})," is counting the number of books on a shelf. She counts the first book and asks ",e.jsx("strong",{children:"Susmita"})," to count the rest recursively. This is O(n) time but uses O(n) mental stack (remembering each count)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Bank Transaction:"})," ","Summing daily transactions in a bank statement — recursive summing of n transactions."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iteration for large n",desc:"Recursive sum uses O(n) stack space, which can cause stack overflow for large n."},{tip:"Consider tail recursion",desc:"Tail-recursive sum can be optimized by the compiler to O(1) space."},{tip:"Always define the base case clearly",desc:"The base case (sum(0) = 0) is essential for termination."},{tip:"Know the formula",desc:"For summing 1 to n, the formula n(n+1)/2 is O(1) and should be used instead of recursion."}].map((n,i)=>e.jsxs("div",{className:r(s(i+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",n.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},i))})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without sum(0) = 0, the recursion never terminates, causing a stack overflow."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the stack space:"}),` Many beginners think recursive sum is O(1) space because it's "just addition." In reality, it uses O(n) stack space.`]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using recursion for large n:"})," For n > 10,000, recursion can cause stack overflow. Use iteration or the formula."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not optimizing with tail recursion:"})," A non-tail-recursive sum cannot be optimized by the compiler, leading to O(n) space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing the recurrence:"})," T(n) = T(n-1) + O(1) solves to O(n), not O(n²).",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once analyzed recursive sum as O(n²) because he thought each addition was O(n). He learned to check the work per call."]})]})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iteration for large n"})," — it's simpler and uses O(1) space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use the formula"})," — n(n+1)/2 is O(1) and should be used for summing 1 to n."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use tail recursion when recursion is necessary"})," to enable compiler optimization."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:r(t,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for recursive sum?","✅ Do you know the time complexity (O(n)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you write both recursive and iterative implementations?","✅ Do you understand the trade-off between recursion and iteration?","✅ Can you identify the base case and recursive case?"].map((n,i)=>e.jsx("div",{className:r(s(i+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:n},i))})]}),e.jsxs("section",{className:r(t,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," How many recursive calls are made for sum(5)? What is the depth of the recursion? That's n calls and depth = n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you implement sum as a tail-recursive function with an accumulator? The space complexity becomes O(1) with tail call optimization."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 5,000 students. A recursive sum function would use 5,000 stack frames — which could cause a stack overflow. An iterative loop would be safer."]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Sum — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive sum implementation with recurrence T(n) = T(n-1) + O(1)."}),e.jsx(o,{fileModule:L,title:"RecursiveSum.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tail Recursive Sum — O(n) Time, O(1) Space (with TCO)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Tail-recursive version of sum that can be optimized by the compiler."}),e.jsx(o,{fileModule:F,title:"TailRecursiveSum.java",highlightLines:[]})]}),e.jsxs("section",{className:r(t,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Sum Comparison — Recursive vs Iterative vs Formula"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the performance and space usage of different sum implementations."}),e.jsx(o,{fileModule:D,title:"SumComparison.java",highlightLines:[]})]})]}),a==="faq"&&e.jsx("div",{className:r(t,"space-y-4"),children:e.jsx(d,{title:"Complexity of Recursive Sum of N Numbers — FAQs",questions:B})})]}),e.jsx("div",{className:r(t,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Recursive sum is the perfect introduction to analyzing recursive algorithms. It's simple enough 
              to understand, but it clearly illustrates the trade-off between recursion and iteration. 
              I emphasize that while both versions are O(n) time, the space complexity is different — 
              O(n) for recursion, O(1) for iteration. This is a common interview question and a great way 
              to test understanding of the call stack. Also, remind students that for this specific problem, 
              the formula n(n+1)/2 is O(1) and should be used in practice. But the recursive version is 
              valuable for learning the pattern that applies to many other algorithms.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 34 · Complexity of Recursive Sum of N Numbers · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},G=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{U as T,J as a,Q as b,Y as c,G as d};
